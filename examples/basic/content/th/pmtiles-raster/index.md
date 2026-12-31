---
title: ไทล์ภาพของ PMTiles
description: อ่านไทล์ที่รวมไว้ในไฟล์เดียว (PMTiles) จากเซิร์ฟเวอร์โดยตรงแล้วแสดงผล
category: extension
order: 4
---

ติดตั้ง `hugo-pmtiles` แล้วจะใช้ `PMTilesRasterLayer` ได้
ใน `url` ให้เขียนไฟล์ PMTiles (URL แบบ `http(s)://` หรือพาธแบบสัมพัทธ์จากเอกสารนี้)
ไม่ต้องเตรียมไทล์เซิร์ฟเวอร์ แค่วางไฟล์ไว้ก็ซ้อนบนแผนที่ได้

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-pmtiles"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (36.5785, -118.2923), zoom = 13)

    PMTilesRasterLayer {
        url = "https://pmtiles.io/usgs-mt-whitney-8-15-webp-512.pmtiles"
        attribution = "[USGS](https://www.usgs.gov/)"
    }
}
```

แผนที่ภูมิประเทศของ USGS บริเวณภูเขาวิทนีย์ (รัฐแคลิฟอร์เนีย)
