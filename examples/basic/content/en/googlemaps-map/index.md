---
title: "Google Maps maps"
description: "Switch the map provider to Google Maps. Only the map view's name and design change; everything inside is written the same."
category: provider
order: 2
---

Add the `hugo-for-googlemaps` module and you can use `GoogleMapView`. Markers, bubbles and everything else inside the map are written the same as with MapLibre.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-googlemaps"
```

Google Maps maps need an API key. Don't write it in the Markdown: pass it in the environment as `HUGO_PUBLIC_GOOGLE_MAPS_API_KEY` when you build (or set it in `params.mapconductor.env` in `hugo.toml`).
The key is written into the pages and reaches the browser, so restrict it to your own domain.

```sh
# Keep the key out of the repository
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
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Tokyo Station** }
        }
    }
}
```

`GoogleMapView2D` is also available.
