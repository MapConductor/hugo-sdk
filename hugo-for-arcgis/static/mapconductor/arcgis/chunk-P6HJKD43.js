import{a as s}from"./chunk-CZ7BFL73.js";import{a as n}from"./chunk-CDSVA4D7.js";import{a as i}from"./chunk-S7RLYPRD.js";import{a as o}from"./chunk-V2KMZWAI.js";import{a as m}from"./chunk-UFVR4UFU.js";import{a}from"./chunk-3TB76LGV.js";var t=class extends o{};function l(){let e=new i;return e.include(n),e.fragment.uniforms.add(new m("colorTexture",r=>r.color),new s("depthTexture",r=>r.mainDepth)),e.fragment.main.add(a`float depthSample = texture(depthTexture, uv).r;
if (depthSample != 1.0 ) {
fragColor = vec4(0);
return;
}
fragColor = texture(colorTexture, uv);`),e}var g=Object.freeze(Object.defineProperty({__proto__:null,AtmosphereCompositingPassParameters:t,build:l},Symbol.toStringTag,{value:"Module"}));export{t as a,l as b,g as c};
