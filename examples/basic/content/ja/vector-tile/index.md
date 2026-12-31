---
title: ベクタータイル
description: MapLibre のスタイル（style.json）でベクタータイルを描きます。データは PMTiles のファイルを直接読みます。
category: extension
order: 8
---

`VectorTileLayer` は、MapLibre のスタイル（`style.json`）に従って、ベクタータイルを地図の上に描きます。
スタイルはこのドキュメントの隣に置いたファイル（`florence.style.json`）で、色や線の太さはそこで決めます。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

データは Protomaps が公開しているフィレンツェの地図（PMTiles）で、スタイルの中で `pmtiles://` に続けて場所を書いています。タイルサーバーは要りません。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "./florence.style.json"
    }
}
```

スタイルの `sources` はこう書いています。

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

データ：© OpenStreetMap contributors（Protomaps）。
