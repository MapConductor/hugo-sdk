---
title: Resetting the map
description: ResetButton places a button that returns a map changed by interaction to the state written in the document.
category: start
order: 3
---

A map in a document drifts away from the state it was written in as readers move and click it.
Place a `ResetButton` and a button with a circular arrow appears on the map. Clicking it returns the map to the state written in the document.

These are reset:

- The camera (the position, zoom, bearing and tilt written in `cameraPosition`)
- The map design (`mapDesign`)
- Every `var` (they return to their declared values, so bubbles and the like shown or hidden with `if` go back as well)
- Element properties (a marker moved by dragging goes back to its written position too)

In the map below, drag the marker, click it to open the bubble, or move the map, then try the button at the top right.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    ResetButton { position = "right top"; label = "Reset the map" }

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        draggable = true
        icon = DefaultMarkerIcon(label = "S")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **Tokyo Station** — even if you drag it, the button puts it back in place. }
        }
    }
}
```

## Where the button goes

`position` is written as two words, `"horizontal vertical"`. Horizontal is `left` / `center` / `right`, and vertical is `top` / `center` / `bottom` (the default is `"right top"`).
Some map providers already show buttons such as zoom in a corner (ArcGIS at the top left). Pick a place that doesn't overlap them.
The bottom row (`bottom`) is placed above the attribution line.

`label` is the tooltip shown when the mouse is over the button and the name screen readers read out (the default is `"Reset the map"`).

## From the page's script

The button calls the map view's `reset()`, then sends an `mc-reset` event to the map view.
Things added to the map from a `<script>` can listen for this event and reset themselves.

```js
document.getElementById('my-map').addEventListener('mc-reset', () => {
  // Undo what the script changed
});
```
