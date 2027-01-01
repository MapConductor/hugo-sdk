import{a as h}from"./chunk-I6S5AKCE.js";import{d as i}from"./chunk-QSHAC3GC.js";import{a as o}from"./chunk-CZ7BFL73.js";import{a as r}from"./chunk-CDSVA4D7.js";import{a as d}from"./chunk-S7RLYPRD.js";import{a as t}from"./chunk-3TB76LGV.js";function u(){let a=new d;return a.include(r),a.include(h),a.outputs.add("fragShadow","float"),a.fragment.uniforms.add(new i("shadowMapHighlight",({shadowMap:e})=>e.getOutput(6)),new o("depthMap",({depth:e})=>e?.attachment)).main.add(t`fragShadow = 0.0;
vec3 uvzShadow = calculateUVZShadowFromDepth(uv, textureSize(shadowMapHighlight, 0), depthMap);
if (uvzShadow.z >= 0.0) {
fragShadow = texture(shadowMapHighlight, uvzShadow);
}`),a}var w=Object.freeze(Object.defineProperty({__proto__:null,build:u},Symbol.toStringTag,{value:"Module"}));export{u as a,w as b};
