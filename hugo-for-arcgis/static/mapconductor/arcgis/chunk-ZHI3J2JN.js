import{a as U}from"./chunk-TLZ5BXQ2.js";import{a as I}from"./chunk-N7GGMD2W.js";import{b}from"./chunk-SRON2AVE.js";import{a as V,b as w}from"./chunk-KNO6R4L3.js";import{a as T}from"./chunk-JYHTZEV4.js";import{k as h}from"./chunk-LRDEVOBR.js";import{a as g}from"./chunk-UFVR4UFU.js";import{a as O}from"./chunk-AWPBUZDX.js";import{a as x}from"./chunk-ZS7V4QV6.js";import{a as c}from"./chunk-3TB76LGV.js";import{a as C}from"./chunk-LNAMPR4P.js";import{o as p,p as y,r as f}from"./chunk-RFKSBM2O.js";var s=class extends x{constructor(e,i,l){super(e,"vec4",2,(t,r,n)=>t.setUniform4fv(e,i(r,n),l))}};function X(o,e){let{vertex:i,fragment:l}=o;i.uniforms.add(new s("overlayTexOffset",(t,r)=>S(e.spherical,t,r)),new s("overlayTexScale",(t,r)=>H(e.spherical,t,r))),l.uniforms.add(new s("overlayTexOffset",(t,r)=>S(e.spherical,t,r)),new s("overlayTexScale",(t,r)=>H(e.spherical,t,r))),l.constants.add("overlayOpacity","float",1),l.uniforms.add(new g("ovColorTex",(t,r)=>A(t,r,e.isGround===!0))),P(o,e)}function A(o,e,i){let l=M(o,e,i);return l==null?null:e.overlay?.getTexture(l)}function M(o,e,i){return o.identifier===0?h(e.output)?!o.occludedGround||e.overlay?.allSourcesOccluders?D(i):4:e.output===3||e.output===4?D(i):e.output===11?5:null:o.identifier===2?2:null}function D(o){return+!o}function Y(o,e){let{vertex:i,fragment:l}=o;i.uniforms.add(new m("overlayTexOffset"),new m("overlayTexScale")),l.uniforms.add(new O("overlayOpacity",t=>t.overlayOpacity)),e.output!==10&&l.uniforms.add(new g("ovColorTex",(t,r)=>r.overlay?.getTexture(t.overlayContent))),P(o,e)}function Z(o,e){switch(o){case 0:case 1:case 2:return e.slot===9&&!e.overlay?.allSourcesOccluders?4:0;case 3:case 4:return 0;case 10:return 2;case 5:case 7:case 8:case 9:return null;case 11:return 5}return null}function P(o,e){let{hasWater:i,output:l}=e;i&&o.include(b,e);let{vertex:t,fragment:r,varyings:n}=o;n.add("vtcOverlay","vec4");let u=l===10;t.code.add(c`void setOverlayVTC(in vec2 uv) {
vtcOverlay = vec4(uv, uv) * overlayTexScale + overlayTexOffset;
}`),r.code.add(c`bool isValid(vec2 uv, vec2 dxdy) {
return (uv.x >= 0.0 + dxdy.x) && (uv.x <= 1.0 - dxdy.x) && (uv.y >= 0.0 + dxdy.y) && (uv.y <= 1.0 - dxdy.y);
}
vec4 getOverlayColor(sampler2D ov0Tex, vec4 texCoords) {
vec4 color0 = texture(ov0Tex, vec2(texCoords.x * 0.5, texCoords.y));
vec4 color1 = texture(ov0Tex, vec2(texCoords.z * 0.5 + 0.5, texCoords.w));
bool isValid0 = isValid(texCoords.xy, fwidth(texCoords.xy));
bool isValid1 = isValid(texCoords.zw, vec2(0.0, 0.0));
return mix(color1 * float(isValid1), color0, float(isValid0));
}`),u?r.uniforms.add(new U("overlayHighlightTexture",(v,d)=>d.overlay?.getTexture(2))).code.add(c`uvec2 getAllOverlayHighlightValuesEncoded(vec4 texCoords) {
vec2 uvInner = texCoords.xy;
vec2 uvOuter = texCoords.zw;
bool isValidInner = isValid(uvInner, fwidth(uvInner));
bool isValidOuter = isValid(uvOuter, vec2(0.0, 0.0));
vec2 texelCoordInner = uvInner * vec2(0.5, 1.0);
vec2 texelCoordOuter = uvOuter * vec2(0.5, 1.0) + vec2(0.5,0.0);
vec2 texDim =  vec2(textureSize(overlayHighlightTexture, 0));
uvec2 texelValueInner = texelFetch(overlayHighlightTexture, ivec2(texelCoordInner * texDim), 0).rg;
uvec2 texelValueOuter = texelFetch(overlayHighlightTexture, ivec2(texelCoordOuter * texDim), 0).rg;
return
isValidInner ? texelValueInner :
isValidOuter ? texelValueOuter :
uvec2(0);
}
uvec2 getAllOverlayHighlightValuesEncoded() {
return getAllOverlayHighlightValuesEncoded(vtcOverlay);
}`):(r.include(I),r.code.add(c`vec4 getCombinedOverlayColor(vec4 texCoords) {
return overlayOpacity * getOverlayColor(ovColorTex, texCoords);
}
vec4 getCombinedOverlayColor() {
return getCombinedOverlayColor(vtcOverlay);
}
vec4 compositeOverlayUnpremultiplied(vec4 baseColorUnpremultiplied, vec4 overlayColorPremultiplied) {
vec4 colorPremultiplied = blendColorsPremultiplied(
overlayColorPremultiplied,
vec4(baseColorUnpremultiplied.rgb * baseColorUnpremultiplied.a, baseColorUnpremultiplied.a)
);
return colorPremultiplied.a > 0.0
? vec4(colorPremultiplied.rgb / colorPremultiplied.a, colorPremultiplied.a)
: vec4(0.0);
}`),r.code.add(c`vec4 getOverlayColorTexel(vec4 texCoords) {
vec2 texDim =  vec2(textureSize(ovColorTex, 0));
vec4 color0 = texelFetch(ovColorTex, ivec2(vec2(texCoords.x * 0.5, texCoords.y) * texDim), 0);
vec4 color1 = texelFetch(ovColorTex, ivec2(vec2(texCoords.z * 0.5 + 0.5, texCoords.w) * texDim), 0);
bool isValid0 = isValid(texCoords.xy, fwidth(texCoords.xy));
bool isValid1 = isValid(texCoords.zw, vec2(0.0, 0.0));
return mix(color1 * float(isValid1), color0, float(isValid0));
}
vec4 getOverlayColorTexel() {
return getOverlayColorTexel(vtcOverlay);
}`)),i&&r.uniforms.add(V,w).code.add(c`vec4 getOverlayWaterColor(vec4 maskInput, vec4 colorInput, vec3 vposEyeDir,
float shadow, vec3 localUp, mat3 tbn, vec3 position, vec3 positionWorld) {
vec3 n = normalize(tbn *  (2.0 * maskInput.rgb - vec3(1.0)));
vec3 v = vposEyeDir;
vec3 final = getWaterColor(n, v, mainLightDirection, colorInput.rgb, mainLightIntensity, localUp, 1.0 - shadow, maskInput.w, position, positionWorld);
return vec4(final, colorInput.w);
}`)}function F(o,e){return o.overlay?.overlays[e]?.extent}function S(o,e,i){let l=z,t=o&&!e.useENUForGlobalOverlayUV,r=t?0:e.toMapSpace[0],n=t?0:e.toMapSpace[1],u=(v,d)=>{let a=F(i,d);f(a)&&(l[v+0]=(r-a[0])/p(a),l[v+1]=(n-a[1])/y(a))};return u(0,0),u(2,1),l}function H(o,e,i){let l=z,t=o&&!e.useENUForGlobalOverlayUV,r=t?1:e.toMapSpace[2],n=t?1:e.toMapSpace[3],u=(v,d)=>{let a=F(i,d);f(a)&&(l[v+0]=r/p(a),l[v+1]=n/y(a))};return u(0,0),u(2,1),l}var z=C(),m=class extends x{constructor(e){super(e,"vec4")}};function re(o,e){e.output===10&&(o.include(T,e),o.fragment.code.add(c`
    void calculateOcclusionAndOutputHighlight(uvec2 highlightToAdd) {
      uint levelBits = readLevelBits(highlightToAdd, highlightLevel);
      if ((levelBits & 1u) == 0u) discard;
      outputHighlight(isHighlightOccluded());
    }
  `))}export{s as a,X as b,Y as c,Z as d,re as e};
