---
title: "MapKit JS の地図"
description: "地図のプロバイダを MapKit JS に替えます。地図ビューの名前とデザインを替えるだけで、中身の書き方は同じです。"
category: provider
order: 9
---

モジュール `hugo-for-mapkit` を入れると、`MapKitMapView` が使えます。マーカーや吹き出しなど、地図の中の書き方は MapLibre と同じです。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-mapkit"
```

MapKit JS の地図には API キーが要ります。キーは Markdown に書かず、ビルドするときの環境変数 `HUGO_PUBLIC_MAPKIT_TOKEN` で渡します（`hugo.toml` の `params.mapconductor.env` にも書けます）。
キーはページに書き込まれてブラウザに届くので、使えるサイトを自分のドメインに絞っておきます。

```sh
# キーはリポジトリに入れない
HUGO_PUBLIC_MAPKIT_TOKEN=… hugo
```

```mapconductor {show-code=true}
MapKitMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapKitMapDesign.Standard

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

MapKit JS のトークンは、サイトのドメインに結び付けて発行します。
