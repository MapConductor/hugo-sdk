import{a as I}from"./chunk-WL364ZD6.js";import{a as x}from"./chunk-TYTZAI6T.js";import{a as W}from"./chunk-6IQ4PC4M.js";import{a as v}from"./chunk-HO7EK3U7.js";import{a as h}from"./chunk-7ZVQJDKG.js";import{a as g}from"./chunk-3BXJVEWU.js";import{a as S}from"./chunk-2MMGECSC.js";import{a as d}from"./chunk-CDSVA4D7.js";import{a as b}from"./chunk-S7RLYPRD.js";import{a as f}from"./chunk-MI6VGRBC.js";import{a as p}from"./chunk-V2KMZWAI.js";import{a}from"./chunk-2PTJJN7O.js";import{a as n}from"./chunk-UFVR4UFU.js";import{a as i}from"./chunk-AWPBUZDX.js";import{a as l}from"./chunk-3TB76LGV.js";import{a as c}from"./chunk-VLHUYQSL.js";var r=class extends p{constructor(){super(...arguments),this.blurSize=c()}};function B(){let o=new b,t=o.fragment;o.include(d),o.include(g),o.include(I),t.include(S),t.include(v,O),t.include(x);let s=5e4;t.uniforms.add(new W("hasEmission",e=>e.reprojection.lastFrameEmission!=null),new n("depthMap",e=>e.depthTexture),new n("normalMap",e=>e.normalTexture),new a("globalIlluminationTexture",e=>e.texture),new a("globalIlluminationWeightTexture",e=>e.weightTexture),new h("blurSize",e=>e.blurSize),new i("resolutionScale",e=>e.resolutionScale),new i("projScale",(e,D)=>{let m=D.camera.distance;return m>s?Math.max(0,e.projScale-(m-s)):e.projScale}));let u=.03;return t.code.add(l`
    void accumulateBlurSample(
      vec2 sampleUv,
      float sampleOffset,
      float centerDepth,
      vec3 centerNormal,
      float depthSharpness,
      bool skipOcclusionBlur,
      inout float emissionWeightSum,
      inout vec3 emissionSum,
      inout float occlusionWeightSum,
      inout float occlusionSum,
      float centerOcclusionBlendWeight
    ) {
      vec4 sampleGlobalIllumination = texture(globalIlluminationTexture, sampleUv);
      vec3 sampleNormal = texture(normalMap, sampleUv).rgb;
      float sampleDepth = linearDepthFromTexture(depthMap, sampleUv);

      float depthDelta = sampleDepth - centerDepth;
      bool isScaledGlobalIllumination = resolutionScale < 1.0;
      float normalSimilarityWeight = globalIlluminationNormalSimilarityWeight(sampleNormal, centerNormal);
      float depthNormalCorrection = globalIlluminationDepthNormalCorrection(sampleNormal);
      vec3 emission = sampleGlobalIllumination.rgb;
      float emissionSpatialWeightMultiplier = isScaledGlobalIllumination ? ${l.float(120)} : 1.0;

      float emissionWeight = exp(
        -sampleOffset * sampleOffset * ${l.float(.04081632653061224)} * ${l.float(.1)} * emissionSpatialWeightMultiplier
        - depthDelta * depthDelta * depthSharpness * depthNormalCorrection
      );
      emissionWeight *= normalSimilarityWeight;
      emissionWeightSum += emissionWeight;
      emissionSum += emissionWeight * emission;

      if (skipOcclusionBlur) {
        return;
      }

      float occlusionSpatialKernelScale = centerOcclusionBlendWeight > ${l.float(u)}
        ? ${l.float(.08)}
        : ${l.float(1.5)};
      float occlusionWeight = exp(-sampleOffset * sampleOffset * occlusionSpatialKernelScale - depthDelta * depthDelta * depthSharpness);
      occlusionWeight *= normalSimilarityWeight;
      occlusionWeightSum += occlusionWeight;
      occlusionSum += occlusionWeight * sampleGlobalIllumination.a;
    }
  `),t.main.add(l`
    vec3 emissionSum = vec3(0.0);
    float emissionWeightSum = 0.0;

    vec4 centerGlobalIllumination = texture(globalIlluminationTexture, uv);
    float centerOcclusionBlendWeight = texture(globalIlluminationWeightTexture, uv).r;
    float centerColorBlendWeight = texture(globalIlluminationWeightTexture, uv).g;
    bool isScaledGlobalIllumination = resolutionScale < 1.0;
    bool shouldReuseCenterOcclusion = isScaledGlobalIllumination && centerOcclusionBlendWeight <= ${l.float(u)};
    bool shouldSkipLowQualityBlur = !hasEmission && shouldReuseCenterOcclusion;
    if (shouldSkipLowQualityBlur) {
      fragColor = quantizeGlobalIlluminationColor(centerGlobalIllumination);
      return;
    }

    float centerDepth = linearDepthFromTexture(depthMap, uv);
    vec3 centerNormal = texture(normalMap, uv).rgb;
    float occlusionSum = 0.0;
    float occlusionWeightSum = 0.0;

    float depthSharpness = globalIlluminationDepthSharpness(projScale, centerDepth);
    float lowQualityBlurScale = hasEmission
      ? mix(
          1.0,
          ${l.float(2.5)},
          smoothstep(0.0, ${l.float(.2)}, centerColorBlendWeight)
        )
      : 1.0;
    for (int sampleOffset = -${l.int(4)}; sampleOffset <= ${l.int(4)}; ++sampleOffset) {
      float sampleOffsetFloat = float(sampleOffset);
      vec2 sampleUv = uv + sampleOffsetFloat * blurSize * lowQualityBlurScale;
      accumulateBlurSample(
        sampleUv,
        sampleOffsetFloat,
        centerDepth,
        centerNormal,
        depthSharpness,
        shouldReuseCenterOcclusion,
        emissionWeightSum,
        emissionSum,
        occlusionWeightSum,
        occlusionSum,
        centerOcclusionBlendWeight
      );
    }

    float occlusion = shouldReuseCenterOcclusion ? centerGlobalIllumination.a : occlusionSum / occlusionWeightSum;
    vec3 blurredEmission = (emissionSum / emissionWeightSum).rgb;

    // Dither the blurred color to reduce quantization banding and wrong color accumulation.
    float dither = ditherNoise(vec4(blurredEmission, occlusion)) - ${l.float(30517578125e-15)};
    blurredEmission += isScaledGlobalIllumination ? ${l.float(.85)} * dither : dither;

    // Quantize both filtered lighting and inverse occlusion before RGBA8 storage.
    fragColor = quantizeGlobalIlluminationColor(vec4(blurredEmission, occlusion));
  `),o}var O=new f;O.useFloatBlend=!1;var _=Object.freeze(Object.defineProperty({__proto__:null,GlobalIlluminationBlurDrawParameters:r,build:B},Symbol.toStringTag,{value:"Module"}));export{r as a,B as b,_ as c};
