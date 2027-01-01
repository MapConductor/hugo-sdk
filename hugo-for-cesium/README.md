# hugo-for-cesium

![Cesium map with a marker and its bubble](screenshot.jpg)

The Cesium map view for ```` ```mapconductor ```` blocks in a Hugo site: `CesiumMapView`. CesiumJS is included; its Workers, Assets and Widgets are loaded from Cesium's CDN, the same release (set `window.CESIUM_BASE_URL` before the scripts to serve them yourself). Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-cesium"
```

```mapconductor {show-code=true}
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`CesiumDesign.…`): `Default`, `None`.

A 3D globe.

Sample page: `examples/basic/content/<lang>/cesium-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/cesium.ts`).
