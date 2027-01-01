import{b as D,c as y}from"./chunk-WYLCE4ZT.js";import{a as P}from"./chunk-W2CVTFCY.js";import{a as h}from"./chunk-MHLVQ3YG.js";import{a as g}from"./chunk-6PQHEI6W.js";import{a as u}from"./chunk-KNO6R4L3.js";import{a as c}from"./chunk-CMBQMVMN.js";import{a as f}from"./chunk-BACOSTZU.js";import{a as m}from"./chunk-SNTEJV2X.js";import{a as s}from"./chunk-CZ7BFL73.js";import{a as l}from"./chunk-CSHXCJ3L.js";import{a as d}from"./chunk-RGKZSY4H.js";import{a as p}from"./chunk-S7RLYPRD.js";import{a as n}from"./chunk-VAX6CDPD.js";import{a as i}from"./chunk-ARWYQ3SF.js";import{a as o}from"./chunk-AWPBUZDX.js";import{a as t}from"./chunk-3TB76LGV.js";function x(){let a=new p;a.include(P);let{fragment:r}=a;return r.include(i),r.include(g),r.include(f),r.include(y,!1),r.uniforms.add(u,new h("reduced",({reduced:e})=>e),new c("heightParameters",5,(e,v)=>D(v,e)),new d("radii",e=>e.radii),new l("cameraPosition",e=>e.camera.eye),new o("innerFadeDistance",e=>e.innerFadeDistance),new m("undergroundColor",e=>e.undergroundColor),new o("altitudeFade",e=>e.altitudeFade)).code.add(t`vec4 applyUndergroundAtmosphere(vec3 rayDir, vec3 lightDirection, vec4 fragColor) {
float rayPlanetDistance = heightParameters[3];
vec2 rayPlanetIntersect = sphereIntersect(cameraPosition, rayDir, rayPlanetDistance);
if (!((rayPlanetIntersect.x <= rayPlanetIntersect.y) && rayPlanetIntersect.y > 0.0)) {
return fragColor;
}
float lightAngle = dot(lightDirection, normalize(cameraPosition + rayDir * max(0.0, rayPlanetIntersect.x)));
float surfaceShade = max(0.0, (smoothstep(-1.0, 0.8, 2.0 * lightAngle)));
vec4 color = vec4(undergroundColor.rgb * surfaceShade, undergroundColor.a * (1.0 - altitudeFade));
float relDist = (rayPlanetIntersect.y - max(0.0, rayPlanetIntersect.x)) / innerFadeDistance;
if (relDist > 1.0) {
return color;
}
return mix(fragColor, color, smoothstep(0.0, 1.0, relDist * relDist));
}
float getGlow(float dist, float radius, float intensity) {
return pow(radius / max(dist, 1e-6), intensity);
}
vec3 getSun(vec3 rayDir, vec3 lightDir){
float scaleFract = (length(cameraPosition) - radii[0]) / scaleHeight;
float sunOpticalDepth = getOpticalDepth(cameraPosition, rayDir, max(scaleFract, 0.0));
vec3 sunTransmittance = exp(-(mix(betaCombined, betaRayleigh, 0.5)) * max(0.0, sunOpticalDepth));
float mu = clamp(dot(rayDir, lightDir), 0.0, 1.0);
float sunDisc = 256.0 * smoothstep(0.0, 128.0, clamp(getGlow(1.0 - mu, 3e-5, 3.0), 0.0, 128.0));
return normalize(sunTransmittance) * sunDisc;
}`),r.uniforms.add(new n("backgroundColor",e=>e.backgroundColor),new s("depthTexture",e=>e.mainDepth)).main.add(t`vec3 rayDir = normalize(worldRay);
float depthSample = reduced ? 1.0 : texture(depthTexture, uv).r;
if (depthSample != 1.0) {
fragColor = vec4(0.0);
return;
}
vec3 color = linearizeGamma(backgroundColor) +
raymarchAtmosphere(rayDir, mainLightDirection, -1.0) +
getSun(rayDir, mainLightDirection);
float alpha = smoothstep(0.0, mix(0.15, 0.01, heightParameters[2]), length(color));
color = tonemapACES(color);
fragColor = delinearizeGamma(vec4(color, alpha));
fragColor = applyUndergroundAtmosphere(rayDir, mainLightDirection, fragColor);`),a}var j=Object.freeze(Object.defineProperty({__proto__:null,build:x},Symbol.toStringTag,{value:"Module"}));export{x as a,j as b};
