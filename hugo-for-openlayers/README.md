# hugo-for-openlayers

![OpenLayers map with a marker and its bubble](screenshot.jpg)

The OpenLayers map view for ```` ```mapconductor ```` blocks in a Hugo site: `OpenLayersMapView`. OpenLayers and its stylesheet are included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-openlayers"
```

```mapconductor {show-code=true}
OpenLayersMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = OpenLayersDesign.OpenStreetMap

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`OpenLayersDesign.…`): `OpenStreetMap`, `None`.

Sample page: `examples/basic/content/<lang>/openlayers-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/openlayers.ts`).
