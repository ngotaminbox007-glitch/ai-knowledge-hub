---
name: ad-spend-watch-distro-review
version: 1.0.0
owner: R&D Boss
status: proposed
description: "Use when auditing a paid-ad or Apple Search Ads export against the user's targets, then drafting paused-keyword, bid, budget, and distribution changes. Strictly read only on live accounts."
---

# ad-spend-watch-distro-review

Use this to audit a paid-ad export, including Apple Search Ads, against targets the user already set, and draft the changes. Status is proposed until Tam says yes.

## Steps

1. Start from an export the user shared. Confirm the platform, the date window, and the target rules already written down. Do not sign in to change a live account.
2. Compare the export with those targets. Note pace, keywords or search terms, bids, budgets, and where the delivery went. Tie every figure to a row in the export.
3. Flag a miss only when the export shows it: a keyword to pause, a bid to change, a budget to change, or a distribution shift. Say which row supports the flag.
4. Draft the change list. One line per change: pause, bid, budget, or distribution, with the reason and the export row. Do not apply it.
5. Deliver the audit and the draft list. A note for someone else stays a draft until the user approves that exact note.

## Hard stops

- Strictly read only on live accounts. Do not pause a keyword, change a bid, change a budget, or move distribution.
- Do not send the audit without Tam's yes on that exact item.
- Dollar figures in a public file stay out of this repo. Keep the audit where the room already keeps ad numbers.

Follows `core-guardrails`.
