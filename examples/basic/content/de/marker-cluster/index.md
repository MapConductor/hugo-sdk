---
title: Marker-Clustering
description: Lädt 24.526 Postämter in ganz Japan aus einer CSV-Datei. Nahe Marker werden zusammengefasst und als Anzahl gezeigt; beim Zoomen teilen sie sich wieder auf.
category: extension
order: 6
---

Mit `hugo-marker-clustering` steht `MarkerClusterGroup` zur Verfügung.
Die Marker darin werden zusammengefasst, wenn sie auf dem Bildschirm nahe beieinander liegen. Ein Klick auf eine Gruppe zoomt hinein.

Hier werden 24.526 Postämter in ganz Japan aus einer CSV-Datei geladen, die daneben liegt (`post-offices.csv`).
So viele Marker einzeln mit `Marker { … }` zu schreiben ist nicht praktikabel, daher nennt `Markers { source = … }` die Datei.
Ein Klick auf ein Postamt zeigt Name und Adresse aus seiner Zeile in einer Infoblase.

Das Symbol einer Gruppe legen Sie mit `clusterIcons` fest. Listen Sie `ClusterIcon(minCount, icon)` auf, wird das `icon`
mit dem größten `minCount` verwendet, das die Anzahl der Marker noch erreicht, und die Anzahl liegt als Beschriftung darüber.
Hier wechselt das Bild bei 3, 10 und 50 Markern.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-marker-clustering"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("./cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("./cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("./cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "./post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## Aus einer Datei laden

`Markers` entspricht `Markers(states)` unter Android. Für jeden Eintrag der bei `source` angegebenen Datei entsteht ein Marker.
Eigenschaften wie `icon` sowie `onClick` gelten für alle geladenen Marker.

| Datei | Position | Was in `extra` landet |
| --- | --- | --- |
| GeoJSON (`.geojson`) | Koordinaten von Punkten (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | Spalten `latitude` und `longitude` (auch `lat` und `lng` / `lon`) | die übrigen Spalten (die erste Zeile enthält die Spaltennamen) |
| JSON (`.json`) | ein Array von Objekten, mit Feldern gleichen Namens wie bei CSV | die übrigen Felder |

Gibt es ein Feld `id` (bei GeoJSON die `id` des Objekts), wird es zur id des Markers.
Zeilen ohne Position werden übersprungen.

Die geladenen Werte landen in `extra` des Markers. Speichern Sie den angeklickten Marker in einem `var`, kann die Infoblase sie etwa mit `{{ selected.extra.name }}` lesen.
Auch einem von Hand geschriebenen `Marker` können Sie mit `extra { … }` auf dieselbe Weise Werte mitgeben.

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

Daten: Standorte der Postämter von Japan Post.
