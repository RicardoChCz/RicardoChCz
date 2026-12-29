import test from "node:test";
import assert from "node:assert/strict";
import { bettiNumbers, ripsComplex } from "./complex.js";

const betti = (points, r) => bettiNumbers(points.length, ripsComplex(points, r));
const circle = (n, cx = 0) =>
  Array.from({ length: n }, (_, i) => ({
    x: cx + Math.cos((2 * Math.PI * i) / n),
    y: Math.sin((2 * Math.PI * i) / n),
  }));

test("separate points have no holes", () => {
  assert.deepEqual(betti(circle(12), 0.1), { pieces: 12, holes: 0 });
});
test("a ring of points has one hole", () => {
  assert.deepEqual(betti(circle(12), 0.6), { pieces: 1, holes: 1 });
});
test("two far rings have two pieces and two holes", () => {
  assert.deepEqual(betti([...circle(12), ...circle(12, 10)], 0.6), { pieces: 2, holes: 2 });
});
test("the ring fills in when every point is within reach", () => {
  assert.deepEqual(betti(circle(12), 2.1), { pieces: 1, holes: 0 });
});
