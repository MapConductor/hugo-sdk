import{a as f}from"./chunk-M4XT2PER.js";import{a as m}from"./chunk-SNTEJV2X.js";import{a as s}from"./chunk-DAP3ZPG4.js";import{a as p}from"./chunk-CDSVA4D7.js";import{a as n}from"./chunk-S7RLYPRD.js";import{a as i}from"./chunk-V2KMZWAI.js";import{a as t}from"./chunk-UFVR4UFU.js";import{a as c}from"./chunk-AWPBUZDX.js";import{a as u}from"./chunk-3TB76LGV.js";import{a}from"./chunk-LNAMPR4P.js";var r=class extends i{constructor(){super(...arguments),this.borderColor=a()}};function g(o){let l=new n;return l.include(p),l.outputs.add("fragColor","vec4",0),l.fragment.include(s),l.fragment.uniforms.add(new t("cutVolume",e=>e.cutVolume),new t("fillVolume",e=>e.fillVolume),new t("cutFillMask",e=>e.mask),new t("sceneDepth",e=>e.sceneDepth),new t("groundDepth",e=>e.groundDepth),new c("pixelRatio",(e,h)=>h.camera.pixelRatio),new m("borderColor",e=>e.borderColor)).main.add(u`vec4 cutVolume = texture(cutVolume, uv);
vec4 fillVolume = texture(fillVolume, uv);
float sceneDepth = texture(sceneDepth, uv).r;
float groundDepth = texture(groundDepth, uv).r;
ivec2 iuv = ivec2(uv * vec2(textureSize(cutFillMask, 0)));
vec2 m0 = texelFetch(cutFillMask, iuv, 0).rg;
vec2 m1 = texelFetch(cutFillMask, iuv + ivec2(-1, 0), 0).rg;
vec2 m2 = texelFetch(cutFillMask, iuv + ivec2(1, 0), 0).rg;
vec2 m3 = texelFetch(cutFillMask, iuv + ivec2(0, -1), 0).rg;
vec2 m4 = texelFetch(cutFillMask, iuv + ivec2(0, 1), 0).rg;
float d = (
step(1.5, abs(m0.r - m1.r) + abs(m0.g - m1.g))
+ step(1.5, abs(m0.r - m2.r) + abs(m0.g - m2.g))
+ step(1.5, abs(m0.r - m3.r) + abs(m0.g - m3.g))
+ step(1.5, abs(m0.r - m4.r) + abs(m0.g - m4.g))
) * 0.25 * pixelRatio;
float visibleAgainstScene = step(groundDepth, sceneDepth);
float cutAlpha = m0.r * cutVolume.a * visibleAgainstScene;
float fillAlpha = m0.g * fillVolume.a;
float cutFillAlpha = cutAlpha + fillAlpha;
float cutFillMix = cutFillAlpha > 0.0 ? fillAlpha / cutFillAlpha : 0.0;
vec3 cutFillColor = mix(cutVolume.rgb, fillVolume.rgb, cutFillMix);
float borderAlpha = d * (0.5 + 0.5 * visibleAgainstScene);
float alpha = borderAlpha + cutFillAlpha;
float borderMix = alpha > 0.0 ? borderAlpha / alpha : 0.0;
vec3 color = mix(cutFillColor, borderColor.rgb, borderMix);
float alphaIntegral = 1.0 - (1.0 - cutAlpha) * (1.0 - fillAlpha) * (1.0 - borderAlpha);
fragColor = premultiplyAlpha(vec4(color, alphaIntegral));`),l.include(f,o),l}var S=Object.freeze(Object.defineProperty({__proto__:null,CutFillCompositionPassParameters:r,build:g},Symbol.toStringTag,{value:"Module"}));export{r as a,g as b,S as c};
