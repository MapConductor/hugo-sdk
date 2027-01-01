---
title: "Karten mit OpenLayers"
description: "Den Kartenanbieter auf OpenLayers umstellen. Nur der Name der Kartenansicht und das Design ändern sich; der Inhalt wird gleich geschrieben."
category: provider
order: 11
---

Mit dem Modul `hugo-for-openlayers` steht `OpenLayersMapView` zur Verfügung. Marker, Infoblasen und alles andere in der Karte werden wie bei MapLibre geschrieben.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-openlayers"
```

```mapconductor {show-code=true}
OpenLayersMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = OpenLayersDesign.OpenStreetMap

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
