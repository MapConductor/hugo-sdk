import{a as y}from"./chunk-IZMISEJO.js";import{a as U}from"./chunk-XW2TUNVX.js";import{b as w}from"./chunk-S7RLYPRD.js";import{a as D,b as M}from"./chunk-DPDITQ2U.js";import{a as H}from"./chunk-ZS7V4QV6.js";import{a as e,b as _}from"./chunk-3TB76LGV.js";import{b as E}from"./chunk-ECVQ7ERL.js";import{a as B}from"./chunk-BJBJFRYX.js";import{q as I}from"./chunk-A7CYEUHN.js";function j(t){switch(t.elementType){case"float":switch(t.elementCount){case 1:return e`float`;case 2:return e`vec2`;case 3:return e`vec3`;case 4:return e`vec4`;case 9:return e`mat3`;default:t.elementCount}break;case"int":switch(t.elementCount){case 1:return e`int`;case 2:return e`ivec2`;case 3:return e`ivec3`;case 4:return e`ivec4`;case 9:throw Error("Invalid element count 9 for type int");default:t.elementCount}break;case"uint":switch(t.elementCount){case 1:return e`uint`;case 2:return e`uvec2`;case 3:return e`uvec3`;case 4:return e`uvec4`;case 9:throw Error("Invalid element count 9 for type uint");default:t.elementCount}break;default:t.elementType}throw Error("unsupported field")}var O=new U("constNaN",()=>NaN,{supportsNaN:!0}),$=class extends D{constructor(n){super(),this.supportNaN=n}};B([M()],$.prototype,"supportNaN",void 0);function W(t,n){let a=n?.supportNaN;a&&(t.uniforms.add(O),t.code.add(e`bool bitsEncodeFloat16NaN(highp uint bits) {
const highp uint nanExponent = 0x00007c00u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x000003ffu;
return exponent == nanExponent && mantissa != 0u;
}`)),t.code.add(e`
    mediump float unpackHalf1x16(highp uint bits) {
      ${_(a,e`
        if (bitsEncodeFloat16NaN(bits)) {
          return constNaN;
        }`)}
      return unpackHalf2x16(bits).x;
    }`),t.code.add(e`
    mediump vec2 unpackHalf2x16NaNSupport(highp uint bits) {
      vec2 result = unpackHalf2x16(bits);
      ${_(a,e`
        if (bitsEncodeFloat16NaN(bits)) {
          result.x = constNaN;
        }
        if (bitsEncodeFloat16NaN(bits >> ${e.uint(p[2])})) {
          result.y = constNaN;
        }
        `)}
      return result;
    }`)}function X(t,n){let a=n?.supportNaN;a&&(t.uniforms.add(O),t.code.add(e`bool bitsEncodeFloat32NaN(highp uint bits) {
const highp uint nanExponent = 0x7f800000u;
highp uint exponent = bits & nanExponent;
highp uint mantissa = bits & 0x007fffffu;
return exponent == nanExponent && mantissa != 0u;
}`)),t.code.add(e`
    highp float unpackFloat1x32(highp uint bits) {
      ${_(a,e`
        if (bitsEncodeFloat32NaN(bits)) {
          return constNaN;
        }`)}
      return uintBitsToFloat(bits);
    }`)}function Y(t){t.code.add(e`mediump int unpackInt1x16(highp uint bits) {
highp uint signExtendedBits = (bits & 0x8000u) != 0u ? (bits | 0xffff0000u) : bits;
return int(signExtendedBits);
}`)}function q(t,n){let{fieldType:a}=t,r=ie[a];return`${r(ue(t,n))}`}function S(t,n){let a=[];for(let r of t){let i=e`unpackFloat1x32(${r})`;a.push(i)}return a.join(n)}var ae=t=>e`${t[0]}`,re=t=>e`uvec4(${t.join(", ")})`,z=t=>e`${t[0]}`,V=t=>{let n=t[0],a=e`uvec4(${e.uint(p[0])}, ${e.uint(p[1])}, ${e.uint(p[2])}, ${e.uint(p[3])})`,r=e`uvec4(${e.hexuint(A[1])})`;return e`((uvec4(${n}) >> ${a}) & ${r})`},ie={u8:z,u32:ae,vec4u32:re,unorm8:t=>e`(float(${z(t)})/${e.float(I)})`,vec4unorm8:t=>e`(vec4(${V(t)})/${e.float(I)})`,snorm16:t=>e`unpackSnorm2x16(${t[0]}).x`,vec2snorm16:t=>e`unpackSnorm2x16(${t[0]})`,f16:t=>e`unpackHalf1x16(${t[0]})`,vec4f16:t=>e`vec4(unpackHalf2x16NaNSupport(${t[0]}), unpackHalf2x16NaNSupport(${t[1]}))`,f32:t=>e`unpackFloat1x32(${t[0]})`,vec4u8:V,vec2f32:t=>e`vec2(${S(t,", ")})`,vec3f32:t=>e`vec3(${S(t,", ")})`,vec4f32:t=>e`vec4(${S(t,", ")})`,mat3f32:t=>e`mat3(${S(t,`,
`)})`};function ue(t,n){let{byteOffset:a,byteSize:r}=t,i=n.channelByteStride,u=n.byteStride,f=Math.ceil(r/C),o=se[n.channels],c=[];for(let l=0;l<f;++l){let m=l*C,g=a+m,N=r-m,h=Math.min(N,C),d=0,b=[];for(;d<h;){let v=g+d,s=Math.floor(v/u),x=v%u,J=Math.floor(x/i),k=x%i,K=i-k,L=h-d,F=Math.min(K,L),Q=e`texel${e.int(s)}${o[J]}`,R=F===4?"":e` & ${e.hexuint(A[F])}`,Z=k===0?"":e` >> ${e.uint(p[k])}`,ee=e`((${Q}${Z})${R})`,te=d===0?"":e` << ${e.uint(p[d])}`,ne=e`(${ee})${te}`;b.push(ne),d+=F}c.push(e`(${b.join(" | ")})`)}return c}var C=4,p=[0,8,16,24],A=[0,255,65535,16777215,4294967295],se={1:[e``],2:[e`.x`,e`.y`],4:[e`.x`,e`.y`,e`.z`,e`.w`]};var oe=new $(!0),ce=new $(!1),T=class{constructor(n,a){this._shader=n,this._namespace=a,this._used=new Map}getItemSuffix(n){return n===0?"":`${n<0?"Minus":"Plus"}${Math.abs(n)}`}getItemDataName(n=0){return`${this._namespace}ItemData${this.getItemSuffix(n)}`}getStructName(n=0){return`${this._namespace}TextureBackedBufferItemData${this.getItemSuffix(n)}`}getFetchName(n=0){return`${this._namespace}fetchTextureBackedBufferItemData${this.getItemSuffix(n)}`}getStrideName(){return`${this._namespace}tbbStride`}getTextureAttribute(n,a=0){let r=this._used,i=this.getItemDataName(a),u=r.get(a);return u??(u=new Set,r.set(a,u)),u.add(n),e`${i}.${n}`}generateVertexCode(n){let{_shader:a,_used:r}=this,i=new w(a.vertex);for(let u of r.keys())this._generateFetchFunction(u,i,n);return i.generateSource()}generateVertexMainCode(n){let{_shader:a,_used:r}=this,i=new w(a.vertex);for(let u of r.keys())this._generateFetchFunctionCall(u,i,n);return i.generateSource()}_generateFetchFunctionCall(n,a,r){let{itemIndexExpression:i}=r,u=this._used.get(n);if(u==null||u.size===0)return;let f=this.getItemDataName(n),o=this.getFetchName(n);a.add(e`${f} = ${o}(${i});`)}_getIndexOffset(n=0){return n===0?e``:e`${n<0?"-":"+"}${e.uint(Math.abs(n))}`}_generateFetchFunction(n,a,r){let{bufferUniform:i,layout:u}=r,{texelFormatInfo:f}=u,o=this._used.get(n);if(o==null||o.size===0)return;let c=this.getStrideName(),l=this.getStructName(n),m=this.getItemDataName(n),g=this.getFetchName(n),N=this._getIndexOffset(n),h=[];for(let s of u.fields.values())o.has(s.name)&&h.push(s);if(h.length===0)return;let d=[];for(let s=0;s<u.texelStride;++s)d.push(!1);for(let s of h)for(let x=0;x<s.numTexels;++x)d[s.startTexel+x]=!0;a.add(e`
  struct ${l} {`);for(let s of h)a.add(e`\t${j(s)} ${s.name};`);a.add(e`};`),a.add(e`\n${l} ${g}( highp uint baseIndex ) {
    ${l} itemData;
    highp uint index = (baseIndex${N}) * ${c};
    highp uint rowWidth = uint(textureSize(${i.name}, 0).x);
    int coordX = int(index % rowWidth);
    int coordY = int(index / rowWidth);\n`);let b=le[f.channels],v=de[f.channels];for(let s=0;s<d.length;++s)d[s]!==!1&&a.add(e`highp ${b} texel${e.int(s)} = texelFetch(${i.name}, ivec2(coordX + ${e.int(s)}, coordY), 0)${v};`);for(let s of h)a.add(e`itemData.${s.name} = ${q(s,f)};`);a.add(e`return itemData;\n}`),a.add(e`${l} ${m};`)}},P=class{constructor(n){this._parameters=n,this.moduleId=E(),this.namespace=`_tbb_${this.moduleId}_`}createBuilder(n,a){let r=null,i=u=>{r=this._buildTextureBackedBufferShaderCode(u)};return a?n.include(i,a):n.include(i),y(r!=null,"Valid builder expected."),r}_buildTextureBackedBufferShaderCode(n){let{namespace:a,_parameters:r}=this,{bufferUniform:i,layout:u}=r,f=r.enableNaNSupport?oe:ce,{vertex:o}=n,c=new T(n,a);o.include(X,f),o.include(W,f),o.include(Y);let l=c.getStrideName(),m=c.getStructName(),g=c.getFetchName(),N=c.getItemDataName();for(let h of[l,m,g,N])y(h.length<1024,"Identifiers do not have a valid length");return o.constants.add(l,"uint",u.texelStride),o.uniforms.add(i),o.code.add(()=>c.generateVertexCode(r)),o.main.add(()=>c.generateVertexMainCode(r)),c}},le={1:e`uint`,2:e`uvec2`,4:e`uvec4`},de={1:e`.x`,2:e`.xy`,4:""};var G=class extends H{constructor(n,a){super(n,"usampler2D",2,(r,i,u)=>r.bindTexture(n,a(i,u)))}};export{P as a,G as b};
