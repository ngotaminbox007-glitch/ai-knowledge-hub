---
name: api-to-plugin-scaffolder
version: 1.0.0
owner: Apex
status: proposed
description: "Use when wrapping an external API into a Cursor or Agent MCP plugin plus companion skills, and verifying the plugin locally before any publish step."
---

# api-to-plugin-scaffolder

Use this to wrap an external API as a Cursor or Agent MCP plugin, with companion skills, and verify it locally before any publish step. Status is proposed until Tam says yes.

## Steps

1. Read the API's public docs. List the calls the plugin will make, the auth the user already has, and the errors a caller must handle. Do not invent an endpoint.
2. Scaffold the plugin. One tool per job, names that say what the tool does, and inputs that match the API. Keep secrets out of the repo and out of the skill text.
3. Add companion skills. A short skill for each job the plugin supports: when to use it, the inputs, the checks, and the approval boundary.
4. Verify locally. Run the plugin against the local or documented test path. Record the command, the tool call, and the result. Fix a failure before you call it done.
5. Write the publish checklist and stop. Note what a reviewer would check. Do not publish, upload, or announce the plugin.

## Hard stops

- Do not publish, list, or ship the plugin without Tam's yes on that exact item.
- Do not put keys, tokens, or account secrets in the plugin, the skill, or the pull request.
- Do not call a paid or mutating API action during the local check unless the user already approved that call.

Follows `core-guardrails`.
