import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOrder, listOrders } from '../src/db/orders.ts';

test('orders are listed per user', () => {
  createOrder('alice', [{ sku: 'mug', quantity: 2 }]);
  createOrder('bob', [{ sku: 'tee', quantity: 1 }]);
  assert.deepEqual(listOrders('alice').map((o) => o.items[0]?.sku), ['mug']);
});
