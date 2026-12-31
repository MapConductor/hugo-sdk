---
title: Clic en una línea
description: Una geodésica (roja) y una recta (azul). Al hacer clic en una línea, se pone un marcador de su color en el lugar del clic.
category: shape
order: 1
---

Se unen Haneda → San Francisco → Honolulu con una geodésica (`geodesic = true`, roja) y con una recta (azul).
Al `onClick` de la línea llega la información del clic (`event`). `event.clicked` es el lugar del clic y `event.state` es la línea en la que hiciste clic (con `event.state.id` sabes el `id` de esa línea).

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.5489, 139.7841), zoom = 4)

    var clickedAt = null
    var clickedLine = null

    Polyline {
        id = "geodesic"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        geodesic = true
        strokeColor = Color.Red
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    Polyline {
        id = "straight"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedLine == "geodesic") {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Red) }
        } else {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Blue) }
        }
    }
}
```

La geodésica es el camino más corto sobre la Tierra. En el mapa se ve como una curva que se abomba hacia las latitudes altas.
