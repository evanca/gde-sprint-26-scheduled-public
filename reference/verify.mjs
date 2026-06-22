import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const read = (rel) => readFile(new URL(rel, import.meta.url), "utf8");
const readJson = async (rel) => JSON.parse(await read(rel));

// --- App shell ---
const html = await read("./index.html");
const css = await read("./css/index.css");
assert.match(html, /id="summary"/, "summary element is required");
assert.match(html, /id="deps"/, "dependency table is required");
assert.match(html, /id="digest"/, "digest preview is required");
assert.match(css, /@media/, "responsive styles are required");

// --- Manifest integrity ---
const manifest = await readJson("./data/manifest.json");
assert.ok(Array.isArray(manifest.dependencies) && manifest.dependencies.length > 0, "manifest needs dependencies");
const validSeverity = new Set(["high", "moderate", "low"]);
for (const dep of manifest.dependencies) {
  assert.ok(dep.name, "each dependency needs a name");
  assert.ok(dep.current && dep.latest, `dependency ${dep.name} needs current and latest`);
  if (dep.advisory) {
    assert.ok(validSeverity.has(dep.advisory.severity), `advisory on ${dep.name} has an unknown severity`);
    assert.ok(dep.advisory.id && dep.advisory.title, `advisory on ${dep.name} needs id and title`);
  }
}

// --- Project assets present ---
const changelog = await read("./CHANGELOG.md");
assert.match(changelog, /<!-- entries -->/, "CHANGELOG.md needs the entries marker");
await read("./GEMINI.md");

console.log("Static verification passed.");
