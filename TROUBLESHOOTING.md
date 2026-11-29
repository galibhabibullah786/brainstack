# Troubleshooting

Solutions for common Obsidian vault maintenance, linking, plugin sync, and Quartz build issues.

---

## Orphan Notes & Broken Links

### 1. Inside Obsidian (Fastest for Daily Use)

- **Find Orphan Notes (Graph View):**
  1. Open Global Graph View (`Ctrl+G` / `Cmd+G`).
  2. Open the Settings gear → **Filters** and set `path:content/ -file:_index` so only real notes are shown.
  3. Keep **Orphans** toggled **ON** — disconnected notes (no incoming or outgoing links) appear as isolated dots around the outer ring.

- **Find Broken / Unresolved Links:**
  - In Graph View → **Filters**, toggle **Existing files only** **OFF** — unresolved `[[wikilinks]]` appear as faint/ghost nodes you can click to inspect or fix.
  - Or open **Quick Switcher** (`Ctrl+O` / `Cmd+O`): unresolved link targets appear dimmed.

- **Find & Fix Missing Connections (Backlinks & Outgoing Links):**
  - **Backlinks** and **Outgoing Links** core plugins are already enabled in `.obsidian/core-plugins.json`.
  - Check **Backlinks → Unlinked mentions** on any note to turn plain-text mentions into `[[wikilinks]]` with one click.

- **Prevent Broken Links When Renaming/Moving:**
  - Always rename or move notes **inside Obsidian** (never in your OS file explorer) with **Settings → Files and links → Automatically update internal links** enabled so all references across the vault update automatically.
  - For orphan notes, link them from their domain's `_index.md` MOC with a one-sentence curatorial comment and add at least one link in `## Related`.

### 2. Via Terminal (Fast Vault-Wide Audit)

When editing outside Obsidian (or before committing), run this one-liner from the repo root to list all **broken wikilinks**, **broken attachment embeds**, and **orphan notes** (notes with `0` incoming links):

```bash
python -c "
import os, re
notes = {}
for root, _, files in os.walk('content'):
    for f in files:
        if f.endswith('.md'):
            notes[os.path.splitext(f)[0]] = os.path.join(root, f)
atts = set(os.listdir('_attachments')) if os.path.isdir('_attachments') else set()
incoming = {k: 0 for k in notes}
broken_links, broken_atts = [], []
for slug, path in notes.items():
    txt = open(path, encoding='utf-8').read()
    for m in re.finditer(r'!\[\[([^\]|#]+)', txt):
        if m.group(1) not in atts: broken_atts.append((path, m.group(1)))
    for m in re.finditer(r'(?<!!)\[\[([^\]|#]+)', txt):
        target = m.group(1).split('/')[-1]
        if target in incoming: incoming[target] += 1
        else: broken_links.append((path, m.group(1)))
orphans = [p for s, p in notes.items() if incoming[s] == 0 and not s.startswith('_')]
print('Broken links:', broken_links)
print('Broken attachments:', broken_atts)
print('Orphan notes (0 incoming links):', orphans)
"
```

---

## Obsidian Plugins Not Working After Cloning

- **Restricted Mode is active:** Open **Settings → Community plugins** → disable Restricted Mode → **Turn on community plugins**.
- **Plugins are enabled in config but missing:** Obsidian does not auto-install plugin binaries from `.obsidian/`. Install each plugin listed in `.obsidian/community-plugins.json` manually via **Settings → Community plugins → Browse**.

---

## `` Scheduling Comments Appearing in Notes

If Obsidian's Spaced Repetition plugin writes `` comments (or `sr-due` / `sr-interval` / `sr-ease` frontmatter) into `.md` files, run the cleanup script before staging/committing:

```bash
npm run clean:sr -- content/cs/your-note.md   # Clean specific files and stage
npm run clean:sr -- --staged                  # Clean & restage all staged .md files
npm run clean:sr -- --all                     # Clean all .md files under content/
```

To run `--staged` automatically on every commit:

```bash
git config core.hooksPath .githooks
```

---

## Quartz Build & Preview Issues

If `npm run build` or `npm run preview` fails locally:

1. Ensure Node.js `>=22` and npm `>=10.9.2` (per `package.json`).
2. Reinstall clean dependencies:

   ```bash
   npm ci
   ```

3. Run type-checking and build:

   ```bash
   npm run check
   npm run build
   ```
