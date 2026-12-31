---
title: Polígono geodésico
description: Dibuja el mismo triángulo con lados rectos (azul) y con lados geodésicos (naranja). Al hacer clic, muestra su nombre.
category: shape
order: 2
---

Se superponen 2 triángulos que unen los mismos 3 puntos: uno con lados rectos (azul) y otro con lados geodésicos (naranja, `geodesic = true`).
Al hacer clic, aparece una burbuja en el lugar del clic.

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
                content { **Polígono geodésico** (naranja) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **Polígono recto** (azul) }
            }
        }
    }
}
```

Si haces clic donde los 2 se superponen, se elige el que está dibujado encima.
