import{a as We}from"./chunk-64HGQ5MD.js";import{a as U,b as $e,e as Re}from"./chunk-ZHI3J2JN.js";import{l as Ve,m as Fe}from"./chunk-TYSBQU4R.js";import{a as $,b as Pe}from"./chunk-TG5TAXTX.js";import{a as Ae}from"./chunk-6PQHEI6W.js";import{b as ye}from"./chunk-5BDQBJGG.js";import{a as S,e as xe}from"./chunk-53K7I55R.js";import{a as fe}from"./chunk-FJ6MLWIO.js";import{b as De,c as Te}from"./chunk-CB2OZRN2.js";import{a as Ce}from"./chunk-766I4LAY.js";import{i as V,j as F}from"./chunk-USCXLGRA.js";import{a as O}from"./chunk-TLFFILN7.js";import{a as Oe,d as Ue}from"./chunk-F6JOFC46.js";import{b as Ne}from"./chunk-77WEO2JA.js";import{a as Me,b as Se}from"./chunk-KNO6R4L3.js";import{b as ue}from"./chunk-PAGR6CRQ.js";import{a as f}from"./chunk-DIJP6T7C.js";import{a as me}from"./chunk-W5JQEGQG.js";import{a as ce}from"./chunk-6FQIK332.js";import{a as Le}from"./chunk-FQJLPIM7.js";import{a as P}from"./chunk-CBEJ6F3N.js";import{a as he}from"./chunk-JYHTZEV4.js";import{c as de}from"./chunk-AJZYXEDO.js";import{a as ge}from"./chunk-CZ7BFL73.js";import{a as ve}from"./chunk-CSHXCJ3L.js";import{a as se}from"./chunk-XW2TUNVX.js";import{a as we}from"./chunk-6GL5J5YA.js";import{a as pe}from"./chunk-43BPFSPK.js";import{a as be}from"./chunk-S7RLYPRD.js";import{a as ae,b as re,d as ie,f as ne}from"./chunk-HHWI2AAK.js";import{c as le}from"./chunk-MI6VGRBC.js";import{a as v}from"./chunk-5GB2UER2.js";import{a as ee,k as b}from"./chunk-LRDEVOBR.js";import{a as oe,b as M}from"./chunk-DPDITQ2U.js";import{a as te}from"./chunk-2PTJJN7O.js";import{a,b as r}from"./chunk-3TB76LGV.js";import{a as Z}from"./chunk-VLHUYQSL.js";import{s as Y}from"./chunk-7YYF3UVW.js";import{b as X}from"./chunk-53K7ED6P.js";import{a as w}from"./chunk-BJBJFRYX.js";import{f as A}from"./chunk-7BK7TPKB.js";import{a as J,b as K,c as Q}from"./chunk-ARRCN5K3.js";import{b as G,x as q}from"./chunk-HIZDTUJO.js";function Ie(e){e.vertex.code.add(a`
    vec4 decodeSymbolColor(vec4 symbolColor, out int colorMixMode) {
      float symbolAlpha = 0.0;

      const float maxTint = 85.0;
      const float maxReplace = 170.0;
      const float scaleAlpha = 3.0;

      if (symbolColor.a > maxReplace) {
        colorMixMode = ${a.int(1)};
        symbolAlpha = scaleAlpha * (symbolColor.a - maxReplace);
      } else if (symbolColor.a > maxTint) {
        colorMixMode = ${a.int(3)};
        symbolAlpha = scaleAlpha * (symbolColor.a - maxTint);
      } else if (symbolColor.a > 0.0) {
        colorMixMode = ${a.int(4)};
        symbolAlpha = scaleAlpha * symbolColor.a;
      } else {
        colorMixMode = ${a.int(1)};
        symbolAlpha = 0.0;
      }

      return vec4(symbolColor.r, symbolColor.g, symbolColor.b, symbolAlpha);
    }
  `)}var R=class extends ie{constructor(){super(...arguments),this.componentDataType=0}};w([M({count:2})],R.prototype,"componentDataType",void 0);function _e(e,o){switch(o.componentDataType){case 1:return ao(e,o);case 0:case 2:return ro(e,o);default:o.componentDataType}}var ze=new Pe("componentTextureBuffer",e=>e.textureBackedBuffer?.texture),Ze=new $({layout:Ve,itemIndexExpression:"componentIndex",bufferUniform:ze}),eo=new $({layout:Fe,itemIndexExpression:"componentIndex",bufferUniform:ze});function oo(){return ce()?eo:Ze}function ao(e,o){let{vertex:t,fragment:l}=e,{output:i,hasEmission:n}=o,d=i===11,s=oo().createBuilder(e,o);e.attributes.add("componentIndex","uint"),e.varyings.add("vExternalColorMixMode","mediump float"),e.varyings.add("vExternalColor","vec4"),d&&e.varyings.add("vObjectAndLayerIdColor","vec4");let m=n&&!ne(o);m&&(e.varyings.add("emissiveStrength","float"),e.varyings.add("emissiveSource","float")),e.include(Ie),t.include(le,o),t.code.add(a`
  float readElevationOffset() {
    return ${s.getTextureAttribute("elevationOffset")};
  }

  void forwardEmissiveStrength() {
    ${r(m,a`emissiveStrength = clamp(${s.getTextureAttribute("emissiveStrength")}, 0.0, maxEmissiveStrength);
           emissiveSource = ${s.getTextureAttribute("emissiveSourceMode")} == 0u ? 0.0 : 1.0;`)}
  }

  void forwardObjectAndLayerIdColor() {
    ${r(d,a`vObjectAndLayerIdColor = vec4(${s.getTextureAttribute("olidColor")})/255.0;`)}
  }

  void decodeColorAndCastShadow(uvec4 colorAndCastShadowEncoded, out vec4 color, out bool castShadow) {
    uvec4 componentColor = colorAndCastShadowEncoded;
    castShadow = bool(componentColor.b & 1u);
    componentColor.b = componentColor.b & 254u;
    color = vec4(componentColor);
  }

  vec4 forwardExternalColor(out bool castShadows) {
    vec4 componentColor;
    decodeColorAndCastShadow(${s.getTextureAttribute("colorAndCastShadows")}, componentColor, castShadows);

    int decodedColorMixMode;
    vExternalColor = decodeSymbolColor(componentColor, decodedColorMixMode) * 0.003921568627451; // = 1/255;
    vExternalColorMixMode = float(decodedColorMixMode) + 0.5; // add 0.5 to avoid interpolation artifacts

    return vExternalColor;
  }
`),l.code.add(a`
  void readExternalColor(out vec4 externalColor, out int externalColorMixMode) {
    externalColor = vExternalColor;
    externalColorMixMode = int(vExternalColorMixMode);
  }

  void outputObjectAndLayerIdColor() {
     ${d?a`fragColor = vObjectAndLayerIdColor;`:""}
  }
`)}function ro(e,o){let{vertex:t,fragment:l}=e;e.varyings.add("vExternalColor","vec4"),l.uniforms.add(new v("emissiveStrength",n=>n.componentParameters.emissiveStrength)),t.uniforms.add(new U("externalColor",n=>n.componentParameters.externalColor)).code.add(a`float readElevationOffset() {
return 0.0;
}
void forwardObjectAndLayerIdColor() {}
void forwardEmissiveStrength() {}
vec4 forwardExternalColor(out bool castShadows) {
vExternalColor = externalColor;
castShadows = true;
return externalColor;
}`);let i=o.output===11;l.uniforms.add(new me("externalColorMixMode",n=>n.componentParameters.externalColorMixMode)).code.add(a`
    void readExternalColor(out vec4 color, out int colorMixMode) {
      color = vExternalColor;
      colorMixMode = externalColorMixMode;
    }

    void outputObjectAndLayerIdColor() {
      ${r(i,"fragColor = vec4(0, 0, 0, 0);")}
    }
  `)}function W(e,o){let t=e.fragment;switch(o.doubleSidedMode){case 0:t.code.add(a`vec3 _adjustDoublesided(vec3 normal) {
return normal;
}`);break;case 1:e.include(f,o),t.code.add(a`vec3 _adjustDoublesided(vec3 normal) {
return dot(normal, vPositionWorldCameraRelative) > 0.0 ? -normal : normal;
}`);break;case 2:t.code.add(a`vec3 _adjustDoublesided(vec3 normal) {
return gl_FrontFacing ? normal : -normal;
}`);break;default:o.doubleSidedMode;case 3:}switch(o.normalType){case 0:case 1:e.include(S,o),t.main.add(a`vec3 fragmentFaceNormal = _adjustDoublesided(normalize(vNormalWorld));
vec3 fragmentFaceNormalView = gl_FrontFacing ? normalize(vNormalView) : -normalize(vNormalView);`);break;case 2:e.include(f,o),t.main.add(a`vec3 fragmentFaceNormal = normalize(cross(dFdx(vPositionWorldCameraRelative), dFdy(vPositionWorldCameraRelative)));
vec3 fragmentFaceNormalView = normalize(cross(dFdx(vPosition_view), dFdy(vPosition_view)));`)}switch(o.shadeNormals){case 3:case 1:t.main.add(a`vec3 fragmentShadingNormal = fragmentFaceNormal;`);break;case 2:e.include(f,o),t.uniforms.add(new se("worldUpShading",l=>G((l.lighting.noonFactor-.9)*20,0,1))).main.add(a`
            vec3 fragmentShadingNormal = fragmentFaceNormal;
            if (worldUpShading > 0.0){
              vec3 worldUpNormal = ${r(o.spherical,"normalize(positionWorld())","vec3(0.0, 0.0, 1.0)")};
              fragmentShadingNormal = mix(fragmentShadingNormal, worldUpNormal, worldUpShading);
            }
          `);break;case 0:o.spherical?(e.include(f,o),t.main.add(a`vec3 fragmentShadingNormal = normalize(positionWorld());`)):t.main.add(a`vec3 fragmentShadingNormal = vec3(0.0, 0.0, 1.0);`);break;default:o.shadeNormals}}function Be(e,o){e.include(O,o),e.fragment.include(fe);let t=e.fragment;t.uniforms.add(new U("baseColor",l=>l.baseColor)),t.uniforms.add(new v("objectOpacity",l=>l.opacity)),o.hasVertexColors?t.code.add(a`vec3 _baseColor() {
return baseColor.rgb * vColor.rgb;
}
float _baseOpacity() {
return baseColor.a * vColor.a;
}`):t.code.add(a`vec3 _baseColor() {
return baseColor.rgb;
}
float _baseOpacity() {
return baseColor.a;
}`),t.code.add(a`vec4 computeMaterialColor(vec4 textureColor, vec4 externalColor, int externalColorMixMode) {
vec3 baseColor = _baseColor();
float baseOpacity = _baseOpacity();
vec3 color = mixExternalColor(
baseColor,
textureColor.rgb,
externalColor.rgb,
externalColorMixMode
);
float opacity = objectOpacity * mixExternalOpacity(
baseOpacity,
textureColor.a,
externalColor.a,
externalColorMixMode
);
return vec4(color, opacity);
}`)}function je(e,o){o.hasColorTexture&&(b(o.output)||o.alphaDiscardMode!==1)?(e.include(re,o),e.fragment.uniforms.add(new te("baseColorTexture",t=>t.texture,t=>t.textureSampler)).code.add(a`vec4 readBaseColorTexture() { return textureLookup(baseColorTexture, vuv0); }`)):e.fragment.code.add(a`vec4 readBaseColorTexture() { return vec4(1.0); }`)}var I=class extends oe{constructor(){super(...arguments),this.ellipsoidMode=1}};w([M({count:4})],I.prototype,"ellipsoidMode",void 0);function Ee(e,o){e.fragment.uniforms.add(new pe("cameraHeights",t=>{let l=t.camera,i=Y(l.eye),n=Math.sqrt(i),d=D(o)*A,s=i-d*d,m=q(He,lo,n-d);return m=Math.min(m,.98),X(to,m,s)}),new ve("cameraPosition",t=>t.camera.eye)),e.fragment.include(Ae),e.fragment.code.add(a`float sphereDepthInterpolate(vec3 worldRay, vec3 viewRay, float currentLinearDepth) {
vec2 rayPlanetIntersect = sphereIntersect(cameraPosition, worldRay, cameraHeights[1]);
bool hitsPlanet = (rayPlanetIntersect.x <= rayPlanetIntersect.y) && rayPlanetIntersect.x > 0.0;
if (hitsPlanet) {
float sphereDepth = rayPlanetIntersect.x;
viewRay *= viewRay.z*sphereDepth;
float linearDepth = length(viewRay);
float sphereFade = cameraHeights[0];
return (-linearDepth) * sphereFade + currentLinearDepth * (1.0 - sphereFade);
}
return currentLinearDepth;
}`)}var to=Z();function D({ellipsoidMode:e}){switch(e){case 4:case 1:return J.radius;case 2:return K.radius;case 3:return Q.radius}}function Zo(e,o){let{eye:t}=e;return Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2])-D(o)*A>He}var He=4e6,lo=5e6;function io(e){let o=new be,{vertex:t,fragment:l}=o;o.include(f,e),o.include(S,e),o.include(O,e),o.include(ae,e),o.include(_e,e),o.include(xe,e),l.include(de,e),o.include(je,e);let{output:i,pbrMode:n,hasNormalTexture:d,snowCover:s,receiveShadows:m,shadeNormals:ke,spherical:c,sphericalSR:Ge,overlayEnabled:p,componentDataType:qe,vertexDiscardMode:_,renderOccluded:z,isGroundSlice:g,groundTransparencyMode:Je}=e,N=b(i),B=n===1||n===2,j=Je===2,h=j&&(i===3||i===4);B&&(o.include(De,e),d&&o.include(ye,e));let E=ee(i),H=i===11,Ke=i===10,T=i===4,Qe=E&&qe===1,x=D(e),C=(p||h)&&c,L=Ge===1;(N||T)&&(o.include(Be,e),l.include(P)),(p||h)&&(l.include(F,e),o.include($e,e),C?(o.varyings.add("vPositionForDraping","vec3"),l.uniforms.add(new We("useENUForGlobalOverlayUV",u=>u.useENUForGlobalOverlayUV),new v("overlayMapScaleU",u=>u.toMapSpace[2]),new v("overlayReferenceU",u=>u.toMapSpace[0])),l.constants.add("overlayWorldWidth","float",L?2*Math.PI*x:360),L?(l.constants.add("pRadius","float",x),l.constants.add("halfSemiMajorAxis","float",.5*x)):l.constants.add("rad2deg1","float",180/Math.PI),l.constants.add("invRadius","float",1/x).code.add(a`
          vec2 projectOverlay(vec3 pos) { return pos.xy / (1.0 + invRadius * pos.z); }

          vec2 selectOverlayUVNorm(vec2 normUV, float offsetUNorm) {
            float offsetU = normUV.x < 0.0 ? offsetUNorm : normUV.x > 1.0 ? -offsetUNorm : 0.0;
            return normUV + vec2(offsetU, 0.0);
          }

          vec4 selectOverlayUVs(vec2 overlayUV0, float wrapOffsetU) {
            vec4 overlayUVNorm = overlayUV0.xyxy * overlayTexScale + overlayTexOffset;
            return vec4(
              selectOverlayUVNorm(overlayUVNorm.xy, wrapOffsetU * overlayTexScale.x),
              selectOverlayUVNorm(overlayUVNorm.zw, wrapOffsetU * overlayTexScale.z)
            );
          }

          vec4 selectLocalOverlayUVs(vec2 overlayUV0) {
            return selectOverlayUVs(overlayUV0, overlayWorldWidth / overlayMapScaleU);
          }

          vec4 selectMapOverlayUVs(vec2 overlayUV0) {
            return selectOverlayUVs(overlayUV0, overlayWorldWidth);
          }

          vec2 overlayMapUVFromWorldPosition() {
            vec3 wPos = positionWorld();

            float oRadius = length(wPos.xyz);
            float oLonRad = atan(wPos.y, wPos.x);
            float sinLat = wPos.z / oRadius;
            vec2 posMap;

            ${r(L,a`
                posMap = vec2(
                  oLonRad * pRadius,
                  halfSemiMajorAxis * log((1.0 + sinLat) / (1.0 - sinLat))
                );
              `,a`
                float oLatRad = asin(clamp(sinLat,-1.0,1.0));
                posMap = vec2(rad2deg1 * oLonRad, rad2deg1 * oLatRad);
              `)}

            return posMap;
          }

          vec4 componentOverlayUVs() {
            return useENUForGlobalOverlayUV
              ? selectLocalOverlayUVs(projectOverlay(vPositionForDraping))
              : selectMapOverlayUVs(overlayMapUVFromWorldPosition());
          }
        `)):t.code.add("vec2 projectOverlay(vec3 pos) { return pos.xy; }"));let y=p&&N&&n===4;y&&(o.varyings.add("tbnTangent","vec3"),o.varyings.add("tbnBiTangent","vec3"),o.varyings.add("upNormal","vec3"));let Xe=_===0,Ye=_===2;if(o.include(Ne,e),o.include(ue,e),t.include(P),t.main.add(a`
    bool castShadows;
    vec4 externalColor = forwardExternalColor(castShadows);
    ${r(Qe,"if(!castShadows) { gl_Position = vec4(vec3(1e38), 1.0); return; }")}
    ${r(!Xe,`if (externalColor.a ${Ye?">":"<="} opacityCutoff) {
         gl_Position = vec4(vec3(1e38), 1.0); return;
       }`)}
    ${r(H,"externalColor.a = 1.0;")}

    forwardPosition(readElevationOffset());
    forwardNormal();
    forwardTextureCoordinates();
    forwardVertexColor();
    forwardLinearDepthToReadShadow();
    forwardLinearDepthToWriteShadow();
    forwardEmissiveStrength();
    forwardObjectAndLayerIdColor();
    ${r(y,c?a`
            upNormal = normalize(positionWorld());
            tbnTangent = normalize(cross(vec3(0.0, 0.0, 1.0), upNormal));
            tbnBiTangent = normalize(cross(upNormal, tbnTangent));`:a`
            upNormal = vec3(0.0, 0.0, 1.0);
            tbnTangent = vec3(1.0, 0.0, 0.0);
            tbnBiTangent = vec3(0.0, 1.0, 0.0);`)}
    ${r(p||h,r(c,`vPositionForDraping = positionForDraping();
         vtcOverlay = vec4(0.0);`,"setOverlayVTC(projectOverlay(positionForDraping()));"))}

    if (externalColor.a < alphaCutoff) {
      // Discard this vertex
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    }
  `),N)return o.include(W,e),o.include(Le,e),l.include(F,e),l.include(Te,e),l.include(Ue,e),l.code.add(a`
      float evaluateShadow() {
        return ${m?"readShadowMap(vPositionWorldCameraRelative)":"0.0"};
      }
    `).main.add(a`
      ${r(!g,"discardBySlice(vPositionWorldCameraRelative);")}

      vec4 textureColor = readBaseColorTexture();
      discardOrAdjustAlpha(textureColor);

      // When rendering the occluded overlay, we still need to read the base color texture because we need to use the
      // same discard logic. However after that to render only the draped overlay, we simply set the base texture color
      // to zero.
      ${r(z,a`textureColor = vec4(0);`)}

      ${r(p,a`
        vec4 overlayUVs = ${C?"componentOverlayUVs()":"vtcOverlay"};

        vec4 overlayColor = getCombinedOverlayColor(overlayUVs);

        /* Early discard to only emit when we have overlay */
        ${r(z,a`if (overlayColor.a < alphaCutoff) { discard; }`)}
        `)}

      vec4 externalColor;
      int externalColorMixMode;
      readExternalColor(externalColor, externalColorMixMode);

      vec4 materialColor = computeMaterialColor(textureColor, externalColor, externalColorMixMode);
      ${r(j,"materialColor = vec4(0.0);")}
    `),B?(c&&l.uniforms.add(V),l.include(Oe),l.uniforms.add(Se).main.add(a`
        applyPBRFactors();
        ${r(n===1,"if (externalColorMixMode == 3) mrr = vec3(0.0, 0.6, 0.2);")}
        ${r(d,"mat3 tangentSpace = computeTangentSpace(fragmentFaceNormal, vPositionWorldCameraRelative, vuv0);")}

        vec3 viewDirection = normalize(vPositionWorldCameraRelative);
        vec3 upNormal = getLocalUp(positionWorld());
        vec3 shadingNormal = ${d?"computeTextureNormal(tangentSpace, vuv0)":"fragmentShadingNormal"};

        float ssao = 1.0 - occlusion * evaluateAmbientOcclusionInverse();
        ${r(s,a`float snow = getSnow(fragmentFaceNormal, normalize(positionWorld()));
                 materialColor.rgb = mix(materialColor.rgb, vec3(1.1), snow);
                 ssao = mix(ssao, 0.5 * ssao, snow);
                 shadingNormal = mix(shadingNormal, fragmentFaceNormal, snow);`)}
        ${r(p,"materialColor = compositeOverlayUnpremultiplied(materialColor, overlayColor);")}

        vec3 additionalLight = evaluateAdditionalLighting(ssao, positionWorld());
        ${r(c,"float additionalAmbientScale = additionalDirectedAmbientLight(positionWorld());")}
        ${r(c,"float shadow = max(lightingGlobalFactor * (1.0 - additionalAmbientScale), evaluateShadow());","float shadow = evaluateShadow();")}
        vec4 shadedColor = vec4(evaluateSceneLighting(shadingNormal, materialColor.rgb, shadow, ssao, additionalLight, viewDirection, upNormal), materialColor.a);
      `)):(c&&l.uniforms.add(V),y&&l.uniforms.add(new ge("ovNormalTex",u=>u.overlay?.getTexture(3))),l.uniforms.add(Me).main.add(a`
        ${r(c,"float additionalAmbientScale = additionalDirectedAmbientLight(positionWorld());")}
        float shadow = ${m?c?"max(lightingGlobalFactor * (1.0 - additionalAmbientScale), evaluateShadow())":"evaluateShadow()":c?"lightingGlobalFactor * (1.0 - additionalAmbientScale)":"0.0"};

        ${r(m&&ke!==1,a`
            float dotFL = dot(fragmentFaceNormal, mainLightDirection);
            if( dotFL <= 0.0) shadow = 1.0;
        `)}
        ${r(s,a`float snow = getSnow(fragmentFaceNormal, normalize(positionWorld()));
               materialColor.rgb = mix(materialColor.rgb, vec3(1), snow);`)}

        vec3 viewDirection = normalize(vPositionWorldCameraRelative);
        vec3 upNormal = getLocalUp(positionWorld());

        // At global scale we create some additional ambient light based on the main light to simulate global illumination
        float ssao = evaluateAmbientOcclusion();
        vec3 additionalLight = evaluateAdditionalLighting(ssao, positionWorld());

        ${r(p,"materialColor = compositeOverlayUnpremultiplied(materialColor, overlayColor);")}

        vec4 shadedColor = vec4(evaluateSceneLighting(fragmentShadingNormal, materialColor.rgb, shadow, ssao, additionalLight, viewDirection, upNormal), materialColor.a);
        ${r(y,a`vec4 overlayWaterMask = getOverlayColor(ovNormalTex, overlayUVs);
                 float waterNormalLength = length(overlayWaterMask);
                 if (waterNormalLength > 0.95) {
                   mat3 tbnMatrix = mat3(tbnTangent, tbnBiTangent, upNormal);
                   vec4 waterColorLinear = getOverlayWaterColor(overlayWaterMask, overlayColor, -normalize(vPositionWorldCameraRelative), shadow, upNormal, tbnMatrix, vPosition_view, positionWorld());
                   vec4 waterColorNonLinear = delinearizeGamma(vec4(waterColorLinear.xyz, 1.0));
                   // un-gamma the ground color to mix in linear space
                   shadedColor = mix(shadedColor, waterColorNonLinear, waterColorLinear.w);
                 }`)}
      `)),l.main.add(`
      ${r(g,"if(rejectBySlice(vPositionWorldCameraRelative)) shadedColor.a *= groundSliceOpacity;")}

      outputColorHighlightOLID(applySlice(shadedColor, vPositionWorldCameraRelative), materialColor.rgb ${r(s,", snow")});
    `),e.sphereDepthInterpolate&&(o.include(Ee,e),o.fragment.include(we),l.main.add(a`vec3 worldRay = normalize(vPositionWorldCameraRelative);
vec3 viewRay = normalize(vPosition_view);
gl_FragDepth = delinearizeDepth(sphereDepthInterpolate(worldRay, viewRay, linearizeDepth(gl_FragCoord.z)));`)),o;let k=E||i===8;return k&&o.include(Ce,e),T&&o.include(W,e),p&&o.include(Re,e),o.include(he,e),l.main.add(a`
    ${r(!g,"discardBySlice(vPositionWorldCameraRelative);")}

    vec4 textureColor = readBaseColorTexture();
    discardOrAdjustAlpha(textureColor);

    ${r(h,a`
      vec4 overlayUVs = ${C?"componentOverlayUVs()":"vtcOverlay"};
      if (getCombinedOverlayColor(overlayUVs).a < alphaCutoff) {
        discard;
      }
      `)}

    ${r(k,"outputDepth(linearDepth);")}
    ${r(T,a`
        vec4 externalColor;
        int externalColorMixMode;
        readExternalColor(externalColor, externalColorMixMode);

        vec4 materialColor = computeMaterialColor(textureColor, externalColor, externalColorMixMode);
        ${r(g,a`
            if (rejectBySlice(vPositionWorldCameraRelative)) {
              materialColor.a *= groundSliceOpacity;
            }
          `)}

        fragColor = vec4(vec3(0.5) + 0.5 * fragmentFaceNormalView, materialColor.a);
      `)}
    ${r(H,p?C?"fragColor = getOverlayColorTexel(componentOverlayUVs());":"fragColor = getOverlayColorTexel();":"outputObjectAndLayerIdColor();")}
    ${r(Ke,r(p,C?a`calculateOcclusionAndOutputHighlight(getAllOverlayHighlightValuesEncoded(componentOverlayUVs()));`:a`calculateOcclusionAndOutputHighlight(getAllOverlayHighlightValuesEncoded());`,a`calculateOcclusionAndOutputHighlight();`))}`),o}var Fa=Object.freeze(Object.defineProperty({__proto__:null,build:io},Symbol.toStringTag,{value:"Module"}));export{I as a,Zo as b,io as c,Fa as d};
