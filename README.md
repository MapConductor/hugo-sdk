# MapConductor for Hugo

A ```` ```mapconductor ```` code block in the Markdown of a Hugo site becomes a map. The blocks are written the same way as MapConductor for Astro and for Docusaurus (the same DSL, `@mapconductor/js-map-dsl`), and are drawn with MapConductor's Custom Elements (`@mapconductor/js-elements`).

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
| `hugo-sdk/` | The render hook of ```` ```mapconductor ```` blocks, the partial that loads the scripts, the page script (the DSL compiler, js-elements' overlay elements and interpreter), and js-sdk-core's tile service worker (`/tile-sw.js`). |
| `hugo-for-maplibre/` | `MapLibreMapView` / `MapLibreMapView2D` (js-elements' MapLibre map view elements), with maplibre-gl's worker. |
| `hugo-for-arcgis/`, `hugo-for-googlemaps/`, `hugo-for-mapbox/`, `hugo-for-here/`, `hugo-for-tomtom/`, `hugo-for-maptiler/`, `hugo-for-longdo/`, `hugo-for-azuremaps/`, `hugo-for-mapkit/`, `hugo-for-leaflet/`, `hugo-for-openlayers/`, `hugo-for-deckgl/`, `hugo-for-cesium/` | The other providers' map views (`ArcGISMapView`, `GoogleMapView`, …). See [Providers](#providers). |
| `hugo-geojson/`, `hugo-kml/` | `GeoJSONLayer` / `KMLLayer`. Each fetches its `source` and hit-tests map clicks for its `onClick`. |
| `hugo-heatmap/` | `HeatmapOverlay { HeatmapPoint / HeatmapPoints }`. |
| `hugo-marker-clustering/` | `MarkerClusterGroup { Marker / Markers }`. |
| `hugo-pmtiles/`, `hugo-geopackage/` | `PMTilesRasterLayer` / `GeoPackageRasterLayer`. The archive is read a range at a time. |
| `hugo-vectortile/` | `VectorTileLayer { style }`, with the renderer's worker and wasm. |
| `js-elements/`, `js-map-dsl/`, `js-sdk-core/`, `js-for-maplibre/`, `js-geojson/`, … (submodules) | The libraries the modules are built from: the Custom Elements, the DSL, the SDK core and the providers' and extensions' state. The other providers' `js-for-*` and their map libraries are npm dependencies. Only this repository's build reads them. |
| `src/`, `scripts/build.mjs` | The page script and the providers' entries; the build writes them into the modules' `static/`. |
| `examples/basic/` | The sample site: sidebar by category, previous / next, the page's Markdown, in six languages (ja, en, de, es-419, th, hi). Its pages are this repository's own. |

## Providers

The same block on each provider: only the map view's name and `mapDesign` change. Each module's README has its designs and the API key it needs.

| | |
|---|---|
| <a href="hugo-for-maplibre/"><img src="hugo-for-maplibre/screenshot.jpg" width="400" alt="MapLibre"></a><br>[`hugo-for-maplibre`](hugo-for-maplibre/): `MapLibreMapView` | <a href="hugo-for-arcgis/"><img src="hugo-for-arcgis/screenshot.jpg" width="400" alt="ArcGIS"></a><br>[`hugo-for-arcgis`](hugo-for-arcgis/): `ArcGISMapView` |
| <a href="hugo-for-googlemaps/"><img src="hugo-for-googlemaps/screenshot.jpg" width="400" alt="Google Maps"></a><br>[`hugo-for-googlemaps`](hugo-for-googlemaps/): `GoogleMapView` | <a href="hugo-for-mapbox/"><img src="hugo-for-mapbox/screenshot.jpg" width="400" alt="Mapbox"></a><br>[`hugo-for-mapbox`](hugo-for-mapbox/): `MapboxMapView` |
| <a href="hugo-for-here/"><img src="hugo-for-here/screenshot.jpg" width="400" alt="HERE"></a><br>[`hugo-for-here`](hugo-for-here/): `HereMapView` | <a href="hugo-for-tomtom/"><img src="hugo-for-tomtom/screenshot.jpg" width="400" alt="TomTom"></a><br>[`hugo-for-tomtom`](hugo-for-tomtom/): `TomTomMapView` |
| <a href="hugo-for-maptiler/"><img src="hugo-for-maptiler/screenshot.jpg" width="400" alt="MapTiler"></a><br>[`hugo-for-maptiler`](hugo-for-maptiler/): `MapTilerMapView` | <a href="hugo-for-longdo/"><img src="hugo-for-longdo/screenshot.jpg" width="400" alt="Longdo Map"></a><br>[`hugo-for-longdo`](hugo-for-longdo/): `LongdoMapView` |
| <a href="hugo-for-azuremaps/"><img src="hugo-for-azuremaps/screenshot.jpg" width="400" alt="Azure Maps"></a><br>[`hugo-for-azuremaps`](hugo-for-azuremaps/): `AzureMapsMapView` | <a href="hugo-for-mapkit/"><img src="hugo-for-mapkit/screenshot.jpg" width="400" alt="MapKit JS"></a><br>[`hugo-for-mapkit`](hugo-for-mapkit/): `MapKitMapView` |
| <a href="hugo-for-leaflet/"><img src="hugo-for-leaflet/screenshot.jpg" width="400" alt="Leaflet"></a><br>[`hugo-for-leaflet`](hugo-for-leaflet/): `LeafletMapView` | <a href="hugo-for-openlayers/"><img src="hugo-for-openlayers/screenshot.jpg" width="400" alt="OpenLayers"></a><br>[`hugo-for-openlayers`](hugo-for-openlayers/): `OpenLayersMapView` |
| <a href="hugo-for-deckgl/"><img src="hugo-for-deckgl/screenshot.jpg" width="400" alt="deck.gl"></a><br>[`hugo-for-deckgl`](hugo-for-deckgl/): `DeckGLMapView` | <a href="hugo-for-cesium/"><img src="hugo-for-cesium/screenshot.jpg" width="400" alt="Cesium"></a><br>[`hugo-for-cesium`](hugo-for-cesium/): `CesiumMapView` |

## Use

Requires Hugo 0.156 or later.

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

A page's own script can read and write a block's `var`s (`getMapScript`, `whenMapScript`) and reach its states (`getMarkerState`, `getMapView`). Build it with Hugo (no npm) and leave MapConductor's modules to the import map:

```go-html-template
{{ with .Resources.Get "script.ts" }}
  {{ with . | js.Build (dict "format" "esm" "externals" (slice "@mapconductor/*")) }}
    <script type="module" src="{{ .RelPermalink }}"></script>
  {{ end }}
{{ end }}
```

It may import `@mapconductor/js-sdk-core`, `@mapconductor/js-elements` and `@mapconductor/js-elements/interpreter` (`examples/basic/content/ja/script-vars/script.ts`).

### Differences from Astro and Docusaurus

- **`show-code`:** Hugo drops the words after the language of a code block, so the block's own code is kept under the map with an attribute: ```` ```mapconductor {show-code=true} ````.
- **Mistakes are shown on the page, not at build time.** Hugo runs no JavaScript while it builds, so a block is compiled in the browser. A mistake replaces the map with its message, file and line (`samples/x/index.md:11:5: Unknown element Markr (did you mean Marker?)`), and is also logged to the console. Without JavaScript the block's source stays on the page as code.
- **Relative files** (images in a bubble, `ImageIcon("./pin.png")`, `GroundImage`'s image) are the page's bundle files (`content/x/index.md` next to `pin.png`). The render hook passes the URLs Hugo published them at, so they work on every language of a multilingual site too (Hugo publishes a file the languages share once).
- **API keys** come from `params.mapconductor.env` (`PUBLIC_GOOGLE_MAPS_API_KEY = "…"`), or from the environment with a `HUGO_` prefix: `HUGO_PUBLIC_GOOGLE_MAPS_API_KEY` (Hugo's `getenv` reads only `HUGO_` variables; it is read for the names the site's modules list, and `params.mapconductor.env` takes any name). They are written into the pages, so use keys restricted to the site's domain. (MapLibre, Leaflet, OpenLayers, deck.gl and Cesium need none.)
- **The site's root:** the tile service worker is served at `/tile-sw.js`, so the layers drawn as tiles in the browser (GeoJSON, KML, heatmap, PMTiles, GeoPackage, vector tiles) need the site at the root of its domain. On a page's first visit they appear once the worker has taken over.
- **The import map:** the partial writes a `<script type="importmap">` for the modules' shared scripts. A page should not have another one before it.

## How a page is built

1. Hugo's render hook (`hugo-sdk/layouts/_markup/render-codeblock-mapconductor.html`) writes each block's source, escaped, as `<pre data-mc-source>` with its file and the line of its fence, and marks the page as having a map.
2. The partial writes the import map (the shared modules: js-sdk-core, js-map-dsl, js-elements and its codec and interpreter, the registry), the stylesheets and scripts of each module the site has, and the page script. A module says what it has in `data/mapconductor/modules/<name>.toml`, which Hugo merges into `hugo.Data`, so the partial finds every module the site adds, including ones from other repositories, without a list of names:

   ```toml
   # hugo-for-foo/data/mapconductor/modules/foo.toml
   stylesheets = ["mapconductor/foo/style.css"]   # under the module's static/
   scripts = ["mapconductor/foo/index.js"]
   env = ["PUBLIC_FOO_API_KEY"]                   # read from HUGO_PUBLIC_FOO_API_KEY
   ```

   This repository's build writes these files (`scripts/build.mjs`). A module from another repository follows the same contract: see [MODULES.md](MODULES.md).
3. In the browser, each provider registers its DSL definitions. The page script compiles each block with js-map-dsl (parsed, every name in every branch checked, evaluated once) and writes js-elements' `<mc-*>` elements, with each bubble's Markdown as HTML, keeping only the HTML GitHub shows. Then it loads js-elements' overlay elements, the map views of the providers used, and, for a block with vars or events, the interpreter.

The compiler adds about 53 KB (gzip) to a page with a map: the Markdown parser 40 KB and js-map-dsl 15 KB. MapLibre itself is about 275 KB, its worker 144 KB.

## Develop

```sh
npm install
npm run setup      # the submodules (js-elements, js-*), installed and built
npm run build      # writes hugo-sdk/static and hugo-for-*/static
npm test           # compiles every block of examples/basic (every language) in Node
npm run typecheck
cd examples/basic && hugo server
```

The modules' `static/` is committed: after changing `src/` or bumping a submodule, run `npm run build` and commit its output.

## License

Apache-2.0
