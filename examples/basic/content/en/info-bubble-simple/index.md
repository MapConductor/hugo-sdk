---
title: Bubble basics
description: Gives a marker a text-only bubble. It starts open; the marker opens it and the map closes it.
category: bubble
order: 1
---

One marker is placed in San Francisco with a text-only bubble. The bubble is open from the start.
Setting the initial value of `var selected` to the marker's `id` (a string) makes it start open.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { San Francisco - The Golden Gate City }
        }
    }
}
```

- Click the marker to open the bubble.
- Click anywhere else on the map to close it.

## Reading the code

The code under the map is the Markdown code block that wrote this map.

- `var selected` is a value that remembers which marker's bubble is open. When it changes, the map is redrawn.
- `onClick { marker -> selected = marker }` stores the clicked marker, and `onMapClick { selected = null }` clears it.
- The `InfoBubble` inside `if (selected != null)` is on the map only while `selected` is not empty.
