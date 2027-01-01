import{a as W}from"./chunk-TYTZAI6T.js";import{a as j}from"./chunk-TK2AARQE.js";import{a as I}from"./chunk-KNO6R4L3.js";import{a as w}from"./chunk-BACOSTZU.js";import{a as d}from"./chunk-CZ7BFL73.js";import{a as b}from"./chunk-Q5FTDFC6.js";import{a as m}from"./chunk-DOY5YOWM.js";import{a as S}from"./chunk-3BXJVEWU.js";import{a as y}from"./chunk-XW2TUNVX.js";import{a as M}from"./chunk-2MMGECSC.js";import{b as B}from"./chunk-6GL5J5YA.js";import{a as v}from"./chunk-43BPFSPK.js";import{a as F}from"./chunk-CDSVA4D7.js";import{a as D}from"./chunk-S7RLYPRD.js";import{b as x}from"./chunk-MI6VGRBC.js";import{a as g}from"./chunk-V2KMZWAI.js";import{a as l}from"./chunk-UFVR4UFU.js";import{a as r}from"./chunk-AWPBUZDX.js";import{a as i,b as s}from"./chunk-3TB76LGV.js";import{c as p,m as f}from"./chunk-67YVG46W.js";function C(a){a.include(M),a.uniforms.add(new v("zProjectionMapLastFrame",o=>B(o.reprojection.lastFrameCamera))),a.code.add(i`float linearDepthFromTextureLastFrame(sampler2D depthTexture, vec2 uv) {
return linearizeDepth(depthFromTexture(depthTexture, uv), zProjectionMapLastFrame);
}`)}var u=class extends g{constructor(){super(...arguments),this.projScale=1,this.resolutionScale=1,this.accumulatedFrames=0,this.temporalSampleFrame=0,this.glowBoost=0}};function O(a){let o=new D,e=o.fragment;o.include(F),o.include(S),e.include(C),e.include(W),e.include(w),o.include(j,a),e.uniforms.add(I,b,new l("normalMap",t=>t.normalTexture),new l("depthMap",t=>t.depthTexture),new l("lastFrameGlobalIlluminationTexture",(t,c)=>t.globalIllumination??c.globalIllumination?.getTexture()),new l("lastFrameGlobalIlluminationWeightTexture",(t,c)=>t.globalIlluminationWeights??c.globalIllumination?.getTexture(f)),new d("lastFrameDepthTexture",t=>t.reprojection.lastFrameDepth?.attachment),new m("reprojectionProjectionMatrix",t=>t.reprojection.lastFrameCamera.projectionMatrix),new m("reprojectionViewMatrix",t=>t.reprojection.viewMatrix),new r("accumulatedFrames",t=>t.accumulatedFrames),new r("temporalSampleFrame",t=>t.temporalSampleFrame),new r("resolutionScale",t=>t.resolutionScale));let{hasColor:n,hasEmission:h}=a;return n&&h&&(e.uniforms.add(new r("emissionBoostFactor",t=>2.5+t.glowBoost),new y("inputScale",t=>t.reprojection.lastFrameEmission?.getTexture()?.descriptor.internalFormat===p.RGBA8?x:1),new d("lastFrameEmissionTexture",t=>t.reprojection.lastFrameEmission?.getTexture())),e.code.add(i`bool hasHitReprojectionMismatch(vec3 hit, vec2 hitReprojectedCoordinate, float colorBlendWeight) {
if (colorBlendWeight != 1.0) {
return false;
}
if (
any(lessThan(hitReprojectedCoordinate, vec2(0.0))) ||
any(greaterThanEqual(hitReprojectedCoordinate, vec2(1.0)))
) {
return true;
}
vec3 hitViewPos = reconstructPosition(hit.xy * vec2(textureSize(normalMap, 0)), -hit.z);
vec3 reprojectedHitViewPos = (reprojectionViewMatrix * vec4(hitViewPos, 1.0)).xyz;
float expectedLastFrameDepth = -reprojectedHitViewPos.z;
float storedLastFrameDepth = -linearDepthFromTextureLastFrame(
lastFrameDepthTexture,
hitReprojectedCoordinate
);
float relativeDepthMismatch = abs(storedLastFrameDepth - expectedLastFrameDepth) /
max(max(storedLastFrameDepth, expectedLastFrameDepth), 0.00001);
return relativeDepthMismatch > reprojectionMismatchThreshold;
}`)),e.constants.add("rayMarchMinReach","float",.15),e.constants.add("rayMarchMaxReach","float",a.rayMarchMaxReach),e.constants.add("rayMarchWorldReach","float",25),e.constants.add("rayMarchMaxSteps","float",a.rayMarchMaxSteps),e.constants.add("factorDaylightDirectional","float",.8),e.constants.add("highQualityIdleColorBlendStart","float",.3),e.constants.add("highQualityIdleColorBlendEnd","float",.008),e.constants.add("highQualityIdleColorBlendFrames","float",150),e.constants.add("highQualityIdleOcclusionBlendEnd","float",.008),e.constants.add("highQualityIdleOcclusionBlendExponent","float",2),e.constants.add("highQualityIdleOcclusionBlendFrames","float",60),e.constants.add("highQualityIdleOcclusionBlendStart","float",.095),e.constants.add("accumulationDitherScale","float",.0039),e.constants.add("lowQualityColorBlendWeight","float",.0028),e.constants.add("lowQualityColorDitherScale","float",.25),e.constants.add("lowQualityOcclusionBlendWeight","float",.008),e.constants.add("reprojectionMismatchThreshold","float",.01),e.constants.add("reprojectionMismatchColorScale","float",.45),e.constants.add("stableHistoryColorBlendWeight","float",.008),e.constants.add("strongHistoryOcclusionThreshold","float",.02),e.constants.add("weakHistoryOcclusionBlendWeight","float",.1),e.constants.add("weakHistoryOcclusionThreshold","float",.5),e.constants.add("storedColorBlendWeightScale","float",6),e.code.add(i`float computeIdleColorBlendWeight(float accumulatedFrames) {
float idleColorBlendProgress = clamp(accumulatedFrames / highQualityIdleColorBlendFrames, 0.0, 1.0);
return mix(highQualityIdleColorBlendStart, highQualityIdleColorBlendEnd, pow(idleColorBlendProgress, 1./5.)
);
}
float computeIdleOcclusionBlendWeight(float accumulatedFrames) {
float idleOcclusionBlendProgress = clamp(accumulatedFrames / highQualityIdleOcclusionBlendFrames, 0.0, 1.0);
return mix(highQualityIdleOcclusionBlendStart, highQualityIdleOcclusionBlendEnd,
pow(idleOcclusionBlendProgress, highQualityIdleOcclusionBlendExponent));
}
vec3 sampleCosineHemisphere(vec2 u) {
float phi = 6.28318530718 * u.x;
float radius = sqrt(u.y);
float x = radius * cos(phi);
float y = radius * sin(phi);
float z = sqrt(max(0.0, 1.0 - u.y));
return vec3(x, y, z);
}
mat3 basisFromNormal(vec3 n) {
vec3 up = abs(n.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
vec3 tangent = normalize(cross(up, n));
vec3 bitangent = cross(n, tangent);
return mat3(tangent, bitangent, n);
}
float blueNoiseDitherValue(vec2 pixel, float frame, vec2 axis, float phase) {
float scroll = 5.588238 * mod(frame, 512.0);
vec2 p = pixel + vec2(scroll);
vec2 rotated = vec2(
axis.x * p.x + axis.y * p.y,
-axis.y * p.x + axis.x * p.y
);
return fract(52.9829189 * fract(0.06711056 * rotated.x + 0.00583715 * rotated.y + phase));
}
vec4 blueNoiseDither(vec2 pixel, float frame) {
vec4 value = vec4(
blueNoiseDitherValue(pixel, frame, vec2(0.9659258, 0.25881904), 0.0),
blueNoiseDitherValue(pixel, frame, vec2(0.70710677, 0.70710677), 0.17),
blueNoiseDitherValue(pixel, frame, vec2(0.25881904, 0.9659258), 0.37),
blueNoiseDitherValue(pixel, frame, vec2(1.0, 0.0), 0.61)
);
return value * 2.0 - 1.0;
}`),o.outputs.add("fragGlobalIllumination","vec4",0),o.outputs.add("fragWeight","vec2",1),e.main.add(i`
    float depth = depthFromTexture(depthMap, uv);

    // Early out if depth is out of range, such as in the sky
    if (depth >= 1.0 || depth <= 0.0) {
      fragGlobalIllumination = vec4(0.0, 0.0, 0.0, 1.0);
      fragWeight = vec2(0.0);
      return;
    }

    // Get the normal of current fragment
    ivec2 iuv = ivec2(uv * vec2(textureSize(normalMap, 0)));

    vec4 normalTexel= texelFetch(normalMap, iuv, 0);

    // 0.0 alpha excludes the surface as a receiver (e.g. water)
    if (normalTexel.a == 0.0) {
      fragGlobalIllumination = vec4(0.0, 0.0, 0.0, 1.0);
      fragWeight = vec2(0.0);
      return;
    }
    fragGlobalIllumination = vec4(0.0, 0.0, 0.0, 0.0);

    float receiverOpacity = normalTexel.a;
    vec3 normal = normalize(normalTexel.xyz * 2.0 - 1.0);

    // Reconstruct view space position of current fragment
    float currentPixelDepth = linearizeDepth(depth);
    vec3 currentPixelPos = reconstructPosition(uv * vec2(textureSize(normalMap, 0)), currentPixelDepth);
    vec4 viewPos = vec4(currentPixelPos, 1.0);

    // Reproject current view position to last frame
    vec4 reprojectedViewPos = reprojectionViewMatrix * viewPos;
    vec4 reprojectedCoordinate = applyProjectionMat(reprojectionProjectionMatrix, reprojectedViewPos.xyz);

    // Read last frame reprojected depth and GI history
    float lastFrameDepthViewPos = -linearDepthFromTextureLastFrame(lastFrameDepthTexture, reprojectedCoordinate.xy);
    vec4 lastFrameGlobalIllumination = texture(lastFrameGlobalIlluminationTexture, reprojectedCoordinate.xy);
    float historyOcclusionBlendWeight = texture(lastFrameGlobalIlluminationWeightTexture, reprojectedCoordinate.xy).r;

    int steps;
    float occlusionBlendWeight = 1.0;
    float colorBlendWeight = 1.0;
    float idleColorBlendWeight = computeIdleColorBlendWeight(accumulatedFrames);
    float idleOcclusionBlendWeight = computeIdleOcclusionBlendWeight(accumulatedFrames);
    float reprojectionDepthMismatch = abs((lastFrameDepthViewPos + reprojectedViewPos.z) / max(lastFrameDepthViewPos, reprojectedViewPos.z));
    bool hasReprojectionMismatch = reprojectionDepthMismatch > reprojectionMismatchThreshold;
    bool isScaledGlobalIllumination = resolutionScale < 1.0;

    // Heuristic to determine blending weights and number of steps for occlusion and color
    if (hasReprojectionMismatch) {
      steps = 6;
      occlusionBlendWeight = 1.0;
    } else {
      steps = 1;
      if (historyOcclusionBlendWeight > weakHistoryOcclusionThreshold) {
        occlusionBlendWeight = weakHistoryOcclusionBlendWeight;
        colorBlendWeight = stableHistoryColorBlendWeight;
      } else if (historyOcclusionBlendWeight > strongHistoryOcclusionThreshold) {
        occlusionBlendWeight = historyOcclusionBlendWeight - 0.05;
        colorBlendWeight = stableHistoryColorBlendWeight;
      } else {
        occlusionBlendWeight = isScaledGlobalIllumination ? lowQualityOcclusionBlendWeight : idleOcclusionBlendWeight;
        colorBlendWeight = isScaledGlobalIllumination ? lowQualityColorBlendWeight : idleColorBlendWeight;
      }
    }

    vec4 randomDirectionSample;
    mat3 normalBasis = basisFromNormal(normal);
    int temporalSampleStride = min(64 / steps, 6);
    float temporalFrameOffset = mod(temporalSampleFrame, float(64 / steps));

    // For each ray determine if it hits geometry and accumulate occlusion or color
    float stepSize = 1.0 / float(steps);

    for (int i = 0; i < steps; ++i) {
      float sampleIndex = float(i * temporalSampleStride + int(temporalFrameOffset));
      randomDirectionSample = blueNoiseDither(floor(gl_FragCoord.xy), sampleIndex);
      vec2 hemisphereSample = randomDirectionSample.rg * 0.5 + 0.5;
      float offsetSample = randomDirectionSample.a * 0.5 + 0.5;
      vec3 rayDirection = normalBasis * sampleCosineHemisphere(hemisphereSample);
      float rayMarchScreenReach = rayMarchScreenReachFromWorldReach(viewPos.xyz, rayDirection, rayMarchWorldReach);
      rayMarchScreenReach = clamp(rayMarchScreenReach, rayMarchMinReach, rayMarchMaxReach);
      vec3 hit = screenSpaceIntersectionWithLimits(
        rayDirection,
        viewPos.xyz,
        normalize(viewPos.xyz),
        normal,
        offsetSample,
        rayMarchScreenReach,
        rayMarchMaxSteps
      );

      float hitOpacity = 0.0;
      if (hit.z > 0.0) {
        ivec2 normalMapSize = textureSize(normalMap, 0);
        ivec2 hitIuv = clamp(ivec2(hit.xy * vec2(normalMapSize)), ivec2(0), normalMapSize - ivec2(1));
        float storedHitOpacity = texelFetch(normalMap, hitIuv, 0).a;

        // 0.0 alpha excludes the surface as a receiver (e.g. water), but a valid ray hit still occludes as opaque
        hitOpacity = storedHitOpacity == 0.0 ? 1.0 : storedHitOpacity;

        ${s(n&&h,i`
          // Reproject the sampled hit to read emission.
          vec2 hitReprojectedCoordinate = reprojectionCoordinate(hit);
          bool rejectReprojectedHitEmission = hasHitReprojectionMismatch(hit, hitReprojectedCoordinate, colorBlendWeight);
          vec3 sourceEmission = rejectReprojectedHitEmission
            ? vec3(0.0)
            : texture(lastFrameEmissionTexture, hitReprojectedCoordinate).xyz * inputScale;
          fragGlobalIllumination.rgb += emissionBoostFactor * sourceEmission * stepSize;
          `)}
      }

      if (hitOpacity < 1.0) {
        // Occlusion - heuristic modulating sky intensity based on angle to main light
        vec4 viewMainLightDirection = view * vec4(mainLightDirection, 0.0);
        float skyModulation = pow(max(dot(rayDirection, viewMainLightDirection.xyz), 0.0), 3.0) * 5.5;
        float skyFacingWeight = clamp(3.5 * dot(viewMainLightDirection.xyz, normal), 0.0, 1.0);
        skyModulation = mix(1.0, skyModulation * (1.0 - factorDaylightDirectional) + factorDaylightDirectional, skyFacingWeight);
        fragGlobalIllumination.a += (1.0 - hitOpacity) * skyModulation * stepSize;
      }
    }

    fragGlobalIllumination.rgb *= receiverOpacity;
    fragGlobalIllumination.a = mix(1.0, fragGlobalIllumination.a, receiverOpacity);

    // Rendering trick add noise to reduce accumulation artifacts
    float accumulationDither = occlusionBlendWeight < 1.0
      ? receiverOpacity * randomDirectionSample.b * accumulationDitherScale
      : 0.0;

    ${s(n,i`
      // Accumulate emission
      float colorDitherScale = isScaledGlobalIllumination ? lowQualityColorDitherScale : 1.0;
      fragGlobalIllumination.rgb = mix(
        lastFrameGlobalIllumination.rgb + accumulationDither * colorDitherScale,
        fragGlobalIllumination.rgb,
        colorBlendWeight
      );
      // Heuristic: attenuate emission to reduce sparkling artifacts when reprojection history cannot be reused.
      if (hasReprojectionMismatch) {
        fragGlobalIllumination.rgb *= reprojectionMismatchColorScale;
      }
      `,i`
      fragGlobalIllumination.rgb = vec3(0.0);
      `)}

    // Tone-map only the accumulated RGB lighting, not alpha (inverse occlusion).
    fragGlobalIllumination.rgb = tonemapKhronosNeutral(fragGlobalIllumination.rgb);

    // Accumulate occlusion
    fragGlobalIllumination.a = mix(lastFrameGlobalIllumination.a + accumulationDither, fragGlobalIllumination.a, occlusionBlendWeight);

    // Quantize all channels after temporal blending and dithering for consistent RGBA8 storage.
    fragGlobalIllumination = quantizeGlobalIlluminationColor(fragGlobalIllumination);

    fragWeight = vec2(occlusionBlendWeight, colorBlendWeight * storedColorBlendWeightScale);
  `),o}var te=Object.freeze(Object.defineProperty({__proto__:null,GlobalIlluminationPassParameters:u,build:O},Symbol.toStringTag,{value:"Module"}));export{u as a,O as b,te as c};
