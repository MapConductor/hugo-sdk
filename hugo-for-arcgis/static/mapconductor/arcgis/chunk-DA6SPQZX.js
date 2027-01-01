import{a as B}from"./chunk-CW4QAGVI.js";import{a as k}from"./chunk-M4XT2PER.js";import{a as x}from"./chunk-SNTEJV2X.js";import{a as H}from"./chunk-CSHXCJ3L.js";import{i as W}from"./chunk-Q5FTDFC6.js";import{a as D}from"./chunk-RGKZSY4H.js";import{a as _}from"./chunk-CDSVA4D7.js";import{a as N}from"./chunk-S7RLYPRD.js";import{a as p}from"./chunk-VAX6CDPD.js";import{a as P}from"./chunk-AWPBUZDX.js";import{a as o}from"./chunk-3TB76LGV.js";import{i as R}from"./chunk-NARDSLSS.js";import{e as G,j as U}from"./chunk-BJXJRBRP.js";import{a as F}from"./chunk-VLHUYQSL.js";import{a as A}from"./chunk-LNAMPR4P.js";import{n as M}from"./chunk-DG6JIRNX.js";import{A as d,a as L,b as w,d as T,e as E,q as V,v as u,x as j}from"./chunk-7YYF3UVW.js";import{a as g}from"./chunk-XIP5CAEV.js";import{b as I}from"./chunk-53K7ED6P.js";import{l as C}from"./chunk-HIZDTUJO.js";var K=C(6);function Q(a){let n=new N;n.include(_),n.include(B,a);let{fragment:e,outputs:S}=n;S.add("fragColor","vec4",0);let{lineVerticalPlaneEnabled:h,heightManifoldEnabled:f,pointDistanceEnabled:y,intersectsLineEnabled:b,spherical:z}=a;if(h||f)if(e.uniforms.add(new P("maxPixelDistance",(i,t)=>f?t.camera.computeScreenPixelSizeAt(i.heightManifoldTarget)*2:t.camera.computeScreenPixelSizeAt(i.lineVerticalPlaneSegment.origin)*2)),e.code.add(o`float planeDistancePixels(vec4 plane, vec3 pos) {
float dist = dot(plane.xyz, pos) + plane.w;
float width = fwidth(dist);
dist /= min(width, maxPixelDistance);
return abs(dist);
}`),z){let i=(r,c,J)=>d(r,c.heightManifoldTarget,J.camera.viewMatrix),t=(r,c)=>d(r,[0,0,0],c.camera.viewMatrix);e.uniforms.add(new x("heightManifoldOrigin",(r,c)=>(i(s,r,c),t(m,c),E(m,m,s),u(l,m),l[3]=L(m),l)),new H("globalOrigin",r=>t(s,r)),new P("cosSphericalAngleThreshold",(r,c)=>1-Math.max(2,c.camera.computeRenderPixelSizeAtDistance(V(c.camera.eye,r.heightManifoldTarget)))/L(r.heightManifoldTarget))),e.code.add(o`float globeDistancePixels(float posInGlobalOriginLength) {
float dist = abs(posInGlobalOriginLength - heightManifoldOrigin.w);
float width = fwidth(dist);
dist /= min(width, maxPixelDistance);
return abs(dist);
}
float heightManifoldDistancePixels(vec4 heightPlane, vec3 pos) {
vec3 posInGlobalOriginNorm = normalize(globalOrigin - pos);
float cosAngle = dot(posInGlobalOriginNorm, heightManifoldOrigin.xyz);
vec3 posInGlobalOrigin = globalOrigin - pos;
float posInGlobalOriginLength = length(posInGlobalOrigin);
float sphericalDistance = globeDistancePixels(posInGlobalOriginLength);
float planarDistance = planeDistancePixels(heightPlane, pos);
return cosAngle < cosSphericalAngleThreshold ? sphericalDistance : planarDistance;
}`)}else e.code.add(o`float heightManifoldDistancePixels(vec4 heightPlane, vec3 pos) {
return planeDistancePixels(heightPlane, pos);
}`);if(y&&(e.uniforms.add(new P("maxPixelDistance",(i,t)=>t.camera.computeScreenPixelSizeAt(i.pointDistanceTarget)*2)),e.code.add(o`float sphereDistancePixels(vec4 sphere, vec3 pos) {
float dist = distance(sphere.xyz, pos) - sphere.w;
float width = fwidth(dist);
dist /= min(width, maxPixelDistance);
return abs(dist);
}`)),b&&e.uniforms.add(W).code.add(o`float lineDistancePixels(vec3 start, vec3 dir, float radius, vec3 pos) {
float distance = length(cross(dir, pos - start)) / (length(pos) * screenPixelSizePerDistance);
return abs(distance) - radius;
}`),(h||b)&&e.code.add(o`bool pointIsWithinLine(vec3 pos, vec3 start, vec3 end) {
vec3 dir = end - start;
float t2 = dot(dir, pos - start);
float l2 = dot(dir, dir);
return t2 >= 0.0 && t2 <= l2;
}`),e.main.add(o`vec3 pos;
vec3 normal;
float angleCutoffAdjust;
float depthDiscontinuityAlpha;
if (!laserlineReconstructFromDepth(pos, normal, angleCutoffAdjust, depthDiscontinuityAlpha)) {
fragColor = vec4(0.0);
return;
}
vec4 color = vec4(0.0);`),f){e.uniforms.add(new D("angleCutoff",t=>v(t)),new x("heightPlane",(t,r)=>q(t.heightManifoldTarget,t.renderCoordsHelper.worldUpAtPosition(t.heightManifoldTarget,s),r.camera.viewMatrix)));let i=z?o`normalize(globalOrigin - pos)`:o`heightPlane.xyz`;e.main.add(o`
      vec2 angleCutoffAdjusted = angleCutoff - angleCutoffAdjust;
      // Fade out laserlines on flat surfaces
      float heightManifoldAlpha = 1.0 - smoothstep(angleCutoffAdjusted.x, angleCutoffAdjusted.y, abs(dot(normal, ${i})));
      vec4 heightManifoldColor = laserlineProfile(heightManifoldDistancePixels(heightPlane, pos));
      color = max(color, heightManifoldColor * heightManifoldAlpha);`)}return y&&(e.uniforms.add(new D("angleCutoff",i=>v(i)),new x("pointDistanceSphere",(i,t)=>X(i,t))),e.main.add(o`float pointDistanceSphereDistance = sphereDistancePixels(pointDistanceSphere, pos);
vec4 pointDistanceSphereColor = laserlineProfile(pointDistanceSphereDistance);
float pointDistanceSphereAlpha = 1.0 - smoothstep(angleCutoff.x, angleCutoff.y, abs(dot(normal, normalize(pos - pointDistanceSphere.xyz))));
color = max(color, pointDistanceSphereColor * pointDistanceSphereAlpha);`)),h&&(e.uniforms.add(new D("angleCutoff",i=>v(i)),new x("lineVerticalPlane",(i,t)=>Y(i,t)),new p("lineVerticalStart",(i,t)=>Z(i,t)),new p("lineVerticalEnd",(i,t)=>ee(i,t))),e.main.add(o`if (pointIsWithinLine(pos, lineVerticalStart, lineVerticalEnd)) {
float lineVerticalDistance = planeDistancePixels(lineVerticalPlane, pos);
vec4 lineVerticalColor = laserlineProfile(lineVerticalDistance);
float lineVerticalAlpha = 1.0 - smoothstep(angleCutoff.x, angleCutoff.y, abs(dot(normal, lineVerticalPlane.xyz)));
color = max(color, lineVerticalColor * lineVerticalAlpha);
}`)),b&&(e.uniforms.add(new D("angleCutoff",i=>v(i)),new p("intersectsLineStart",(i,t)=>d(s,i.lineStartWorld,t.camera.viewMatrix)),new p("intersectsLineEnd",(i,t)=>d(s,i.lineEndWorld,t.camera.viewMatrix)),new p("intersectsLineDirection",(i,t)=>(w(l,i.intersectsLineSegment.vector),l[3]=0,u(s,M(l,l,t.camera.viewMatrix)))),new P("intersectsLineRadius",i=>i.intersectsLineRadius)),e.main.add(o`if (pointIsWithinLine(pos, intersectsLineStart, intersectsLineEnd)) {
float intersectsLineDistance = lineDistancePixels(intersectsLineStart, intersectsLineDirection, intersectsLineRadius, pos);
vec4 intersectsLineColor = laserlineProfile(intersectsLineDistance);
float intersectsLineAlpha = 1.0 - smoothstep(angleCutoff.x, angleCutoff.y, 1.0 - abs(dot(normal, intersectsLineDirection)));
color = max(color, intersectsLineColor * intersectsLineAlpha);
}`)),e.main.add("fragColor = laserlineOutput(color * depthDiscontinuityAlpha);"),n.include(k,a),n}function v(a){return I(ie,Math.cos(a.angleCutoff),Math.cos(Math.max(0,a.angleCutoff-C(2))))}function X(a,n){return d(O,a.pointDistanceOrigin,n.camera.viewMatrix),O[3]=V(a.pointDistanceOrigin,a.pointDistanceTarget),O}function Y(a,n){let e=R(a.lineVerticalPlaneSegment,.5,s),S=a.renderCoordsHelper.worldUpAtPosition(e,te),h=u(m,a.lineVerticalPlaneSegment.vector),f=j(s,S,h);return u(f,f),q(a.lineVerticalPlaneSegment.origin,f,n.camera.viewMatrix)}function Z(a,n){let e=w(s,a.lineVerticalPlaneSegment.origin);return a.renderCoordsHelper.setAltitude(e,0),d(e,e,n.camera.viewMatrix)}function ee(a,n){let e=T(s,a.lineVerticalPlaneSegment.origin,a.lineVerticalPlaneSegment.vector);return a.renderCoordsHelper.setAltitude(e,0),d(e,e,n.camera.viewMatrix)}function q(a,n,e){return d($,a,e),w(l,n),l[3]=0,M(l,l,e),U($,l,ae)}var ie=F(),s=g(),l=A(),te=g(),m=g(),$=g(),ae=G(),O=A(),Ce=Object.freeze(Object.defineProperty({__proto__:null,build:Q,defaultAngleCutoff:K},Symbol.toStringTag,{value:"Module"}));export{K as a,Q as b,Ce as c};
