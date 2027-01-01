---
title: "Mapas de ArcGIS"
description: "Cambien el proveedor del mapa a ArcGIS. Solo cambian el nombre de la vista del mapa y el diseño; el contenido se escribe igual."
category: provider
order: 1
---

Con el módulo `hugo-for-arcgis` pueden usar `ArcGISMapView`. Los marcadores, los globos y todo lo demás dentro del mapa se escriben igual que con MapLibre.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-arcgis"
```

Los mapas de ArcGIS necesitan una clave de API. No la escriban en el Markdown: pásenla al compilar como la variable de entorno `HUGO_PUBLIC_ARCGIS_API_KEY` (o pónganla en `params.mapconductor.env` de `hugo.toml`).
La clave queda escrita en las páginas y llega al navegador, así que limítenla a su propio dominio.

```sh
# No guarden la clave en el repositorio
HUGO_PUBLIC_ARCGIS_API_KEY=… hugo
```

```mapconductor {show-code=true}
ArcGISMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = ArcGISDesign.Streets

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "E")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Estación de Tokio** }
        }
    }
}
```

También pueden usar `ArcGISMapView2D`.
