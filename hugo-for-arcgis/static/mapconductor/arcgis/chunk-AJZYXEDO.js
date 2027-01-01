import{a as O}from"./chunk-VT6LU2FV.js";import{b as x}from"./chunk-DPDITQ2U.js";import{a as f}from"./chunk-VAX6CDPD.js";import{a as n}from"./chunk-G64CDSRX.js";import{a as D}from"./chunk-V2KMZWAI.js";import{a as S}from"./chunk-3TB76LGV.js";import{h as F}from"./chunk-QWTFQRYT.js";import{a as g}from"./chunk-JJQR3F6K.js";import{A as t,c as h,d as y,e as v}from"./chunk-7YYF3UVW.js";import{a as l,i as m}from"./chunk-XIP5CAEV.js";import{a as B}from"./chunk-BJBJFRYX.js";var d=class extends O{constructor(){super(...arguments),this.instancedDoublePrecision=!1,this.hasModelTransformation=!1}};var b=class extends d{constructor(){super(...arguments),this.hasSlicePlane=!1,this.hasSliceTranslatedView=!1}};B([x()],b.prototype,"hasSlicePlane",void 0);var L=class extends D{constructor(s=null){super(),this.slicePlaneLocalOrigin=s}};function X(e,s){M(e,s,...T(s))}function Y(e,s){M(e,s,...j(s))}function $(e,s){w(e,s,...j(s))}function ss(e,s){w(e,s,...T(s))}function w(e,s,...a){if(!s.hasSlicePlane){e.code.add("bool rejectBySlice(vec3 pos) { return false; }");return}e.uniforms.add(...a),e.code.add(S`struct SliceFactors {
float front;
float side0;
float side1;
float side2;
float side3;
};
SliceFactors calculateSliceFactors(vec3 pos) {
vec3 rel = pos - slicePlaneOrigin;
vec3 slicePlaneNormal = -cross(slicePlaneBasis1, slicePlaneBasis2);
float slicePlaneW = -dot(slicePlaneNormal, slicePlaneOrigin);
float basis1Len2 = dot(slicePlaneBasis1, slicePlaneBasis1);
float basis2Len2 = dot(slicePlaneBasis2, slicePlaneBasis2);
float basis1Dot = dot(slicePlaneBasis1, rel);
float basis2Dot = dot(slicePlaneBasis2, rel);
return SliceFactors(
dot(slicePlaneNormal, pos) + slicePlaneW,
-basis1Dot - basis1Len2,
basis1Dot - basis1Len2,
-basis2Dot - basis2Len2,
basis2Dot - basis2Len2
);
}
bool sliceByFactors(SliceFactors factors) {
return factors.front < 0.0
&& factors.side0 < 0.0
&& factors.side1 < 0.0
&& factors.side2 < 0.0
&& factors.side3 < 0.0;
}
bool sliceEnabled() {
return dot(slicePlaneBasis1, slicePlaneBasis1) != 0.0;
}
bool rejectBySlice(vec3 pos) {
return sliceEnabled() && sliceByFactors(calculateSliceFactors(pos));
}`)}function M(e,s,...a){if(e.constants.add("groundSliceOpacity","float",.2),w(e,s,...a),!s.hasSlicePlane){e.code.add(S`void discardBySlice(vec3 pos) { }
vec4 applySlice(vec4 color, vec3 pos) { return color; }`);return}e.code.add(`
    void discardBySlice(vec3 pos) {
      if (rejectBySlice(pos)) {
        discard;
      }
    }

    vec4 applySliceOutline(vec4 color, vec3 pos) {
      SliceFactors factors = calculateSliceFactors(pos);

      factors.front /= 2.0 * fwidth(factors.front);
      factors.side0 /= 2.0 * fwidth(factors.side0);
      factors.side1 /= 2.0 * fwidth(factors.side1);
      factors.side2 /= 2.0 * fwidth(factors.side2);
      factors.side3 /= 2.0 * fwidth(factors.side3);

      // return after calling fwidth, to avoid aliasing caused by discontinuities in the input to fwidth
      if (sliceByFactors(factors)) {
        return color;
      }

      float outlineFactor = (1.0 - step(0.5, factors.front))
        * (1.0 - step(0.5, factors.side0))
        * (1.0 - step(0.5, factors.side1))
        * (1.0 - step(0.5, factors.side2))
        * (1.0 - step(0.5, factors.side3));

      return mix(color, vec4(vec3(0.0), color.a), outlineFactor * 0.3);
    }

    vec4 applySlice(vec4 color, vec3 pos) {
      return sliceEnabled() ? applySliceOutline(color, pos) : color;
    }
  `)}function T(e){return[new f("slicePlaneOrigin",(s,a)=>N(e,s,a)),new f("slicePlaneBasis1",(s,a)=>u(e,s,a,a.slicePlane?.basis1)),new f("slicePlaneBasis2",(s,a)=>u(e,s,a,a.slicePlane?.basis2))]}function j(e){return[new n("slicePlaneOrigin",(s,a)=>N(e,s,a)),new n("slicePlaneBasis1",(s,a)=>u(e,s,a,a.slicePlane?.basis1)),new n("slicePlaneBasis2",(s,a)=>u(e,s,a,a.slicePlane?.basis2))]}function C(e,s,a){return e.instancedDoublePrecision?h(_,a.camera.viewInverseTransposeMatrix[3],a.camera.viewInverseTransposeMatrix[7],a.camera.viewInverseTransposeMatrix[11]):s.slicePlaneLocalOrigin}function E(e,s){return e==null?s.origin:v(p,s.origin,e)}function I(e,s,a){return e.hasSliceTranslatedView?s==null?a.camera.viewMatrix:F(U,a.camera.viewMatrix,s):null}function N(e,s,a){if(a.slicePlane==null)return m;let i=C(e,s,a),o=E(i,a.slicePlane),r=I(e,i,a);return r==null?o:t(p,o,r)}function u(e,s,a,i){if(i==null||a.slicePlane==null)return m;let o=C(e,s,a),r=E(o,a.slicePlane),P=I(e,o,a);return P==null?i:(y(c,i,r),t(p,r,P),t(c,c,P),v(c,c,p))}var _=l(),p=l(),c=l(),U=g();export{b as a,L as b,X as c,Y as d,$ as e,ss as f};
