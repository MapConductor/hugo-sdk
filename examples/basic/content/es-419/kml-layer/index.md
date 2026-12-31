---
title: KML
description: Mapa de paseo por Higashiyama, Kioto. Se dibuja usando tal cual las carpetas, los estilos y los datos de atributos del archivo KML.
category: extension
order: 3
---

Al instalar `hugo-kml` puedes usar `KMLLayer`. Se escribe igual que `GeoJSONLayer`.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-kml"
```

El KML de este mapa (`higashiyama.kml`) contiene templos y santuarios, senderos, parques y lugares de interés de Higashiyama, Kioto (las posiciones y formas son aproximadas).
Los colores y el grosor de las líneas son los de los estilos escritos en el KML, tal cual.

- Con `<Folder>` se divide en «Templos y santuarios», «Senderos», «Parques» y «Lugares de interés».
- Con `<Style>` y `<StyleMap>` se colorean por tipo los recintos, los senderos y los lugares de interés.
- El recinto de Kiyomizu-dera está formado por 2 zonas separadas en una sola entidad (`<MultiGeometry>`). Hagas clic en cualquiera de las dos, es Kiyomizu-dera.
- En el parque Maruyama, la parte del estanque es un hueco (`<innerBoundaryIs>`). Si haces clic en el estanque, no se selecciona el parque.
- Todas las entidades llevan, con `<ExtendedData>`, un tipo (`kind`) y una descripción (`note`).
- KML no tiene un mecanismo para guardar nombres y descripciones por idioma. Por eso el inglés está en otros campos de `<ExtendedData>` (`name_en` / `kind_en` / `note_en`).
  Las formas siguen en un solo archivo, y en las páginas que no están en japonés se leen con `{{ place.name_en }}`, por ejemplo. Esta página usa esos campos en inglés.

Al hacer clic en una entidad, la burbuja muestra su nombre y sus atributos.
Los `feature.properties` de la entidad en la que hiciste clic (el `<name>` y el `<ExtendedData>` del KML) se guardan en un `var`, y dentro de la burbuja se leen con `{{ place.name_en }}`, por ejemplo.
No hace falta escribir una burbuja distinta para cada entidad.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "./higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
