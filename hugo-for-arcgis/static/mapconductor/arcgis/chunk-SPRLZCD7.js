import{a as m,b as N}from"./chunk-TG5TAXTX.js";import{a as f}from"./chunk-N6LLPBPA.js";import{a as D}from"./chunk-NYSKW2DD.js";import{c as j}from"./chunk-RQB54SRJ.js";import{a as B}from"./chunk-TLFFILN7.js";import{a as R}from"./chunk-TMICADDS.js";import{p as U}from"./chunk-7O76C72W.js";import{a as A}from"./chunk-6FQIK332.js";import{a as z}from"./chunk-2DQX5VJZ.js";import{a as O}from"./chunk-SNTEJV2X.js";import{a as F}from"./chunk-FQJLPIM7.js";import{a as I}from"./chunk-DAP3ZPG4.js";import{d as P}from"./chunk-AJZYXEDO.js";import{a as $,b as L}from"./chunk-ELTNJPSM.js";import{a as p}from"./chunk-XW2TUNVX.js";import{a as E}from"./chunk-S7RLYPRD.js";import{b as l}from"./chunk-DPDITQ2U.js";import{a as t,b as d}from"./chunk-3TB76LGV.js";import{a as n}from"./chunk-BJBJFRYX.js";var a=class extends D{constructor(){super(...arguments),this.cullFace=0,this.style=0,this.emissionSource=0,this.hasVertexColors=!1,this.hasOccludees=!1,this.hasVVColor=!1,this.draped=!1,this.textureCoordinateType=0,this.writeDepth=!0,this.hasVVInstancing=!1,this.hasVVSize=!1,this.hasVVOpacity=!1,this.overlayEnabled=!1,this.snowCover=!1,this.renderOccluded=!1}};n([l({count:3})],a.prototype,"cullFace",void 0),n([l({count:6})],a.prototype,"style",void 0),n([l({count:8})],a.prototype,"emissionSource",void 0),n([l()],a.prototype,"hasVertexColors",void 0),n([l()],a.prototype,"hasOccludees",void 0),n([l()],a.prototype,"hasVVColor",void 0),n([l()],a.prototype,"draped",void 0);function v(e,o,r,i){return e.draped?null:e.hasVVColor?i:e.hasVertexColors?r:o}function oe(e){let o=j().vec3f("position").vec4f("uvMapSpace");return e.draped?e.hasVVColor?o.f32("colorFeatureAttribute"):e.hasVertexColors&&o.vec4u8("color",{glNormalized:!0}):o.u32("textureElementIndex",{integer:!0}),A()&&o.vec4u8("olidColor"),o.freeze()}var g=[{type:"mat3f32",name:"boundingRect"}],C=new f(g),V=new f([...g,{type:"vec4unorm8",name:"color"}]),T=new f([...g,{type:"f32",name:"colorFeatureAttribute"}]);function re(e){return v(e,C,V,T)}var w=new N("componentTextureBuffer",e=>e.textureBuffer),k=new m({layout:C,itemIndexExpression:"textureElementIndex",bufferUniform:w}),W=new m({layout:V,itemIndexExpression:"textureElementIndex",bufferUniform:w}),q=new m({layout:T,itemIndexExpression:"textureElementIndex",bufferUniform:w,enableNaNSupport:!0});function M(e){return v(e,k,W,q)}var _=.70710678118;function H(e){let o=new E,{vertex:r,fragment:i,attributes:u,varyings:x}=o,s=M(e)?.createBuilder(o,e),S=s!=null,b=e.output===10;L(r,e),o.include(R);let h="";S?(e.hasVVColor&&(h=s.getTextureAttribute("colorFeatureAttribute")),e.hasVertexColors?(o.varyings.add("vColor","vec4"),o.vertex.code.add(t`void forwardVertexColor() { vColor = ${s.getTextureAttribute("color")}; }`)):o.vertex.code.add(t`void forwardVertexColor() {}`),u.add("textureElementIndex","uint")):(o.include(B,e),e.hasVVColor&&(u.add("colorFeatureAttribute","float"),h="colorFeatureAttribute")),u.add("position","vec3"),r.inputs.add("position",()=>"position"),o.include(U,e),o.include(z,e),i.include(P,e),o.include(F,e),e.draped&&r.uniforms.add(new p("planarDistanceToScreenRatio",c=>1/c.screenToPlanarDistanceRatio)),u.add("uvMapSpace","vec4"),e.hasVertexColors||x.add("vColor","vec4"),x.add("vpos","vec3",{invariant:!0}),x.add("vuv","vec2"),r.uniforms.add(new O("uColor",c=>c.color));let y=e.style===3||e.style===4||e.style===5;return y&&r.code.add(t`
      const mat2 rotate45 = mat2(${t.float(_)}, ${t.float(-.70710678118)},
                                 ${t.float(.70710678118)}, ${t.float(_)});
    `),!e.draped&&S&&($(r,e),r.uniforms.add(new p("worldToScreenPerDistanceRatio",c=>1/c.camera.screenPixelSizePerDistance)),r.code.add(t`vec3 projectPointToLineSegment(vec3 center, vec3 halfVector, vec3 point) {
float projectedLength = dot(halfVector, point - center) / dot(halfVector, halfVector);
return center + halfVector * clamp(projectedLength, -1.0, 1.0);
}`),r.code.add(t`vec3 intersectRayPlane(vec3 rayDir, vec3 rayOrigin, vec3 planeNormal, vec3 planePoint) {
float d = dot(planeNormal, planePoint);
float t = (d - dot(planeNormal, rayOrigin)) / dot(planeNormal, rayDir);
return rayOrigin + t * rayDir;
}`),r.code.add(t`
      float boundingRectDistanceToCamera() {
        vec3 center = ${s.getTextureAttribute("boundingRect")}[0];
        vec3 halfU = ${s.getTextureAttribute("boundingRect")}[1];
        vec3 halfV = ${s.getTextureAttribute("boundingRect")}[2];
        vec3 n = normalize(cross(halfU, halfV));

        vec3 viewDir = - vec3(view[0][2], view[1][2], view[2][2]);

        float viewAngle = dot(viewDir, n);
        float minViewAngle = ${t.float(.08715574274)};

        if (abs(viewAngle) < minViewAngle) {
          // view direction is (almost) parallel to plane -> clamp it to min angle
          float normalComponent = sign(viewAngle) * minViewAngle - viewAngle;
          viewDir = normalize(viewDir + normalComponent * n);
        }

        // intersect view direction with infinite plane that contains bounding rect
        vec3 planeProjected = intersectRayPlane(viewDir, cameraPosition, n, center);

        // clip to bounds by projecting to u and v line segments individually
        vec3 uProjected = projectPointToLineSegment(center, halfU, planeProjected);
        vec3 vProjected = projectPointToLineSegment(center, halfV, planeProjected);

        // use to calculate the closest point to camera on bounding rect
        vec3 closestPoint = uProjected + vProjected - center;

        return length(closestPoint - cameraPosition);
      }
    `)),r.code.add(t`
    vec2 scaledUV() {
      vec2 uv = uvMapSpace.xy ${d(y," * rotate45")};
      vec2 uvCellOrigin = uvMapSpace.zw ${d(y," * rotate45")};

      ${d(!e.draped,t`float distanceToCamera = boundingRectDistanceToCamera();
               float patternDistanceToScreenRatio = worldToScreenPerDistanceRatio / distanceToCamera;`,t`float patternDistanceToScreenRatio = planarDistanceToScreenRatio;`)}

      // Logarithmically discretize ratio to avoid jittering
      float step = 0.1;
      float discreteDistanceToScreenRatio = log(patternDistanceToScreenRatio);
      discreteDistanceToScreenRatio = ceil(discreteDistanceToScreenRatio / step) * step;
      discreteDistanceToScreenRatio = exp(discreteDistanceToScreenRatio);

      vec2 uvOffset = mod(uvCellOrigin * discreteDistanceToScreenRatio, ${t.float(10)});
      return uvOffset + (uv * discreteDistanceToScreenRatio);
    }
  `),r.main.add(t`
    vuv = scaledUV();
    vpos = position;
    forwardVertexColor();
    forwardObjectAndLayerIdColor();
    ${e.hasVertexColors?"vColor *= uColor;":e.hasVVColor?t`vColor = uColor * interpolateVVColor(${h});`:"vColor = uColor;"}
    gl_Position = transformPosition(proj, view, vpos);
  `),i.include(I),e.draped&&i.uniforms.add(new p("texelSize",c=>1/c.camera.pixelRatio)),b||(i.code.add(t`
      const float lineWidth = ${t.float(1)};
      const float spacing = ${t.float(10)};
      const float spacingINV = ${t.float(1/10)};

      float coverage(float p, float txlSize) {
        p = mod(p, spacing);

        float halfTxlSize = txlSize / 2.0;

        float start = p - halfTxlSize;
        float end = p + halfTxlSize;

        float coverage = (ceil(end * spacingINV) - floor(start * spacingINV)) * lineWidth;
        coverage -= min(lineWidth, mod(start, spacing));
        coverage -= max(lineWidth - mod(end, spacing), 0.0);

        return coverage / txlSize;
      }
    `),e.draped||i.code.add(t`const int maxSamples = 5;
float sampleAA(float p) {
vec2 dxdy = abs(vec2(dFdx(p), dFdy(p)));
float fwidth = dxdy.x + dxdy.y;
ivec2 samples = 1 + ivec2(clamp(dxdy, 0.0, float(maxSamples - 1)));
vec2 invSamples = 1.0 / vec2(samples);
float accumulator = 0.0;
for (int j = 0; j < maxSamples; j++) {
if(j >= samples.y) {
break;
}
for (int i = 0; i < maxSamples; i++) {
if(i >= samples.x) {
break;
}
vec2 step = vec2(i,j) * invSamples - 0.5;
accumulator += coverage(p + step.x * dxdy.x + step.y * dxdy.y, fwidth);
}
}
accumulator /= float(samples.x * samples.y);
return accumulator;
}`)),i.main.add(t`
    discardBySlice(vpos);
    vec4 color = vColor;
    ${d(!b,t`color.a *= ${G(e)};`)}
    outputColorHighlightOLID(applySlice(color, vpos), color.rgb);
  `),o}function G(e){function o(r){return e.draped?t`coverage(vuv.${r}, texelSize)`:t`sampleAA(vuv.${r})`}switch(e.style){case 3:case 0:return o("y");case 4:case 1:return o("x");case 5:case 2:return t`1.0 - (1.0 - ${o("x")}) * (1.0 - ${o("y")})`;default:return"0.0"}}var we=Object.freeze(Object.defineProperty({__proto__:null,build:H},Symbol.toStringTag,{value:"Module"}));export{a,oe as b,re as c,H as d,we as e};
