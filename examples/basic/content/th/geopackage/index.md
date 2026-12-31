---
title: GeoPackage
description: จากไฟล์ .gpkg ไฟล์เดียว แสดงไทล์ภาพถ่ายทางอากาศ ซ้อนกับฟีเจอร์อย่างอาคาร ถนน และทางรถไฟ กดที่ฟีเจอร์แล้วจะแสดงแอตทริบิวต์ของฟีเจอร์นั้น
category: extension
order: 7
---

GeoPackage (`.gpkg`) เป็นรูปแบบที่รวมไทล์แผนที่และฟีเจอร์ (อาคาร ถนน ฯลฯ) ไว้ในไฟล์เดียว
ไม่ต้องเตรียมเซิร์ฟเวอร์ แค่วางไฟล์ไว้ก็แสดงบนแผนที่ได้ เบราว์เซอร์จะไม่อ่านทั้งไฟล์ แต่อ่านเฉพาะส่วนที่จำเป็นสำหรับบริเวณที่มองเห็นอยู่

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-geopackage"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

`tokyo-station.gpkg` ของหน้านี้ (ประมาณ 4 MB) มีข้อมูล 2 ประเภทของบริเวณรอบสถานีโตเกียว

- `tokyo_station`: ไทล์ภาพถ่ายทางอากาศ แสดงด้วย `GeoPackageRasterLayer`
- `building` `road` `railway` `waterarea` `label`: ฟีเจอร์ แสดงด้วย `VectorTileLayer` โดยใส่สไตล์ที่กำหนดสีและความหนาของเส้น (`features.style.json`)

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.6812, 139.7671), zoom = 16)

    var picked = null
    var clickedAt = null

    GeoPackageRasterLayer {
        url = "./tokyo-station.gpkg"
        table = "tokyo_station"
        attribution = "ที่มา: [GSI ญี่ปุ่น](https://maps.gsi.go.jp/development/ichiran.html)"
    }

    VectorTileLayer {
        style = "./features.style.json"
        zIndex = 1
        onClick { feature, position ->
            picked = feature
            clickedAt = position
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ picked.sourceLayer }}** (id {{ picked.id }})

                รหัสประเภท {{ picked.properties.ftCode }} · {{ picked.properties.knj }}
            }
        }
    }
}
```

กดที่อาคาร ถนน หรือทางรถไฟ แล้วจะแสดงชื่อตารางของฟีเจอร์นั้น (`feature.sourceLayer`) และแอตทริบิวต์ (`feature.properties`) ในบับเบิล
ถ้าเป็นชื่อสถานที่ (`label`) ชื่อจะอยู่ใน `knj` กดที่ที่ไม่มีอะไรแล้วบับเบิลจะปิด

ฟีเจอร์ที่ถูกกดจะค้นหาโดยใช้ดัชนี (R-tree) ภายใน GeoPackage และอ่านเฉพาะบริเวณรอบจุดที่กด
ไม่มีการอ่านทั้งไฟล์ใหม่ ฟีเจอร์ที่กดได้คือฟีเจอร์ในตารางของ GeoPackage ที่วาดด้วยสไตล์ และจะเลือกฟีเจอร์ที่วาดอยู่ด้านบน

## สไตล์ของฟีเจอร์

`features.style.json` เป็นสไตล์ของ MapLibre ตำแหน่งของข้อมูลเขียนต่อจาก `geopackage://` ถ้าเป็นไฟล์ที่อยู่ข้างเอกสารนี้ เขียนเริ่มจาก `./` ได้

```json
"sources": {
  "gpkg": { "type": "vector", "url": "geopackage://./tokyo-station.gpkg" }
},
"layers": [
  { "id": "building-0", "type": "fill", "source": "gpkg", "source-layer": "building",
    "paint": { "fill-color": "#f59e0b", "fill-opacity": 0.45 } }
]
```

ใน `source-layer` ให้เขียนชื่อตารางของ GeoPackage (เช่น `building`)

GeoPackage ก็เหมาะเมื่อต้องการแสดงข้อมูลจำนวนมาก แม้ไฟล์จะมีขนาดหลายร้อย MB ก็อ่านเฉพาะส่วนที่จำเป็นสำหรับบริเวณที่มองเห็นอยู่ จึงแสดงผลได้ทันทีที่เปิดหน้า (ถ้าเรียงฟีเจอร์ในไฟล์ตามตำแหน่งที่ใกล้กัน จะเร็วขึ้น)

ข้อมูล: สร้างโดยดัดแปลงจากข้อมูลของสถาบันข้อมูลภูมิสารสนเทศแห่งญี่ปุ่น (GSI) (ภาพถ่ายทางอากาศแบบไร้รอยต่อ, การทดลองให้บริการเวกเตอร์ไทล์)
