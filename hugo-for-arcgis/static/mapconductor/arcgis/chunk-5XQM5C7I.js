import{a as C,b as O,c as S,d as j,f as k}from"./chunk-CW3PJJWJ.js";import{d as N}from"./chunk-53K7I55R.js";import{a as w}from"./chunk-W4VRTVOH.js";import{a as b}from"./chunk-QUQE7HVD.js";import{b as $,c as z}from"./chunk-CB2OZRN2.js";import{c as F,h as M,i as R,j as I}from"./chunk-USCXLGRA.js";import{b as B,d as U}from"./chunk-F6JOFC46.js";import{b as E,c as _}from"./chunk-77WEO2JA.js";import{a as V,b as T}from"./chunk-KNO6R4L3.js";import{a as x}from"./chunk-TMICADDS.js";import{b as y}from"./chunk-FZBJXPDP.js";import{p as D}from"./chunk-7O76C72W.js";import{a as W}from"./chunk-FQJLPIM7.js";import{d as h}from"./chunk-AJZYXEDO.js";import{a as c,b as L}from"./chunk-ELTNJPSM.js";import{a as A}from"./chunk-S7RLYPRD.js";import{a as v}from"./chunk-HHWI2AAK.js";import{k as p}from"./chunk-LRDEVOBR.js";import{a as m}from"./chunk-VAX6CDPD.js";import{a as g}from"./chunk-UFVR4UFU.js";import{a as l,b as e}from"./chunk-3TB76LGV.js";function J(o){let a=new A,{attributes:G,vertex:r,fragment:i,varyings:s}=a,{output:H,offsetBackfaces:f,pbrMode:u,snowCover:n}=o,K=u===1||u===2;if(L(r,o),G.add("position","vec3"),r.inputs.add("position",()=>"position"),s.add("vpos","vec3",{invariant:!0}),a.include(D,o),a.include(C,o),a.include(y,o),a.include(j,o),!p(H))return a.include(S,o),a;a.include(k,o),c(a.vertex,o),a.include(w,o),a.include(x),f&&a.include(b),s.add("vNormalWorld","vec3"),s.add("localvpos","vec3",{invariant:!0}),a.include(v,o),a.include(O,o),a.include(o.instancedDoublePrecision?E:_,o),r.main.add(l`
    forwardDefaultMaterialExternalColor();

    vpos = getVertexInLocalOriginSpace();

    localvpos = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    vNormalWorld = dpNormal(vvLocalNormal(normalModel()));
    vpos = addVerticalOffset(vpos, localOrigin);
    vec4 basePosition = transformPosition(proj, view, vpos);

    forwardTextureCoordinates();
    forwardColorUV();
    forwardEmissiveUV();
    forwardLinearDepthToReadShadow();

    gl_Position = shouldCullByOpacity() ? vec4(1e38, 1e38, 1e38, 1.0) :
    ${e(f,"offsetBackfacingClipPosition(basePosition, vpos, vNormalWorld, cameraPosition);","basePosition;")}
  `);let{hasColorTexture:d,hasColorTextureTransform:q}=o;return i.include(I,o),i.include(F,o),a.include(N,o),i.include(h,o),a.include(W,o),c(i,o),M(i),i.uniforms.add(V,R,r.uniforms.get("localOrigin"),r.uniforms.get("view"),new m("ambient",t=>t.ambient),new m("diffuse",t=>t.diffuse)),d&&i.uniforms.add(new g("tex",t=>t.texture)),a.include($,o),i.include(B,o),i.include(z,o),i.include(U,o),i.uniforms.add(T).main.add(l`
    discardBySlice(vpos);
    vec4 texColor = ${d?`texture(tex, ${q?"colorUV":"vuv0"})`:" vec4(1.0)"};
    ${e(d,`${e(o.textureAlphaPremultiplied,"texColor.rgb /= texColor.a;")}
      discardOrAdjustAlpha(texColor);`)}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse();
    ssao *= getBakedOcclusion();

    float additionalAmbientScale = additionalDirectedAmbientLight(vpos + localOrigin);
    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
    float shadow = readShadow(additionalAmbientScale, vpos);
    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(
      ${e(o.hasVertexColors,"vColor.rgb * ")} matColor,
      texColor.rgb,
      vExternalColor.rgb,
      int(colorMixMode)
    );
    float opacity_ = getDefaultMaterialOpacity(texColor.a);

    vec3 shadingNormal = normalize(vNormalWorld);
    vec3 viewDirection = normalize(vpos - cameraPosition);
    vec3 upNormal = getLocalUp(vpos, localOrigin);

    ${e(n,`vec3 faceNormal = screenDerivativeNormal(vpos);
        float snow = getRealisticTreeSnow(faceNormal, shadingNormal, upNormal);
        albedo = mix(albedo, vec3(1), snow);`)}

    ${l`albedo *= 1.2;
            vec3 viewForward = vec3(view[0][2], view[1][2], view[2][2]);
            float alignmentLightView = clamp(dot(viewForward, -mainLightDirection), 0.0, 1.0);
            float transmittance = 1.0 - clamp(dot(viewForward, shadingNormal), 0.0, 1.0);
            float treeRadialFalloff = vColor.r;
            float backLightFactor = 0.5 * treeRadialFalloff * alignmentLightView * transmittance * (1.0 - shadow);
            additionalLight += backLightFactor * mainLightIntensity;`}

    ${e(K&&n,"applySnowToMRR(snow);")}

    vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${e(n,", 1.0")});
  `),a}var yo=Object.freeze(Object.defineProperty({__proto__:null,build:J},Symbol.toStringTag,{value:"Module"}));export{J as a,yo as b};
