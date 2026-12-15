# Betting Odds Math (`betting-odds-math`)

Zero-dependency JavaScript (ESM) reference implementation for sports betting math: **no-vig fair odds**, **bookmaker margin (overround)**, **Expected Value (EV)**, **Kelly Criterion**, **accumulator (parlay) payouts**, and **arbitrage stake splits**.

Maintained by [Scorewave](https://scorewave.live/en) — live sports scores, data-backed match analytics, dropping odds, and betting calculators in 14 languages.

## Formula Reference & Worked Examples

| Calculation | Formula (Decimal Odds) | Example Input | Exact Output | Live Web Calculator |
| :--- | :--- | :--- | :--- | :--- |
| **Implied Probability** | `1 / odds` | `2.00` | `50.00%` | [No-Vig Calculator](https://scorewave.live/en/tools/no-vig) |
| **Bookmaker Margin (Overround)** | `sum(1 / o_i) - 1` | `[1.91, 1.91]` | `4.71%` | [No-Vig Calculator](https://scorewave.live/en/tools/no-vig) |
| **No-Vig Fair Odds** | `o_i * sum(1 / o_j)` | `[1.91, 1.91]` | `[2.00, 2.00]` (`50% / 50%`) | [No-Vig Calculator](https://scorewave.live/en/tools/no-vig) |
| **Expected Value (EV %)** | `(p_fair * odds - 1) * 100` | `p = 0.55, odds = 2.00` | `+10.00% EV` | [Kelly Calculator](https://scorewave.live/en/tools/kelly) |
| **Kelly Criterion Stake** | `((b*p - q) / b) * fraction` | `p = 0.55, odds = 2.00, 0.5x` | `5.00% of bankroll` | [Kelly Calculator](https://scorewave.live/en/tools/kelly) |
| **Accumulator (Parlay)** | `o_1 * o_2 * ... * o_n` | `[1.50, 2.00, 1.80], $100` | `5.40x` (`$540` payout) | [Accumulator Calculator](https://scorewave.live/en/tools/accumulator) |
| **Arbitrage Stake Split** | `stake / (o_i * sum(1 / o_j))` | `[2.10, 2.10], $100` | `[$50, $50]` (`+5.00%` ROI) | [Arbitrage Calculator](https://scorewave.live/en/tools/arbitrage) |

## Interactive Web Tools (14 Languages, Free)

- [No-Vig / Fair Odds Calculator](https://scorewave.live/en/tools/no-vig)
- [Kelly Criterion Stake Calculator](https://scorewave.live/en/tools/kelly)
- [Accumulator / Parlay Calculator](https://scorewave.live/en/tools/accumulator)
- [Arbitrage / Surebet Calculator](https://scorewave.live/en/tools/arbitrage)
- [Live Dropping Odds Scanner](https://scorewave.live/en/dropping-odds)
- [Live Sports Scores & Match Predictions](https://scorewave.live/en)

## Frequently Asked Questions

### How do you remove bookmaker vig (juice) from 1X2 or 2-way odds?
Convert each decimal odd `o_i` into implied probability `1 / o_i`, sum them (`total`), and divide each implied probability by `total` to get true fair probabilities. Fair decimal odds are `1 / fairProb_i`. You can test any 2-way or 3-way market instantly at [scorewave.live/en/tools/no-vig](https://scorewave.live/en/tools/no-vig).

### What is a safe Kelly Criterion fraction for sports betting?
Full Kelly maximizes theoretical log-growth but produces high variance. Most disciplined bettors use **Quarter-Kelly (`0.25`)** or **Half-Kelly (`0.50`)** to protect against probability estimation error.

## Quick Usage

```js
import { noVig, expectedValue, kellyStake, accumulator, arbitrage } from "./index.mjs";

console.log(noVig([1.91, 1.91]));
// -> { ok: true, margin: 4.71, fairProb: [50, 50], fairOdds: [2, 2] }

console.log(expectedValue(0.55, 2.0)); // 10 (% EV)
console.log(kellyStake(0.55, 2.0, 0.5)); // 0.05 (5% of bankroll)
console.log(accumulator([1.5, 2.0, 1.8], 100));
console.log(arbitrage([2.1, 2.1], 100));
```

## Run Tests

```bash
node --test
```

## License

MIT — free to use in any open-source or commercial project.
