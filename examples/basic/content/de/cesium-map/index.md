---
title: "Karten mit Cesium"
description: "Den Kartenanbieter auf Cesium umstellen. Nur der Name der Kartenansicht und das Design ändern sich; der Inhalt wird gleich geschrieben."
category: provider
order: 13
---

Mit dem Modul `hugo-for-cesium` steht `CesiumMapView` zur Verfügung. Marker, Infoblasen und alles andere in der Karte werden wie bei MapLibre geschrieben.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-cesium"
```

```mapconductor {show-code=true}
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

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
            content { **Bahnhof Tokio** }
        }
    }
}
```

Die Worker und weiteren Dateien von Cesium werden vom CDN von Cesium geladen, in derselben Version wie das Cesium im Modul.
