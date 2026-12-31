---
title: Infoblasen-Grundlagen
description: Gibt einem Marker eine Infoblase, die nur Text enthält. Sie ist von Anfang an geöffnet, der Marker öffnet sie, die Karte schließt sie.
category: bubble
order: 1
---

In San Francisco steht ein Marker mit einer Infoblase, die nur Text enthält. Die Infoblase ist von Anfang an geöffnet.
Setzen Sie den Anfangswert von `var selected` auf die `id` des Markers (eine Zeichenkette), dann ist sie von Beginn an geöffnet.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { San Francisco - The Golden Gate City }
        }
    }
}
```

- Ein Klick auf den Marker öffnet die Infoblase.
- Ein Klick auf eine andere Stelle der Karte schließt sie.

## So lesen Sie den Code

Der Code unter der Karte ist der Markdown-Codeblock, der diese Karte geschrieben hat.

- `var selected` merkt sich, die Infoblase welches Markers geöffnet ist. Ändert sich der Wert, wird die Karte neu geschrieben.
- `onClick { marker -> selected = marker }` speichert den angeklickten Marker, `onMapClick { selected = null }` leert den Wert.
- Das `InfoBubble` innerhalb von `if (selected != null)` erscheint nur so lange auf der Karte, wie `selected` nicht leer ist.
