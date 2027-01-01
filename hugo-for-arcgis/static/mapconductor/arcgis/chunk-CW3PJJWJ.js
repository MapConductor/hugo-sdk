import{a as A,d as T}from"./chunk-53K7I55R.js";import{a as F}from"./chunk-W4VRTVOH.js";import{b as R,c as B}from"./chunk-OFXQUWIQ.js";import{a as j}from"./chunk-YCOXPAMP.js";import{g as v}from"./chunk-BNM7GSGM.js";import{a as q}from"./chunk-FJ6MLWIO.js";import{a as K}from"./chunk-766I4LAY.js";import{a as _}from"./chunk-TLFFILN7.js";import{a as C}from"./chunk-TMICADDS.js";import{a as z}from"./chunk-E7A4UD7Z.js";import{l as x,m as O,n as V,o as Y,p as h}from"./chunk-7O76C72W.js";import{a as W}from"./chunk-2DQX5VJZ.js";import{a as s}from"./chunk-HFCHGUPG.js";import{a as H}from"./chunk-SNTEJV2X.js";import{a as J}from"./chunk-CBEJ6F3N.js";import{a as Q}from"./chunk-JYHTZEV4.js";import{d as M}from"./chunk-AJZYXEDO.js";import{b as y}from"./chunk-ELTNJPSM.js";import{a as k}from"./chunk-CSHXCJ3L.js";import{e as S,f as E}from"./chunk-Q5FTDFC6.js";import{a as G}from"./chunk-7D3UZVPC.js";import{a as p}from"./chunk-HHWI2AAK.js";import{a as f}from"./chunk-UFVR4UFU.js";import{a as P}from"./chunk-AWPBUZDX.js";import{a as e,b as c}from"./chunk-3TB76LGV.js";import{d as I}from"./chunk-JJQR3F6K.js";import{c as N}from"./chunk-7YYF3UVW.js";import{a as D}from"./chunk-XIP5CAEV.js";import{q as L}from"./chunk-5PE2WGGT.js";import{a as $,d as u}from"./chunk-PR57TGJP.js";var X=$();function Co(o,r){let{hasModelTransformation:a,instancedDoublePrecision:t,instanced:m,output:l,hasVertexTangents:U}=r;a&&o.vertex.uniforms.add(new j("model",n=>n.modelTransformation??I),new s("normalLocalOriginFromModel",n=>(L(X,n.modelTransformation??I),X))),m&&t&&(o.attributes.add("instanceModelOriginHi","vec3"),o.attributes.add("instanceModelOriginLo","vec3"),o.attributes.add("instanceModel","mat3"),o.attributes.add("instanceModelNormal","mat3"));let i=o.vertex;t&&(i.include(z),i.uniforms.add(new k("viewOriginHi",n=>R(N(b,n.camera.viewInverseTransposeMatrix[3],n.camera.viewInverseTransposeMatrix[7],n.camera.viewInverseTransposeMatrix[11]),b)),new k("viewOriginLo",n=>B(N(b,n.camera.viewInverseTransposeMatrix[3],n.camera.viewInverseTransposeMatrix[7],n.camera.viewInverseTransposeMatrix[11]),b)))),i.code.add(e`
    vec3 getVertexInLocalOriginSpace() {
      return ${a?t?"(model * vec4(instanceModel * localPosition().xyz, 1.0)).xyz":"(model * localPosition()).xyz":t?"instanceModel * localPosition().xyz":"localPosition().xyz"};
    }

    vec3 subtractOrigin(vec3 _pos) {
      ${t?e`
          // Issue: (should be resolved now with invariant position) https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/56280
          vec3 originDelta = dpAdd(viewOriginHi, viewOriginLo, -instanceModelOriginHi, -instanceModelOriginLo);
          return _pos - originDelta;`:"return vpos;"}
    }

    vec3 dpNormal(vec4 _normal) {
      return normalize(${a?t?"normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz)":"normalLocalOriginFromModel * _normal.xyz":t?"instanceModelNormal * _normal.xyz":"_normal.xyz"});
    }
  `),l===4&&i.uniforms.add(S).code.add(e`
    vec3 dpNormalView(vec4 _normal) {
      return normalize((viewNormal * ${a?t?"vec4(normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz), 1.0)":"vec4(normalLocalOriginFromModel * _normal.xyz, 1.0)":t?"vec4(instanceModelNormal * _normal.xyz, 1.0)":"_normal"}).xyz);
    }
    `),U&&i.code.add(e`
    vec4 dpTransformVertexTangent(vec4 _tangent) {
      ${a?t?"return vec4(normalLocalOriginFromModel * (instanceModelNormal * _tangent.xyz), _tangent.w);":"return vec4(normalLocalOriginFromModel * _tangent.xyz, _tangent.w);":t?"return vec4(instanceModelNormal * _tangent.xyz, _tangent.w);":"return _tangent;"}
    }`)}var b=D();function Z(o,r){r.instancedColor?(o.attributes.add("instanceColor","vec4"),o.vertex.include(x),o.vertex.include(O),o.vertex.include(V),o.vertex.code.add(e`
      MaskedColor applyInstanceColor(MaskedColor color) {
        return multiplyMaskedColors( color, createMaskedFromUInt8NaNColor(${"instanceColor"}));
      }
    `)):o.vertex.code.add(e`MaskedColor applyInstanceColor(MaskedColor color) {
return color;
}`)}function oo(o,r){o.varyings.add("colorMixMode","float"),o.varyings.add("opacityMixMode","float"),o.vertex.uniforms.add(new G("symbolColorMixMode",a=>v[a.colorMixMode])),r.hasSymbolColors?(o.vertex.include(x),o.vertex.include(O),o.vertex.include(V),o.attributes.add("symbolColor","vec4"),o.vertex.code.add(e`
    MaskedColor applySymbolColor(MaskedColor color) {
      return multiplyMaskedColors(color, createMaskedFromUInt8NaNColor(${"symbolColor"}));
    }
  `)):o.vertex.code.add(e`MaskedColor applySymbolColor(MaskedColor color) {
return color;
}`),o.vertex.code.add(e`
    void forwardColorMixMode(bvec4 mask) {
      colorMixMode = float(mask.r ? ${e.int(v.ignore)} : symbolColorMixMode) + 0.5;
      opacityMixMode = float(mask.a ? ${e.int(v.ignore)} : symbolColorMixMode) + 0.5;
    }
  `)}function ro(o,r){let{vertex:a,fragment:t,varyings:m}=o;o.include(Z,r),o.include(oo,r),o.include(_,r),a.include(x),a.include(Y),a.include(J),a.uniforms.add(new H("externalColor",l=>l.externalColor,{supportsNaN:!0})),m.add("vExternalColor","vec4"),a.code.add(e`
    void forwardDefaultMaterialExternalColor() {
      forwardVertexColor();

      MaskedColor maskedColor =
        applySymbolColor(applyVVColor(applyInstanceColor(createMaskedFromNaNColor(externalColor))));

      vExternalColor = maskedColor.color;
      forwardColorMixMode(maskedColor.mask);
    }

    bool shouldCullByOpacity() {
      return int(opacityMixMode) != ${e.int(v.ignore)} && vExternalColor.a < alphaCutoff;
    }
  `),t.include(q),t.uniforms.add(new P("opacity",l=>l.opacity),new P("layerOpacity",l=>l.layerOpacity)),t.code.add(e`
    float getDefaultMaterialOpacity(float textureOpacity) {
      return layerOpacity * mixExternalOpacity(
        ${c(r.hasVertexColors,"vColor.a * ")} opacity,
        textureOpacity,
        vExternalColor.a,
        int(opacityMixMode)
      );
    }
  `)}function or(o,r){let{vertex:a,fragment:t,varyings:m}=o,{hasColorTexture:l,alphaDiscardMode:U}=r,i=l&&U!==1,{output:n,normalType:g,hasColorTextureTransform:w}=r;switch(n){case 3:y(a,r),o.include(C),t.include(M,r),o.include(p,r),i&&t.uniforms.add(new f("tex",d=>d.texture)),a.main.add(e`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),o.include(T,r),t.main.add(e`
        discardBySlice(vpos);
        ${c(i,e`vec4 texColor = texture(tex, ${w?"colorUV":"vuv0"});
                discardOrAdjustAlpha(texColor);`)}`);break;case 5:case 6:case 7:case 8:case 11:y(a,r),o.include(C),o.include(p,r),o.include(h,r),o.include(K,r),t.include(M,r),o.include(W,r),m.add("depth","float",{invariant:!0}),i&&t.uniforms.add(new f("tex",d=>d.texture)),a.uniforms.add(E).main.add(e`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPositionWithDepth(proj, view, vpos, nearFar, depth);
forwardTextureCoordinates();
forwardObjectAndLayerIdColor();`),o.include(T,r),t.main.add(e`
        discardBySlice(vpos);
        ${c(i,e`vec4 texColor = texture(tex, ${w?"colorUV":"vuv0"});
               discardOrAdjustAlpha(texColor);`)}
        ${n===11?e`outputObjectAndLayerIdColor();`:e`outputDepth(depth);`}`);break;case 4:{y(a,r),o.include(C),o.include(F,r),o.include(A,r),o.include(p,r),o.include(h,r),o.include(ro,r),i&&t.uniforms.add(new f("tex",eo=>eo.texture)),g===2&&m.add("vPositionView","vec3",{invariant:!0});let d=g===0||g===1;a.main.add(e`
        forwardDefaultMaterialExternalColor();

        if (shouldCullByOpacity()) {
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = getVertexInLocalOriginSpace();
        ${d?e`vNormalWorld = dpNormalView(vvLocalNormal(normalModel()));`:e`vPositionView = (view * vec4(vpos, 1.0)).xyz;`}
        vpos = subtractOrigin(vpos);
        vpos = addVerticalOffset(vpos, localOrigin);
        gl_Position = transformPosition(proj, view, vpos);
        forwardTextureCoordinates();`),t.include(M,r),o.include(T,r),t.main.add(e`
        discardBySlice(vpos);
        ${c(i,e`vec4 texColor = texture(tex, ${w?"colorUV":"vuv0"});
               discardOrAdjustAlpha(texColor);`,e`vec4 texColor = vec4(1.0);`)}
        float opacity = getDefaultMaterialOpacity(texColor.a);

        ${g===2?e`vec3 normal = screenDerivativeNormal(vPositionView);`:e`vec3 normal = normalize(vNormalWorld);
                    if (gl_FrontFacing == false){
                      normal = -normal;
                    }`}
        fragColor = vec4(0.5 + 0.5 * normal, opacity);`);break}case 10:y(a,r),o.include(C),o.include(p,r),o.include(h,r),i&&t.uniforms.add(new f("tex",d=>d.texture)),a.main.add(e`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),t.include(M,r),o.include(T,r),o.include(Q,r),t.main.add(e`
        discardBySlice(vpos);
        ${c(i,e`vec4 texColor = texture(tex, ${w?"colorUV":"vuv0"});
                discardOrAdjustAlpha(texColor);`)}
        calculateOcclusionAndOutputHighlight();`)}}function ir(o,r){r.hasColorTextureTransform?(o.varyings.add("colorUV","vec2"),o.vertex.uniforms.add(new s("colorTextureTransformMatrix",a=>a.colorTextureTransformMatrix??u)).code.add(e`void forwardColorUV(){
colorUV = (colorTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):o.vertex.code.add(e`void forwardColorUV(){}`)}function nr(o,r){r.hasNormalTextureTransform&&r.textureCoordinateType!==0?(o.varyings.add("normalUV","vec2"),o.vertex.uniforms.add(new s("normalTextureTransformMatrix",a=>a.normalTextureTransformMatrix??u)).code.add(e`void forwardNormalUV(){
normalUV = (normalTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):o.vertex.code.add(e`void forwardNormalUV(){}`)}function lr(o,r){r.hasEmissionTextureTransform&&r.textureCoordinateType!==0?(o.varyings.add("emissiveUV","vec2"),o.vertex.uniforms.add(new s("emissiveTextureTransformMatrix",a=>a.emissiveTextureTransformMatrix??u)).code.add(e`void forwardEmissiveUV(){
emissiveUV = (emissiveTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):o.vertex.code.add(e`void forwardEmissiveUV(){}`)}function sr(o,r){r.hasOcclusionTextureTransform&&r.textureCoordinateType!==0?(o.varyings.add("occlusionUV","vec2"),o.vertex.uniforms.add(new s("occlusionTextureTransformMatrix",a=>a.occlusionTextureTransformMatrix??u)).code.add(e`void forwardOcclusionUV(){
occlusionUV = (occlusionTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):o.vertex.code.add(e`void forwardOcclusionUV(){}`)}function dr(o,r){r.hasMetallicRoughnessTextureTransform&&r.textureCoordinateType!==0?(o.varyings.add("metallicRoughnessUV","vec2"),o.vertex.uniforms.add(new s("metallicRoughnessTextureTransformMatrix",a=>a.metallicRoughnessTextureTransformMatrix??u)).code.add(e`void forwardMetallicRoughnessUV(){
metallicRoughnessUV = (metallicRoughnessTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):o.vertex.code.add(e`void forwardMetallicRoughnessUV(){}`)}export{Co as a,ro as b,or as c,ir as d,nr as e,lr as f,sr as g,dr as h};
