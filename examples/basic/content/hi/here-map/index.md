---
title: "HERE के मैप"
description: "मैप प्रोवाइडर को HERE में बदलें। सिर्फ़ मैप व्यू का नाम और डिज़ाइन बदलता है; अंदर का लिखने का तरीका वही रहता है।"
category: provider
order: 4
---

`hugo-for-here` मॉड्यूल जोड़ने पर `HereMapView` इस्तेमाल कर सकते हैं। मार्कर, बबल और मैप के अंदर बाकी सब कुछ MapLibre की तरह ही लिखा जाता है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-here"
```

HERE के मैप के लिए API key चाहिए। key को Markdown में न लिखें: build करते समय उसे environment variable `HUGO_PUBLIC_HERE_API_KEY` से दें (या `hugo.toml` के `params.mapconductor.env` में लिखें)।
key पेज में लिखी जाती है और ब्राउज़र तक पहुँचती है, इसलिए उसे अपने डोमेन तक सीमित रखें।

```sh
# key को repository में न रखें
HUGO_PUBLIC_HERE_API_KEY=… hugo
```

```mapconductor {show-code=true}
HereMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = HereMapDesign.NormalDay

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

HERE Maps API for JavaScript मैप दिखाते समय HERE के CDN से लोड होता है।
