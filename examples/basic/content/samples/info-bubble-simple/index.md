---
title: 吹き出しの基本
description: マーカーに文字だけの吹き出しを付けます。最初から開いていて、マーカーで開き、地図で閉じます。
category: bubble
weight: 2
---

サンフランシスコにマーカーを 1 つ置き、文字だけの吹き出しを付けます。吹き出しは最初から開いています。
`var selected` の初期値をマーカーの `id`（文字列）にしておくと、最初から開いた状態になります。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { San Francisco - The Golden Gate City }
        }
    }
}
```

- マーカーを押すと吹き出しが開きます。
- 地図の他の所を押すと閉じます。

## コードの読み方

地図の下のコードが、この地図を書いた Markdown のコードブロックです。

- `var selected` は、どのマーカーの吹き出しを開いているかを覚えておく値です。値が変わると、地図が書き直されます。
- `onClick { marker -> selected = marker }` で押されたマーカーを入れ、`onMapClick { selected = null }` で空にします。
- `if (selected != null)` の中の `InfoBubble` は、`selected` が空でない間だけ地図に出ます。
