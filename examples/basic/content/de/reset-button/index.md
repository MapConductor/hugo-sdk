---
title: Die Karte zurücksetzen
description: Setzt mit ResetButton eine Schaltfläche, die eine durch Bedienung veränderte Karte in den Zustand zurückversetzt, wie er im Dokument steht.
category: start
order: 3
---

Eine Karte in einem Dokument verändert sich gegenüber dem geschriebenen Zustand, wenn Lesende sie verschieben oder anklicken.
Setzen Sie `ResetButton`, erscheint auf der Karte eine Schaltfläche mit einem kreisförmigen Pfeil. Ein Klick darauf versetzt die Karte zurück in den Zustand, wie er im Dokument steht.

Zurückgesetzt wird Folgendes:

- die Kamera (Position, Zoom, Ausrichtung und Neigung aus `cameraPosition`)
- das Design der Karte (`mapDesign`)
- alle `var` (sie erhalten wieder ihren deklarierten Wert, daher sind auch Infoblasen usw., die per `if` ein- und ausgeblendet werden, wieder wie zuvor)
- die Eigenschaften der Elemente (auch ein verschobener Marker kehrt an die geschriebene Position zurück)

Ziehen Sie in der Karte unten den Marker, öffnen Sie per Klick die Infoblase oder verschieben Sie die Karte, und klicken Sie dann auf die Schaltfläche oben rechts.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "Karte zurücksetzen" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "B")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Bahnhof Tokio** — auch nach dem Ziehen bringt ihn die Schaltfläche an seinen Platz zurück. }
        }
    }
}
```

## Die Position der Schaltfläche

`position` schreiben Sie mit zwei Wörtern: `"horizontal vertikal"`. Horizontal ist `left` / `center` / `right`, vertikal `top` / `center` / `bottom` (Standard ist `"right top"`).
Je nach Kartenanbieter stehen in einer Ecke schon Schaltflächen etwa für den Zoom (bei ArcGIS oben links). Wählen Sie eine Stelle, die sich damit nicht überschneidet.
Die untere Reihe (`bottom`) liegt über der Zeile mit der Quellenangabe.

`label` ist die Beschreibung, die beim Darüberfahren mit der Maus erscheint, und der Name, den Screenreader vorlesen (Standard ist das englische `"Reset the map"`).

## Aus dem Skript der Seite

Die Schaltfläche ruft `reset()` der Kartenansicht auf und sendet danach das Ereignis `mc-reset` an die Kartenansicht.
Was ein `<script>` der Karte hinzugefügt hat, kann auf dieses Ereignis hin selbst zurückgesetzt werden.

```js
document.getElementById('my-map').addEventListener('mc-reset', () => {
  // Zurücksetzen, was das Skript verändert hat
});
```
