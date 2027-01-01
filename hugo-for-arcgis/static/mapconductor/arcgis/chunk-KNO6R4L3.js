import{a as n}from"./chunk-CSHXCJ3L.js";import{a as t}from"./chunk-3TB76LGV.js";var a=new n("mainLightDirection",i=>i.lighting.mainLight.direction),o=new n("mainLightIntensity",i=>i.lighting.mainLight.intensity);function d(i){i.uniforms.add(a,o),i.code.add(t`vec3 applyShading(vec3 shadingNormal, float shadow) {
float dotVal = clamp(dot(shadingNormal, mainLightDirection), 0.0, 1.0);
return mainLightIntensity * ((1.0 - shadow) * dotVal);
}`)}export{a,o as b,d as c};
