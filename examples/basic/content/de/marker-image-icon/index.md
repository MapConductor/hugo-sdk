---
title: Marker mit Bild
description: Macht mit ImageIcon eine Bilddatei zum Symbol eines Markers.
category: marker
order: 3
---

`ImageIcon` bekommt das Bild, das der Marker verwenden soll.

- Ein Bild im selben Ordner wie das Markdown schreiben Sie als relativen Pfad, etwa `"./pin-red.png"`. Der Build liefert es als Datei der Website aus.
- Auch eine `https://`-URL ist möglich. Dann muss der Server des Bildes das Laden per CORS erlauben.
- Das Bild wird als Quadrat in der Größe `iconSize` gezeichnet. Bilder mit anderem Seitenverhältnis machen Sie vorher mit transparentem Rand quadratisch.
- `anchor` gibt an, welcher Punkt des Bildes auf die Position in der Karte fällt. Es ist ein Anteil an Breite und Höhe des Bildes; `Offset(0.5, 1.0)` ist die Mitte der Unterkante (die Spitze der Nadel).
- Mit `label` liegt ein Text über dem Bild.

Ein Klick auf die rote Nadel wechselt der Reihe nach ihre Farbe.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("./pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("./pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("./pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Palast", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("./pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Ginza", labelPosition = "center bottom")
    }
}
```
