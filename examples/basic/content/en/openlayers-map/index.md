---
title: "OpenLayers maps"
description: "Switch the map provider to OpenLayers. Only the map view's name and design change; everything inside is written the same."
category: provider
order: 11
---

Add the `hugo-for-openlayers` module and you can use `OpenLayersMapView`. Markers, bubbles and everything else inside the map are written the same as with MapLibre.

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
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Tokyo Station** }
        }
    }
}
```
