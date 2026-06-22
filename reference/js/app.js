import { scan, health, buildDigest, HEALTH_LABELS } from "./maintain.js";

const summaryEl = document.querySelector("#summary");
const healthEl = document.querySelector("#health");
const depsBody = document.querySelector("#deps tbody");
const digestEl = document.querySelector("#digest");
const errorBox = document.querySelector("#error");

function showError(message) {
  errorBox.hidden = false;
  errorBox.textContent = message;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function depState(dep) {
  if (dep.advisory) return { key: "advisory", label: dep.advisory.severity };
  if (dep.current !== dep.latest) return { key: "outdated", label: "outdated" };
  return { key: "ok", label: "up to date" };
}

function render(manifest) {
  const report = scan(manifest);
  const level = health(report);

  summaryEl.textContent =
    `${report.total} dependencies · ${report.outdated.length} outdated · ` +
    `${report.advisories.length} advisories (${report.counts.high} high, ${report.counts.moderate} moderate)`;

  healthEl.className = `health level-${level}`;
  healthEl.textContent = HEALTH_LABELS[level];

  depsBody.innerHTML = (manifest.dependencies || []).map((dep) => {
    const state = depState(dep);
    return `
      <tr class="state-${state.key}">
        <td>${dep.name}</td>
        <td>${dep.current}</td>
        <td>${dep.latest}</td>
        <td>${dep.advisory ? `${dep.advisory.title} (${dep.advisory.id})` : "—"}</td>
        <td><span class="badge state-${state.key}">${state.label}</span></td>
      </tr>
    `;
  }).join("");

  digestEl.textContent = buildDigest(report, today());
}

async function load() {
  try {
    const manifest = await fetch("data/manifest.json").then((r) => r.json());
    render(manifest);
  } catch (cause) {
    showError("Could not load the manifest. Serve the folder so the data/ files resolve.");
  }
}

load();
