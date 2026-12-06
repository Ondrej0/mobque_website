/* eslint-disable @typescript-eslint/no-require-imports -- Test-only CommonJS loader for TypeScript sources. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const ts = require("typescript");
process.env.SITE_URL = "https://mobque.example";

// Load the project's TypeScript helpers without adding a test-runner dependency.
require.extensions[".ts"] = (module, filename) => {
  const source = readFileSync(filename, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  module._compile(compiled, filename);
};

const { normalizePath, absoluteUrl, isIndexable } = require("../src/lib/seo/urls.ts");
const { siteConfig } = require("../src/lib/seo/config.ts");
const { createPageMetadata } = require("../src/lib/seo/metadata.ts");
const { schemaGraph, webPageNode, websiteNode } = require("../src/lib/seo/structured-data.ts");

test("canonical paths normalise without accepting external or query URLs", () => {
  assert.equal(normalizePath("/services/"), "/services");
  assert.equal(absoluteUrl("/services/", "https://mobque.example"), "https://mobque.example/services");
  for (const path of ["https://other.example/", "//other.example", "/path?x=1", "/../secret"]) {
    assert.throws(() => normalizePath(path));
  }
});

test("unapproved content remains non-indexable without canonical or schema", () => {
  assert.equal(isIndexable("/"), false);
  const metadata = createPageMetadata({ path: "/", title: "MoBQue", description: "Draft content" });
  assert.deepEqual(metadata.robots, { index: false, follow: false });
  assert.equal(metadata.alternates, undefined);
  assert.equal(webPageNode({ path: "/", name: "MoBQue", description: "Draft content" }), undefined);
});

test("approved pages share one canonical URL across metadata and schema", () => {
  siteConfig.indexablePaths.push("/");
  const page = { path: "/", title: "MoBQue", description: "Approved visible content" };
  const metadata = createPageMetadata(page);
  const node = webPageNode({ path: page.path, name: page.title, description: page.description });
  assert.equal(metadata.alternates.canonical, "https://mobque.example/");
  assert.equal(metadata.openGraph.url, node.url);
  assert.equal(metadata.robots.index, true);
  assert.equal(schemaGraph(websiteNode(), node)["@graph"].length, 2);
});

test("structured-data graphs reject conflicting duplicate identifiers", () => {
  const node = { "@type": "WebPage", "@id": "https://example.com/#webpage" };
  assert.throws(() => schemaGraph(node, node), /Duplicate structured-data ID/);
  assert.equal(schemaGraph(undefined), undefined);
});
