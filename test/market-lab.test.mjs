import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateStrategy, previousBarMomentum } from '../src/market-lab.mjs';
const bars = [10, 11, 12, 9, 8].map((close, i) => ({ timestamp: new Date(Date.UTC(2025, 0, i + 1)).toISOString(), close }));
test('no lookahead: strategy sees only previous bars', () => {
  const seen = [];
  const result = evaluateStrategy(bars, { signal: history => { seen.push(history.length); return 0; } });
  assert.deepEqual(seen, [1,2,3,4]);
  assert.equal(result.trades.length, 0);
  assert.equal(result.endingEquity, 10000);
});
test('fees reduce equity on buy and sell', () => {
  const result = evaluateStrategy(bars.slice(0, 3), { signal: h => h.length === 1 ? 1 : 0 });
  assert.equal(result.trades.length, 2);
  assert.ok(result.endingEquity < 10000 * 12 / 11);
});
test('rejects bad timestamps and invalid signal', () => {
  assert.throws(() => evaluateStrategy([{...bars[0]}, {...bars[0]}], { signal: () => 0 }));
  assert.throws(() => evaluateStrategy(bars, { signal: () => 2 }));
});
test('momentum is deterministic', () => assert.equal(previousBarMomentum(bars.slice(0,2)), 1));
