---
name: audit-tag-registry
description: Audit _tag-registry.yml and note frontmatter tags for near-duplicates or overlapping tags.
---

# Audit Tag Registry

## When to Use

Invoke ONLY when the user manually requests a tag audit (on-demand only, never scheduled or automatic).

## Procedure

1. Read `_tag-registry.yml` and scan the `tags:` frontmatter field across all notes in `content/`.
2. Identify near-duplicate, synonymous, or overlapping tags (e.g., `network` vs `networking`) as well as unregistered tags.
3. Report candidate merges and cleanups to the user.
4. Do NOT merge or edit tags automatically — only the user decides and edits `_tag-registry.yml`.
