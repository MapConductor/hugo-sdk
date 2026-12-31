---
title: कई बबल
description: 3 जगहों में से हर एक पर अलग बबल लगाता है। मार्कर से खोलें-बंद करें; मैप पर क्लिक करने से सब बंद हो जाते हैं।
category: bubble
order: 3
---

सैन फ़्रांसिस्को की 3 जगहों पर, हर एक का अपना बबल लगाया गया है। शुरुआत में सभी खुले होते हैं।
हर बबल के लिए 1 `var` रखा गया है, और `if` से तय होता है कि कौन-सा दिखे।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7955, -122.4300), zoom = 12)

    var bridgeOpen = true
    var towerOpen = true
    var pierOpen = true

    Marker {
        id = "golden-gate-bridge"
        position = (37.8199, -122.4783)
        icon = DefaultMarkerIcon(fillColor = "#dc2626", label = "1")
        onClick {
            if (bridgeOpen) { bridgeOpen = false } else { bridgeOpen = true }
        }
    }
    Marker {
        id = "coit-tower"
        position = (37.8024, -122.4058)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "2")
        onClick {
            if (towerOpen) { towerOpen = false } else { towerOpen = true }
        }
    }
    Marker {
        id = "pier-39"
        position = (37.8087, -122.4098)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "3")
        onClick {
            if (pierOpen) { pierOpen = false } else { pierOpen = true }
        }
    }

    onMapClick {
        bridgeOpen = false
        towerOpen = false
        pierOpen = false
    }

    if (bridgeOpen) {
        InfoBubble {
            marker = "golden-gate-bridge"
            content { **Golden Gate Bridge** }
        }
    }
    if (towerOpen) {
        InfoBubble {
            marker = "coit-tower"
            content { **Coit Tower** }
        }
    }
    if (pierOpen) {
        InfoBubble {
            marker = "pier-39"
            content { **Pier 39** }
        }
    }
}
```
