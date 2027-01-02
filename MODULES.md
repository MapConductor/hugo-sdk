# Writing a module

A provider (`hugo-for-foo`: a map view) or an extension (`hugo-foo`: layers and
elements inside a map view) can live in its own repository. hugo-sdk finds it
the same way it finds the modules of this repository. This page is the contract
between hugo-sdk and such a module. A change to anything below is a breaking
change of hugo-sdk.

## What the module has

```
hugo-for-foo/
├── go.mod                                  module github.com/you/hugo-for-foo
├── hugo.toml                               [module.hugoVersion] min = "0.156.0"
├── data/mapconductor/modules/foo.toml      what hugo-sdk's partial loads
└── static/mapconductor/foo/
    ├── index.js                            the module's script (ES module)
    ├── style.css                           if its map library has CSS
    └── …                                   its chunks, workers, images, wasm
```

- **The name** (`foo`) is the data file's name. Keep the module's files under
  `static/mapconductor/<name>/` so that they don't collide with another module's.
- **`data/mapconductor/modules/<name>.toml`**: Hugo merges every module's
  `data/` into `hugo.Data`, and hugo-sdk's partial reads each file there:

  ```toml
  stylesheets = ["mapconductor/foo/style.css"]   # paths under static/
  scripts = ["mapconductor/foo/index.js"]        # <script type="module">
  env = ["PUBLIC_FOO_API_KEY"]                   # the API keys the map view reads
  ```

  The partial writes the stylesheets and scripts into every page with a map,
  before hugo-sdk's page script. For each name in `env`, it reads
  `HUGO_<name>` from the environment (`params.mapconductor.env` takes any
  name).

## The script

The script registers the module's DSL definitions and, lazily, the module that
defines its Custom Elements:

```ts
// src/index.ts
import { registerModule } from '@mapconductor/hugo-sdk';
import dsl from './dsl';

registerModule(dsl, () => import('./elements'));
```

- **`registerModule(dsl, load)`**: `dsl` is js-map-dsl's `DslModule`:
  `mapViews` (name, tag, designs and `envParams`) and `elements`. The page
  script calls `load` once, the first time a block uses one of the module's
  tags. Call `registerModule` at the top level of the script, before any `await`:
  the page script compiles the blocks as soon as it runs.
- **Names** must not clash with another module's: DSL names (`FooMapView`) and
  tags (`mc-foo-map-view`). `envParams` names the same `PUBLIC_` variables as the
  data file's `env`.
- **The elements** are js-elements' (`MapViewElement` for a map view,
  `MapLayerElement` for a layer). js-elements' `src/leaflet/` and `src/geojson/`
  are small examples of a map view and an extension.

### The import map

The page has one copy of the shared libraries. hugo-sdk's partial writes an
import map for exactly these specifiers (`scripts/shared.json`):

| Specifier | |
|---|---|
| `@mapconductor/hugo-sdk` | `registerModule`, `registerProvider` |
| `@mapconductor/js-sdk-core` | the SDK core |
| `@mapconductor/js-map-dsl` | the DSL |
| `@mapconductor/js-elements` | the elements' base classes and overlay elements |
| `@mapconductor/js-elements/codec` | `registerCodec` (a design's codec) |
| `@mapconductor/js-elements/interpreter` | the interpreter (page scripts) |

Leave exactly these to the import map, and bundle everything else, including
the other subpaths of js-elements. A library in the bundle that imports one of
them (your `js-for-foo` importing `@mapconductor/js-sdk-core`) must leave it
too. Otherwise the page gets a second copy, with its own registries.

With esbuild (the build of a module in another repository was checked with this):

```js
import { build } from 'esbuild';

const SHARED = new Set([
  '@mapconductor/hugo-sdk',
  '@mapconductor/js-sdk-core',
  '@mapconductor/js-map-dsl',
  '@mapconductor/js-elements',
  '@mapconductor/js-elements/codec',
  '@mapconductor/js-elements/interpreter',
]);
const outdir = 'static/mapconductor/foo';

await build({
  entryPoints: { index: 'src/index.ts' },
  outdir,
  bundle: true,
  splitting: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  plugins: [
    {
      name: 'shared-to-import-map',
      setup(b) {
        // esbuild's `external` would take every subpath: name them exactly.
        b.onResolve({ filter: /^@mapconductor\// }, (args) =>
          SHARED.has(args.path) ? { path: args.path, external: true } : undefined);
      },
    },
    {
      name: 'css-to-stylesheet',
      setup(b) {
        // The page doesn't load CSS a script imports: it goes to style.css below.
        b.onResolve({ filter: /\.css$/ }, (args) =>
          args.kind === 'import-statement' ? { path: args.path, namespace: 'no-css' } : undefined);
        b.onLoad({ filter: /.*/, namespace: 'no-css' }, () => ({ contents: '', loader: 'js' }));
      },
    },
  ],
});

// The map library's CSS, with the images and fonts it points at.
await build({
  entryPoints: { style: 'your-map-library/dist/style.css' },
  outdir,
  bundle: true,
  minify: true,
  loader: { '.png': 'file', '.svg': 'file', '.woff2': 'file' },
  assetNames: 'assets/[name]-[hash]',
});
```

- **Workers** are their own scripts: the import map doesn't reach them, so a
  worker bundles everything. Find them with `new URL('./worker.js', import.meta.url)`.
- **CSS** that a script imports is not loaded (the plugin above drops it).
  Build it as `style.css` and list it in `stylesheets`.

### Versions

The page runs the shared libraries that hugo-sdk ships, not the ones in your
`node_modules`. Build against versions that have the API your module uses, and
say in the module's README which versions of hugo-sdk it works with (see
[Compatibility](#compatibility)).

`@mapconductor/hugo-sdk` is not on npm. For TypeScript, declare it:

```ts
// src/hugo-sdk.d.ts
declare module '@mapconductor/hugo-sdk' {
  import type { DslModule } from '@mapconductor/js-map-dsl';
  export function registerModule(dsl: DslModule, load: () => Promise<unknown>): void;
}
```

## Compatibility

hugo-sdk follows semver for this contract. Before 1.0, a minor version can break
it.

A new version of hugo-sdk is a breaking change when it:

- removes or renames a specifier of the import map;
- ships a breaking version of one of the shared libraries;
- changes `registerModule` or `registerProvider`;
- changes the fields of the data file, or the names of the paths under `static/`
  that a module owns (`mapconductor/<name>/`);
- no longer runs the modules' scripts before the page script.

Say in the module's README which versions of hugo-sdk it works with.
