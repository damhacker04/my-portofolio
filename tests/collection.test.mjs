import test from "node:test";
import assert from "node:assert/strict";
import { findWithNext } from "../lib/collection.ts";

const first = { slug: "one" };
const second = { slug: "two" };

test("a detail page follows the order of its own collection and wraps around", () => {
  const items = [second, first];
  assert.deepEqual(findWithNext(items, "two"), { current: second, next: first });
  assert.deepEqual(findWithNext(items, "one"), { current: first, next: second });
  assert.deepEqual(findWithNext([first], "one"), { current: first, next: first });
});

test("missing slugs and empty collections allow the route to return a 404", () => {
  assert.equal(findWithNext([first], "unknown"), undefined);
  assert.equal(findWithNext([], "one"), undefined);
});
