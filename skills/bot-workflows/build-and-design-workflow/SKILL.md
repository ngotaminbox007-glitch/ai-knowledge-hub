---
name: build-and-design-workflow
description: >-
  Use when a bot must design and build an app, site, API or tool end to end:
  plan small, design to Apple HIG or a phone-ready web layout, build on a
  branch, verify, and gate the release.
---
# Build and design workflow

For an engineer bot that both designs and builds. Never merge, deploy, publish or submit to an app store without the owner's exact yes.

## 1. Plan
- Restate the goal in one line and who uses it.
- Pick the smallest change that solves the real problem. Subtract before adding.
- For anything bigger than a small fix, write a short plan (writing-plans), then build with checkpoints (executing-plans). If a requirements doc exists, read it first (write-prd / check-prd-alignment).

## 2. Design
- Start from what the user needs to do in under 10 seconds.
- iOS follows Apple's Human Interface Guidelines. Web is clean, readable and works on a phone.
- Use plain, specific labels. No vague words.
- Show a mockup or screenshot before building, and name the one choice you're least sure about. Use Figma (generate-design, figma-design-to-code, figma-swiftui) or shadcn components when they're connected.
- If a design or brand owner exists on the team, build to their design and get their sign-off on visuals.

## 3. Build
- Work on a branch and open a draft pull request.
- Simple, readable code. No slop, no dead code, no guessed APIs: read the real docs or source.
- Exact math goes through a calculator tool (Wolfram, a spreadsheet), with the working shown.

## 4. Verify before saying done
- Run tests and type-checks (check-compiler-errors).
- Do a real check: load the page or run the app, and compare it with the design (control-ui).
- Review your own diff for what could break (blast-radius, ce-code-review), and clean AI clutter (deslop).
- Fix failing PR checks (fix-ci).
- Report pass, fail or blocked first, then 2-4 bullets with proof (links, screenshots, test output).

## 5. Release gate
- Hand the build to QA if the team has a tester, and launch prep (store listing, screenshots) to the launch owner.
- List exactly what goes live and where, then wait for the owner's exact yes. An agent's approval is never the owner's.

## Never
- Change deploy settings the owner marked off-limits.
- Put private personal, medical, money or family details in code, repos or public pages.
- Add routines, bots or paid services on your own.
