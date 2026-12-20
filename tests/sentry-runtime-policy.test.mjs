import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import * as bookingPrivacy from '../src/lib/booking/privacy.ts';

import {
  getSentryClientReplayPolicy,
  PRODUCTION_ERROR_REPLAY_SAMPLE_RATE,
  resolveSentryEnvironment,
} from "../src/lib/observability/sentry-runtime-policy.mjs";

function loadClientInstrumentation(href = 'https://www.sundae.io/core') {
  const events = { navigations: [], options: null };
  const exports = {};
  const sdk = {
    init(options) { events.options = options; },
    replayIntegration(options) { return options; },
    captureRouterTransitionStart(...args) { events.navigations.push(args); },
  };
  const source = readFileSync(new URL('../src/instrumentation-client.ts', import.meta.url), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  vm.runInNewContext(compiled, {
    exports, window: { location: new URL(href) }, process: { env: { NODE_ENV: 'production' } },
    require(name) {
      if (name === '@sentry/nextjs') return sdk;
      if (name.endsWith('/sentry-runtime-policy.mjs')) return { getSentryClientReplayPolicy };
      if (name.endsWith('/booking/privacy')) return bookingPrivacy;
      throw new Error(`Unexpected instrumentation import: ${name}`);
    },
  });
  return { events, exports };
}

test('client navigation reporting stops before entering a private booking flow and stays stopped', () => {
  const { events, exports } = loadClientInstrumentation();
  const ordinaryEvent = { message: 'Public page error' };
  assert.equal(events.options.beforeSend(ordinaryEvent), ordinaryEvent);
  exports.onRouterTransitionStart('/crew', 'push');
  assert.equal(events.navigations.length, 1);
  exports.onRouterTransitionStart('/book/example?token=private', 'push');
  exports.onRouterTransitionStart('/core', 'push');
  assert.equal(events.navigations.length, 1);
  assert.equal(events.options.beforeSend(ordinaryEvent), null);
  assert.equal(events.options.beforeSendTransaction(ordinaryEvent), null);
});

test('private initial visits disable replay and public visits still remove queued booking data', () => {
  const privateVisit = loadClientInstrumentation('https://www.sundae.io/book/example?token=private');
  assert.equal(privateVisit.events.options.replaysOnErrorSampleRate, 0);
  privateVisit.exports.onRouterTransitionStart('/crew', 'push');
  assert.equal(privateVisit.events.navigations.length, 0);
  const publicVisit = loadClientInstrumentation();
  assert.equal(publicVisit.events.options.beforeSend({ request: { url: '/core?token=private' } }), null);
});

test("samples only canonical production website error replays", () => {
  assert.deepEqual(
    getSentryClientReplayPolicy({
      hostname: "www.sundae.io",
      nodeEnvironment: "production",
    }),
    {
      environment: "production",
      replaysSessionSampleRate: 0,
      replaysOnErrorSampleRate: PRODUCTION_ERROR_REPLAY_SAMPLE_RATE,
    },
  );
});

test("does not spend replay quota on previews or localhost", () => {
  assert.equal(
    getSentryClientReplayPolicy({
      hostname: "sundae-website-git-example.vercel.app",
      nodeEnvironment: "production",
    }).replaysOnErrorSampleRate,
    0,
  );
  assert.equal(
    getSentryClientReplayPolicy({
      hostname: "localhost",
      nodeEnvironment: "development",
    }).replaysOnErrorSampleRate,
    0,
  );
});

test("labels server events from the configured canonical site URL", () => {
  assert.equal(
    resolveSentryEnvironment({
      publicSiteUrl: "https://www.sundae.io",
      vercelEnvironment: "preview",
    }),
    "production",
  );
  assert.equal(
    resolveSentryEnvironment({
      publicSiteUrl: "https://sundae-website-git-example.vercel.app",
      nodeEnvironment: "production",
    }),
    "preview",
  );
});
