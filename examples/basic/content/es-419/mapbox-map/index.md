---
title: "Mapas de Mapbox"
description: "Cambien el proveedor del mapa a Mapbox. Solo cambian el nombre de la vista del mapa y el diseño; el contenido se escribe igual."
category: provider
order: 3
---

Con el módulo `hugo-for-mapbox` pueden usar `MapboxMapView`. Los marcadores, los globos y todo lo demás dentro del mapa se escriben igual que con MapLibre.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-mapbox"
```

Los mapas de Mapbox necesitan una clave de API. No la escriban en el Markdown: pásenla al compilar como la variable de entorno `HUGO_PUBLIC_MAPBOX_ACCESS_TOKEN` (o pónganla en `params.mapconductor.env` de `hugo.toml`).
La clave queda escrita en las páginas y llega al navegador, así que limítenla a su propio dominio.

```sh
# No guarden la clave en el repositorio
HUGO_PUBLIC_MAPBOX_ACCESS_TOKEN=… hugo
```

```mapconductor {show-code=true}
MapboxMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapboxMapDesign.Streets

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

También pueden usar `MapboxMapView2D`.
