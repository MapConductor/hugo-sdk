import{k as ge,l as Se,m as xe,n as De,o as I}from"./chunk-257UML6P.js";import{a as F}from"./chunk-H642RYUN.js";import{a as Te,b as Le}from"./chunk-TG5TAXTX.js";import{a as ve}from"./chunk-JA77R3OU.js";import{a as ue}from"./chunk-N6LLPBPA.js";import{c as q}from"./chunk-RQB54SRJ.js";import{a as le}from"./chunk-FJ6MLWIO.js";import{d as fe}from"./chunk-F6JOFC46.js";import{a as me}from"./chunk-4GSEZ3LM.js";import{a as Q}from"./chunk-6FQIK332.js";import{a as b}from"./chunk-SNTEJV2X.js";import{a as he}from"./chunk-FQJLPIM7.js";import{a as pe}from"./chunk-CBEJ6F3N.js";import{a as se}from"./chunk-DAP3ZPG4.js";import{d as K}from"./chunk-AJZYXEDO.js";import{a as re,b as oe,c as z}from"./chunk-ELTNJPSM.js";import{d as ee,f as te,g as ie,i as ne,k as ae}from"./chunk-Q5FTDFC6.js";import{a as j,g as N}from"./chunk-Y32C6C5G.js";import{a as de}from"./chunk-RGKZSY4H.js";import{a as R}from"./chunk-XW2TUNVX.js";import{a as ce}from"./chunk-S7RLYPRD.js";import{a as Z}from"./chunk-UFVR4UFU.js";import{a as u}from"./chunk-AWPBUZDX.js";import{a as e,b as o}from"./chunk-3TB76LGV.js";import{c as V,g as $}from"./chunk-67YVG46W.js";import{a as X}from"./chunk-VLHUYQSL.js";import{a as k,h as G}from"./chunk-LNAMPR4P.js";import{b as H}from"./chunk-DG6JIRNX.js";import{b as Y}from"./chunk-53K7ED6P.js";import{b as B}from"./chunk-ECVQ7ERL.js";var O=class{constructor(n,s,r){this._createTexture=n,this._parametersKey=s,this._repository=new Map,this._orphanCache=r.newCache(`procedural-texture-repository:${B()}`,t=>t.dispose())}destroy(){for(let{texture:n}of this._repository.values())n.dispose();this._repository.clear(),this._orphanCache.destroy()}swap(n,s=null){let r=this._acquire(n);return this.release(s),r}release(n){if(n==null)return;let s=this._parametersKey(n),r=this._repository.get(s);if(r&&(r.refCount--,r.refCount===0)){this._repository.delete(s);let{texture:t}=r;this._orphanCache.put(s,t)}}_acquire(n){if(n==null)return null;let s=this._parametersKey(n),r=this._repository.get(s);if(r)return r.refCount++,r.texture;let t=this._orphanCache.pop(s)??this._createTexture(n),a=new U(t);return this._repository.set(s,a),t}},U=class{constructor(n){this.texture=n,this.refCount=1}};function Xe(i,n){return new O(s=>{if(F(s))return Oe(i,s.image);let{data:r,textureSize:t}=Ie(s),a=new j(t,1);return a.dataType=$.FLOAT,a.pixelFormat=6403,a.internalFormat=V.R16F,a.wrapMode=10497,new N(i,a,r)},s=>F(s)?`image-${s.uuid}`:`${s.pattern.join(",")}-r${s.pixelRatio}`,n)}function Ie(i){let n=ye(i),s=1/i.pixelRatio,r=_(i),t=[],a=0,d=0,l=0,v=1;for(let p of n)p>0&&(d!==v&&(t.push(l),a||=v),d=v,l+=p),v=-v;t.length>1&&a===d&&(t[0]=t.pop());let A=Math.round(n[0]/2),x=new Float32Array(r);if(t.length===1)x.fill(a*65504);else if(t.length>1){let p=0,D=a,P=t[0]===0?0:t[0]-r,T=t[1];for(let L=0;L<r;L++){let g=L+A+.5;if(g>=T){p=(p+1)%t.length,D=-D,P=T;let m=t[(p+1)%t.length];T+=(m-t[p]+r)%r}x[L]=D*Math.min(g-P,T-g)*s}}return{data:x,textureSize:r}}function ye(i){return i.pattern.map(n=>Math.round(n*i.pixelRatio))}function _(i){if(i==null)return 1;let n=ye(i);return Math.floor(n.reduce((s,r)=>s+r,0))}function Oe(i,n){let{data:s,width:r,height:t}=n,a=new j(r,t);return a.dataType=$.UNSIGNED_BYTE,a.pixelFormat=6408,a.internalFormat=V.RGBA8,a.wrapMode={s:10497,t:33071},a.hasMipmap=!0,a.samplingMode=9987,new N(i,a,s)}function Pe(i){return i==null?G:i.length===4?i:H(Ee,i[0],i[1],i[2],1)}var Ee=k();function Ce(i,n){if(!n.stippleEnabled){i.fragment.code.add(e`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);return}let s=!(n.draped&&n.stipplePreferContinuous),{vertex:r,fragment:t}=i;n.draped||(re(r,n),r.uniforms.add(new R("worldToScreenPerDistanceRatio",({camera:l})=>1/l.screenPixelSizePerDistance)).code.add(e`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),i.varyings.add("vStippleDistance","float"),i.varyings.add("vStippleLimitsAndCaps","vec4"),i.varyings.add("vStipplePatternStretch","float"),r.code.add(e`
    float discretizeStippleDistanceToScreenRatio(float stippleDistanceToScreenRatio) {
      float step = ${e.float(Ve)};

      float discreteStippleDistanceToScreenRatio = log(stippleDistanceToScreenRatio);
      discreteStippleDistanceToScreenRatio = ceil(discreteStippleDistanceToScreenRatio / step) * step;
      discreteStippleDistanceToScreenRatio = exp(discreteStippleDistanceToScreenRatio);
      return discreteStippleDistanceToScreenRatio;
    }
  `),z(r),r.code.add(e`
    vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {

      // First check if the segment is long enough to support fully screen space patterns.
      // Force sparse mode for segments that are very large in screen space even if it is not allowed,
      // to avoid imprecision from calculating with large floats.
      if (segmentLengthPseudoScreen >= ${s?"patternLength":"1e4"}) {
        // Round the screen length to get an integer number of pattern repetitions (minimum 1).
        float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
        float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
        float segmentLengthScreenRounded = flooredRepetitions * patternLength;

        float stretch = repetitions / flooredRepetitions;

        // We need to impose a lower bound on the stretch factor to prevent the dots from merging together when there is only 1 repetition.
        // 0.75 is the lowest possible stretch value for flooredRepetitions > 1, so it makes sense as lower bound.
        vStipplePatternStretch = max(0.75, stretch);

        return vec2(0.0, segmentLengthScreenRounded);
      }
      return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
    }
  `),t.uniforms.add(new Z("stipplePatternTexture",l=>l.stippleTexture),new u("stipplePatternPixelSizeInv",l=>1/J(l))),n.stippleOffColorEnabled&&t.uniforms.add(new b("stippleOffColor",l=>Pe(l.stippleOffColor))),i.include(I);let a=n.worldSized&&n.imagePattern,{usePerspectiveCorrectStipple:d}=n;d&&i.varyings.add("vStipplePerspective","vec4"),a?(i.varyings.add("vStippleV","float"),i.fragment.include(le),t.code.add(e`vec4 getStippleColor(out bool isClamped) {
vec2 aaCorrectedLimits = vStippleLimitsAndCaps.xy + vec2(1.0, -1.0) / gl_FragCoord.w;
isClamped = (vStippleLimitsAndCaps.z <= 0.0 && vStippleDistance < aaCorrectedLimits.x) ||
(vStippleLimitsAndCaps.w <= 0.0 && vStippleDistance > aaCorrectedLimits.y);
float u = vStippleDistance * stipplePatternPixelSizeInv;
float v = vStippleV == -1.0 ? 0.5 : vStippleV;
return texture(stipplePatternTexture, vec2(u, v));
}
vec4 getStippleColor() {
bool ignored;
return getStippleColor(ignored);
}
float getStippleSDF() {
vec4 color = getStippleColor();
return color.a == 0.0 ? -0.5 : 0.5;
}
float getStippleAlpha(float lineWidth) {
return getStippleColor().a;
}
vec4 blendStipple(vec4 color, float stippleAlpha) {
vec4 stippleColor = getStippleColor();
int mixMode  = 1;
vec3 col = mixExternalColor(color.rgb, vec3(1.0), stippleColor.rgb, mixMode);
float opacity = mixExternalOpacity(color.a, 1.0, stippleColor.a, mixMode);
return vec4(col, opacity);
}`)):t.code.add(e`
    float getStippleSDF(out bool isClamped) {
      ${o(n.worldSized,e`
          float unclampedStippleDistance = noPerspectiveRead(vStippleDistance);
          float stippleDistancePerPixel = length(vec2(dFdx(unclampedStippleDistance), dFdy(unclampedStippleDistance)));
        `,e`float stippleDistancePerPixel = 1.0;`)}

      bool clampStart = vStippleLimitsAndCaps.z <= 0.0;
      bool clampEnd = vStippleLimitsAndCaps.w <= 0.0;
      float stippleDistance = vStippleDistance;
      if (clampStart) {
        stippleDistance = max(stippleDistance, vStippleLimitsAndCaps.x);
      }
      if (clampEnd) {
        stippleDistance = min(stippleDistance, vStippleLimitsAndCaps.y);
      }
      stippleDistance = noPerspectiveRead(stippleDistance);
      float lineSizeInv = noPerspectiveRead(vLineSizeInv);

      ${o(d,e`
          // Convert screen-space progress to progress along the 3D segment using the endpoints' inverse clip-W values.
          // This keeps dash lengths constant in world units, so farther dashes appear shorter on screen.
          vec4 stipplePerspective = noPerspectiveRead(vStipplePerspective);
          float segmentLength = stipplePerspective.y - stipplePerspective.x;
          float segmentFactor = segmentLength > 0.0 ? (stippleDistance - stipplePerspective.x) / segmentLength : 0.0;
          float interpolatedInverseW = mix(stipplePerspective.z, stipplePerspective.w, segmentFactor);
          float perspectiveFactor = segmentFactor * stipplePerspective.w / interpolatedInverseW;
          stippleDistance = mix(stipplePerspective.x, stipplePerspective.y, perspectiveFactor);
        `)}

        vec2 aaCorrectedLimits = vStippleLimitsAndCaps.xy + vec2(1.0, -1.0) * stippleDistancePerPixel / gl_FragCoord.w;
      isClamped = (clampStart && vStippleDistance < aaCorrectedLimits.x) ||
          (clampEnd && vStippleDistance > aaCorrectedLimits.y);

      float u = stippleDistance * stipplePatternPixelSizeInv * lineSizeInv;
      u = fract(u);

      float sdf = texture(stipplePatternTexture, vec2(u, 0.5)).r;

      return sdf;
    }

    float getStippleSDF() {
      bool ignored;
      return getStippleSDF(ignored);
    }

    float getStippleAlpha(float lineWidth) {
      bool isClamped;
      float stippleSDF = getStippleSDF(isClamped);
      float antiAliasedResult = clamp(stippleSDF * lineWidth + 0.5, 0.0, 1.0);
      return isClamped ? floor(antiAliasedResult + 0.5) : antiAliasedResult;
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${n.stippleOffColorEnabled?"mix(color, stippleOffColor, stippleAlpha)":"vec4(color.rgb, color.a * stippleAlpha)"};
    }
  `),t.code.add(e`
    float getStippleCapDistance() {
      return (getStippleSDF() * 2.0 - 1.0) * vStipplePatternStretch;
    }

    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${o(!n.stippleOffColorEnabled,"if (stippleAlpha < threshold) { discard; }")}
    }
  `)}function J(i){let n=i.stipplePattern;return F(n)?n.length:n?_(n)/n.pixelRatio:1}var Ve=.4;var ht=.1,be=1,Fe=1,ut=1e3,vt=!1,gt=3,St=1,xt=27e6,Dt=501,Tt=256;var Lt=3,yt=2,Pt=2;function Ae(i,n){let{animation:s}=n,{varyings:r,vertex:t,fragment:a}=i;r.add("vTimeStamp","float"),r.add("vFirstTime","float"),r.add("vLastTime","float"),r.add("vTransitionType","float"),t.main.add(e`vTimeStamp = animatedAlphaTimeStamps.x;
vFirstTime = animatedAlphaTimeStamps.y;
vLastTime = animatedAlphaTimeStamps.z;
vTransitionType = animatedAlphaTimeStamps.w;`),s===3&&a.constants.add("decayRate","float",2.3),a.code.add(e`
    float getTrailOpacity(float x) {
      if (x < 0.0) {
        return 0.0;
      }

      ${$e(s)}
    }`),a.uniforms.add(new u("timeElapsed",d=>d.timeElapsed),new u("trailLength",d=>d.trailLength),new u("speed",d=>d.animationSpeed),new de("startEndTime",d=>Y(je,d.startTime,d.endTime))),a.constants.add("fadeInTime","float",Fe),a.constants.add("fadeOutTime","float",be),a.constants.add("incomingTransition","int",0),a.constants.add("outgoingTransition","int",2),a.code.add(e`float fadeIn(float x) {
return smoothstep(0.0, fadeInTime, x);
}
float fadeOut(float x) {
return isinf(fadeOutTime) ? 1.0 : smoothstep(fadeOutTime, 0.0, x);
}
void updateAlphaIf(inout float alpha, bool condition, float newAlpha) {
alpha = condition ? min(alpha, newAlpha) : alpha;
}
float animatedAlpha() {
float startTime = startEndTime[0];
float endTime = startEndTime[1];
float totalTime = vLastTime - vFirstTime;
float actualFadeOutTime = min(fadeOutTime * speed, trailLength);
float longStreamlineThreshold = (fadeInTime + 1.0) * speed + actualFadeOutTime;
bool longStreamline = totalTime > longStreamlineThreshold;
float totalTimeWithFadeOut = longStreamline && actualFadeOutTime != trailLength ? totalTime : totalTime + actualFadeOutTime;
float fadeOutStartTime = longStreamline ? totalTime - actualFadeOutTime : totalTime;
float originTime =  -vFirstTime;
float actualEndTime = int(vTransitionType) == outgoingTransition ? min(endTime, startTime + vLastTime / speed) : endTime;
if (speed == 0.0) {
float alpha = getTrailOpacity((totalTimeWithFadeOut - (vTimeStamp - vFirstTime)) / trailLength);
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
return alpha;
}
float relativeStartTime = mod(startTime, totalTimeWithFadeOut);
float shiftedTimeElapsed = timeElapsed - relativeStartTime + originTime;
float headRelativeToFirst = mod(shiftedTimeElapsed * speed, totalTimeWithFadeOut);
float vRelativeToHead = headRelativeToFirst - originTime - vTimeStamp;
float vAbsoluteTime = timeElapsed - vRelativeToHead / speed;
if (startTime > timeElapsed) {
return 0.0;
}
float alpha = getTrailOpacity(vRelativeToHead / trailLength);
updateAlphaIf(alpha, true, fadeIn(timeElapsed - startTime));
updateAlphaIf(alpha, !isinf(actualEndTime), fadeOut(timeElapsed - actualEndTime));
updateAlphaIf(alpha, int(vTransitionType) != incomingTransition, step(startTime, vAbsoluteTime));
updateAlphaIf(alpha, headRelativeToFirst > fadeOutStartTime, fadeOut((headRelativeToFirst - fadeOutStartTime) / speed));
alpha *= fadeIn(vTimeStamp - vFirstTime);
return alpha;
}`)}function $e(i){switch(i){case 2:return"return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;";case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return"return 1.0;"}}var je=X();function Vt(i){return q().u32("textureElementIndex",{integer:!0}).vec2f16("lineParameters")}var Ne=[{type:"vec3f32",name:"position"},{type:"f32",name:"u0"}];function we(i){let n=[...Ne];return i.hasVVColor?n.push({type:"f32",name:"colorFeatureAttribute"}):n.push({type:"vec4unorm8",name:"color"}),i.hasVVSize?n.push({type:"f32",name:"sizeFeatureAttribute"}):n.push({type:"f32",name:"size"}),i.hasVVOpacity&&n.push({type:"f32",name:"opacityFeatureAttribute"}),Q()&&n.push({type:"vec4unorm8",name:"olidColor"}),i.hasAnimation&&n.push({type:"vec4f16",name:"timeStamps"}),new ue(n)}var Ue=new Le("componentTextureBuffer",i=>i.textureBuffer);function We(i){return new Te({layout:we(i),itemIndexExpression:"textureElementIndex",bufferUniform:Ue})}var pi=1;function _e(i){let n=new ce,{attributes:s,varyings:r,vertex:t,fragment:a}=n,{applyMarkerOffset:d,draped:l,shadingEnabled:v,output:A,capType:x,stippleEnabled:p,falloffEnabled:D,wireframe:P,innerColorEnabled:T,hasAnimation:L,hasScreenSizePerspective:g,worldSized:m,imagePattern:Re,useFlatJoinVarying:w}=i,y=x===2,C=p&&y,E=D||C,ze=p||y,f=m&&!l,S=i.usePerspectiveCorrectStipple,h=We(i).createBuilder(n,i);t.inputs.add("position",()=>h.getTextureAttribute("position")),i.hasVVSize?t.inputs.add("sizeFeatureAttribute",()=>h.getTextureAttribute("sizeFeatureAttribute")):t.inputs.add("size",()=>h.getTextureAttribute("size")),i.hasVVOpacity&&t.inputs.add("opacityFeatureAttribute",()=>h.getTextureAttribute("opacityFeatureAttribute")),i.hasVVColor?t.inputs.add("colorFeatureAttribute",()=>h.getTextureAttribute("colorFeatureAttribute")):t.inputs.add("color",()=>h.getTextureAttribute("color")),a.include(me),n.include(ge,i),n.include(Ce,i),A===11?(n.varyings.add("objectAndLayerIdColorVarying","vec4"),t.code.add(e`
      vec4 getOlidColor() {
        return ${h.getTextureAttribute("olidColor")};
      }

      void forwardObjectAndLayerIdColor() {
        objectAndLayerIdColorVarying = getOlidColor();
      }
    `),a.code.add(e`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)):(t.code.add(e`void forwardObjectAndLayerIdColor() {}`),a.code.add(e`void outputObjectAndLayerIdColor() {}`));let M=d&&!l;if(M&&n.include(xe,i),oe(t,i),l&&(m||p)){let c=m?"groundMetersToScreenRatio":"planarDistanceToScreenRatio";t.uniforms.add(new R(c,W=>1/(W.screenToPlanarDistanceRatio*(m?W.planarDistanceToGroundRatio:1))))}return f&&t.uniforms.add(ae,ne),t.uniforms.add(ee,te,ie,new u("miterLimit",c=>c.join==="miter"?c.miterLimit:0)),t.constants.add("LARGE_HALF_FLOAT","float",65500),t.constants.add("EPS","float",.001),t.constants.add("NUM_JOIN_SUBDIVISIONS","float",i.numJoinSubdivisions),s.add("textureElementIndex","uint"),s.add("lineParameters","vec2"),r.add("vColor","vec4"),r.add("vpos","vec3",{invariant:!0}),r.add("vLineDistance","float"),r.add("vLineWidth","float"),w?r.add("vIsInsideJoin","int",{flat:!0}):r.add("vIsInsideJoin","float"),r.add("vStretchFactor","float"),r.add("vJoinCenterLineSDFs","vec2"),f&&r.add("vJoinLineWidths","vec2"),r.add("vSubdivisionFactor","float"),p&&r.add("vLineSizeInv","float"),E&&r.add("vLineDistanceNorm","float"),y&&(r.add("vSegmentSDF","float"),r.add("vReverseSegmentSDF","float")),t.code.add(e`vec3 perpendicular(vec3 v) {
return vec3(v.y, -v.x, 0.0);
}
float nearPlaneInterpolationFactor(float nearPlaneDistance, vec4 start, vec4 end) {
return (-nearPlaneDistance - start.z) / (end.z - start.z);
}
vec3 rotateZ(vec3 v, float a) {
float s = sin(a);
float c = cos(a);
mat2 m = mat2(c, -s, s, c);
return vec3(m * v.xy, v.z);
}`),t.code.add(e`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
posNdc.z /= posNdc.w;
return posNdc;
}`),t.code.add(e`
    void clip(
      inout vec4 pos,
      inout vec4 prev,
      inout vec4 next,
      ${o(S,e`inout float u0, inout float prevU0, inout float nextU0,`)}
      bool isStartVertex
    ) {
      float adjustedNearPlaneDistance = nearFar[0] * 0.99;

      if (pos.z > -nearFar[0]) {
        // Current position behind near plane, so we need to clip
        if (!isStartVertex) {
          if (prev.z < -nearFar[0]) {
            // Previous position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, prev, pos);
            ${o(S,e`u0 = mix(prevU0, u0, clipFactor); nextU0 = u0;`)}
            pos = mix(prev, pos, clipFactor);
            next = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        } else {
          if (next.z < -nearFar[0]) {
            // Next position in front of near plane
            float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, next);
            ${o(S,e`u0 = mix(u0, nextU0, clipFactor); prevU0 = u0;`)}
            pos = mix(pos, next, clipFactor);
            prev = pos;
          } else {
            pos = vec4(0.0, 0.0, 0.0, 1.0);
          }
        }
      } else {
        // Current position visible
        if (prev.z > -nearFar[0]) {
          // Previous position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, pos, prev);
          ${o(S,e`prevU0 = mix(u0, prevU0, clipFactor);`)}
          prev = mix(pos, prev, clipFactor);
        }

        if (next.z > -nearFar[0]) {
          // Next position behind near plane
          float clipFactor = nearPlaneInterpolationFactor(adjustedNearPlaneDistance, next, pos);
          ${o(S,e`nextU0 = mix(nextU0, u0, clipFactor);`)}
          next = mix(next, pos, clipFactor);
        }
      }
    }
  `),z(t),t.constants.add("aaWidth","float",1),a.constants.add("aaWidth","float",1),t.main.add(e`
    vec3 position = ${h.getTextureAttribute("position")};
    float u0 = ${h.getTextureAttribute("u0")};
    ${o(m,e`
        float prevU0 = ${h.getTextureAttribute("u0",-1)};
        float nextU0 = ${h.getTextureAttribute("u0",1)};
        ${o(!l,e`
            u0 *= metersPerRenderUnit;
            prevU0 *= metersPerRenderUnit;
            nextU0 *= metersPerRenderUnit;
          `)}
      `)}

    // unpack values from vertex type
    float vertexType = abs(lineParameters.y);
    ${o(!w,e`
      bool isInsideJoin = vertexType > 8.0;
      vertexType -= isInsideJoin ? 8.0 : 0.0;
    `)}
    float lineSide = sign(lineParameters.y);
    bool isStartVertex = vertexType == 2.0 || vertexType == 4.0;
    vec3 prevPosition = ${h.getTextureAttribute("position",-1)};
    vec3 nextPosition = ${h.getTextureAttribute("position",1)};

    // Check for special value of lineParameters.y which is used by the Renderer when graphics are removed before the
    // VBO is recompacted. If this is the case, then we just project outside of clip space.
    if (lineParameters.y == 0.0) {
      gl_Position = ${ve};
    }
    else {
      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);

      bool isJoin = vertexType < 3.0;
  `),M&&t.main.add(e`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),n.include(De),f&&t.code.add(e`vec2 computePerspectiveInnerJoin(
vec2 leftDirection,
vec2 rightDirection,
float leftLength,
float rightLength,
float previousWidth,
float currentWidth,
float nextWidth,
float lineSide,
bool isStartVertex
) {
vec2 leftNormal = vec2(leftDirection.y, -leftDirection.x) * lineSide;
vec2 rightNormal = vec2(rightDirection.y, -rightDirection.x) * lineSide;
vec2 segmentOffset = (isStartVertex ? rightNormal : leftNormal) * currentWidth;
if (min(leftLength, rightLength) <= EPS) {
return segmentOffset;
}
vec2 leftEdge = leftDirection + leftNormal * ((currentWidth - previousWidth) / leftLength);
vec2 rightEdge = rightDirection + rightNormal * ((nextWidth - currentWidth) / rightLength);
vec2 offset = (rightNormal - leftNormal) * currentWidth;
float determinant = leftEdge.x * rightEdge.y - leftEdge.y * rightEdge.x;
float determinantScale = length(leftEdge) * length(rightEdge);
const float parallelTolerance = EPS * EPS;
if (!(abs(determinant) > parallelTolerance * determinantScale)) {
return segmentOffset;
}
float leftDistance = (offset.x * rightEdge.y - offset.y * rightEdge.x) / determinant;
float rightDistance = (offset.x * leftEdge.y - offset.y * leftEdge.x) / determinant;
if (!(leftDistance >= -leftLength && leftDistance <= 0.0 &&
rightDistance >= 0.0 && rightDistance <= rightLength)) {
return segmentOffset;
}
return leftNormal * currentWidth + leftDistance * leftEdge;
}`),f&&t.code.add(e`float perspectiveWidthAtOffset(vec2 offset, vec2 segment, float widthAtOrigin, float widthChange) {
float segmentFraction = dot(offset, segment) / max(dot(segment, segment), EPS * EPS);
return widthAtOrigin + segmentFraction * widthChange;
}`),t.code.add(e`
    vec2 computeJoinAndCapDisplacement(
      bool isJoin,
      bool isStartVertex,
      inout vec3 left,
      inout vec3 right,
      float lineSide,
      float lineWidth,
      ${o(f,"vec2 neighborWidths,")}
      float subdivisionFactor,
      float perspectiveDivisor
    ) {
      float leftLen = length(${o(f,e`left.xy`,e`left`)});
      float rightLen = length(${o(f,e`right.xy`,e`right`)});
      left = leftLen > EPS ? left / leftLen : vec3(0.0);
      right = rightLen > EPS ? right / rightLen : vec3(0.0);

      vec3 capDisplacementDir = vec3(0.0);
      vec3 joinDisplacementDir = vec3(0.0);
      float displacementLen = lineWidth;
      float miterDisplacementLen = lineWidth;
      float innerDisplacementLen = lineWidth;
      bool isOutside = false;
      ${o(f,"vec2 innerDisplacement = vec2(0.0);")}

      if (isJoin) {
        // Determine if the vertex is on the outside or inside of the join.
        isOutside = (left.x * right.y - left.y * right.x) * lineSide > 0.0;

        // Compute the miter join position first.
        ${o(f,e`
            vec2 bisector = left.xy + right.xy;
            vec2 segmentDirection = isStartVertex ? right.xy : left.xy;
            vec3 joinDirection = vec3(length(bisector) > EPS ? normalize(bisector) : segmentDirection, 0.0);
            joinDisplacementDir = perpendicular(joinDirection);

            if (leftLen > EPS && rightLen > EPS) {
              float nDotSeg = dot(joinDisplacementDir, left);
              displacementLen /= length(nDotSeg * left.xy - joinDisplacementDir.xy);
              miterDisplacementLen = displacementLen;
            }

            innerDisplacement = computePerspectiveInnerJoin(
              left.xy, right.xy, leftLen, rightLen,
              neighborWidths.x, lineWidth, neighborWidths.y,
              isOutside ? -lineSide : lineSide, isStartVertex
            );
            innerDisplacementLen = length(innerDisplacement);
          `,e`
            vec3 joinDirection = normalize(left + right);
            joinDisplacementDir = perpendicular(joinDirection);

            if (leftLen > EPS && rightLen > EPS) {
              float nDotSeg = dot(joinDisplacementDir, left);
              displacementLen /= length(nDotSeg * left - joinDisplacementDir);
              miterDisplacementLen = displacementLen;
              innerDisplacementLen = min(displacementLen, min(leftLen, rightLen) / abs(nDotSeg));

              // Limit displacement of inner vertices.
              if (!isOutside) {
                displacementLen = innerDisplacementLen;
              }
            }
          `)}

        // Compute stretch compensation for feathering.
        ${o(w,e`
          if (subdivisionFactor > 0.0) {
            vIsInsideJoin = 1;
          }
        `)}
        vSubdivisionFactor = isOutside ? subdivisionFactor : 0.5;

        if (miterDisplacementLen > miterLimit * lineWidth) {
          vec2 leftScreenDir = left.xy;
          vec2 rightScreenDir = right.xy;
          float leftScreenLen = length(leftScreenDir);
          float rightScreenLen = length(rightScreenDir);

          if (leftScreenLen > EPS && rightScreenLen > EPS) {
            leftScreenDir /= leftScreenLen;
            rightScreenDir /= rightScreenLen;

            /**
             * Feathering AA needs special considerations on join triangles because these can get stretched a lot at acute angles.
             * We use the triangle height to determine by how much they get stretched.
             */
            float theta = acos(clamp(dot(leftScreenDir, rightScreenDir), -1.0, 1.0));
            /**
             * The argument of cos here is half the angle of a join triangle.
             * We start with one triangle, and every subdivision adds another triangle.
             */
            float subdividedTriangleHeight = (innerDisplacementLen + lineWidth) * cos(theta / (2.0 + 2.0 * NUM_JOIN_SUBDIVISIONS));
            float bevelTriangleHeight = innerDisplacementLen + lineWidth * cos(theta * 0.5);
            float triangleHeight = NUM_JOIN_SUBDIVISIONS > 0.0 ? subdividedTriangleHeight : bevelTriangleHeight;
            vStretchFactor = noPerspectiveWrite(max(triangleHeight / (2.0 * lineWidth), 1.0), perspectiveDivisor);
          }
        }

        if (isOutside && displacementLen > miterLimit * lineWidth) {
          ${o(i.roundJoins,e`
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);
              float factor = ${p?e`min(1.0, subdivisionFactor * ((NUM_JOIN_SUBDIVISIONS + 1.0) / NUM_JOIN_SUBDIVISIONS))`:e`subdivisionFactor`};

              float rotationAngle = acos(clamp(dot(startDir.xy, endDir.xy), -1.0, 1.0));
              joinDisplacementDir = rotateZ(startDir, -lineSide * factor * rotationAngle);
            `,e`
              /**
               * Convert to bevel join if miterLimit is exceeded.
               * Here vertices with a subdivisionFactor > 0 are either START vertices or
               * an additional END vertex to fix line pattern interpolation.
               * The additional vertex is considered to be the END of the previous segment.
               * However, it is pushed to the position of the START of the next segment,
               * so that the entire bevel join will be part of the first segment, pattern-wise.
               */
              vec3 startDir = perpendicular(leftLen < EPS ? right : left);
              vec3 endDir = perpendicular(rightLen < EPS ? left : right);

              ${o(p,e`joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? endDir : startDir;`,e`joinDisplacementDir = mix(startDir, endDir, subdivisionFactor);`)}
            `)}
          displacementLen = lineWidth;
        }
      } else {
        joinDisplacementDir = perpendicular(isStartVertex ? right : left);
        ${x===0?"":e`capDisplacementDir = vec3((isStartVertex ? -right : left).xy, 0.0);`}
      }

      ${o(f,e`
        if (isJoin && !isOutside) {
          return innerDisplacement;
        }
      `)}
      return (joinDisplacementDir.xy * lineSide + capDisplacementDir.xy) * displacementLen;
    }
  `),t.main.add(e`
      clip(pos, prev, next, ${o(S,e`u0, prevU0, nextU0,`)} isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec3 left = (pos.xyz - prev.xyz);
      vec3 right = (next.xyz - pos.xyz);

      float lineSize = getSize(${o(g,"clippedPos")});
      ${o(p&&g,"float patternLineSize = getSize(clippedCenter);")}
      ${o(p&&!g,"float patternLineSize = lineSize;")}

      ${o(m,e`
          ${o(l,e`float lineSizeScreen = lineSize * groundMetersToScreenRatio;`,e`
              float widthPerInverseDepth = lineSize / (metersPerRenderUnit * screenPixelSizePerDistance);
              float lineSizeScreen = widthPerInverseDepth / max(-clippedPos.z, nearFar[0]);
            `)}
          float lineWidth = lineSizeScreen * pixelRatio + aaWidth;
        `,e`
          float lineWidth = lineSize * pixelRatio + aaWidth;
        `)}

      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${p?e`vLineSizeInv = noPerspectiveWrite(1.0 / ${m?"lineSize":"max(lineSize, 1.0)"}, pos.w);`:""}
  `),ze&&t.main.add(e`
      float isEndVertex = float(!isStartVertex);
      vec3 segmentOrigin = mix(pos.xyz, prev.xyz, isEndVertex);
      vec3 segment = mix(right, left, isEndVertex);
      ${y?e`vec3 segmentEnd = mix(next.xyz, pos.xyz, isEndVertex);`:""}
    `),t.main.add(e`
    vIsInsideJoin = ${w?e`0`:e`float(isInsideJoin)`};
    vStretchFactor = 1.0;
    vSubdivisionFactor = 0.0;
    vJoinCenterLineSDFs = vec2(LARGE_HALF_FLOAT);

    ${o(f,e`
        vec2 neighborWidths = widthPerInverseDepth / max(vec2(prev.w, next.w), vec2(nearFar[0])) * pixelRatio + aaWidth;
      `)}

    vec2 displacementXY = computeJoinAndCapDisplacement(
      isJoin,
      isStartVertex,
      left,
      right,
      lineSide,
      lineWidth,
      ${o(f,"neighborWidths,")}
      lineParameters.x,
      pos.w
    );
    ${o(f,e`
        // Feathering must use each strip's width at the displaced vertex, not at the original join.
        float leftWidth = perspectiveWidthAtOffset(displacementXY, pos.xy - prev.xy, lineWidth, lineWidth - neighborWidths.x);
        float rightWidth = perspectiveWidthAtOffset(displacementXY, next.xy - pos.xy, lineWidth, neighborWidths.y - lineWidth);
        // Match vJoinCenterLineSDFs: right first, selected when vSubdivisionFactor > 0.5.
        vJoinLineWidths = noPerspectiveWrite(vec2(rightWidth, leftWidth), pos.w);
      `)}
    vec3 segmentDirection = isStartVertex ? right : left;

    /**
     * To prevent z-fighting between layers, we also adjust the z value.
     * We want to ensure that the orientation of the final triangles is the same, regardless of the line width.
     * To do so, the below formula projects the xy displacement onto the original segment direction
     * to find the z-offset necessary so the triangle orientation is independent of the width.
     */
    float displacementZ = dot(displacementXY, segmentDirection.xy) / dot(segmentDirection.xy, segmentDirection.xy) * segmentDirection.z;
    vec3 displacement = vec3(displacementXY, displacementZ);

    float lineDistNorm = noPerspectiveWrite(lineSide, pos.w);

    vLineDistance = lineWidth * lineDistNorm;
    ${E?e`vLineDistanceNorm = lineDistNorm;`:""}

    pos.xyz += displacement;
  `),t.main.add(e`if (isJoin) {
vec2 joinCenterToVertex = displacementXY;
vec2 leftCenterlineDir = left.xy;
vec2 rightCenterlineDir = right.xy;
float leftCenterlineLen = length(leftCenterlineDir);
float rightCenterlineLen = length(rightCenterlineDir);
leftCenterlineDir = leftCenterlineLen > EPS ? leftCenterlineDir / leftCenterlineLen : vec2(1.0, 0.0);
rightCenterlineDir = rightCenterlineLen > EPS ? rightCenterlineDir / rightCenterlineLen : leftCenterlineDir;
vJoinCenterLineSDFs = noPerspectiveWrite(
vec2(
dot(vec2(rightCenterlineDir.y, -rightCenterlineDir.x), joinCenterToVertex),
dot(vec2(leftCenterlineDir.y, -leftCenterlineDir.x), joinCenterToVertex)
),
pos.w
);
}`),y&&t.main.add(e`vec2 segmentDir = normalize(segment.xy);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin.xy, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd.xy, -segmentDir)), pos.w);`),p&&(l?t.main.add(e`float stippleDistanceToScreenRatio = ${m?"groundMetersToScreenRatio":"planarDistanceToScreenRatio"};`):t.main.add(e`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float stippleDistanceToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),t.main.add(e`
      float segmentLengthScreenDouble = length(segment.xy);
      float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
      float discreteStippleDistanceToScreenRatio = discretizeStippleDistanceToScreenRatio(stippleDistanceToScreenRatio);
      float segmentLengthRender = ${o(m,e`abs(mix(nextU0 - u0, u0 - prevU0, isEndVertex))`,e`length(mix(nextPosition - position, position - prevPosition, isEndVertex))`)};

      ${o(!l||m,e`
          float segmentStartRender = ${o(m,e`mix(u0, prevU0, isEndVertex)`,e`mix(u0, u0 - segmentLengthRender, isEndVertex)`)};
        `)}

      vStipplePatternStretch = stippleDistanceToScreenRatio / discreteStippleDistanceToScreenRatio;
    `),l?t.main.add(e`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteStippleDistanceToScreenRatio / stippleDistanceToScreenRatio;
float startPseudoScreen = u0 * discreteStippleDistanceToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):t.main.add(e`float startPseudoScreen = segmentStartRender * discreteStippleDistanceToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteStippleDistanceToScreenRatio;`),t.uniforms.add(new u("stipplePatternPixelSize",c=>J(c))),t.main.add(e`
      float patternLength = patternLineSize * stipplePatternPixelSize;
      vec2 stippleDistanceLimits;

      ${o(m,e`
          stippleDistanceLimits = vec2(segmentStartRender, segmentStartRender + segmentLengthRender);
          vStipplePatternStretch = 1.0;

          ${o(Re,e`
              // The v-coordinate used in case of an image pattern.
              bool isLeft = lineSide < 0.0;
              vStippleV = isLeft ? 0.0 : 1.0;
            `)}
        `,e`
          // Compute the coordinates at both start and end of the line segment, because we need both to clamp to in the
          // fragment shader
          stippleDistanceLimits = computeStippleDistanceLimits(startPseudoScreen, segmentLengthPseudoScreen, segmentLengthScreen, patternLength);
        `)}

      vStippleDistance = mix(stippleDistanceLimits.x, stippleDistanceLimits.y, isEndVertex);

      // Adjust the coordinate to the displaced position (the pattern is shortened/overextended on the in/outside of
      // joins)
      if (segmentLengthScreenDouble >= EPS) {
        // Project the actual vertex position onto the line segment. Note that the resulting factor is within [0..1]
        // at the original vertex positions, and slightly outside of that range at the displaced positions
        vec3 stippleDisplacement = pos.xyz - segmentOrigin;
        float stippleDisplacementFactor = dot(segment.xy, stippleDisplacement.xy) / (segmentLengthScreenDouble * segmentLengthScreenDouble);

        // Apply this offset to the actual vertex coordinate (can be screen or pseudo-screen space)
        vStippleDistance += (stippleDisplacementFactor - isEndVertex) * (stippleDistanceLimits.y - stippleDistanceLimits.x);
      }

      ${o(S,e`
          float segmentStartInverseW = 1.0 / mix(pos.w, prev.w, isEndVertex);
          float segmentEndInverseW = 1.0 / mix(next.w, pos.w, isEndVertex);
          vStipplePerspective = noPerspectiveWrite(
            vec4(stippleDistanceLimits, segmentStartInverseW, segmentEndInverseW),
            pos.w
          );
        `)}

      // Cancel out perspective-correct interpolation for screen-space stipple distances.
      vStippleLimitsAndCaps.xy = noPerspectiveWrite(stippleDistanceLimits, pos.w);
      vStippleDistance = noPerspectiveWrite(vStippleDistance, pos.w);

      // Disable stipple distance limits on caps
      vStippleLimitsAndCaps.zw = isJoin ? vec2(0.0) :
               isStartVertex ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    `)),t.main.add(e`
      // Convert back into NDC
      pos.xy = (pos.xy / viewport.zw) * pos.w;
      pos.z = pos.z * pos.w;

      vColor = getColor();
      vColor.a = noPerspectiveWrite(vColor.a, pos.w);

      ${P&&!l?"pos.z -= EPS * pos.w;":""}

      // transform final position to camera space for slicing
      vpos = (inverseProjectionMatrix * pos).xyz;
      gl_Position = pos;
      forwardObjectAndLayerIdColor();
    }`),n.include(he,i),n.include(I),a.include(se),a.include(pe),a.include(K,i),a.main.add("discardBySlice(vpos);"),a.code.add(e`
    float lineFeatheringFactor(float lineWidth, float lineDistance) {
      /**
       * Determine whether we are inside the feathering region or not, under
       * consideration of triangle stretch and the distance to the centerline.
       */
      float stretchFactor = float(vIsInsideJoin) > 0.5 ? noPerspectiveRead(vStretchFactor) : 1.0;
      float featherWidth = 2.0;
      // Keep the filter in render-target pixels, including when its two sides overlap on a subpixel stroke.
      float featherStartDistance = lineWidth - featherWidth / stretchFactor;
      float straightLineWidth = ${f?e`noPerspectiveRead(vSubdivisionFactor > 0.5 ? vJoinLineWidths.x : vJoinLineWidths.y)`:"lineWidth"};
      float straightFeatherStartDistance = straightLineWidth - featherWidth;
      float value = abs(lineDistance);
      float feather = (value - featherStartDistance) / (lineWidth - featherStartDistance);
      vec2 joinCenterSDFs = noPerspectiveRead(vJoinCenterLineSDFs);
      float joinCenterDistance = abs(vSubdivisionFactor > 0.5 ? joinCenterSDFs.x : joinCenterSDFs.y);
      float straightFeather = (joinCenterDistance - straightFeatherStartDistance) / featherWidth;
      feather = float(vIsInsideJoin) > 0.5 ? max(feather, straightFeather) : feather;
      float coverage = min(lineWidth - aaWidth, 1.0);
      return clamp(1.0 - feather, 0.0, coverage);
    }
  `),a.main.add(e`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${o(E,e`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),C&&a.main.add(e`float nominalLineWidth = lineWidth - aaWidth;`),P?a.main.add(e`vec4 albedo = vec4(1.0, 0.0, 1.0, 1.0);
vec4 finalColor = albedo;`):(y&&a.main.add(e`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - ${C?"nominalLineWidth":"lineWidth"}) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < alphaCutoff) {
          discard;
        }
      `),C?a.main.add(e`vec2 stipplePosition = vec2(
min(getStippleCapDistance(), 0.0) * nominalLineWidth,
lineDistance
);
float stippleRadius = length(stipplePosition);
float stippleCapSDF = (stippleRadius - nominalLineWidth) * 0.5;
float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
float lineCoverage = min(lineFeatheringFactor(lineWidth, lineDistance), capCoverage);
float stippleAlpha = lineCoverage > 0.0 ? min(stippleCoverage, lineCoverage) / lineCoverage : 0.0;`):a.main.add(e`float stippleAlpha = getStippleAlpha(lineWidth);`),A!==11&&a.main.add(e`discardByStippleAlpha(stippleAlpha, alphaCutoff);`),a.uniforms.add(new b("intrinsicColor",c=>c.color)).main.add(e`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),T&&a.uniforms.add(new b("innerColor",c=>c.innerColor??c.color),new u("innerWidth",(c,W)=>c.innerWidth*W.camera.pixelRatio)).main.add(e`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),a.main.add("vec4 albedo = blendStipple(color, stippleAlpha);"),D&&(a.uniforms.add(new u("falloff",c=>c.falloff)),a.main.add(e`albedo.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),a.main.add(e`albedo.a *= ${C?"lineCoverage":"lineFeatheringFactor(lineWidth, lineDistance)"};`),L&&(t.main.add(`vec4 animatedAlphaTimeStamps = ${h.getTextureAttribute("timeStamps")};`),n.include(Ae,i),a.main.add("albedo.a *= animatedAlpha();")),v?(r.add("vnormal","vec3"),t.include(fe,i),t.main.add("vnormal = getLocalUp(vpos, localOrigin);"),n.include(Se,i),a.main.add("vec4 finalColor = evaluateSceneLightingFragment(vpos, vnormal, albedo);")):a.main.add("vec4 finalColor = albedo;")),a.main.add(e`outputColorHighlightOLID(applySlice(finalColor, vpos), albedo.rgb);`),n}var di=Object.freeze(Object.defineProperty({__proto__:null,build:_e,numRoundJoinSubdivisions:1},Symbol.toStringTag,{value:"Module"}));export{O as a,Xe as b,ht as c,be as d,Fe as e,ut as f,vt as g,gt as h,St as i,xt as j,Dt as k,Tt as l,Lt as m,yt as n,Pt as o,Vt as p,we as q,pi as r,_e as s,di as t};
