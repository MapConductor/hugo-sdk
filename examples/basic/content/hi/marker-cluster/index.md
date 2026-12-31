---
title: मार्कर क्लस्टरिंग
description: जापान भर के 24,526 डाकघरों को CSV फ़ाइल से पढ़ता है। पास-पास के मार्कर एक साथ गिनती के रूप में दिखते हैं, और ज़ूम करने पर अलग हो जाते हैं।
category: extension
order: 6
---

`hugo-marker-clustering` इंस्टॉल करने पर `MarkerClusterGroup` इस्तेमाल कर सकते हैं।
इसके अंदर के मार्कर, स्क्रीन पर जो पास-पास हों, उन्हें एक समूह में मिला दिया जाता है। समूह पर क्लिक करने पर मैप ज़ूम होता है।

यहाँ जापान भर के 24,526 डाकघरों को बगल में रखी CSV फ़ाइल (`post-offices.csv`) से पढ़ा गया है।
इतने सारे मार्कर `Marker { … }` से एक-एक करके लिखना व्यावहारिक नहीं है, इसलिए `Markers { source = … }` से फ़ाइल का नाम दिया जाता है।
किसी डाकघर पर क्लिक करने पर उस पंक्ति का नाम और पता बबल में दिखता है।

समूह का आइकन `clusterIcons` से तय कर सकते हैं। `ClusterIcon(minCount, icon)` एक के बाद एक लिखने पर,
मार्करों की संख्या `minCount` या उससे अधिक वालों में से सबसे बड़े वाले का `icon` इस्तेमाल होता है, और संख्या लेबल के रूप में ऊपर दिखती है।
यहाँ 3, 10 और 50 की सीमा पर इमेज बदली गई है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-marker-clustering"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("./cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("./cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("./cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "./post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## फ़ाइल से पढ़ें

`Markers` Android के `Markers(states)` के बराबर है। `source` में लिखी फ़ाइल के हर रिकॉर्ड से 1 मार्कर बनता है।
`icon` जैसी प्रॉपर्टी और `onClick` पढ़े गए सभी मार्करों पर लगते हैं।

| फ़ाइल | जगह | `extra` में क्या जाता है |
| --- | --- | --- |
| GeoJSON (`.geojson`) | बिंदु (`Point`, `MultiPoint`) के निर्देशांक | `properties` |
| CSV (`.csv`) | `latitude` और `longitude` कॉलम (`lat` और `lng` / `lon` भी चलते हैं) | बाकी कॉलम (पहली पंक्ति में कॉलम के नाम) |
| JSON (`.json`) | ऑब्जेक्ट का ऐरे। CSV जैसे ही नाम वाले आइटम | बाकी आइटम |

अगर `id` नाम का आइटम (GeoJSON में फ़ीचर का `id`) हो, तो वही मार्कर का id बन जाता है।
जिन पंक्तियों में जगह नहीं है, वे छोड़ दी जाती हैं।

पढ़े गए मान मार्कर के `extra` में जाते हैं। क्लिक किए गए मार्कर को `var` में रखने पर, बबल में `{{ selected.extra.name }}` की तरह पढ़ सकते हैं।
हाथ से लिखे `Marker` में भी इसी तरह `extra { … }` से मान रख सकते हैं।

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

डेटा: Japan Post के डाकघरों की जगहें।
