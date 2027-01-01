# hugo-for-mapkit

![MapKit JS map with a marker and its bubble](screenshot.jpg)

The MapKit JS map view for ```` ```mapconductor ```` blocks in a Hugo site: `MapKitMapView`. MapKit JS is loaded from Apple when the map is shown. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-mapkit"
```

The map needs `token`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_MAPKIT_TOKEN` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_MAPKIT_TOKEN`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_MAPKIT_TOKEN=… hugo
```

```mapconductor {show-code=true}
MapKitMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapKitMapDesign.Standard

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`MapKitMapDesign.…`): `Standard`, `Satellite`, `Hybrid`, `SatelliteFlyover`, `HybridFlyover`, `MutedStandard`.

Issue the token for the site's domain.

Sample page: `examples/basic/content/<lang>/mapkit-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/mapkit.ts`).
