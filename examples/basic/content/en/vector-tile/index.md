---
title: Vector tiles
description: Draws vector tiles with a MapLibre style (style.json). The data is read straight from a PMTiles file.
category: extension
order: 8
---

`VectorTileLayer` draws vector tiles on the map following a MapLibre style (`style.json`).
The style is a file placed next to this document (`florence.style.json`), and it sets the colors and line widths.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

The data is a map of Florence (PMTiles) published by Protomaps; the style gives its location after `pmtiles://`. No tile server is needed.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "./florence.style.json"
    }
}
```

The style's `sources` are written like this.

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

Data: © OpenStreetMap contributors (Protomaps).
