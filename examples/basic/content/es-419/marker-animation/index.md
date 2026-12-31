---
title: Animación de marcadores
description: Caer (Drop) y rebotar (Bounce). Al hacer clic en un marcador, se reproduce su animación.
category: marker
order: 1
---

Si en `animation` escribes `MarkerAnimation.Drop` o `MarkerAnimation.Bounce`, el marcador se anima al aparecer en el mapa.
Si vuelves a asignar `animation` al hacer clic en el marcador, se anima otra vez.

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
