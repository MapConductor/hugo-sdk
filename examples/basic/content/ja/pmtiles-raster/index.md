---
title: PMTiles の画像タイル
description: 1 つのファイルにまとめたタイル（PMTiles）を、サーバーから直接読んで表示します。
category: extension
order: 4
---

`hugo-pmtiles` を入れると、`PMTilesRasterLayer` が使えます。
`url` には PMTiles のファイル（`http(s)://` の URL か、このドキュメントからの相対パス）を書きます。
タイルサーバーを用意しなくても、ファイルを置くだけで地図に重ねられます。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-pmtiles"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

ホイットニー山（カリフォルニア州）の USGS の地形図です。
