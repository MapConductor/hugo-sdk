/**
 * Builds the Hugo modules' static files from src/, js-elements and the js-*
 * libraries (submodules, workspaces):
 *
 *   hugo-sdk/static/mapconductor/core/   the loader, the DSL compiler and the
 *                                        shared modules the import map names
 *   hugo-sdk/static/tile-sw.js           js-sdk-core's tile service worker
 *   hugo-for-maplibre/static/mapconductor/maplibre/
 *
 * A provider's bundle leaves the shared modules (js-sdk-core, js-elements'
 * client and codec, the registry) to the import map, so the page has one
 * copy of each: one MapViewElement class, one codec registry.
 *
 * The output is committed: a Hugo site takes the modules as they are, with
 * no npm. Run `npm run setup` once (the submodules, installed and built).
 */
import { build } from 'esbuild';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const modules = join(root, 'node_modules');
const requireFromRoot = createRequire(join(root, 'package.json'));

if (!existsSync(join(root, 'js-sdk-core', 'dist'))) {
  console.error('The js-* libraries are not built: run `npm run setup` first.');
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
    'js-elements': join(root, 'src/core/lib/js-elements.ts'),
    'js-elements-codec': join(root, 'src/core/lib/js-elements-codec.ts'),
    'js-elements-interpreter': join(root, 'src/core/lib/js-elements-interpreter.ts'),
    'js-map-dsl': join(root, 'src/core/lib/js-map-dsl.ts'),
  },
  outdir: coreOut,
});
copyFileSync(
  join(dirname(requireFromRoot.resolve('@mapconductor/js-sdk-core')), 'tile-sw.js'),
  join(root, 'hugo-sdk/static/tile-sw.js'),
);

// ------------------------------------------------------------------ modules

/**
 * The providers (hugo-for-*) and extensions (hugo-*). Each is a Hugo module:
 * <dir>/static/mapconductor/<name>/index.js registers its DSL definitions and
 * loads its elements' client modules; <dir>/data/mapconductor/modules/<name>.toml
 * names its scripts, stylesheets and API key variables (`env`). hugo-sdk's
 * partial reads every module's file from hugo.Data, so it needs no list of them.
 */
