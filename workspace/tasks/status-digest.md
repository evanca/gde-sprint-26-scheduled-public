# Task: Status digest

`buildDigest(report, date)` returns a dated Markdown digest written to
`reports/<date>-digest.md`:

- A heading with the date.
- Counts: scanned, outdated, advisories (high / moderate), overall status.
- An **Advisories** section, highest severity first.
- An **Outdated dependencies** section (`name: current → latest`).

The digest is the dated artifact left for review after each nightly run.
