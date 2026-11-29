---
name: check-before-create
description: Fast shallow search of existing note titles and tags before drafting a new atomic note.
---

# Check Before Create

## When to Use

Invoke when about to draft any new atomic note (`fact-concept`, `process-troubleshooting`, or `literature-note`).

## Procedure

1. Perform a fast, shallow search of existing note titles and `tags:` in `content/` for overlapping claims (do NOT do deep multi-note research — keep this quick).
2. Branch on what is found:
   - **Identical claim exists:** Do NOT create a new note; propose linking the new source or context to the existing note instead.
   - **Near-duplicate exists:** Ask the user whether this is a genuine refinement (link as `extends/builds-on`) or a restatement (should be merged).
   - **Nothing overlaps:** Create the new note, and before considering it complete, add at least one outbound `[[link]]` to the closest related existing note.
