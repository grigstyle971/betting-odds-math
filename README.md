# Betting Odds Math (`betting-odds-math`)

Zero-dependency JavaScript (ESM) helpers for sports betting math: **no-vig fair odds**, **bookmaker margin (overround)**, **Expected Value (EV)**, **Kelly Criterion**, **accumulator (parlay) payouts**, and **arbitrage stake splits**.

Built and maintained by [Scorewave](https://scorewave.live/en).

## Interactive Web Calculators

Try all formulas live in your browser (no sign-up, 14 languages):

- [No-Vig / Fair Odds Calculator](https://scorewave.live/en/tools/no-vig)
- [Accumulator / Parlay Calculator](https://scorewave.live/en/tools/accumulator)
- [Kelly Criterion Calculator](https://scorewave.live/en/tools/kelly)
- [Arbitrage Calculator](https://scorewave.live/en/tools/arbitrage)
- [Live Dropping Odds Scanner](https://scorewave.live/en/dropping-odds)
- [Live Sports Scores & Match Analytics](https://scorewave.live/en)

## Usage

```js
import { noVig, expectedValue, kellyStake, accumulator, arbitrage } from "./index.mjs";

// Remove bookmaker vig from a 2-way market
console.log(noVig([1.91, 1.91]));
// -> { ok: true, margin: 4.71, fairProb: [50, 50], fairOdds: [2, 2] }

// Expected value (%) & half-Kelly stake fraction
console.log(expectedValue(0.55, 2.0)); // 10 (% EV)
console.log(kellyStake(0.55, 2.0, 0.5)); // 0.05 (5% of bankroll)

// Accumulator & Arbitrage
console.log(accumulator([1.5, 2.0, 1.8], 100));
console.log(arbitrage([2.1, 2.1], 100));
```

## Run Tests

```bash
node --test
```

## License

MIT — free to use in any open-source or commercial project.
