import{a as S}from"./chunk-CW4QAGVI.js";import{a as U}from"./chunk-M4XT2PER.js";import{a as x}from"./chunk-YCOXPAMP.js";import{c as u,i as h}from"./chunk-Q5FTDFC6.js";import{a as g}from"./chunk-43BPFSPK.js";import{a as P}from"./chunk-S7RLYPRD.js";import{a as f}from"./chunk-AWPBUZDX.js";import{a as o,b as s}from"./chunk-3TB76LGV.js";import{h as v}from"./chunk-QWTFQRYT.js";import{a as w}from"./chunk-VLHUYQSL.js";import{a as m}from"./chunk-JJQR3F6K.js";import{b as c}from"./chunk-53K7ED6P.js";function j(r){let i=new P;i.include(S,r);let{outputs:V,vertex:l,fragment:n,attributes:a,varyings:e}=i;V.add("fragColor","vec4",0),l.uniforms.add(new x("modelView",(t,{camera:d})=>v(D,d.viewMatrix,t.origin)),u,new f("glowWidth",(t,{camera:d})=>t.glowWidth*d.pixelRatio),new g("pixelToNDC",({camera:t})=>c(N,2/t.fullViewport[2],2/t.fullViewport[3]))),a.add("start","vec3"),a.add("end","vec3"),r.spherical&&(a.add("startUp","vec3"),a.add("endUp","vec3")),a.add("extrude","vec2"),e.add("uv","vec2"),e.add("vViewStart","vec3"),e.add("vViewEnd","vec3"),e.add("vViewSegmentNormal","vec3"),e.add("vViewStartNormal","vec3"),e.add("vViewEndNormal","vec3");let p=!r.spherical;return l.main.add(o`
    vec3 pos = mix(start, end, extrude.x);
    vec4 viewPos = modelView * vec4(pos, 1);
    vec4 projPos = proj * viewPos;
    vec2 ndcPos = projPos.xy / projPos.w;

    // in planar we hardcode the up vectors to be Z-up */
    ${s(p,o`vec3 startUp = vec3(0, 0, 1);`)}
    ${s(p,o`vec3 endUp = vec3(0, 0, 1);`)}

    // up vector corresponding to the location of the vertex, selecting either startUp or endUp */
    vec3 up = extrude.y * mix(startUp, endUp, extrude.x);
    vec3 viewUp = (modelView * vec4(up, 0)).xyz;

    // Use the projection differential to avoid subtracting two nearly identical NDC positions.
    vec4 projViewUp = proj * vec4(viewUp, 0);
    vec2 projectedUp = projPos.w * projViewUp.xy - projPos.xy * projViewUp.w;
    float projectedUpLengthSq = dot(projectedUp, projectedUp);
    vec2 projUp = projectedUpLengthSq == 0.0 ? vec2(0.0, 1.0) : projectedUp * inversesqrt(projectedUpLengthSq);

    // extrude ndcPos along projUp to the edge of the screen
    vec2 lxy = abs(sign(projUp) - ndcPos);
    ndcPos += length(lxy) * projUp;

    vViewStart = (modelView * vec4(start, 1)).xyz;
    vViewEnd = (modelView * vec4(end, 1)).xyz;

    vec3 viewStartEndDir = vViewEnd - vViewStart;
    vec3 viewStartUp = (modelView * vec4(startUp, 0)).xyz;

    // the normal of the plane that aligns with the segment and the up vector
    vViewSegmentNormal = normalize(cross(viewStartUp, viewStartEndDir));

    // the normal orthogonal to the segment normal and the start up vector
    vViewStartNormal = -normalize(cross(vViewSegmentNormal, viewStartUp));

    // the normal orthogonal to the segment normal and the end up vector
    vec3 viewEndUp = (modelView * vec4(endUp, 0)).xyz;
    vViewEndNormal = normalize(cross(vViewSegmentNormal, viewEndUp));

    // Add enough padding in the X screen space direction for "glow"
    float xPaddingPixels = sign(dot(vViewSegmentNormal, viewPos.xyz)) * (extrude.x * 2.0 - 1.0) * glowWidth;
    ndcPos.x += xPaddingPixels * pixelToNDC.x;

    // uv is used to read back depth to reconstruct the position at the fragment
    uv = ndcPos * 0.5 + 0.5;

    gl_Position = vec4(ndcPos, 0, 1);
  `),n.uniforms.add(h),n.code.add(o`float planeDistance(vec3 planeNormal, vec3 planeOrigin, vec3 pos) {
return dot(planeNormal, pos - planeOrigin);
}
float segmentDistancePixels(vec3 segmentNormal, vec3 startNormal, vec3 endNormal, vec3 pos, vec3 start, vec3 end) {
float distSegmentPlane = planeDistance(segmentNormal, start, pos);
float distStartPlane = planeDistance(startNormal, start, pos);
float distEndPlane = planeDistance(endNormal, end, pos);
float dist = max(max(distStartPlane, distEndPlane), abs(distSegmentPlane));
float width = fwidth(distSegmentPlane);
float maxPixelDistance = length(pos) * screenPixelSizePerDistance * 2.0;
float pixelDist = dist / min(width, maxPixelDistance);
return abs(pixelDist);
}`),n.main.add(o`fragColor = vec4(0.0);
vec3 dEndStart = vViewEnd - vViewStart;
if (dot(dEndStart, dEndStart) < 1e-5) {
return;
}
vec3 pos;
vec3 normal;
float angleCutoffAdjust;
float depthDiscontinuityAlpha;
if (!laserlineReconstructFromDepth(pos, normal, angleCutoffAdjust, depthDiscontinuityAlpha)) {
return;
}
float distance = segmentDistancePixels(
vViewSegmentNormal,
vViewStartNormal,
vViewEndNormal,
pos,
vViewStart,
vViewEnd
);
vec4 color = laserlineProfile(distance);
float alpha = (1.0 - smoothstep(0.995 - angleCutoffAdjust, 0.999 - angleCutoffAdjust, abs(dot(normal, vViewSegmentNormal))));
fragColor = laserlineOutput(color * alpha * depthDiscontinuityAlpha);`),i.include(U,r),i}var N=w(),D=m(),T=Object.freeze(Object.defineProperty({__proto__:null,build:j},Symbol.toStringTag,{value:"Module"}));export{j as a,T as b};
