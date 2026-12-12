import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = (path) => readFileSync(path, "utf8").replace(/^\uFEFF/, "");
const projects = JSON.parse(read("projects.json"));
assert.equal(projects.length, 27, "Expected all 27 public repositories");
assert.equal(new Set(projects.map((p) => p.name)).size, projects.length);
for (const p of projects) {
  assert.ok(p.description && p.stack.length && p.flow.length === 3, p.name);
  assert.ok(p.url.startsWith("https://github.com/f2236/"), p.name);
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
