import{a as m}from"./chunk-TLFFILN7.js";import{a as s}from"./chunk-TMICADDS.js";import{a as d}from"./chunk-2DQX5VJZ.js";import{a as l}from"./chunk-SNTEJV2X.js";import{a as p}from"./chunk-FQJLPIM7.js";import{d as a}from"./chunk-AJZYXEDO.js";import{b as n}from"./chunk-ELTNJPSM.js";import{a as c}from"./chunk-S7RLYPRD.js";import{a as t}from"./chunk-3TB76LGV.js";function v(r){let o=new c,{vertex:i,fragment:e,varyings:f}=o;return o.fragment.include(a,r),o.include(s),o.include(m,r),o.include(d,r),o.include(p,r),n(i,r),o.attributes.add("position","vec3"),f.add("vpos","vec3",{invariant:!0}),i.main.add(t`vpos = position;
forwardVertexColor();
gl_Position = transformPosition(proj, view, vpos);`),r.hasVertexColors||e.uniforms.add(new l("constantColor",u=>u.color)),e.main.add(t`
    discardBySlice(vpos);
    vec4 color = ${r.hasVertexColors?"vColor":"constantColor"};
    outputColorHighlightOLID(applySlice(color, vpos), color.rgb);
  `),o}var P=Object.freeze(Object.defineProperty({__proto__:null,build:v},Symbol.toStringTag,{value:"Module"}));export{v as a,P as b};
