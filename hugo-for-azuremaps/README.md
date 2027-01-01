# hugo-for-azuremaps

![Azure Maps map with a marker and its bubble](screenshot.jpg)

The Azure Maps map view for ```` ```mapconductor ```` blocks in a Hugo site: `AzureMapsMapView`. The Azure Maps Web SDK (`azure-maps-control`) is included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-azuremaps"
```

The map needs `subscriptionKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY=… hugo
```

```mapconductor {show-code=true}
AzureMapsMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = AzureMapsDesign.Road

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`AzureMapsDesign.…`): `Road`, `RoadShadedRelief`, `Blank`, `BlankAccessible`, `Satellite`, `SatelliteRoadLabels`, `GrayscaleDark`, `GrayscaleLight`, `Night`, `HighContrastDark`, `HighContrastLight`.

Sample page: `examples/basic/content/<lang>/azuremaps-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/azuremaps.ts`).
