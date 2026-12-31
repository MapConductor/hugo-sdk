---
title: KML
description: 京都・東山の散策マップ。KML ファイルのフォルダ・スタイル・属性データをそのまま使って描きます。
category: extension
order: 3
---

`hugo-kml` を入れると、`KMLLayer` が使えます。書き方は `GeoJSONLayer` と同じです。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-kml"
```

この地図の KML（`higashiyama.kml`）には、京都・東山の寺社・散策路・公園・見どころが入っています（位置と形はおおよそです）。
色や線の太さは、KML に書かれたスタイルがそのまま使われます。

- `<Folder>` で「寺社」「散策路」「公園」「見どころ」に分けています。
- `<Style>` と `<StyleMap>` で、境内・散策路・見どころを種類ごとに塗り分けています。
- 清水寺の境内は、離れた 2 つの区画を 1 つの地物（`<MultiGeometry>`）にしています。どちらを押しても清水寺です。
- 円山公園は池の部分を穴（`<innerBoundaryIs>`）にしています。池を押しても公園にはなりません。
- どの地物にも `<ExtendedData>` で種別（`kind`）と説明（`note`）を持たせています。
- KML には名前や説明を言語ごとに持つ仕組みがありません。そこで英語は `<ExtendedData>` の別の項目（`name_en` / `kind_en` / `note_en`）に入れています。
  形は 1 つのファイルのまま、英語のページでは `{{ place.name_en }}` のように読みます。

地物を押すと、その地物の名前と属性を吹き出しに出します。
押した地物の `feature.properties`（KML の `<name>` と `<ExtendedData>`）を `var` に入れ、吹き出しの中で `{{ place.name }}` のように読んでいます。
地物ごとに吹き出しを書き分ける必要はありません。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "./higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name }}**（{{ place.kind }}）

                {{ place.note }}
            }
        }
    }
}
```