const vectortileDist = join(root, 'js-vectortile/vendor/vectortile');
export const MODULES = [
  {
    name: 'maplibre',
    dir: 'hugo-for-maplibre',
    entry: 'src/providers/maplibre.ts',
    stylesheet: requireFromRoot.resolve('@mapconductor/js-for-maplibre/style.css'),
    copy: [[join(modules, 'maplibre-gl/dist/maplibre-gl-worker.mjs'), 'maplibre-gl-worker.mjs']],
  },
  { name: 'arcgis', dir: 'hugo-for-arcgis', env: ['PUBLIC_ARCGIS_API_KEY'], entry: 'src/providers/arcgis.ts', stylesheet: join(modules, '@arcgis/core/assets/esri/themes/light/main.css') },
  { name: 'azuremaps', dir: 'hugo-for-azuremaps', env: ['PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY'], entry: 'src/providers/azuremaps.ts', stylesheet: requireFromRoot.resolve('@mapconductor/js-for-azuremaps/style.css') },
  { name: 'cesium', dir: 'hugo-for-cesium', entry: 'src/providers/cesium.ts', stylesheet: requireFromRoot.resolve('@mapconductor/js-for-cesium/style.css') },
  { name: 'deckgl', dir: 'hugo-for-deckgl', entry: 'src/providers/deckgl.ts' },
  { name: 'googlemaps', dir: 'hugo-for-googlemaps', env: ['PUBLIC_GOOGLE_MAPS_API_KEY'], entry: 'src/providers/googlemaps.ts' },
  { name: 'here', dir: 'hugo-for-here', env: ['PUBLIC_HERE_API_KEY'], entry: 'src/providers/here.ts' },
  { name: 'leaflet', dir: 'hugo-for-leaflet', entry: 'src/providers/leaflet.ts', stylesheet: requireFromRoot.resolve('@mapconductor/js-for-leaflet/style.css') },
  { name: 'longdo', dir: 'hugo-for-longdo', env: ['PUBLIC_LONGDO_API_KEY'], entry: 'src/providers/longdo.ts' },
  { name: 'mapbox', dir: 'hugo-for-mapbox', env: ['PUBLIC_MAPBOX_ACCESS_TOKEN'], entry: 'src/providers/mapbox.ts', stylesheet: requireFromRoot.resolve('@mapconductor/js-for-mapbox/style.css') },
  { name: 'mapkit', dir: 'hugo-for-mapkit', env: ['PUBLIC_MAPKIT_TOKEN'], entry: 'src/providers/mapkit.ts' },
  { name: 'maptiler', dir: 'hugo-for-maptiler', env: ['PUBLIC_MAPTILER_API_KEY'], entry: 'src/providers/maptiler.ts', stylesheet: requireFromRoot.resolve('@mapconductor/js-for-maptiler/style.css'), copy: [[join(modules, 'maplibre-gl/dist/maplibre-gl-worker.mjs'), 'maplibre-gl-worker.mjs']] },
  { name: 'openlayers', dir: 'hugo-for-openlayers', entry: 'src/providers/openlayers.ts', stylesheet: requireFromRoot.resolve('@mapconductor/js-for-openlayers/style.css') },
  { name: 'tomtom', dir: 'hugo-for-tomtom', env: ['PUBLIC_TOMTOM_API_KEY'], entry: 'src/providers/tomtom.ts', copy: [[join(modules, 'maplibre-gl/dist/maplibre-gl-worker.mjs'), 'maplibre-gl-worker.mjs']] },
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

/**
 * The shared modules, left to the page's import map. Exactly these specifiers:
 * esbuild's `external` would also take every subpath (`@mapconductor/js-elements`
 * would leave `@mapconductor/js-elements/maplibre` out of the bundle).
 */
const sharedToImportMap = {
  name: 'shared-to-import-map',
  setup(b) {
    b.onResolve({ filter: /^@mapconductor\// }, (args) => (args.path in SHARED ? { path: args.path, external: true } : undefined));
  },
};

const ASSET_LOADERS = Object.fromEntries(['.png', '.gif', '.svg', '.cur', '.woff', '.woff2', '.ttf', '.eot'].map((e) => [e, 'file']));

/** The file the module tells hugo-sdk's partial what it has with (see MODULES). */
function writeManifest({ name, dir, stylesheet, env = [] }) {
  const list = (xs) => `[${xs.map((x) => JSON.stringify(x)).join(', ')}]`;
  const out = join(root, dir, 'data/mapconductor/modules');
  mkdirSync(out, { recursive: true });
  writeFileSync(
    join(out, `${name}.toml`),
    [
      `# ${dir}: what hugo-sdk's partial puts in a page with a map. Written by scripts/build.mjs.`,
      `# Paths are under static/; env names the API keys read from HUGO_<name>.`,
      `stylesheets = ${list(stylesheet ? [`mapconductor/${name}/style.css`] : [])}`,
      `scripts = ${list([`mapconductor/${name}/index.js`])}`,
      `env = ${list(env)}`,
      '',
    ].join('\n'),
  );
}

async function buildModule({ name, dir, entry, stylesheet, workers, copy = [] }) {
  const out = join(root, dir, 'static/mapconductor', name);
  clean(out);
  await build({ ...common, entryPoints: { index: join(root, entry) }, outdir: out, plugins: [...common.plugins, sharedToImportMap] });
  if (workers) {
    // A worker is its own script: nothing in it comes from the page's import map.
    await build({ ...common, entryPoints: workers, outdir: out, chunkNames: 'worker-chunk-[hash]' });
  }
  if (stylesheet) {
    // Images and fonts the stylesheet points at (Leaflet's marker images, ArcGIS's icon fonts) go next to it.
    await build({ ...common, splitting: false, plugins: [], entryPoints: { style: stylesheet }, outdir: out, loader: ASSET_LOADERS, assetNames: 'assets/[name]-[hash]' });
  }
  for (const [from, to] of copy) copyFileSync(from, join(out, to));
}

for (const m of MODULES) {
  await buildModule(m);
  writeManifest(m);
}

console.log(`built hugo-sdk and ${MODULES.map((m) => m.dir).join(', ')}`);
