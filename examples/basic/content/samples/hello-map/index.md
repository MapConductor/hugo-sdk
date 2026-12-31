---
title: はじめての地図
description: Markdown のコードブロックに地図を書く。地図・マーカー・吹き出しの順に 4 段で作ります。
category: start
weight: 1
---

MapConductor for Astro では、Markdown の中に ```` ```mapconductor ```` のコードブロックを書くと、そこが地図になります。
各段の地図の下に、その地図を書いたコードブロックを載せています。
JavaScript を書く必要はありません。要素やプロパティの名前は MapConductor のほかの版（Android・iOS・React）と同じなので、覚えた書き方はそのまま使えます。

## 0. 準備

Astro のプロジェクトに、MapConductor の本体（`@mapconductor/astro-sdk`）と地図のプロバイダ（MapLibre なら
`@mapconductor/astro-for-maplibre`）を入れます。地図のライブラリ（`maplibre-gl`）はプロバイダと一緒に入ります。

```sh
npm install @mapconductor/astro-sdk @mapconductor/astro-for-maplibre
```

`astro.config.mjs` に integration を 1 行足します。これで ```` ```mapconductor ```` のコードブロックが地図になります。
入れたプロバイダや拡張パッケージは自動で見つかるので、ほかに書き足すものはありません。

```js
import { defineConfig } from 'astro/config';
import mapconductor from '@mapconductor/astro-sdk/integration';

export default defineConfig({
  integrations: [mapconductor()],
});
```

GeoJSON やクラスタリングなどの拡張は、使うときに `@mapconductor/astro-geojson` のように足します（各サンプルのページに書いてあります）。

## 1. 地図を置く

地図ビューの名前（`MapLibreMapView`）を書き、最初のカメラ位置とデザインを決めます。座標は `(緯度, 経度)` です。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. マーカーを置く

地図のブロックの中に `Marker` を書きます。`icon` でピンの色や文字を変えられます。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "駅")
    }
}
```

## 3. 押したら吹き出しを出す

`var` は、その地図が覚えておく値です（ここでは、どのマーカーが選ばれているか）。
マーカーの `onClick` で `var` を変えると、地図が書き直されて吹き出しが出ます。地図の他の所を押すと消えます。
吹き出しの中身は Markdown で書きます。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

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
            content {
                **東京駅**

                1914 年に開業した赤レンガの駅舎です。
            }
        }
    }
}
```

## 4. 図形を重ねる

円（`Circle`）や線（`Polyline`）も同じように書けます。長さは `2.dp` のように単位を付けます。

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "駅")
    }
}
```

書き方の全体は、左の各サンプルと [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md) にあります。
