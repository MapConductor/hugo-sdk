---
title: Rasterebene
description: Legt Kartenkacheln des Geospatial Information Authority of Japan (GSI) über die Karte und fügt eine Quellenangabe hinzu.
category: layer
order: 1
---

Tragen Sie bei `source` von `RasterLayer` eine Vorlage für die URL der Kacheln (`{z}/{x}/{y}`) ein.
Die Quellen in `attributionRules` erscheinen in der Quellenangabe unten rechts auf der Karte. Der Text ist einzeiliges Markdown, Links sind möglich.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "Quelle: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

Mit `opacity` scheint die Karte darunter durch. Hier ist der Wert 0.8.
