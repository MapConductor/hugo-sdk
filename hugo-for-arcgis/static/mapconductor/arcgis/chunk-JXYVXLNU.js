import{a as p,b as v,c as S,e as g,g as P,h as x,i as y,j as D}from"./chunk-QHZB7KD3.js";import{a as m}from"./chunk-YCOXPAMP.js";import{f}from"./chunk-Q5FTDFC6.js";import{a as h}from"./chunk-S7RLYPRD.js";import{a,b as c}from"./chunk-3TB76LGV.js";import{a as d}from"./chunk-VLHUYQSL.js";import{a as u}from"./chunk-JJQR3F6K.js";import{a as r}from"./chunk-XIP5CAEV.js";var s=class extends v{constructor(){super(...arguments),this.clipMinCameraRelative=r(),this.clipMaxCameraRelative=r(),this.minSplatRadius=-1}},w=class extends s{constructor(){super(...arguments),this.focalLength=-1,this.tanFov=d(),this.origin=r()}};var l=class extends s{constructor(){super(...arguments),this.inverseProjectionMatrix=u()}};function j(e){let t=new h,{vertex:i,fragment:n}=t,o=e.output===8;return e.preciseDepth&&(o?t.include(g):(t.varyings.add("shadowRayDepth","vec2"),i.code.add(a`vec2 gaussianSplatPrepareParallelRayDepth(
vec2 clipPosition,
vec3 viewPosition,
vec3 gaussianScale,
mat3 gaussianRotation,
mat4 inverseProjection,
mat3 viewRotation
) {
vec4 homogeneousOrigin = inverseProjection * vec4(clipPosition, 0.0, 1.0);
mat3 viewToGaussian = gaussianRotation * transpose(viewRotation);
vec3 factorSpaceDirection = (viewToGaussian * vec3(0.0, 0.0, -1.0)) / gaussianScale;
vec3 homogeneousCenterOffset = vec3(viewPosition.xy * homogeneousOrigin.w - homogeneousOrigin.xy, 0.0);
vec3 factorSpaceOffset = (viewToGaussian * homogeneousCenterOffset) / gaussianScale;
float homogeneousPeakOffset = dot(factorSpaceDirection, factorSpaceOffset) / dot(factorSpaceDirection, factorSpaceDirection);
return vec2(-viewPosition.z * homogeneousOrigin.w + homogeneousPeakOffset, homogeneousOrigin.w);
}`)),i.uniforms.add(new m("inverseProjectionMatrix",G=>G.inverseProjectionMatrix)),n.uniforms.add(f),n.constants.add("depthBias","float",p),n.main.add(a`
      float rayDepth = ${o?"gaussianSplatRayDepth()":"shadowRayDepth.x / (shadowRayDepth.y == 0.0 ? 1.0 : shadowRayDepth.y)"};
      float linearDepth = (rayDepth - nearFar.x) / (nearFar.y - nearFar.x);
      float slopeBias = 2.0 * max(abs(dFdx(linearDepth)), abs(dFdy(linearDepth)));
      ${c(!o,a`if (shadowRayDepth.y == 0.0) { discard; }`)}
      if (rayDepth < nearFar.x || rayDepth > nearFar.y) {
        discard;
      }
      gl_FragDepth = min(linearDepth + depthBias + slopeBias, 1.0);
    `)),t.include(S,e),i.constants.add("alphaCutoff","float",.25),i.constants.add("depthBias","float",p),i.code.add(a`float safeClipW(float clipW) {
return abs(clipW) < 1e-7 ? (clipW < 0.0 ? -1e-7 : 1e-7) : clipW;
}`),i.code.add(a`vec3 computeProjectivePixelGradient(
vec3 clipGradient,
vec3 clipWGradient,
float clipValue,
float safeW,
float invWSquared,
float halfScreenSize
) {
return (clipGradient * safeW - clipValue * clipWGradient) * invWSquared * halfScreenSize;
}`),i.code.add(a`float biasDepth(float linearDepth) {
return min(linearDepth + depthBias, 1.0);
}`),i.main.add(`
    uint gaussianIndex = fetchOrderedGaussianIndex(uint(gl_InstanceID));
    uvec4 packedGaussian = fetchPackedGaussian(gaussianIndex);

    float opacity = unpackOpacity(packedGaussian);

    ${P(e,"alphaCutoff")}

    ${x}

    vec4 projPos = proj * viewPos;
    float safeW = safeClipW(projPos.w);
    float invWSquared = 1.0 / (safeW * safeW);
    vec2 halfScreenSize = 0.5 / inverseScreenSize;
    float maxShadowSplatRadius = max(halfScreenSize.x, halfScreenSize.y);

    // Projection matrix columns are the clip-space derivatives with respect to view-space xyz.
    vec3 clipWGradient = vec3(proj[0][3], proj[1][3], proj[2][3]);
    vec3 pixelXGradient = computeProjectivePixelGradient(
      vec3(proj[0][0], proj[1][0], proj[2][0]),
      clipWGradient,
      projPos.x,
      safeW,
      invWSquared,
      halfScreenSize.x
    );
    vec3 pixelYGradient = computeProjectivePixelGradient(
      vec3(proj[0][1], proj[1][1], proj[2][1]),
      clipWGradient,
      projPos.y,
      safeW,
      invWSquared,
      halfScreenSize.y
    );
    vec3 covariance2D = computeProjectedGaussianCovariance2D(pixelXGradient, pixelYGradient, gaussianScale, gaussianRotation, view);
    float minimumRadiusOpacity = opacity;
    float opacityScale = regularizeGaussianCovariance(covariance2D);
    opacity *= opacityScale;
    if (opacity < alphaCutoff) {
      return;
    }

    ${y("log(alphaCutoff) - log(opacity)","minimumRadiusOpacity")}

    // Avoid invalid/extremely large footprints.
    if (maxRadius < 0.0 || maxRadius > maxShadowSplatRadius) {
      return;
    }

    vec3 ndcPos = projPos.xyz / safeW;
    ${D}
    float linearDepth = (-viewPos.z - nearFar.x) / (nearFar.y - nearFar.x);
    float biasedDepth = biasDepth(linearDepth);

    vec2 clipPos = ndcPos.xy + offsetFromCenter * clipSpacePixelScale - inverseScreenSize;
    ${c(e.preciseDepth,o?a`vec3 rayView = reconstructViewRay(clipPos, inverseProjectionMatrix);
rayGaussianFactor = computeGaussianRayFactor(
rayView, cameraRelativePosition, gaussianScale, gaussianRotation, mat3(view)
);`:a`shadowRayDepth = gaussianSplatPrepareParallelRayDepth(
clipPos, viewPos.xyz, gaussianScale, gaussianRotation, inverseProjectionMatrix, mat3(view)
);`)}
    gl_Position = vec4(clipPos, biasedDepth * 2.0 - 1.0, 1.0);
  `),t}var V=Object.freeze(Object.defineProperty({__proto__:null,GaussianSplatShadowPassParameters:l,build:j},Symbol.toStringTag,{value:"Module"}));export{w as a,l as b,j as c,V as d};
