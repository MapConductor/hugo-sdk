import{c as m,e as ie}from"./chunk-ZHI3J2JN.js";import{a as te}from"./chunk-FYZZLNK6.js";import{a as M}from"./chunk-W4VRTVOH.js";import{a as G}from"./chunk-766I4LAY.js";import{c as K,h as Q,i as Z,j as b}from"./chunk-USCXLGRA.js";import{d as ee}from"./chunk-F6JOFC46.js";import{a as oe,c as ae}from"./chunk-77WEO2JA.js";import{a as X,b as Y}from"./chunk-KNO6R4L3.js";import{a as k}from"./chunk-TMICADDS.js";import{b as V}from"./chunk-Y7RJ4RJY.js";import{a as re}from"./chunk-FQJLPIM7.js";import{a as E}from"./chunk-CBEJ6F3N.js";import{a as R}from"./chunk-JYHTZEV4.js";import{d as B}from"./chunk-AJZYXEDO.js";import{a as q}from"./chunk-CZ7BFL73.js";import{a as U,b as H}from"./chunk-ELTNJPSM.js";import{a as I}from"./chunk-NUWRHQSW.js";import{a as W}from"./chunk-CSHXCJ3L.js";import{e as _,f as j}from"./chunk-Q5FTDFC6.js";import{a as J}from"./chunk-S7RLYPRD.js";import{a as N}from"./chunk-HHWI2AAK.js";import{a as g}from"./chunk-ZS7V4QV6.js";import{a,b as i}from"./chunk-3TB76LGV.js";import{h as $}from"./chunk-QWTFQRYT.js";import{a as F}from"./chunk-JJQR3F6K.js";import{c as L,v as A}from"./chunk-7YYF3UVW.js";import{a as D}from"./chunk-XIP5CAEV.js";function ne(e,o){e.varyings.add("tbnTangent","vec3"),e.varyings.add("tbnBiTangent","vec3"),o.spherical?e.vertex.code.add(a`void forwardVertexTangent(vec3 n) {
tbnTangent = normalize(cross(vec3(0.0, 0.0, 1.0), n));
tbnBiTangent = normalize(cross(n, tbnTangent));
}`):e.vertex.code.add(a`void forwardVertexTangent(vec3 n) {
tbnTangent = vec3(1.0, 0.0, 0.0);
tbnBiTangent = normalize(cross(n, tbnTangent));
}`),e.fragment.code.add(a`mat3 getTBNMatrix(vec3 n) {
return mat3(tbnTangent, tbnBiTangent, n);
}`)}var h=class extends oe{constructor(){super(...arguments),this.overlayOpacity=1}};function le(e,o){let{vertex:v,fragment:r,varyings:t}=e;t.add("vtc","vec2"),v.uniforms.add(new O("texOffsetAndScale")),r.uniforms.add(new T("tex")),r.uniforms.add(new x("textureOpacities"));let{textureFadingEnabled:d,renderOccluded:C,tileBlendInput:u}=o,f=d&&!C;f&&(v.uniforms.add(new O("nextTexOffsetAndScale")),t.add("nvtc","vec2"),r.uniforms.add(new T("texNext")),r.uniforms.add(new x("nextTexOpacities")),r.uniforms.add(new P("fadeFactor")));let p=u===2;p&&r.include(te);let l=u===1;l&&r.uniforms.add(new x("backgroundColor")),v.code.add(a`
  void forwardTextureCoordinatesWithTransform(in vec2 uv) {
    vtc = texOffsetAndScale.xy + uv * texOffsetAndScale.zw;
    ${i(f,"nvtc = nextTexOffsetAndScale.xy + uv * nextTexOffsetAndScale.zw;")}
  }`),r.code.add(a`
    vec4 getColor(vec4 color, vec2 uv, vec3 opacities) {
      ${i(p||l,a`
          if (opacities.y <= 0.0) {
            return color * opacities.z * opacities.x;
          }
          vec4 bg = vec4(${l?a`backgroundColor`:a`gridColor(uv)`} * opacities.y, opacities.y);
          vec4 layer = color * opacities.z;
          return (bg * (1.0 - layer.a) + layer) * opacities.x;
        `,"return color;")}
    }`),f?r.code.add(a`vec4 getTileColor() {
vec4 color = getColor(texture(tex, vtc), vtc, textureOpacities);
if (fadeFactor >= 1.0) {
return color;
}
vec4 nextColor = getColor(texture(texNext, nvtc), nvtc, nextTexOpacities);
return mix(nextColor, color, fadeFactor);
}`):r.code.add(a`vec4 getTileColor() {
return getColor(texture(tex, vtc), vtc, textureOpacities);
}`)}var P=class extends g{constructor(o){super(o,"float")}},x=class extends g{constructor(o){super(o,"vec3")}},O=class extends g{constructor(o){super(o,"vec4")}},T=class extends g{constructor(o){super(o,"sampler2D")}};var z=class extends h{constructor(){super(...arguments),this.useStencil=!1}};function me(e){let o=new J,{attributes:v,vertex:r,fragment:t,varyings:d}=o;v.add("position","vec3"),o.include(M,e),o.include(N,e);let C=()=>{r.include(ee,e),r.code.add(a`vec3 getNormal() {
float z = 1.0 - abs(normalCompressed.x) - abs(normalCompressed.y);
vec3 n = vec3(normalCompressed + vec2(normalCompressed.x >= 0.0 ? 1.0 : -1.0,
normalCompressed.y >= 0.0 ? 1.0 : -1.0) * min(z, 0.0), z);
return normalize(n);
}`)};H(r,e),o.include(k),t.include(E);let{output:u,overlayMode:f,tileBorders:p,transparencyMode:l,overlayEnabled:n,renderOccluded:de}=e,S=l===2||l===3,c=n&&S;switch(u){case 0:case 1:case 2:{let y=u===0&&!de?"":"discard";o.include(le,e),t.include(b,e),n&&o.include(m,e);let w=f===2;w&&o.include(ne,e),d.add("vnormal","vec3"),d.add("vpos","vec3",{invariant:!0}),d.add("upNormal","vec3"),C(),r.main.add(a`
          vpos = position;
          vec3 positionWorld = position + localOrigin;
          gl_Position = transformPosition(proj, view, vpos);
          vnormal = getNormal();
          upNormal = getLocalUp(position, localOrigin);
          ${i(w,a`forwardVertexTangent(vnormal);`)}

          forwardTextureCoordinatesWithTransform(uv0);
          ${i(n,"setOverlayVTC(uv0);")}
          ${i(p,"forwardTextureCoordinates();")}
          forwardLinearDepthToReadShadow();
        `),o.include(ae,e),t.include(B,e),t.include(b,e),t.include(K,e),o.include(re,e),U(t,e),Q(t),t.uniforms.add(Z),t.uniforms.add(r.uniforms.get("localOrigin"),new W("viewDirection",({camera:s})=>A(se,L(se,s.viewMatrix[12],s.viewMatrix[13],s.viewMatrix[14])))),w&&t.uniforms.add(new q("ovWaterTex",s=>s.overlay?.getTexture(3)),new I("view",({origin:s},{camera:ce})=>$(ve,ce.viewMatrix,s))),t.uniforms.add(X,Y).main.add(a`
          vec3 normal = normalize(vnormal);
          float lightAlignment = dot(normal, mainLightDirection);

          float additionalAmbientScale = additionalDirectedAmbientLight(lightAlignment);
          float shadow = readShadow(additionalAmbientScale, vpos);
          float ssao = evaluateAmbientOcclusionInverse();
          vec4 tileColor = getTileColor();

          ${i(n,a`vec4 overlayColorOpaque = getOverlayColor(ovColorTex, vtcOverlay);
                 vec4 overlayColor = overlayOpacity * overlayColorOpaque;
                 ${i(S,`if (overlayColor.a < alphaCutoff) ${y};`)}
                 vec4 groundColor = tileColor;
                 tileColor = blendColorsPremultiplied(overlayColor, tileColor);`)}

          if(tileColor.a < alphaCutoff) ${y};

          bool sliced = rejectBySlice(vpos);
          if (sliced) {
            tileColor *= groundSliceOpacity;
          }

          vec3 viewDirection = normalize(vpos - cameraPosition);
          vec3 albedo = tileColor.rgb;

          // heuristic shading function used in the old terrain, now used to add ambient lighting
          vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
          vec4 finalColor = vec4(evaluateSceneLighting(normal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal), tileColor.a);
          ${i(w,a`vec4 overlayWaterMask = getOverlayColor(ovWaterTex, vtcOverlay);
                 float waterNormalLength = length(overlayWaterMask);
                 if (waterNormalLength > 0.95) {
                   mat3 tbnMatrix = mat3(tbnTangent, tbnBiTangent, vnormal);
                   vec4 waterOverlayColor = vec4(overlayColor.w > 0.0 ? overlayColorOpaque.xyz/overlayColor.w : vec3(1.0), overlayColor.w);
                   vec4 viewPosition = view * vec4(vpos, 1.0);
                   vec4 waterColorLinear = getOverlayWaterColor(overlayWaterMask, waterOverlayColor, -normalize(vpos - cameraPosition), shadow, vnormal, tbnMatrix, viewPosition.xyz,  vpos + localOrigin);
                   vec4 waterColorNonLinear = delinearizeGamma(vec4(waterColorLinear.xyz, 1.0));
                   float opacity = sliced ? groundSliceOpacity : 1.0;
                   // un-gamma the ground color to mix in linear space
                   finalColor = mix(groundColor, waterColorNonLinear, waterColorLinear.w) * opacity;
                 }`)}
          ${i(p,a`vec2 dVuv = fwidth(vuv0);
                 vec2 edgeFactors = smoothstep(vec2(0.0), 1.5 * dVuv, min(vuv0, 1.0 - vuv0));
                 float edgeFactor = 1.0 - min(edgeFactors.x, edgeFactors.y);
                 finalColor = mix(finalColor, vec4(1.0, 0.0, 0.0, 1.0), edgeFactor);`)}
          outputColorHighlightOLID(applySlice(finalColor, vpos), finalColor.rgb);`)}break;case 3:c&&o.include(m,e),r.main.add(a`
        ${i(c,"setOverlayVTC(uv0);")}
        gl_Position = transformPosition(proj, view, position);`),t.main.add(`${i(c,"if (getCombinedOverlayColor().a < alphaCutoff) discard;")}`);break;case 5:case 6:case 7:case 8:o.include(G,e),t.main.add("outputDepth(linearDepth);");case 9:V(o),r.uniforms.add(j).main.add("gl_Position = transformPositionWithDepth(proj, view, position, nearFar, linearDepth);"),t.main.add("");break;case 4:c&&o.include(m,e),d.add("vnormal","vec3"),r.uniforms.add(_),C(),r.main.add(a`
        ${i(c,"setOverlayVTC(uv0);")}
        gl_Position = transformPosition(proj, view, position);
        vnormal = normalize((viewNormal * vec4(getNormal(), 1.0)).xyz);`),t.main.add(a`
        float opacity = 1.0;
        ${i(c,`
        opacity = getCombinedOverlayColor().a;
        if (opacity < alphaCutoff) discard;`)}
        vec3 normal = normalize(vnormal);
        if (gl_FrontFacing == false) {
          normal = -normal;
        }
        fragColor = vec4(vec3(0.5) + 0.5 * normal, opacity);`);break;case 10:n&&(o.include(m,e),o.include(ie,e)),r.main.add(a`
        ${i(n,"setOverlayVTC(uv0);")}
        gl_Position = transformPosition(proj, view, position);`),o.include(R,e),t.main.add(a`
        ${i(n,"calculateOcclusionAndOutputHighlight(getAllOverlayHighlightValuesEncoded());","calculateOcclusionAndOutputHighlight();")}
      `);break;case 11:if(n)o.include(m,e),r.main.add(a`gl_Position = transformPosition(proj, view, position);
setOverlayVTC(uv0);`),t.main.add(a`fragColor = getOverlayColorTexel();`);else{let y=l===0;r.main.add(a`${i(y,"gl_Position = transformPosition(proj, view, position);")}`),t.main.add(a`fragColor = vec4(0.0);`)}}return o}var ve=F(),se=D(),Ke=Object.freeze(Object.defineProperty({__proto__:null,TerrainPassParameters:z,build:me},Symbol.toStringTag,{value:"Module"}));export{z as a,me as b,Ke as c};
