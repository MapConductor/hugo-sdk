import{b as G}from"./chunk-VSWW6WD3.js";import{e as O}from"./chunk-RVCTW5EF.js";import{c as N,h as I,i as Q,j as B}from"./chunk-USCXLGRA.js";import{c as _}from"./chunk-77WEO2JA.js";import{b as q}from"./chunk-KNO6R4L3.js";import{a as V,b as C}from"./chunk-VTKGTUUL.js";import{p as D}from"./chunk-7O76C72W.js";import{a as z}from"./chunk-CMBQMVMN.js";import{a as g,c as $}from"./chunk-ELTNJPSM.js";import{a as A}from"./chunk-NUWRHQSW.js";import{f as T,i as L,j as R,k as W}from"./chunk-Q5FTDFC6.js";import{a as F,g as M}from"./chunk-Y32C6C5G.js";import{a as k}from"./chunk-XW2TUNVX.js";import{a as U}from"./chunk-6GL5J5YA.js";import{a as u}from"./chunk-VAX6CDPD.js";import{a as f}from"./chunk-AWPBUZDX.js";import{a as n,b as d}from"./chunk-3TB76LGV.js";import{c as S,g as h}from"./chunk-67YVG46W.js";import{f as w,h as b}from"./chunk-QWTFQRYT.js";import{d as P}from"./chunk-LNAMPR4P.js";import{a as y}from"./chunk-JJQR3F6K.js";var pe=128,p=.5,ue=P(p/2,p/2,1-p/2,1-p/2);function fe(r){return r==="cross"||r==="x"}function ve(r,a=128,e=a*p,t=0){let{data:o,parameters:i}=re(r,a,e,t);return new O(o,i)}function re(r,a=128,e=a*p,t=0){return{data:x(r,a,e,t),parameters:{mipmap:!1,wrap:{s:33071,t:33071},width:a,height:a,noUnpackFlip:!0,dataType:h.FLOAT,pixelFormat:6403,internalFormat:S.R16F,reloadable:!0}}}function x(r,a=128,e=a*p,t=0){switch(r){case"circle":return H(a,e);case"square":return te(a,e);case"cross":return oe(a,e,t);case"x":return ne(a,e,t);case"kite":return ie(a,e);case"triangle":return se(a,e);case"arrow":return le(a,e);default:return H(a,e)}}function H(r,a){let e=r/2-.5;return v(r,K(e,e,a/2))}function te(r,a){return E(r,a,!1)}function ie(r,a){return E(r,a,!0)}function oe(r,a,e=0){return j(r,a,!1,e)}function ne(r,a,e=0){return j(r,a,!0,e)}function se(r,a){return v(r,X(r/2,a,a/2))}function le(r,a){let e=a,t=a/2,o=r/2,i=.8*e,s=K(o,(r-a)/2-i,Math.sqrt(i*i+t*t)),l=X(o,e,t);return v(r,(c,m)=>Math.max(l(c,m),-s(c,m)))}function E(r,a,e){return e&&(a/=Math.SQRT2),v(r,(t,o)=>{let i=t-.5*r+.25,s=-o+.5*r-.75;if(e){let l=(i+s)/Math.SQRT2;s=(s-i)/Math.SQRT2,i=l}return Math.max(Math.abs(i),Math.abs(s))-.5*a})}function j(r,a,e,t=0){a-=t,e&&(a*=Math.SQRT2);let o=.5*a;return v(r,(i,s)=>{let l=i-.5*r,c=-s+.5*r-1;if(e){let ae=(l+c)/Math.SQRT2;c=(c-l)/Math.SQRT2,l=ae}let m;return l=Math.abs(l),c=Math.abs(c),m=l>c?l>o?Math.sqrt((l-o)*(l-o)+c*c):c:c>o?Math.sqrt(l*l+(c-o)*(c-o)):l,m-=t/2,m})}function K(r,a,e){return(t,o)=>{let i=t-r,s=o-a;return Math.sqrt(i*i+s*s)-e}}function X(r,a,e){let t=Math.sqrt(a*a+e*e);return(o,i)=>{let s=Math.abs(o-r)-e,l=i-r+a/2+.75,c=(a*s+e*l)/t,m=-l;return Math.max(c,m)}}function v(r,a){let e=new Float32Array(r*r);for(let t=0;t<r;t++)for(let o=0;o<r;o++){let i=o+r*t;e[i]=a(o,t)/r}return e}var Pe=64,ye=32,J=32/5,Y=64/J,we=.25;function be(r,a){let e=x(r,64,32,J),t=new F(64);return t.internalFormat=S.R16F,t.dataType=h.FLOAT,t.pixelFormat=6403,t.wrapMode=33071,new M(a,t,e)}function $e(r,a){let{vertex:e}=r;e.uniforms.add(new f("intrinsicWidth",i=>i.width));let{hasScreenSizePerspective:t,spherical:o}=a;t?(r.include(V,a),C(e),g(e,a),e.uniforms.add(new A("inverseViewMatrix",(i,s)=>w(Z,b(Z,s.camera.viewMatrix,i.origin)))),e.code.add(n`
      float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
        vec3 worldPos = (inverseViewMatrix * vec4(pos, 1)).xyz;
        vec3 groundUp = ${o?n`normalize(worldPos + localOrigin)`:n`vec3(0.0, 0.0, 1.0)`};
        float absCosAngle = abs(dot(groundUp, normalize(worldPos - cameraPosition)));

        return screenSizePerspectiveScaleFloat(size, absCosAngle, length(pos), screenSizePerspective);
      }
    `)):e.code.add(n`float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
return size;
}`),a.hasVVSize?(e.uniforms.add(new u("vvSizeMinSize",i=>i.vvSize.minSize),new u("vvSizeMaxSize",i=>i.vvSize.maxSize),new u("vvSizeOffset",i=>i.vvSize.offset),new u("vvSizeFactor",i=>i.vvSize.factor),new u("vvSizeFallback",i=>i.vvSize.fallback)),e.code.add(n`
    float getSize(${d(t,"vec3 pos")}) {
      float value = ${e.inputs.get("sizeFeatureAttribute")};
      float size = isnan(value)
        ? vvSizeFallback.x
        : intrinsicWidth * clamp(vvSizeOffset + value * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize).x;

      return ${d(t,"applyLineSizeScreenSizePerspective(size, pos)","size")};
    }
    `)):e.code.add(n`
    float getSize(${d(t,"vec3 pos")}) {
      float fullSize = intrinsicWidth * ${e.inputs.get("size")};
      return ${d(t,"applyLineSizeScreenSizePerspective(fullSize, pos)","fullSize")};
    }
    `),a.hasVVOpacity?(e.constants.add("vvOpacityNumber","int",8),e.uniforms.add(new z("vvOpacityValues",8,i=>i.vvOpacity.values),new z("vvOpacityOpacities",8,i=>i.vvOpacity.opacityValues),new f("vvOpacityFallback",i=>i.vvOpacity.fallback,{supportsNaN:!0})),e.code.add(n`
    float interpolateOpacity(float value) {
      if (value <= vvOpacityValues[0]) {
        return vvOpacityOpacities[0];
      }

      for (int i = 1; i < vvOpacityNumber; ++i) {
        if (vvOpacityValues[i] >= value) {
          float f = (value - vvOpacityValues[i-1]) / (vvOpacityValues[i] - vvOpacityValues[i-1]);
          return mix(vvOpacityOpacities[i-1], vvOpacityOpacities[i], f);
        }
      }

      return vvOpacityOpacities[vvOpacityNumber - 1];
    }

    vec4 applyOpacity(vec4 color) {
      float value = ${e.inputs.get("opacityFeatureAttribute")};
      if (isnan(value)) {
        // If there is a color vv then it will already have taken care of applying the fallback
        return ${d(a.hasVVColor,"color","vec4(color.rgb, vvOpacityFallback)")};
      }

      return vec4(color.rgb, interpolateOpacity(value));
    }
    `)):e.code.add(n`vec4 applyOpacity(vec4 color) {
return color;
}`),a.hasVVColor?(r.include(D,a),e.code.add(n`
    vec4 getColor() {
      vec4 color = interpolateVVColor(${e.inputs.get("colorFeatureAttribute")});

      // if we encounter NaN in the color it means the color is in the fallback case where the symbol color
      // is not defined and there is no valid color visual variable override. In this case just return a fully
      // transparent color
      if (isnan(color.r)) {
        return vec4(0);
      }

      return applyOpacity(color);
    }
    `)):e.code.add(n`
    vec4 getColor() {
      return applyOpacity(${e.inputs.get("color")});
    }
    `)}var Z=y();function ee(r,a){r.include(_,a),r.include(G),r.fragment.include(U),r.fragment.code.add(n`float readFragmentShadow(float additionalAmbientScale) {
vec3 pos = reconstructLocalPosition(gl_FragCoord.xy, linearizeDepth(gl_FragCoord.z)).xyz;
return readShadow(additionalAmbientScale, pos);
}`)}function Ke(r,a){let{vertex:e,fragment:t}=r;r.include(ee,a),t.include(B,a),t.include(N,a),I(t),g(t,a),e.main.add("forwardLinearDepthToReadShadow();"),t.uniforms.add(q,Q,e.uniforms.get("localOrigin")).code.add(n`vec4 evaluateSceneLightingFragment(vec3 vpos, vec3 normal, vec4 albedo) {
vec3 posWorld = vpos + localOrigin;
float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
float shadow = readFragmentShadow(additionalAmbientScale);
float ssao = evaluateAmbientOcclusionInverse();
vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
vec3 viewDirection = normalize(vpos - cameraPosition);
return vec4(
evaluateSceneLighting(normal, albedo.rgb, shadow, 1.0 - ssao, additionalLight, viewDirection, normal),
albedo.a);
}`)}function oa(r,a){let e=r.vertex,t=a.hasScreenSizePerspective,o=a.worldSized,i=o&&!a.draped;$(e),e.constants.add("markerSizePerLineWidth","float",Y),e.uniforms.add(new f("markerScale",({markerScale:s})=>s)),o&&e.uniforms.add(new k("groundMetersToScreenRatio",s=>1/(s.screenToPlanarDistanceRatio*s.planarDistanceToGroundRatio))),e.code.add(n`float getScreenMarkerSize(float lineWidth) {
return markerScale * markerSizePerLineWidth * lineWidth;
}`),e.code.add(d(i,n`
        float getLineWidth(vec3 pos) {
          float size = getSize(${d(t,"pos")});
          float metersPerScreenPixel = max(-pos.z, nearFar[0]) * metersPerRenderUnit * screenPixelSizePerDistance;
          return max(size / metersPerScreenPixel, 1.0) * pixelRatio;
        }
    `,n`
        float getLineWidth(${d(a.lineWidthRequiresPosition,"vec3 pos")}) {
          float size = max(getSize(${d(t,"pos")}), 1.0);
          return ${d(o,"size * pixelRatio * groundMetersToScreenRatio","size * pixelRatio")};
        }
    `)),i?e.uniforms.add(T,W,L):e.uniforms.add(R),e.code.add(d(i,n`
        float getWorldMarkerSize(vec3 pos) {
          return markerScale * markerSizePerLineWidth * getSize(${d(t,"pos")}) * 0.5 / metersPerRenderUnit;
        }
      `,n`
        float getWorldMarkerSize(vec3 pos) {
          float distanceToCamera = length(pos);
          float screenToWorldRatio = renderPixelSizePerDistance * distanceToCamera * 0.5;
          return getScreenMarkerSize(getLineWidth(${d(t,"pos")})) * screenToWorldRatio;
        }
      `)),e.constants.add("maxSegmentLengthFraction","float",.45),e.code.add(d(i,n`bool areWorldMarkersHidden(vec3 pos, vec3 other) {
return getWorldMarkerSize(pos) > maxSegmentLengthFraction * length(pos - other);
}`,n`
        bool areWorldMarkersHidden(vec3 pos, vec3 other) {
          vec3 midPoint = mix(pos, other, 0.5);
          float distanceToCamera = length(midPoint);
          float screenToWorldRatio = renderPixelSizePerDistance * distanceToCamera * 0.5;
          float worldMarkerSize = getScreenMarkerSize(getLineWidth(${d(t,"pos")})) * screenToWorldRatio;
          float segmentLen = length(pos - other);
          return worldMarkerSize > maxSegmentLengthFraction * segmentLen;
        }
      `))}function sa(r){r.vertex.code.add("#define noPerspectiveWrite(x, w) (x * w)")}function la(r){r.fragment.code.add("#define noPerspectiveRead(x) (x * gl_FragCoord.w)")}export{pe as a,p as b,ue as c,fe as d,ve as e,Pe as f,ye as g,Y as h,we as i,be as j,$e as k,Ke as l,oa as m,sa as n,la as o};
