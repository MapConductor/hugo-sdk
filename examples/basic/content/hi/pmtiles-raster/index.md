---
title: PMTiles की इमेज टाइलें
description: एक ही फ़ाइल में रखी टाइलों (PMTiles) को सर्वर से सीधे पढ़कर दिखाता है।
category: extension
order: 4
---

`hugo-pmtiles` इंस्टॉल करने पर `PMTilesRasterLayer` इस्तेमाल कर सकते हैं।
`url` में PMTiles फ़ाइल (`http(s)://` URL, या इस दस्तावेज़ से सापेक्ष पथ) लिखें।
टाइल सर्वर तैयार किए बिना, सिर्फ़ फ़ाइल रख देने से मैप पर परत चढ़ा सकते हैं।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-pmtiles"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

यह माउंट व्हिटनी (कैलिफ़ोर्निया) का USGS स्थलाकृतिक मैप है।
