# hugo-for-tomtom

![TomTom map with a marker and its bubble](screenshot.jpg)

The TomTom map views for ```` ```mapconductor ```` blocks in a Hugo site: `TomTomMapView` and `TomTomMapView2D`. The TomTom Maps SDK (Orbis) and maplibre-gl's worker are included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-tomtom"
```

The map needs `apiKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_TOMTOM_API_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_TOMTOM_API_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_TOMTOM_API_KEY=… hugo
```

```mapconductor {show-code=true}
TomTomMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = TomTomMapDesign.Standard

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`TomTomMapDesign.…`): `None`, `Standard`, `StandardLight`, `StandardDark`, `Driving`, `DrivingLight`, `DrivingDark`, `MonoLight`, `MonoDark`, `Satellite`.

Sample page: `examples/basic/content/<lang>/tomtom-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/tomtom.ts`).
