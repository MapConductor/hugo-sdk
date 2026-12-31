---
title: Tu primer mapa
description: "Escribe un mapa en un bloque de código de Markdown. Se arma en 4 pasos: el mapa, un marcador y una burbuja."
category: start
order: 1
---

En MapConductor for Hugo, cuando escribes un bloque de código ```` ```mapconductor ```` dentro del Markdown, ese bloque se convierte en un mapa.
Debajo del mapa de cada paso está el bloque de código que lo escribió.
No hace falta escribir JavaScript. Los nombres de los elementos y las propiedades son los mismos que en las otras versiones de MapConductor (Android, iOS y React), así que lo que aprendas te sirve tal cual.

## 0. Preparación

En tu sitio de Hugo, agrega como módulos el núcleo de MapConductor (`hugo-sdk`) y un proveedor de mapas (para MapLibre, `hugo-for-maplibre`).
No se necesita npm. La biblioteca del mapa (`maplibre-gl`) viene incluida en el proveedor.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

Agrega una línea al `<head>` del layout. Con eso, los bloques de código ```` ```mapconductor ```` se convierten en mapas.
Los proveedores y extensiones que agregues se cargan automáticamente, así que no hay que agregar nada más.

```go-html-template
{{ partial "mapconductor.html" . }}
```

Las extensiones, como GeoJSON o el agrupamiento de marcadores, se agregan cuando las necesitas, por ejemplo `hugo-geojson` (cada página de ejemplo lo indica).

## 1. Poner un mapa

Escribe el nombre de la vista del mapa (`MapLibreMapView`) y define la posición inicial de la cámara y el diseño. Las coordenadas son `(latitud, longitud)`.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. Poner un marcador

Escribe `Marker` dentro del bloque del mapa. Con `icon` puedes cambiar el color y el texto del pin.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "E")
    }
}
```

## 3. Mostrar una burbuja al hacer clic

Un `var` es un valor que el mapa recuerda (aquí, qué marcador está seleccionado).
Cuando el `onClick` del marcador cambia el `var`, el mapa se vuelve a dibujar y aparece la burbuja. Si haces clic en otra parte del mapa, desaparece.
El contenido de la burbuja se escribe en Markdown.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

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
            content {
                **Estación de Tokio**

                Edificio de ladrillo rojo inaugurado en 1914.
            }
        }
    }
}
```

## 4. Superponer figuras

Los círculos (`Circle`) y las líneas (`Polyline`) se escriben de la misma manera. Las longitudes llevan unidad, como `2.dp`.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "E")
    }
}
```

La sintaxis completa está en los ejemplos de la izquierda y en [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md).
