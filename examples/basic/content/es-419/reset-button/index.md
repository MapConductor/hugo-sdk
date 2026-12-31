---
title: Restablecer el mapa
description: Con ResetButton, pone un botón que devuelve el mapa cambiado por la interacción al estado escrito en el documento.
category: start
order: 3
---

Un mapa dentro de un documento va cambiando respecto al estado en que se escribió a medida que el lector lo mueve o hace clic en él.
Si pones `ResetButton`, aparece sobre el mapa un botón redondo con una flecha. Al presionarlo, el mapa vuelve al estado escrito en el documento.

Se restablece lo siguiente:

- La cámara (la posición, el zoom, la orientación y la inclinación escritos en `cameraPosition`)
- El diseño del mapa (`mapDesign`)
- Todos los `var` (vuelven al valor declarado, así que las burbujas que se muestran u ocultan con `if` también vuelven a como estaban)
- Las propiedades de los elementos (un marcador que moviste arrastrándolo también vuelve a la posición escrita)

En el mapa de abajo, arrastra el marcador, haz clic en él para abrir la burbuja o mueve el mapa, y luego presiona el botón de la esquina superior derecha.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "Restablecer el mapa" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "E")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Estación de Tokio** — aunque lo arrastres, el botón lo devuelve a su lugar original. }
        }
    }
}
```

## Ubicación del botón

`position` se escribe con 2 palabras: `"horizontal vertical"`. La horizontal es `left` / `center` / `right` y la vertical es `top` / `center` / `bottom` (el valor predeterminado es `"right top"`).
Según el proveedor del mapa, algunos botones, como los de zoom, ya aparecen en una esquina desde el principio (en ArcGIS, arriba a la izquierda). Elige un lugar que no se superponga con ellos.
En la fila inferior (`bottom`), el botón se coloca encima de la línea de atribución.

`label` es la descripción que aparece al pasar el mouse sobre el botón y el nombre que leen los lectores de pantalla (el valor predeterminado es `"Reset the map"`, en inglés).

## Desde el script de la página

El botón llama a `reset()` de la vista del mapa y luego envía el evento `mc-reset` a la vista del mapa.
Lo que hayas agregado al mapa con `<script>` puede recibir este evento y restablecerse por su cuenta.

```js
document.getElementById('my-map').addEventListener('mc-reset', () => {
  // Restablecer lo que cambió el script
});
```
