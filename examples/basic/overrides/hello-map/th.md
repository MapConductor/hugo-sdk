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
