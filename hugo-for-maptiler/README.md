# hugo-for-maptiler

![MapTiler map with a marker and its bubble](screenshot.jpg)

The MapTiler map views for ```` ```mapconductor ```` blocks in a Hugo site: `MapTilerMapView` and `MapTilerMapView2D`. The MapTiler SDK and maplibre-gl's worker are included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maptiler"
```

The map needs `apiKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_MAPTILER_API_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_MAPTILER_API_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_MAPTILER_API_KEY=… hugo
```

```mapconductor {show-code=true}
MapTilerMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapTilerDesign.Streets

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`MapTilerDesign.…`): `None`, `Streets`, `StreetsDark`, `StreetsLight`, `Basic`, `Bright`, `Satellite`, `Outdoor`, `Winter`, `Topo`, `Toner`, `Dataviz`, `Backdrop`, `Ocean`, `Landscape`, `Aquarelle`, `OpenStreetMap`.

Sample page: `examples/basic/content/<lang>/maptiler-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/maptiler.ts`).
