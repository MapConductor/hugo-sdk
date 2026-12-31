---
title: GeoPackage
description: एक ही .gpkg फ़ाइल से हवाई तस्वीर की टाइलें और इमारत, सड़क, रेल लाइन जैसे फ़ीचर एक के ऊपर एक दिखाता है। किसी फ़ीचर पर क्लिक करने पर उसके गुण दिखते हैं।
category: extension
order: 7
---

GeoPackage (`.gpkg`) एक फ़ॉर्मैट है जो मैप की टाइलें और फ़ीचर (इमारतें, सड़कें आदि) एक ही फ़ाइल में रखता है।
सर्वर तैयार किए बिना, सिर्फ़ फ़ाइल रख देने से मैप पर दिखा सकते हैं। ब्राउज़र पूरी फ़ाइल नहीं, सिर्फ़ दिख रही जगह के लिए ज़रूरी हिस्सा पढ़ता है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geopackage"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

इस पेज की `tokyo-station.gpkg` (लगभग 4 MB) में टोक्यो स्टेशन के आसपास के 2 तरह के डेटा हैं।

- `tokyo_station`: हवाई तस्वीर की टाइलें। इन्हें `GeoPackageRasterLayer` से दिखाया जाता है।
- `building` `road` `railway` `waterarea` `label`: फ़ीचर। इन्हें `VectorTileLayer` से, रंग और रेखा की मोटाई तय करने वाली स्टाइल (`features.style.json`) लगाकर दिखाया जाता है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "./tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "स्रोत: [जापान भू-स्थानिक सूचना प्राधिकरण (GSI)](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "./features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                प्रकार कोड {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

इमारत, सड़क या रेल लाइन पर क्लिक करने पर उस फ़ीचर की तालिका का नाम (`feature.sourceLayer`) और गुण (`feature.properties`) बबल में दिखते हैं।
जगह के नाम (`label`) में, `knj` में नाम होता है। खाली जगह पर क्लिक करने पर बबल बंद हो जाता है।

क्लिक किया गया फ़ीचर GeoPackage के अंदर के इंडेक्स (R-tree) की मदद से, सिर्फ़ क्लिक की गई जगह के आसपास का हिस्सा पढ़कर खोजा जाता है।
पूरी फ़ाइल फिर से नहीं पढ़ी जाती। सिर्फ़ उन्हीं GeoPackage तालिकाओं के फ़ीचर क्लिक किए जा सकते हैं जिन्हें स्टाइल बनाती है, और जो ऊपर बना हो वही चुना जाता है।

## फ़ीचर की स्टाइल

`features.style.json` एक MapLibre स्टाइल है। डेटा की जगह `geopackage://` के बाद लिखें। इस दस्तावेज़ के बगल की फ़ाइल हो तो `./` से लिख सकते हैं।

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

`source-layer` में GeoPackage की तालिका का नाम (`building` आदि) लिखें।

बहुत सारा डेटा दिखाना हो, तब भी GeoPackage अच्छा रहता है। सैकड़ों MB की फ़ाइल हो तो भी सिर्फ़ दिख रही जगह के लिए ज़रूरी हिस्सा पढ़ा जाता है, इसलिए पेज खोलते ही मैप दिख जाता है (फ़ाइल के अंदर फ़ीचर को पास-पास की जगहों के क्रम में रखने पर यह और तेज़ होता है)।

डेटा: जापान भू-स्थानिक सूचना प्राधिकरण (GSI) के डेटा (सीमलेस हवाई तस्वीरें, वेक्टर टाइल प्रायोगिक सेवा) को संसाधित करके बनाया गया।
