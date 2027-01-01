# hugo-for-longdo

![Longdo Map map with a marker and its bubble](screenshot.jpg)

The Longdo Map map views for ```` ```mapconductor ```` blocks in a Hugo site: `LongdoMapView` and `LongdoMapView2D`. The Longdo Map API is loaded from Longdo when the map is shown. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-longdo"
```

The map needs `apiKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_LONGDO_API_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_LONGDO_API_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_LONGDO_API_KEY=… hugo
```

```mapconductor {show-code=true}
LongdoMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LongdoDesign.Normal

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`LongdoDesign.…`): `None`, `Normal`, `Easy`, `Pastel`, `PastelGray`, `Hard`, `Gray`, `Light`, `Night`, `Dark`, `Political`, `Osm`, `Satellite`, `Hybrid`.

Sample page: `examples/basic/content/<lang>/longdo-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/longdo.ts`).
