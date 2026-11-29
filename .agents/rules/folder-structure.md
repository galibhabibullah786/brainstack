# Folder Structure

- `content/<domain>/` — One shallow folder per subject domain; no deeper nesting.
- Each domain folder has exactly one `_index.md` acting as that domain's MOC:
  - Maximum 25 linked items per MOC; split into sub-MOCs beyond 25.
  - Every link must include a short line of curatorial commentary (never a bare list).
- `_templates/` and `_attachments/` live at the repository root, global and flat — never duplicated per domain.
- `_inbox/` lives at `content/_inbox/` for miscellaneous or unresolved notes.
