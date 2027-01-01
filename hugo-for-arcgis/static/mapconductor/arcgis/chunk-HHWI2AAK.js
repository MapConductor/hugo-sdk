import{b as F}from"./chunk-MI6VGRBC.js";import{a as b}from"./chunk-5GB2UER2.js";import{k as C}from"./chunk-LRDEVOBR.js";import{a as T}from"./chunk-VT6LU2FV.js";import{b as c}from"./chunk-DPDITQ2U.js";import{a as U}from"./chunk-VAX6CDPD.js";import{a as S}from"./chunk-G64CDSRX.js";import{a as w}from"./chunk-2PTJJN7O.js";import{a as y}from"./chunk-ARWYQ3SF.js";import{a as E}from"./chunk-UFVR4UFU.js";import{a as h}from"./chunk-AWPBUZDX.js";import{a as r}from"./chunk-3TB76LGV.js";import{a as v}from"./chunk-BJBJFRYX.js";import{b as g}from"./chunk-HIZDTUJO.js";function V(e,t){switch(t.textureCoordinateType){case 1:e.attributes.add("uv0","vec2"),e.varyings.add("vuv0","vec2"),e.vertex.code.add(r`void forwardTextureCoordinates() { vuv0 = uv0; }`);return;case 2:e.attributes.add("uv0","vec2"),e.attributes.add("uvRegion","vec4"),e.varyings.add("vuv0","vec2"),e.varyings.add("vuvRegion","vec4"),e.vertex.code.add(r`void forwardTextureCoordinates() {
vuv0 = uv0;
vuvRegion = uvRegion;
}`);return;default:t.textureCoordinateType;case 0:e.vertex.code.add(r`void forwardTextureCoordinates() {}`);return;case 3:return}}function R(e){e.fragment.code.add(r`vec4 textureAtlasLookup(sampler2D tex, vec2 textureCoordinates, vec4 atlasRegion) {
vec2 atlasScale = atlasRegion.zw - atlasRegion.xy;
vec2 uvAtlas = fract(textureCoordinates) * atlasScale + atlasRegion.xy;
float maxdUV = 0.125;
vec2 dUVdx = clamp(dFdx(textureCoordinates), -maxdUV, maxdUV) * atlasScale;
vec2 dUVdy = clamp(dFdy(textureCoordinates), -maxdUV, maxdUV) * atlasScale;
return textureGrad(tex, uvAtlas, dUVdx, dUVdy);
}`)}function A(e,t){let{textureCoordinateType:a}=t;if(a===0||a===3)return;e.include(V,t);let s=a===2;s&&e.include(R),e.fragment.code.add(r`
    vec4 textureLookup(sampler2D tex, vec2 uv) {
      return ${s?"textureAtlasLookup(tex, uv, vuvRegion)":"texture(tex, uv)"};
    }
  `)}var se=1,d=class extends T{constructor(){super(...arguments),this.emissionSource=0}};v([c({count:8})],d.prototype,"emissionSource",void 0),v([c()],d.prototype,"hasEmissiveTextureTransform",void 0);function re(e,t){let{hasEmission:a,emissionSource:s,hasEmissiveTextureTransform:l,bindType:n}=t;if(!C(t.output)||!a)return;let o=e.fragment;if(o.include(y),s===0){o.code.add("vec4 getEmissions(vec3 symbolColor) { return vec4(0.0);}");return}let u=s===3||s===4||s===5;u&&(e.include(A,t),o.uniforms.add(n===1?new E("texEmission",i=>i.textureEmissive):new w("texEmission",i=>i.textureEmissive)));let x=s===2||u;if(x&&o.uniforms.add(n===1?new U("emissiveBaseColor",i=>i.emissiveBaseColor):new S("emissiveBaseColor",i=>i.emissiveBaseColor)),k(t)){let i=m=>g(m??0,0,F);o.uniforms.add(n===1?new h("emissiveStrength",m=>i(m.emissiveStrength)):new b("emissiveStrength",m=>i(m.emissiveStrength)))}let f=s===7,p=s===5,D=s===1||s===6||f;o.code.add(r`vec4 getEmissions(vec3 symbolColor) {
vec4 emissions =`),x?p?o.code.add("emissiveSource < 0.5 ? vec4(emissiveBaseColor, 1.0): vec4(linearizeGamma(symbolColor), 1.0)"):o.code.add("vec4(emissiveBaseColor, 1.0)"):D?f?o.code.add("emissiveSource < 0.5 ? vec4(0.0): vec4(linearizeGamma(symbolColor), 1.0)"):o.code.add("vec4(linearizeGamma(symbolColor), 1.0)"):o.code.add("vec4(0.0)"),o.code.add(";"),u&&(p?o.code.add(r`
        if(emissiveSource < 0.5) {
          vec4 emissiveFromTex = textureLookup(texEmission, ${l?"emissiveUV":"vuv0"});
          emissions *= vec4(linearizeGamma(emissiveFromTex.rgb), emissiveFromTex.a);
        }
      `):o.code.add(`vec4 emissiveFromTex = textureLookup(texEmission, ${l?"emissiveUV":"vuv0"});
         emissions *= vec4(linearizeGamma(emissiveFromTex.rgb), emissiveFromTex.a);`),o.code.add("emissions.a = emissions.rgb == vec3(0.0) ? 0.0: emissions.a;")),o.code.add(`
      emissions.rgb *= emissiveStrength;
      return emissions;
    }
  `)}function k({emissionSource:e}){return e===0||e===1||e===2||e===3}export{V as a,A as b,se as c,d,re as e,k as f};
