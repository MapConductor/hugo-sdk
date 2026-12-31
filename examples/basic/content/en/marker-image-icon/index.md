---
title: Image markers
description: Uses an image file as a marker's icon with ImageIcon.
category: marker
order: 3
---

Pass `ImageIcon` the image to use for the marker.

- An image placed in the same folder as the Markdown is written as a relative path, like `"./pin-red.png"`. The build serves it as one of the site's files.
- You can also write an `https://` URL. In that case the image's server has to allow loading through CORS.
- The image is drawn as a square of size `iconSize`. Make an image with a different aspect ratio square by padding it with transparent space.
- `anchor` sets which point of the image is placed on the map position. It is a fraction of the image's width and height; `Offset(0.5, 1.0)` is the middle of the bottom edge (the tip of the pin).
- Add `label` to lay text over the image.

Click the red pin and its color changes in turn.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("./pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("./pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("./pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Palace", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("./pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "Ginza", labelPosition = "center bottom")
    }
}
```
