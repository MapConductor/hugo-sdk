---
title: Marcadores con imagen
description: Con ImageIcon, usa un archivo de imagen como ícono del marcador.
category: marker
order: 3
---

A `ImageIcon` se le pasa la imagen que usará el marcador.

- Las imágenes colocadas en la misma carpeta que el Markdown se escriben con una ruta relativa, como `"./pin-red.png"`. La compilación las publica como archivos del sitio.
- También puedes escribir una URL `https://`. En ese caso, el servidor de la imagen debe permitir la carga mediante CORS.
- La imagen se dibuja en un cuadrado del tamaño de `iconSize`. Si la imagen tiene otra proporción, conviértela en cuadrada con márgenes transparentes.
- `anchor` indica qué punto de la imagen se hace coincidir con la posición en el mapa. Es una proporción del ancho y el alto de la imagen: `Offset(0.5, 1.0)` es el centro del borde inferior (la punta del pin).
- Si agregas `label`, el texto se superpone a la imagen.

Al hacer clic en el pin rojo, su color va cambiando por turnos.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("./pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("./pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("./pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Palacio", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("./pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Ginza", labelPosition = "center bottom")
    }
}
```
