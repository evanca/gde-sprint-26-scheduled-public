# Project context: lumen-status

<!-- VERIFY: does /schedule consume GEMINI.md as project context? The docs do not
     confirm that Scheduled Tasks read a routine/context file. Treat this file as
     human-facing project notes; keep the scheduled instruction self-contained
     (embed the routine steps in the /schedule prompt). -->

This is an **uncoupled** project — it has no AI runtime of its own. A scheduled
agent operates on it on a timer, outside any interactive chat session.

## Nightly maintenance routine

When asked to run nightly maintenance, perform exactly these steps and then stop:

1. **Scan** `data/manifest.json` for dependencies where `current !== latest`
   (outdated) and for any entry carrying an `advisory` (with `severity`).
2. **Regenerate the status digest**: write `reports/<YYYY-MM-DD>-digest.md` with the
   counts (scanned, outdated, advisories by severity), the overall health, and the
   advisory and outdated lists.
3. **Update the changelog**: prepend a dated entry to `CHANGELOG.md` (newest first)
   summarizing the run.
4. Leave the dated artifacts for review. Do not modify application code.

The deterministic implementation of this routine is `maintain.mjs` (logic in
`js/maintain.js`). Prefer running it directly; use it as the source of truth for
the digest and changelog format.

## Constraints

- No network calls; the manifest is the only source of dependency data.
- Idempotent per day: re-running for the same date overwrites that day's digest.
- This routine must complete unattended (no GUI, no chat), so never ask for confirmation.
