---
title: การจัดกลุ่มหมุด
description: โหลดที่ทำการไปรษณีย์ 24,526 แห่งทั่วญี่ปุ่นจากไฟล์ CSV หมุดที่อยู่ใกล้กันจะรวมกันและแสดงเป็นจำนวน เมื่อซูมเข้าก็จะแยกออก
category: extension
order: 6
---

ติดตั้ง `hugo-marker-clustering` แล้วจะใช้ `MarkerClusterGroup` ได้
หมุดที่อยู่ข้างในจะถูกรวมกลุ่มกับหมุดที่อยู่ใกล้กันบนหน้าจอ กดที่กลุ่มแล้วแผนที่จะซูมเข้า

ในที่นี้โหลดที่ทำการไปรษณีย์ 24,526 แห่งทั่วญี่ปุ่นจากไฟล์ CSV ที่วางไว้ข้าง ๆ (`post-offices.csv`)
การเขียน `Marker { … }` ทีละอันสำหรับจำนวนขนาดนี้ไม่สมเหตุสมผล จึงระบุไฟล์ด้วย `Markers { source = … }`
กดที่ที่ทำการไปรษณีย์แล้วชื่อและที่อยู่ของแถวนั้นจะแสดงในบับเบิล

ไอคอนของกลุ่มกำหนดได้ด้วย `clusterIcons` ถ้าเรียง `ClusterIcon(minCount, icon)` ไว้
จะใช้ `icon` ของอันที่ `minCount` มากที่สุดซึ่งจำนวนหมุดมีมากกว่าหรือเท่ากับค่านั้น และจำนวนจะซ้อนอยู่บนไอคอนเป็นป้ายกำกับ
ในที่นี้เปลี่ยนภาพโดยแบ่งที่ 3 รายการ 10 รายการ และ 50 รายการ

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-marker-clustering"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("./cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("./cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("./cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "./post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## โหลดจากไฟล์

`Markers` เทียบได้กับ `Markers(states)` ของ Android แต่ละรายการในไฟล์ที่เขียนไว้ใน `source` จะกลายเป็นหมุด 1 อัน
พร็อพเพอร์ตีอย่าง `icon` และ `onClick` จะใส่ให้หมุดทั้งหมดที่โหลดมา

| ไฟล์ | ตำแหน่ง | สิ่งที่อยู่ใน `extra` |
| --- | --- | --- |
| GeoJSON (`.geojson`) | พิกัดของจุด (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | คอลัมน์ `latitude`, `longitude` (ใช้ `lat`, `lng` / `lon` ก็ได้) | คอลัมน์อื่น ๆ (แถวแรกคือชื่อคอลัมน์) |
| JSON (`.json`) | อาร์เรย์ของออบเจกต์ ใช้ชื่อรายการเดียวกับ CSV | รายการอื่น ๆ |

ถ้ามีรายการชื่อ `id` (สำหรับ GeoJSON คือ `id` ของฟีเจอร์) ค่านั้นจะเป็น id ของหมุด
แถวที่ไม่มีตำแหน่งจะถูกข้ามไป

ค่าที่โหลดมาจะอยู่ใน `extra` ของหมุด ถ้าใส่หมุดที่ถูกกดไว้ใน `var` ก็จะอ่านในบับเบิลได้แบบ `{{ selected.extra.name }}`
`Marker` ที่เขียนเองก็ใส่ค่าได้แบบเดียวกันด้วย `extra { … }`

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

ข้อมูล: ที่ตั้งของที่ทำการไปรษณีย์ของ Japan Post
