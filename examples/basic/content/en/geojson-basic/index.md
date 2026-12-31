---
title: GeoJSON basics
description: Loads a GeoJSON file placed next to the document and draws a polygon with holes.
category: extension
order: 1
---

Install `hugo-geojson` to use `GeoJSONLayer`. Apart from adding the module to hugo.toml, there is nothing to add.
Put the GeoJSON file in `source`. A relative path is resolved from where this document is.
Here we draw a polygon in Dubai with two holes (`./dubai.geojson`).

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geojson"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "./dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

In a `"#rrggbbaa"` color, the last two digits are the opacity (`7f` is about half transparent).
