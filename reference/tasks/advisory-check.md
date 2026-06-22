# Task: Advisory check

Any dependency in `data/manifest.json` carrying an `advisory` object is flagged.

- Collect advisories as `{ name, id, severity, title }`.
- Count by severity (`high`, `moderate`, `low`).
- A single **high** advisory sets project health to **Action needed**.

This is the second half of `scan(manifest)` in `js/maintain.js`.
