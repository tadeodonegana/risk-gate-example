import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isSessionValid, SESSION_TTL_SECONDS } from '../src/auth/session.ts';

test('a new session is valid', () => {
  assert.equal(isSessionValid({ userId: 'u1', createdAt: 0 }, 1000), true);
});

test('a session expires after the TTL', () => {
  assert.equal(isSessionValid({ userId: 'u1', createdAt: 0 }, SESSION_TTL_SECONDS * 1000 + 1), false);
});
