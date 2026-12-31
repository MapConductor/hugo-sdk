---
title: स्क्रिप्ट से var लिखें
description: मैप के var को पेज की स्क्रिप्ट से बदलकर बस चलाता है। बस पर क्लिक करने पर वह रुक जाती है।
category: script
order: 2
---

ब्लॉक के `var` को पेज की स्क्रिप्ट से `getMapScript("मैप का id").vars` के ज़रिए पढ़ और लिख सकते हैं (मैप चलने से पहले चलने वाली स्क्रिप्ट में `await whenMapScript("मैप का id")`)।
लिखने पर ब्लॉक फिर से evaluate होता है और मैप फिर से बनता है। समय या बाहरी डेटा के अनुसार मैप को बदलना हो, तब इसका इस्तेमाल करें।

यहाँ स्क्रिप्ट हर 0.2 सेकंड में `busAt` लिखती है और बस को पूरा चक्कर लगवाती है। बस पर क्लिक करने पर `running` बदलता है और बस रुक जाती है।

```mapconductor {show-code=true}
MapLibreMapView {
    id = "bus-map"
    cameraPosition = MapCameraPosition(position = (35.6735, 139.7713), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var busAt = (35.6812, 139.7671)
    var running = true

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707), (35.6702, 139.7796), (35.6812, 139.7671)]
        strokeColor = "#f59e0b"
        strokeWidth = 4.dp
    }

    Marker {
        id = "bus"
        position = busAt
        icon = DefaultMarkerIcon(fillColor = "#f59e0b", label = "🚌")
        onClick {
            if (running) { running = false } else { running = true }
        }
    }
}
```

स्क्रिप्ट (`script.ts`) का मुख्य हिस्सा ये 3 पंक्तियाँ हैं।

```ts
const { vars } = await whenMapScript('bus-map');
setInterval(() => {
  if (vars.running) vars.busAt = positionAt(performance.now());
}, 200);
```

`positionAt` समय से, स्टॉप के बीच की जगह निकालता है (गणना स्क्रिप्ट का काम है; DSL में कोई गणना नहीं रखी गई है)।
