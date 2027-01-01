import{a as n}from"./chunk-NUWRHQSW.js";import{a as m}from"./chunk-3BXJVEWU.js";import{a as c}from"./chunk-V2KMZWAI.js";import{a as s}from"./chunk-3TB76LGV.js";import{e as t,h as i}from"./chunk-QWTFQRYT.js";import{a as o}from"./chunk-JJQR3F6K.js";import{f as a}from"./chunk-XIP5CAEV.js";var l=class extends c{constructor(){super(...arguments),this.localOrigin=a()}};function M(r){r.include(m),r.fragment.uniforms.add(new n("inverseViewMatrix",(p,f)=>{let e=i(u,f.camera.viewMatrix,p.localOrigin);return t(e,e)})).code.add(s`vec4 reconstructLocalPosition(vec2 coord, float linearDepth) {
vec4 cameraSpace = vec4(reconstructPosition(coord, linearDepth), 1.0);
return inverseViewMatrix * cameraSpace;
}`)}var u=o();export{l as a,M as b};
