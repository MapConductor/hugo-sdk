---
title: Marker clustering
description: Loads all 24,526 post offices in Japan from a CSV file. Nearby markers are grouped and shown as a count, and they split apart as you zoom in.
category: extension
order: 6
---

Install `hugo-marker-clustering` to use `MarkerClusterGroup`.
The markers inside it that are close together on screen are grouped. Click a group to zoom in.

Here all 24,526 post offices in Japan are loaded from a CSV file placed next to this page (`post-offices.csv`).
Writing that many one by one as `Marker { … }` isn't practical, so `Markers { source = … }` names the file.
Click a post office to show the name and address from its row in a bubble.

The groups' icons are set with `clusterIcons`. List `ClusterIcon(minCount, icon)` entries, and
the `icon` of the one with the largest `minCount` that the number of markers reaches is used, with the count laid over it as a label.
Here the image changes at 3, 10 and 50 markers.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-marker-clustering"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 11)
    mapDesign = MapLibreDesign.OsmBrightJa

    var selected = null

    MarkerClusterGroup {
        clusterRadiusPx = 60
        clusterIcons = [
            ClusterIcon(minCount = 3, icon = ImageIcon("./cluster-s.png", iconSize = 36.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 10, icon = ImageIcon("./cluster-m.png", iconSize = 44.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
            ClusterIcon(minCount = 50, icon = ImageIcon("./cluster-l.png", iconSize = 52.dp, anchor = Offset(0.5, 0.5), labelTextColor = Color.White)),
        ]
        Markers {
            source = "./post-offices.csv"
            onClick { marker -> selected = marker }
        }
    }

    onMapClick { selected = null }

    if (selected != null) {
        InfoBubble {
            marker = selected
            content {
                **{{ selected.extra.name }}**

                {{ selected.extra.address }}
            }
        }
    }
}
```

## Loading from a file

`Markers` corresponds to Android's `Markers(states)`. Each entry in the file written in `source` becomes one marker.
Properties such as `icon`, and `onClick`, apply to every loaded marker.

| File | Position | What goes into `extra` |
| --- | --- | --- |
| GeoJSON (`.geojson`) | Coordinates of points (`Point`, `MultiPoint`) | `properties` |
| CSV (`.csv`) | The `latitude` and `longitude` columns (`lat` and `lng` / `lon` also work) | The other columns (the first row holds the column names) |
| JSON (`.json`) | An array of objects, with fields named as in CSV | The other fields |

If there is a field called `id` (for GeoJSON, the feature's `id`), it becomes the marker's id.
Rows without a position are skipped.

The loaded values go into the marker's `extra`. Put the clicked marker into a `var`, and the bubble can read them as `{{ selected.extra.name }}` and so on.
A `Marker` written by hand can hold values the same way with `extra { … }`.

```kotlin
Marker {
    position = (35.680562, 139.769381)
    extra {
        name = "八重洲地下街郵便局"
        address = "八重洲2-1"
    }
    onClick { marker -> selected = marker }
}
```

Data: post office locations from Japan Post.
