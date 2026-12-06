import test from 'node:test';
import assert from 'node:assert/strict';
import { isAllowedOrigin } from '../src/lib/origin';
test('allows the browser host when Next normalizes the internal local hostname', () => {
  assert.equal(
    isAllowedOrigin(
      'http://127.0.0.1:3000',
      'http://localhost:3000/api/inquiries',
      '127.0.0.1:3000'
    ),
    true
  );
  assert.equal(
    isAllowedOrigin(
      'https://shop.example.com',
      'http://internal:3000/api/inquiries',
      'shop.example.com'
    ),
    true
  );
});
test('rejects cross-site, malformed and opaque browser origins', () => {
  for (const origin of [
    'https://evil.example',
    'null',
    'javascript:alert(1)',
    'http://127.0.0.1:3001',
    'http://127.0.0.1:3000/evil',
  ])
    assert.equal(
      isAllowedOrigin(origin, 'http://localhost:3000/api/inquiries', '127.0.0.1:3000'),
      false
    );
});
