# Bot Workflow Skills

A Cursor plugin with 28 generic, installable workflow skills (one per template bot role). Each skill is a folder with a `SKILL.md` file and YAML frontmatter (`name`, `description`).

This package is also mirrored as Cursor project skills at `.cursor/skills/<slug>/SKILL.md` in the same repository, so Cursor picks them up when the repo is opened.

## Install the plugin

1. In Cursor, install this plugin from the local folder `plugins/tam-bot-workflow-skills/` (the folder that contains `.cursor-plugin/plugin.json`).
2. Or copy that folder into your local Cursor plugins directory as `~/.cursor/plugins/local/tam-bot-workflow-skills/`.
3. After install, load a skill by its slug or describe a matching task. Do not paste private profiles into a public hub.

## Use as project skills (no plugin install)

Open this repository in Cursor. Skills under `.cursor/skills/` are picked up for the project automatically. You can also copy any `<slug>/` folder into your own skills library.

## Skills included

The 28 slugs live under `skills/` in this plugin (and under `.cursor/skills/` in the repo). See `skills/bot-workflows/README.md` in the repository for the role list and how each skill is shaped.
