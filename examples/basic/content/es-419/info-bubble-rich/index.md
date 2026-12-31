---
title: Markdown en la burbuja
description: Una burbuja con título, descripción, calificación (★), enlace e imagen escritos en Markdown.
category: bubble
order: 2
---

Lo que va dentro de `content { … }` de la burbuja es Markdown. Puedes usar títulos, énfasis, listas, enlaces e imágenes.
Las rutas relativas de las imágenes se resuelven desde la ubicación de este documento, y las imágenes se optimizan igual que las demás imágenes de la página.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="./golden-gate-park.png" height="88" alt="Golden Gate Park">

                Parque urbano de 5 km de este a oeste. Tiene museos y un jardín botánico.

                **Calificación** ★★★★☆ (4.6)

                - Inaugurado: 1870
                - [Sitio oficial](https://goldengatepark.com/)
            }
        }
    }
}
```

## HTML que se puede escribir

También puedes escribir HTML en el texto, pero solo pasan las etiquetas que se muestran en un README de GitHub (`<br>`, `<kbd>`, `<details>`, etc.).
Los atributos como `style` u `onclick`, y `<script>`, se eliminan. El tamaño de la imagen de arriba se define con `<img height="88">`. Las `<img>` con ruta relativa también se optimizan, igual que las imágenes de Markdown.
