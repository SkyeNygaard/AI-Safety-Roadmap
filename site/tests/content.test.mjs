import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const siteRoot = new URL("../", import.meta.url);
const repositoryRoot = new URL("../../", import.meta.url);
const atlas = JSON.parse(
  await readFile(new URL("src/generated/atlas.json", siteRoot), "utf8"),
);

test("builds the complete dated research atlas", () => {
  assert.equal(atlas.meta.snapshot, "2026-07-27");
  assert.equal(atlas.landscapes.length, 6);
  assert.equal(atlas.experiments.length, 27);
  assert.equal(
    atlas.experiments.filter((experiment) => experiment.track === "Engineering")
      .length,
    17,
  );
  assert.equal(
    atlas.experiments.filter((experiment) => experiment.track === "Theory")
      .length,
    10,
  );
  assert.ok(atlas.sources.length >= 90);
  assert.ok(atlas.meta.uniqueOutboundLinks >= 95);
});

test("keeps mutable funding statuses in the generated Markdown view", () => {
  const timeSensitive = atlas.funding.groups.find(
    (group) => group.title === "Time-sensitive now",
  );
  const plausible = atlas.funding.groups.find(
    (group) => group.title === "Plausible now",
  );
  const signals = atlas.funding.groups.find(
    (group) => group.title === "Priority signals, not open routes",
  );

  assert.equal(atlas.funding.checked, atlas.meta.snapshot);
  assert.equal(timeSensitive?.opportunities.length, 2);
  assert.ok(timeSensitive?.opportunities.every((item) => item.status));
  assert.ok((plausible?.opportunities.length ?? 0) >= 4);
  assert.ok((signals?.opportunities.length ?? 0) >= 4);
});

test("rewrites document links and preserves canonical provenance", () => {
  for (const landscape of atlas.landscapes) {
    assert.match(landscape.sourcePath, /^research\/landscape\/.+\.md$/);
    assert.doesNotMatch(landscape.detailHtml, /href="\.\.?\//);
  }
  for (const experiment of atlas.experiments) {
    assert.match(experiment.id, /^[ET]\d+$/);
    assert.ok(experiment.question.length > 20);
    assert.ok(experiment.sourcePath.endsWith(".md"));
  }
});

test("publishes the Vite artifact through GitHub Pages", async () => {
  const workflow = await readFile(
    new URL(".github/workflows/pages.yml", repositoryRoot),
    "utf8",
  );
  const viteConfig = await readFile(new URL("vite.config.ts", siteRoot), "utf8");

  assert.match(workflow, /working-directory: site/);
  assert.match(workflow, /path: site\/dist/);
  assert.match(workflow, /pages: write/);
  assert.match(workflow, /id-token: write/);
  assert.match(viteConfig, /GITHUB_REPOSITORY/);
  assert.match(viteConfig, /endsWith\("\.github\.io"\)/);
});

test("does not commit the generated research view", async () => {
  const ignore = await readFile(new URL(".gitignore", siteRoot), "utf8");
  assert.match(ignore, /\/src\/generated\//);
});
