import test from "node:test";
import assert from "node:assert/strict";
import { bookmakerMargin, noVig, expectedValue, kellyStake, accumulator, arbitrage } from "./index.mjs";

test("noVig removes bookmaker margin cleanly", () => {
  const res = noVig([1.91, 1.91]);
  assert.equal(res.ok, true);
  assert.equal(res.margin, 4.71);
  assert.deepEqual(res.fairProb, [50, 50]);
  assert.deepEqual(res.fairOdds, [2, 2]);
});

test("bookmakerMargin matches 3-way football market", () => {
  assert.equal(bookmakerMargin([1.85, 3.6, 4.2]), 5.64);
});

test("expectedValue & kellyStake compute positive edge", () => {
  assert.equal(expectedValue(0.55, 2.0), 10);
  assert.equal(kellyStake(0.55, 2.0, 0.5), 0.05);
});

test("accumulator & arbitrage compute exact payouts", () => {
  assert.equal(accumulator([1.5, 2.0, 1.8], 100).combined, 5.4);
  const arb = arbitrage([2.1, 2.1], 100);
  assert.equal(arb.isArb, true);
  assert.equal(arb.roi, 5);
});
