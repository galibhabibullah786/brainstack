# Frontmatter Schema

Every note MUST include this mandatory core YAML frontmatter block:

- `title:` — Human-readable string (required even though filenames are `kebab-case`).
- `tags:` — List of topic/subject tags only (never note type or status).
- `status:` — One of `ai-draft | rewritten | linked`.
- `publish:` — Boolean `true | false` (default `false`; means "featured on public site," NOT "private/public").
- `type:` — One of `fact-concept | process-troubleshooting | literature-note | moc`.
- `created:` — ISO date (`YYYY-MM-DD`), REQUIRED on every note for inbox-staleness checking.

## Type-Specific Additive Fields

Do not remove core fields; only add type-specific fields:

- `process-troubleshooting` adds: `symptoms`, `root-cause`, `fix-steps`
- `literature-note` adds: `source-url`, `author`, `extracted-date`
