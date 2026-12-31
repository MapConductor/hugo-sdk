---
title: GeoJSON की मूल बातें
description: दस्तावेज़ के बगल में रखी GeoJSON फ़ाइल पढ़कर, छेद वाला पॉलीगॉन बनाता है।
category: extension
order: 1
---

`hugo-geojson` इंस्टॉल करने पर `GeoJSONLayer` इस्तेमाल कर सकते हैं। hugo.toml में मॉड्यूल जोड़ने के अलावा, और कुछ जोड़ने की ज़रूरत नहीं है।
`source` में GeoJSON फ़ाइल लिखें। सापेक्ष पथ इस दस्तावेज़ की जगह से हल होता है।
यहाँ दुबई का 2 छेद वाला पॉलीगॉन (`./dubai.geojson`) बनाया गया है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geojson"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "./dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

रंग `"#rrggbbaa"` के आख़िरी 2 अंक अपारदर्शिता हैं (`7f` से लगभग आधा पारदर्शी)।
