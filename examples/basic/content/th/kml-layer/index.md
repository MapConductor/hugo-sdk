---
title: KML
description: แผนที่เดินเล่นย่านฮิงาชิยามะ เกียวโต วาดโดยใช้โฟลเดอร์ สไตล์ และข้อมูลแอตทริบิวต์ของไฟล์ KML ตามที่เป็น
category: extension
order: 3
---

ติดตั้ง `hugo-kml` แล้วจะใช้ `KMLLayer` ได้ วิธีเขียนเหมือนกับ `GeoJSONLayer`

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-kml"
```

KML ของแผนที่นี้ (`higashiyama.kml`) มีวัดและศาลเจ้า เส้นทางเดินเล่น สวนสาธารณะ และจุดชมวิวในย่านฮิงาชิยามะ เกียวโต (ตำแหน่งและรูปร่างเป็นค่าโดยประมาณ)
สีและความหนาของเส้นใช้สไตล์ที่เขียนไว้ใน KML ตามที่เป็น

- ใช้ `<Folder>` แบ่งเป็น "วัดและศาลเจ้า" "เส้นทางเดินเล่น" "สวนสาธารณะ" และ "จุดชมวิว"
- ใช้ `<Style>` และ `<StyleMap>` ระบายสีบริเวณวัด เส้นทางเดินเล่น และจุดชมวิวแยกตามประเภท
- บริเวณวัดคิโยมิสึเดระ รวมพื้นที่ 2 ส่วนที่แยกกันไว้เป็นฟีเจอร์เดียว (`<MultiGeometry>`) กดส่วนไหนก็เป็นวัดคิโยมิสึเดระ
- สวนมารุยามะ ทำส่วนที่เป็นสระน้ำเป็นรู (`<innerBoundaryIs>`) กดที่สระน้ำก็จะไม่ใช่สวนสาธารณะ
- ทุกฟีเจอร์มีประเภท (`kind`) และคำอธิบาย (`note`) ด้วย `<ExtendedData>`
- KML ไม่มีกลไกเก็บชื่อหรือคำอธิบายแยกตามภาษา จึงเก็บภาษาอังกฤษไว้ในรายการอื่นของ `<ExtendedData>` (`name_en` / `kind_en` / `note_en`)
  รูปร่างยังคงอยู่ในไฟล์เดียว และหน้านี้อ่านรายการภาษาอังกฤษเหล่านั้นแบบ `{{ place.name_en }}`

กดที่ฟีเจอร์แล้วจะแสดงชื่อและแอตทริบิวต์ของฟีเจอร์นั้นในบับเบิล
ใส่ `feature.properties` (`<name>` และ `<ExtendedData>` ของ KML) ของฟีเจอร์ที่ถูกกดไว้ใน `var` แล้วอ่านในบับเบิลแบบ `{{ place.name_en }}`
ไม่ต้องเขียนบับเบิลแยกให้แต่ละฟีเจอร์

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (34.9990, 135.7820), zoom = 15)
    mapDesign = MapLibreDesign.OsmBrightJa

    var clickedAt = null
    var place = null

    ResetButton {}

    KMLLayer {
        source = "./higashiyama.kml"
        onClick { feature, position ->
            clickedAt = position
            place = feature.properties
        }
    }

    onMapClick { clickedAt = null }

    if (clickedAt != null) {
        InfoBubble {
            position = clickedAt
            content {
                **{{ place.name_en }}** ({{ place.kind_en }})

                {{ place.note_en }}
            }
        }
    }
}
```
