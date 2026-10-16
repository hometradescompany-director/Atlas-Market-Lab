# Atlas Market Lab

Evidence-first, zero-cost market strategy research. **No brokerage integration, live trades, or promised profits.**

## Run

Requires Node.js 22+. Run `npm test` for tests or `npm run demo` for deterministic sample data. No API keys, paid feeds, external packages or money required.

## Current engine

- Historical timestamp and price validation, strictly increasing bars.
- Past-only strategy signals, evaluated against a subsequent bar.
- Long-only, all-in/all-out simulated portfolio, configurable transaction fees.
- Equity, trade log, return and maximum drawdown.
- Tests and GitHub Actions CI.

**Limitations:** The next-close fill is optimistic and is not an executable order price. No spreads, slippage, liquidity, taxes, survivorship-bias controls or corporate-action adjustments. Synthetic demo results are not evidence of a profitable strategy. Do not invest money on the basis of these outputs.

## Ownership

Repository code remains under the repository owner's control. No license or commercial rights are granted by this README. Future licensing should be an explicit owner decision.
