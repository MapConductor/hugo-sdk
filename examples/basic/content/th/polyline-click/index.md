---
title: กดที่เส้น
description: เส้นจีโอเดสิก (สีแดง) และเส้นตรง (สีน้ำเงิน) กดที่เส้นแล้วจะวางหมุดสีเดียวกับเส้นไว้ที่ตำแหน่งที่กด
category: shape
order: 1
---

เชื่อมฮาเนดะ → ซานฟรานซิสโก → โฮโนลูลู ด้วยเส้นจีโอเดสิก (`geodesic = true`, สีแดง) และเส้นตรง (สีน้ำเงิน)
`onClick` ของเส้นจะได้รับข้อมูลตอนที่กด (`event`) โดย `event.clicked` คือตำแหน่งที่กด และ `event.state` คือเส้นที่ถูกกด (รู้ `id` ของเส้นนั้นได้จาก `event.state.id`)

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.5489, 139.7841), zoom = 4)

    var clickedAt = null
    var clickedLine = null

    Polyline {
        id = "geodesic"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        geodesic = true
        strokeColor = Color.Red
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    Polyline {
        id = "straight"
        points = [(35.5494, 139.7798), (37.6213, -122.3790), (21.3187, -157.9225)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedLine = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedLine == "geodesic") {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Red) }
        } else {
            Marker { id = "clicked"; position = clickedAt; icon = DefaultMarkerIcon(fillColor = Color.Blue) }
        }
    }
}
```

เส้นจีโอเดสิกคือเส้นทางที่สั้นที่สุดบนผิวโลก บนแผนที่จะดูเป็นเส้นโค้งที่โป่งไปทางละติจูดสูง
