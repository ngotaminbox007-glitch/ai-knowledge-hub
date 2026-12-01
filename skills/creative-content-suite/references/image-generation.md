# Image Generation — AI Images from Text or References

Reference for the visual-asset mode. Summarized from the `image_generation` plugin skill; when that plugin is installed in the session, prefer its own bundled scripts and skill, which carry the full launch/watcher machinery.

## When to use

User asks to generate, create, or illustrate an image ("generate a hero image for my landing page", "create a product shot", "make an illustration in this style"). Also for batches of campaign creatives, thumbnails, or concept art feeding a PDF/report.

## Delegation rule

1. **Plugin installed** → follow the `image_generation` plugin's skill exactly (background launch + watcher workflow, `image-to-url` for local references).
2. **Plugin not installed** → tell the user image generation requires the image_generation plugin and suggest installing it. Do not fake an image or claim one was created.

## Parameters contract

- `description` (required): detailed prompt — subject, style, composition, lighting, colors, mood; add perspective/framing/style references when requested.
- `size`: `WIDTHxHEIGHT` pixels. Default `1024x1024`. Both dimensions positive multiples of 16, ≤ 3840 each, aspect ratio ≤ 3:1, total pixels 655,360–8,294,400. Common: square `1024x1024`/`2048x2048`, landscape `1536x1024`/`2048x1152`/`3840x2160`, portrait `1024x1536`/`2160x3840`.
- `background`: `opaque` (default) or `transparent` (requires `.png` output).
- `reference_image`: public URL(s) only. A local reference image must first be converted with the plugin's `image-to-url` command (uploads via agent-gw `upload_storage`, returns a signed public URL); passing a local path to `generate` is rejected.
- `output` (required): local path ending `.jpg`, `.jpeg`, or `.png` (transparent → `.png`).

## Workflow

1. Build the detailed `description` from the user's request.
2. Choose `size`/`background` to fit content and aspect ratio.
3. Pick an `output` path with matching extension.
4. For local reference images: run `image-to-url` first, then pass the printed URL(s) with `--reference-image` (repeat the flag per URL).
5. Launch generation with the plugin's launcher, then monitor with the watcher in a separate foreground call (never combine; never resubmit just because monitoring was interrupted).
6. On success the script prints the saved path — display the image to the user by reading that file.
7. On failure, report the printed error reason. Never invent an image or path.

## Concurrency

At most 20 concurrent generations per user. Extra jobs get an immediate 429 "too many concurrent generations"; slow jobs can time out. Report which succeeded/failed, wait, retry failed ones once with the user's consent. Do not retry in a loop.

## Style guidance for content pipelines

- Campaign/poster visuals: match the campaign's key message and brand color; state mood and composition explicitly; leave text-free zones if copy will be overlaid.
- Report/report-cover images: prefer clean, editorial style; landscape `2048x1152` or `1536x1024` for covers.
- Consistency across a batch: reuse the same style descriptors and, when available, a shared reference image.
