---
name: extract-atomic-note
description: Pull an atomic idea out of a literature note or long source note into a draft fact-concept note.
---

# Extract Atomic Note

## When to Use

Invoke when the user asks to pull an idea out of a `literature-note` or long source note.

## Procedure

1. Identify the core atomic claim or concept to extract.
2. Draft a candidate atomic note (`title` + body) using `_templates/fact-concept.md`.
3. Set `status: ai-draft` and `created:` to today's ISO date (`YYYY-MM-DD`).
4. Link the new atomic note back to its source `literature-note` using `[[source-note-slug]]`, and add the new note's link under `## Extracted Atomic Notes` in the source `literature-note`.
5. Never present AI's draft wording as final: explicitly instruct the user that they must rewrite the body in their own words before `status` can move from `ai-draft` to `rewritten`.
