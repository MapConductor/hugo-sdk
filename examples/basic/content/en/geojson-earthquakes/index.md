---
title: Earthquakes worldwide (clicking features)
description: Earthquakes of magnitude 4.5 or more in the last 30 days. Click a dot to show that earthquake's magnitude, place and time in a bubble.
category: extension
order: 2
---

The earthquake GeoJSON published by the U.S. Geological Survey (USGS) is drawn on the map as red dots.
You can see that many of the dots line up along the plate boundaries around the Pacific.

Clicking a dot passes that earthquake's data to `onClick`: `feature` is the clicked earthquake (one GeoJSON feature), and `position` is where you clicked.
Here the clicked earthquake goes into `var quake`, and the bubble's text shows its contents with `{{ quake.properties.mag }}` and the like.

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
                **Magnitude {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · depth {{ quake.properties.depth }} km
            }
        }
    }
}
```

## Showing values in a bubble

Writing `{{ variable }}` in a bubble's text puts that variable's value there. Follow `.` to read the GeoJSON attributes (`properties`) too.
When the value changes, the bubble's text changes too. You can't write calculations or functions; the value is only shown as it is.

- Click a dot to open that earthquake's bubble.
- Click another dot and the bubble moves there, and its content changes to that earthquake.
- Click where there is no dot to close it (`onMapClick` is called only when no dot was hit).

Data: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (the 30 days up to 2026-12-30, M4.5 and above). Public domain.
