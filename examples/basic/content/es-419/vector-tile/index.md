---
title: Teselas vectoriales
description: Dibuja teselas vectoriales con un estilo de MapLibre (style.json). Los datos se leen directamente de un archivo PMTiles.
category: extension
order: 8
---

`VectorTileLayer` dibuja teselas vectoriales sobre el mapa según un estilo de MapLibre (`style.json`).
El estilo es un archivo colocado junto a este documento (`florence.style.json`), y ahí se definen los colores y el grosor de las líneas.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

Los datos son el mapa de Florencia (PMTiles) que publica Protomaps, y en el estilo su ubicación se escribe después de `pmtiles://`. No hace falta un servidor de teselas.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "./florence.style.json"
    }
}
```

Los `sources` del estilo están escritos así.

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

Datos: © OpenStreetMap contributors (Protomaps).
