---
title: 吹き出しに Markdown を書く
description: 見出し・説明・評価（★）・リンク・画像を Markdown で書いた吹き出しです。
category: bubble
weight: 3
---

吹き出しの `content { … }` の中は Markdown です。見出し、強調、リスト、リンク、画像が使えます。
画像の相対パスは、このドキュメントのある場所から解決され、ページの他の画像と同じように最適化されます。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="./golden-gate-park.png" height="88" alt="Golden Gate Park">

                東西 5 km の都市公園。美術館や植物園があります。

                **評価** ★★★★☆ （4.6）

                - 開園: 1870 年
                - [公式サイト](https://goldengatepark.com/)
            }
        }
    }
}
```

## 書ける HTML

本文に HTML を書くこともできますが、GitHub の README で表示されるタグだけが通ります（`<br>`、`<kbd>`、`<details>` など）。
`style` や `onclick` などの属性、`<script>` は消えます。上の画像は `<img height="88">` で大きさを決めています。相対パスの `<img>` も、Markdown の画像と同じく最適化されます。
