# Operation Profit — Cursor package

Local workspace for VetBuiltPrintables listing copy, competitor strategy, and small ads tests. Cursor loads `.cursor/rules/operation-profit.mdc` automatically in this folder.

## Setup

1. Open **this folder** (`operation-profit/`) as the Cursor project root (File → Open Folder).
2. Paste `KICKOFF-PROMPT.md` into Cursor Agent to generate strategy, listing, and ads drafts.
3. Drop each product’s real PDF (and optional `PRODUCT.md` facts) into `products/<name>/`.

## Layout

| Path | Purpose |
|------|---------|
| `.cursor/rules/operation-profit.mdc` | Always-on listing, ads, competitor, and compliance rules |
| `KICKOFF-PROMPT.md` | Paste into Agent to start work |
| `products/` | One folder per product; put the real PDF here |
| `research/` | Competitor notes (sourced) |
| `outputs/` | Drafts only — never published by the agent |

## Guardrails

- Seat 4 (Store Manager | Etsy, Listings & Stripe) drafts listings, tags, buyer Q&A, and Stripe catalog copy. Seat 5 (Creative Design & Marketing) drafts covers, photos, banners, and marketing copy.
- Never publish live, change prices, launch ads, spend money, send external messages, merge, or delete without Tam's exact yes. A past yes does not cover a new item.
- Agent **writes files only**. It does not publish to Etsy, spend ad budget, or send messages.
- Do not invent page or question counts. If the PDF is missing, write `UNVERIFIED` and stop.
- Creator line, exact: “Created by a U.S. Navy Electrician's Mate (EM3) veteran and student.”
- Every IBEW/NECA/ALLIANCE mention needs a clear **not affiliated** line. No union or IBEW brand claim. No copied NEC text.
- Disclose AI help on Etsy when AI tools were used, and include a no-refund line on digital downloads. Do not promise a refund.
- Listing drafts must call for **preview images** (real PDF pages + at least one printed-page photo when ready).

## Current products

- `products/aptitude-practice-test-1/` — Electrical Apprenticeship Aptitude Practice Test 1 (PDF included; counts verified Nov 26, 2026 PT).
- `products/electrician-exam-math-workbook/` — live Etsy math workbook facts (drop v1.1 PDF here before claiming new counts).
