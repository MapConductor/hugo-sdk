---
title: GeoJSON básico
description: Carga un archivo GeoJSON colocado junto al documento y dibuja un polígono con huecos.
category: extension
order: 1
---

Al instalar `hugo-geojson` puedes usar `GeoJSONLayer`. Aparte de agregar el módulo a hugo.toml, no hay que agregar nada más.
En `source` escribe el archivo GeoJSON. Las rutas relativas se resuelven desde la ubicación de este documento.
Aquí se dibuja un polígono de Dubái con 2 huecos (`./dubai.geojson`).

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

En los colores `"#rrggbbaa"`, los 2 últimos dígitos son la opacidad (`7f` es más o menos semitransparente).
