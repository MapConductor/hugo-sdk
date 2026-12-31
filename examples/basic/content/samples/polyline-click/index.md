---
title: 線を押す
description: 測地線（赤）と直線（青）。線を押すと、押した場所にその色のマーカーを置きます。
category: shape
weight: 8
---

羽田 → サンフランシスコ → ホノルルを、測地線（`geodesic = true`、赤）と直線（青）で結びます。
線の `onClick` には、押したときの情報（`event`）が届きます。`event.clicked` が押した場所、`event.state` が押された線です（`event.state.id` でその線の `id` が分かります）。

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

測地線は地球の上での最短経路です。地図の上では、高緯度へ膨らんだ曲線に見えます。
