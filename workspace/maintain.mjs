#!/usr/bin/env node
// Nightly Maintenance Bot — the uncoupled maintenance runner.
//
// Run once and exit (no GUI, no chat session). It scans data/manifest.json,
// regenerates a dated status digest under reports/, and prepends a CHANGELOG.md
// entry — the dated artifacts left for review. Run it directly as a "run once"
// sanity check; in Antigravity 2.0 a Scheduled Task runs the same routine on a
// timer with no editor or GUI open.
//
// The maintenance logic lives in js/maintain.js (pure, unit-tested offline). This
// file is the thin I/O wrapper. `run(root, date)` is exported for tests.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { scan, buildDigest, changelogEntry } from "./js/maintain.js";

const ENTRIES_MARKER = "<!-- entries -->\n";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function run(root, date) {
  const manifest = JSON.parse(readFileSync(`${root}/data/manifest.json`, "utf8"));
  const report = scan(manifest);

  mkdirSync(`${root}/reports`, { recursive: true });
  const digestPath = `${root}/reports/${date}-digest.md`;
  writeFileSync(digestPath, buildDigest(report, date));

  const changelogPath = `${root}/CHANGELOG.md`;
  let changelog = existsSync(changelogPath)
    ? readFileSync(changelogPath, "utf8")
    : `# Changelog\n\nMaintenance entries are added by the Nightly Maintenance Bot, newest first.\n\n${ENTRIES_MARKER}`;
  if (!changelog.includes(ENTRIES_MARKER)) changelog += `\n${ENTRIES_MARKER}`;
  changelog = changelog.replace(ENTRIES_MARKER, `${ENTRIES_MARKER}\n${changelogEntry(report, date)}`);
  writeFileSync(changelogPath, changelog);

  return { digestPath, changelogPath, report };
}

function isMain() {
  return process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
}

if (isMain()) {
  const root = process.env.GEMINI_PROJECT_DIR || ".";
  const dateArg = process.argv.find((a) => a.startsWith("--date="));
  const date = dateArg ? dateArg.split("=")[1] : today();
  const { digestPath, report } = run(root, date);
  console.log(
    `Nightly maintenance complete for ${date}: ${report.total} deps, ` +
    `${report.outdated.length} outdated, ${report.advisories.length} advisories. ` +
    `Wrote ${digestPath}.`
  );
}
