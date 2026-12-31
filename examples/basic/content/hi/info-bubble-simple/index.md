---
title: बबल की मूल बातें
description: मार्कर पर सिर्फ़ टेक्स्ट वाला बबल लगाता है। यह शुरू से खुला रहता है, मार्कर से खुलता है और मैप से बंद होता है।
category: bubble
order: 1
---

सैन फ़्रांसिस्को में 1 मार्कर रखकर, उस पर सिर्फ़ टेक्स्ट वाला बबल लगाया गया है। बबल शुरू से खुला होता है।
`var selected` का शुरुआती मान मार्कर का `id` (स्ट्रिंग) रखने पर, बबल शुरू से खुली अवस्था में होता है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (37.7749, -122.4194), zoom = 10)

    var selected = "simple-text-bubble"

    ResetButton {}

    Marker {
        id = "simple-text-bubble"
        position = (37.7749, -122.4194)
        icon = DefaultMarkerIcon(fillColor = "#2563eb", label = "SF", labelTextColor = Color.White)
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { सैन फ़्रांसिस्को - The Golden Gate City }
        }
    }
}
```

- मार्कर पर क्लिक करने पर बबल खुलता है।
- मैप की किसी और जगह क्लिक करने पर बंद हो जाता है।

## कोड कैसे पढ़ें

मैप के नीचे का कोड वही Markdown कोड ब्लॉक है जिससे यह मैप लिखा गया है।

- `var selected` वह मान है जो याद रखता है कि किस मार्कर का बबल खुला है। मान बदलने पर मैप फिर से बनता है।
- `onClick { marker -> selected = marker }` से क्लिक किया गया मार्कर रखा जाता है, और `onMapClick { selected = null }` से खाली किया जाता है।
- `if (selected != null)` के अंदर का `InfoBubble` तभी तक मैप पर दिखता है जब तक `selected` खाली नहीं है।
