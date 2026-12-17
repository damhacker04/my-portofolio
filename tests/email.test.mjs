import test from "node:test";
import assert from "node:assert/strict";
import { formatContactDraft, formatPartnerDraft, mailtoUrl } from "../lib/email.ts";

function inquiry() {
  const data = new FormData();
  data.set("name", "  Ada  ");
  data.set("email", "ada@example.com");
  data.set("message", "  Hello!  ");
  return data;
}

test("contact signatures omit blank fields and keep CRLF separators", () => {
  const data = inquiry();
  data.set("topic", "role");
  data.set("company", "  ");
  assert.deepEqual(formatContactDraft(data), {
    subject: "Job opportunity from Ada",
    body: "Hello!\r\n\r\nAda\r\nada@example.com",
  });
  data.set("timeline", " June ");
  data.set("link", "https://example.com/job");
  assert.equal(formatContactDraft(data).body,
    "Hello!\r\n\r\nAda\r\nada@example.com\r\nTiming: June\r\nhttps://example.com/job");
});

test("partner drafts fall back to the name and preserve multiple interests in order", () => {
  const data = inquiry();
  assert.deepEqual(formatPartnerDraft(data), {
    subject: "Collaboration with Ada",
    body: "Hello!\r\n\r\nAda\r\nada@example.com",
  });
  data.set("company", "Studio");
  data.append("interest", "Mobile app");
  data.append("interest", "API integration");
  assert.deepEqual(formatPartnerDraft(data), {
    subject: "Collaboration with Studio",
    body: "Mobile app, API integration\r\n\r\nHello!\r\n\r\nAda\r\nStudio\r\nada@example.com",
  });
});

test("mailto encodes spaces, literal plus signs, Unicode, line breaks and delimiters", () => {
  const draft = { subject: "A + B", body: "Café\r\n&cc=?#" };
  assert.equal(mailtoUrl("to@example.com", draft),
    "mailto:to@example.com?subject=A%20%2B%20B&body=Caf%C3%A9%0D%0A%26cc%3D%3F%23");
});
