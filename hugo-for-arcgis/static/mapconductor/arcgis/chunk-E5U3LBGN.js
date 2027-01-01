import{a as u}from"./chunk-TMICADDS.js";import{a as b}from"./chunk-FQJLPIM7.js";import{a as g}from"./chunk-DAP3ZPG4.js";import{d as c}from"./chunk-AJZYXEDO.js";import{b as v}from"./chunk-ELTNJPSM.js";import{a as C}from"./chunk-S7RLYPRD.js";import{a as p}from"./chunk-V2KMZWAI.js";import{a as f}from"./chunk-UFVR4UFU.js";import{a as m}from"./chunk-AWPBUZDX.js";import{a as e,b as i}from"./chunk-3TB76LGV.js";var t=class extends p{};function y(r){let o=new C,{vertex:s,fragment:n,varyings:l}=o,{output:x,perspectiveInterpolation:d,emissionDimmingPass:P}=r;return v(s,r),o.include(u),o.fragment.include(c,r),o.fragment.code.add(e`void outputObjectAndLayerIdColor() {
    ${i(x===11,"fragColor = vec4(0, 0, 0, 1);")}
    }`),o.include(b,r),o.attributes.add("position","vec3"),o.attributes.add("uv0","vec2"),d&&o.attributes.add("perspectiveDivide","float"),s.main.add(e`
    vpos = position;
    vTexCoord = uv0;
    gl_Position = transformPosition(proj, view, vpos);
    ${i(d,"gl_Position *= perspectiveDivide;")}`),l.add("vpos","vec3",{invariant:!0}),l.add("vTexCoord","vec2"),n.include(g),n.uniforms.add(new m("opacity",a=>a.opacity),new f("tex",a=>a.texture)).main.add(e`
    discardBySlice(vpos);
    vec4 finalColor = texture(tex, vTexCoord) * opacity;
    ${i(P,"if (finalColor.a > 0.0) { finalColor.rgb /= finalColor.a; }")}
    outputColorHighlightOLID(applySlice(finalColor, vpos), finalColor.rgb);`),o}var $=Object.freeze(Object.defineProperty({__proto__:null,ImageMaterialPassParameters:t,build:y},Symbol.toStringTag,{value:"Module"}));export{t as a,y as b,$ as c};
