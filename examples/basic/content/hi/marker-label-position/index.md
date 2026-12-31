---
title: मार्कर लेबल की जगह
description: DefaultMarkerIcon के labelPosition से लेबल को पिन के ऊपर, नीचे, बाएँ या दाएँ रखें।
category: marker
order: 2
---

`DefaultMarkerIcon` का `labelPosition` लेबल की जगह को `"क्षैतिज ऊर्ध्वाधर"` के 2 शब्दों में बताता है।
क्षैतिज `left` / `center` / `right` होता है, और ऊर्ध्वाधर `top` / `center` / `bottom`।
शिंशू विश्वविद्यालय (मात्सुमोतो) के आसपास 9 तरह की जगहें दिखाई गई हैं।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.2526, 137.9828), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker { position = (36.2566, 137.9758); icon = DefaultMarkerIcon(label = "left top", labelPosition = "left top") }
    Marker { position = (36.2566, 137.9828); icon = DefaultMarkerIcon(label = "center top", labelPosition = "center top") }
    Marker { position = (36.2566, 137.9898); icon = DefaultMarkerIcon(label = "right top", labelPosition = "right top") }
    Marker { position = (36.2526, 137.9758); icon = DefaultMarkerIcon(label = "left center", labelPosition = "left center") }
    Marker { position = (36.2526, 137.9828); icon = DefaultMarkerIcon(label = "शि", labelPosition = "center center") }
    Marker { position = (36.2526, 137.9898); icon = DefaultMarkerIcon(label = "right center", labelPosition = "right center") }
    Marker { position = (36.2486, 137.9758); icon = DefaultMarkerIcon(label = "left bottom", labelPosition = "left bottom") }
    Marker { position = (36.2486, 137.9828); icon = DefaultMarkerIcon(label = "center bottom", labelPosition = "center bottom") }
    Marker { position = (36.2486, 137.9898); icon = DefaultMarkerIcon(label = "right bottom", labelPosition = "right bottom") }
}
```

सिर्फ़ `"center center"` (डिफ़ॉल्ट) में लेबल पिन के अंदर आता है। अंदर आने वाले अक्षर लगभग 1–2 ही रखें।
