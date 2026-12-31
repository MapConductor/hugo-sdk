# MapConductor for Hugo

A ```` ```mapconductor ```` code block in the Markdown of a Hugo site becomes a map. The blocks are written the same way as MapConductor for Astro and for Docusaurus (the same DSL, `@mapconductor/js-map-dsl`), and are drawn with astro-sdk's Custom Elements.

```mapconductor
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    Marker { position = (35.6812, 139.7671); icon = DefaultMarkerIcon(label = "駅") }
}
```

A Hugo site needs no npm: the modules carry the built scripts.

## Modules

| | |
|---|---|
| `hugo-sdk/` | The render hook of ```` ```mapconductor ```` blocks, the partial that loads the scripts, the page script (the DSL compiler and astro-sdk's elements and interpreter), and js-sdk-core's tile service worker (`/tile-sw.js`). |
| `hugo-for-maplibre/` | `MapLibreMapView` / `MapLibreMapView2D` (astro-for-maplibre), with maplibre-gl's worker. |
| `hugo-geojson/`, `hugo-kml/` | `GeoJSONLayer` / `KMLLayer`. Each fetches its `source` and hit-tests map clicks for its `onClick`. |
| `hugo-heatmap/` | `HeatmapOverlay { HeatmapPoint / HeatmapPoints }`. |
| `hugo-marker-clustering/` | `MarkerClusterGroup { Marker / Markers }`. |
| `hugo-pmtiles/`, `hugo-geopackage/` | `PMTilesRasterLayer` / `GeoPackageRasterLayer`. The archive is read a range at a time. |
| `hugo-vectortile/` | `VectorTileLayer { style }`, with the renderer's worker and wasm. |
| `astro-sdk/` (submodule) | The source of the elements, the providers and js-map-dsl. Only this repository's build reads it. |
| `src/`, `scripts/build.mjs` | The page script and the providers' entries; the build writes them into the modules' `static/`. |
| `examples/basic/` | The sample site, laid out as astro-sdk's: sidebar by category, previous / next, the page's Markdown, six languages (a page not translated yet is the Japanese one). Its `content/` is generated from astro-sdk's samples by `npm run sync-samples`: the pages this repository's modules can show, with install instructions turned into module imports; `overrides/` holds the few words that are Astro's own, written for Hugo. |

## Use

Requires Hugo 0.146 or later.

Add hugo-sdk, a provider and the extensions the blocks use, as Hugo Modules (needs Go):

```toml
# hugo.toml
[module]
  [[module.imports]]
    path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
  [[module.imports]]
    path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
  [[module.imports]]
    path = "github.com/MapConductor/hugo-sdk/hugo-geojson"   # GeoJSONLayer, if the blocks use it
```

or as theme components, without Go (`git submodule add https://github.com/MapConductor/hugo-sdk.git themes/mapconductor`):

```toml
theme = ["mapconductor/hugo-sdk", "mapconductor/hugo-for-maplibre", "mapconductor/hugo-geojson", "your-theme"]
```

Then load the scripts in the `<head>` of the layout:

```go-html-template
{{ partial "mapconductor.html" . }}
```

Only pages that have a block get the scripts. A page that shows other pages' content (a list with `.Content` of each) has to ask for them: `params.mapconductor.always = true`.

### Page scripts

A page's own script can read and write a block's `var`s (`getMapScript`, `whenMapScript`) and reach its states (`getMarkerState`, `getMapView`), as in Astro. Build it with Hugo (no npm) and leave MapConductor's modules to the import map:

```go-html-template
{{ with .Resources.Get "script.ts" }}
  {{ with . | js.Build (dict "format" "esm" "externals" (slice "@mapconductor/*")) }}
    <script type="module" src="{{ .RelPermalink }}"></script>
  {{ end }}
{{ end }}
```

It may import `@mapconductor/js-sdk-core`, `@mapconductor/astro-sdk/client` and `@mapconductor/astro-sdk/dsl-client` (`examples/basic/content/ja/script-vars/script.ts`).

### Differences from Astro and Docusaurus

- **`show-code`:** Hugo drops the words after the language of a code block, so the block's own code is kept under the map with an attribute: ```` ```mapconductor {show-code=true} ````.
- **Mistakes are shown on the page, not at build time.** Hugo runs no JavaScript while it builds, so a block is compiled in the browser. A mistake replaces the map with its message, file and line (`samples/x/index.md:11:5: Unknown element Markr (did you mean Marker?)`), and is also logged to the console. Without JavaScript the block's source stays on the page as code.
- **Relative files** (images in a bubble, `ImageIcon("./pin.png")`, `GroundImage`'s image) are the page's bundle files (`content/x/index.md` next to `pin.png`). The render hook passes the URLs Hugo published them at, so they work on every language of a multilingual site too (Hugo publishes a file the languages share once).
- **API keys** come from `params.mapconductor.env` (`PUBLIC_GOOGLE_MAPS_API_KEY = "…"`), or from the environment with a `HUGO_` prefix: `HUGO_PUBLIC_GOOGLE_MAPS_API_KEY` (Hugo's `getenv` reads only `HUGO_` variables). They are written into the pages, so use keys restricted to the site's domain. (MapLibre needs none.)
- **The site's root:** the tile service worker is served at `/tile-sw.js`, so the layers drawn as tiles in the browser (GeoJSON, KML, heatmap, PMTiles, GeoPackage, vector tiles) need the site at the root of its domain. On a page's first visit they appear once the worker has taken over.
- **The import map:** the partial writes a `<script type="importmap">` for the modules' shared scripts. A page should not have another one before it.

## How a page is built

1. Hugo's render hook (`hugo-sdk/layouts/_markup/render-codeblock-mapconductor.html`) writes each block's source, escaped, as `<pre data-mc-source>` with its file and the line of its fence, and marks the page as having a map.
2. The partial writes the import map (the shared modules: js-sdk-core, js-map-dsl, astro-sdk's client, codec and interpreter, the registry), the script of each module the site has (`_partials/mapconductor/modules/<name>.html`), and the page script.
3. In the browser, each provider registers its DSL definitions. The page script compiles each block with js-map-dsl (parsed, every name in every branch checked, evaluated once) and writes the same `<mc-*>` elements astro-sdk writes at build time, with each bubble's Markdown as HTML, keeping only the HTML GitHub shows. Then it loads astro-sdk's elements, the map views of the providers used, and, for a block with vars or events, the interpreter.

The compiler adds about 53 KB (gzip) to a page with a map: the Markdown parser 40 KB and js-map-dsl 15 KB. MapLibre itself is about 275 KB, its worker 144 KB.

## Develop

```sh
npm install
npm run setup      # the astro-sdk submodule, its packages, built
npm run build      # writes hugo-sdk/static and hugo-for-*/static
npm run sync-samples  # examples/basic/content from astro-sdk's samples (restart hugo server after it)
npm run check-samples -- en  # every map block of astro-sdk's translations compiles (all languages without arguments)
npm test           # compiles every block of examples/basic in Node
npm run typecheck
cd examples/basic && hugo server
```

The modules' `static/` is committed: after changing `src/` or bumping `astro-sdk`, run `npm run build` and commit its output.

## License

Apache-2.0
