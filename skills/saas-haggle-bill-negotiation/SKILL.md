---
name: saas-haggle-bill-negotiation
version: 1.0.0
owner: Chief of Staff
status: proposed
description: "Use when auditing recurring SaaS and vendor bills for unused seats, duplicate tools, and cheaper alternatives, then drafting a vendor counter-offer. Read only until the user approves."
---

# saas-haggle-bill-negotiation

Use this to audit recurring software and vendor bills and draft a counter-offer. Status is proposed until Tam says yes.

## Steps

1. Start from a bill export or invoice the user already shared. Confirm the vendor, the billing period, the seat or plan count, and the renewal date. Do not sign in to change a live account.
2. Audit the recurring set.
   - Unused seats: seats or licenses with no recent use, taken from the export.
   - Duplicates: two tools that do the same job.
   - Cheaper alternatives: a lower public plan, or a public competitor offer, with the link and the date checked.
3. Separate facts from the ask. List what the export shows, then the proposed change: fewer seats, a plan change, or a renewal counter-offer.
4. Draft the vendor note. Keep it short and specific, ready for the user to send. Include the ask, the reason from the audit, and the renewal date. Do not send it.
5. Present one review pack: the audit table, the sourced alternatives, and the draft note.

## Hard stops

- Read only until the user approves that exact change. Do not cancel, downgrade, pay, or message a vendor.
- Dollar figures in a public file stay out of this repo. Keep the audit where the room already keeps bill notes.
- Do not store card numbers, account numbers, or sign-in secrets in the draft.

Follows `core-guardrails`.
