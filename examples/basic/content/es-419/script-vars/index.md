---
title: Escribir un var desde un script
description: Reescribe un var del mapa desde el script de la página para hacer andar un autobús. Al hacer clic en el autobús, se detiene.
category: script
order: 2
---

Los `var` del bloque se pueden leer y escribir desde el script de la página con `getMapScript("id del mapa").vars` (en un script que se ejecuta antes de que el mapa arranque, con `await whenMapScript("id del mapa")`).
Al escribirlos, el bloque se vuelve a evaluar y el mapa se vuelve a dibujar. Sirve cuando quieres mover el mapa según la hora o con datos externos.

Aquí el script escribe `busAt` cada 0.2 segundos y hace que el autobús dé la vuelta. Al hacer clic en el autobús, `running` cambia y se detiene.

```mapconductor {show-code=true}
MapLibreMapView {
    id = "bus-map"
    cameraPosition = MapCameraPosition(position = (35.6735, 139.7713), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var busAt = (35.6812, 139.7671)
    var running = true

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707), (35.6702, 139.7796), (35.6812, 139.7671)]
        strokeColor = "#f59e0b"
        strokeWidth = 4.dp
    }

    Marker {
        id = "bus"
        position = busAt
        icon = DefaultMarkerIcon(fillColor = "#f59e0b", label = "🚌")
        onClick {
            if (running) { running = false } else { running = true }
        }
    }
}
```

Lo central del script (`script.ts`) son estas 3 líneas.

```ts
const { vars } = await whenMapScript('bus-map');
setInterval(() => {
  if (vars.running) vars.busAt = positionAt(performance.now());
}, 200);
```

`positionAt` calcula, a partir de la hora, la posición entre paradas (el cálculo es tarea del script; el DSL no incluye cálculos).
