---
title: "แผนที่ Azure Maps"
description: "เปลี่ยนผู้ให้บริการแผนที่เป็น Azure Maps เปลี่ยนแค่ชื่อมุมมองแผนที่และดีไซน์ ส่วนข้างในเขียนเหมือนเดิม"
category: provider
order: 8
---

เมื่อเพิ่มโมดูล `hugo-for-azuremaps` ก็จะใช้ `AzureMapsMapView` ได้ มาร์กเกอร์ บับเบิล และสิ่งอื่นๆ ในแผนที่เขียนเหมือนกับ MapLibre

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-azuremaps"
```

แผนที่ของ Azure Maps ต้องใช้ API key อย่าเขียน key ลงใน Markdown แต่ให้ส่งผ่านตัวแปรสภาพแวดล้อม `HUGO_PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY` ตอน build (หรือเขียนไว้ใน `params.mapconductor.env` ของ `hugo.toml`)
key จะถูกเขียนลงในหน้าเว็บและส่งไปถึงเบราว์เซอร์ จึงควรจำกัดให้ใช้ได้เฉพาะโดเมนของตัวเอง

```sh
# อย่าเก็บ key ไว้ใน repository
HUGO_PUBLIC_AZURE_MAPS_SUBSCRIPTION_KEY=… hugo
```

```mapconductor {show-code=true}
AzureMapsMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = AzureMapsDesign.Road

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
