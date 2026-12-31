---
title: เขียน Markdown ในบับเบิล
description: บับเบิลที่เขียนหัวข้อ คำอธิบาย คะแนน (★) ลิงก์ และรูปภาพด้วย Markdown
category: bubble
order: 2
---

ข้างใน `content { … }` ของบับเบิลคือ Markdown ใช้หัวข้อ ตัวเน้น รายการ ลิงก์ และรูปภาพได้
พาธแบบสัมพัทธ์ของรูปภาพจะอ้างอิงจากตำแหน่งของเอกสารนี้ และจะถูกปรับให้เหมาะสม (optimize) เหมือนรูปภาพอื่นในหน้า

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

                สวนสาธารณะในเมืองที่ยาว 5 km จากตะวันออกถึงตะวันตก มีพิพิธภัณฑ์ศิลปะและสวนพฤกษศาสตร์

                **คะแนน** ★★★★☆ (4.6)

                - เปิด: ปี 1870
                - [เว็บไซต์ทางการ](https://goldengatepark.com/)
            }
        }
    }
}
```

## HTML ที่เขียนได้

ในข้อความจะเขียน HTML ก็ได้ แต่จะผ่านได้เฉพาะแท็กที่แสดงใน README ของ GitHub (เช่น `<br>`, `<kbd>`, `<details>`)
แอตทริบิวต์อย่าง `style` หรือ `onclick` และ `<script>` จะถูกลบออก รูปภาพด้านบนกำหนดขนาดด้วย `<img height="88">` ส่วน `<img>` ที่ใช้พาธแบบสัมพัทธ์ก็จะถูกปรับให้เหมาะสมเหมือนรูปภาพของ Markdown
