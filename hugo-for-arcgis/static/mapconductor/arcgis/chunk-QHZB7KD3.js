import{a as u}from"./chunk-TLZ5BXQ2.js";import{a as w}from"./chunk-JA77R3OU.js";import{f as v}from"./chunk-AJZYXEDO.js";import{a as f,c as g,d as y,f as P,l as S}from"./chunk-Q5FTDFC6.js";import{a as h}from"./chunk-RGKZSY4H.js";import{a as G}from"./chunk-6GL5J5YA.js";import{a as s}from"./chunk-VAX6CDPD.js";import{a as m}from"./chunk-V2KMZWAI.js";import{a as p}from"./chunk-AWPBUZDX.js";import{a as e,b as c}from"./chunk-3TB76LGV.js";import{a as d}from"./chunk-XIP5CAEV.js";var Y=.00122072;function z(a){a.code.add(e`vec3 computeProjectedGaussianCovariance2D(
vec3 pixelXGradient,
vec3 pixelYGradient,
vec3 scale,
mat3 rotation,
mat4 view
) {
mat3 viewToWorld = transpose(mat3(view));
vec3 scaledAxisX = scale * (rotation * (viewToWorld * pixelXGradient));
vec3 scaledAxisY = scale * (rotation * (viewToWorld * pixelYGradient));
return vec3(dot(scaledAxisX, scaledAxisX), dot(scaledAxisX, scaledAxisY), dot(scaledAxisY, scaledAxisY));
}
float regularizeGaussianCovariance(inout vec3 covariance2D) {
float originalDeterminant = covariance2D.x * covariance2D.z - covariance2D.y * covariance2D.y;
const float covarianceRegularization = 0.3;
covariance2D.x += covarianceRegularization;
covariance2D.z += covarianceRegularization;
float regularizedDeterminant = covariance2D.x * covariance2D.z - covariance2D.y * covariance2D.y;
return sqrt(max(0.0, originalDeterminant / regularizedDeterminant));
}
vec3 computeGaussianCovariance2D(
vec3 viewSpaceCenter,
float focalLength,
vec2 tanFov,
vec3 scale,
mat3 rotation,
mat4 view
) {
vec4 viewSpacePoint = vec4(viewSpaceCenter, 1);
vec2 clampLimit = 1.3 * tanFov;
vec2 normalized = viewSpacePoint.xy / viewSpacePoint.z;
viewSpacePoint.xy = clamp(normalized, -clampLimit, clampLimit) * viewSpacePoint.z;
float invZ = 1.0 / viewSpacePoint.z;
float invZSquared = invZ * invZ;
vec3 pixelXGradient = vec3(focalLength * invZ, 0.0, -(focalLength * viewSpacePoint.x) * invZSquared);
vec3 pixelYGradient = vec3(0.0, focalLength * invZ, -(focalLength * viewSpacePoint.y) * invZSquared);
return computeProjectedGaussianCovariance2D(pixelXGradient, pixelYGradient, scale, rotation, view);
}`)}function x(a){a.code.add(e`float computeGaussianCovarianceDeterminant(vec3 covariance2D) {
return covariance2D.x * covariance2D.z - covariance2D.y * covariance2D.y;
}
vec2 computeGaussianCovarianceEigenvalues(vec3 covariance2D) {
float mid = 0.5 * (covariance2D.x + covariance2D.z);
float radius = length(vec2((covariance2D.x - covariance2D.z) * 0.5, covariance2D.y));
return vec2(mid + radius, mid - radius);
}
float computeGaussianEllipseThreshold(float gaussianLogAlphaCutoff) {
return max(0.0, -2.0 * gaussianLogAlphaCutoff);
}
bool rejectGaussianByMinimumRadius(float maxRadius, float opacity, float minSplatRadius) {
return minSplatRadius > 0.0 && maxRadius * opacity < minSplatRadius;
}
vec2 computeGaussianScreenRadii(vec3 covariance2D, float gaussianEllipseThreshold) {
return ceil(sqrt(covariance2D.xz * gaussianEllipseThreshold));
}
bool rejectGaussianByScreenBounds(vec2 ndcPosition, vec2 screenRadii, vec2 clipSpacePixelScale) {
vec2 radiusNDC = screenRadii * clipSpacePixelScale;
return any(greaterThan(abs(ndcPosition) - radiusNDC, vec2(1.0)));
}
vec2 computeGaussianUnitQuadCorner(int vertexID) {
return vec2((vertexID << 1) & 2, vertexID & 2) - 1.0;
}
float evaluateGaussianExponent(vec2 canonicalCoordinates) {
return -0.5 * dot(canonicalCoordinates, canonicalCoordinates);
}`)}function C(a){a.code.add(e`
    uint fetchOrderedGaussianIndex(uint instanceID) {
      uint orderTextureWidth = uint(textureSize(splatOrderTexture, 0).x);
      uint x = instanceID % orderTextureWidth;
      uint y = instanceID / orderTextureWidth;

      return texelFetch(splatOrderTexture, ivec2(x, y), 0).r;
    }

    uvec4 fetchPackedGaussian(uint gaussianIndex) {
      uint gaussianIndexX = gaussianIndex & ${e.uint(I)};
      uint gaussianIndexY = gaussianIndex >> ${e.uint(q)};

      return texelFetch(splatAtlasTexture, ivec2(gaussianIndexX, gaussianIndexY), 0);
    }

    uint fetchGaussianPageIndex(uint gaussianIndex) {
      return gaussianIndex >> ${e.uint(M)};
    }

    uvec4 fetchPackedGaussianHeader(uint gaussianIndex) {
      uint pageIndex = fetchGaussianPageIndex(gaussianIndex);
      uint headerTextureWidth = uint(textureSize(splatHeaderTexture, 0).x);
      uint headerIndexX = pageIndex % headerTextureWidth;
      uint headerIndexY = pageIndex / headerTextureWidth;

      return texelFetch(splatHeaderTexture, ivec2(headerIndexX, headerIndexY), 0);
    }

    vec3 fetchGaussianCameraRelativePosition(uint gaussianIndex, uvec4 packedGaussian) {
      uvec4 packedHeader = fetchPackedGaussianHeader(gaussianIndex);
      vec3 tileOriginRelativePosition = unpackTileOriginRelativePosition(packedGaussian);

      return unpackCameraRelativeGaussianPosition(packedHeader, tileOriginRelativePosition);
    }
  `)}var I=4095,q=Math.log2(4096),M=Math.log2(1024);var D=class extends m{constructor(){super(...arguments),this.tileCameraPosition=d(),this.cameraDelta=d()}};function k(a){a.code.add(e`float unpackOpacity(uvec4 packedGaussian) {
return float((packedGaussian.w >> 24u) & 0xffu) / 255.0;
}
vec4 unpackColor(uvec4 packedGaussian) {
vec4 color;
color.r = float((packedGaussian.w >> 1u) & 0xfeu);
color.g = float((packedGaussian.w >> 9u) & 0xffu);
color.b = float((packedGaussian.w >> 16u) & 0xfeu);
color.a = float((packedGaussian.w >> 24u) & 0xffu);
return color / 255.0;
}`),a.code.add(e`vec3 unpackScale(uvec4 packedGaussian) {
uint sx = (packedGaussian.z >> 10u) & 0xffu;
uint sy = (packedGaussian.z >> 18u) & 0xffu;
uint szLow = (packedGaussian.z >> 26u) & 0x3fu;
uint szHigh = packedGaussian.a & 0x3u;
uint sz = szLow | (szHigh << 6u);
return exp(vec3(sx, sy, sz) / 16.0 - 10.0);
}`),a.code.add(e`const uint MASK_9_BITS = 0x1FFu;
const float SQRT_HALF = 0.7071067811865476;
vec4 unpackQuaternion(uvec4 packedGaussian) {
uint packedRotation = packedGaussian.x;
uint largestComponent = packedRotation >> 30u;
uvec3 bitfields = uvec3(packedRotation) >> uvec3(0u, 10u, 20u);
vec3 components = SQRT_HALF * vec3(bitfields & uvec3(MASK_9_BITS)) / float(MASK_9_BITS);
components = mix(components, -components, notEqual((bitfields >> 9u) & uvec3(1u), uvec3(0u)));
vec4 quaternion = vec4(components, sqrt(1.0 - dot(components, components)));
return largestComponent == 0u ? quaternion.wzyx :
largestComponent == 1u ? quaternion.zwyx :
largestComponent == 2u ? quaternion.zywx : quaternion.zyxw;
}`),a.code.add(e`vec3 unpackTileOriginRelativePosition(uvec4 packedGaussian) {
uint packedPositionLow = packedGaussian.y;
uint packedPositionHigh = packedGaussian.z;
uint x = packedPositionLow & 0x3FFFu;
uint y = (packedPositionLow >> 14u) & 0x3FFFu;
uint zLow = (packedPositionLow >> 28u) & 0xFu;
uint zHigh = packedPositionHigh & 0x3FFu;
uint z = zLow | (zHigh << 4u);
return vec3(float(x), float(y), float(z));
}`),a.uniforms.add(new s("tileCameraPosition",i=>i.tileCameraPosition),new s("cameraDelta",i=>i.cameraDelta)).code.add(e`vec3 unpackCameraRelativeGaussianPosition(uvec4 packedHeader, highp vec3 position) {
vec3 tileOrigin = uintBitsToFloat(packedHeader.xyz);
float invPosScale = 1.0 / exp2(float(packedHeader.w & 0xfu));
vec3 delta = tileOrigin.xyz - tileCameraPosition;
vec3 cameraRelativePosition = position * invPosScale + delta * 2.048 - cameraDelta;
return cameraRelativePosition;
}`)}function F(a){a.code.add(e`mat3 quaternionToRotationMatrix(vec4 q) {
float x2 = q.x + q.x;
float y2 = q.y + q.y;
float z2 = q.z + q.z;
float xx = x2 * q.x;
float yy = y2 * q.y;
float zz = z2 * q.z;
float xy = x2 * q.y;
float xz = x2 * q.z;
float yz = y2 * q.z;
float wx = x2 * q.w;
float wy = y2 * q.w;
float wz = z2 * q.w;
return mat3(
1.0 - (yy + zz), xy - wz, xz + wy,
xy + wz, 1.0 - (xx + zz), yz - wx,
xz - wy, yz + wx, 1.0 - (xx + yy)
);
}`)}function A(a,i){let{clippingEnabled:n}=i,{fragment:r,varyings:l,vertex:o}=a;l.add("gaussianCoordinates","vec2"),l.add("gaussianLogAlphaCutoff","float"),l.add("fragmentPositionCameraRelative","vec3"),o.uniforms.add(new u("splatOrderTexture",t=>t.splatOrder),new u("splatAtlasTexture",t=>t.splatAtlas),new u("splatHeaderTexture",t=>t.splatHeader),new p("minSplatRadius",t=>t.minSplatRadius),S,g,f,P),n&&(o.uniforms.add(new s("clipMin",t=>t.clipMinCameraRelative),new s("clipMax",t=>t.clipMaxCameraRelative)),r.uniforms.add(new s("clipMin",t=>t.clipMinCameraRelative),new s("clipMax",t=>t.clipMaxCameraRelative))),o.include(k),o.include(C),o.include(F),o.include(z),o.include(x),o.include(v,i),r.include(x),r.include(v,i),r.main.add(e`
    ${O(i)}
  `)}function ya(a,i){if(a.include(A,i),a.vertex.uniforms.add(new p("focalLength",n=>n.focalLength),new h("tanFov",n=>n.tanFov)),!i.preciseDepth){a.fragment.code.add(e`float gaussianSplatDepth() {
return gl_FragCoord.z;
}`);return}a.include(L),a.vertex.uniforms.add(y),a.fragment.include(G),a.fragment.code.add(e`float gaussianSplatDepth() {
float rayDepth = gaussianSplatRayDepth();
return delinearizeDepth(-rayDepth);
}`)}function L(a){a.varyings.add("rayGaussianFactor","vec4"),a.vertex.code.add(e`vec3 reconstructViewRay(vec2 clipPosition, mat4 inverseProjection) {
vec3 rayViewPoint = (inverseProjection * vec4(clipPosition, -1.0, 1.0)).xyz;
return vec3(-rayViewPoint.xy / rayViewPoint.z, -1.0);
}
vec4 computeGaussianRayFactor(
vec3 rayView,
vec3 cameraRelativePosition,
vec3 gaussianScale,
mat3 gaussianRotation,
mat3 viewRotation
) {
vec3 inverseGaussianScale = 1.0 / gaussianScale;
vec3 rayGaussianFactorCenter = (gaussianRotation * cameraRelativePosition) * inverseGaussianScale;
vec3 rayGaussianFactorRay = (gaussianRotation * (transpose(viewRotation) * rayView)) * inverseGaussianScale;
return vec4(rayGaussianFactorRay, dot(rayGaussianFactorCenter, rayGaussianFactorRay));
}`);let i=e`float gaussianSplatRayDepth() {
return rayGaussianFactor.w / dot(rayGaussianFactor.xyz, rayGaussianFactor.xyz);
}`;a.vertex.code.add(i),a.fragment.code.add(i)}function Pa(a){a.uniforms.add(new u("splatFadingTexture",i=>i.splatFading)),a.code.add(e`float applyGaussianSplatFading(float opacity, uint gaussianIndex) {
uint pageIndex = fetchGaussianPageIndex(gaussianIndex);
uint fadingTextureWidth = uint(textureSize(splatFadingTexture, 0).x);
uint fadeX = pageIndex % fadingTextureWidth;
uint fadeY = pageIndex / fadingTextureWidth;
uint opacityModifier = texelFetch(splatFadingTexture, ivec2(fadeX, fadeY), 0).r;
return opacity * float(opacityModifier) / 255.0;
}`)}function E(a,i){let{clippingEnabled:n,hasSlicePlane:r}=a;return e`
    gl_Position = ${w};

    if (opacity < ${i}) {
      return;
    }

    vec3 cameraRelativePosition = fetchGaussianCameraRelativePosition(gaussianIndex, packedGaussian);

    ${c(n,e`
        if (cameraRelativePosition.x < clipMin.x || cameraRelativePosition.y < clipMin.y || cameraRelativePosition.z < clipMin.z ||
          cameraRelativePosition.x > clipMax.x || cameraRelativePosition.y > clipMax.y || cameraRelativePosition.z > clipMax.z) {
          return;
        }
      `)}

    ${c(r,e`
        if (rejectBySlice(cameraRelativePosition)) {
          return;
        }
      `)}

    vec4 viewPos = vec4(mat3(view) * cameraRelativePosition, 1.0);

    if (viewPos.z > -nearFar.x || viewPos.z < -nearFar.y) {
      return;
    }
  `}var H=e`vec3 gaussianScale = unpackScale(packedGaussian);
mat3 gaussianRotation = quaternionToRotationMatrix(unpackQuaternion(packedGaussian));`;function $(a,i){return e`
    float determinant = computeGaussianCovarianceDeterminant(covariance2D);
    if (determinant <= 0.0) {
      return;
    }

    vec2 eigenvalues = computeGaussianCovarianceEigenvalues(covariance2D);
    gaussianLogAlphaCutoff = ${a};
    float gaussianEllipseThreshold = computeGaussianEllipseThreshold(gaussianLogAlphaCutoff);
    vec2 screenRadii = computeGaussianScreenRadii(covariance2D, gaussianEllipseThreshold);
    float maxRadius = ceil(sqrt(eigenvalues.x * gaussianEllipseThreshold));

    if (rejectGaussianByMinimumRadius(maxRadius, ${i}, minSplatRadius)) {
      return;
    }
  `}var X=e`vec2 clipSpacePixelScale = 2.0 * inverseScreenSize;
if (rejectGaussianByScreenBounds(ndcPos.xy, screenRadii, clipSpacePixelScale)) {
return;
}
vec2 quadCorner = computeGaussianUnitQuadCorner(gl_VertexID);
gaussianCoordinates = quadCorner * sqrt(gaussianEllipseThreshold);
float inverseRadiusX = inversesqrt(covariance2D.x);
vec2 choleskyAxisX = covariance2D.xy * inverseRadiusX;
vec2 choleskyAxisY = vec2(0.0, sqrt(determinant) * inverseRadiusX);
vec2 offsetFromCenter = gaussianCoordinates.x * choleskyAxisX + gaussianCoordinates.y * choleskyAxisY;`;function Sa(a,i){return e`
    ${E(a,e.float(i))}

    ${H}
    vec3 covariance2D = computeGaussianCovariance2D(viewPos.xyz, focalLength, tanFov, gaussianScale, gaussianRotation, view);
    float minimumRadiusOpacity = opacity;
    float opacityScale = regularizeGaussianCovariance(covariance2D);
    opacity *= opacityScale;
    if (opacity < ${e.float(i)}) {
      return;
    }

    ${$(`${e.float(Math.log(i))} - log(opacity)`,"minimumRadiusOpacity")}
    ${j(a)}
  `}function j(a){return e`
    vec4 projPos = proj * viewPos;
    float invW = 1.0 / (projPos.w + 1e-7);
    vec3 ndcPos = projPos.xyz * invW;
    ${X}

    float viewSpacePixelScale = -viewPos.z / focalLength;
    vec3 fragmentViewOffset = vec3(offsetFromCenter * viewSpacePixelScale, 0.0);
    fragmentPositionCameraRelative = cameraRelativePosition + transpose(mat3(view)) * fragmentViewOffset;

    vec2 quadClipPosition = ndcPos.xy + offsetFromCenter * clipSpacePixelScale - inverseScreenSize;
    ${c(a.preciseDepth,e`
        vec3 rayView = reconstructViewRay(quadClipPosition, inverseProjectionMatrix);
        rayGaussianFactor = computeGaussianRayFactor(
          rayView, cameraRelativePosition, gaussianScale, gaussianRotation, mat3(view)
        );
      `)}
    gl_Position = vec4(quadClipPosition, ndcPos.z, 1.0);
  `}function O(a){let{clippingEnabled:i,hasSlicePlane:n}=a;return e`
    ${c(i,e`
        if (fragmentPositionCameraRelative.x < clipMin.x || fragmentPositionCameraRelative.y < clipMin.y || fragmentPositionCameraRelative.z < clipMin.z ||
          fragmentPositionCameraRelative.x > clipMax.x || fragmentPositionCameraRelative.y > clipMax.y || fragmentPositionCameraRelative.z > clipMax.z) {
          discard;
        }
      `)}
    ${c(n,e`if (rejectBySlice(fragmentPositionCameraRelative)) { discard; }`)}

    float gaussianExponent = evaluateGaussianExponent(gaussianCoordinates);
    if (gaussianExponent > 0.0 || gaussianExponent < gaussianLogAlphaCutoff) {
      discard;
    }
  `}export{Y as a,D as b,A as c,ya as d,L as e,Pa as f,E as g,H as h,$ as i,X as j,Sa as k};
