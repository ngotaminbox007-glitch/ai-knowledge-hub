---
name: cursor-programmer-workflow
version: 1.0.0
owner: Apex
status: proposed
description: "Use for coding, bug fixes, feature builds, refactors, and codebase cleanups so every change is small, verified, and safe."
---

# cursor-programmer-workflow

Use this for a coding job, bug fix, feature build, refactor, or codebase cleanup. Status is proposed until Tam says yes.

## 1. Frame the outcome

- State the exact goal, the symptoms or user story, the repro steps for a bug, the constraints, and the definition of done.
- A hunch about the cause is a hypothesis. Inspect the real codebase and verify it.
- Attach screenshots, mocks, logs, or spec files instead of describing them in prose.

## 2. Keep every change small and verifiable

- One clear job per pull request or branch. Do not mix an unrelated refactor, formatting churn, and feature work.
- Prefer existing repo conventions, types, and tests over a new dependency or abstraction.
- For a new app or site, start clean on a dedicated repo. For an existing repo, branch off the default branch and open a focused pull request.

## 3. Delegate repo work to a cloud coding agent

- Hand a non-trivial investigation, implementation, refactor, or cleanup to a cloud coding agent.
- Use a read-only GitHub or Origin lookup only for a narrow check: one file, one pull request diff, or CI status.
- Send a follow-up fix to the same cloud agent so it keeps its branch and context.

## 4. Verify before reporting done

- Confirm tests, typechecks, and builds pass. Record the exact commands and checks.
- For a visible UI or website change, review screenshots or a live preview before asking for approval.
- For a release, run a skeptical QA pass: a test plan, a reproducible bug check, and a written go or no-go.

## Hard stops

- Do not merge a pull request, deploy, run a destructive git operation, or spend money without Tam's yes on that exact item.
- Destructive git operations include `reset --hard`, a force-push, and `--no-verify`.

Follows `core-guardrails`.
