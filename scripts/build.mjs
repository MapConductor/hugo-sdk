/**
 * Builds the Hugo modules' static files from astro-sdk (submodule) and src/:
 *
 *   hugo-sdk/static/mapconductor/core/   the loader, the DSL compiler and the
 *                                        shared modules the import map names
 *   hugo-sdk/static/tile-sw.js           js-sdk-core's tile service worker
 *   hugo-for-maplibre/static/mapconductor/maplibre/
 *
 * A provider's bundle leaves the shared modules (js-sdk-core, astro-sdk's
 * client and codec, the registry) to the import map, so the page has one
 * copy of each: one MapViewElement class, one codec registry.
 *
 * The output is committed: a Hugo site takes the modules as they are, with
 * no npm. Run `npm run setup` once (astro-sdk and its packages).
 */
import { build } from 'esbuild';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const astro = join(root, 'astro-sdk');
const astroModules = join(astro, 'node_modules');
const requireFromAstro = createRequire(join(astro, 'package.json'));

if (!existsSync(join(astro, 'js-sdk-core', 'dist'))) {
  console.error('astro-sdk is not built: run `npm run setup` first.');
  process.exit(1);
}

/**
 * The specifiers the import map resolves (hugo-sdk/layouts/_partials/mapconductor.html)
 * -> the core's entries. Page scripts may import these too.
 */
const SHARED = JSON.parse(readFileSync(join(root, 'scripts/shared.json'), 'utf8'));

/** CSS a script imports goes to the module's own stylesheet entry instead. */
const cssToStylesheet = {
  name: 'css-to-stylesheet',
  setup(b) {
    b.onResolve({ filter: /\.css$/ }, (args) =>
      args.kind === 'import-statement' ? { path: args.path, namespace: 'no-css' } : undefined,
    );
    b.onLoad({ filter: /.*/, namespace: 'no-css' }, () => ({ contents: '', loader: 'js' }));
  },
};

const common = {
  bundle: true,
  splitting: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  legalComments: 'linked',
  nodePaths: [astroModules],
  entryNames: '[name]',
  chunkNames: 'chunk-[hash]',
  logLevel: 'warning',
  plugins: [cssToStylesheet],
};

function clean(dir) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

// ------------------------------------------------------------------ hugo-sdk

const coreOut = join(root, 'hugo-sdk/static/mapconductor/core');
clean(coreOut);
await build({
  ...common,
  entryPoints: {
    mapconductor: join(root, 'src/core/loader.ts'),
    'hugo-sdk': join(root, 'src/core/registry.ts'),
    'js-sdk-core': join(root, 'src/core/lib/js-sdk-core.ts'),
    'astro-sdk-client': join(root, 'src/core/lib/astro-sdk-client.ts'),
    'astro-sdk-codec': join(root, 'src/core/lib/astro-sdk-codec.ts'),
    'astro-sdk-dsl-client': join(root, 'src/core/lib/astro-sdk-dsl-client.ts'),
    'js-map-dsl': join(root, 'src/core/lib/js-map-dsl.ts'),
  },
  outdir: coreOut,
});
copyFileSync(
  join(dirname(requireFromAstro.resolve('@mapconductor/js-sdk-core')), 'tile-sw.js'),
  join(root, 'hugo-sdk/static/tile-sw.js'),
);

// ------------------------------------------------------------------ modules

/**
 * The providers (hugo-for-*) and extensions (hugo-*). Each is a Hugo module:
 * <dir>/static/mapconductor/<name>/index.js registers its DSL definitions and
 * loads its elements' client modules; <dir>/layouts/_partials/mapconductor/
 * modules/<name>.html loads it (hugo-sdk's partial includes the ones a site has).
 */
const vectortileDist = join(astro, 'js-vectortile/vendor/vectortile');
export const MODULES = [
  {
    name: 'maplibre',
    dir: 'hugo-for-maplibre',
    entry: 'src/providers/maplibre.ts',
    stylesheet: requireFromAstro.resolve('@mapconductor/js-for-maplibre/style.css'),
    copy: [[join(astroModules, 'maplibre-gl/dist/maplibre-gl-worker.mjs'), 'maplibre-gl-worker.mjs']],
  },
  { name: 'geojson', dir: 'hugo-geojson', entry: 'src/extensions/geojson.ts' },
  { name: 'kml', dir: 'hugo-kml', entry: 'src/extensions/kml.ts' },
  { name: 'heatmap', dir: 'hugo-heatmap', entry: 'src/extensions/heatmap.ts' },
  { name: 'marker-clustering', dir: 'hugo-marker-clustering', entry: 'src/extensions/marker-clustering.ts' },
  { name: 'pmtiles', dir: 'hugo-pmtiles', entry: 'src/extensions/pmtiles.ts' },
  { name: 'geopackage', dir: 'hugo-geopackage', entry: 'src/extensions/geopackage.ts' },
  {
    name: 'vectortile',
    dir: 'hugo-vectortile',
    entry: 'src/extensions/vectortile.ts',
    // The renderer starts `new Worker(new URL('./worker.js', import.meta.url))`, and its
    // wasm glue fetches `new URL('mvt_render_wasm_bg.wasm', import.meta.url)`: both next to the scripts.
    workers: { worker: join(vectortileDist, 'dist/worker.js') },
    copy: [[join(vectortileDist, 'pkg/mvt_render_wasm_bg.wasm'), 'mvt_render_wasm_bg.wasm']],
  },
];

const external = Object.keys(SHARED);

async function buildModule({ name, dir, entry, stylesheet, workers, copy = [] }) {
  const out = join(root, dir, 'static/mapconductor', name);
  clean(out);
  await build({ ...common, entryPoints: { index: join(root, entry) }, outdir: out, external });
  if (workers) {
    // A worker is its own script: nothing in it comes from the page's import map.
    await build({ ...common, entryPoints: workers, outdir: out, chunkNames: 'worker-chunk-[hash]' });
  }
  if (stylesheet) {
    await build({ ...common, splitting: false, plugins: [], entryPoints: { style: stylesheet }, outdir: out });
  }
  for (const [from, to] of copy) copyFileSync(from, join(out, to));
}

for (const m of MODULES) await buildModule(m);

console.log(`built hugo-sdk and ${MODULES.map((m) => m.dir).join(', ')}`);
