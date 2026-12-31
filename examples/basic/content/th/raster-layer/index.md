---
title: เลเยอร์แรสเตอร์
description: ซ้อนไทล์แผนที่ของสถาบันข้อมูลภูมิสารสนเทศแห่งญี่ปุ่น (GSI) บนแผนที่ และใส่การระบุแหล่งที่มา
category: layer
order: 1
---

ใน `source` ของ `RasterLayer` ให้เขียนแม่แบบ URL ของไทล์ (`{z}/{x}/{y}`)
แหล่งที่มาที่เขียนไว้ใน `attributionRules` จะเรียงอยู่ในการระบุแหล่งที่มาที่มุมขวาล่างของแผนที่ ข้อความเป็น Markdown หนึ่งบรรทัดและใช้ลิงก์ได้

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.3606, 138.7274), zoom = 11)

    RasterLayer {
        source = RasterLayerSource.UrlTemplate(
            template = "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png",
            tileSize = 256,
            maxZoom = 18,
            attributionRules = [
                AttributionRule(attribution = "ที่มา: [GSI ญี่ปุ่น](https://maps.gsi.go.jp/development/ichiran.html)"),
            ],
        )
        opacity = 0.8
    }
}
```

ใช้ `opacity` ทำให้มองทะลุเห็นแผนที่ด้านล่างได้ ในที่นี้ตั้งไว้ที่ 0.8
