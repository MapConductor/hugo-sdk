---
title: KML
description: A walking map of Higashiyama, Kyoto, drawn using the KML file's folders, styles and attribute data as they are.
category: extension
order: 3
---

Install `hugo-kml` to use `KMLLayer`. It is written the same way as `GeoJSONLayer`.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-kml"
```

This map's KML (`higashiyama.kml`) holds the temples and shrines, walking routes, a park and sights of Higashiyama, Kyoto (positions and shapes are approximate).
Colors and line widths come straight from the styles written in the KML.

- `<Folder>` splits them into "Temples and shrines", "Walking routes", "Parks" and "Sights".
- `<Style>` and `<StyleMap>` color temple grounds, walking routes and sights by kind.
- Kiyomizu-dera's grounds are two separate areas kept in one feature (`<MultiGeometry>`). Clicking either one gives Kiyomizu-dera.
- Maruyama Park has its pond cut out as a hole (`<innerBoundaryIs>`). Clicking the pond doesn't give the park.
- Every feature has a kind (`kind`) and a description (`note`) in `<ExtendedData>`.
- KML has no way to hold names and descriptions per language, so the English is in separate `<ExtendedData>` entries (`name_en` / `kind_en` / `note_en`).
  The shapes stay in one file, and this English page reads them as `{{ place.name_en }}` and so on.

Click a feature to show its name and attributes in a bubble.
The clicked feature's `feature.properties` (the KML's `<name>` and `<ExtendedData>`) go into a `var`, and the bubble reads them as `{{ place.name_en }}` and so on.
There is no need to write a separate bubble for each feature.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "./higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
