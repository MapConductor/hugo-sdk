import{a as V}from"./chunk-E7A4UD7Z.js";import{a as M}from"./chunk-W5JQEGQG.js";import{a as R}from"./chunk-HFCHGUPG.js";import{a as h}from"./chunk-DOY5YOWM.js";import{a as l}from"./chunk-VAX6CDPD.js";import{a as F}from"./chunk-G64CDSRX.js";import{a as u}from"./chunk-V2KMZWAI.js";import{a as P}from"./chunk-UFVR4UFU.js";import{a as W}from"./chunk-ZS7V4QV6.js";import{a as o,b as t}from"./chunk-3TB76LGV.js";import{a as i}from"./chunk-XIP5CAEV.js";import{a as w}from"./chunk-PR57TGJP.js";var v=class extends W{constructor(a,c,e){super(a,"mat3",2,(s,m,d)=>s.setUniformMatrix3fv(a,c(m,d),e))}};function G(n,a){let{attributes:c,vertex:e,varyings:s,fragment:m}=n;e.include(V),c.add("position","vec3"),s.add("vPositionWorldCameraRelative","vec3"),s.add("vPosition_view","vec3",{invariant:!0}),e.uniforms.add(new l("transformWorldFromViewTH",r=>r.transformWorldFromViewTH),new l("transformWorldFromViewTL",r=>r.transformWorldFromViewTL),new R("transformViewFromCameraRelativeRS",r=>r.transformViewFromCameraRelativeRS),new h("transformProjFromView",r=>r.camera.projectionMatrix));let{vertexPositionRotationType:d,useTransformationTexture:f}=a,p=d===1,x=d===2,T=p||x;f?e.uniforms.add(new M("transformationDrawId",r=>r.transformationDrawId),new P("transformationTexture",r=>r.transformationTexture)):(e.uniforms.add(new F("transformWorldFromModelTH",r=>r.transformWorldFromModelTH),new F("transformWorldFromModelTL",r=>r.transformWorldFromModelTL)),T&&e.uniforms.add(new v("transformWorldFromModelRS",r=>r.transformWorldFromModelRS))),e.code.add(o`
      ${t(T,o`
          mat3 modelTransformation() {
          ${t(f,o`
                return mat3(
                  texelFetch(transformationTexture, ivec2(2, transformationDrawId), 0).xyz,
                  texelFetch(transformationTexture, ivec2(3, transformationDrawId), 0).xyz,
                  texelFetch(transformationTexture, ivec2(4, transformationDrawId), 0).xyz
                );`,o`return transformWorldFromModelRS;`)}
          }
        `)}

      vec3 originL() {
        return ${t(f,o`texelFetch(transformationTexture, ivec2(0, transformationDrawId), 0).xyz;`,o`transformWorldFromModelTL;`)}
      }

      vec3 originH() {
        return ${t(f,o`texelFetch(transformationTexture, ivec2(1, transformationDrawId), 0).xyz;`,o`transformWorldFromModelTH;`)};
      }

      vec3 positionWorldCameraRelative() {

      vec3 rotatedModelPosition = ${t(p,o`modelTransformation() *`)} position;

      vec3 transform_CameraRelativeFromModel = dpAdd(
        originL(),
        originH(),
        -transformWorldFromViewTL,
        -transformWorldFromViewTH
      );

      return transform_CameraRelativeFromModel + rotatedModelPosition;
    }

    vec3 positionForDraping() {
      return ${t(x,o`modelTransformation() *`)} position;
    }
  `),e.code.add(o`
    void forwardPosition(float fOffset) {
      vPositionWorldCameraRelative = positionWorldCameraRelative();
      if (fOffset != 0.0) {
        vPositionWorldCameraRelative += fOffset * ${a.spherical?o`normalize(transformWorldFromViewTL + vPositionWorldCameraRelative)`:o`vec3(0.0, 0.0, 1.0)`};
      }

      vPosition_view = transformViewFromCameraRelativeRS * vPositionWorldCameraRelative;
      gl_Position = transformProjFromView * vec4(vPosition_view, 1.0);
    }
  `),m.uniforms.add(new l("transformWorldFromViewTL",r=>r.transformWorldFromViewTL)),e.code.add(o`vec3 positionWorld() {
return transformWorldFromViewTL + vPositionWorldCameraRelative;
}`),m.code.add(o`vec3 positionWorld() {
return transformWorldFromViewTL + vPositionWorldCameraRelative;
}`)}var C=class extends u{constructor(){super(...arguments),this.transformWorldFromViewTH=i(),this.transformWorldFromViewTL=i(),this.transformViewFromCameraRelativeRS=w()}},g=class extends u{constructor(){super(...arguments),this.transformWorldFromModelRS=w(),this.transformWorldFromModelTH=i(),this.transformWorldFromModelTL=i(),this.transformationDrawId=0}};export{G as a,C as b,g as c};
