# Brainstack

<div style="display: flex; flex-direction: row; gap: 5px; justify-content: center; flex-wrap: wrap; align-items: center; margin-bottom: 20px;">

![Deploy Status](https://github.com/galibhabibullah786/brainstack/actions/workflows/cd.yml/badge.svg)
![CI](https://github.com/galibhabibullah786/brainstack/actions/workflows/ci.yml/badge.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/galibhabibullah786/brainstack)](https://github.com/galibhabibullah786/brainstack/commits/main)
[![Open Issues](https://img.shields.io/github/issues/galibhabibullah786/brainstack)](https://github.com/galibhabibullah786/brainstack/issues)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](.github/CONTRIBUTING.md)
[![Built with Obsidian](https://img.shields.io/badge/Built%20with-Obsidian-7C3AED?logo=obsidian)](https://obsidian.md/)
[![Built with Quartz](https://img.shields.io/badge/Published%20with-Quartz-1E88E5)](https://quartz.jzhao.xyz/)

</div>

A personal knowledge management vault built in Obsidian, version-controlled on GitHub, and published as a static site via Quartz. Designed around atomic notes, Maps of Content (MOCs), and active-recall spaced repetition for long-term retention of technical knowledge.

---

## Table of Contents
- [Getting Started (Initial Setup)](#getting-started-initial-setup)
- [Recommended Plugin Settings](#recommended-plugin-settings)
- [Retention Workflow: Flashcards vs. Whole-Note Review](#retention-workflow-flashcards-vs-whole-note-review)
- [Useful Hotkeys](#useful-hotkeys)
- [Tips](#tips)
- [Troubleshooting](#troubleshooting)
- [Syncing Obsidian Settings (Plugins & Config)](#syncing-obsidian-settings-plugins--config)
- [Repository Structure](#repository-structure)
- [Contributing](#contributing)
- [License](#license)

---

## Getting Started (Initial Setup)

1. **Clone the repo** (contributors: fork first, then clone your fork):
   ```bash
   git clone https://github.com/galibhabibullah786/brainstack.git
   ```

2. **Install Obsidian** — [download here](https://obsidian.md/download) (free, all platforms).

3. **Open the folder as a vault**: Obsidian → "Open folder as vault" → select the cloned repo's root directory.

4. **Enable Community Plugins**: New/untrusted vaults open in **Restricted Mode** by default as a security measure. Go to Settings → Community plugins → disable Restricted Mode → "Turn on community plugins."

5. **Install the required plugin set** (not auto-installed from git — see [Syncing Obsidian Settings](#syncing-obsidian-settings-plugins--config) for why):

   | Plugin | Type | Purpose |
   |---|---|---|
   | Templates (core plugin) | Built-in | Insert note templates from `_templates/` |
   | Spaced Repetition | Community | Flashcard review (`#flashcards` tag) **and** whole-note review (`#review` tag) — two independent queues, one plugin |
   | Excalidraw | Community | Situational freeform diagrams |

   Install each via Settings → Community plugins → Browse → search by name → Install → Enable. The authoritative list of which plugins *should* be enabled lives in `.obsidian/community-plugins.json` (committed to this repo) — cross-check against that file if unsure what to install.

6. **(Optional / Contributors) Build or preview the Quartz site locally**:
   ```bash
   npm ci
   npm run build      # outputs static site to public/
   npm run preview    # builds and serves locally with live reload
   ```

---

## Recommended Plugin Settings

Plugin UI labels can shift across Obsidian and community plugin updates, so treat the items below as **configuration intent** (located under **Settings → Core plugins** or **Settings → Community plugins**):

**Templates (core plugin)**
- Set the template folder location to `_templates`.

**Spaced Repetition** *(see the [official Spaced Repetition docs](https://www.stephenmwangi.com/obsidian-spaced-repetition/) for current UI labels)*
- **Flashcard tag:** Keep `#flashcards` (changing it vault-wide requires re-tagging notes).
- **Note review tag:** Keep `#review`.
- **Algorithm:** Choose **FSRS** (modern default) or **SM-2** — either works well.
- **Schedule / Data Storage:** Prefer storing scheduling data in the **plugin's own data/JSON file** *(Recommended)* to keep `.md` notes free of `` scheduling comments and `sr-*` frontmatter (alternatively, storing schedules inside notes makes review history travel with each file in Git). If `` comments do appear in `.md` files, strip and restage them before committing:

  ```bash
  # Clean specific files and stage them
  npm run clean:sr -- content/cs/your-note.md

  # Clean all staged .md files and restage them
  npm run clean:sr -- --staged

  # Clean all .md files under content/ (without staging)
  npm run clean:sr -- --all

  # Optional: auto-run on every commit via the included Git pre-commit hook
  git config core.hooksPath .githooks
  ```
- **Note Review Queue:** Enable auto-opening the next note after review if you want frictionless back-to-back whole-note review sessions.

**Excalidraw**
- Leave on defaults; this is a situational tool, not a daily-driver — no settings tuning needed up front.

---

## Retention Workflow: Flashcards vs. Whole-Note Review

**Flashcards (facts, definitions, specific recall)**
1. In any note, add `#flashcards` above the card(s) you want reviewed.
2. Write cards using `Question::Answer`, multi-line (`?`), or cloze (`==highlight==`) syntax.
3. Start a review session from the **Command Palette** (search for `Spaced Repetition: Review flashcards`).
4. Rate your recall after each card — this schedules its next review date.

**Whole-note review (concepts, troubleshooting write-ups, literature notes)**
1. Add `#review` to any note's body.
2. Open the Notes Review Queue in the sidebar via the **Command Palette** (search for `Spaced Repetition: Open Notes Review Queue`).
3. Read the note, then rate it **Easy / Good / Hard** from the right-click menu or Command Palette.
4. The note is rescheduled automatically based on your rating — no separate data file to maintain manually.

A single note can carry both tags if it contains both prose *and* flashcards — they're tracked independently.

---

## Useful Hotkeys

Core Obsidian defaults (unchanged by this vault's config):

| Action | Windows/Linux | macOS |
|---|---|---|
| Command palette | `Ctrl+P` | `Cmd+P` |
| Quick switcher (jump to note) | `Ctrl+O` | `Cmd+O` |
| Open graph view (global) | `Ctrl+G` | `Cmd+G` |
| Search all files | `Ctrl+Shift+F` | `Cmd+Shift+F` |
| Toggle edit/reading view | `Ctrl+E` | `Cmd+E` |
| Open settings | `Ctrl+,` | `Cmd+,` |

Plugin commands **without a shipped default** — assign these yourself in Settings → Hotkeys for speed, since they're used daily in this vault's retention workflow:

| Command | Suggested binding |
|---|---|
| Open Notes Review Queue in sidebar | `Ctrl+Shift+R` |
| Review flashcards from all notes | `Ctrl+Shift+F` *(if not already taken — check first)* |
| Review note as Easy / Good / Hard | leave on right-click menu, or bind only if you review 10+ notes/day |

> Tip: the Command Palette always shows a command's current hotkey next to its name — if you forget what you bound something to, `Ctrl/Cmd+P` and typing the command name is the fastest way to check.

---

## Tips

- **Filter Graph View to real notes only**: In Obsidian's Graph view, open the Settings gear icon → **Filters** and set the search filter to:
  ```
  path:content/ -file:_index
  ```
  This filters out non-note files (such as `_templates/`, `_attachments/`, and `_index.md` MOC files) so only actual notes are shown.

---

## Troubleshooting

See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for guides on:

- Finding and fixing **orphan notes** and **broken links** (via Obsidian Graph View, Backlinks/Outgoing Links, and the terminal audit script)
- Resolving **Obsidian plugin / Restricted Mode** issues after cloning
- Debugging **Quartz build and TypeScript check** errors

---

## Syncing Obsidian Settings (Plugins & Config)

Obsidian does **not** auto-reinstall plugin code from a synced `.obsidian/` folder — it only remembers which plugins are *enabled*, not their actual files. Here's exactly what this repo commits vs. ignores, and why:

**Committed (safe, low-noise, genuinely useful to sync):**
- `.obsidian/community-plugins.json` — the list of which plugins should be enabled
- `.obsidian/core-plugins.json`
- `.obsidian/appearance.json`
- `.obsidian/hotkeys.json`
- `.obsidian/snippets/`
- Per-plugin `data.json` files — **only after individual manual review for secrets/API keys**

**Never committed:**
- `workspace.json` / `workspace-mobile.json` — changes constantly, pure merge-conflict noise, carries no useful shared information
- `.obsidian/plugins/*/main.js`, `manifest.json`, `styles.css` — actual plugin code; must be installed manually via the Community Plugins browser (see step 5 above)
- `.obsidian/cache/`, `.obsidian/plugins/*/cache/`
- Any plugin `data.json` not yet reviewed for embedded secrets

**Realistic best case after cloning:** one manual step — click "Install" for each plugin by name — and everything else (theme, hotkeys, snippets, which tags trigger which review queue) arrives automatically via git.

---

## Repository Structure

```
.
├── AGENTS.md
├── .agents/
│   ├── rules/
│   └── skills/
├── .github/
│   ├── workflows/
│   ├── CODEOWNERS
│   └── CONTRIBUTING.md
├── .githooks/              # Optional Git hooks (e.g., pre-commit SR comment cleanup)
├── scripts/                # Utility scripts (e.g., clean-sr-comments.mjs)
├── quartz/                 # Quartz v4 static site generator internals
├── quartz.config.ts        # Quartz site & plugin configuration
├── quartz.layout.ts        # Quartz page layout & component configuration
├── package.json            # Node scripts (build, preview, check) & dependencies
├── tsconfig.json           # TypeScript configuration
├── _templates/
├── _attachments/
├── _tag-registry.yml
└── content/
    ├── _index.md
    ├── cs/
    ├── psychology/
    ├── productivity/
    └── _inbox/
```

## Contributing

See [CONTRIBUTING.md](.github/CONTRIBUTING.md) for the full fork → branch → PR workflow and branch protection rules.

## License

This project is licensed under the [MIT License](LICENSE).