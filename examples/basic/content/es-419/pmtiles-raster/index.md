---
title: Teselas de imagen PMTiles
description: Muestra teselas reunidas en un solo archivo (PMTiles), leyéndolas directamente del servidor.
category: extension
order: 4
---

Al instalar `hugo-pmtiles` puedes usar `PMTilesRasterLayer`.
En `url` escribe el archivo PMTiles (una URL `http(s)://` o una ruta relativa a este documento).
No necesitas preparar un servidor de teselas: basta con colocar el archivo para superponerlo en el mapa.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-pmtiles"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

Es el mapa topográfico del USGS del monte Whitney (California).
