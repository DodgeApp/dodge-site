@AGENTS.md

## Claude Code

- Subagents are in `.claude/agents/`. Developers and `code-reviewer` run on Sonnet. `problem-solver` runs on Opus and is used only with Declan's explicit approval.
- `.cursor/` belongs to Cursor. Leave it, and ignore the model names listed under "Specialists" above.
- `.claude/settings.json` asks before push, merge, deploy, `gcloud`, version and archive commands, and blocks reading secret files. Do not work around either by rephrasing a command.
- Never commit, push, merge, deploy, bump a version or archive unless Declan asks.
- Run `code-reviewer` after a meaningful feature or substantial fix, not for tiny edits.
- Merging to `main` publishes the live site through Vercel, so treat a merge as a deploy.
