---
title: Mapa de calor
description: Convierte 120 oficinas de correos alrededor de la estación de Tokio en un mapa de calor coloreado según la densidad de puntos.
category: extension
order: 5
---

Al instalar `hugo-heatmap` puedes usar `HeatmapOverlay`. Dentro pones `HeatmapPoints`
y en `states` enumeras los puntos (`HeatmapPointState`). Si escribes `weight`, ese es el peso del punto (el valor predeterminado es 1).
También puedes escribir los puntos uno por uno con `HeatmapPoint { position = … }`.

```toml
# hugo.toml
[[module.imports]]
  path = "github.com/MapConductor/hugo-sdk/hugo-heatmap"
```

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (35.681, 139.767), zoom = 13)
    mapDesign = MapLibreDesign.MapTilerTonerJa

    HeatmapOverlay {
        radiusPx = 40
        opacity = 0.8
        HeatmapPoints {
            states = [
                HeatmapPointState(position = (35.68056, 139.76938)),
                HeatmapPointState(position = (35.67985, 139.76477)),
                HeatmapPointState(position = (35.68377, 139.76560)),
                HeatmapPointState(position = (35.68313, 139.77029)),
                HeatmapPointState(position = (35.67765, 139.77012)),
                HeatmapPointState(position = (35.68170, 139.77270)),
                HeatmapPointState(position = (35.68535, 139.76999)),
                HeatmapPointState(position = (35.67815, 139.76180)),
                HeatmapPointState(position = (35.68632, 139.76418)),
                HeatmapPointState(position = (35.67549, 139.76982)),
                HeatmapPointState(position = (35.67493, 139.76468)),
                HeatmapPointState(position = (35.67599, 139.76127)),
                HeatmapPointState(position = (35.68786, 139.76420)),
                HeatmapPointState(position = (35.68710, 139.77254)),
                HeatmapPointState(position = (35.67335, 139.76757)),
                HeatmapPointState(position = (35.67327, 139.76499)),
                HeatmapPointState(position = (35.67624, 139.77510)),
                HeatmapPointState(position = (35.68079, 139.77720)),
                HeatmapPointState(position = (35.68611, 139.77532)),
                HeatmapPointState(position = (35.68338, 139.77738)),
                HeatmapPointState(position = (35.67254, 139.77024)),
                HeatmapPointState(position = (35.68946, 139.76306)),
                HeatmapPointState(position = (35.67868, 139.77835)),
                HeatmapPointState(position = (35.68879, 139.77402)),
                HeatmapPointState(position = (35.67129, 139.76541)),
                HeatmapPointState(position = (35.69054, 139.77196)),
                HeatmapPointState(position = (35.67329, 139.77577)),
                HeatmapPointState(position = (35.68746, 139.77724)),
                HeatmapPointState(position = (35.69124, 139.76357)),
                HeatmapPointState(position = (35.67191, 139.77388)),
                HeatmapPointState(position = (35.67056, 139.76339)),
                HeatmapPointState(position = (35.67024, 139.76941)),
                HeatmapPointState(position = (35.67221, 139.75888)),
                HeatmapPointState(position = (35.68382, 139.75382)),
                HeatmapPointState(position = (35.68277, 139.78126)),
                HeatmapPointState(position = (35.66935, 139.76446)),
                HeatmapPointState(position = (35.69049, 139.77638)),
                HeatmapPointState(position = (35.67110, 139.75766)),
                HeatmapPointState(position = (35.69335, 139.76960)),
                HeatmapPointState(position = (35.67752, 139.78232)),
                HeatmapPointState(position = (35.68574, 139.78190)),
                HeatmapPointState(position = (35.69115, 139.75688)),
                HeatmapPointState(position = (35.69351, 139.77174)),
                HeatmapPointState(position = (35.67488, 139.75260)),
                HeatmapPointState(position = (35.66932, 139.75895)),
                HeatmapPointState(position = (35.67149, 139.77901)),
                HeatmapPointState(position = (35.66729, 139.76921)),
                HeatmapPointState(position = (35.67438, 139.75193)),
                HeatmapPointState(position = (35.66707, 139.76527)),
                HeatmapPointState(position = (35.67546, 139.75107)),
                HeatmapPointState(position = (35.69140, 139.77921)),
                HeatmapPointState(position = (35.69540, 139.76577)),
                HeatmapPointState(position = (35.69015, 139.78088)),
                HeatmapPointState(position = (35.66713, 139.76124)),
                HeatmapPointState(position = (35.67467, 139.78373)),
                HeatmapPointState(position = (35.69387, 139.77713)),
                HeatmapPointState(position = (35.69631, 139.76460)),
                HeatmapPointState(position = (35.68460, 139.78554)),
                HeatmapPointState(position = (35.69543, 139.77429)),
                HeatmapPointState(position = (35.69615, 139.76207)),
                HeatmapPointState(position = (35.69521, 139.75868)),
                HeatmapPointState(position = (35.68127, 139.78640)),
                HeatmapPointState(position = (35.67935, 139.78660)),
                HeatmapPointState(position = (35.66941, 139.75334)),
                HeatmapPointState(position = (35.66510, 139.76405)),
                HeatmapPointState(position = (35.67127, 139.75124)),
                HeatmapPointState(position = (35.66537, 139.76101)),
                HeatmapPointState(position = (35.69746, 139.76890)),
                HeatmapPointState(position = (35.66633, 139.75739)),
                HeatmapPointState(position = (35.66727, 139.77868)),
                HeatmapPointState(position = (35.69135, 139.78346)),
                HeatmapPointState(position = (35.66466, 139.77332)),
                HeatmapPointState(position = (35.69793, 139.75904)),
                HeatmapPointState(position = (35.66966, 139.74933)),
                HeatmapPointState(position = (35.68982, 139.78679)),
                HeatmapPointState(position = (35.69546, 139.75243)),
                HeatmapPointState(position = (35.68515, 139.78946)),
                HeatmapPointState(position = (35.69479, 139.78263)),
                HeatmapPointState(position = (35.67148, 139.74696)),
                HeatmapPointState(position = (35.66182, 139.76746)),
                HeatmapPointState(position = (35.69972, 139.77240)),
                HeatmapPointState(position = (35.67477, 139.74432)),
                HeatmapPointState(position = (35.70020, 139.76248)),
                HeatmapPointState(position = (35.67632, 139.79057)),
                HeatmapPointState(position = (35.66457, 139.75352)),
                HeatmapPointState(position = (35.67993, 139.74268)),
                HeatmapPointState(position = (35.70068, 139.76407)),
                HeatmapPointState(position = (35.66821, 139.78576)),
                HeatmapPointState(position = (35.67878, 139.74157)),
                HeatmapPointState(position = (35.69549, 139.78565)),
                HeatmapPointState(position = (35.68499, 139.74152)),
                HeatmapPointState(position = (35.70021, 139.75479)),
                HeatmapPointState(position = (35.66288, 139.75199)),
                HeatmapPointState(position = (35.68073, 139.74000)),
                HeatmapPointState(position = (35.69990, 139.78077)),
                HeatmapPointState(position = (35.66463, 139.78560)),
                HeatmapPointState(position = (35.66493, 139.74782)),
                HeatmapPointState(position = (35.65921, 139.77363)),
                HeatmapPointState(position = (35.66188, 139.78174)),
                HeatmapPointState(position = (35.67090, 139.74213)),
                HeatmapPointState(position = (35.67907, 139.73910)),
                HeatmapPointState(position = (35.70165, 139.77915)),
                HeatmapPointState(position = (35.65971, 139.77774)),
                HeatmapPointState(position = (35.67324, 139.74021)),
                HeatmapPointState(position = (35.68635, 139.73927)),
                HeatmapPointState(position = (35.69935, 139.74932)),
                HeatmapPointState(position = (35.66690, 139.74405)),
                HeatmapPointState(position = (35.65980, 139.75402)),
                HeatmapPointState(position = (35.67041, 139.79310)),
                HeatmapPointState(position = (35.67649, 139.73816)),
                HeatmapPointState(position = (35.67641, 139.79610)),
                HeatmapPointState(position = (35.66443, 139.74543)),
                HeatmapPointState(position = (35.70521, 139.76635)),
                HeatmapPointState(position = (35.69212, 139.74035)),
                HeatmapPointState(position = (35.67304, 139.73860)),
                HeatmapPointState(position = (35.70512, 139.77279)),
                HeatmapPointState(position = (35.70433, 139.77672)),
                HeatmapPointState(position = (35.68315, 139.73668)),
                HeatmapPointState(position = (35.69313, 139.79399)),
                HeatmapPointState(position = (35.70601, 139.76341)),
            ]
        }
    }
}
```

Datos: ubicaciones de las oficinas de correos de Japan Post. Si vas a dibujar una gran cantidad de puntos, considera pasarlos en un archivo, por ejemplo GeoPackage.
