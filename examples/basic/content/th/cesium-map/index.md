---
title: "แผนที่ Cesium"
description: "เปลี่ยนผู้ให้บริการแผนที่เป็น Cesium เปลี่ยนแค่ชื่อมุมมองแผนที่และดีไซน์ ส่วนข้างในเขียนเหมือนเดิม"
category: provider
order: 13
---

เมื่อเพิ่มโมดูล `hugo-for-cesium` ก็จะใช้ `CesiumMapView` ได้ มาร์กเกอร์ บับเบิล และสิ่งอื่นๆ ในแผนที่เขียนเหมือนกับ MapLibre

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-cesium"
```

```mapconductor {show-code=true}
CesiumMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = CesiumDesign.Default

    var selected = null

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "ส")
        onClick { marker -> selected = marker }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content { **สถานีโตเกียว** }
        }
    }
}
```

Workers และไฟล์อื่นๆ ของ Cesium โหลดจาก CDN ของ Cesium ในเวอร์ชันเดียวกับ Cesium ที่อยู่ในโมดูล
