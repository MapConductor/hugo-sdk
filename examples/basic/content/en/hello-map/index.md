---
title: Your first map
description: "Write a map in a Markdown code block. Build it in four steps: the map, a marker, then a bubble."
category: start
order: 1
---

In MapConductor for Hugo, a ```` ```mapconductor ```` code block in your Markdown becomes a map.
Under each step's map is the code block that wrote it.
You don't need to write any JavaScript. Element and property names are the same as in MapConductor's other versions (Android, iOS, React), so what you learn carries over as is.

## 0. Setup

Add MapConductor itself (`hugo-sdk`) and a map provider (for MapLibre, `hugo-for-maplibre`) to your Hugo site
as modules. You don't need npm. The map library (`maplibre-gl`) is included in the provider.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

Add one line to your layout's `<head>`. With that, ```` ```mapconductor ```` code blocks become maps.
The providers and extensions you add are loaded automatically, so there is nothing else to add.

```go-html-template
{{ partial "mapconductor.html" . }}
```

Extensions such as GeoJSON and clustering are added when you use them, like `hugo-geojson` (each sample page says which).

## 1. Place a map

Write the map view's name (`MapLibreMapView`) and set the first camera position and the design. Coordinates are `(latitude, longitude)`.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Place a marker

Write a `Marker` inside the map's block. `icon` changes the pin's color and text.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

## 3. Open a bubble on click

A `var` is a value the map remembers (here, which marker is selected).
When the marker's `onClick` changes the `var`, the map is redrawn and the bubble opens. Clicking anywhere else on the map closes it.
The bubble's content is written in Markdown.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **Tokyo Station**

                A red-brick station building that opened in 1914.
            }
        }
    }
}
```

## 4. Add shapes

Circles (`Circle`) and lines (`Polyline`) are written the same way. Lengths take a unit, as in `2.dp`.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
    }
}
```

The full syntax is in the samples on the left and in [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md).
