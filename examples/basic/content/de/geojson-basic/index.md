---
title: GeoJSON-Grundlagen
description: Lädt eine GeoJSON-Datei, die neben dem Dokument liegt, und zeichnet ein Polygon mit Löchern.
category: extension
order: 1
---

Mit `hugo-geojson` steht `GeoJSONLayer` zur Verfügung. Außer den Modulen in hugo.toml müssen Sie nichts ergänzen.
Tragen Sie die GeoJSON-Datei bei `source` ein. Relative Pfade werden vom Ort dieses Dokuments aus aufgelöst.
Hier zeichnen wir ein Polygon in Dubai mit zwei Löchern (`./dubai.geojson`).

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

Bei Farben in der Form `"#rrggbbaa"` geben die letzten zwei Stellen die Deckkraft an (`7f` ist etwa halbtransparent).
