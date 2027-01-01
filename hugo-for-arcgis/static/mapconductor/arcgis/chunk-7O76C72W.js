import{a as ro}from"./chunk-UMOM5RDF.js";import{a as to}from"./chunk-CMBQMVMN.js";import{a as oo}from"./chunk-6FQIK332.js";import{a as K}from"./chunk-UIEV76J4.js";import{a as H}from"./chunk-HFCHGUPG.js";import{a as eo}from"./chunk-SNTEJV2X.js";import{a as p}from"./chunk-VAX6CDPD.js";import{a as B}from"./chunk-V2KMZWAI.js";import{a as n}from"./chunk-3TB76LGV.js";import{a as L,b as G,c as X,g as Y,h as Z,i as j,k as J,l as Q,m as W}from"./chunk-QWTFQRYT.js";import{f as D}from"./chunk-LNAMPR4P.js";import{a as g}from"./chunk-DG6JIRNX.js";import{a as A}from"./chunk-7NXJUS3O.js";import{a as y}from"./chunk-JJQR3F6K.js";import{b,c as q}from"./chunk-7YYF3UVW.js";import{a as F,f as N,g as m}from"./chunk-XIP5CAEV.js";import{a as f,e as w}from"./chunk-BPIUZBLU.js";import{a as $}from"./chunk-5PE2WGGT.js";import{a as E}from"./chunk-PR57TGJP.js";import{b as R}from"./chunk-HIZDTUJO.js";function d(o){o.code.add(n`struct MaskedColor {
vec4 color;
bvec4 mask;
};`)}function Mo(o){o.include(d),o.code.add(n`
    MaskedColor createMaskedFromUInt8NaNColor(vec4 color) {
      return MaskedColor(color * ${n.float(1/254)}, equal(color, vec4(255)));
    }
  `)}function so(o){o.include(d),o.code.add(n`vec4 maskedColorSelectOrOne(MaskedColor color) {
return vec4(
color.mask.r ? 1.0 : color.color.r,
color.mask.g ? 1.0 : color.color.g,
color.mask.b ? 1.0 : color.color.b,
color.mask.a ? 1.0 : color.color.a
);
}
MaskedColor multiplyMaskedColors(MaskedColor color1, MaskedColor color2) {
vec4 masked1 = maskedColorSelectOrOne(color1);
vec4 masked2 = maskedColorSelectOrOne(color2);
return MaskedColor(masked1 * masked2, bvec4(ivec4(color1.mask) & ivec4(color2.mask)));
}`)}function ao(o){o.include(d),o.code.add(n`MaskedColor createMaskedFromNaNColor(vec4 color) {
return MaskedColor(color, isnan(color));
}`)}var C=class{constructor(e){this.source=e}},I=class extends C{constructor(e){super(e),this.minSize=[0,0,0],this.maxSize=[0,0,0],this.offset=[0,0,0],this.factor=[0,0,0],this.variables=[null,null,null],this.type=[0,0,0],this.fallback=[0,0,0],this.symbolRotationMatrix=E(),this.symbolAnchor=F()}},V=class extends C{constructor(e){super(e),this.colors=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],this.values=[0,0,0,0,0,0,0,0],this.fallback=[0,0,0,0]}},_=class extends C{constructor(e,r=0){super(e),this.fallback=r,this.values=[0,0,0,0,0,0,0,0],this.opacityValues=[0,0,0,0,0,0,0,0]}};var O=class{};function z(o){return o!=null}function l(o,e){o&&o.push(e)}function zo(o,e,r,t=y()){let s=o||0,a=e||0,i=r||0;return s!==0&&W(t,t,-s/180*Math.PI),a!==0&&J(t,t,a/180*Math.PI),i!==0&&Q(t,t,i/180*Math.PI),t}function u(o,e,r,t,s){let a=o.minSize,i=o.maxSize;if(e.variables[r]=o,o.useSymbolValue){let c=t.symbolSize[r];return e.minSize[r]=c,e.maxSize[r]=c,e.offset[r]=e.minSize[r],e.factor[r]=0,e.type[r]=1,!0}return z(o.field)||z(o.valueExpression)?z(o.stops)?o.stops.length===2&&f(o.stops[0].size)&&f(o.stops[1].size)?(io(o.stops[0].size,o.stops[1].size,o.stops[0].value,o.stops[1].value,e,r),e.type[r]=1,!0):(l(s,"Could not convert size info: stops only supported with 2 elements"),!1):f(a)&&f(i)&&z(o.minDataValue)&&z(o.maxDataValue)?(io(a,i,o.minDataValue,o.maxDataValue,e,r),e.type[r]=1,!0):o.valueUnit==="unknown"?(l(s,"Could not convert size info: proportional size not supported"),!1):A[o.valueUnit]==null?(l(s,"Could not convert size info: scale-dependent size not supported"),!1):(e.minSize[r]=-1/0,e.maxSize[r]=1/0,e.offset[r]=0,e.factor[r]=1/A[o.valueUnit],e.type[r]=1,!0):o.stops?.[0]&&f(o.stops[0].size)?(e.minSize[r]=o.stops[0].size,e.maxSize[r]=o.stops[0].size,e.offset[r]=e.minSize[r],e.factor[r]=0,e.type[r]=1,!0):f(a)?(e.minSize[r]=a,e.maxSize[r]=a,e.offset[r]=a,e.factor[r]=0,e.type[r]=1,!0):(l(s,"Could not convert size info: unsupported variant of sizeInfo"),!1)}function io(o,e,r,t,s,a){let i=Math.abs(t-r)>0?(e-o)/(t-r):0;s.minSize[a]=i>0?o:e,s.maxSize[a]=i>0?e:o,s.offset[a]=o-r*i,s.factor[a]=i}function So(o,e,r,t){if(o.normalizationField||o.valueRepresentation)return l(t,"Could not convert size info: unsupported property"),null;if(!w(o.field)&&!w(o.valueExpression))return l(t,"Could not convert size info: field is not a string"),null;let s=x(o);if(!e.size)e.size=new I(s),b(e.size.fallback,r.fallbackSize);else if(s){if(!e.size.source)e.size.source=s;else if(s!==e.size.source)return l(t,"Could not convert size info: multiple fields in use"),null}let a;switch(o.axis){case"width":return a=u(o,e.size,0,r,t),a?e:null;case"height":return a=u(o,e.size,2,r,t),a?e:null;case"depth":return a=u(o,e.size,1,r,t),a?e:null;case"width-and-depth":return a=u(o,e.size,0,r,t),a&&u(o,e.size,1,r,t),a?e:null;case null:case void 0:case"all":return a=u(o,e.size,0,r,t),a&&=u(o,e.size,1,r,t),a&&=u(o,e.size,2,r,t),a?e:null;default:return l(t,`Could not convert size info: unknown axis "${o.axis}""`),null}}function Co(o,e,r){for(let s=0;s<3;++s){let a=e.unitInMeters;o.type[s]===1&&(a*=e.modelSize[s],o.type[s]=2),o.minSize[s]=o.minSize[s]/a,o.maxSize[s]=o.maxSize[s]/a,o.offset[s]=o.offset[s]/a,o.factor[s]=o.factor[s]/a}let t;if(o.type[0]!==0)t=0;else if(o.type[1]!==0)t=1;else if(o.type[2]!==0)t=2;else return l(r,"No size axis contains a valid size or scale"),!1;for(let s=0;s<3;++s)o.type[s]===0&&(o.minSize[s]=o.minSize[t],o.maxSize[s]=o.maxSize[t],o.offset[s]=o.offset[t],o.factor[s]=o.factor[t],o.type[s]=o.type[t],o.variables[s]=o.variables[t]);return!0}function lo(o,e,r){o[4*e]=r.r/255,o[4*e+1]=r.g/255,o[4*e+2]=r.b/255,o[4*e+3]=r.a}function ho(o,e,r,t){if(o.normalizationField)return l(t,"Could not convert color info: unsupported property"),null;let s=x(o);if(s)if(o.stops){if(o.stops.length>8)return l(t,"Could not convert color info: too many color stops"),null;e.color=new V(s);let a=o.stops;for(let i=0;i<8;++i){let c=a[Math.min(i,a.length-1)];e.color.values[i]=c.value,lo(e.color.colors,i,c.color)}g(e.color.fallback,r.fallbackColor)}else return l(t,"Could not convert color info: missing stops or colors"),null;else if(o.stops&&o.stops.length>=0){let a=o.stops&&o.stops.length>=0&&o.stops[0].color;e.color=new V(null);for(let i=0;i<8;i++)e.color.values[i]=1/0,lo(e.color.colors,i,a);g(e.color.fallback,r.fallbackColor)}else return l(t,"Could not convert color info: no field and no colors/stops"),null;return e}function bo(o,e,r,t){if(o.normalizationField)return l(t,"Could not convert opacity info: unsupported property"),null;let s=x(o);if(s)if(o.stops){if(o.stops.length>8)return l(t,"Could not convert opacity info: too many opacity stops"),null;e.opacity=new _(s,r.fallbackColor[3]);let a=o.stops;for(let i=0;i<8;++i){let c=a[Math.min(i,a.length-1)];e.opacity.values[i]=c.value,e.opacity.opacityValues[i]=c.opacity}}else return l(t,"Could not convert opacity info: missing stops or opacities"),null;else if(o.stops&&o.stops.length>=0){let a=o.stops&&o.stops.length>=0?o.stops[0].opacity:0;e.opacity={source:"",values:[0,0,0,0,0,0,0,0],opacityValues:[0,0,0,0,0,0,0,0],fallback:r.fallbackColor[3]};for(let i=0;i<8;i++)e.opacity.values[i]=1/0,e.opacity.opacityValues[i]=a}else return l(t,"Could not convert opacity info: no field and no opacities/stops"),null;return e}function P(o,e,r){let t=r===2&&o.rotationType==="arithmetic";e.offset[r]=t?90:0,e.factor[r]=t?-1:1,e.type[r]=1}function x(o){return(o.cache.hasExpression?o.valueExpression:o.field)||""}function yo(o,e,r){let t=x(o);if(!e.rotation)e.rotation={source:t,offset:[0,0,0],factor:[1,1,1],type:[0,0,0]};else if(t){if(!e.rotation.source)e.rotation.source=t;else if(t!==e.rotation.source)return l(r,"Could not convert rotation info: multiple fields in use"),null}switch(o.axis){case"tilt":return P(o,e.rotation,0),e;case"roll":return P(o,e.rotation,1),e;case null:case void 0:case"heading":return P(o,e.rotation,2),e;default:return l(r,`Could not convert rotation info: unknown axis "${o.axis}""`),null}}var no=class{constructor({supports:e,modelSize:r,symbolSize:t,unitInMeters:s,anchor:a,scale:i,rotation:c,fallbackColor:po,fallbackSize:mo}){this.supports=e,this.modelSize=r??m(),this.symbolSize=t??m(),this.unitInMeters=s??1,this.anchor=a??N(),this.scale=i??m(),this.rotation=c??N(),this.fallbackColor=po??D(),this.fallbackSize=mo??m()}};function uo(o,e,r){if(!o)return null;let t=o.reduce((s,a)=>{if(!s)return s;switch(a.type){case"size":return e.supports.size?So(a,s,e,r):s;case"color":return e.supports.color?ho(a,s,e,r):s;case"opacity":return e.supports.opacity?bo(a,s,e,r):null;case"rotation":return e.supports.rotation?yo(a,s,r):s;default:return null}},new O);return o.length>0&&t&&!t.size&&!t.color&&!t.opacity&&!t.rotation||t?.size&&!Co(t.size,e,r)?null:t}var U=class{constructor(e,r,t){this.visualVariables=e,this.materialParameters=r,this.requiresShaderTransformation=t}};function qo(o,e){if(!o||oo()||K.TESTS_DISABLE_FAST_UPDATES)return null;let r=uo(o.visualVariables,e);return r?new U(r,vo(r,e),!!r.size):null}function Lo(o,e,r){if(!e||!o)return!1;let t=o.visualVariables,s=uo(e.visualVariables,r);return!s||!k(t.size,s.size,"size")||!k(t.color,s.color,"color")||!k(t.rotation,s.rotation,"rotation")||!k(t.opacity,s.opacity,"opacity")?!1:(o.visualVariables=s,o.materialParameters=vo(s,r),o.requiresShaderTransformation=!!s.size,!0)}function k(o,e,r){if(!!o!=!!e||o&&o.source!==e?.source)return!1;if(o&&r==="rotation"){let t=o,s=e;for(let a=0;a<3;a++)if(t.type[a]!==s.type[a]||t.offset[a]!==s.offset[a]||t.factor[a]!==s.factor[a])return!1}return!0}var h=class extends B{constructor(e){super(),this.vvSize=e?.size??null,this.vvColor=e?.color??null,this.vvOpacity=e?.opacity??null}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}};function vo(o,e){let r=new h(o);return r.vvSize&&(b(r.vvSize.symbolAnchor,e.anchor),X(S),zo(e.rotation[2],e.rotation[0],e.rotation[1],S),$(r.vvSize.symbolRotationMatrix,S)),r}function Go(o,e,r){if(!o.vvSize)return r;L(v,r);let t=o.vvSize.symbolRotationMatrix;return G(S,t[0],t[1],t[2],0,t[3],t[4],t[5],0,t[6],t[7],t[8],0,0,0,0,1),Y(v,v,S),ko(co,o,e),j(v,v,co),Z(v,v,o.vvSize.symbolAnchor),v}function ko(o,e,r){if(!e.vvSize)return q(o,1,1,1),o;if(Number.isNaN(r[0]))return b(o,e.vvSize.fallback);for(let t=0;t<3;++t){let s=e.vvSize.offset[t]+r[0]*e.vvSize.factor[t];o[t]=R(s,e.vvSize.minSize[t],e.vvSize.maxSize[t])}return o}function Xo(o,e){return o?.source?T(e?.input):0}function Yo(o,e){if(!o?.source)return 0;for(let r=0;r<3;r++)if(e?.input[r]!=null)return T(e.input[r]);return T(void 0)}function T(o){return typeof o!="number"||!isFinite(o)?NaN:o}var v=y(),co=F(),S=y();var fo=class extends h{constructor(){super(...arguments),this.renderOccluded=1,this.emissiveStrength=0,this.testsTransparentRenderOrder=0,this.isDecoration=!1}},M=8;function se(o,e){let{vertex:r,attributes:t}=o;e.hasVVInstancing&&(e.hasVVSize||e.hasVVColor)&&t.add("instanceFeatureAttribute","vec4"),e.hasVVSize?(r.uniforms.add(new p("vvSizeMinSize",s=>s.vvSize.minSize)),r.uniforms.add(new p("vvSizeMaxSize",s=>s.vvSize.maxSize)),r.uniforms.add(new p("vvSizeOffset",s=>s.vvSize.offset)),r.uniforms.add(new p("vvSizeFactor",s=>s.vvSize.factor)),r.uniforms.add(new p("vvSizeFallback",s=>s.vvSize.fallback)),r.uniforms.add(new H("vvSymbolRotationMatrix",s=>s.vvSize.symbolRotationMatrix)),r.uniforms.add(new p("vvSymbolAnchor",s=>s.vvSize.symbolAnchor)),r.code.add(n`vec3 vvScale(vec4 _featureAttribute) {
if (isnan(_featureAttribute.x)) {
return vvSizeFallback;
}
return clamp(vvSizeOffset + _featureAttribute.x * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize);
}
vec4 vvTransformPosition(vec3 position, vec4 _featureAttribute) {
return vec4(vvSymbolRotationMatrix * ( vvScale(_featureAttribute) * (position + vvSymbolAnchor)), 1.0);
}`),r.code.add(n`
      const float eps = 1.192092896e-07;
      vec4 vvTransformNormal(vec3 _normal, vec4 _featureAttribute) {
        vec3 scale = max(vvScale(_featureAttribute), eps);
        return vec4(vvSymbolRotationMatrix * _normal / scale, 1.0);
      }

      ${e.hasVVInstancing?n`
      vec4 vvLocalNormal(vec3 _normal) {
        return vvTransformNormal(_normal, instanceFeatureAttribute);
      }

      vec4 localPosition() {
        return vvTransformPosition(${r.inputs.get("position")}, instanceFeatureAttribute);
      }`:""}
    `)):r.code.add(n`
      vec4 localPosition() { return vec4(${r.inputs.get("position")}, 1.0); }
      vec4 vvLocalNormal(vec3 _normal) { return vec4(_normal, 1.0); }
    `),o.vertex.include(d),e.hasVVColor?(r.constants.add("vvColorNumber","int",M),r.uniforms.add(new to("vvColorValues",M,s=>s.vvColor.values),new ro("vvColorColors",M,s=>s.vvColor.colors),new eo("vvColorFallback",s=>s.vvColor.fallback,{supportsNaN:!0})),e.hasVVInstancing&&(o.vertex.include(so),o.vertex.include(ao)),r.code.add(n`
      vec4 interpolateVVColor(float value) {
        if (isnan(value)) {
          return vvColorFallback;
        }

        if (value <= vvColorValues[0]) {
          return vvColorColors[0];
        }

        for (int i = 1; i < vvColorNumber; ++i) {
          if (vvColorValues[i] >= value) {
            float f = (value - vvColorValues[i-1]) / (vvColorValues[i] - vvColorValues[i-1]);
            return mix(vvColorColors[i-1], vvColorColors[i], f);
          }
        }
        return vvColorColors[vvColorNumber - 1];
      }

      vec4 vvGetColor(vec4 featureAttribute) {
        return interpolateVVColor(featureAttribute.y);
      }

      ${e.hasVVInstancing?n`
            vec4 vvColor() {
              return vvGetColor(instanceFeatureAttribute);
            }

            MaskedColor applyVVColor(MaskedColor color) {
              return multiplyMaskedColors(color, createMaskedFromNaNColor(vvColor()));
            }
            `:n`
            vec4 vvColor() {
              return vec4(1.0);
            }

            MaskedColor applyVVColor(MaskedColor color) {
              return color;
            }
            `}
    `)):r.code.add(n`vec4 vvColor() {
return vec4(1.0);
}
MaskedColor applyVVColor(MaskedColor color) {
return color;
}`)}export{no as a,uo as b,qo as c,Lo as d,h as e,Go as f,ko as g,Xo as h,Yo as i,fo as j,M as k,d as l,Mo as m,so as n,ao as o,se as p};
