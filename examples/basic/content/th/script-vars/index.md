---
title: เขียน var จากสคริปต์
description: เขียนทับ var ของแผนที่จากสคริปต์ของหน้าเพื่อให้รถบัสวิ่ง กดที่รถบัสแล้วจะหยุด
category: script
order: 2
---

`var` ของบล็อกอ่านและเขียนจากสคริปต์ของหน้าได้ด้วย `getMapScript("id ของแผนที่").vars` (ในสคริปต์ที่ทำงานก่อนแผนที่เริ่มทำงาน ใช้ `await whenMapScript("id ของแผนที่")`)
เมื่อเขียนค่า บล็อกจะถูกประเมินใหม่และแผนที่จะถูกวาดใหม่ ใช้เมื่อต้องการให้แผนที่เปลี่ยนไปตามเวลาหรือข้อมูลภายนอก

ในที่นี้สคริปต์จะเขียน `busAt` ทุก 0.2 วินาที เพื่อให้รถบัสวิ่งครบหนึ่งรอบ กดที่รถบัสแล้ว `running` จะสลับค่าและรถบัสจะหยุด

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

หัวใจของสคริปต์ (`script.ts`) คือ 3 บรรทัดนี้

```ts
const { vars } = await whenMapScript('bus-map');
setInterval(() => {
  if (vars.running) vars.busAt = positionAt(performance.now());
}, 200);
```

`positionAt` หาตำแหน่งระหว่างป้ายจอดจากเวลา (การคำนวณเป็นหน้าที่ของสคริปต์ ใน DSL ไม่ได้ใส่การคำนวณไว้)
