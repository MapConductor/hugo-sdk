---
title: รูปหลายเหลี่ยมแบบเส้นจีโอเดสิก
description: วาดสามเหลี่ยมเดียวกันด้วยด้านที่เป็นเส้นตรง (สีน้ำเงิน) และด้านที่เป็นเส้นจีโอเดสิก (สีส้ม) กดแล้วจะแสดงชื่อของรูปนั้น
category: shape
order: 2
---

ซ้อนสามเหลี่ยมที่เชื่อม 3 จุดเดียวกันไว้ 2 รูป คือรูปที่ด้านเป็นเส้นตรง (สีน้ำเงิน) และรูปที่ด้านเป็นเส้นจีโอเดสิก (สีส้ม, `geodesic = true`)
กดแล้วบับเบิลจะขึ้นที่ตำแหน่งที่กด

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (50.0, -20.0), zoom = 2)

    var clickedAt = null
    var clickedPolygon = null

    Polygon {
        id = "straight"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        fillColor = "#2563eb33"
        strokeColor = "#2563eb"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    Polygon {
        id = "geodesic"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        geodesic = true
        fillColor = "#ea580c33"
        strokeColor = "#ea580c"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedPolygon == "geodesic") {
            InfoBubble {
                position = clickedAt
                content { **รูปหลายเหลี่ยมแบบเส้นจีโอเดสิก** (สีส้ม) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **รูปหลายเหลี่ยมแบบเส้นตรง** (สีน้ำเงิน) }
            }
        }
    }
}
```

กดตรงที่ 2 รูปซ้อนกัน จะเลือกรูปที่วาดอยู่ด้านบน
