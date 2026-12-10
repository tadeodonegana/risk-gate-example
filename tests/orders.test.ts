import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOrder, listOrders } from '../src/db/orders.ts';

test('orders are listed per user', () => {
  createOrder('alice', [{ sku: 'mug', quantity: 2 }]);
  createOrder('bob', [{ sku: 'tee', quantity: 1 }]);
  assert.deepEqual(listOrders('alice').map((o) => o.items[0]?.sku), ['mug']);
});

test('orders are paginated', () => {
  for (let i = 0; i < 3; i++) createOrder('carol', [{ sku: `sku-${i}`, quantity: 1 }]);
  assert.equal(listOrders('carol', 2, 0).length, 2);
  assert.equal(listOrders('carol', 2, 2).length, 1);
});
