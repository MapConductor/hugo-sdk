---
title: Pegar una imagen en el suelo
description: Define 2 esquinas (suroeste y noreste) y pega una fotografía aérea sobre el suelo.
category: layer
order: 2
---

`GroundImage` pega una imagen en un rectángulo (`bounds`) sobre el mapa. La ruta relativa de `imageUrl` se resuelve desde la ubicación de este documento.
Aquí se pega una fotografía aérea de la Universidad de Esuatini y se rodea su contorno con una línea.

```mapconductor {show-code=true}
MapLibreMapView {
    cameraPosition = MapCameraPosition(position = (-26.4792, 31.3062), zoom = 15)

    GroundImage {
        bounds = GeoRectBounds(southWest = (-26.484901, 31.299598), northEast = (-26.473569, 31.312881))
        imageUrl = "./university_of_eswatini.png"
        opacity = 1.0
    }

    Polyline {
        points = [(-26.473569, 31.312881), (-26.473569, 31.299598), (-26.484901, 31.299598), (-26.484901, 31.312881), (-26.473569, 31.312881)]
        strokeColor = "#ff0000"
        strokeWidth = 2.dp
    }
}
```
