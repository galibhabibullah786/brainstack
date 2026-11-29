# Inbox Staleness Check

- **Trigger:** Before producing the **final** response in any Antigravity session where files were created or edited, check whether the inbox-staleness scan has already run in this session.
- **Frequency:** Run at most once per session, near the end — never after every individual edit.
- **Action:** Scan `content/_inbox/` for notes whose `created:` date is 30 or more days old.
- **Output:** If any stale notes are found, report them in the final chat response as a `WARNING` listing:
  - filename
  - days stale
  - one-line suggested domain
- **Constraint:** Flag-only rule. Do NOT move or edit any files automatically. Actual sorting happens only via the `sort-inbox-note` skill, and only when the user explicitly requests it after seeing the warning.
