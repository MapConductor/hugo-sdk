## 0. 準備

Hugo のサイトに、MapConductor の本体（`hugo-sdk`）と地図のプロバイダ（MapLibre なら `hugo-for-maplibre`）を
モジュールとして入れます。npm は要りません。地図のライブラリ（`maplibre-gl`）はプロバイダに入っています。

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

レイアウトの `<head>` に 1 行足します。これで ```` ```mapconductor ```` のコードブロックが地図になります。
入れたプロバイダや拡張は自動で読み込まれるので、ほかに書き足すものはありません。

```go-html-template
{{ partial "mapconductor.html" . }}
```

GeoJSON やクラスタリングなどの拡張は、使うときに `hugo-geojson` のように足します（各サンプルのページに書いてあります）。
