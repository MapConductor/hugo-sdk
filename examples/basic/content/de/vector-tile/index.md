---
title: Vektorkacheln
description: Zeichnet Vektorkacheln mit einem MapLibre-Stil (style.json). Die Daten werden direkt aus einer PMTiles-Datei gelesen.
category: extension
order: 8
---

`VectorTileLayer` zeichnet Vektorkacheln nach einem MapLibre-Stil (`style.json`) auf die Karte.
Der Stil ist eine Datei neben diesem Dokument (`florence.style.json`); dort werden Farben und Linienbreiten festgelegt.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

Die Daten sind eine Karte von Florenz (PMTiles), die Protomaps veröffentlicht. Im Stil steht ihr Ort nach `pmtiles://`. Ein Kachelserver ist nicht nötig.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "./florence.style.json"
    }
}
```

Die `sources` des Stils sehen so aus.

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

Daten: © OpenStreetMap contributors (Protomaps).
