---
title: 地図を元に戻す
description: ResetButton で、操作して変わった地図を、文書に書いたとおりの状態に戻すボタンを置きます。
category: start
weight: 12
---

文書の中の地図は、読む人が動かしたり押したりすると、書いたときの状態から変わっていきます。
`ResetButton` を置くと、地図の上に丸い矢印のボタンが出ます。押すと地図が文書に書いたとおりの状態に戻ります。

戻るものは次のとおりです。

- カメラ（`cameraPosition` に書いた位置・ズーム・向き・傾き）
- 地図のデザイン（`mapDesign`）
- すべての `var`（宣言した値に戻るので、`if` で出し入れしている吹き出しなども元どおりになります）
- 要素のプロパティ（ドラッグして動かしたマーカーも、書いた位置に戻ります）

下の地図で、マーカーをドラッグしたり、押して吹き出しを開いたり、地図を動かしたりしてから、右上のボタンを押してみてください。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "地図を元に戻す" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "駅")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **東京駅** — ドラッグしても、ボタンで元の場所に戻ります。 }
        }
    }
}
```

## ボタンの場所

`position` は `"横 縦"` の 2 語で書きます。横は `left` / `center` / `right`、縦は `top` / `center` / `bottom` です（既定は `"right top"`）。
地図のプロバイダによっては、ズームなどのボタンが隅に最初から出ています（ArcGIS は左上）。それと重ならない場所を選んでください。
下の段（`bottom`）は、帰属表示の行の上に置かれます。

`label` は、ボタンにマウスを載せたときの説明と、読み上げソフトが読む名前です（既定は英語の `"Reset the map"`）。

## ページのスクリプトから

ボタンは地図ビューの `reset()` を呼び、そのあと地図ビューに `mc-reset` イベントを送ります。
`<script>` で地図に足したものは、このイベントを受けて自分で元に戻せます。

```js
document.getElementById('my-map').addEventListener('mc-reset', () => {
  // スクリプトが変えたものを元に戻す
});
```
