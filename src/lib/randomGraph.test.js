import test from "node:test";
import assert from "node:assert/strict";
import { edgesAt, pieces, samplePairs } from "./randomGraph.js";

const n = 60;
const allPairs = (n * (n - 1)) / 2;

test("p = 0 gives no edges and p = 1 gives all of them", () => {
  const pairs = samplePairs(n);
  assert.equal(edgesAt(pairs, 0).length, 0);
  assert.equal(pieces(n, []).length, n);
  assert.equal(edgesAt(pairs, 1).length, allPairs);
  assert.equal(pieces(n, edgesAt(pairs, 1)).length, 1);
});

test("raising p keeps the edges already drawn", () => {
  const pairs = samplePairs(n);
  const more = new Set(edgesAt(pairs, 0.3));
  assert.ok(edgesAt(pairs, 0.1).every((e) => more.has(e)));
});

test("the share of edges is close to p", () => {
  let total = 0;
  for (let k = 0; k < 300; k++) total += edgesAt(samplePairs(n), 0.05).length;
  assert.ok(Math.abs(total / (300 * allPairs) - 0.05) < 0.003);
});

test("pieces are found and sorted by size", () => {
  const edges = [{ i: 0, j: 1 }, { i: 3, j: 4 }, { i: 4, j: 5 }];
  assert.deepEqual(pieces(6, edges).map((g) => g.length), [3, 2, 1]);
});
