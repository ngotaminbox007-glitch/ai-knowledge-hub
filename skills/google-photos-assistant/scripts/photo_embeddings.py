#!/usr/bin/env python3
"""
photo_embeddings.py
Companion script for google-photos-assistant skill.

Computes embeddings, detects near-duplicates, and clusters photos
for review according to Tam's Permanent Drive Folder Plan.

Usage:
  python photo_embeddings.py --input /path/to/photos --output review.json
  python photo_embeddings.py --input /path/to/photos --threshold 0.93
"""

import argparse
import json
from pathlib import Path
import numpy as np
from PIL import Image
import torch
from transformers import AutoProcessor, AutoModel
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.cluster import HDBSCAN

# HDBSCAN defaults min_samples to min_cluster_size. Fewer samples than that
# raises ValueError before any review file is written.
MIN_CLUSTER_SIZE = 3

def load_model():
    print("Loading SigLIP 2 model (first run downloads ~400MB)...")
    processor = AutoProcessor.from_pretrained("google/siglip2-base-patch16-256")
    model = AutoModel.from_pretrained("google/siglip2-base-patch16-256")
    model.eval()
    return processor, model

def embedding_vector(features):
    """L2-normalized vector from a tensor or a Transformers pooled output.

    Transformers 4.x returns a tensor from get_image_features. Transformers 5.x
    returns BaseModelOutputWithPooling, whose pooled embedding is pooler_output.
    Calling squeeze() on that object skips every image.
    """
    if isinstance(features, torch.Tensor):
        tensor = features
    else:
        tensor = getattr(features, "pooler_output", None)
        if not isinstance(tensor, torch.Tensor):
            raise TypeError(
                "Image features must be a tensor or a pooled output with pooler_output, "
                f"got {type(features).__name__}"
            )
    vector = np.squeeze(tensor.detach().float().cpu().numpy())
    if vector.ndim != 1:
        raise ValueError(f"Expected one embedding vector, got shape {vector.shape}")
    norm = np.linalg.norm(vector)
    if not np.isfinite(norm) or norm == 0:
        raise ValueError("Image embedding has no magnitude")
    return vector / norm

def get_embedding(processor, model, img_path):
    try:
        image = Image.open(img_path).convert("RGB")
        inputs = processor(images=image, return_tensors="pt")
        with torch.no_grad():
            features = model.get_image_features(**inputs)
        return embedding_vector(features)
    except Exception as e:
        print(f"Skip {img_path}: {e}")
        return None

def find_near_duplicate_groups(sim_matrix, threshold):
    """Groups of indexes at or above the cosine threshold.

    The first member of each group is the copy to keep. Later members are
    extra copies. An image belongs to at most one group.
    """
    seen = set()
    groups = []
    n = len(sim_matrix)
    for i in range(n):
        if i in seen:
            continue
        group = [i]
        for j in range(i + 1, n):
            if j in seen:
                continue
            if sim_matrix[i, j] >= threshold:
                group.append(j)
                seen.add(j)
        if len(group) > 1:
            groups.append(group)
            seen.add(i)
    return groups

def cluster_labels(dist_matrix):
    """Cluster ids, or -1 for every image when the batch is too small to cluster."""
    n = dist_matrix.shape[0]
    if n < MIN_CLUSTER_SIZE:
        print(
            f"Skipping HDBSCAN for {n} image(s); "
            f"min_cluster_size is {MIN_CLUSTER_SIZE}. The review file is still written."
        )
        return np.full(n, -1, dtype=int)
    clustering = HDBSCAN(min_cluster_size=MIN_CLUSTER_SIZE, metric="precomputed")
    return np.asarray(clustering.fit_predict(dist_matrix), dtype=int)

def review_items(valid_paths, labels, near_dupe_groups):
    trash = set()
    keepers = set()
    for group in near_dupe_groups:
        keepers.add(group[0])
        trash.update(group[1:])
    results = []
    for idx, path in enumerate(valid_paths):
        if idx in trash:
            action = "trash_candidate"
            note = "Extra copy in a near-duplicate group"
            is_dupe = True
        elif idx in keepers:
            action = "keep"
            note = "Kept first copy in a near-duplicate group"
            is_dupe = True
        else:
            action = "review_cluster"
            note = "Unique or low-similarity"
            is_dupe = False
        results.append({
            "filename": path.name,
            "path": str(path),
            "cluster_id": int(labels[idx]) if labels[idx] >= 0 else -1,
            "is_near_duplicate": is_dupe,
            "suggested_action": action,
            "similarity_note": note,
        })
    return results

def build_review(valid_paths, embeddings, threshold):
    emb_matrix = np.vstack(embeddings)
    sim_matrix = cosine_similarity(emb_matrix)
    near_dupe_groups = find_near_duplicate_groups(sim_matrix, threshold)
    dist_matrix = 1 - sim_matrix
    np.fill_diagonal(dist_matrix, 0)
    labels = cluster_labels(dist_matrix)
    results = review_items(valid_paths, labels, near_dupe_groups)
    return {
        "total_images": len(valid_paths),
        "near_duplicate_groups": len(near_dupe_groups),
        "clusters_found": len(set(labels)) - (1 if -1 in labels else 0),
        "threshold": threshold,
        "items": results,
        "notes": (
            "Use with google-photos-assistant skill. "
            "Keep the first copy in each near-duplicate group. "
            "Extra copies go to the Trash approval list. "
            "Clusters are for bulk folder proposals. Uncertain files go to Needs a Look."
        ),
    }

def main():
    parser = argparse.ArgumentParser(description="Embedding clustering for photo organization")
    parser.add_argument("--input", required=True, help="Folder containing photos")
    parser.add_argument("--output", default="embedding_review.json", help="Output JSON review sheet")
    parser.add_argument("--threshold", type=float, default=0.93, help="Near-duplicate cosine threshold")
    args = parser.parse_args()

    input_dir = Path(args.input)
    if not input_dir.exists():
        print(f"Error: {input_dir} not found")
        return

    processor, model = load_model()

    extensions = {".jpg", ".jpeg", ".png", ".heic", ".webp", ".bmp"}
    paths = [p for p in input_dir.rglob("*") if p.suffix.lower() in extensions]
    print(f"Found {len(paths)} images")

    embeddings = []
    valid_paths = []
    for i, p in enumerate(paths):
        if i % 20 == 0:
            print(f"Processing {i}/{len(paths)}...")
        emb = get_embedding(processor, model, p)
        if emb is not None:
            embeddings.append(emb)
            valid_paths.append(p)

    if len(embeddings) < 2:
        print("Not enough valid images")
        return

    output = build_review(valid_paths, embeddings, args.threshold)

    with open(args.output, "w") as f:
        json.dump(output, f, indent=2)

    print(f"Done. Review sheet written to {args.output}")
    print(f"Near-duplicate groups: {output['near_duplicate_groups']}")
    print(f"Clusters: {output['clusters_found']}")

if __name__ == "__main__":
    main()
