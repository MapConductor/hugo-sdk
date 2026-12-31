## 0. तैयारी

Hugo साइट में MapConductor का मुख्य हिस्सा (`hugo-sdk`) और मैप प्रोवाइडर (MapLibre के लिए `hugo-for-maplibre`)
मॉड्यूल के रूप में जोड़ें। npm की ज़रूरत नहीं है। मैप लाइब्रेरी (`maplibre-gl`) प्रोवाइडर में शामिल है।

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

लेआउट के `<head>` में 1 पंक्ति जोड़ें। इससे ```` ```mapconductor ```` कोड ब्लॉक मैप बन जाते हैं।
जोड़े गए प्रोवाइडर और एक्सटेंशन अपने-आप लोड होते हैं, इसलिए और कुछ जोड़ने की ज़रूरत नहीं है।

```go-html-template
{{ partial "mapconductor.html" . }}
```

GeoJSON या क्लस्टरिंग जैसे एक्सटेंशन, ज़रूरत पड़ने पर `hugo-geojson` की तरह जोड़ें (हर उदाहरण के पेज पर लिखा है)।
