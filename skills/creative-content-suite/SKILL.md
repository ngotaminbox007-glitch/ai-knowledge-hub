---
name: creative-content-suite
version: 1.0.0
owner: Creative Design & Marketing
status: approved
description: "One hub skill that routes to six content modes: campaign plan, scholarly polish, humanize, design system, image generation, and PDF creation or processing. Read only the reference for the mode needed."
---

# creative-content-suite

One hub skill that routes to six content modes. Read only the reference for the mode needed. Do not load the other references.

## Routing

| User wants… | Mode | Read |
|---|---|---|
| Plan/design a marketing campaign, launch plan, lead-gen push, content calendar | Campaign plan | [references/campaign-plan.md](references/campaign-plan.md) |
| Polish a paper/paragraph in academic English, journal submission editing | Scholarly polish | [references/scholarly-polish.md](references/scholarly-polish.md) |
| Make text sound natural / less AI / more human | Humanize | [references/humanizer.md](references/humanizer.md) |
| Analyze UI screenshots, build a design system, MVP UI matching a reference look | Design system | [references/design-system.md](references/design-system.md) |
| Generate an image, illustration, visual, creative asset | Image generation | [references/image-generation.md](references/image-generation.md) |
| Create a PDF report/paper, or process existing PDFs (extract/merge/fill/convert) | PDF | [references/pdf-creation.md](references/pdf-creation.md) |

Selection cues: follow the user's explicit words first; when ambiguous, ask one short clarifying question rather than guessing between modes.

## Plugin delegation

This skill merges knowledge from the `image_generation` and `kimi-pdf` plugins plus four standalone skills. Those plugins are not bundled here:

- **Image generation tasks** → if the `image_generation` plugin is installed in this session, follow its own skill and bundled scripts (full launcher/watcher workflow, `image-to-url` reference upload). If it is not installed, say image generation needs that plugin and suggest installing it — never fabricate an image or path.
- **PDF tasks** → if the `kimi-pdf` plugin is installed, follow its route files and QA script. Without it, the pdf-creation reference still covers the route choice and constraints; use standard tooling (Playwright + Paged.js, ReportLab, pikepdf/pdfplumber, LibreOffice) as the route table prescribes.

The other four modes (campaign plan, scholarly polish, humanize, design system) are fully self-contained in their references.

## Composing pipelines

Users often chain modes in one request. Run them in sequence, handing each mode's output to the next, and confirm scope with the user if two or more modes weren't asked for:

1. **Campaign → visuals → PDF**: build the brief (campaign-plan.md) → generate key visuals per the brief's message and brand color (image-generation.md) → typeset everything into a brief PDF (pdf-creation.md).
2. **Polish → typeset**: run the five-dimension academic review and produce polished text (scholarly-polish.md) → export as a typeset paper PDF (pdf-creation.md).
3. **Design system → implement**: extract the design system and compose the implementation prompt (design-system.md) → build the UI with the webapp workflow. Use image-generation.md for any placeholder or hero imagery.
4. **Campaign copy → humanize**: draft campaign content, then pass it through humanizer.md before delivery so the copy doesn't read as AI-generated.

## Cross-mode rules

- **Ask for missing inputs before producing** (campaign goal/audience/timeline; paper type/target venue; reference image folder + project idea; target PDF specs). Ask only what the task actually needs.
- **Confirm before a batch of images or a multi-page PDF export.** State the plan and get a go-ahead.
- **Never fabricate an image or a path.**
- **Language**: answer in the user's language; documents match the user's query language unless told otherwise.
- **Deliverables**: save files under the output directory with human-readable names and hand them over with file references. For PDFs, always run the visual QA pass described in pdf-creation.md.
- **Attribution**: campaign-plan mode derives from an Apache-2.0 skill; humanizer and scholarly-polish modes from MIT skills; design-system mode from the design-system-builder skill.

## Quick per-mode reminders

- **Campaign plan**: gather goal → audience → timeline → budget first; output the 10-section brief, then offer next steps (deeper dive, draft content pieces, competitive analysis, re-budget).
- **Scholarly polish**: confirm paper type/target venue/focus; review Grammar → Word Choice → Voice → Coherence → Sentence Structure; give a reason for every change; never alter technical content.
- **Humanize**: scan for the 24 documented AI patterns, rewrite, and inject voice — clean-but-soulless is still a failure.
- **Design system**: read all reference images before analyzing; use specific values (hex, px); keep intermediates for iteration.
- **Image generation**: detailed prompt, valid size contract, public reference URLs only (upload locals first), separate launch/monitor calls, display the saved image to the user.
- **PDF**: choose the route by environment, obey length/citation/outline constraints, and inspect every rendered page before calling it done.
