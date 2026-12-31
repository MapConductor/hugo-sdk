---
title: เวกเตอร์ไทล์
description: วาดเวกเตอร์ไทล์ด้วยสไตล์ของ MapLibre (style.json) ข้อมูลอ่านจากไฟล์ PMTiles โดยตรง
category: extension
order: 8
---

`VectorTileLayer` จะวาดเวกเตอร์ไทล์บนแผนที่ตามสไตล์ของ MapLibre (`style.json`)
สไตล์คือไฟล์ที่วางไว้ข้างเอกสารนี้ (`florence.style.json`) สีและความหนาของเส้นกำหนดไว้ในไฟล์นั้น

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-vectortile"
```

ข้อมูลคือแผนที่ฟลอเรนซ์ (PMTiles) ที่ Protomaps เผยแพร่ ในสไตล์เขียนตำแหน่งของข้อมูลต่อจาก `pmtiles://` ไม่ต้องใช้ไทล์เซิร์ฟเวอร์

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (43.7696, 11.2558), zoom = 14)

    VectorTileLayer {
        style = "./florence.style.json"
    }
}
```

`sources` ของสไตล์เขียนไว้ดังนี้

```json
"sources": {
  "protomaps": {
    "type": "vector",
    "url": "pmtiles://https://pmtiles.io/protomaps(vector)ODbL_firenze.pmtiles"
  }
}
```

ข้อมูล: © OpenStreetMap contributors (Protomaps)
