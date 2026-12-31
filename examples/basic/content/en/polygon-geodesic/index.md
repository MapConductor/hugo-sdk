---
title: Geodesic polygons
description: Draws the same triangle with straight edges (blue) and geodesic edges (orange). Click one to show its name.
category: shape
order: 2
---

Two triangles joining the same three points are laid over each other: one with straight edges (blue) and one with geodesic edges (orange, `geodesic = true`).
Click one to open a bubble where you clicked.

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
                content { **Geodesic polygon** (orange) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **Straight polygon** (blue) }
            }
        }
    }
}
```

Click where the two overlap and the one drawn on top is picked.
