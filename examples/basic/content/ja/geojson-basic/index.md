---
title: GeoJSON の基本
description: ドキュメントの隣に置いた GeoJSON ファイルを読み込み、穴のあるポリゴンを描きます。
category: extension
order: 1
---

`hugo-geojson` を入れると、`GeoJSONLayer` が使えます。hugo.toml にモジュールを足すほかに、書き足すものはありません。
`source` に GeoJSON ファイルを書きます。相対パスは、このドキュメントのある場所から解決されます。
ここでは、ドバイの穴が 2 つあるポリゴン（`./dubai.geojson`）を描きます。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geojson"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "./dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

色は `"#rrggbbaa"` の最後の 2 桁が不透明度です（`7f` でおよそ半透明）。
