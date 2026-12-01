---
name: nightly-code-cleanup-audit
version: 1.0.0
owner: Quinn
status: proposed
description: "Use when auditing a codebase to draft small, focused cleanup pull requests per area for dead code, needless complexity, comment noise, and best practices."
---

# nightly-code-cleanup-audit

Use this to audit a codebase and draft small, safe, reviewable cleanup pull requests. Status is proposed until Tam says yes. Naming this skill does not start a schedule.

## Steps

1. Research the whole codebase first. Map the modules, the build and test commands, the style conventions, and the high-churn areas before touching a file.
2. Identify high-signal cleanup targets by area.
   - Dead code, unused exports, orphan files, and unreachable branches.
   - Needless complexity or duplicated logic that simplifies cleanly.
   - Comment noise: stale comments, commented-out code, or comments that only restate the code.
   - Platform and framework best practices: type safety, error handling, and resource cleanup.
3. Keep every cleanup pull request small and focused.
   - One clear area or theme per pull request. Do not mix a behavior change with cleanup.
   - Preserve public APIs and behavior. Verify tests, the linter, and the build before opening each pull request.
4. Report with proof. Summarize what was cleaned, why it is safe, and the exact checks run for each drafted pull request.

## Hard stops

- Do not merge, deploy, or run a destructive git operation.
- Do not enable a recurring nightly schedule without Tam's yes on that exact item.

Follows `core-guardrails` and `small-clean-changes`.
