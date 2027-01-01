# hugo-for-arcgis

![ArcGIS map with a marker and its bubble](screenshot.jpg)

The ArcGIS map views for ```` ```mapconductor ```` blocks in a Hugo site: `ArcGISMapView` and `ArcGISMapView2D`. The ArcGIS Maps SDK for JavaScript (`@arcgis/core`) is included; its widgets' stylesheet and fonts are next to the script. Needs [hugo-sdk](../hugo-sdk/).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-arcgis"
```

The map needs `apiKey`. It is not written in the Markdown: the site passes it in the environment as `HUGO_PUBLIC_ARCGIS_API_KEY` when it builds, or in `hugo.toml` as `params.mapconductor.env.PUBLIC_ARCGIS_API_KEY`. It is written into the pages, so restrict it to the site's domain.

```sh
HUGO_PUBLIC_ARCGIS_API_KEY=… hugo
```

```mapconductor {show-code=true}
ArcGISMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = ArcGISDesign.Streets

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

Designs (`ArcGISDesign.…`): `None`, `Streets`, `Imagery`, `ImageryStandard`, `ImageryLabels`, `LightGray`, `LightGrayBase`, `LightGrayLabels`, `DarkGray`, `DarkGrayBase`, `DarkGrayLabels`, `Navigation`, `NavigationNight`, `StreetsNight`, `StreetsRelief`, `Topographic`, `Oceans`, `OceansBase`, `OceansLabels`, `Terrain`, `TerrainBase`, `TerrainDetail`, `Community`, `ChartedTerritory`, `ColoredPencil`, `Nova`, `ModernAntique`, `Midcentury`, `Newspaper`, `HillshadeLight`, `HillshadeDark`, `StreetsReliefBase`, `TopographicBase`, `ChartedTerritoryBase`, `ModernAntiqueBase`, `HumanGeography`, `HumanGeographyBase`, `HumanGeographyDetail`, `HumanGeographyLabels`, `HumanGeographyDark`, `HumanGeographyDarkBase`, `HumanGeographyDarkDetail`, `HumanGeographyDarkLabels`, `Outdoor`, `OsmStandard`, `OsmStandardRelief`, `OsmStandardReliefBase`, `OsmStreets`, `OsmStreetsRelief`, `OsmLightGray`, `OsmLightGrayBase`, `OsmLightGrayLabels`, `OsmDarkGray`, `OsmDarkGrayBase`, `OsmDarkGrayLabels`, `OsmStreetsReliefBase`, `OsmBlueprint`, `OsmHybrid`, `OsmHybridDetail`, `OsmNavigation`, `OsmNavigationDark`.

`ArcGISMapView` is a 3D scene (it takes `tilt`); `ArcGISMapView2D` is a flat map.

Sample page: `examples/basic/content/<lang>/arcgis-map/`. The scripts in `static/` are built by `npm run build` at the repository root (`src/providers/arcgis.ts`).
