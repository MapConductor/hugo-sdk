---
title: मार्कर एनिमेशन
description: ऊपर से गिरना (Drop) और उछलना (Bounce)। मार्कर पर क्लिक करने पर उसका एनिमेशन चलता है।
category: marker
order: 1
---

`animation` में `MarkerAnimation.Drop` या `MarkerAnimation.Bounce` लिखने पर, मार्कर मैप पर आते समय हिलता है।
मार्कर पर क्लिक करने पर `animation` फिर से असाइन करने से एनिमेशन एक बार और चलता है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)

    Marker {
        id = "drop"
        position = (35.6830, 139.7650)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "Drop")
        animation = MarkerAnimation.Drop
        onClick { marker -> marker.animation = MarkerAnimation.Drop }
    }

    Marker {
        id = "bounce"
        position = (35.6795, 139.7692)
        icon = DefaultMarkerIcon(fillColor = "#dc2626", label = "Bounce")
        animation = MarkerAnimation.Bounce
        onClick { marker -> marker.animation = MarkerAnimation.Bounce }
    }
}
```
