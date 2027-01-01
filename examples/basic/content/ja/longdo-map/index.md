---
title: "Longdo Map の地図"
description: "地図のプロバイダを Longdo Map に替えます。地図ビューの名前とデザインを替えるだけで、中身の書き方は同じです。"
category: provider
order: 7
---

モジュール `hugo-for-longdo` を入れると、`LongdoMapView` が使えます。マーカーや吹き出しなど、地図の中の書き方は MapLibre と同じです。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-longdo"
```

Longdo Map の地図には API キーが要ります。キーは Markdown に書かず、ビルドするときの環境変数 `HUGO_PUBLIC_LONGDO_API_KEY` で渡します（`hugo.toml` の `params.mapconductor.env` にも書けます）。
キーはページに書き込まれてブラウザに届くので、使えるサイトを自分のドメインに絞っておきます。

```sh
# キーはリポジトリに入れない
HUGO_PUBLIC_LONGDO_API_KEY=… hugo
```

```mapconductor {show-code=true}
LongdoMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = LongdoDesign.Normal

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "駅")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **東京駅** }
        }
    }
}
```

`LongdoMapView2D` も使えます。
