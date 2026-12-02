---
name: prototype-website-ops-pr
version: 1.0.0
owner: Apex
status: proposed
description: "Use when turning an idea into a draft-PR live prototype with click-path screenshots, or opening a website ops pull request for SEO, speed, accessibility, CRO, and schema. Never merge or deploy."
---

# prototype-website-ops-pr

Use this to turn an idea into a draft pull request prototype, or to open one website operations pull request. Status is proposed until Tam says yes.

## Steps

1. Pick one mode.
   - Prototype: a clickable draft of the idea on a branch, with the path a person would click.
   - Website ops: one focused fix for SEO, speed, accessibility, CRO, or schema.
2. Branch off the default branch. One job per pull request. Do not mix a prototype and an unrelated cleanup.
3. Build the change in the repo's existing layout. For a prototype, keep the scope to the screens the idea needs. For website ops, change only the files that serve that fix.
4. Capture proof.
   - Prototype: screenshots of the click path, in order, on the draft.
   - Website ops: the check you ran, and what it showed, for the title, speed, accessibility, conversion copy, or schema.
5. Open the pull request with the goal, the proof, and the checks you ran. Leave it open for review.

## Hard stops

- Do not merge, deploy, or publish the draft.
- Do not put private records, keys, or sign-in secrets in the repo.
- Destructive git operations need Tam's yes on that exact item. That includes a hard reset, a force-push, and skipping hooks.

Follows `core-guardrails` and `small-clean-changes`.
