---
title: var aus einem Skript schreiben
description: Ändert ein var der Karte aus dem Skript der Seite und lässt so einen Bus fahren. Ein Klick auf den Bus hält ihn an.
category: script
order: 2
---

Die `var` eines Blocks kann das Skript der Seite mit `getMapScript("id der Karte").vars` lesen und schreiben (in einem Skript, das läuft, bevor die Karte startet, mit `await whenMapScript("id der Karte")`).
Ein Schreibzugriff wertet den Block neu aus, und die Karte wird neu geschrieben. Das ist nützlich, wenn die Uhrzeit oder externe Daten die Karte bewegen sollen.

Hier schreibt das Skript alle 0,2 Sekunden `busAt` und lässt den Bus eine Runde fahren. Ein Klick auf den Bus schaltet `running` um und hält ihn an.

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

Der Kern des Skripts (`script.ts`) sind diese drei Zeilen.

```ts
const { vars } = await whenMapScript('bus-map');
setInterval(() => {
  if (vars.running) vars.busAt = positionAt(performance.now());
}, 200);
```

`positionAt` berechnet aus der Zeit die Position zwischen den Haltestellen (Berechnungen sind Aufgabe des Skripts; die DSL enthält keine Berechnungen).
