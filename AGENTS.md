# Brainstack

This repository is a personal Obsidian technical knowledge vault published via Quartz to GitHub Pages, built around atomic notes, Maps of Content (MOCs), and Zettelkasten principles.

## Rules

- [naming-conventions.md](.agents/rules/naming-conventions.md) — Kebab-case naming rules, underscore-prefixed system paths, and attachment naming format.
- [frontmatter-schema.md](.agents/rules/frontmatter-schema.md) — Mandatory core YAML frontmatter fields, type-specific additive fields, and `created` date requirement.
- [folder-structure.md](.agents/rules/folder-structure.md) — Shallow `content/<domain>/` layout, 25-item MOC limit, global `_templates/` and `_attachments/`, and `_inbox/`.
- [visual-placement.md](.agents/rules/visual-placement.md) — Native `![[...]]` image embed placement directly below the illustrated claim, without bottom galleries.
- [inbox-staleness-check.md](.agents/rules/inbox-staleness-check.md) — End-of-session scan of `content/_inbox/` for notes 30+ days old, surfaced as a non-mutating warning.

## Skills

- [extract-atomic-note](.agents/skills/extract-atomic-note/SKILL.md) — Invoke when pulling an atomic idea out of a literature note or long source note.
- [sort-inbox-note](.agents/skills/sort-inbox-note/SKILL.md) — Invoke when the user explicitly confirms sorting a flagged stale inbox note.
- [generate-moc-entry](.agents/skills/generate-moc-entry/SKILL.md) — Invoke when adding a new atomic note to a domain's `_index.md` MOC.
- [audit-tag-registry](.agents/skills/audit-tag-registry/SKILL.md) — Invoke when the user manually requests a tag audit across notes and `_tag-registry.yml`.
- [check-before-create](.agents/skills/check-before-create/SKILL.md) — Invoke before drafting any new atomic note to check for existing or overlapping claims.

Rules are always loaded. Skills are loaded only when a matching task is requested.
