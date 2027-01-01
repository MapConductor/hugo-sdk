# hugo-for-maplibre

![MapLibre map with a marker and its bubble](screenshot.jpg)

The MapLibre map views for ```` ```mapconductor ```` blocks in a Hugo site: `MapLibreMapView` and `MapLibreMapView2D`. maplibre-gl and its worker are included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`MapLibreDesign.…`): `None`, `DemoTiles`, `OsmBright`, `OsmBrightEn`, `OsmBrightJa`, `MapTilerTonerJa`, `MapTilerTonerEn`, `MapTilerBasicEn`, `MapTilerBasicJa`, `OpenMapTiles`.

Sample page: `examples/basic/content/<lang>/hello-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/maplibre.ts`).
