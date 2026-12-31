---
title: 画像のマーカー
description: ImageIcon で、画像ファイルをマーカーのアイコンにします。
category: marker
weight: 5
---

`ImageIcon` には、マーカーに使う画像を渡します。

- Markdown と同じフォルダーに置いた画像は `"./pin-red.png"` のように相対パスで書きます。ビルドがサイトのファイルとして配信します。
- `https://` の URL も書けます。その場合は、画像のサーバーが CORS で読み込みを許可している必要があります。
- 画像は `iconSize` の大きさの正方形に描かれます。縦横比が違う画像は、余白を透明にして正方形にしておきます。
- `anchor` は、画像のどの点を地図上の位置に合わせるかの指定です。画像の幅と高さに対する割合で、`Offset(0.5, 1.0)` は下端の中央（ピンの先）です。
- `label` を付けると、文字を画像に重ねます。

赤いピンをクリックすると、色が順に変わります。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("./pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("./pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("./pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "皇居", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("./pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "銀座", labelPosition = "center bottom")
    }
}
```
