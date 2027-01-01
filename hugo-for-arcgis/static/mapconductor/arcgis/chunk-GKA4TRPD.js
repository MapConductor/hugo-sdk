import{a as t}from"./chunk-SNTEJV2X.js";import{a as u}from"./chunk-FQJLPIM7.js";import{a as m}from"./chunk-DAP3ZPG4.js";import{d as s}from"./chunk-AJZYXEDO.js";import{b as n}from"./chunk-ELTNJPSM.js";import{a as c}from"./chunk-RGKZSY4H.js";import{a as f}from"./chunk-S7RLYPRD.js";import{a as e}from"./chunk-3TB76LGV.js";function v(i){let o=new f,{vertex:l,fragment:r,varyings:d}=o;return o.fragment.include(s,i),o.include(u,i),n(l,i),o.attributes.add("position","vec3"),o.attributes.add("uv0","vec2"),d.add("vUV","vec2"),d.add("vpos","vec3"),l.main.add(e`vUV = uv0;
vpos = position;
gl_Position = proj * view * vec4(position, 1.0);`),r.uniforms.add(new c("size",a=>a.size)),r.uniforms.add(new t("color1",a=>a.color1)),r.uniforms.add(new t("color2",a=>a.color2)),r.include(m),r.main.add(e`vec2 uvScaled = vUV / (2.0 * size);
vec2 uv = fract(uvScaled - 0.25);
vec2 ab = clamp((abs(uv - 0.5) - 0.25) / fwidth(uvScaled), -0.5, 0.5);
float fade = smoothstep(0.25, 0.5, max(fwidth(uvScaled.x), fwidth(uvScaled.y)));
float t = mix(abs(ab.x + ab.y), 0.5, fade);
fragColor = mix(color2, color1, t);
outputColorHighlightOLID(applySlice(fragColor, vpos), fragColor.rgb);`),o}var y=Object.freeze(Object.defineProperty({__proto__:null,build:v},Symbol.toStringTag,{value:"Module"}));export{v as a,y as b};
