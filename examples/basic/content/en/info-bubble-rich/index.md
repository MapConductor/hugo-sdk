---
title: Markdown in a bubble
description: A bubble with a heading, description, rating (★), link and image written in Markdown.
category: bubble
order: 2
---

Inside a bubble's `content { … }` is Markdown. Headings, emphasis, lists, links and images all work.
A relative image path is resolved from where this document is, and the image is optimized like the page's other images.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="./golden-gate-park.png" height="88" alt="Golden Gate Park">

                An urban park 5 km from east to west, with museums and a botanical garden.

                **Rating** ★★★★☆ (4.6)

                - Opened: 1870
                - [Official site](https://goldengatepark.com/)
            }
        }
    }
}
```

## HTML you can write

You can also write HTML in the text, but only the tags a GitHub README shows get through (`<br>`, `<kbd>`, `<details>` and so on).
Attributes such as `style` and `onclick`, and `<script>`, are removed. The image above gets its size from `<img height="88">`. An `<img>` with a relative path is optimized just like a Markdown image.
