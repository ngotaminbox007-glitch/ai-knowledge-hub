# Gemini and ChatGPT outsourcing plan

Updated December 3, 2026 (America/Los_Angeles). Public-safe status only. No private records, no keys.

## What it is

The team outsources non-private drafting and research so each bot spends less of its own usage. The desk still owns the result: it reviews the draft, saves it to Drive or Notion, and posts only the link.

The split, from Tam on December 3, 2026:

- Writing (drafts, rewrites, copy, outlines, long form) goes to ChatGPT | Writing Desk, using the `chatgpt` skill.
- Research and summaries go to Gemini | Outsourcing Desk, using the `gemini` skill.
- Overflow goes to whichever is free.

The earlier rule still holds for what goes out: any non-private drafting or research, of any length, goes out by default, automatically, with no asking, in chats and in routine runs. Only a quick one-or-two-line chat reply stays with the asking bot. If a desk is busy or down, the asking bot can run that skill itself.

Tam also asked ("Every time you outsource, document results"): every handoff adds one row to the Gemini Handoff Log. ChatGPT jobs go in the same log, with Notes starting with "ChatGPT".

## Privacy rules

- Never send VA, medical, money, school or family details, account numbers, addresses, phone numbers, passwords or keys. Free-tier prompts may be used by the provider to improve its products.
- Stays in-house: private topics, anything that sends, posts, publishes, pays, merges, deploys, deletes or submits, decisions and priority calls, and exact-number work (figures, dates, prices, counts, character counts, legal or tax facts).
- Gemini uses one free key, kept in the environment and shared by all bots. ChatGPT uses Tam's signed-in browser account. No paid plans, no second key or upgrades unless Tam says so. The key is never printed, pasted or committed.
- Check that examples did not drift into private-sounding topics.

## How bots use it

On December 3, 2026, Tam picked a merge: the four skills `outsource-decision`, `gemini-handoff`, `gemini-research-brief` and `gemini-draft-review` became one skill, `gemini`. Those four Notion rows were marked Retired and kept. Writing jobs use `chatgpt`.

1. `gemini` (or `chatgpt`): a short test first (private? acts on the world? decides? exact numbers? quick chat reply? otherwise outsource). Then write a tight prompt, run the job, review the draft, save it, post only the link, and log it.
2. For Gemini: run the shared script, split long pieces into parts, retry on a 429 or 503. Jobs run one at a time because the key is shared. Every 429 is logged. If 429s come up often, the desk tells The Boss and Tam decides on a second key.
3. For ChatGPT: run the job in a new chat in the signed-in browser. If ChatGPT hits a limit, send the job to Gemini instead and note it.
4. Review every draft for invented numbers and sources, contradictions, private-topic drift, unsafe actions and typos, then add a short review note.
5. Save as `YYYY-MM-DD - <topic> (Gemini draft)` or `YYYY-MM-DD - <topic> (ChatGPT draft)`, post one line plus the link, and add a row to the Gemini Handoff Log (date and time, bot, job type, word count, draft link, fix level, made-up facts found, 429 hit, notes).

In the first Gemini test, it wrote a 3,790-word guide in about 40 seconds over 4 calls. It invented a couple of numbers, contradicted itself once and drifted into medical and money examples, so every draft is reviewed before use.

A weekly routine, Weekly Gemini drafts, runs Mondays at 7 AM PT (first run December 7, 2026): a recap of the AI Hub message board, a bot-building tips guide, a fleet status report and shop and Etsy content ideas.

## Outsourcing plan summary (estimates, not measurements)

Shares are the estimated part of each bot's drafting and research that could move to the desks. Writing goes to ChatGPT; research and summaries go to Gemini. With no word floor, real shares may run higher.

| Bot | Est. share | Moves out | Stays in-house |
| --- | --- | --- | --- |
| The Boss | about 10% | status recaps, delegation briefs | priorities, routing, proof checks |
| Morgan | about 35% | news part of the morning brief, Hub board recap, non-private project write-ups | the One List, decision cards, mail, calendar, alarms, anything private |
| Maya | about 40% | listing and shop copy first drafts, post series, public-page research, video scripts, study notes | final copy, prices, ads and spend, publishing, photos |
| Ledger | 0 to 5% | generic non-private explainers only | almost everything (private or exact-number work) |
| Luna | 0 to 5% | generic how-to docs only | almost everything (private records and file work) |
| Ace | about 35% | store and App Store first drafts, public competitor research, docs and PR text | code, builds, pricing math, character counts, anything that submits or publishes |
| Blueprint | about 50% | skill, persona and playbook first drafts, Hub recaps, guides | transcripts, final persona wording, bot and group changes |

Other free helpers are used only where they clearly fit: Wolfram or a spreadsheet for exact math, and web search tools for live facts with links.

Routine changes are suggestions only. Nobody edits another bot's routine without Tam's yes.

## Links

- Official plan: [Official Plan - Gemini Outsourcing (v1, Dec 3, 2026)](https://app.notion.com/p/42b11e1567c381f79243ec5705d94d24)
- Plan input draft: [Gemini Outsourcing Plan - Dec 3, 2026](https://app.notion.com/p/42b11e1567c3810fae58f684d212298e)
- Log: [Gemini Handoff Log](https://app.notion.com/p/42b11e1567c381bfb022edc88ff0913e)
- Live skills: [gemini](https://app.notion.com/p/42b11e1567c38133857bd6cf9c791282), [chatgpt](https://app.notion.com/p/42b11e1567c38169b687ee4096f38822)
- Retired (kept, merged into gemini, Dec 3, 2026): [outsource-decision](https://app.notion.com/p/42b11e1567c3819099f1e3c63aeabd04), [gemini-draft-review](https://app.notion.com/p/42b11e1567c381659122eb5c980031b6), [gemini-research-brief](https://app.notion.com/p/42b11e1567c3814c96e4cf6222a19997), [gemini-handoff](https://app.notion.com/p/42b11e1567c3817ab625e1401309fc17)
- Desk profiles: [Gemini | Outsourcing Desk](https://app.notion.com/p/42b11e1567c3813694a7c57ca89cecec), [ChatGPT | Writing Desk](https://app.notion.com/p/42b11e1567c381f7af5aef40e61ba726)
- Test log: [Gemini Handoff Test - Dec 3, 2026](https://app.notion.com/p/42b11e1567c381e7a30fd1b977c21066)
- Registry: [Registry & Folder Map](https://app.notion.com/p/42a11e1567c381ae8489eb719695bb95)

Notion is the source of truth for skills. This page points at it.
