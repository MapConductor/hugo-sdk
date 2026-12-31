---
title: दुनिया के भूकंप (फ़ीचर पर क्लिक)
description: पिछले 30 दिनों में आए 4.5 या उससे अधिक तीव्रता के भूकंप। किसी बिंदु पर क्लिक करने पर उस भूकंप की तीव्रता, जगह और तारीख-समय बबल में दिखते हैं।
category: extension
order: 2
---

अमेरिकी भूवैज्ञानिक सर्वेक्षण (USGS) द्वारा प्रकाशित भूकंपों का GeoJSON मैप पर लाल बिंदुओं के रूप में बनाया गया है।
आप देख सकते हैं कि ज़्यादातर बिंदु प्रशांत महासागर को घेरने वाली प्लेटों की सीमाओं के साथ-साथ फैले हैं।

किसी बिंदु पर क्लिक करने पर उस भूकंप का डेटा `onClick` तक पहुँचता है। `feature` क्लिक किया गया भूकंप (GeoJSON का 1 रिकॉर्ड) है, और `position` क्लिक की गई जगह।
यहाँ क्लिक किए गए भूकंप को `var quake` में रखा गया है, और बबल के मुख्य भाग में `{{ quake.properties.mag }}` जैसे लिखकर उसकी सामग्री दिखाई गई है।

```mapconductor {show-code=true}
MapLibreMapView2D {
    cameraPosition = MapCameraPosition(position = (15.0, 160.0), zoom = 1.3)
    mapDesign = MapLibreDesign.MapTilerBasicJa

    var quake = null
    var clickedAt = null

    GeoJSONLayer {
        source = "./earthquakes.geojson"
        fillColor = "#dc2626cc"
        strokeColor = Color.White
        strokeWidth = 1
        pointRadius = 4
        onClick { feature, position ->
            quake = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **तीव्रता {{ quake.properties.mag }}**

                {{ quake.properties.place }}<br>
                {{ quake.properties.date }} · गहराई {{ quake.properties.depth }} km
            }
        }
    }
}
```

## बबल में मान दिखाएँ

बबल के मुख्य भाग में `{{ वेरिएबल }}` लिखने पर उस वेरिएबल का मान वहाँ आ जाता है। `.` लगाकर GeoJSON के गुण (`properties`) भी पढ़ सकते हैं।
मान बदलने पर बबल का टेक्स्ट भी बदल जाता है। गणना या फ़ंक्शन नहीं लिखे जा सकते; मान वैसा ही दिखाया जाता है।

- किसी बिंदु पर क्लिक करने पर उस भूकंप का बबल दिखता है।
- दूसरे बिंदु पर क्लिक करने पर बबल वहाँ चला जाता है, और सामग्री भी उस भूकंप की हो जाती है।
- जहाँ कोई बिंदु नहीं है वहाँ क्लिक करने पर बबल गायब हो जाता है (`onMapClick` तभी बुलाया जाता है जब कोई बिंदु न लगे)।

डेटा: [USGS Earthquake Hazards Program](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) (2026-12-30 तक के पिछले 30 दिन, M4.5 या अधिक)। पब्लिक डोमेन।
