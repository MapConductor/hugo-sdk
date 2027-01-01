# hugo-for-deckgl

![deck.gl map with a marker and its bubble](screenshot.jpg)

The deck.gl map view for ```` ```mapconductor ```` blocks in a Hugo site: `DeckGLMapView`. deck.gl is included. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-deckgl"
```

```mapconductor {show-code=true}
DeckGLMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = DeckGLDesign.Standard

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`DeckGLDesign.…`): `Standard`, `Satellite`, `Dark`, `Light`, `None`.

Sample page: `examples/basic/content/<lang>/deckgl-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/deckgl.ts`).
