# hugo-for-mapbox

![Mapbox map with a marker and its bubble](screenshot.jpg)

The Mapbox map views for ```` ```mapconductor ```` blocks in a Hugo site: `MapboxMapView` and `MapboxMapView2D`. Mapbox GL JS is included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-mapbox"
```

The map needs `accessToken`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_MAPBOX_ACCESS_TOKEN` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_MAPBOX_ACCESS_TOKEN`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_MAPBOX_ACCESS_TOKEN=… hugo
```

```mapconductor {show-code=true}
MapboxMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapboxMapDesign.Streets

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`MapboxMapDesign.…`): `None`, `Streets`, `Outdoors`, `Light`, `Dark`, `SatelliteStreets`, `OsmBright`, `OsmBrightEn`, `OsmBrightJa`, `MapTilerTonerJa`, `MapTilerTonerEn`, `MapTilerBasicEn`, `MapTilerBasicJa`, `OpenMapTiles`.

The `OsmBright…` / `MapTiler…` designs are not Mapbox styles and need no token.

Sample page: `examples/basic/content/<lang>/mapbox-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/mapbox.ts`).
