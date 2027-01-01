import{a as o}from"./chunk-3TB76LGV.js";function c(l){l.code.add(o`
    vec4 quantizeGlobalIlluminationColor(vec4 color) {
      vec4 clampedColor = clamp(color, vec4(0.0), vec4(1.0));
      return floor(clampedColor * ${o.float(255)} + 0.5) * ${o.float(1/255)};
    }
  `)}export{c as a};
