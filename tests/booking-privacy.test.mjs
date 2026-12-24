import assert from 'node:assert/strict';
import { test } from 'node:test';
import { containsBookingData, isBookingUrl } from '../src/lib/booking/privacy.ts';

test('booking privacy rejects public, private, localized, referrer and queued API URLs', () => {
  for (const value of ['/book', '/ar/book/qa-host', 'https://www.sundae.io/book/manage?id=guest&token=private', '/api/personal-book/qa-host/book']) assert.equal(isBookingUrl(value), true);
  assert.equal(containsBookingData({ properties: { '$referrer': 'https://www.sundae.io/book/manage?token=private' } }), true);
  assert.equal(containsBookingData({ breadcrumbs: [{ data: { url: '/api/personal-book/manage/id/cancel?token=private' } }] }), true);
  assert.equal(containsBookingData({ request: { url: 'https://api.example/scheduling/manage/id?token=private' } }), true);
  assert.equal(containsBookingData({ properties: { '$current_url': 'https://www.sundae.io/contact' } }), false);
});

test('inspects cycles without losing an adjacent private URL', () => {
  const event = { url: '/results', details: [] };
  event.details.push(event);
  assert.equal(containsBookingData(event), false);
  event.url = '/ar/book/host';
  assert.equal(containsBookingData(event), true);
});

test('deep events are inspected without using the call stack', () => {
  let event = { current: '/about' };
  const leaf = event;
  for (let i = 0; i < 20000; i++) event = { nested: [event] };
  assert.equal(containsBookingData(event), false);
  leaf.current = '/callback?verificationId=private';
  assert.equal(containsBookingData(event), true);
});

test('unreadable properties suppress telemetry instead of throwing', () => {
  assert.equal(containsBookingData({ get data() { throw new Error('invalid'); } }), true);
});

test('unbounded generated descendants cannot exhaust the worker', () => {
  let reads = 0;
  const create = () => ({ get next() {
    if (++reads > 100_001) return null;
    return create();
  } });
  assert.equal(containsBookingData(create()), true);
  assert.ok(reads <= 100_000);
});
