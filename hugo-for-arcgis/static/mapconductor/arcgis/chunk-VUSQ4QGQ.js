import{a as F}from"./chunk-A7BW4R2M.js";import{d as R,f as A,k as L}from"./chunk-QHZB7KD3.js";import{h as b,i as y,j as C}from"./chunk-USCXLGRA.js";import{d as D}from"./chunk-F6JOFC46.js";import{b as x,d as G}from"./chunk-77WEO2JA.js";import{b as P}from"./chunk-QSHAC3GC.js";import{a as w}from"./chunk-AJZYXEDO.js";import{a as u}from"./chunk-CSHXCJ3L.js";import{a as S}from"./chunk-S7RLYPRD.js";import{b as o}from"./chunk-DPDITQ2U.js";import{a,b as s}from"./chunk-3TB76LGV.js";import{a as t}from"./chunk-BJBJFRYX.js";var i=class extends w{constructor(n){super(),this.spherical=n,this.alphaCutoff=1,this.fadingEnabled=!1,this.clippingEnabled=!1,this.writeNormals=!1,this.preciseDepth=!1,this.receiveShadows=!1,this.fragmentShading=!0,this.hasShadowHighlights=!1,this.output=0,this.hasEmission=!1,this.receiveAmbientOcclusion=!1,this.receiveGlobalIllumination=!1,this.pbrMode=0,this.useCustomDTRExponentForWater=!1,this.useFillLights=!1,this.draped=!1,this.hasColorTexture=!0}};t([o({count:3})],i.prototype,"alphaCutoff",void 0),t([o()],i.prototype,"fadingEnabled",void 0),t([o()],i.prototype,"clippingEnabled",void 0),t([o()],i.prototype,"writeNormals",void 0),t([o()],i.prototype,"preciseDepth",void 0),t([o()],i.prototype,"receiveShadows",void 0),t([o()],i.prototype,"fragmentShading",void 0),t([o()],i.prototype,"hasShadowHighlights",void 0),t([o({count:12})],i.prototype,"output",void 0),t([o()],i.prototype,"receiveAmbientOcclusion",void 0),t([o()],i.prototype,"receiveGlobalIllumination",void 0);function $(e){switch(e){case 2:return .005;case 0:return .05;default:return .01}}function U(e){let{receiveShadows:n,spherical:z}=e,l=n&&e.fragmentShading,d=l&&e.preciseDepth,c=new S,{varyings:m,vertex:r,fragment:p,outputs:v}=c;m.add("vColor","vec4"),d&&m.add("shadowReceiverRay","vec3"),c.include(R,e),e.fadingEnabled&&r.include(A),r.uniforms.add(new u("cameraPosition",g=>g.camera.eye));let h=l?p:r;h.uniforms.add(new u("cameraPosition",g=>g.camera.eye)),h.include(C,e),h.include(D,e),b(h),h.uniforms.add(y),l?c.include(x,e):n&&(r.include(P),e.hasShadowHighlights&&r.code.add(a`ivec2 getShadowHighlightCoordinates() {
vec2 screenUV = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
ivec2 screenPixel = ivec2(screenUV / inverseScreenSize);
return clamp(screenPixel, ivec2(0), textureSize(shadowHighlight, 0) - 1);
}`),G(r,e.hasShadowHighlights,"getShadowHighlightCoordinates()")),v.add("fragColor","vec4",0),v.add("fragDepthColor","vec4",1);let E=$(e.alphaCutoff),f=a`float groundLightAlignment = dot(upNormal, mainLightDirection);
float additionalAmbientScale = additionalDirectedAmbientLight(groundLightAlignment);
vec3 additionalLight = mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;`,N=a`
    vec3 viewDirection = normalize(fragmentPositionCameraRelative - cameraPosition);
    vec3 upNormal = getLocalUp(fragmentPositionCameraRelative, cameraPosition);
    ${f}
    float shadow = ${z?a`lightingGlobalFactor * (1.0 - additionalAmbientScale)`:a`0.0`};
    ${s(n,a`
        ${e.preciseDepth?a`
                float receiverDepth = gaussianSplatRayDepth();
                vec3 receiverPosition = transpose(mat3(view)) * rayView * receiverDepth;
              `:a`
                float receiverDepth = -viewPos.z;
                vec3 receiverPosition = fragmentPositionCameraRelative;
              `}
        vec3 uvzShadow = calculateUVZShadow(receiverPosition, receiverDepth, textureSize(shadowMap, 0));
        shadow = max(shadow, readShadowMaps(uvzShadow));
      `)}
    vColor.rgb = evaluateSceneLighting(upNormal, vColor.rgb, shadow, 0.0, additionalLight, viewDirection, upNormal);
  `,H=a`
    vec3 viewDirection = normalize(fragmentPositionCameraRelative - cameraPosition);
    vec3 upNormal = getLocalUp(fragmentPositionCameraRelative, cameraPosition);
    ${f}
    ${d?a`
            float shadow = max(
              lightingGlobalFactor * (1.0 - additionalAmbientScale),
              readShadowMap(shadowReceiverRay * receiverDepth, receiverDepth)
            );
          `:"float shadow = readShadow(additionalAmbientScale, fragmentPositionCameraRelative);"}
    shadedColor = evaluateSceneLighting(upNormal, vColor.rgb, shadow, 0.0, additionalLight, viewDirection, upNormal);
  `;return r.main.add(`
    uint gaussianIndex = fetchOrderedGaussianIndex(uint(gl_InstanceID));
    uvec4 packedGaussian = fetchPackedGaussian(gaussianIndex);

    // Unpack color first so very transparent splats can discard before fetching the page header.
    vColor = unpackColor(packedGaussian);
    float opacity = vColor.a;

    // Apply per-page fading before the early alpha rejection.
    ${s(e.fadingEnabled,a`opacity = applyGaussianSplatFading(opacity, gaussianIndex);
vColor.a = opacity;`)}

    ${L(e,E)}
    vColor.a = opacity;
    ${s(d,"shadowReceiverRay = transpose(mat3(view)) * rayView;")}

    // Per-fragment lighting preserves crisp shadow borders; vertex lighting reduces overdraw cost.
    ${s(l,"forwardLinearDepth(-viewPos.z);",N)}
  `),p.include(F),p.main.add(`
    float gaussianFalloff = exp(gaussianExponent);

    // Cap at 0.99 to avoid blending issues, such as seams between overlapping Gaussians.
    float alpha = min(.99f, vColor.a * gaussianFalloff);

    ${s(d,a`float receiverDepth = gaussianSplatRayDepth();`)}
    vec3 shadedColor = vColor.rgb;
    ${s(l,H)}
    fragColor = vec4(shadedColor * alpha, alpha);

    // We simulate first hit based depth using the shared opacity threshold.
    // This works because we render in front-to-back order,
    // i.e. the first hit that counts completely saturates the alpha channel
    // and further splats do not contribute.
    float depthHit = step(${a.float(.25)}, alpha);
    vec3 encodedDepth = vec3(0.0);
    if (depthHit > 0.0) {
      encodedDepth = encodeNormalizedDepthToRGB(${d?"delinearizeDepth(-receiverDepth)":"gaussianSplatDepth()"});
    }
    fragDepthColor = vec4(encodedDepth, depthHit);
  `),c}var _=Object.freeze(Object.defineProperty({__proto__:null,build:U},Symbol.toStringTag,{value:"Module"}));export{i as a,$ as b,U as c,_ as d};
