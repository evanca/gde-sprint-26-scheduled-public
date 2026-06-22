# Task: Changelog entry

`changelogEntry(report, date)` returns one newest-first entry that the runner
prepends to `CHANGELOG.md` (after the `<!-- entries -->` marker):

```
## <date> — Nightly maintenance
- Scanned N dependencies: X outdated, Y advisories (Z high). Status: <health>.
```

Re-running for the same date overwrites that day's digest but adds a changelog
entry, so the changelog is the run history.
