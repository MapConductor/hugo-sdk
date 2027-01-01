---
title: "Karten mit TomTom"
description: "Den Kartenanbieter auf TomTom umstellen. Nur der Name der Kartenansicht und das Design ändern sich; der Inhalt wird gleich geschrieben."
category: provider
order: 5
---

Mit dem Modul `hugo-for-tomtom` steht `TomTomMapView` zur Verfügung. Marker, Infoblasen und alles andere in der Karte werden wie bei MapLibre geschrieben.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-tomtom"
```

Karten von TomTom brauchen einen API-Schlüssel. Er gehört nicht ins Markdown, sondern wird beim Bauen als Umgebungsvariable `HUGO_PUBLIC_TOMTOM_API_KEY` übergeben (oder in `hugo.toml` unter `params.mapconductor.env` eingetragen).
Der Schlüssel steht in den Seiten und erreicht den Browser. Er sollte daher auf die eigene Domain beschränkt werden.

```sh
# Den Schlüssel nicht ins Repository aufnehmen
HUGO_PUBLIC_TOMTOM_API_KEY=… hugo
```

```mapconductor {show-code=true}
TomTomMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = TomTomMapDesign.Standard

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "B")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Bahnhof Tokio** }
        }
    }
}
```

Auch `TomTomMapView2D` steht zur Verfügung.
