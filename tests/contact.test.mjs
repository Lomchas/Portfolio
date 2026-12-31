import test from 'node:test';
import assert from 'node:assert/strict';
import { submitContact } from '../src/controllers/contactRequest.js';

test('contact submits only the three expected fields to the existing relative route', async () => {
  const calls = [];
  const client = { post: async (...args) => calls.push(args) };
  assert.equal(await submitContact({ name: 'Example', email: 'demo@example.test', message: 'Hello', internal: 'private' }, client), true);
  assert.deepEqual(calls, [['sendEmail', { name: 'Example', email: 'demo@example.test', message: 'Hello' }]]);
});

test('contact transport errors remain private and resolve false without retry', async () => {
  let attempts = 0;
  const error = new Error('private example payload');
  error.config = { data: 'private example payload' };
  const logs = [];
  const previous = console.error;
  try {
    console.error = (...args) => logs.push(args);
    assert.equal(await submitContact({ name: 'Example', email: 'demo@example.test', message: 'Hello' }, { post: async () => { attempts++; throw error; } }), false);
  } finally {
    console.error = previous;
  }
  assert.equal(attempts, 1);
  assert.deepEqual(logs, []);
});
