---
title: Bildkacheln aus PMTiles
description: Liest Kacheln, die in einer einzigen Datei gebündelt sind (PMTiles), direkt vom Server und zeigt sie an.
category: extension
order: 4
---

Mit `hugo-pmtiles` steht `PMTilesRasterLayer` zur Verfügung.
Bei `url` tragen Sie die PMTiles-Datei ein (eine `http(s)://`-URL oder einen relativen Pfad von diesem Dokument aus).
Sie brauchen keinen Kachelserver: Es genügt, die Datei abzulegen, um sie über die Karte zu legen.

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

Die topografische Karte des USGS vom Mount Whitney (Kalifornien).
