import{a as c}from"./chunk-F6JOFC46.js";import{a as v}from"./chunk-XW2TUNVX.js";import{b as f}from"./chunk-HHWI2AAK.js";import{a as p}from"./chunk-DPDITQ2U.js";import{a as h}from"./chunk-VAX6CDPD.js";import{a as g}from"./chunk-G64CDSRX.js";import{a as m}from"./chunk-2PTJJN7O.js";import{a as d}from"./chunk-UFVR4UFU.js";import{a as r,b as u}from"./chunk-3TB76LGV.js";var x=class extends p{constructor(){super(...arguments),this.pbrMode=0}};function D(s,a){let l=a.pbrMode,o=s.fragment;switch(l){case 5:case 3:case 4:case 6:o.code.add(r`void applyPBRFactors() {}`);return;case 0:case 7:o.code.add(r`void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);return;case 2:o.code.add(r`float occlusion = 1.0;
void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);return;case 1:{let{hasMetallicRoughnessTexture:n,hasMetallicRoughnessTextureTransform:R,hasOcclusionTexture:t,hasOcclusionTextureTransform:w,bindType:i}=a;(n||t)&&s.include(f,a),o.code.add("float occlusion;"),n&&o.uniforms.add(i===1?new d("texMetallicRoughness",e=>e.textureMetallicRoughness):new m("texMetallicRoughness",e=>e.textureMetallicRoughness)),t&&o.uniforms.add(i===1?new d("texOcclusion",e=>e.textureOcclusion):new m("texOcclusion",e=>e.textureOcclusion)),o.uniforms.add(i===1?new h("mrrFactors",e=>e.mrrFactors):new g("mrrFactors",e=>e.mrrFactors)),o.include(c),n&&o.code.add(r`void applyMetallicRoughness(vec2 uv) {
vec3 metallicRoughness = textureLookup(texMetallicRoughness, uv).rgb;
mrr[0] *= metallicRoughness.b;
mrr[1] *= metallicRoughness.g;
}`),t&&o.code.add("void applyOcclusion(vec2 uv) { occlusion *= textureLookup(texOcclusion, uv).r; }"),o.code.add(r`
          float getBakedOcclusion() {
            return ${t?"occlusion":"1.0"};
          }

          void applyPBRFactors() {
            mrr = mrrFactors;
            occlusion = 1.0;

            ${u(n,`applyMetallicRoughness(${R?"metallicRoughnessUV":"vuv0"});`)}
            ${u(t,`applyOcclusion(${w?"occlusionUV":"vuv0"});`)}
          }`)}}}function L(s,a){a.snowCover&&(s.uniforms.add(new v("snowCover",l=>l.snowCover)).code.add(r`float getSnow(vec3 normal, vec3 groundNormal) {
return smoothstep(0.5, 0.55, dot(normal, groundNormal)) * snowCover;
}
float getRealisticTreeSnow(vec3 faceNormal, vec3 shadingNormal, vec3 groundNormal) {
float snow = min(1.0, smoothstep(0.5, 0.55, dot(faceNormal, groundNormal)) +
smoothstep(0.5, 0.55, dot(-faceNormal, groundNormal)) +
smoothstep(0.0, 0.1, dot(shadingNormal, groundNormal)));
return snow * snowCover;
}`),s.include(c),s.code.add(r`void applySnowToMRR(float snow) {
mrr = mix(mrr, vec3(0.0, 1.0, 0.04), snow);
}`))}export{x as a,D as b,L as c};
