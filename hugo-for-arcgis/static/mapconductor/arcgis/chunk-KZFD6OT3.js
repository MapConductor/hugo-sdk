import{a as l}from"./chunk-A7BW4R2M.js";import{a as p}from"./chunk-CDSVA4D7.js";import{a as i}from"./chunk-S7RLYPRD.js";import{a as r}from"./chunk-V2KMZWAI.js";import{a as o}from"./chunk-UFVR4UFU.js";import{a as s}from"./chunk-3TB76LGV.js";var a=class extends r{};function n(){let e=new i;e.include(p);let t=e.fragment;return t.uniforms.add(new o("splatOutputDepth",m=>m.splatDepth)),t.include(l),t.main.add(s`vec4 splatDepth = texture(splatOutputDepth, uv);
float depth = decodeRGBToNormalizedDepth(splatDepth.xyz);
if(splatDepth.a < 1.0) {
discard;
}
gl_FragDepth = depth;`),e}var g=Object.freeze(Object.defineProperty({__proto__:null,GaussianSplatDepthCompositionPassParameters:a,build:n},Symbol.toStringTag,{value:"Module"}));export{a,n as b,g as c};
