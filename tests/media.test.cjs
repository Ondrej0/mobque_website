/* eslint-disable @typescript-eslint/no-require-imports -- Node test using Next's installed image processor. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readdirSync } = require("node:fs");
const { join } = require("node:path");
const sharp = require("sharp");

test("public photographs are safe to serve at their original dimensions", async () => {
  // Vercel can return the original file even for a small /_next/image width.
  // Keep a full RGBA decode below 15 MiB for the site's current layouts.
  const root = join(__dirname, "../public");
  const photos = readdirSync(root, { recursive: true }).filter((file) =>
    /\.(?:avif|jpe?g|png|webp)$/i.test(file),
  );
  assert.ok(photos.length > 0);
  for (const photo of photos) {
    const { width, height } = await sharp(join(root, photo)).metadata();
    assert.ok(
      Math.max(width, height) <= 1920,
      `${photo} is ${width}×${height}. Resize the source to fit within 1920×1920.`,
    );
  }
});
