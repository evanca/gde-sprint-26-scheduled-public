# Task: Dependency scan

Read `data/manifest.json`. A dependency is **outdated** when `current !== latest`.

- Collect the outdated dependencies (name, current, latest).
- Count them.

This is the first half of `scan(manifest)` in `js/maintain.js`. Outdated
dependencies push project health to at least **Needs attention**.
