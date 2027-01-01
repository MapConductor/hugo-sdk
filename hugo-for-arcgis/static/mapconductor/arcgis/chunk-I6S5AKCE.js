import{b as n}from"./chunk-QSHAC3GC.js";import{a as c}from"./chunk-DOY5YOWM.js";import{a as l}from"./chunk-3BXJVEWU.js";import{a as p}from"./chunk-2MMGECSC.js";import{a as i}from"./chunk-3TB76LGV.js";import{f as t,h as o}from"./chunk-QWTFQRYT.js";import{a as r}from"./chunk-JJQR3F6K.js";function f(e){e.fragment.include(n),e.fragment.include(p),e.include(l),e.fragment.uniforms.add(new c("inverseViewMatrix",({camera:a})=>t(d,o(d,a.viewMatrix,a.center)))).code.add(i`vec3 calculateUVZShadowAndPixelPosFromDepth(
in vec2 _uv,
ivec2 shadowMapSize,
in sampler2D _depthMap,
out vec4 currentPixelPos
) {
float depth = depthFromTexture(_depthMap, _uv);
if (depth >= 1.0 || depth <= 0.0) {
return invalidShadowmapUVZ;
}
float currentPixelDepth = linearizeDepth(depth);
currentPixelPos = vec4(reconstructPosition(gl_FragCoord.xy, currentPixelDepth), 1.0);
vec4 worldSpacePos = inverseViewMatrix * currentPixelPos;
float linearDepth = -currentPixelDepth;
return calculateUVZShadow(worldSpacePos.xyz, linearDepth, shadowMapSize);
}
vec3 calculateUVZShadowFromDepth(
in vec2 _uv,
ivec2 shadowMapSize,
in sampler2D _depthMap
) {
vec4 currentPixelPos;
return calculateUVZShadowAndPixelPosFromDepth(_uv, shadowMapSize, _depthMap, currentPixelPos);
}`)}var d=r();export{f as a};
