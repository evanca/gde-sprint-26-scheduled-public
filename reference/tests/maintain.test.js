import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { scan, health, buildDigest, changelogEntry, bySeverity } from "../js/maintain.js";

async function manifest() {
  return JSON.parse(await readFile(new URL("../data/manifest.json", import.meta.url), "utf8"));
}

const DATE = "2026-06-14";

// --- Scan -------------------------------------------------------------------

test("scan flags outdated dependencies (current !== latest)", async () => {
  const report = scan(await manifest());
  const names = report.outdated.map((d) => d.name);
  assert.deepEqual(names.sort(), ["lodash", "marked", "vite"]);
  assert.equal(report.upToDate, report.total - report.outdated.length);
});

test("scan collects advisories and counts them by severity", async () => {
  const report = scan(await manifest());
  assert.equal(report.advisories.length, 2);
  assert.equal(report.counts.high, 1);
  assert.equal(report.counts.moderate, 1);
});

test("a clean manifest scans as healthy", () => {
  const report = scan({ dependencies: [{ name: "a", current: "1.0.0", latest: "1.0.0" }] });
  assert.equal(report.outdated.length, 0);
  assert.equal(report.advisories.length, 0);
  assert.equal(health(report), "healthy");
});

// --- Health -----------------------------------------------------------------

test("a high advisory sets health to action-needed", async () => {
  assert.equal(health(scan(await manifest())), "action-needed");
});

test("outdated-only (no advisory) is attention, not action-needed", () => {
  const report = scan({ dependencies: [{ name: "vite", current: "5.0.0", latest: "5.2.11" }] });
  assert.equal(health(report), "attention");
});

// --- Digest -----------------------------------------------------------------

test("buildDigest is dated and reports the counts", async () => {
  const digest = buildDigest(scan(await manifest()), DATE);
  assert.match(digest, new RegExp(DATE));
  assert.match(digest, /Dependencies scanned: 5/);
  assert.match(digest, /Advisories: 2 \(1 high/);
});

test("buildDigest lists advisories highest severity first", async () => {
  const digest = buildDigest(scan(await manifest()), DATE);
  assert.ok(digest.indexOf("marked") < digest.indexOf("lodash"), "high advisory must precede moderate");
});

test("bySeverity orders high before moderate before low", () => {
  const ordered = bySeverity([
    { severity: "low" }, { severity: "high" }, { severity: "moderate" }
  ]).map((a) => a.severity);
  assert.deepEqual(ordered, ["high", "moderate", "low"]);
});

// --- Changelog --------------------------------------------------------------

test("changelogEntry is a dated, single-entry summary", async () => {
  const entry = changelogEntry(scan(await manifest()), DATE);
  assert.match(entry, new RegExp(`## ${DATE} — Nightly maintenance`));
  assert.match(entry, /Scanned 5 dependencies: 3 outdated, 2 advisories \(1 high\)/);
});
