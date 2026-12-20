import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { verifyProductionTrace } from '../scripts/verify-production-trace.mjs';

async function fixture(t, { targets = ['client', 'server'], edge = false, traced = [], bundled = [] } = {}) {
  const root = await mkdtemp(path.join(tmpdir(), 'sundae-production-trace-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(path.join(root, 'server'));
  await writeFile(path.join(root, 'server/instrumentation.js'), 'exports.register = async () => {};\n//# sourceMappingURL=instrumentation.js.map');
  await writeFile(path.join(root, 'server/instrumentation.js.nft.json'), JSON.stringify({ version: 1, files: traced }));
  await writeFile(path.join(root, 'server/instrumentation.js.map'), JSON.stringify({
    version: 3, sources: [
      ...targets.map(target => `webpack://sundae/./node_modules/@sentry/nextjs/build/esm/${target}/index.js?compiled`),
      ...bundled,
    ],
  }));
  await writeFile(path.join(root, 'server/middleware-manifest.json'), JSON.stringify({
    middleware: edge ? { '/': { files: ['server/middleware.js'] } } : {}, functions: {},
  }));
  return root;
}

test('bundled browser and Node SDKs satisfy a Node-only build without inventing an edge deployment', async t => {
  const result = await verifyProductionTrace(await fixture(t));
  assert.deepEqual(result, { traces: 1, targets: ['client', 'server'] });
});

test('edge builds must also retain the edge SDK', async t => {
  await assert.rejects(verifyProductionTrace(await fixture(t, { edge: true })), /missing the Sentry edge runtime/);
  await verifyProductionTrace(await fixture(t, { edge: true, targets: ['client', 'server', 'edge'] }));
});

test('neither the browser nor server runtime may be omitted', async t => {
  for (const missing of ['client', 'server']) {
    await assert.rejects(verifyProductionTrace(await fixture(t, {
      targets: ['client', 'server'].filter(target => target !== missing),
    })), new RegExp(`missing the Sentry ${missing} runtime`));
  }
});

test('build tools remain blocked in traces and in compiled bundles', async t => {
  const file = '../../../node_modules/@sentry/webpack-plugin/dist/index.js';
  await assert.rejects(verifyProductionTrace(await fixture(t, { traced: [file] })), /contains build-only packages/);
  await assert.rejects(verifyProductionTrace(await fixture(t, { bundled: [file] })), /contains build-only packages/);
});

test('an orphan source map cannot substitute for an emitted runtime entry', async t => {
  const root = await fixture(t);
  await rm(path.join(root, 'server/instrumentation.js'));
  await assert.rejects(verifyProductionTrace(root), /ENOENT/);
});

test('an unreferenced map without a bundle cannot supply a missing SDK', async t => {
  const root = await fixture(t, { targets: ['client'] });
  await writeFile(path.join(root, 'server/orphan.js.map'), JSON.stringify({ sources: [
    'webpack://sundae/./node_modules/@sentry/nextjs/build/cjs/server/index.js',
  ] }));
  await assert.rejects(verifyProductionTrace(root), /missing the Sentry server runtime/);
});

test('a source map referenced by a differently named bundle is included', async t => {
  const root = await fixture(t, { targets: ['client'] });
  await writeFile(path.join(root, 'server/middleware.js'), '//# sourceMappingURL=proxy.js.map');
  await writeFile(path.join(root, 'server/proxy.js.map'), JSON.stringify({ sources: [
    'webpack://sundae/./node_modules/@sentry/nextjs/build/cjs/server/index.js',
  ] }));
  await verifyProductionTrace(root);
});

test('hidden maps paired with an emitted bundle are included', async t => {
  const root = await fixture(t);
  await writeFile(path.join(root, 'server/instrumentation.js'), 'exports.register = async () => {};');
  await verifyProductionTrace(root);
});
