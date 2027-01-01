# hugo-for-here

![HERE map with a marker and its bubble](screenshot.jpg)

The HERE map view for ```` ```mapconductor ```` blocks in a Hugo site: `HereMapView`. The HERE Maps API for JavaScript is loaded from HERE's CDN when the map is shown. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-here"
```

The map needs `apiKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_HERE_API_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_HERE_API_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_HERE_API_KEY=… hugo
```

```mapconductor {show-code=true}
HereMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = HereMapDesign.NormalDay

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`HereMapDesign.…`): `None`, `NormalDay`, `NormalNight`, `Satellite`, `HybridDay`, `HybridNight`, `LiteDay`, `LiteNight`, `LiteHybridDay`, `LiteHybridNight`, `LogisticsDay`, `LogisticsNight`, `LogisticsHybridDay`, `RoadNetworkDay`, `RoadNetworkNight`.

Sample page: `examples/basic/content/<lang>/here-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/here.ts`).
