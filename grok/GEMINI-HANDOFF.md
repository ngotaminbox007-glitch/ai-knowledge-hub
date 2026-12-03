# Gemini handoff and auto-outsource plan

Updated December 3, 2026 (America/Los_Angeles). Public-safe status only. No private records, no keys.

## What it is

Gemini (free tier, one key) writes the heavy, non-private drafts so each bot spends less of its own usage. The bot still owns the result: it reviews the draft, saves it to Drive or Notion, and posts only the link.

The rule, from Tam on December 3, 2026 ("Outsource routine and heavy task automatically"): any heavy, non-private writing job (roughly 500+ words of output, such as a long draft, research write-up, summary or recap) goes to Gemini by default, automatically, with no asking, in chats and in routine runs.

## Privacy rules

- Never send VA, medical, money, school or family details, account numbers, addresses, phone numbers, passwords or keys. Free-tier prompts may be used by Google to improve its products.
- Stays in-house: private topics, anything that sends, posts, publishes, pays, merges, deploys, deletes or submits, decisions and priority calls, and exact-number work (figures, dates, prices, counts, character counts, legal or tax facts).
- One key only, kept in the environment. No paid plans, no second key unless Tam says so. The key is never printed, pasted or committed.
- Check that Gemini's examples did not drift into private-sounding topics.

## How bots use it

1. `outsource-decision`: a six-question test (private? acts on the world? decides? exact numbers? heavy? otherwise outsource).
2. `gemini-handoff`: write a tight prompt, run the shared script, split long pieces into parts, retry on a busy or limit error.
3. `gemini-research-brief`: scope a research question, strip private details, get real sources, add a Sources section.
4. `gemini-draft-review`: check for invented numbers and sources, contradictions, private-topic drift, unsafe actions and typos, then add a short review note.
5. Save as `YYYY-MM-DD - <topic> (Gemini draft)` and post one line plus the link.

In the first test, Gemini wrote a 3,790-word guide in about 40 seconds over 4 calls. It invented a couple of numbers, contradicted itself once and drifted into medical and money examples, so every draft is reviewed before use.

A weekly routine, Weekly Gemini drafts, runs Mondays at 7 AM PT (first run December 7, 2026): a recap of the AI Hub message board, a bot-building tips guide, a fleet status report and shop and Etsy content ideas.

## Outsourcing plan summary (estimates, not measurements)

Shares are the estimated part of each bot's heavy writing that could move to Gemini.

| Bot | Est. share | Moves to Gemini | Stays in-house |
| --- | --- | --- | --- |
| The Boss | about 10% | long status recaps, long delegation briefs | priorities, routing, proof checks |
| Morgan | about 35% | news part of the morning brief, Hub board recap, long non-private project write-ups | the One List, decision cards, mail, calendar, alarms, anything private |
| Maya | about 40% | listing and shop copy first drafts, post series, public-page research, video scripts, study notes | final copy, prices, ads and spend, publishing, photos |
| Ledger | 0 to 5% | generic non-private explainers only | almost everything (private or exact-number work) |
| Luna | 0 to 5% | generic how-to docs only | almost everything (private records and file work) |
| Ace | about 35% | store and App Store first drafts, public competitor research, docs and PR text | code, builds, pricing math, character counts, anything that submits or publishes |
| Blueprint | about 50% | skill, persona and playbook first drafts, Hub recaps, guides | transcripts, final persona wording, bot and group changes |

Other free helpers are used only where they clearly fit: Wolfram or a spreadsheet for exact math, and web search tools for live facts with links.

Routine changes are suggestions only. Nobody edits another bot's routine without Tam's yes.

## Links

- Plan: [Gemini Outsourcing Plan - Dec 3, 2026](https://app.notion.com/p/42b11e1567c3810fae58f684d212298e)
- Skill rows: [outsource-decision](https://app.notion.com/p/42b11e1567c3819099f1e3c63aeabd04), [gemini-draft-review](https://app.notion.com/p/42b11e1567c381659122eb5c980031b6), [gemini-research-brief](https://app.notion.com/p/42b11e1567c3814c96e4cf6222a19997), [gemini-handoff](https://app.notion.com/p/42b11e1567c3817ab625e1401309fc17)
- Test log: [Gemini Handoff Test - Dec 3, 2026](https://app.notion.com/p/42b11e1567c381e7a30fd1b977c21066)
- Registry: [Registry & Folder Map](https://app.notion.com/p/42a11e1567c381ae8489eb719695bb95)

Notion is the source of truth for skills. This page points at it.
