---
title: Ein Bild auf den Boden legen
description: Legt zwei Ecken (Südwest und Nordost) fest und legt ein Luftbild auf den Boden.
category: layer
order: 2
---

`GroundImage` legt ein Bild auf ein Rechteck der Karte (`bounds`). Ein relativer Pfad in `imageUrl` wird vom Ort dieses Dokuments aus aufgelöst.
Hier liegt ein Luftbild der University of Eswatini auf der Karte, und eine Linie umrandet es.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "./university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
