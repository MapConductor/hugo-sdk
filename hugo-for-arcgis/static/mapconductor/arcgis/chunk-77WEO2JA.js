import{a as p,b as m,c as u,d as S}from"./chunk-QSHAC3GC.js";import{a as l,c}from"./chunk-Y7RJ4RJY.js";import{a as f}from"./chunk-CZ7BFL73.js";import{a as w}from"./chunk-XW2TUNVX.js";import{k as n}from"./chunk-LRDEVOBR.js";import{b as h}from"./chunk-DPDITQ2U.js";import{a as d,b as t}from"./chunk-3TB76LGV.js";import{a as s}from"./chunk-BJBJFRYX.js";function g(a,o){let r=n(o.output)&&o.receiveShadows;r&&c(a),a.vertex.code.add(d`
    void forwardLinearDepthToReadShadow() { ${t(r,"forwardLinearDepth(gl_Position.w);")} }
  `)}var v=class extends p{},i=class extends l{constructor(){super(...arguments),this.hasShadowHighlights=!1,this.receiveShadows=!0}};s([h()],i.prototype,"hasShadowHighlights",void 0),s([h()],i.prototype,"receiveShadows",void 0);function B(a,o){o.receiveShadows&&a.fragment.include(m),M(a,o)}function O(a,o){o.receiveShadows&&a.fragment.include(u),M(a,o)}function M(a,o){a.include(g,o);let{hasShadowHighlights:r,receiveShadows:e,spherical:x}=o;e&&(_(a.fragment,r),a.fragment.code.add(d`float readShadowMap(const in vec3 _worldPos, float _linearDepth) {
vec3 uvzShadow = calculateUVZShadow(_worldPos, _linearDepth, textureSize(shadowMap, 0));
return readShadowMaps(uvzShadow);
}
float readShadowMap(const in vec3 _worldPos ) { return readShadowMap(_worldPos, linearDepth); }`)),a.fragment.uniforms.add(new w("lightingGlobalFactor",({lighting:D})=>D.globalFactor)).code.add(d`
      float getShadow(float additionalAmbientScale, float shadow) {
        float ambient = ${t(x,"lightingGlobalFactor * (1.0 - additionalAmbientScale)","0.0")};
        return max(ambient, shadow);
      }

      float readShadow(float additionalAmbientScale, vec3 vpos) {
        return getShadow(additionalAmbientScale, ${t(e,"readShadowMap(vpos)","0.0")});
      }
    `)}function _(a,o,r="gl_FragCoord.xy"){o&&a.uniforms.add(new f("shadowHighlight",({shadowHighlight:e})=>e?.getTexture())),a.uniforms.add(new S("shadowMap",({shadowMap:e})=>e.getOutput(5)??e.getOutput(7))).code.add(d`
    float readShadowMaps(const in vec3 uvzShadow) {
      if (uvzShadow.z < 0.0) {
        return 0.0;
      }

      float shadow1 = texture(shadowMap, uvzShadow);
      ${t(o,`float shadow2 = texelFetch(shadowHighlight, ivec2(${r}), 0).r;
         return shadow1 > shadow2 ? shadow1 : shadow2;`,"return shadow1;")}
    }
  `)}export{v as a,B as b,O as c,_ as d};
