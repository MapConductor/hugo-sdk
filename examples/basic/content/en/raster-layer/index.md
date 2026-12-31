---
title: Raster layer
description: Lays GSI Japan's map tiles over the map and adds an attribution.
category: layer
order: 1
---

Write the tile URL template (`{z}/{x}/{y}`) in `RasterLayer`'s `source`.
The sources written in `attributionRules` are listed in the attribution at the bottom right of the map. The text is one line of Markdown, and links work.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "Source: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

`opacity` lets the map underneath show through. Here it is 0.8.
