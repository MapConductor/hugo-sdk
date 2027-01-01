import{a as z,b as A}from"./chunk-VSWW6WD3.js";import{a as c}from"./chunk-WUP3LKTP.js";import{a as O}from"./chunk-4GSEZ3LM.js";import{a as F}from"./chunk-W5JQEGQG.js";import{a as U}from"./chunk-CZ7BFL73.js";import{d as T}from"./chunk-Q5FTDFC6.js";import{a as S}from"./chunk-DOY5YOWM.js";import{a as r}from"./chunk-7ZVQJDKG.js";import{a as b}from"./chunk-2MMGECSC.js";import{a as M}from"./chunk-CDSVA4D7.js";import{a as y}from"./chunk-S7RLYPRD.js";import{a as V}from"./chunk-5GB2UER2.js";import{a as s}from"./chunk-G64CDSRX.js";import{a as x}from"./chunk-V2KMZWAI.js";import{a as D}from"./chunk-2PTJJN7O.js";import{a as P}from"./chunk-UFVR4UFU.js";import{a as g}from"./chunk-ZS7V4QV6.js";import{a as h}from"./chunk-3TB76LGV.js";import{e as u}from"./chunk-QWTFQRYT.js";import{a as v}from"./chunk-VLHUYQSL.js";import{a as p,d as l}from"./chunk-JJQR3F6K.js";import{a as d,m}from"./chunk-XIP5CAEV.js";var n=class extends g{constructor(o,i,t,e){super(o,"float",2,(N,R,_)=>N.setUniform1fv(o,t(R,_),e),i)}};var w=class extends x{},f=class extends z{constructor(){super(...arguments),this.observerOffset=d(),this.fovs=v(),this.headingAndTilt=v(),this.upVector=m,this.targetVector=d(),this.projectionMatrices=l.flat(),this.viewMatrices=l.flat(),this.volumeOffset=0}};function C(a){let o=new y,i=o.fragment;o.include(M),o.include(A),o.outputs.add("fragColor","vec4",0),i.include(b),i.include(O),i.uniforms.add(T,new S("inverseViewNormalMatrix",({camera:e})=>u(I,e.viewInverseTransposeMatrix)),new U("depthTexture",e=>e.mainDepth),new P("normalMap",e=>e.normals),new s("viewshedObserverOffset",e=>e.observerOffset),new s("viewshedTargetVector",e=>e.targetVector),new s("viewshedUpVector",e=>e.upVector),new r("viewshedFOVs",e=>e.fovs),new r("viewshedHeadingAndTilt",e=>e.headingAndTilt),new r("viewshedNearFar",e=>e.shadowMap?.nearFar??[1,100]),new V("viewshedVolumeOffset",e=>e.volumeOffset),new D("viewshedShadowMap",e=>e.shadowMap?.depthTexture),new c("viewshedProjectionMatrices",e=>e.projectionMatrices,6),new c("viewshedViewMatrices",e=>e.viewMatrices,6),new F("viewshedNumFaces",e=>e.shadowMap?.numActiveFaces??0),new n("viewshedAtlasRegions",24,e=>e.shadowMap?.atlasRegions.flat()??j));let t=.5;return i.constants.add("viewshedAlpha","float",t),i.constants.add("visibleColor","vec4",[0,t,0,t]),i.constants.add("occludedColor","vec4",[t,0,0,t]),i.code.add(h`vec2 getViewshedUv(vec4 worldPosition, int face) {
mat4 viewshedMatrix = viewshedProjectionMatrices[face];
vec4 viewshedUv4 = viewshedMatrix * worldPosition;
vec3 viewshedUv = viewshedUv4.xyz / viewshedUv4.w;
return viewshedUv.xy;
}
float viewshedDepthToFloat(float depth) {
return (depth - viewshedNearFar[0]) / (viewshedNearFar[1] - viewshedNearFar[0]);
}
float getOrthographicDepthToViewshed(vec4 worldPosition, int face) {
mat4 viewshedViewMatrix = viewshedViewMatrices[face];
vec4 viewshedUv4 = viewshedViewMatrix * worldPosition;
vec3 viewshedUv = viewshedUv4.xyz / viewshedUv4.w;
float depth = -viewshedUv.z;
return viewshedDepthToFloat(depth);
}
float viewshedReadShadowMapDepth(sampler2D _viewshedShadowmap, ivec2 uv) {
return texelFetch(_viewshedShadowmap, uv, 0).r;
}
float viewshedFilterShadow(sampler2D _viewshedShadowmap, vec2 uv) {
vec2 uvScaled = uv * vec2(textureSize(_viewshedShadowmap, 0));
vec2 st    = fract(uvScaled);
ivec2 base = ivec2(uvScaled);
float s00 = viewshedReadShadowMapDepth( _viewshedShadowmap, ivec2(base.x,     base.y    ));
float s10 = viewshedReadShadowMapDepth( _viewshedShadowmap, ivec2(base.x + 1, base.y    ));
float s11 = viewshedReadShadowMapDepth( _viewshedShadowmap, ivec2(base.x + 1, base.y + 1));
float s01 = viewshedReadShadowMapDepth( _viewshedShadowmap, ivec2(base.x,     base.y + 1));
return mix(mix(s00, s10, st.x), mix(s01, s11, st.x), st.y);
}
float viewshedTextureAtlasLookup(sampler2D _viewshedShadowmap, vec2 uv, vec4 atlasRegion) {
vec2 atlasScale = atlasRegion.zw - atlasRegion.xy;
vec2 uvAtlas = fract(uv) * atlasScale + atlasRegion.xy;
return viewshedFilterShadow(_viewshedShadowmap, uvAtlas);
}
float getDepthFromShadowMap(vec2 uv, int face) {
int index = 4 * face;
float umin = viewshedAtlasRegions[index];
float umax = viewshedAtlasRegions[index + 1];
float vmin = viewshedAtlasRegions[index + 2];
float vmax = viewshedAtlasRegions[index + 3];
vec4 atlasRegion = vec4(umin, vmin, umax, vmax);
return viewshedTextureAtlasLookup(viewshedShadowMap, uv, atlasRegion);
}
struct ViewshedPoint {
int face;
vec2 uv;
bool isWithin;
float orthographicDepth;
};
mat3 rotationMatrix(vec3 axis, float angle)
{
float s = sin(angle);
float c = cos(angle);
float oc = 1.0 - c;
return mat3(
oc * axis.xxz * axis.xyx + vec3(c, axis.zy) * vec3(1., -s, s),
oc * axis.xyy * axis.yyz + vec3(axis.z, c, axis.x) * vec3(s, 1., -s),
oc * axis.zyz * axis.xzz + vec3(axis.yx, c) * vec3(-s, s, 1.)
);
}
float distanceToPlane(vec3 position, vec3 normal) {
return dot(position, normal);
}
bool outsideViewshed(float distance) {
return distance > -viewshedVolumeOffset;
}
bool isWithinViewshed(vec3 position) {
float positionLength = length(position - viewshedObserverOffset);
float farSphereDistance = positionLength - viewshedNearFar[1];
if (outsideViewshed(farSphereDistance)) { return false; }
float nearSphereDistance = viewshedNearFar[0] - positionLength;
if (outsideViewshed(nearSphereDistance)) { return false; }
vec3 westVector = normalize(cross(viewshedUpVector, viewshedTargetVector));
bool leftOfTarget = distanceToPlane(position, westVector) > 0.0;
if (viewshedFOVs[0] < TWO_PI) {
float horAngle = viewshedFOVs[0] / 2.0;
horAngle = leftOfTarget ? horAngle : -horAngle;
vec3 sideVector = viewshedTargetVector * rotationMatrix(viewshedUpVector, horAngle);
bool inFront = distanceToPlane(position, sideVector) > 0.0;
if (inFront) {
vec3 sideNormal = cross(viewshedUpVector, sideVector) * (leftOfTarget ? 1. : -1.);
float sideDistance = distanceToPlane(position, normalize(sideNormal));
if (outsideViewshed(sideDistance)) { return false; }
} else if (viewshedFOVs[0] < PI) { return false; }
}
if (viewshedFOVs[1] < PI) {
float t = dot(viewshedUpVector, position);
vec3 nProjVector = normalize(position - t * viewshedUpVector);
float heading = acos(clamp(dot(normalize(viewshedTargetVector), nProjVector), -1.0, 1.0));
heading = leftOfTarget ? heading : -heading;
bool aboveTarget = distanceToPlane(position, viewshedUpVector) > 0.0;
float verFOV = viewshedFOVs[1] / 2.0;
verFOV = aboveTarget ? -verFOV : verFOV;
mat3 rotateByHeading = rotationMatrix(viewshedUpVector, heading);
vec3 sideVector = viewshedTargetVector * rotationMatrix(westVector, verFOV) * rotateByHeading;
vec3 leftVector = westVector * rotateByHeading;
vec3 sideNormal = cross(sideVector, leftVector) * (aboveTarget ? 1. : -1.);
float sideDistance = distanceToPlane(position, normalize(sideNormal));
if (outsideViewshed(sideDistance)) { return false; }
}
return true;
}
bool getViewshedPoint(vec4 localPosition, out ViewshedPoint point) {
for(int i=0; i < viewshedNumFaces; i++) {
vec2 viewshedUv = getViewshedUv(localPosition, i);
if (viewshedUv.x > 0. && viewshedUv.x < 1. && viewshedUv.y > 0. && viewshedUv.y < 1.) {
float orthoDepth = getOrthographicDepthToViewshed(localPosition, i);
if (orthoDepth >= 0.) {
bool isWithin = isWithinViewshed(localPosition.xyz);
point = ViewshedPoint(i, viewshedUv, isWithin, orthoDepth);
return true;
}
}
}
return false;
}
float normalCosAngle(float linearDepth, vec3 localPosition) {
ivec2 normalIuv = ivec2(uv * vec2(textureSize(normalMap, 0)));
vec4 normalTexel = texelFetch(normalMap, normalIuv, 0);
if (normalTexel.a == 0.0) {
return -1.0;
}
vec3 normalN = normalize(normalTexel.xyz * 2.0 - 1.0);
vec3 normal =  normalize((inverseViewNormalMatrix * vec4(normalN, 1.0)).xyz);
vec3 viewingDir = normalize(localPosition);
return dot(normal, viewingDir);
}`),i.main.add(h`float depth = depthFromTexture(depthTexture, uv);
if (depth >= 1.0 || depth <= 0.0) {
return;
}
float linearDepth = linearizeDepth(depth);
vec4 localPosition = reconstructLocalPosition(gl_FragCoord.xy, linearDepth);
ViewshedPoint point;
bool foundFace = getViewshedPoint(localPosition, point);
if (!foundFace || !point.isWithin) {
return;
}
float viewshedDepth = getDepthFromShadowMap(point.uv, point.face);
float distance = point.orthographicDepth;
bool visible = distance < viewshedDepth;
fragColor = visible ? visibleColor : occludedColor;
float cosAngle = normalCosAngle(linearDepth, localPosition.xyz);
float threshold = -0.01;
if (cosAngle > threshold) {
fragColor = occludedColor;
}`),a.hasEmissive&&(o.outputs.add("fragEmission","vec4",1),i.constants.add("viewshedEmissiveAlpha","float",t**.1),i.main.add("fragEmission = vec4(vec3(0.0), viewshedEmissiveAlpha);")),o}var I=p(),j=Array(24).fill(0),le=Object.freeze(Object.defineProperty({__proto__:null,ViewshedDrawParameters:f,ViewshedPassParameters:w,build:C},Symbol.toStringTag,{value:"Module"}));export{w as a,f as b,C as c,le as d};
