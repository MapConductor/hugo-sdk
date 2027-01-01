import{a as u}from"./chunk-JA77R3OU.js";import{a as C}from"./chunk-JYHTZEV4.js";import{b as _,e as F}from"./chunk-AJZYXEDO.js";import{a as j}from"./chunk-NUWRHQSW.js";import{c as B}from"./chunk-Q5FTDFC6.js";import{a as S}from"./chunk-7ZVQJDKG.js";import{a as D}from"./chunk-RGKZSY4H.js";import{a as E}from"./chunk-S7RLYPRD.js";import{k as b}from"./chunk-LRDEVOBR.js";import{a as d}from"./chunk-G64CDSRX.js";import{a as R}from"./chunk-V2KMZWAI.js";import{a as c,b as f}from"./chunk-3TB76LGV.js";import{g as w,n as y}from"./chunk-QWTFQRYT.js";import{a as O}from"./chunk-VLHUYQSL.js";import{W as M,a as P}from"./chunk-SGYF3QUD.js";import{a as v}from"./chunk-JJQR3F6K.js";import{c as m}from"./chunk-7YYF3UVW.js";import{a as h}from"./chunk-XIP5CAEV.js";import{b as p}from"./chunk-53K7ED6P.js";import{A as r}from"./chunk-HIZDTUJO.js";var z=class extends R{constructor(){super(...arguments),this.clipBox=P(M),this.useFixedSizes=!1,this.useRealWorldSymbolSizes=!1,this.scaleFactor=1,this.minSizePx=0,this.size=0,this.sizePx=0}get fixedSize(){return this.drawScreenSpace?this.sizePx:this.size}get screenMinSize(){return this.useFixedSizes?0:this.minSizePx}get drawScreenSpace(){return this.useFixedSizes&&!this.useRealWorldSymbolSizes}},g=class extends _{constructor(t,s,l){super(t),this.origin=t,this.isLeaf=s,this.splatSize=l}};function I(o){let t=new E,s=b(o.output),{attributes:l,vertex:n,fragment:A}=t;return l.add("position","vec3"),l.add("color","vec3"),n.include(F,o),n.uniforms.add(new j("modelView",(i,e)=>w(H,e.camera.viewMatrix,y(H,i.origin))),B,new S("screenMinMaxSize",(i,e,a)=>p(x,a.useFixedSizes?0:a.minSizePx*e.camera.pixelRatio,U(i.isLeaf)*e.camera.pixelRatio)),o.useFixedSizes?new D("pointScale",(i,e)=>p(x,i.fixedSize*e.camera.pixelRatio,e.camera.fullHeight)):new S("pointScale",(i,e,a)=>p(x,i.splatSize*a.scaleFactor*e.camera.pixelRatio,e.camera.fullHeight/e.camera.pixelRatio))),o.clippingEnabled?n.uniforms.add(new d("clipMin",(i,e,a)=>m($,a.clipBox[0]-i.origin[0],a.clipBox[1]-i.origin[1],a.clipBox[2]-i.origin[2])),new d("clipMax",(i,e,a)=>m($,a.clipBox[3]-i.origin[0],a.clipBox[4]-i.origin[1],a.clipBox[5]-i.origin[2]))):(n.constants.add("clipMin","vec3",[-r,-r,-r]),n.constants.add("clipMax","vec3",[r,r,r])),s&&t.varyings.add("vColor","vec3"),n.main.add(c`
    // Move clipped points outside of clipspace
    if (position.x < clipMin.x || position.y < clipMin.y || position.z < clipMin.z ||
      position.x > clipMax.x || position.y > clipMax.y || position.z > clipMax.z) {
      gl_Position = ${u};
      gl_PointSize = 0.0;
      return;
    }

    if (rejectBySlice(position)) {
      gl_Position = ${u};
      gl_PointSize = 0.0;
      return;
    }

    // Position in camera space
    vec4 camera = modelView * vec4(position, 1.0);

    float pointSize = pointScale.x;
    vec4 position = proj * camera;
    ${o.drawScreenSize?c`float clampedScreenSize = pointSize;`:c`float pointRadius = 0.5 * pointSize;
           vec4 cameraOffset = camera + vec4(0.0, pointRadius, 0.0, 0.0);
           vec4 positionOffset = proj * cameraOffset;
           float radius = abs(positionOffset.y - position.y);
           float viewHeight = pointScale.y;
           // screen diameter = (2 * r / w) * (h / 2)
           float screenPointSize = (radius / position.w) * viewHeight;
           float clampedScreenSize = clamp(screenPointSize, screenMinMaxSize.x, screenMinMaxSize.y);
           // Shift towards camera, to move rendered point out of terrain i.e. to
           // the camera-facing end of the virtual point when considering it as a
           // 3D sphere.
           camera.xyz -= normalize(camera.xyz) * pointRadius * clampedScreenSize / screenPointSize;
           position = proj * camera;`}

    gl_PointSize = clampedScreenSize;
    gl_Position = position;
    ${s?c`vColor = color;`:""}`),t.include(C,o),s&&(t.outputs.add("fragColor","vec4",0),o.hasEmission&&t.outputs.add("fragEmission","vec4",1)),A.main.add(c`
    vec2 vOffset = gl_PointCoord - vec2(0.5, 0.5);
    float r2 = dot(vOffset, vOffset);

    if (r2 > 0.25) {
      discard;
    }
    calculateOcclusionAndOutputHighlight();
    ${f(s,`fragColor = vec4(vColor, 1.0);
      ${f(o.hasEmission,"fragEmission = vec4(vec3(0.0), 1.0);")}`)}
  `),t}function U(o){return o?256:64}var H=v(),$=h(),x=O(),si=Object.freeze(Object.defineProperty({__proto__:null,PointRendererDrawParameters:g,PointRendererPassParameters:z,build:I,getMaxPointSizeScreenspace:U},Symbol.toStringTag,{value:"Module"}));export{z as a,g as b,I as c,U as d,si as e};
