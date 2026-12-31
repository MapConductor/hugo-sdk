---
title: Linien anklicken
description: Eine geodätische Linie (rot) und eine gerade Linie (blau). Ein Klick auf eine Linie setzt an der angeklickten Stelle einen Marker in ihrer Farbe.
category: shape
order: 1
---

Haneda → San Francisco → Honolulu werden mit einer geodätischen Linie (`geodesic = true`, rot) und einer geraden Linie (blau) verbunden.
Das `onClick` einer Linie erhält Informationen über den Klick (`event`). `event.clicked` ist die angeklickte Stelle, `event.state` die angeklickte Linie (`event.state.id` liefert die `id` dieser Linie).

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

Eine geodätische Linie ist der kürzeste Weg auf der Erdoberfläche. Auf der Karte erscheint sie als Kurve, die sich zu höheren Breiten hin wölbt.
