---
title: พื้นฐานของ GeoJSON
description: โหลดไฟล์ GeoJSON ที่วางไว้ข้างเอกสาร แล้ววาดรูปหลายเหลี่ยมที่มีรู
category: extension
order: 1
---

ติดตั้ง `hugo-geojson` แล้วจะใช้ `GeoJSONLayer` ได้ นอกจากเพิ่มโมดูลใน hugo.toml แล้ว ไม่ต้องเขียนอะไรเพิ่ม
ใส่ไฟล์ GeoJSON ไว้ใน `source` พาธแบบสัมพัทธ์จะอ้างอิงจากตำแหน่งของเอกสารนี้
ในที่นี้จะวาดรูปหลายเหลี่ยมของดูไบที่มีรู 2 รู (`./dubai.geojson`)

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geojson"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (25.255377, 55.3089185), zoom = 13)

    GeoJSONLayer {
        source = "./dubai.geojson"
        fillColor = "#3bb2d07f"
        strokeColor = "#1d7082"
        strokeWidth = 2
    }
}
```

สองหลักสุดท้ายของสี `"#rrggbbaa"` คือความทึบ (`7f` คือโปร่งแสงประมาณครึ่งหนึ่ง)
