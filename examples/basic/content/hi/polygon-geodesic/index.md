---
title: जियोडेसिक पॉलीगॉन
description: एक ही त्रिभुज को सीधी भुजाओं (नीला) और जियोडेसिक भुजाओं (नारंगी) से बनाता है। क्लिक करने पर उसका नाम दिखता है।
category: shape
order: 2
---

एक ही 3 बिंदुओं को जोड़ने वाले त्रिभुज के 2 रूप एक के ऊपर एक रखे गए हैं: सीधी भुजाओं वाला (नीला) और जियोडेसिक भुजाओं वाला (नारंगी, `geodesic = true`)।
क्लिक करने पर, क्लिक की गई जगह पर बबल दिखता है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (50.0, -20.0), zoom = 2)

    var clickedAt = null
    var clickedPolygon = null

    Polygon {
        id = "straight"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        fillColor = "#2563eb33"
        strokeColor = "#2563eb"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    Polygon {
        id = "geodesic"
        points = [(51.4700, -0.4543), (40.6413, -73.7781), (64.1466, -21.9426)]
        geodesic = true
        fillColor = "#ea580c33"
        strokeColor = "#ea580c"
        strokeWidth = 3.dp
        onClick { event ->
            clickedAt = event.clicked
            clickedPolygon = event.state.id
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        if (clickedPolygon == "geodesic") {
            InfoBubble {
                position = clickedAt
                content { **जियोडेसिक पॉलीगॉन** (नारंगी) }
            }
        } else {
            InfoBubble {
                position = clickedAt
                content { **सीधा पॉलीगॉन** (नीला) }
            }
        }
    }
}
```

जहाँ दोनों एक-दूसरे पर पड़ते हैं वहाँ क्लिक करने पर, जो ऊपर बना है वह चुना जाता है।
