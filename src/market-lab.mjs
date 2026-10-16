export function evaluateStrategy(bars, { initialCapital = 10000, feeRate = 0.001, signal } = {}) {
  if (!Array.isArray(bars) || bars.length < 2 || typeof signal !== 'function') throw new TypeError('Bars and signal function required');
  if (!Number.isFinite(initialCapital) || initialCapital <= 0 || !Number.isFinite(feeRate) || feeRate < 0 || feeRate >= 1) throw new RangeError('Invalid capital or fee');
  let cash = initialCapital, shares = 0, previousTime = -Infinity;
  const equity = [], trades = [];
  for (let i = 0; i < bars.length; i++) {
    const { timestamp, close } = bars[i];
    const time = Date.parse(timestamp);
    if (!Number.isFinite(time) || time <= previousTime || !Number.isFinite(close) || close <= 0) throw new TypeError('Invalid or unordered bar');
    previousTime = time;
    // Decision sees historical bars only. Execution uses NEXT bar's close as a simplified fill.
    if (i > 0) {
      const target = signal(bars.slice(0, i));
      if (target !== 0 && target !== 1) throw new TypeError('Signal must be 0 or 1');
      if (target === 1 && shares === 0) {
        shares = cash / (close * (1 + feeRate));
        trades.push({ timestamp, action: 'buy', price: close, fee: cash - shares * close });
        cash = 0;
      } else if (target === 0 && shares > 0) {
        const gross = shares * close;
        cash = gross * (1 - feeRate);
        trades.push({ timestamp, action: 'sell', price: close, fee: gross * feeRate });
        shares = 0;
      }
    }
    equity.push({ timestamp, value: cash + shares * close });
  }
  const endingEquity = equity.at(-1).value;
  let peak = initialCapital, maxDrawdown = 0;
  for (const point of equity) {
    peak = Math.max(peak, point.value);
    maxDrawdown = Math.max(maxDrawdown, 1 - point.value / peak);
  }
  return { initialCapital, endingEquity, returnPct: (endingEquity / initialCapital - 1) * 100, maxDrawdown, trades, equity, assumptions: ['Long-only; no leverage', 'Decision uses past bars; next close fill is hypothetical', 'No spread, slippage, taxes, dividends or market impact', 'Research simulation only; not executable brokerage orders'] };
}
export function previousBarMomentum(history) {
  return history.length < 2 ? 0 : Number(history.at(-1).close > history.at(-2).close);
}
