# hugo-for-leaflet

![Leaflet map with a marker and its bubble](screenshot.jpg)

The Leaflet map view for ```` ```mapconductor ```` blocks in a Hugo site: `LeafletMapView`. Leaflet, its stylesheet and marker images are included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-leaflet"
```

```mapconductor {show-code=true}
LeafletMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LeafletDesign.OpenStreetMap

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`LeafletDesign.…`): `OpenStreetMap`, `None`.

Sample page: `examples/basic/content/<lang>/leaflet-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/leaflet.ts`).
