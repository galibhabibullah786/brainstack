---
name: generate-moc-entry
description: Add a curated link entry for a new atomic note to a domain's _index.md MOC.
---

# Generate MOC Entry

## When to Use

Invoke when a new atomic note needs to be added to a domain's `_index.md` (MOC).

## Procedure

1. Open the target `content/<domain>/_index.md` and count existing linked items.
2. If the MOC already has **25 items**, do NOT append — propose splitting the MOC into sub-MOCs instead.
3. Otherwise, add a single line linking to the note (`[[note-slug]]`), followed by a short (one-sentence) curatorial comment describing why it belongs or what it adds. Never add a bare link.
