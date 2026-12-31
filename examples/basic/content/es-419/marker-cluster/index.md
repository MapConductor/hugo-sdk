---
title: Agrupamiento de marcadores
description: Carga desde un archivo CSV 24,526 oficinas de correos de todo Japón. Los marcadores cercanos se agrupan y se muestran como un número, y se separan al hacer zoom.
category: extension
order: 6
---

Al instalar `hugo-marker-clustering` puedes usar `MarkerClusterGroup`.
Los marcadores que contiene se agrupan cuando están cerca entre sí en la pantalla. Al hacer clic en un grupo, se hace zoom.

Aquí se cargan 24,526 oficinas de correos de todo Japón desde un archivo CSV colocado al lado (`post-offices.csv`).
Escribir tantos marcadores uno por uno con `Marker { … }` no es realista, así que se indica el archivo con `Markers { source = … }`.
Al hacer clic en una oficina de correos, la burbuja muestra el nombre y la dirección de esa fila.

El ícono de los grupos se define con `clusterIcons`. Si enumeras `ClusterIcon(minCount, icon)`,
se usa el `icon` del mayor `minCount` que no supere el número de marcadores, y el número se superpone como etiqueta.
Aquí la imagen cambia en los cortes de 3, 10 y 50 marcadores.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-marker-clustering"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("./cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("./cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("./cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "./post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## Cargar desde un archivo

`Markers` equivale a `Markers(states)` de Android. Se crea un marcador por cada registro del archivo indicado en `source`.
Las propiedades como `icon` y el `onClick` se aplican a todos los marcadores cargados.

| Archivo | Posición | Lo que va en `extra` |
| --- | --- | --- |
| GeoJSON (`.geojson`) | Coordenadas de los puntos (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | Columnas `latitude` y `longitude` (también sirven `lat` y `lng` / `lon`) | Las demás columnas (la primera fila tiene los nombres de las columnas) |
| JSON (`.json`) | Un arreglo de objetos, con campos de los mismos nombres que en CSV | Los demás campos |

Si hay un campo llamado `id` (en GeoJSON, el `id` de la entidad), ese será el id del marcador.
Las filas sin posición se omiten.

Los valores cargados van en el `extra` del marcador. Si guardas el marcador en el que hiciste clic en un `var`, puedes leerlos en la burbuja con `{{ selected.extra.name }}`, por ejemplo.
A un `Marker` escrito a mano también puedes darle valores de la misma manera con `extra { … }`.

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

Datos: ubicaciones de las oficinas de correos de Japan Post.
