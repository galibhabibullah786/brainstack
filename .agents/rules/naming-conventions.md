# Naming Conventions

- All files and folders MUST use pure `kebab-case` (lowercase, hyphen-separated).
- **Exception:** Underscore-prefixed names are reserved exclusively for system/special (non-domain-content) paths:
  - `_index.md`
  - `_templates/`
  - `_attachments/`
  - `_inbox/`
  - `_tag-registry.yml`
- Attachment filenames in `_attachments/` MUST follow `<note-slug>--<description>.<ext>` (e.g., `tcp-handshake--diagram.png`) to prevent collisions in the flat folder.
