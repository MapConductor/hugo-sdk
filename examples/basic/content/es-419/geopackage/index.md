---
title: GeoPackage
description: A partir de un solo archivo .gpkg, superpone teselas de fotografía aérea y entidades como edificios, calles y vías férreas. Al hacer clic en una entidad, se muestran sus atributos.
category: extension
order: 7
---

GeoPackage (`.gpkg`) es un formato que reúne en un solo archivo teselas de mapa y entidades (edificios, calles, etc.).
No necesitas preparar un servidor: basta con colocar el archivo para mostrarlo en el mapa. El navegador no lee el archivo completo, sino solo las partes que necesita para lo que está a la vista.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geopackage"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

El `tokyo-station.gpkg` de esta página (unos 4 MB) contiene 2 tipos de datos de los alrededores de la estación de Tokio.

- `tokyo_station`: teselas de fotografía aérea. Se muestran con `GeoPackageRasterLayer`.
- `building` `road` `railway` `waterarea` `label`: entidades. Se muestran con `VectorTileLayer`, aplicando un estilo (`features.style.json`) que define los colores y el grosor de las líneas.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "./tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "Fuente: [GSI de Japón](https://maps.gsi.go.jp/development/ichiran.html)"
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

                Código de tipo {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

Al hacer clic en un edificio, una calle o una vía férrea, la burbuja muestra el nombre de la tabla de esa entidad (`feature.sourceLayer`) y sus atributos (`feature.properties`).
En los nombres de lugares (`label`), el nombre está en `knj`. Al hacer clic donde no hay nada, la burbuja se cierra.

La entidad en la que hiciste clic se busca con el índice (R-tree) del GeoPackage, leyendo solo los alrededores del punto del clic.
No se vuelve a leer el archivo completo. Solo se pueden seleccionar las entidades de las tablas del GeoPackage que el estilo dibuja, y se elige la que está dibujada encima.

## Estilo de las entidades

`features.style.json` es un estilo de MapLibre. La ubicación de los datos se escribe después de `geopackage://`. Si el archivo está junto a este documento, puedes escribirla empezando con `./`.

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

En `source-layer` escribe el nombre de la tabla del GeoPackage (por ejemplo, `building`).

GeoPackage también es adecuado cuando quieres cargar una gran cantidad de datos. Incluso con un archivo de cientos de MB, solo se leen las partes necesarias para lo que está a la vista, así que el mapa aparece en cuanto abres la página (es más rápido si las entidades están ordenadas dentro del archivo de modo que las cercanas queden juntas).

Datos: elaborados a partir de datos de la Autoridad de Información Geoespacial de Japón (GSI) (fotografía aérea continua, experimento de distribución de teselas vectoriales).
