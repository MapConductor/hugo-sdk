---
title: หมุดแบบรูปภาพ
description: ใช้ ImageIcon ทำให้ไฟล์รูปภาพเป็นไอคอนของหมุด
category: marker
order: 3
---

ส่งรูปภาพที่จะใช้เป็นหมุดให้ `ImageIcon`

- รูปภาพที่วางไว้ในโฟลเดอร์เดียวกับ Markdown ให้เขียนเป็นพาธแบบสัมพัทธ์ เช่น `"./pin-red.png"` การบิลด์จะส่งออกเป็นไฟล์ของเว็บไซต์
- เขียน URL แบบ `https://` ก็ได้ ในกรณีนั้นเซิร์ฟเวอร์ของรูปภาพต้องอนุญาตการโหลดด้วย CORS
- รูปภาพจะถูกวาดเป็นสี่เหลี่ยมจัตุรัสขนาด `iconSize` รูปภาพที่สัดส่วนกว้างยาวต่างไป ให้ทำขอบว่างเป็นโปร่งใสให้เป็นสี่เหลี่ยมจัตุรัสไว้ก่อน
- `anchor` คือการระบุว่าจุดไหนของรูปภาพจะตรงกับตำแหน่งบนแผนที่ เป็นสัดส่วนต่อความกว้างและความสูงของรูปภาพ `Offset(0.5, 1.0)` คือกึ่งกลางของขอบล่าง (ปลายหมุด)
- ถ้าใส่ `label` ตัวอักษรจะซ้อนบนรูปภาพ

คลิกที่หมุดสีแดงแล้วสีจะเปลี่ยนไปตามลำดับ

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    var station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
    var color = "red"

    ResetButton {}

    Marker {
        id = "station"
        position = (35.6812, 139.7671)
        icon = station
        onClick {
            if (color == "red") {
                color = "blue"
                station = ImageIcon("./pin-blue.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else if (color == "blue") {
                color = "green"
                station = ImageIcon("./pin-green.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            } else {
                color = "red"
                station = ImageIcon("./pin-red.png", iconSize = 48.dp, anchor = Offset(0.5, 1.0))
            }
        }
    }
    Marker {
        position = (35.6852, 139.7528)
        icon = ImageIcon("./pin-blue.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "วัง", labelPosition = "center bottom")
    }
    Marker {
        position = (35.6745, 139.7700)
        icon = ImageIcon("./pin-green.png", iconSize = 40.dp, anchor = Offset(0.5, 1.0), label = "กินซะ", labelPosition = "center bottom")
    }
}
```
