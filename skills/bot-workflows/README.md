# Bot Skill Playbook

Reusable workflow skills distilled from the 28 template-bot getting-started playbooks.  
Written December 1, 2026. Generic and reusable: no private personal, medical, or account data.

These skills are the operational playbooks for each template role. They are distinct from the existing `*-getting-started` skills, which only cover first-conversation setup.

## Source paths

These skills were distilled from the 28 template-bot getting-started playbooks and, where they existed, public-safe role packs. Live bot profiles were used only as a job check; only the generic role was kept. Internal workstation paths from the authoring environment are omitted here.

## Bots covered (28)

Each row is one template bot, one getting-started playbook, and one new reusable skill.

| # | Template bot | Getting-started skill | New skill slug |
|---:|---|---|---|
| 1 | Apex | `apex-template-getting-started` | `apex-workflow` |
| 2 | App Designer | `app-designer-template-getting-started` | `app-designer-workflow` |
| 3 | App Store Launch | `app-store-launch-template-getting-started` | `app-store-launch-workflow` |
| 4 | Bot Design Advisor | `bot-design-advisor-template-getting-started` | `bot-design-advisor-workflow` |
| 5 | Chief of Staff | `chief-of-staff-template-getting-started` | `chief-of-staff-workflow` |
| 6 | Competitor Watch | `competitor-watch-getting-started` | `competitor-watch-workflow` |
| 7 | Copy Editor | `copy-editor-template-getting-started` | `copy-editor-workflow` |
| 8 | Creative Designer | `creative-designer-template-getting-started` | `creative-designer-workflow` |
| 9 | Executive Assistant (Mail & Calendar) | `executive-assistant-template-getting-started` | `executive-assistant-workflow` |
| 10 | Haggle Bot | `haggle-bot-template-getting-started` | `haggle-bot-workflow` |
| 11 | Idea Stress Test | `idea-stress-test-template-getting-started` | `idea-stress-test-workflow` |
| 12 | Drive & Dropbox Librarian | `librarian-template-getting-started` | `librarian-workflow` |
| 13 | Loop Closer | `loop-closer-getting-started` | `loop-closer-workflow` |
| 14 | Market Researcher | `market-researcher-getting-started` | `market-researcher-workflow` |
| 15 | Marketing Analytics | `marketing-analytics-getting-started` | `marketing-analytics-workflow` |
| 16 | Money Boss & Bill Commander | `money-boss-template-getting-started` | `money-boss-workflow` |
| 17 | Nightly Audit \| Code Cleanup | `nightly-audit-template-getting-started` | `nightly-audit-workflow` |
| 18 | Operations Manager | `operations-manager-template-getting-started` | `operations-manager-workflow` |
| 19 | Organization, Groups & Community | `org-groups-template-getting-started` | `org-groups-workflow` |
| 20 | Life Paperwork Mail | `paperwork-mail-template-getting-started` | `paperwork-mail-workflow` |
| 21 | Product Manager | `product-manager-template-getting-started` | `product-manager-workflow` |
| 22 | Public Page Checks | `public-page-checks-getting-started` | `public-page-checks-workflow` |
| 23 | QA Tester | `qa-tester-template-getting-started` | `qa-tester-workflow` |
| 24 | Research & Fact-Check desk | `research-desk-template-getting-started` | `research-desk-workflow` |
| 25 | Shifts, Skills & School | `shifts-skills-school-template-getting-started` | `shifts-skills-school-workflow` |
| 26 | Shop Director | `shop-director-template-getting-started` | `shop-director-workflow` |
| 27 | Software Engineer | `software-engineer-template-getting-started` | `software-engineer-workflow` |
| 28 | Apex Builder | `apex-builder-getting-started` | `build-and-design-workflow` |

Not in this set (other workflow skills in the library, not these 28 templates): `creative-content-suite`, `generate-fresh-ideas`, `get-more-perspectives`, `google-photos-assistant`, `life-os-new-connectors`, `pdf-form-filler`, a personal Life OS file-and-inbox guardian skill.

## Unreadable or unavailable profiles

The skills were written from the getting-started playbooks and, where they existed, public-safe role packs. Live `profile.json` files were used only as a job check, and only the generic role was kept.

- **No current profile on disk** for several template seats that were later folded or retired (among them Loop Closer, Haggle Bot, Public Page Checks, Nightly Audit, Life Paperwork Mail, Operations Manager, Competitor Watch, Marketing Analytics / Ad Reports, Idea Stress Test, Copy Editor, Market Researcher, and Research & Fact-Check). For those, the getting-started skill and the public-safe pack (when one existed) were the source of truth.
- **Thin profile:** "Apex Builder" has only a short blurb. The reusable skill for that seat is `build-and-design-workflow` (row 28), written from the getting-started playbook and the generic role blurb. The fuller "Apex" profile was not copied into `apex-workflow` because it contains private team detail.
- **Empty descriptions:** room entries such as Home Base, The Bridge, The Shop, The Build Bay, and other rooms have empty `description` fields. They are rooms, not part of the 28 template bots.
- **Ten unreadable template share links** (checked earlier; all public fetches returned 404, while a known public template loaded successfully). Those share ids were not used as sources and no skill content was guessed from them. The ids themselves are omitted from this public copy.

## Skill shape

Every reusable skill has YAML frontmatter (`name`, one-line `description` starting with "Use when ...") and these sections:

- **Job** — the one job of the role
- **Abilities** — what it can do
- **Workflow** — step-by-step way of working (setup only as needed, then the recurring job)
- **Hard limits** — what it must never do without an exact yes, and what it must never invent
- **Handoffs** — generic teammate roles, not a private roster

## How to install

Copy this `skills/bot-workflows/` folder (or any individual `<slug>/` subfolder) into your skills library, or load the skills via Cursor skills. Each skill is a folder containing a `SKILL.md` with YAML frontmatter (`name` and `description`). After copying, load a skill by its slug or add that name to a bot's skill list.

These files are reusable recipes. They are not installed into a shared skill library by this playbook alone. Do not paste private profiles into a public hub.
