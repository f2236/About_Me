import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = (path) => readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const projects = JSON.parse(read("projects.json"));
assert.equal(
  projects.length,
  32,
  "Expected 27 public repositories and 5 additional CV projects",
);
assert.equal(projects.filter((p) => p.url).length, 27);
assert.equal(new Set(projects.map((p) => p.name)).size, projects.length);
for (const p of projects) {
  assert.ok(p.description && p.stack.length && p.flow.length === 3, p.name);
  if (p.url) assert.ok(p.url.startsWith("https://github.com/f2236/"), p.name);
  else assert.equal(p.source, "CV");
  if (p.demo) assert.equal(new URL(p.demo).protocol, "https:");
}
const html = read("index.html");
for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
  assert.ok(html.includes(`id="${id}"`), `Missing anchor ${id}`);
for (const [, asset] of html.matchAll(/(?:src|href)="([^"#]+)"/g))
  if (!/^(https?:|mailto:|tel:)/.test(asset))
    assert.ok(existsSync(asset), `Missing asset ${asset}`);
assert.ok(!html.includes("your.email@example.com"));
console.log(
  `Validated ${projects.length} repositories, unique links, local assets, and section anchors.`,
);

for (const file of ["index.html", "app.js", "projects.json"]) {
  const source = read(file);
  assert.ok(
    !/[\u00c2\u00c3\u00e2\ufffd]/.test(source),
    `Possible broken character encoding in ${file}`,
  );
  assert.ok(
    [...source].every((c) => c.charCodeAt(0) < 128),
    `Use ASCII source and character escapes in ${file}`,
  );
}
assert.ok(
  html.includes("Sevteq Solutions") &&
    html.includes("FAST National University"),
);
assert.ok(html.includes("PRIVATE REPOSITORIES"));
