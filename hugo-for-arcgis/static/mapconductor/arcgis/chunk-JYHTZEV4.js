import{a as n}from"./chunk-54FBYH33.js";import{a as c}from"./chunk-55JULZQW.js";import{a as s}from"./chunk-CZ7BFL73.js";import{a as o}from"./chunk-ZS7V4QV6.js";import{a as g}from"./chunk-3TB76LGV.js";var d=class extends o{constructor(t,i){super(t,"ivec2",0,(l,r)=>l.setUniform2iv(t,i(r)))}};var u=class extends o{constructor(t,i){super(t,"usampler2D",0,(l,r)=>l.bindTexture(t,i(r)))}};function B(h,t){let{fragment:i}=h,{output:l,draped:r,hasHighlightMixTexture:a}=t;if(l!==10){i.code.add(g`void calculateOcclusionAndOutputHighlight() {}`);return}i.uniforms.add(new c("highlightLevel",e=>e.highlightLevel??0),new d("highlightMixOrigin",e=>e.highlightMixOrigin)),h.outputs.add("fragHighlight","uvec2",0),h.include(n),a?i.uniforms.add(new u("highlightMixTexture",e=>e.highlightMixTexture)).code.add(g`uvec2 getAccumulatedHighlight() {
return texelFetch(highlightMixTexture, ivec2(gl_FragCoord.xy) - highlightMixOrigin, 0).rg;
}
void outputHighlight(bool occluded) {
if (highlightLevel == 0) {
uint bits = occluded ? 3u : 1u;
fragHighlight = uvec2(bits, 0);
} else {
int ll = (highlightLevel & 3) << 1;
int li = (highlightLevel >> 2) & 3;
uint bits;
if (occluded) {
bits = 3u << ll;
} else {
bits = 1u << ll;
}
uvec2 combinedHighlight = getAccumulatedHighlight();
combinedHighlight[li] |= bits;
fragHighlight = combinedHighlight;
}
}`):i.code.add(g`void outputHighlight(bool occluded) {
uint bits = occluded ? 3u : 1u;
fragHighlight = uvec2(bits, 0);
}`),r?i.code.add(g`bool isHighlightOccluded() {
return false;
}`):i.uniforms.add(new s("depthTexture",e=>e.mainDepth)).code.add(g`bool isHighlightOccluded() {
float sceneDepth = texelFetch(depthTexture, ivec2(gl_FragCoord.xy), 0).x;
return gl_FragCoord.z > sceneDepth + 5e-7;
}`),i.code.add(g`void calculateOcclusionAndOutputHighlight() {
outputHighlight(isHighlightOccluded());
}`)}export{B as a};
