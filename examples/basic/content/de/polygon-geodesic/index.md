---
title: Geodätische Polygone
description: Zeichnet dasselbe Dreieck mit geraden Kanten (blau) und mit geodätischen Kanten (orange). Ein Klick zeigt seinen Namen.
category: shape
order: 2
---

Zwei Dreiecke über dieselben drei Punkte liegen übereinander: eines mit geraden Kanten (blau) und eines mit geodätischen Kanten (orange, `geodesic = true`).
Ein Klick öffnet an der angeklickten Stelle eine Infoblase.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (50.0, -20.0), zoom = 2)

    var clickedAt = null
    var clickedPolygon = null

    Polygon {
        id = "straight"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        fillColor = "#2563eb33"
        strokeColor = "#2563eb"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    Polygon {
        id = "geodesic"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        geodesic = true
        fillColor = "#ea580c33"
        strokeColor = "#ea580c"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedPolygon == "geodesic") {
            InfoBubble {
                position = clickedAt
                content { **Geodätisches Polygon** (orange) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **Polygon mit geraden Kanten** (blau) }
            }
        }
    }
}
```

Klicken Sie dort, wo sich beide überlappen, wird das oben gezeichnete ausgewählt.
