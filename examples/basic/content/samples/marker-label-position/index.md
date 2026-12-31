---
title: マーカーのラベル位置
description: DefaultMarkerIcon の labelPosition で、ラベルをピンの上下左右に置きます。
category: marker
weight: 6
---

`DefaultMarkerIcon` の `labelPosition` は、ラベルを置く位置を `"横 縦"` の 2 語で指定します。
横は `left` / `center` / `right`、縦は `top` / `center` / `bottom` です。
信州大学（松本）の周りに 9 通りを並べました。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.2526, 137.9828), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker { position = (36.2566, 137.9758); icon = DefaultMarkerIcon(label = "left top", labelPosition = "left top") }
    Marker { position = (36.2566, 137.9828); icon = DefaultMarkerIcon(label = "center top", labelPosition = "center top") }
    Marker { position = (36.2566, 137.9898); icon = DefaultMarkerIcon(label = "right top", labelPosition = "right top") }
    Marker { position = (36.2526, 137.9758); icon = DefaultMarkerIcon(label = "left center", labelPosition = "left center") }
    Marker { position = (36.2526, 137.9828); icon = DefaultMarkerIcon(label = "信", labelPosition = "center center") }
    Marker { position = (36.2526, 137.9898); icon = DefaultMarkerIcon(label = "right center", labelPosition = "right center") }
    Marker { position = (36.2486, 137.9758); icon = DefaultMarkerIcon(label = "left bottom", labelPosition = "left bottom") }
    Marker { position = (36.2486, 137.9828); icon = DefaultMarkerIcon(label = "center bottom", labelPosition = "center bottom") }
    Marker { position = (36.2486, 137.9898); icon = DefaultMarkerIcon(label = "right bottom", labelPosition = "right bottom") }
}
```

`"center center"`（既定）だけはラベルがピンの中に入ります。中に入る文字は 1〜2 文字が目安です。
