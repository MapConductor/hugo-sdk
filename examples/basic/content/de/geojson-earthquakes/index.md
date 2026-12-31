---
title: Erdbeben weltweit (Objekte anklicken)
description: Erdbeben der Magnitude 4,5 und mehr aus den letzten 30 Tagen. Ein Klick auf einen Punkt zeigt Stärke, Ort und Zeit des Bebens in einer Infoblase.
category: extension
order: 2
---

Das GeoJSON mit Erdbeben, das der US Geological Survey (USGS) veröffentlicht, wird als rote Punkte auf die Karte gezeichnet.
Man sieht, dass viele Punkte entlang der Plattengrenzen rund um den Pazifik liegen.

Ein Klick auf einen Punkt liefert die Daten dieses Bebens an `onClick`. `feature` ist das angeklickte Beben (ein Eintrag des GeoJSON), `position` die angeklickte Stelle.
Hier wird das angeklickte Beben in `var quake` gespeichert, und der Text der Infoblase zeigt seinen Inhalt, etwa mit `{{ quake.properties.mag }}`.

```mapconductor {show-code=true}
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "./earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **Magnitude {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · Tiefe {{ quake.properties.depth }} km
            }
        }
    }
}
```

## Werte in der Infoblase anzeigen

Schreiben Sie `{{ Variable }}` in den Text der Infoblase, erscheint dort der Wert dieser Variable. Mit `.` gelangen Sie weiter hinein und können auch die Attribute (`properties`) des GeoJSON lesen.
Ändert sich der Wert, ändert sich auch der Text der Infoblase. Berechnungen und Funktionen sind nicht möglich; der Wert wird nur so angezeigt, wie er ist.

- Ein Klick auf einen Punkt öffnet die Infoblase dieses Bebens.
- Ein Klick auf einen anderen Punkt verschiebt die Infoblase dorthin, und der Inhalt wechselt zu diesem Beben.
- Ein Klick auf eine Stelle ohne Punkt schließt sie (`onMapClick` wird nur aufgerufen, wenn kein Punkt getroffen wurde).

Daten: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (die letzten 30 Tage, Stand 2026-12-30, ab M4,5). Gemeinfrei.
