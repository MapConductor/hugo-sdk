## 0. Vorbereitung

Binden Sie in Ihre Hugo-Website den Kern von MapConductor (`hugo-sdk`) und einen Kartenanbieter (für MapLibre `hugo-for-maplibre`)
als Module ein. npm ist nicht nötig. Die Kartenbibliothek (`maplibre-gl`) ist im Anbieter enthalten.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-sdk"
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-for-maplibre"
```

Fügen Sie im `<head>` des Layouts eine Zeile hinzu. Damit werden ```` ```mapconductor ````-Codeblöcke zu Karten.
Installierte Anbieter und Erweiterungen werden automatisch geladen, sonst müssen Sie nichts ergänzen.

```go-html-template
{{ partial "mapconductor.html" . }}
```

Erweiterungen wie GeoJSON oder Clustering fügen Sie bei Bedarf hinzu, etwa `hugo-geojson` (das steht auf der jeweiligen Beispielseite).
