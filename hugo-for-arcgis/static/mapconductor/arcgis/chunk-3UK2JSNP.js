import{a as d}from"./chunk-SNTEJV2X.js";import{a as m}from"./chunk-FQJLPIM7.js";import{a as u}from"./chunk-CBEJ6F3N.js";import{a as p}from"./chunk-DAP3ZPG4.js";import{b as s}from"./chunk-ELTNJPSM.js";import{a as f}from"./chunk-S7RLYPRD.js";import{a as n}from"./chunk-AWPBUZDX.js";import{a as l,b as g}from"./chunk-3TB76LGV.js";function v(r){let i=new f,{vertex:e,fragment:a,attributes:t,varyings:c}=i;return s(e,r),i.include(m,r),a.include(u),a.include(p),t.add("position","vec3"),t.add("uv0","vec2"),c.add("vUV","vec2"),e.main.add(l`vUV = uv0;
gl_Position = proj * view * vec4(position, 1.0);`),a.uniforms.add(new d("backgroundColor",o=>o.backgroundColor),new d("gridColor",o=>o.gridColor),new n("gridWidth",o=>o.gridWidth)).main.add(l`
    const float LINE_WIDTH = 1.0;

    vec2 uvScaled = vUV * gridWidth;
    vec2 gridUV = (fract(uvScaled + 0.5) - 0.5) / (LINE_WIDTH * fwidth(uvScaled));
    vec2 grid = (1.0 - step(0.5, gridUV)) * step(-0.5, gridUV);

    // mask aliasing along edges
    grid.x *= step(0.5, uvScaled.x) * step(uvScaled.x, gridWidth - 0.5);
    grid.y *= step(0.5, uvScaled.y) * step(uvScaled.y, gridWidth - 0.5);

    float gridFade = max(grid.x, grid.y);
    float gridAlpha = gridColor.a * gridFade;

    // premultiply alpha in output
    vec4 finalColor =
      premultiplyAlpha(backgroundColor) * (1.0 - gridAlpha) +
      premultiplyAlpha(vec4(gridColor.rgb, gridAlpha));
    ${g(r.emissionDimmingPass,"if (finalColor.a > alphaCutoff) { finalColor.rgb /= finalColor.a; }")}
    outputColorHighlightOLID(finalColor, finalColor.rgb);`),i}var I=Object.freeze(Object.defineProperty({__proto__:null,build:v},Symbol.toStringTag,{value:"Module"}));export{v as a,I as b};
