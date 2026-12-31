---
title: GeoPackage
description: Shows aerial photo tiles and features such as buildings, roads and railways together from one .gpkg file. Click a feature to show its attributes.
category: extension
order: 7
---

GeoPackage (`.gpkg`) is a format that puts map tiles and features (buildings, roads and so on) into one file.
You don't need a server: just place the file and it can be shown on a map. The browser doesn't read the whole file, only the parts needed for what is in view.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geopackage"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

This page's `tokyo-station.gpkg` (about 4 MB) holds two kinds of data around Tokyo Station.

- `tokyo_station`: aerial photo tiles, shown with `GeoPackageRasterLayer`.
- `building` `road` `railway` `waterarea` `label`: features, shown with `VectorTileLayer` using a style that sets colors and line widths (`features.style.json`).

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "./tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "Source: [GSI Japan](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "./features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                Type code {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

Click a building, road or railway to show that feature's table name (`feature.sourceLayer`) and attributes (`feature.properties`) in a bubble.
For a place name (`label`), the name is in `knj`. Click an empty spot to close it.

The clicked feature is found using the index (R-tree) inside the GeoPackage, reading only around the clicked point.
The whole file is never read again. Only features from the GeoPackage tables the style draws can be clicked, and the one drawn on top is picked.

## The features' style

`features.style.json` is a MapLibre style. Write the data's location after `geopackage://`. A file next to this document can be written starting with `./`.

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

In `source-layer`, write the name of a GeoPackage table (such as `building`).

GeoPackage also suits large amounts of data. Even a file of several hundred MB shows right after the page opens, because only the parts needed for what is in view are read (it is faster if the features in the file are ordered so that nearby ones are close together).

Data: processed from the Geospatial Information Authority of Japan (GSI) seamless aerial photos and experimental vector tiles.
