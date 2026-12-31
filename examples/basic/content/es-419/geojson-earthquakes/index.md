---
title: Sismos del mundo (clic en entidades)
description: Sismos de magnitud 4.5 o mayor de los últimos 30 días. Al hacer clic en un punto, la burbuja muestra la magnitud, el lugar y la fecha de ese sismo.
category: extension
order: 2
---

El GeoJSON de sismos que publica el Servicio Geológico de los Estados Unidos (USGS) se dibuja en el mapa como puntos rojos.
Se ve que la mayoría de los puntos se alinean a lo largo de los bordes de las placas que rodean el océano Pacífico.

Al hacer clic en un punto, los datos de ese sismo llegan a `onClick`. `feature` es el sismo en el que hiciste clic (un elemento del GeoJSON) y `position` es el lugar donde hiciste clic.
Aquí el sismo se guarda en `var quake`, y el texto de la burbuja muestra su contenido con expresiones como `{{ quake.properties.mag }}`.

```mapconductor {show-code=true}
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "./earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **Magnitud {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · profundidad {{ quake.properties.depth }} km
            }
        }
    }
}
```

## Mostrar valores en la burbuja

Si escribes `{{ variable }}` en el texto de la burbuja, ahí se coloca el valor de esa variable. Con `.` puedes recorrerla y leer también los atributos del GeoJSON (`properties`).
Cuando el valor cambia, el texto de la burbuja también cambia. No se pueden escribir cálculos ni funciones: solo se muestra el valor tal cual.

- Al hacer clic en un punto, aparece la burbuja de ese sismo.
- Al hacer clic en otro punto, la burbuja se mueve allí y su contenido cambia a ese sismo.
- Al hacer clic donde no hay puntos, desaparece (`onMapClick` solo se llama cuando el clic no cayó sobre ningún punto).

Datos: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (últimos 30 días al 2026-12-30, M4.5 o mayor). Dominio público.
