---
title: พื้นฐานของบับเบิล
description: ใส่บับเบิลที่มีแค่ข้อความให้หมุด เปิดอยู่ตั้งแต่แรก เปิดด้วยหมุด และปิดด้วยแผนที่
category: bubble
order: 1
---

วางหมุด 1 อันที่ซานฟรานซิสโก แล้วใส่บับเบิลที่มีแค่ข้อความ บับเบิลจะเปิดอยู่ตั้งแต่แรก
ถ้าตั้งค่าเริ่มต้นของ `var selected` เป็น `id` ของหมุด (สตริง) บับเบิลจะอยู่ในสถานะเปิดตั้งแต่แรก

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
            content { ซานฟรานซิสโก - The Golden Gate City }
        }
    }
}
```

- กดที่หมุดแล้วบับเบิลจะเปิด
- กดที่อื่นบนแผนที่แล้วบับเบิลจะปิด

## วิธีอ่านโค้ด

โค้ดใต้แผนที่คือโค้ดบล็อกของ Markdown ที่ใช้เขียนแผนที่นี้

- `var selected` คือค่าที่จำไว้ว่าบับเบิลของหมุดไหนเปิดอยู่ เมื่อค่าเปลี่ยน แผนที่จะถูกวาดใหม่
- `onClick { marker -> selected = marker }` ใส่หมุดที่ถูกกด และ `onMapClick { selected = null }` ทำให้ว่าง
- `InfoBubble` ที่อยู่ใน `if (selected != null)` จะแสดงบนแผนที่เฉพาะตอนที่ `selected` ไม่ว่าง
