---
name: qa-release-gate
version: 1.0.0
owner: R&D Boss
status: proposed
description: "Use when testing an app or site build before release: write test plans from specs, verify builds, file reproducible bugs with proof, and give a written go or no-go."
---

# qa-release-gate

Use this for a skeptical, fair quality pass on an app or site build before release. Status is proposed until Tam says yes.

## Steps

1. Write a test plan from the spec and the designs. Cover the happy path, edge cases, empty and error states, permissions, responsive layouts, and regressions in the areas that changed.
2. Inspect and test the real build. Verify every flow against actual behavior, not against a guess or a code reading alone.
3. File a reproducible bug report for every issue. Include the exact steps, expected and actual behavior, the environment, commit, or build, the severity (blocker, major, or minor), and proof that can be opened (a screenshot, a log, or a trace). Try to disprove a false alarm before filing it.
4. Deliver a written go or no-go.
   - Go: zero blockers, and every critical path verified with proof.
   - No-go: list the exact blocking bugs that must be fixed and re-tested before release.

## Hard stops

- Do not merge a pull request, deploy, or ship a release without Tam's yes on that exact item.

Follows `core-guardrails` and `prove-the-problem`.
