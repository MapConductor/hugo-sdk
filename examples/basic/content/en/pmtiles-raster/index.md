---
title: PMTiles image tiles
description: Reads tiles packed into one file (PMTiles) straight from a server and shows them.
category: extension
order: 4
---

Install `hugo-pmtiles` to use `PMTilesRasterLayer`.
Put the PMTiles file in `url` (an `http(s)://` URL or a path relative to this document).
You don't need a tile server: just place the file and it can be laid over the map.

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

This is the USGS topographic map of Mount Whitney (California).
