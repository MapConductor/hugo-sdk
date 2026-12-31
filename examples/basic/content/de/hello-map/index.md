---
title: Ihre erste Karte
description: Eine Karte in einen Markdown-Codeblock schreiben. In vier Schritten entstehen Karte, Marker und Infoblase.
category: start
order: 1
---

In MapConductor for Hugo wird ein ```` ```mapconductor ````-Codeblock im Markdown zu einer Karte.
Unter jeder Karte steht der Codeblock, der sie geschrieben hat.
JavaScript müssen Sie nicht schreiben. Die Namen der Elemente und Eigenschaften sind dieselben wie in den anderen Ausgaben von MapConductor (Android, iOS, React), Sie können also alles Gelernte direkt weiterverwenden.

## 0. Vorbereitung

Binden Sie in Ihre Hugo-Website den Kern von MapConductor (`hugo-sdk`) und einen Kartenanbieter (für MapLibre `hugo-for-maplibre`)
als Module ein. npm ist nicht nötig. Die Kartenbibliothek (`maplibre-gl`) ist im Anbieter enthalten.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

Fügen Sie im `<head>` des Layouts eine Zeile hinzu. Damit werden ```` ```mapconductor ````-Codeblöcke zu Karten.
Installierte Anbieter und Erweiterungen werden automatisch geladen, sonst müssen Sie nichts ergänzen.

```go-html-template
{{ partial "mapconductor.html" . }}
```

Erweiterungen wie GeoJSON oder Clustering fügen Sie bei Bedarf hinzu, etwa `hugo-geojson` (das steht auf der jeweiligen Beispielseite).

## 1. Eine Karte setzen

Schreiben Sie den Namen der Kartenansicht (`MapLibreMapView`) und legen Sie die anfängliche Kameraposition und das Design fest. Koordinaten schreiben Sie als `(Breite, Länge)`.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Einen Marker setzen

Schreiben Sie `Marker` in den Block der Karte. Mit `icon` ändern Sie Farbe und Beschriftung der Nadel.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "B")
    }
}
```

## 3. Beim Klick eine Infoblase zeigen

Ein `var` ist ein Wert, den sich die Karte merkt (hier: welcher Marker ausgewählt ist).
Ändert das `onClick` des Markers ein `var`, wird die Karte neu geschrieben und die Infoblase erscheint. Ein Klick auf eine andere Stelle der Karte schließt sie.
Den Inhalt der Infoblase schreiben Sie in Markdown.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "B")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **Bahnhof Tokio**

                Das Empfangsgebäude aus rotem Backstein wurde 1914 eröffnet.
            }
        }
    }
}
```

## 4. Formen darüberlegen

Kreise (`Circle`) und Linien (`Polyline`) schreiben Sie genauso. Längen bekommen eine Einheit, etwa `2.dp`.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "B")
    }
}
```

Die vollständige Schreibweise finden Sie in den Beispielen links und in [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md).
