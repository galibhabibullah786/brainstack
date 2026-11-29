---
name: sort-inbox-note
description: Sort a flagged stale inbox note into its target domain folder or flag it for review.
---

# Sort Inbox Note

## When to Use

Invoke ONLY when the user explicitly confirms they want a flagged stale inbox note sorted (triggered manually after an `inbox-staleness-check.md` warning, never automatically).

## Procedure

1. Read the target note in `content/_inbox/`.
2. Inspect existing `content/<domain>/_index.md` files and `_tag-registry.yml` to determine the best-fit domain.
3. Evaluate confidence:
   - **High confidence:** Move the file to `content/<domain>/<note-slug>.md` and update its frontmatter `tags` and `type` to match the vault schema.
   - **Low confidence or ambiguous (fits two domains equally):** Do NOT guess. Move the file to `content/_needs-review/<note-slug>.md` with a one-line comment explaining the ambiguity, and tell the user directly.
