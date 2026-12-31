---
title: スクリプトから var を書く
description: 地図の var をページのスクリプトから書き換えて、バスを走らせます。バスを押すと止まります。
category: script
order: 2
---

ブロックの `var` は、ページのスクリプトから `getMapScript("地図の id").vars` で読み書きできます（地図が動き出す前に走るスクリプトでは `await whenMapScript("地図の id")`）。
書くとブロックが評価し直され、地図が書き直されます。時刻や外のデータで地図を動かしたいときに使います。

ここではスクリプトが 0.2 秒ごとに `busAt` を書き、バスを一周させます。バスを押すと `running` が切り替わり、止まります。

```mapconductor {show-code=true}
MapLibreMapView {
    id = "bus-map"
    cameraPosition = MapCameraPosition(position = (35.6735, 139.7713), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var busAt = (35.6812, 139.7671)
    var running = true

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707), (35.6702, 139.7796), (35.6812, 139.7671)]
        strokeColor = "#f59e0b"
        strokeWidth = 4.dp
    }

    Marker {
        id = "bus"
        position = busAt
        icon = DefaultMarkerIcon(fillColor = "#f59e0b", label = "🚌")
        onClick {
            if (running) { running = false } else { running = true }
        }
    }
}
```

スクリプト（`script.ts`）の中心はこの 3 行です。

```ts
const { vars } = await whenMapScript('bus-map');
setInterval(() => {
  if (vars.running) vars.busAt = positionAt(performance.now());
}, 200);
```

`positionAt` は、時刻から停留所の間の位置を求めます（計算はスクリプトの役目です。DSL には計算を入れていません）。
