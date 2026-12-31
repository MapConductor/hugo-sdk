---
title: Posición de la etiqueta del marcador
description: Con labelPosition de DefaultMarkerIcon, coloca la etiqueta arriba, abajo, a la izquierda o a la derecha del pin.
category: marker
order: 2
---

`labelPosition` de `DefaultMarkerIcon` indica dónde va la etiqueta con 2 palabras: `"horizontal vertical"`.
La horizontal es `left` / `center` / `right` y la vertical es `top` / `center` / `bottom`.
Aquí se colocan las 9 combinaciones alrededor de la Universidad de Shinshu (Matsumoto).

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.2526, 137.9828), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker { position = (36.2566, 137.9758); icon = DefaultMarkerIcon(label = "left top", labelPosition = "left top") }
    Marker { position = (36.2566, 137.9828); icon = DefaultMarkerIcon(label = "center top", labelPosition = "center top") }
    Marker { position = (36.2566, 137.9898); icon = DefaultMarkerIcon(label = "right top", labelPosition = "right top") }
    Marker { position = (36.2526, 137.9758); icon = DefaultMarkerIcon(label = "left center", labelPosition = "left center") }
    Marker { position = (36.2526, 137.9828); icon = DefaultMarkerIcon(label = "S", labelPosition = "center center") }
    Marker { position = (36.2526, 137.9898); icon = DefaultMarkerIcon(label = "right center", labelPosition = "right center") }
    Marker { position = (36.2486, 137.9758); icon = DefaultMarkerIcon(label = "left bottom", labelPosition = "left bottom") }
    Marker { position = (36.2486, 137.9828); icon = DefaultMarkerIcon(label = "center bottom", labelPosition = "center bottom") }
    Marker { position = (36.2486, 137.9898); icon = DefaultMarkerIcon(label = "right bottom", labelPosition = "right bottom") }
}
```

Solo con `"center center"` (el valor predeterminado) la etiqueta queda dentro del pin. Como referencia, el texto que va dentro debe tener 1 o 2 caracteres.
