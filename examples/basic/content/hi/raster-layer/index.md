---
title: रास्टर लेयर
description: जापान भू-स्थानिक सूचना प्राधिकरण (GSI) की मैप टाइलें मैप पर चढ़ाकर, एट्रिब्यूशन जोड़ता है।
category: layer
order: 1
---

`RasterLayer` के `source` में टाइल URL का टेम्पलेट (`{z}/{x}/{y}`) लिखें।
`attributionRules` में लिखा स्रोत, मैप के नीचे दाईं ओर के एट्रिब्यूशन में दिखता है। टेक्स्ट 1 पंक्ति का Markdown होता है, और उसमें लिंक इस्तेमाल कर सकते हैं।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "स्रोत: [जापान भू-स्थानिक सूचना प्राधिकरण (GSI)](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

`opacity` से नीचे का मैप झलकने दिया जा सकता है। यहाँ यह 0.8 है।
