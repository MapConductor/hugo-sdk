---
title: "Mapas de HERE"
description: "Cambien el proveedor del mapa a HERE. Solo cambian el nombre de la vista del mapa y el diseño; el contenido se escribe igual."
category: provider
order: 4
---

Con el módulo `hugo-for-here` pueden usar `HereMapView`. Los marcadores, los globos y todo lo demás dentro del mapa se escriben igual que con MapLibre.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-here"
```

Los mapas de HERE necesitan una clave de API. No la escriban en el Markdown: pásenla al compilar como la variable de entorno `HUGO_PUBLIC_HERE_API_KEY` (o pónganla en `params.mapconductor.env` de `hugo.toml`).
La clave queda escrita en las páginas y llega al navegador, así que limítenla a su propio dominio.

```sh
# No guarden la clave en el repositorio
HUGO_PUBLIC_HERE_API_KEY=… hugo
```

```mapconductor {show-code=true}
HereMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = HereMapDesign.NormalDay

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

La HERE Maps API for JavaScript se carga desde la CDN de HERE al mostrar el mapa.
