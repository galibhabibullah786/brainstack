# Contributing to Brainstack

Thank you for contributing! This repository uses an explicit **two-tier workflow** to keep outside contributions clean and reviewable while allowing the repository owner to maintain the personal vault efficiently.

## Contributors (Fork & Pull Request)

All external contributors must use the standard fork-and-PR workflow:

1. **Fork** this repository to your own GitHub account.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your-username>/brainstack.git
   cd brainstack
   ```
3. **Add the upstream remote** and pull the latest changes before starting work:
   ```bash
   git remote add upstream https://github.com/galibhabibullah786/brainstack.git
   git pull upstream main
   ```
4. **Create a new local branch** for your change (`git checkout -b <branch-name>`).
5. **Make atomic commits** following the naming, frontmatter, and folder conventions in [AGENTS.md](../AGENTS.md).
6. **Sync with upstream again** before finishing:
   ```bash
   git pull upstream main
   ```
   Merge or rebase locally (squash if you have many small commits).
7. **Push** your branch to your fork (`git push origin <branch-name>`) and **open a Pull Request** against `upstream` `main`.

### Contributor Rules

- Pull requests require **all CI checks to pass** and **at least one approving review** before merging.
- **No force-pushing** and **no direct pushes to `main`**.

## Repository Owner / Admin

The repository owner/admin (`@galibhabibullah786`) is explicitly permitted to bypass the pull request requirement and force-push directly to `main`, configured via GitHub's **"specify who can bypass required pull requests"** and **"specify who can force push"** branch protection settings.

This asymmetry is **intentional** — not an oversight — so personal vault maintenance stays frictionless while external contributions go through review and CI.
