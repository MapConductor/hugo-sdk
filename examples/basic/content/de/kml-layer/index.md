---
title: KML
description: Eine Spaziergangskarte von Higashiyama in Kyoto. Ordner, Stile und Attributdaten der KML-Datei werden direkt zum Zeichnen verwendet.
category: extension
order: 3
---

Mit `hugo-kml` steht `KMLLayer` zur Verfügung. Sie schreiben es wie `GeoJSONLayer`.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-kml"
```

Das KML dieser Karte (`higashiyama.kml`) enthält Tempel und Schreine, Spazierwege, einen Park und Sehenswürdigkeiten in Higashiyama, Kyoto (Lage und Formen sind ungefähr).
Farben und Linienbreiten kommen direkt aus den Stilen im KML.

- Mit `<Folder>` ist alles in „Tempel und Schreine“, „Spazierwege“, „Park“ und „Sehenswürdigkeiten“ aufgeteilt.
- Mit `<Style>` und `<StyleMap>` sind Tempelgelände, Spazierwege und Sehenswürdigkeiten je nach Art verschieden gefärbt.
- Das Gelände des Kiyomizu-dera besteht aus zwei getrennten Flächen, die ein einziges Objekt (`<MultiGeometry>`) bilden. Ein Klick auf eine der beiden ergibt Kiyomizu-dera.
- Im Maruyama-Park ist der Teich ein Loch (`<innerBoundaryIs>`). Ein Klick auf den Teich trifft nicht den Park.
- Jedes Objekt hat über `<ExtendedData>` eine Art (`kind`) und eine Beschreibung (`note`).
- KML hat keinen Mechanismus, Namen und Beschreibungen pro Sprache zu führen. Das KML enthält nur Japanisch und Englisch; das Englische steht in eigenen Feldern von `<ExtendedData>` (`name_en` / `kind_en` / `note_en`).
  Die Formen bleiben in einer einzigen Datei, und diese Seite liest die englischen Felder, etwa `{{ place.name_en }}`.

Ein Klick auf ein Objekt zeigt seinen Namen und seine Attribute in einer Infoblase.
Die `feature.properties` des angeklickten Objekts (`<name>` und `<ExtendedData>` im KML) kommen in ein `var`, und die Infoblase liest sie etwa mit `{{ place.name_en }}`.
Sie müssen nicht für jedes Objekt eine eigene Infoblase schreiben.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "./higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
