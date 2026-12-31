---
title: 地面に画像を貼る
description: 2 つの角（南西・北東）を決めて、空中写真を地面に貼ります。
category: layer
weight: 10
---

`GroundImage` は、画像を地図の上の長方形（`bounds`）に貼ります。`imageUrl` の相対パスは、このドキュメントのある場所から解決されます。
エスワティニ大学の空中写真を貼り、その枠を線で囲みました。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "./university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
