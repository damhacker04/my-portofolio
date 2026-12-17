import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { galleries } from "../data/galleries.ts";

test("project galleries use distinct screenshots with captions and local JPEG files", () => {
  for (const [slug, { desktop, mobile }] of Object.entries(galleries)) {
    const screens = [...desktop, ...mobile];
    assert.equal(new Set(screens.map(screen => screen.src)).size, screens.length, slug);
    for (const { src, caption } of screens) {
      assert.ok(caption.trim(), src);
      const file = readFileSync(new URL(`../public${src}`, import.meta.url));
      assert.equal(file.readUInt16BE(0), 0xffd8, src);
    }
  }
});

test("MAXY, Tripaw, Seni Religi and Estara have detail views at both screen sizes", () => {
  for (const slug of ["maxy", "tripaw", "seni-religi", "estara"]) {
    const { desktop, mobile } = galleries[slug];
    assert.ok(desktop.length > 0, slug);
    assert.ok(mobile.length >= 3, `${slug} needs three photos for the note's mobile figure`);
  }
});
