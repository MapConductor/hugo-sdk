# hugo-for-googlemaps

![Google Maps map with a marker and its bubble](screenshot.jpg)

The Google Maps map views for ```` ```mapconductor ```` blocks in a Hugo site: `GoogleMapView` and `GoogleMapView2D`. The Maps JavaScript API is loaded from Google when the map is shown. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-googlemaps"
```

The map needs `apiKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_GOOGLE_MAPS_API_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_GOOGLE_MAPS_API_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_GOOGLE_MAPS_API_KEY=… hugo
```

```mapconductor {show-code=true}
GoogleMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = GoogleMapDesign.Normal

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`GoogleMapDesign.…`): `Normal`, `Satellite`, `Hybrid`, `Terrain`, `None`.

Sample page: `examples/basic/content/<lang>/googlemaps-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/googlemaps.ts`).
