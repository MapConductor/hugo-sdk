---
title: "Karten mit Google Maps"
description: "Den Kartenanbieter auf Google Maps umstellen. Nur der Name der Kartenansicht und das Design ändern sich; der Inhalt wird gleich geschrieben."
category: provider
order: 2
---

Mit dem Modul `hugo-for-googlemaps` steht `GoogleMapView` zur Verfügung. Marker, Infoblasen und alles andere in der Karte werden wie bei MapLibre geschrieben.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-googlemaps"
```

Karten von Google Maps brauchen einen API-Schlüssel. Er gehört nicht ins Markdown, sondern wird beim Bauen als Umgebungsvariable `HUGO_PUBLIC_GOOGLE_MAPS_API_KEY` übergeben (oder in `hugo.toml` unter `params.mapconductor.env` eingetragen).
Der Schlüssel steht in den Seiten und erreicht den Browser. Er sollte daher auf die eigene Domain beschränkt werden.

```sh
# Den Schlüssel nicht ins Repository aufnehmen
HUGO_PUBLIC_GOOGLE_MAPS_API_KEY=… hugo
```

```mapconductor {show-code=true}
GoogleMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = GoogleMapDesign.Normal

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

Auch `GoogleMapView2D` steht zur Verfügung.
