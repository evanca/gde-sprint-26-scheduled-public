// Pure, dependency-free maintenance logic for the Nightly Maintenance Bot.
// Browser- and Node-safe (no fs / no I/O) so the dashboard, the runner, and the
// tests all share one source of truth.

export const SEVERITY = { high: 3, moderate: 2, low: 1 };

export const HEALTH_LABELS = {
  "action-needed": "Action needed",
  "attention": "Needs attention",
  "healthy": "Healthy"
};

// Scan a dependency/advisory manifest into a structured report.
export function scan(manifest) {
  const deps = manifest?.dependencies || [];
  const outdated = deps.filter((d) => d.current !== d.latest);
  const advisories = deps
    .filter((d) => d.advisory)
    .map((d) => ({ name: d.name, ...d.advisory }));
  const counts = { high: 0, moderate: 0, low: 0 };
  for (const a of advisories) {
    if (counts[a.severity] !== undefined) counts[a.severity] += 1;
  }
  return {
    total: deps.length,
    outdated,
    advisories,
    upToDate: deps.length - outdated.length,
    counts
  };
}

// Overall project health from a scan.
export function health(report) {
  if (report.counts.high > 0) return "action-needed";
  if (report.counts.moderate > 0 || report.outdated.length > 0) return "attention";
  return "healthy";
}

// Highest-severity-first ordering for advisories.
export function bySeverity(advisories) {
  return [...advisories].sort((a, b) => (SEVERITY[b.severity] || 0) - (SEVERITY[a.severity] || 0));
}

// A dated Markdown status digest — the nightly artifact left for review.
export function buildDigest(report, date) {
  const lines = [
    `# Nightly maintenance digest — ${date}`,
    "",
    `- Dependencies scanned: ${report.total}`,
    `- Outdated: ${report.outdated.length}`,
    `- Advisories: ${report.advisories.length} (${report.counts.high} high, ${report.counts.moderate} moderate)`,
    `- Status: ${HEALTH_LABELS[health(report)]}`
  ];
  if (report.advisories.length) {
    lines.push("", "## Advisories");
    for (const a of bySeverity(report.advisories)) {
      lines.push(`- **${a.severity}** ${a.name}: ${a.title} (${a.id})`);
    }
  }
  if (report.outdated.length) {
    lines.push("", "## Outdated dependencies");
    for (const d of report.outdated) {
      lines.push(`- ${d.name}: ${d.current} → ${d.latest}`);
    }
  }
  lines.push("");
  return lines.join("\n");
}

// A single newest-first CHANGELOG entry summarizing the run.
export function changelogEntry(report, date) {
  return (
    `## ${date} — Nightly maintenance\n` +
    `- Scanned ${report.total} dependencies: ${report.outdated.length} outdated, ` +
    `${report.advisories.length} advisories (${report.counts.high} high). ` +
    `Status: ${HEALTH_LABELS[health(report)]}.\n`
  );
}
