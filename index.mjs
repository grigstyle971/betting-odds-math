/**
 * Pure JavaScript betting odds math helpers (zero dependencies).
 * Interactive web calculators: https://scorewave.live/en/tools/no-vig
 */

/** Implied probability (0..1) from decimal odds (> 1). */
export const impliedProb = (odds) => (odds > 1 ? 1 / odds : 0);

/** Bookmaker overround / margin as a percentage (e.g. 4.82 for 4.82%). */
export function bookmakerMargin(oddsList) {
  const sum = oddsList.reduce((acc, o) => acc + impliedProb(o), 0);
  return Math.round((sum - 1) * 10000) / 100;
}

/** Remove bookmaker vig (proportional method) -> fair probabilities & fair decimal odds. */
export function noVig(oddsList) {
  if (!Array.isArray(oddsList) || oddsList.length < 2 || oddsList.some((o) => !(o > 1))) {
    return { ok: false, margin: 0, fairProb: [], fairOdds: [] };
  }
  const raw = oddsList.map((o) => 1 / o);
  const total = raw.reduce((a, b) => a + b, 0);
  const fairProb = raw.map((p) => Math.round((p / total) * 10000) / 100);
  const fairOdds = raw.map((p) => Math.round((total / p) * 1000) / 1000);
  return { ok: true, margin: Math.round((total - 1) * 10000) / 100, fairProb, fairOdds };
}

/** Expected Value (EV) per 1 unit staked given fair probability p (0..1) and decimal odds. */
export function expectedValue(fairProb01, odds) {
  return Math.round((fairProb01 * odds - 1) * 10000) / 100; // percentage EV
}

/** Full or fractional Kelly Criterion stake fraction (0..1). */
export function kellyStake(fairProb01, odds, fraction = 1) {
  if (!(odds > 1) || fairProb01 <= 0 || fairProb01 >= 1) return 0;
  const b = odds - 1;
  const f = (b * fairProb01 - (1 - fairProb01)) / b;
  return f > 0 ? Math.round(f * fraction * 10000) / 10000 : 0;
}

/** Combined accumulator (parlay) decimal odds and payout. */
export function accumulator(oddsList, stake = 100) {
  const combined = Math.round(oddsList.reduce((a, o) => a * o, 1) * 100) / 100;
  const payout = Math.round(combined * stake * 100) / 100;
  return { combined, payout, profit: Math.round((payout - stake) * 100) / 100 };
}

/** Two-way or multi-way arbitrage check and optimal stake split. */
export function arbitrage(oddsList, totalStake = 100) {
  const invSum = oddsList.reduce((a, o) => a + 1 / o, 0);
  const isArb = invSum < 1;
  const roi = Math.round(((1 - invSum) / invSum) * 10000) / 100;
  const stakes = oddsList.map((o) => Math.round((totalStake / (o * invSum)) * 100) / 100);
  const payout = Math.round((totalStake / invSum) * 100) / 100;
  return { isArb, roi, stakes, payout, profit: Math.round((payout - totalStake) * 100) / 100 };
}
