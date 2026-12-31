---
title: Markdown in Infoblasen
description: Eine Infoblase mit Überschrift, Beschreibung, Bewertung (★), Link und Bild, geschrieben in Markdown.
category: bubble
order: 2
---

Der Inhalt von `content { … }` einer Infoblase ist Markdown. Überschriften, Hervorhebungen, Listen, Links und Bilder sind möglich.
Relative Pfade von Bildern werden vom Ort dieses Dokuments aus aufgelöst, und die Bilder werden wie die übrigen Bilder der Seite optimiert.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="./golden-gate-park.png" height="88" alt="Golden Gate Park">

                Ein Stadtpark, 5 km von Ost nach West, mit Museen und einem Botanischen Garten.

                **Bewertung** ★★★★☆ (4,6)

                - Eröffnet: 1870
                - [Offizielle Website](https://goldengatepark.com/)
            }
        }
    }
}
```

## Erlaubtes HTML

Sie können auch HTML in den Text schreiben, aber nur die Tags kommen durch, die ein README auf GitHub anzeigt (`<br>`, `<kbd>`, `<details>` usw.).
Attribute wie `style` oder `onclick` und `<script>` werden entfernt. Die Größe des Bildes oben legt `<img height="88">` fest. Auch ein `<img>` mit relativem Pfad wird wie ein Markdown-Bild optimiert.
