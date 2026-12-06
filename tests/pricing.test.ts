import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/lib/catalog';
import { estimate } from '../src/lib/pricing';

test('tier boundaries and setup fees use exact cents', () => {
  const p = products[0];
  assert.equal(estimate(p, 299, 'screen').baseUnitCents, 680);
  assert.equal(estimate(p, 300, 'screen').baseUnitCents, 590);
  assert.equal(estimate(p, 499, 'screen').baseUnitCents, 590);
  const quote = estimate(p, 500, 'screen');
  assert.equal(quote.unitCents, 575);
  assert.equal(quote.subtotalCents, 289500);
  assert.equal(quote.shippingCents, null);
  assert.equal(quote.taxCents, null);
  assert.equal(estimate(p, 1000, 'laser').subtotalCents, 553500);
});
test('all products enforce MOQ, whole units and an upper bound', () => {
  for (const p of products) {
    for (const q of [p.moq - 1, 0, -100, NaN, Infinity, 1000000, p.moq + 0.5])
      assert.throws(() => estimate(p, q, 'screen'));
    assert.doesNotThrow(() => estimate(p, p.moq, 'screen'));
    assert.doesNotThrow(() => estimate(p, 100000, 'laser'));
  }
});
