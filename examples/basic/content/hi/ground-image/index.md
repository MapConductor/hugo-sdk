---
title: ज़मीन पर इमेज चिपकाएँ
description: 2 कोने (दक्षिण-पश्चिम और उत्तर-पूर्व) तय करके, हवाई तस्वीर को ज़मीन पर चिपकाता है।
category: layer
order: 2
---

`GroundImage` इमेज को मैप पर एक आयत (`bounds`) में चिपकाता है। `imageUrl` का सापेक्ष पथ इस दस्तावेज़ की जगह से हल होता है।
यहाँ एस्वातिनी विश्वविद्यालय की हवाई तस्वीर चिपकाई गई है, और उसके किनारे को रेखा से घेरा गया है।

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "./university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
