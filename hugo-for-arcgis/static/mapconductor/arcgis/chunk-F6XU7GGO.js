import{a as $}from"./chunk-5BDQBJGG.js";import{a as F}from"./chunk-DDFD7MOR.js";import{a as V,b as S,c as A,d as H,e as q,f as J,g as K,h as Q}from"./chunk-CW3PJJWJ.js";import{a as P,d as U}from"./chunk-53K7I55R.js";import{a as C}from"./chunk-W4VRTVOH.js";import{a as T}from"./chunk-QUQE7HVD.js";import{b as k,c as X}from"./chunk-CB2OZRN2.js";import{c as M,h as I,i as E,j}from"./chunk-USCXLGRA.js";import{b as R,d as W}from"./chunk-F6JOFC46.js";import{b as z,c as G}from"./chunk-77WEO2JA.js";import{b as _}from"./chunk-KNO6R4L3.js";import{a as N}from"./chunk-TMICADDS.js";import{b as O}from"./chunk-FZBJXPDP.js";import{p as D}from"./chunk-7O76C72W.js";import{a as Y}from"./chunk-FQJLPIM7.js";import{d as b}from"./chunk-AJZYXEDO.js";import{a as c,b as y}from"./chunk-ELTNJPSM.js";import{a as B}from"./chunk-S7RLYPRD.js";import{a as h}from"./chunk-HHWI2AAK.js";import{k as x}from"./chunk-LRDEVOBR.js";import{a as d}from"./chunk-VAX6CDPD.js";import{a as w}from"./chunk-UFVR4UFU.js";import{a as l,b as r}from"./chunk-3TB76LGV.js";function lo(o){let a=new B,{attributes:Z,vertex:i,fragment:e,varyings:u}=a,{output:L,normalType:s,offsetBackfaces:p,snowCover:n,pbrMode:f,textureAlphaPremultiplied:oo,instancedDoublePrecision:ao,hasVertexColors:eo,hasVertexTangents:v,hasColorTexture:g,hasNormalTexture:ro,hasNormalTextureTransform:io,hasColorTextureTransform:to}=o;if(y(i,o),Z.add("position","vec3"),i.inputs.add("position",()=>"position"),u.add("vpos","vec3",{invariant:!0}),a.include(D,o),a.include(V,o),a.include(O,o),a.include(H,o),!x(L))return a.include(A,o),a;a.include(q,o),a.include(J,o),a.include(K,o),a.include(Q,o),c(i,o),a.include(C,o),a.include(N);let m=s===0||s===1;return m&&p&&a.include(T),a.include($,o),a.include(P,o),u.add("vPositionLocal","vec3"),a.include(h,o),a.include(S,o),a.include(ao?z:G,o),i.main.add(l`
    forwardDefaultMaterialExternalColor();

    vpos = getVertexInLocalOriginSpace();
    vPositionLocal = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    ${r(m,"vNormalWorld = dpNormal(vvLocalNormal(normalModel()));")}
    vpos = addVerticalOffset(vpos, localOrigin);
    ${r(v,"vTangent = dpTransformVertexTangent(tangent);")}
    gl_Position = transformPosition(proj, view, vpos);
    ${r(m&&p,"gl_Position = offsetBackfacingClipPosition(gl_Position, vpos, vNormalWorld, cameraPosition);")}

    forwardTextureCoordinates();
    forwardColorUV();
    forwardNormalUV();
    forwardEmissiveUV();
    forwardOcclusionUV();
    forwardMetallicRoughnessUV();

    if (shouldCullByOpacity()) {
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
    }
    forwardLinearDepthToReadShadow();
  `),e.include(j,o),e.include(M,o),a.include(U,o),e.include(b,o),a.include(Y,o),c(e,o),e.uniforms.add(i.uniforms.get("localOrigin"),new d("ambient",t=>t.ambient),new d("diffuse",t=>t.diffuse)),g&&e.uniforms.add(new w("tex",t=>t.texture)),a.include(k,o),e.include(R,o),a.include(F,o),e.include(X,o),e.include(W,o),I(e),e.uniforms.add(E),e.uniforms.add(_).main.add(l`
    discardBySlice(vpos);
    ${g?l`
            vec4 texColor = texture(tex, ${to?"colorUV":"vuv0"});
            ${r(oo,"texColor.rgb /= texColor.a;")}
            discardOrAdjustAlpha(texColor);`:"vec4 texColor = vec4(1.0);"}
    vec3 viewDirection = normalize(vpos - cameraPosition);
    vec3 posWorld = vpos + localOrigin;
    vec3 upNormal = getLocalUp(posWorld);
    ${s===2?"vec3 normal = screenDerivativeNormal(vPositionLocal);":"vec3 normal = shadingNormal(vNormalWorld, viewDirection);"}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse() * getBakedOcclusion();

    float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
    float shadow = readShadow(additionalAmbientScale, vpos);

    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(
      ${r(eo,"vColor.rgb *")} matColor,
      texColor.rgb,
      vExternalColor.rgb,
      int(colorMixMode)
    );
    float opacity_ = getDefaultMaterialOpacity(texColor.a);

    ${ro?`mat3 tangentSpace = computeTangentSpace(${v?"normal":"normal, vpos, vuv0"});
           vec3 shadingNormal = computeTextureNormal(tangentSpace, ${io?"normalUV":"vuv0"});`:"vec3 shadingNormal = normal;"}

    ${r(n,l`
          float snow = getSnow(normal, upNormal);
          albedo = mix(albedo, vec3(1), snow);
          shadingNormal = mix(shadingNormal, normal, snow);
          ssao = mix(ssao, 1.0, snow);`)}

    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
    ${r((f===1||f===2)&&n,"applySnowToMRR(snow);")}

    vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${r(n,", snow")});
  `),a}var Eo=Object.freeze(Object.defineProperty({__proto__:null,build:lo},Symbol.toStringTag,{value:"Module"}));export{lo as a,Eo as b};
