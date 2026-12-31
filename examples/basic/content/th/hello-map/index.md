---
title: แผนที่แรกของคุณ
description: เขียนแผนที่ในโค้ดบล็อกของ Markdown สร้างเป็น 4 ขั้น ได้แก่ แผนที่ หมุด และบับเบิล
category: start
order: 1
---

ใน MapConductor for Hugo ถ้าเขียนโค้ดบล็อก ```` ```mapconductor ```` ไว้ใน Markdown ตรงนั้นจะกลายเป็นแผนที่
ใต้แผนที่ของแต่ละขั้นจะแสดงโค้ดบล็อกที่ใช้เขียนแผนที่นั้นไว้
ไม่ต้องเขียน JavaScript ชื่อขององค์ประกอบและพร็อพเพอร์ตีเหมือนกับ MapConductor รุ่นอื่น (Android, iOS, React) จึงใช้วิธีเขียนที่เรียนรู้มาได้ทันที

## 0. การเตรียม

ติดตั้งตัวหลักของ MapConductor (`hugo-sdk`) และผู้ให้บริการแผนที่ (ถ้าเป็น MapLibre คือ `hugo-for-maplibre`) ลงในเว็บไซต์ Hugo
เป็นโมดูล ไม่ต้องใช้ npm ไลบรารีแผนที่ (`maplibre-gl`) รวมอยู่ในผู้ให้บริการแล้ว

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

เพิ่มหนึ่งบรรทัดใน `<head>` ของเลย์เอาต์ เท่านี้โค้ดบล็อก ```` ```mapconductor ```` ก็จะกลายเป็นแผนที่
ผู้ให้บริการและส่วนเสริมที่ติดตั้งไว้จะถูกโหลดโดยอัตโนมัติ จึงไม่ต้องเขียนอะไรเพิ่ม

```go-html-template
{{ partial "mapconductor.html" . }}
```

ส่วนเสริมอย่าง GeoJSON หรือการจัดกลุ่มหมุด ให้เพิ่มเมื่อจะใช้ เช่น `hugo-geojson` (เขียนไว้ในหน้าของแต่ละตัวอย่าง)

## 1. วางแผนที่

เขียนชื่อมุมมองแผนที่ (`MapLibreMapView`) แล้วกำหนดตำแหน่งกล้องเริ่มต้นและดีไซน์ พิกัดเขียนเป็น `(ละติจูด, ลองจิจูด)`

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa
}
```

## 2. วางหมุด

เขียน `Marker` ไว้ในบล็อกของแผนที่ ใช้ `icon` เปลี่ยนสีหรือตัวอักษรของหมุดได้

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Marker {
        id = "tokyo-station"
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "ส")
    }
}
```

## 3. กดแล้วให้บับเบิลขึ้น

`var` คือค่าที่แผนที่นั้นจำไว้ (ในที่นี้คือหมุดที่ถูกเลือกอยู่)
ถ้าเปลี่ยน `var` ใน `onClick` ของหมุด แผนที่จะถูกวาดใหม่และบับเบิลจะขึ้นมา กดที่อื่นบนแผนที่แล้วบับเบิลจะหายไป
เนื้อหาในบับเบิลเขียนด้วย Markdown

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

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
            content {
                **สถานีโตเกียว**

                อาคารสถานีอิฐแดงที่เปิดใช้งานในปี 1914
            }
        }
    }
}
```

## 4. ซ้อนรูปทรง

วงกลม (`Circle`) และเส้น (`Polyline`) ก็เขียนได้แบบเดียวกัน ความยาวให้ใส่หน่วยด้วย เช่น `2.dp`

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 14)
    mapDesign = MapLibreDesign.OsmBrightJa

    Circle {
        center = (35.6812, 139.7671)
        radiusMeters = 500
        fillColor = "#e6001222"
        strokeColor = "#e60012"
        strokeWidth = 2.dp
    }

    Polyline {
        points = [(35.6812, 139.7671), (35.6717, 139.7650), (35.6654, 139.7707)]
        strokeColor = Color.Blue
        strokeWidth = 4.dp
    }

    Marker {
        position = (35.6812, 139.7671)
        icon = DefaultMarkerIcon(fillColor = "#e60012", label = "ส")
    }
}
```

วิธีเขียนทั้งหมดดูได้จากตัวอย่างต่าง ๆ ทางซ้าย และ [MAP_DSL.md](https://github.com/MapConductor/astro-sdk/blob/main/MAP_DSL.md)
