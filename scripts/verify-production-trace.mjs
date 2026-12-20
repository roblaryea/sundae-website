import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const buildOnlyPackage = /node_modules\/(?:rollup|@rollup\/plugin-commonjs|@rollup\/pluginutils|@sentry\/bundler-plugins|@sentry\/webpack-plugin|fdir|tinyglobby|picomatch)(?:\/|$)/;

export async function verifyProductionTrace(traceRoot = path.resolve('.next')) {
  const traceFiles = [], bundles = [], maps = new Set();
  async function walk(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const current = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(current);
      else if (entry.name.endsWith('.nft.json')) traceFiles.push(current);
      else if (entry.name.endsWith('.js')) bundles.push(current);
      else if (entry.name.endsWith('.js.map')) maps.add(current);
    }
  }
  await walk(traceRoot);
  if (!traceFiles.length) throw new Error('No emitted production traces found');
  await access(path.join(traceRoot, 'server/instrumentation.js'));

  // Next can bundle SDK code rather than leave individual files in NFT traces.
  // Read the corresponding emitted bundles' source maps as well; an orphan map
  // cannot establish that runtime code is actually present in this build.
  const sources = new Set();
  for (const traceFile of traceFiles) {
    const trace = JSON.parse(await readFile(traceFile, 'utf8'));
    if (!Array.isArray(trace.files)) throw new Error(`Invalid production trace: ${traceFile}`);
    for (const file of trace.files) sources.add(file.replaceAll('\\', '/'));
  }
  for (const bundle of bundles) {
    const code = await readFile(bundle, 'utf8');
    const mapName = code.slice(-4096).match(/\/\/[#@] sourceMappingURL=([^\s]+)/)?.[1];
    if (mapName?.startsWith('data:')) continue;
    // Sentry emits hidden client maps without a sourceMappingURL comment.
    const mapFile = mapName ? path.resolve(path.dirname(bundle), decodeURIComponent(mapName)) : bundle + '.map';
    if (!mapName && !maps.has(mapFile)) continue;
    if (!mapFile.startsWith(path.resolve(traceRoot) + path.sep)) throw new Error('Source map escapes the build directory');
    const map = JSON.parse(await readFile(mapFile, 'utf8'));
    function collect(mapping) {
      for (const source of mapping.sources ?? []) sources.add(source.replaceAll('\\', '/'));
      for (const section of mapping.sections ?? []) collect(section.map);
    }
    collect(map);
  }

  const manifest = JSON.parse(await readFile(path.join(traceRoot, 'server/middleware-manifest.json'), 'utf8'));
  const edgeEntries = [...Object.values(manifest.middleware ?? {}), ...Object.values(manifest.functions ?? {})];
  const targets = edgeEntries.length ? ['client', 'server', 'edge'] : ['client', 'server'];
  for (const target of targets) {
    if (![...sources].some(source => new RegExp(`node_modules/@sentry/nextjs/build/(?:cjs|esm)/${target}/index\\.js(?:[?#]|$)`).test(source))) {
      throw new Error(`Production build is missing the Sentry ${target} runtime`);
    }
  }
  const forbidden = [...sources].filter(file => buildOnlyPackage.test(file));
  if (forbidden.length) {
    throw new Error(`Production build contains build-only packages: ${forbidden.slice(0, 10).join(', ')}`);
  }
  return { traces: traceFiles.length, targets };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await verifyProductionTrace();
  console.log(`Production trace boundary passed: ${result.traces} traces retain Sentry ${result.targets.join('/')} runtime and exclude Rollup/glob matcher packages`);
}
