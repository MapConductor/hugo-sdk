import{a as p}from"./chunk-MHLVQ3YG.js";import{f as n}from"./chunk-Q5FTDFC6.js";import{a as l}from"./chunk-7D3UZVPC.js";import{a as d}from"./chunk-RGKZSY4H.js";import{a as s}from"./chunk-2MMGECSC.js";import{a as m}from"./chunk-CDSVA4D7.js";import{a as c}from"./chunk-S7RLYPRD.js";import{a as i}from"./chunk-V2KMZWAI.js";import{a as o}from"./chunk-UFVR4UFU.js";import{a as t}from"./chunk-3TB76LGV.js";var a=class extends i{constructor(){super(...arguments),this.depthTextureSize=[0,0],this.cellSize=1,this.reduced=!1}};function u(){let e=new c;return e.include(m),e.fragment.include(s),e.fragment.uniforms.add(new o("mainDepthTexture",r=>r.depthTexture),new d("screenSize",r=>r.depthTextureSize),new l("fullWidth",r=>r.cellSize),new p("reduced",r=>r.reduced),n),e.fragment.code.add(t`float normalizedDepthFromTexture(sampler2D depthTexture, ivec2 coords) {
if (reduced) {
return texelFetch(depthTexture, coords, 0).r;
}
vec2 depthUv = (vec2(coords) + vec2(0.5)) / screenSize;
float depth = -linearDepthFromTexture(depthTexture, depthUv);
return depth != nearFar.x && depth != nearFar.y ? (depth - nearFar.x) / (nearFar.y - nearFar.x) : 1.0;
}`),e.fragment.main.add(t`ivec2 textureSizePx = ivec2(screenSize);
ivec2 cellStart = ivec2(gl_FragCoord.xy) * fullWidth;
ivec2 cellEnd = min(cellStart + ivec2(fullWidth), textureSizePx);
float minDepth = 1.0;
for (int y = cellStart.y; y < cellEnd.y; ++y) {
for (int x = cellStart.x; x < cellEnd.x; ++x) {
minDepth = min(minDepth, normalizedDepthFromTexture(mainDepthTexture, ivec2(x, y)));
}
}
fragColor = vec4(minDepth, 0.0, 0.0, 1.0);`),e}var y=Object.freeze(Object.defineProperty({__proto__:null,NavigationDepthPassParameters:a,build:u},Symbol.toStringTag,{value:"Module"}));export{a,u as b,y as c};
