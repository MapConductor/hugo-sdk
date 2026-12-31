---
title: Capa ráster
description: Superpone en el mapa las teselas de la Autoridad de Información Geoespacial de Japón (GSI) y agrega su atribución.
category: layer
order: 1
---

En el `source` de `RasterLayer` escribe la plantilla de URL de las teselas (`{z}/{x}/{y}`).
Las fuentes escritas en `attributionRules` aparecen en la atribución de la esquina inferior derecha del mapa. El texto es Markdown de una línea y admite enlaces.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "Fuente: [GSI de Japón](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

Con `opacity` se transparenta el mapa de abajo. Aquí es 0.8.
