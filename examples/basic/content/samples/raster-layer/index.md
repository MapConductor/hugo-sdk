---
title: ラスターレイヤー
description: 国土地理院の地図タイルを地図に重ね、帰属表示を付けます。
category: layer
weight: 11
---

`RasterLayer` の `source` に、タイルの URL のひな形（`{z}/{x}/{y}`）を書きます。
`attributionRules` に書いた出典は、地図の右下の帰属表示に並びます。文字は 1 行の Markdown で、リンクが使えます。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "出典：[国土地理院](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

`opacity` で下の地図を透かせます。ここでは 0.8 にしています。
