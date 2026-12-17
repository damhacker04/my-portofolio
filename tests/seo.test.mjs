import test from "node:test";
import assert from "node:assert/strict";
import { canonicalUrl, googleVerificationToken, serializeJsonLd, siteUrl } from "../lib/seo.ts";

test("canonical URLs use the same HTTPS origin for the home page and detail pages", () => {
  const site = new URL(siteUrl);
  assert.equal(site.protocol, "https:");
  assert.equal(siteUrl, site.origin);
  for (const path of ["/", "/work/ai-ceo-circle", "/notes/saritama"]) {
    assert.equal(canonicalUrl(path), site.origin + path);
  }
});

test("JSON-LD preserves profile text without closing the inline script", () => {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kaesar Adam Rafano",
    description: "Web & mobile — </script><script>alert(1)</script>",
  };
  const json = serializeJsonLd(person);
  assert.doesNotMatch(json, /<\/script/i);
  assert.deepEqual(JSON.parse(json), person);
});

test("Google verification accepts a trimmed token", () => {
  const token = "Abc_123-XYZ";
  assert.equal(googleVerificationToken(`  ${token}\n`), token);
});

test("Google verification skips missing, blank or pasted HTML values", () => {
  const markup = '<meta name="google-site-verification" content="Abc_123-XYZ">';
  for (const value of [undefined, "", "  ", markup]) {
    assert.equal(googleVerificationToken(value), undefined);
  }
});
