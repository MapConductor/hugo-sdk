---
title: KML
description: क्योटो के हिगाशियामा में घूमने का मैप। KML फ़ाइल के फ़ोल्डर, स्टाइल और गुण-डेटा को वैसे ही इस्तेमाल करके बनाया गया है।
category: extension
order: 3
---

`hugo-kml` इंस्टॉल करने पर `KMLLayer` इस्तेमाल कर सकते हैं। लिखने का तरीका `GeoJSONLayer` जैसा ही है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-kml"
```

इस मैप के KML (`higashiyama.kml`) में क्योटो के हिगाशियामा के मंदिर-तीर्थ, पैदल रास्ते, पार्क और देखने लायक जगहें हैं (जगह और आकार अनुमानित हैं)।
रंग और रेखा की मोटाई के लिए KML में लिखी स्टाइल ही वैसे इस्तेमाल होती है।

- `<Folder>` से इन्हें "मंदिर-तीर्थ", "पैदल रास्ते", "पार्क" और "देखने लायक जगहें" में बाँटा गया है।
- `<Style>` और `<StyleMap>` से परिसर, पैदल रास्ते और देखने लायक जगहों को उनके प्रकार के अनुसार अलग-अलग रंगा गया है।
- कियोमिज़ु-देरा के परिसर के 2 अलग-अलग हिस्सों को 1 फ़ीचर (`<MultiGeometry>`) बनाया गया है। किसी पर भी क्लिक करें, वह कियोमिज़ु-देरा ही है।
- मारुयामा पार्क में तालाब वाले हिस्से को छेद (`<innerBoundaryIs>`) बनाया गया है। तालाब पर क्लिक करने से पार्क नहीं चुना जाता।
- हर फ़ीचर में `<ExtendedData>` से प्रकार (`kind`) और विवरण (`note`) रखा गया है।
- KML में नाम या विवरण को हर भाषा के लिए अलग रखने की कोई व्यवस्था नहीं है। इसलिए अंग्रेज़ी को `<ExtendedData>` के अलग आइटम (`name_en` / `kind_en` / `note_en`) में रखा गया है।
  आकार एक ही फ़ाइल में रहते हैं, और यह पेज `{{ place.name_en }}` की तरह अंग्रेज़ी आइटम पढ़ता है।

किसी फ़ीचर पर क्लिक करने पर उसका नाम और गुण बबल में दिखते हैं।
क्लिक किए गए फ़ीचर के `feature.properties` (KML के `<name>` और `<ExtendedData>`) को `var` में रखकर, बबल के अंदर `{{ place.name_en }}` की तरह पढ़ा गया है।
हर फ़ीचर के लिए अलग बबल लिखने की ज़रूरत नहीं है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "./higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
