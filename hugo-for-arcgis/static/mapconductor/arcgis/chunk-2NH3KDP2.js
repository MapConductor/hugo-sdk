import{f as d}from"./chunk-Q5FTDFC6.js";import{a as p}from"./chunk-2MMGECSC.js";import{a as c}from"./chunk-CDSVA4D7.js";import{a as u}from"./chunk-S7RLYPRD.js";import{a as l}from"./chunk-V2KMZWAI.js";import{a as f}from"./chunk-UFVR4UFU.js";import{a as t}from"./chunk-AWPBUZDX.js";import{a as e,b as m}from"./chunk-3TB76LGV.js";function g(o){o.code.add(e`const float MAX_RGBA_FLOAT =
255.0 / 256.0 +
255.0 / 256.0 / 256.0 +
255.0 / 256.0 / 256.0 / 256.0 +
255.0 / 256.0 / 256.0 / 256.0 / 256.0;
const vec4 FIXED_POINT_FACTORS = vec4(1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0);
vec4 floatToRgba(const float value) {
float valueInValidDomain = clamp(value, 0.0, MAX_RGBA_FLOAT);
vec4 fixedPointU8 = floor(fract(valueInValidDomain * FIXED_POINT_FACTORS) * 256.0);
const float toU8AsFloat = 1.0 / 255.0;
return fixedPointU8 * toU8AsFloat;
}`),o.code.add(e`const vec4 RGBA_TO_FLOAT_FACTORS = vec4(
255.0 / (256.0),
255.0 / (256.0 * 256.0),
255.0 / (256.0 * 256.0 * 256.0),
255.0 / (256.0 * 256.0 * 256.0 * 256.0)
);
float rgbaToFloat(vec4 rgba) {
return dot(rgba, RGBA_TO_FLOAT_FACTORS);
}`)}var n=class extends l{constructor(){super(...arguments),this.opacity=1,this.mipmapLevel=0}};function F(o){let a=new u,{blendEmissive:i,mode:v}=o;a.include(c),a.fragment.uniforms.add(new f("tex",({texture:r})=>r));let s=v===3;return s?(a.fragment.include(p),a.fragment.include(g),a.fragment.uniforms.add(d)):a.fragment.uniforms.add(new t("opacity",r=>r.opacity),new t("level",({mipmapLevel:r})=>r)),i&&(a.outputs.add("fragColor","vec4",0),a.outputs.add("fragEmission","vec4",1)),a.fragment.main.add(e`
    ${s?e`
          float normalizedLinearDepth = (-linearDepthFromTexture(tex, uv) - nearFar[0]) / (nearFar[1] - nearFar[0]);
          fragColor = floatToRgba(normalizedLinearDepth);`:e`fragColor = textureLod(tex, uv, level) * opacity;`}
    ${m(i,"fragEmission = vec4(0.0, 0.0, 0.0, fragColor.a);")}`),a}var S=Object.freeze(Object.defineProperty({__proto__:null,CompositingPassParameters:n,build:F},Symbol.toStringTag,{value:"Module"}));export{n as a,F as b,S as c};
