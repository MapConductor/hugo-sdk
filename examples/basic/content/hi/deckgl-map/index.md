---
title: "deck.gl के मैप"
description: "मैप प्रोवाइडर को deck.gl में बदलें। सिर्फ़ मैप व्यू का नाम और डिज़ाइन बदलता है; अंदर का लिखने का तरीका वही रहता है।"
category: provider
order: 12
---

`hugo-for-deckgl` मॉड्यूल जोड़ने पर `DeckGLMapView` इस्तेमाल कर सकते हैं। मार्कर, बबल और मैप के अंदर बाकी सब कुछ MapLibre की तरह ही लिखा जाता है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-deckgl"
```

```mapconductor {show-code=true}
DeckGLMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = DeckGLDesign.Standard

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "स")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **टोक्यो स्टेशन** }
        }
    }
}
```
