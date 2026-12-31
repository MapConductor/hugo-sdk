## 0. Setup

Add MapConductor itself (`hugo-sdk`) and a map provider (for MapLibre, `hugo-for-maplibre`) to your Hugo site
as modules. You don't need npm. The map library (`maplibre-gl`) is included in the provider.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

Add one line to your layout's `<head>`. With that, ```` ```mapconductor ```` code blocks become maps.
The providers and extensions you add are loaded automatically, so there is nothing else to add.

```go-html-template
{{ partial "mapconductor.html" . }}
```

Extensions such as GeoJSON and clustering are added when you use them, like `hugo-geojson` (each sample page says which).
