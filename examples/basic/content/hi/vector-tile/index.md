---
title: वेक्टर टाइल
description: MapLibre की स्टाइल (style.json) से वेक्टर टाइलें बनाता है। डेटा सीधे PMTiles फ़ाइल से पढ़ा जाता है।
category: extension
order: 8
---

`VectorTileLayer` MapLibre की स्टाइल (`style.json`) के अनुसार, मैप के ऊपर वेक्टर टाइलें बनाता है।
स्टाइल इस दस्तावेज़ के बगल में रखी फ़ाइल (`florence.style.json`) है; रंग और रेखा की मोटाई वहीं तय होती है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

डेटा Protomaps द्वारा प्रकाशित फ़्लोरेंस का मैप (PMTiles) है, और स्टाइल के अंदर `pmtiles://` के बाद उसकी जगह लिखी गई है। टाइल सर्वर की ज़रूरत नहीं है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "./florence.style.json"
    }
}
```

स्टाइल के `sources` इस तरह लिखे गए हैं।

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

डेटा: © OpenStreetMap contributors (Protomaps)।
