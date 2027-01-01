import{f as v,g as F,i as O,k as j,l as A,m as N,n as M,o as m}from"./chunk-257UML6P.js";import{a as d}from"./chunk-JA77R3OU.js";import{d as W}from"./chunk-F6JOFC46.js";import{a as w}from"./chunk-SNTEJV2X.js";import{a as $}from"./chunk-FQJLPIM7.js";import{a as k}from"./chunk-CBEJ6F3N.js";import{a as L}from"./chunk-DAP3ZPG4.js";import{a as C}from"./chunk-JYHTZEV4.js";import{d as h}from"./chunk-AJZYXEDO.js";import{b as P,c as b}from"./chunk-ELTNJPSM.js";import{d as S,e as x,f as z,g,i as y}from"./chunk-Q5FTDFC6.js";import{a as V}from"./chunk-S7RLYPRD.js";import{a as f}from"./chunk-UFVR4UFU.js";import{a as t,b as n}from"./chunk-3TB76LGV.js";function D(r){let e=new V,{draped:T,worldSpace:s,anchor:U,hasTip:l,shadingEnabled:R}=r,u=!T&&!s;e.attributes.add("position","vec3"),e.attributes.add(r.hasVVSize?"sizeFeatureAttribute":"size","float"),r.hasVVOpacity&&e.attributes.add("opacityFeatureAttribute","float"),e.attributes.add(r.hasVVColor?"colorFeatureAttribute":"color",r.hasVVColor?"float":"vec4"),e.vertex.inputs.add("position",()=>"position"),r.hasVVSize?e.vertex.inputs.add("sizeFeatureAttribute",()=>"sizeFeatureAttribute"):e.vertex.inputs.add("size",()=>"size"),r.hasVVOpacity&&e.vertex.inputs.add("opacityFeatureAttribute",()=>"opacityFeatureAttribute"),r.hasVVColor?e.vertex.inputs.add("colorFeatureAttribute",()=>"colorFeatureAttribute"):e.vertex.inputs.add("color",()=>"color"),e.include(j,r),e.include(N,r);let{vertex:i,fragment:o,varyings:c}=e;P(i,r),e.attributes.add("previousDelta","vec4"),e.attributes.add("uv0","vec2"),c.add("vColor","vec4"),c.add("vpos","vec3",{invariant:!0}),c.add("vUV","vec2"),c.add("vSize","float"),l&&c.add("vLineWidth","float"),i.uniforms.add(z,g).code.add(t`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
return posNdc;
}`),i.code.add(t`void clip(vec4 pos, inout vec4 prev) {
float vnp = nearFar[0] * 0.99;
if (prev.z > -nearFar[0]) {
float interpolation = (-vnp - pos.z) / (prev.z - pos.z);
prev = mix(pos, prev, interpolation);
}
}`),s?(e.attributes.add("normal","vec3"),i.constants.add("tiltThreshold","float",.7).uniforms.add(x).code.add(t`vec3 perpendicular(vec3 v) {
vec3 n = (viewNormal * vec4(normal.xyz, 1.0)).xyz;
vec3 n2 = cross(v, n);
vec3 forward = vec3(0.0, 0.0, 1.0);
float tiltDot = dot(forward, n);
return abs(tiltDot) < tiltThreshold ? n : n2;
}`)):i.code.add(t`vec2 perpendicular(vec2 v) {
return vec2(v.y, -v.x);
}`);let a=s?"vec3":"vec2";return i.code.add(t`
    ${a} normalizedSegment(${a} pos, ${a} prev) {
      ${a} segment = pos - prev;
      float segmentLen = length(segment);

      // normalize or zero if too short
      return (segmentLen > 0.001) ? segment / segmentLen : ${s?"vec3(0.0, 0.0, 0.0)":"vec2(0.0, 0.0)"};
    }

    ${a} displace(${a} pos, ${a} prev, float displacementLen) {
      ${a} segment = normalizedSegment(pos, prev);

      ${a} displacementDirU = perpendicular(segment);
      ${a} displacementDirV = segment;

      ${U===1?"pos -= 0.5 * displacementLen * displacementDirV;":""}

      return pos + displacementLen * (uv0.x * displacementDirU + uv0.y * displacementDirV);
    }
  `),u&&(i.uniforms.add(S),i.code.add(t`vec3 inverseProject(vec4 posScreen) {
posScreen.xy = (posScreen.xy / viewport.zw) * posScreen.w;
return (inverseProjectionMatrix * posScreen).xyz;
}`),i.code.add(t`bool rayIntersectPlane(vec3 rayDir, vec3 planeOrigin, vec3 planeNormal, out vec3 intersection) {
float cos = dot(rayDir, planeNormal);
float t = dot(planeOrigin, planeNormal) / cos;
intersection = t * rayDir;
return abs(cos) > 0.001 && t > 0.0;
}`),i.uniforms.add(y),i.code.add(t`
      vec4 toFront(vec4 displacedPosScreen, vec3 posLeft, vec3 posRight, vec3 prev, float lineWidth) {
        // Project displaced position back to camera space
        vec3 displacedPos = inverseProject(displacedPosScreen);

        // Calculate the plane that we want the marker to lie in. Note that this will always be an approximation since ribbon lines are generally
        // not planar and we do not know the actual position of the displaced prev vertices (they are offset in screen space, too).
        vec3 planeNormal = normalize(cross(posLeft - posRight, posLeft - prev));
        vec3 planeOrigin = posLeft;

        ${n(r.hasCap,`if(prev.z > posLeft.z) {
                vec2 diff = posLeft.xy - posRight.xy;
                planeOrigin.xy += perpendicular(diff) / 2.0;
             }`)};

        // Move the plane towards the camera by a margin dependent on the line width (approximated in world space). This tolerance corrects for the
        // non-planarity in most cases, but sharp joins can place the prev vertices at arbitrary positions so markers can still clip.
        float offset = lineWidth * screenPixelSizePerDistance;
        planeOrigin *= (1.0 - offset);

        // Intersect camera ray with the plane and make sure it is within clip space
        vec3 rayDir = normalize(displacedPos);
        vec3 intersection;
        if (rayIntersectPlane(rayDir, planeOrigin, planeNormal, intersection) && intersection.z < -nearFar[0] && intersection.z > -nearFar[1]) {
          return vec4(intersection.xyz, 1.0);
        }

        // Fallback: use depth of pos or prev, whichever is closer to the camera
        float minDepth = planeOrigin.z > prev.z ? length(planeOrigin) : length(prev);
        displacedPos *= minDepth / length(displacedPos);
        return vec4(displacedPos.xyz, 1.0);
      }
  `)),b(i),e.include(M),i.main.add(t`
    // Check for special value of uv0.y which is used by the Renderer when graphics are removed before the VBO is
    // recompacted. If this is the case, then we just project outside of clip space.
    if (uv0.y == 0.0) {
      // Project out of clip space
      gl_Position = ${d};
      return;
    }

    vec4 pos  = view * vec4(position, 1.0);
    vec4 prev = view * vec4(position + previousDelta.xyz * previousDelta.w, 1.0);

    float lineWidth = getLineWidth(${n(r.lineWidthRequiresPosition,"pos.xyz")});
    float screenMarkerSize = getScreenMarkerSize(lineWidth);

    clip(pos, prev);

    ${s?t`${n(r.hideOnShortSegments,t`
              if (areWorldMarkersHidden(pos.xyz, prev.xyz)) {
                gl_Position = ${d};
                return;
              }`)}
          pos.xyz = displace(pos.xyz, prev.xyz, getWorldMarkerSize(pos.xyz));
          vec4 displacedPosScreen = projectAndScale(pos);`:t`
          vec4 posScreen = projectAndScale(pos);
          vec4 prevScreen = projectAndScale(prev);
          vec4 displacedPosScreen = posScreen;

          displacedPosScreen.xy = displace(posScreen.xy, prevScreen.xy, screenMarkerSize);
          ${n(u,t`
              vec2 displacementDirU = perpendicular(normalizedSegment(posScreen.xy, prevScreen.xy));

              // We need three points of the ribbon line in camera space to calculate the plane it lies in
              // Note that we approximate the third point, since we have no information about the join around prev
              vec3 lineRight = inverseProject(posScreen + lineWidth * vec4(displacementDirU.xy, 0.0, 0.0));
              vec3 lineLeft = pos.xyz + (pos.xyz - lineRight);

              pos = toFront(displacedPosScreen, lineLeft, lineRight, prev.xyz, lineWidth);
              displacedPosScreen = projectAndScale(pos);
            `)}`}
    // Convert back into NDC
    displacedPosScreen.xy = (displacedPosScreen.xy / viewport.zw) * displacedPosScreen.w;

    // Convert texture coordinate into [0,1]
    vUV = (uv0 + 1.0) / 2.0;
    ${n(!s,"vUV = noPerspectiveWrite(vUV, displacedPosScreen.w);")}
    ${n(l,"vLineWidth = noPerspectiveWrite(lineWidth, displacedPosScreen.w);")}

    vSize = screenMarkerSize;
    vColor = getColor();

    // Use camera space for slicing
    vpos = pos.xyz;

    gl_Position = displacedPosScreen;
  `),o.include(h,r),e.include($,r),o.include(L),o.include(k),o.uniforms.add(new w("intrinsicColor",({color:p})=>p),new f("tex",({markerTexture:p})=>p)).constants.add("texelSize","float",1/v).code.add(t`float markerAlpha(vec2 samplePos) {
samplePos += vec2(0.5, -0.5) * texelSize;
float sdf = texture(tex, samplePos).r;
float pixelDistance = sdf * vSize;
pixelDistance -= 0.5;
return clamp(0.5 - pixelDistance, 0.0, 1.0);
}`),l&&(e.include(m),o.constants.add("relativeMarkerSize","float",F/v).constants.add("relativeTipLineWidth","float",O).code.add(t`
        float tipAlpha(vec2 samplePos) {
          // Convert coordinates s.t. they are in pixels and relative to the tip of an arrow marker
          samplePos -= vec2(0.5, 0.5 + 0.5 * relativeMarkerSize);
          samplePos *= vSize;

          float halfMarkerSize = 0.5 * relativeMarkerSize * vSize;
          float halfTipLineWidth = 0.5 * max(1.0, relativeTipLineWidth * noPerspectiveRead(vLineWidth));

          ${n(s,"halfTipLineWidth *= fwidth(samplePos.y);")}

          float distance = max(abs(samplePos.x) - halfMarkerSize, abs(samplePos.y) - halfTipLineWidth);
          return clamp(0.5 - distance, 0.0, 1.0);
        }
      `)),e.include(C,r),e.include(m),o.main.add(t`
    discardBySlice(vpos);

    vec4 albedo = intrinsicColor * vColor;

    // Cancel out perspective correct interpolation if in screen space or draped
    vec2 samplePos = ${n(s,"vUV","noPerspectiveRead(vUV)")};
    albedo.a *= ${l?"max(markerAlpha(samplePos), tipAlpha(samplePos))":"markerAlpha(samplePos)"};
    if(albedo.a < alphaCutoff) discard; // We also want to discard in the opaque color pass
  `),R?(c.add("vnormal","vec3"),i.include(W,r),i.main.add("vnormal = getLocalUp(vpos, localOrigin);"),e.include(A,r),o.main.add("vec4 finalColor = evaluateSceneLightingFragment(vpos, vnormal, albedo);")):o.main.add("vec4 finalColor = albedo;"),o.main.add("outputColorHighlightOLID(applySlice(finalColor, vpos), albedo.rgb);"),e}var oe=Object.freeze(Object.defineProperty({__proto__:null,build:D},Symbol.toStringTag,{value:"Module"}));export{D as a,oe as b};
