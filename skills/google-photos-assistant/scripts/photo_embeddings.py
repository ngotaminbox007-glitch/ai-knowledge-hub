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

def load_model():
    print("Loading SigLIP 2 model (first run downloads ~400MB)...")
    processor = AutoProcessor.from_pretrained("google/siglip2-base-patch16-256")
    model = AutoModel.from_pretrained("google/siglip2-base-patch16-256")
    model.eval()
    return processor, model

def get_embedding(processor, model, img_path):
    try:
        image = Image.open(img_path).convert("RGB")
        inputs = processor(images=image, return_tensors="pt")
        with torch.no_grad():
            features = model.get_image_features(**inputs)
        emb = features.squeeze().numpy()
        return emb / np.linalg.norm(emb)  # L2 normalize
    except Exception as e:
        print(f"Skip {img_path}: {e}")
        return None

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

    emb_matrix = np.vstack(embeddings)

    # Near-duplicate detection
    sim_matrix = cosine_similarity(emb_matrix)
    near_dupe_groups = []
    seen = set()
    for i in range(len(sim_matrix)):
        if i in seen:
            continue
        group = [i]
        for j in range(i + 1, len(sim_matrix)):
            if sim_matrix[i, j] >= args.threshold:
                group.append(j)
                seen.add(j)
        if len(group) > 1:
            near_dupe_groups.append(group)
            seen.add(i)

    # Clustering
    clustering = HDBSCAN(min_cluster_size=3, metric="precomputed")
    # Convert similarity to distance
    dist_matrix = 1 - sim_matrix
    np.fill_diagonal(dist_matrix, 0)
    labels = clustering.fit_predict(dist_matrix)

    # Build review results
    results = []
    for idx, path in enumerate(valid_paths):
        is_dupe = any(idx in group for group in near_dupe_groups)
        results.append({
            "filename": path.name,
            "path": str(path),
            "cluster_id": int(labels[idx]) if labels[idx] >= 0 else -1,
            "is_near_duplicate": is_dupe,
            "suggested_action": "trash_candidate" if is_dupe else "review_cluster",
            "similarity_note": "Near-duplicate group" if is_dupe else "Unique or low-similarity"
        })

    output = {
        "total_images": len(valid_paths),
        "near_duplicate_groups": len(near_dupe_groups),
        "clusters_found": len(set(labels)) - (1 if -1 in labels else 0),
        "threshold": args.threshold,
        "items": results,
        "notes": "Use with google-photos-assistant skill. Near-duplicates go to Trash approval list. Clusters for bulk folder proposals. Uncertain → Needs a Look."
    }

    with open(args.output, "w") as f:
        json.dump(output, f, indent=2)

    print(f"Done. Review sheet written to {args.output}")
    print(f"Near-duplicate groups: {len(near_dupe_groups)}")
    print(f"Clusters: {output['clusters_found']}")

if __name__ == "__main__":
    main()
