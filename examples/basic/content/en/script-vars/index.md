---
title: Writing vars from a script
description: Rewrites the map's vars from the page's script to drive a bus. Click the bus to stop it.
category: script
order: 2
---

A block's `var`s can be read and written from the page's script with `getMapScript("map id").vars` (in a script that runs before the map starts, use `await whenMapScript("map id")`).
Writing one re-evaluates the block and redraws the map. Use it to drive the map from the time or from outside data.

Here the script writes `busAt` every 0.2 seconds and sends the bus around the loop. Clicking the bus toggles `running` and stops it.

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

The heart of the script (`script.ts`) is these three lines.

```ts
const { vars } = await whenMapScript('bus-map');
setInterval(() => {
  if (vars.running) vars.busAt = positionAt(performance.now());
}, 200);
```

`positionAt` works out the position between stops from the time (calculation is the script's job; the DSL has no calculations in it).
