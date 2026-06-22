// Pure, dependency-free maintenance logic for the Nightly Maintenance Bot.
// Browser- and Node-safe (no fs / no I/O) so the dashboard, the runner, and the
// tests all share one source of truth.
//
// ⚠️ STARTER STUB: these functions do nothing yet, so the bot detects no outdated
// dependencies and no advisories, and writes an empty digest. Implement them from
// the briefs in ../tasks/*.md until `node --test` is green.

export const SEVERITY = { high: 3, moderate: 2, low: 1 };

export const HEALTH_LABELS = {
  "action-needed": "Action needed",
  "attention": "Needs attention",
  "healthy": "Healthy"
};

export function scan(_manifest) {
  // TODO(codelab): see tasks/dependency-scan.md and tasks/advisory-check.md.
  // Return { total, outdated, advisories, upToDate, counts: { high, moderate, low } }.
  return { total: 0, outdated: [], advisories: [], upToDate: 0, counts: { high: 0, moderate: 0, low: 0 } };
}

export function health(_report) {
  // TODO(codelab): "action-needed" for any high advisory, "attention" for outdated
  // or moderate, otherwise "healthy".
  return "healthy";
}

export function bySeverity(advisories) {
  // TODO(codelab): sort highest severity first using SEVERITY.
  return advisories;
}

export function buildDigest(_report, date) {
  // TODO(codelab): see tasks/status-digest.md. Return the dated Markdown digest.
  return `# Nightly maintenance digest — ${date}\n`;
}

export function changelogEntry(_report, date) {
  // TODO(codelab): see tasks/changelog.md. Return one dated newest-first entry.
  return `## ${date} — Nightly maintenance\n`;
}
