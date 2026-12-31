---
title: 世界の地震（地物を押す）
description: 直近 30 日に起きたマグニチュード 4.5 以上の地震。点を押すと、その地震の規模・場所・日時を吹き出しに出します。
category: extension
order: 2
---

米国地質調査所（USGS）が公開している地震の GeoJSON を、地図に赤い点で描きます。
点の多くが、太平洋を囲むプレートの境目に沿って並んでいるのが分かります。

点を押すと、その地震のデータが `onClick` に届きます。`feature` が押された地震（GeoJSON の 1 件）、`position` が押した場所です。
ここでは押された地震を `var quake` に入れ、吹き出しの本文で `{{ quake.properties.mag }}` のように中身を表示しています。

```mapconductor {show-code=true}
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "./earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **マグニチュード {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }}・深さ {{ quake.properties.depth }} km
            }
        }
    }
}
```

## 吹き出しに値を出す

吹き出しの本文に `{{ 変数 }}` と書くと、その変数の値がそこに入ります。`.` でたどって、GeoJSON の属性（`properties`）も読めます。
値が変わると、吹き出しの文字も変わります。計算や関数は書けません。値をそのまま表示するだけです。

- 点を押すと、その地震の吹き出しが出ます。
- 別の点を押すと、吹き出しがそちらに移り、中身もその地震に変わります。
- 点の無い所を押すと消えます（どの点にも当たらなかったときだけ `onMapClick` が呼ばれます）。

データ：[USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php)（2026-12-30 時点の直近 30 日、M4.5 以上）。パブリックドメイン。
