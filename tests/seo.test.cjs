/* eslint-disable @typescript-eslint/no-require-imports -- Test-only CommonJS loader for TypeScript sources. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const ts = require("typescript");
delete process.env.SITE_URL;
process.env.VERCEL_ENV = "production";
process.env.VERCEL_PROJECT_PRODUCTION_URL = "mobque.example";

// Load the project's TypeScript helpers without adding a test-runner dependency.
require.extensions[".ts"] = (module, filename) => {
  const source = readFileSync(filename, "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  module._compile(compiled, filename);
};

const { normalizePath, absoluteUrl, isIndexable } = require("../src/lib/seo/urls.ts");
const { createPageMetadata } = require("../src/lib/seo/metadata.ts");
const { organizationNode, schemaGraph, serviceNodes, webPageNode, websiteNode } = require("../src/lib/seo/structured-data.ts");
const { faqs } = require("../src/content/faqs.ts");

test("canonical paths normalise without accepting external or query URLs", () => {
  assert.equal(normalizePath("/services/"), "/services");
  assert.equal(absoluteUrl("/services/", "https://mobque.example"), "https://mobque.example/services");
  for (const path of ["https://other.example/", "//other.example", "/path?x=1", "/../secret"]) {
    assert.throws(() => normalizePath(path));
  }
});

test("unapproved content remains non-indexable without canonical or schema", () => {
  assert.equal(isIndexable("/draft"), false);
  const metadata = createPageMetadata({ path: "/draft", title: "MoBQue", description: "Draft content" });
  assert.deepEqual(metadata.robots, { index: false, follow: false });
  assert.equal(metadata.alternates, undefined);
  assert.equal(webPageNode({ path: "/draft", name: "MoBQue", description: "Draft content" }), undefined);
});

test("approved pages share one canonical URL across metadata and schema", () => {
  const page = { path: "/", title: "Event Catering", description: "Approved visible content" };
  const metadata = createPageMetadata(page);
  const node = webPageNode({ path: page.path, name: page.title, description: page.description });
  assert.equal(metadata.alternates.canonical, "https://mobque.example/");
  assert.equal(metadata.openGraph.url, node.url);
  assert.equal(metadata.title.absolute, "Event Catering | Mo-B-Que");
  assert.equal(metadata.openGraph.title, metadata.title.absolute);
  assert.equal(metadata.twitter.title, metadata.title.absolute);
  assert.equal(metadata.robots.index, true);
  assert.equal(schemaGraph(websiteNode(), node)["@graph"].length, 2);
});

test("child pages use the layout title template and share an accessible social image", () => {
  const image = { src: "/halloween.jpeg", alt: "Pumpkins at the counter", width: 1600, height: 1200 };
  const metadata = createPageMetadata({ path: "/services", title: "Services", description: "Event catering", image });
  assert.equal(metadata.title, "Services");
  assert.equal(metadata.openGraph.title, "Services | Mo-B-Que");
  assert.equal(metadata.twitter.images[0].url, "https://mobque.example/halloween.jpeg");
  assert.equal(metadata.openGraph.images[0].alt, image.alt);
});

test("the website and services reference one organisation with service areas only", () => {
  const areas = ["Bristol", "Bath"];
  const business = organizationNode(areas);
  const page = webPageNode({ path: "/services", name: "Services", description: "Event catering" });
  const services = [{ id: "staff", title: "Staff catering", description: "Meals for staff" }];
  const [service] = serviceNodes("/services", services);
  assert.deepEqual(business.areaServed, areas);
  assert.equal(business.address, undefined);
  assert.equal(websiteNode().publisher["@id"], business["@id"]);
  assert.equal(service.provider["@id"], business["@id"]);
  assert.equal(service.mainEntityOfPage["@id"], page["@id"]);
  assert.equal(service["@id"], "https://mobque.example/services#staff");
  assert.deepEqual(serviceNodes("/draft", services), []);
});

test("each FAQ section has three distinct questions and answers", () => {
  const questions = new Set();
  const answers = new Set();
  for (const group of ["home", "services", "about", "menus"]) {
    assert.equal(faqs[group].length, 3);
    for (const { question, answer } of faqs[group]) {
      assert.ok(question.trim() && answer.trim());
      questions.add(question);
      answers.add(answer);
    }
  }
  assert.equal(questions.size, 12);
  assert.equal(answers.size, 12);
});

test("structured-data graphs reject conflicting duplicate identifiers", () => {
  const node = { "@type": "WebPage", "@id": "https://example.com/#webpage" };
  assert.throws(() => schemaGraph(node, node), /Duplicate structured-data ID/);
  assert.equal(schemaGraph(undefined), undefined);
});
