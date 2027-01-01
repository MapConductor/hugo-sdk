---
title: "Mapbox の地図"
description: "地図のプロバイダを Mapbox に替えます。地図ビューの名前とデザインを替えるだけで、中身の書き方は同じです。"
category: provider
order: 3
---

モジュール `hugo-for-mapbox` を入れると、`MapboxMapView` が使えます。マーカーや吹き出しなど、地図の中の書き方は MapLibre と同じです。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-mapbox"
```

Mapbox の地図には API キーが要ります。キーは Markdown に書かず、ビルドするときの環境変数 `HUGO_PUBLIC_MAPBOX_ACCESS_TOKEN` で渡します（`hugo.toml` の `params.mapconductor.env` にも書けます）。
キーはページに書き込まれてブラウザに届くので、使えるサイトを自分のドメインに絞っておきます。

```sh
# キーはリポジトリに入れない
HUGO_PUBLIC_MAPBOX_ACCESS_TOKEN=… hugo
```

```mapconductor {show-code=true}
MapboxMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapboxMapDesign.Streets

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

`MapboxMapView2D` も使えます。
