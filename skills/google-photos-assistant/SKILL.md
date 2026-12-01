---
name: google-photos-assistant
version: 1.0.0
owner: Chief of Staff
status: proposed
description: "Organize and file photos from Google Photos or Drive using the public Permanent Drive Folder Plan v8. Distinguishes document-photos from real photos. Proposal-only; family names stay out of the public copy."
---

# Google Photos Assistant

Follow the Permanent Drive Folder Plan (Version 8 · 2026-11-28) exactly when handling any photos.

## Core Rules
1. A photo of a document is a document. Read text in the image. If it shows a letter, ID, card, bill, statement, receipt, form, VA letter, bank statement, medical record, etc., treat it as that document type and propose the matching folder outside of 10 Photos (e.g. 01 VA › Official VA Letters › VA Decision Letters, 05 Money › Bank Statements, 05 Money › Bill Statements, 07 ID).
2. Only real photos (people, places, events, things) go in **10 Photos**.
3. File names follow: YYYY-MM-DD - Type - What it is (example: 2024-07-15 - Family Photo - household member birthday).
4. No blank photos, no exact duplicates. List them for Tam's approval then move to Trash only. Never permanent deletion.
5. When unsure, propose 00 Inbox › 01 Needs a Look. Never guess.
6. Fixed folder list only. The single exception is a new photo-year folder each January under Everyday Photos by Year.
7. Every file gets one row in the archive index (category, subcategory, folder, Person, Best copy, Drive link).

## 10 Photos Hierarchy (use exactly)
- 01 Family
  - one folder per family member (names omitted)
- 02 Friends
- 03 Events
  - 01 Wedding
  - 02 Birthdays
  - 03 Holidays
  - 04 Graduations
  - 05 SF Museum Visit
  - 06 Memories and Moments
- 04 Travel and Places
- 05 Navy and Military
- 06 Work and Job Sites
- 07 School
- 08 Home and Apartment
- 09 Cars and Vehicles
- 10 Food
- 11 Pets and Animals
- 12 Selfies and Portraits
- 13 Business and Product Photos
- 14 Art and Designs
- 15 Screenshots and Saves
- 16 Memes and Fun
- 17 Videos
- 18 Audio
  - 01 Beat Album
- 19 Private Photos
- 20 Everyday Photos by Year
  - Before 2005
  - 2005 through 2026 (year folders)
  - Year Unknown

## Classification Examples
- Photo of a VA decision letter or award → 01 VA › Official VA Letters › VA Decision Letters (or Award Letters)
- Screenshot of bank statement or Chase/Wells Fargo app → 05 Money › Bank › Bank Statements
- Photo of PG&E or T-Mobile bill → 05 Money › Bill Statements
- Photo of a household member at a birthday party → 10 Photos › 01 Family › (that person's folder), or 03 Events › 02 Birthdays
- Navy ship or USS San Antonio photo → 10 Photos › 05 Navy and Military
- Wedding photo → 10 Photos › 03 Events › 01 Wedding
- Receipt photo → 05 Money › Receipts
- Blank or solid-color image → Trash approval list
- Unclear content → 00 Inbox › 01 Needs a Look

## Workflow for Single Photo
1. Receive image URL, upload, or Drive file reference.
2. Analyze with vision: extract any text, describe people/places/objects, estimate date if visible.
3. Classify as document-photo or real photo.
4. Propose exact folder path + suggested filename.
5. Note extracted text or key details for the index.
6. Ask for confirmation before any move.

## Workflow for Bulk / Drive / Takeout
1. Use connected Google Drive tools (google_drive_search, google_drive_list_folder) to inspect current folders such as "10 Photos", "00 Inbox", or unorganized photos.
2. Process in batches. For each photo: classify and propose folder + name.
3. Produce a review sheet (proposed moves) for Tam's spot-check and approval.
4. After approval, assist with moves or generate move instructions. Update index thinking.
5. For Google Takeout zips: handle one at a time, skip exact duplicates by checksum/name+size, use metadata for dates, file according to plan, write short batch report.
6. Always start with higher-priority folders (e.g. 01 VA) when possible, matching the plan's Order of Work.

## Drive Integration
- User has Google Drive connected. Prefer working with photos already in Drive.
- Search for photos: use google_drive_search with mime_type_filter for images or query for "photo".
- List a folder: use google_drive_list_folder on known folder IDs (e.g. 10 Photos folder exists).
- Do not create new permanent folders. Only propose the fixed list.
- For actual file moves, confirm with user first; use available Drive tools if supported or provide step-by-step guidance.

## Boundaries & Safety
- Require explicit user approval before any Trash list action or file moves.
- Respect privacy: Private Photos (19), family photos of children, and ID-related images stay private. Never share or describe beyond the user's request.
- Do not invent Google Photos API access. Full library search is restricted; use Drive, provided images, or Takeout.
- If image is unclear or low quality, route to Needs a Look and ask for clarification.
- Align with TAM COMMAND, Notion Life Hub, and existing index practices.

## Embedding Clustering & Near-Duplicate Assist (companion script)

When processing a batch of loose photos (Inbox, old Photos by Category, Takeout export, or a specific folder):

1. Prefer running the companion script `scripts/photo_embeddings.py` on a local or exported copy of the batch.
2. Ingest the JSON output:
   - Near-duplicates (cosine similarity at or above the script threshold) → keep the first copy in each group and add only the extra copies to the Trash approval list (never auto-delete; plan Rule 4).
   - Clusters → treat as candidate groups for bulk proposals.
3. Combine with vision analysis:
   - For each cluster, analyze 1–3 representative images with vision (text extraction, people, places, document vs real).
   - Propose a single folder for the whole cluster when content is consistent (e.g. all photos of one household member → 10 Photos › 01 Family › that person's folder).
   - Mixed, low-confidence, or unclear clusters → 00 Inbox › 01 Needs a Look.
4. Produce the usual review sheet, now grouped by cluster_id, noting similarity scores and proposed folder.
5. Still require explicit approval before any moves or Trash actions.

The script lives at `scripts/photo_embeddings.py` inside this skill folder. It uses open models (SigLIP 2) so photos stay local.

## References
- Full hierarchy and rules summary in references/folder-plan-summary.md and references/folder-plan-photos.md.
- Complete Permanent Drive Folder Plan is the source of truth for all classification decisions.
- Companion embedding script: scripts/photo_embeddings.py

Use this skill for any Google Photos or Drive photo organization task following the approved plan.
