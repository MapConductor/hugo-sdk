---
title: 測地線の多角形
description: 同じ三角形を、直線の辺（青）と測地線の辺（橙）で描きます。押すとその名前を出します。
category: shape
weight: 9
---

同じ 3 点を結ぶ三角形を、辺が直線のもの（青）と測地線のもの（橙、`geodesic = true`）の 2 つ重ねます。
押すと、押した場所に吹き出しを出します。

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
                content { **測地線の多角形**（橙） }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **直線の多角形**（青） }
            }
        }
    }
}
```

2 つが重なる所を押すと、上に描かれている方が選ばれます。
