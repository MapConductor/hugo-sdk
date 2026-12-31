---
title: Burbuja básica
description: Pone en un marcador una burbuja solo con texto. Está abierta desde el principio, el marcador la abre y el mapa la cierra.
category: bubble
order: 1
---

Se pone un marcador en San Francisco con una burbuja solo con texto. La burbuja está abierta desde el principio.
Si el valor inicial de `var selected` es el `id` del marcador (una cadena), la burbuja empieza abierta.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { San Francisco - The Golden Gate City }
        }
    }
}
```

- Al hacer clic en el marcador, se abre la burbuja.
- Al hacer clic en otra parte del mapa, se cierra.

## Cómo leer el código

El código debajo del mapa es el bloque de código de Markdown que escribió este mapa.

- `var selected` es el valor que recuerda de qué marcador está abierta la burbuja. Cuando el valor cambia, el mapa se vuelve a dibujar.
- `onClick { marker -> selected = marker }` guarda el marcador en el que hiciste clic, y `onMapClick { selected = null }` lo vacía.
- El `InfoBubble` dentro de `if (selected != null)` aparece en el mapa solo mientras `selected` no esté vacío.
