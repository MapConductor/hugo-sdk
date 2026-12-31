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
  },
  outdir: coreOut,
});
copyFileSync(
  join(dirname(requireFromAstro.resolve('@mapconductor/js-sdk-core')), 'tile-sw.js'),
  join(root, 'hugo-sdk/static/tile-sw.js'),
);

// ------------------------------------------------------------------ providers

const external = Object.keys(SHARED);

async function provider(name, { entry, stylesheets = [], copy = [] }) {
  const out = join(root, `hugo-for-${name}/static/mapconductor/${name}`);
  clean(out);
  await build({ ...common, entryPoints: { index: entry }, outdir: out, external });
  if (stylesheets.length) {
    await build({
      ...common,
      splitting: false,
      plugins: [],
      entryPoints: { style: stylesheets[0] },
      outdir: out,
    });
  }
  for (const [from, to] of copy) copyFileSync(from, join(out, to));
}

const maplibreDist = join(astroModules, 'maplibre-gl/dist');
await provider('maplibre', {
  entry: join(root, 'src/providers/maplibre.ts'),
  stylesheets: [requireFromAstro.resolve('@mapconductor/js-for-maplibre/style.css')],
  copy: [[join(maplibreDist, 'maplibre-gl-worker.mjs'), 'maplibre-gl-worker.mjs']],
});

console.log('built hugo-sdk and hugo-for-maplibre');
