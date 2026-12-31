---
title: GeoPackage
description: Legt aus einer einzigen .gpkg-Datei Kacheln mit Luftbildern und Objekte wie Gebäude, Straßen und Gleise übereinander. Ein Klick auf ein Objekt zeigt seine Attribute.
category: extension
order: 7
---

GeoPackage (`.gpkg`) ist ein Format, das Kartenkacheln und Objekte (Gebäude, Straßen usw.) in einer einzigen Datei bündelt.
Sie brauchen keinen Server: Es genügt, die Datei abzulegen, um sie auf der Karte zu zeigen. Der Browser liest nicht die ganze Datei, sondern nur die Teile, die für den sichtbaren Bereich nötig sind.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geopackage"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

Die Datei `tokyo-station.gpkg` dieser Seite (etwa 4 MB) enthält zwei Arten von Daten aus der Umgebung des Bahnhofs Tokio.

- `tokyo_station`: Kacheln mit Luftbildern. Sie werden mit `GeoPackageRasterLayer` angezeigt.
- `building` `road` `railway` `waterarea` `label`: Objekte. Sie werden mit `VectorTileLayer` angezeigt, zusammen mit einem Stil (`features.style.json`), der Farben und Linienbreiten festlegt.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "./tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "Quelle: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "./features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                Artcode {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

Ein Klick auf ein Gebäude, eine Straße oder ein Gleis zeigt in der Infoblase den Namen der Tabelle des Objekts (`feature.sourceLayer`) und seine Attribute (`feature.properties`).
Bei Ortsnamen (`label`) steht der Name in `knj`. Ein Klick auf eine leere Stelle schließt sie.

Das angeklickte Objekt wird mit dem Index (R-tree) im GeoPackage gesucht, wobei nur die Umgebung der angeklickten Stelle gelesen wird.
Die ganze Datei wird nicht neu gelesen. Anklicken lassen sich Objekte aus den GeoPackage-Tabellen, die der Stil zeichnet; ausgewählt wird das, was oben gezeichnet ist.

## Der Stil der Objekte

`features.style.json` ist ein MapLibre-Stil. Den Ort der Daten schreiben Sie nach `geopackage://`. Eine Datei neben diesem Dokument können Sie mit `./` beginnen.

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

Bei `source-layer` tragen Sie den Namen der GeoPackage-Tabelle ein (etwa `building`).

Auch für große Datenmengen eignet sich GeoPackage. Selbst bei einer Datei von mehreren hundert MB wird nur gelesen, was für den sichtbaren Bereich nötig ist, sodass die Karte gleich nach dem Öffnen der Seite erscheint (schneller geht es, wenn die Objekte in der Datei nach räumlicher Nähe sortiert sind).

Daten: erstellt durch Bearbeitung von Daten des Geospatial Information Authority of Japan (GSI) (nahtlose Luftbilder, Experiment zur Bereitstellung von Vektorkacheln).
