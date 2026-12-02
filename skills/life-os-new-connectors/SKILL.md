---
name: life-os-new-connectors
version: 1.0.0
owner: Chief of Staff
status: proposed
description: "Points Cursor or a Grok bot at new connectors and workflows that are not already on the Life OS desk. Does not install them by itself."
---

# life-os-new-connectors

Use this skill when Tam asks for a new tool, connector, plugin, or automation that is not already covered by an existing Life OS skill.

This skill does not install anything. It names the right connector and the hard stops. Tam (or the room owner) installs it.

## Already covered — do not re-recommend

Gmail, Google Drive, Google Calendar, Outlook, Notion, GitHub, Linear, Stripe, Vercel, and the Life OS skills for mail triage, vault, shop listings, school writing, deadlines, and memory-month.

## New connectors worth adding

| Connector | What it adds | Room | Install path | Hard stops |
|-----------|--------------|------|--------------|------------|
| Google Workspace MCP (official) | Structured tools for Gmail, Drive, Docs, Sheets, Calendar, Tasks | Chief of Staff | Google Cloud OAuth client marked "AI-powered agent", then MCP URLs in Cursor or Claude | No send, no permanent delete, no new Drive folder without yes |
| n8n (self-host or cloud) | Visual workflows that run while Tam is away; MCP endpoint on the instance | Chief of Staff | n8n cloud or self-host, then n8n MCP | No auto-send, no auto-spend |
| Composio MCP | One connection for many apps (Etsy, Dropbox, QuickBooks, etc.) | Chief of Staff | connect.composio.dev/mcp | Ask before any write |
| Canva | Design cards inside chat | Creative Design & Marketing | Grok Bot Connect Apps or Cursor catalog | Work on a copy; strip location data |
| QuickBooks Online | Read-only books check | Chief of Staff | Grok Bot Connect Apps | Private; not on the public Hub. Dollar figures stay in a 1:1 DM. |
| Etsy (via Composio or browser) | Listing and order reads | Store Manager | Composio or manual | No auto-publish, no refund promise |

## Cursor install steps (for the person, not the bot)

1. Open Cursor. Go to Customize → Plugins or MCP.
2. For Google Workspace: create an OAuth client in Google Cloud marked for an AI-powered agent. Add the MCP server URLs (Gmail, Drive, Calendar, etc.).
3. For a skill: copy this folder into `~/.cursor/skills/life-os-new-connectors/` or `.cursor/skills/` in the repo.
4. Reload the window. Confirm the skill appears under Customize → Skills.

## Hard stops for every new connector

- One yes covers one item only.
- No permanent delete.
- No send, post, or spend without a fresh yes.
- No new Drive folder without a yes.
- Private, vault, and money rows stay off the public Hub.
- If two official pages disagree, quote both and stop.

## When to use this skill

Tam says "add a new connector", "install a plugin", "what can we automate next", or "connect Etsy / Dropbox / QuickBooks / n8n".

Name the connector from the table above. Do not invent a new skill that duplicates an existing one. If none fits, name team-development and stop.
