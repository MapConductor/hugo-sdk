---
title: बबल में Markdown लिखें
description: शीर्षक, विवरण, रेटिंग (★), लिंक और इमेज को Markdown में लिखा गया बबल।
category: bubble
order: 2
---

बबल के `content { … }` के अंदर Markdown होता है। शीर्षक, ज़ोर (बोल्ड), सूची, लिंक और इमेज इस्तेमाल कर सकते हैं।
इमेज का सापेक्ष पथ इस दस्तावेज़ की जगह से हल होता है, और पेज की दूसरी इमेज की तरह ही ऑप्टिमाइज़ किया जाता है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7950, -122.4700), zoom = 13)

    var selected = "golden-gate-park"

    Marker {
        id = "golden-gate-park"
        position = (37.7694, -122.4862)
        icon = DefaultMarkerIcon(fillColor = "#16a34a", label = "🌲")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                ### Golden Gate Park

                <img src="./golden-gate-park.png" height="88" alt="Golden Gate Park">

                पूर्व से पश्चिम 5 km लंबा शहरी पार्क। इसमें संग्रहालय और वनस्पति उद्यान हैं।

                **रेटिंग** ★★★★☆ (4.6)

                - खुला: 1870
                - [आधिकारिक वेबसाइट](https://goldengatepark.com/)
            }
        }
    }
}
```

## कौन-सा HTML लिख सकते हैं

मुख्य भाग में HTML भी लिख सकते हैं, पर सिर्फ़ वही टैग बचते हैं जो GitHub के README में दिखते हैं (`<br>`, `<kbd>`, `<details>` आदि)।
`style` या `onclick` जैसे एट्रिब्यूट और `<script>` हटा दिए जाते हैं। ऊपर की इमेज का आकार `<img height="88">` से तय किया गया है। सापेक्ष पथ वाले `<img>` भी Markdown इमेज की तरह ही ऑप्टिमाइज़ किए जाते हैं।
