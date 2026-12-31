---
title: แอนิเมชันของหมุด
description: ตกลงมา (Drop) และเด้ง (Bounce) กดที่หมุดแล้วแอนิเมชันนั้นจะเล่น
category: marker
order: 1
---

ถ้าเขียน `MarkerAnimation.Drop` หรือ `MarkerAnimation.Bounce` ไว้ใน `animation` หมุดจะเคลื่อนไหวตอนปรากฏบนแผนที่
ถ้ากำหนดค่า `animation` ใหม่อีกครั้งตอนกดที่หมุด หมุดจะเคลื่อนไหวอีกครั้ง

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
