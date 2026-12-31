---
title: マーカーのクラスタリング
description: 全国の郵便局 24,526 か所を CSV ファイルから読み込みます。近いマーカーをまとめて数で表し、ズームすると分かれます。
category: extension
order: 6
---

`hugo-marker-clustering` を入れると、`MarkerClusterGroup` が使えます。
中のマーカーが、画面の上で近いものどうしまとめられます。まとまりを押すとズームします。

ここでは全国の郵便局 24,526 か所を、隣に置いた CSV ファイル（`post-offices.csv`）から読み込んでいます。
これだけの数を `Marker { … }` で 1 つずつ書くのは現実的ではないので、`Markers { source = … }` でファイルを名指しします。
郵便局を押すと、その行の名前と住所が吹き出しに出ます。

まとまりのアイコンは `clusterIcons` で決められます。`ClusterIcon(minCount, icon)` を並べると、
マーカーの数が `minCount` 以上で一番大きいものの `icon` が使われ、数がラベルとして重なります。
ここでは 3 件・10 件・50 件を区切りに画像を変えています。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-marker-clustering"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("./cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("./cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("./cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "./post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## ファイルから読み込む

`Markers` は Android の `Markers(states)` にあたります。`source` に書いたファイルの 1 件ごとに、マーカーが 1 つできます。
`icon` などのプロパティと `onClick` は、読み込んだマーカー全部に付きます。

| ファイル | 位置 | `extra` に入るもの |
| --- | --- | --- |
| GeoJSON（`.geojson`） | 点（`Point`・`MultiPoint`）の座標 | `properties` |
| CSV（`.csv`） | `latitude`・`longitude` の列（`lat`・`lng` / `lon` でも可） | ほかの列（1 行目が列の名前） |
| JSON（`.json`） | オブジェクトの配列。CSV と同じ名前の項目 | ほかの項目 |

`id` という項目（GeoJSON は地物の `id`）があれば、それがマーカーの id になります。
位置の無い行は読み飛ばします。

読み込んだ値は、マーカーの `extra` に入ります。押されたマーカーを `var` に入れると、吹き出しで `{{ selected.extra.name }}` のように読めます。
手で書く `Marker` にも、同じように `extra { … }` で値を持たせられます。

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

データ：日本郵政の郵便局の所在地。
