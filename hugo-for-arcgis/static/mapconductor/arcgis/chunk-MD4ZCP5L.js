import{t as Q}from"./chunk-JQOXLSUT.js";import{a as Me,b as Ue}from"./chunk-TG5TAXTX.js";import{a as Ae}from"./chunk-N6LLPBPA.js";import{c as fe}from"./chunk-RQB54SRJ.js";import{a as y}from"./chunk-IZMISEJO.js";import{a as Ee}from"./chunk-DDFD7MOR.js";import{a as ve}from"./chunk-QUQE7HVD.js";import{b as Oe,c as Ne}from"./chunk-CB2OZRN2.js";import{a as Pe}from"./chunk-766I4LAY.js";import{c as Fe,h as Re,i as we,j as ze}from"./chunk-USCXLGRA.js";import{d as B}from"./chunk-F6JOFC46.js";import{c as Te}from"./chunk-77WEO2JA.js";import{b as Ie}from"./chunk-KNO6R4L3.js";import{a as U}from"./chunk-4GSEZ3LM.js";import{a as F}from"./chunk-TMICADDS.js";import{j as ge,k}from"./chunk-7O76C72W.js";import{a as A}from"./chunk-UMOM5RDF.js";import{a as M}from"./chunk-CMBQMVMN.js";import{a as me}from"./chunk-6FQIK332.js";import{a as ye}from"./chunk-SNTEJV2X.js";import{a as ke}from"./chunk-FQJLPIM7.js";import{a as be}from"./chunk-DAP3ZPG4.js";import{a as Ce}from"./chunk-JYHTZEV4.js";import{d as C}from"./chunk-AJZYXEDO.js";import{a as K,b as Ve}from"./chunk-ELTNJPSM.js";import{e as xe,f as he}from"./chunk-Q5FTDFC6.js";import{a as Se}from"./chunk-RGKZSY4H.js";import{a as De}from"./chunk-S7RLYPRD.js";import{k as ue}from"./chunk-LRDEVOBR.js";import{a as V}from"./chunk-VAX6CDPD.js";import{a as P}from"./chunk-AWPBUZDX.js";import{a as N}from"./chunk-ZS7V4QV6.js";import{a,b as u}from"./chunk-3TB76LGV.js";import{c as pe}from"./chunk-4WCYMFD3.js";import{e as le,j as ce,r as de}from"./chunk-BJXJRBRP.js";import{b as R,c as f,d as ne,g as T,j as X}from"./chunk-VLHUYQSL.js";import{b as Z}from"./chunk-7I2Z56NZ.js";import{a as ie,b as D,c as q,d as W,n as G,v as O,w as I,x as se}from"./chunk-7YYF3UVW.js";import{a as g}from"./chunk-XIP5CAEV.js";import{e as H}from"./chunk-XTIYD6ZM.js";import{b as J,n as oe,r as ae,z as E}from"./chunk-53K7ED6P.js";var w=16777215,Be=24,lt=4278190080,Le=15,$e=4,je=3,_e=6,Je=1,He=1;function ht({frameIndex:r,sourceIndex:e,subdivision:t,type:o,capSide:i}){y(e>=0&&e<=15,"invalid sourceIndex");let n=0;switch(o){case 0:y(t>=0&&t<=3,"invalid subdivision"),n=t;break;case 1:case 2:y(t===0,"invalid subdivision"),n=i<<1;break;case 3:y(t>=0&&t<=1,"invalid subdivision"),n=t|i<<1;break;default:y(!1,"invalid vertex type")}return We((e&15|(n&3)<<4|o<<6)<<24,r)}function qe(r){return r&w}function We(r,e){return y(e>=0&&e<=w,"invalid frameIndex"),r&lt|e&w}function gt(r,e){return We(r,qe(r)+e)}function ct(r){return r>>>24}function Vt(r){let e=qe(r),t=ct(r),o=t&15,i=t>>>4&3,n=t>>>6,s=0,l=0;switch(n){case 0:l=i;break;case 1:case 2:s=i>>>1;break;case 3:s=i>>>1,l=i&1;break;default:y(!1,"invalid vertex type")}return{frameIndex:e,sourceIndex:o,subdivision:l,type:n,capSide:s}}function Ge(r,e){let{attributes:t,vertex:o}=r;t.add("pathVertexInfo","uint"),o.constants.add("pathVertexDescriptorSourceIndexMask","uint",Le),o.constants.add("pathVertexDescriptorDataShift","uint",$e),o.constants.add("pathVertexDescriptorDataMask","uint",je),o.constants.add("pathVertexDescriptorTypeShift","uint",_e),o.constants.add("pathVertexDescriptorCapSideShift","uint",He),o.constants.add("pathVertexDescriptorCapSubdivisionMask","uint",Je),o.constants.add("pathVertexInfoDescriptorShift","uint",Be),o.constants.add("pathVertexInfoFrameIndexMask","uint",w),o.constants.add("pathVertexCapSideEnd","uint",1),o.constants.add("pathVertexTypeJoin","uint",0),o.constants.add("pathVertexTypeCapConnectingProfile","uint",1),o.constants.add("pathVertexTypeCapProfile","uint",2),e.pathCapType===3&&o.constants.add("pathVertexTypeRoundCapInnerProfile","uint",3),o.code.add(a`
    struct PathVertexDescriptor {
      uint sourceIndex;
      uint subdivision;
      uint type;
      bool isEnd;
    };

    uint getFrameIndex() {
      return pathVertexInfo & pathVertexInfoFrameIndexMask;
    }

    PathVertexDescriptor getDescriptor() {
      uint descriptor = pathVertexInfo >> pathVertexInfoDescriptorShift;
      uint sourceIndex = descriptor & pathVertexDescriptorSourceIndexMask;
      uint descriptorData = (descriptor >> pathVertexDescriptorDataShift) & pathVertexDescriptorDataMask;
      uint type = descriptor >> pathVertexDescriptorTypeShift;
      uint subdivision = 0u;
      bool isEnd = false;

      switch (type) {
        case pathVertexTypeJoin:
          subdivision = descriptorData;
          break;

        ${u(e.pathCapType===3,a`
        case pathVertexTypeRoundCapInnerProfile:
          subdivision = descriptorData & pathVertexDescriptorCapSubdivisionMask;
        `)}
        case pathVertexTypeCapConnectingProfile:
        ${u(e.pathCapType!==0,a`
        case pathVertexTypeCapProfile:
          `)}
          isEnd = (descriptorData >> pathVertexDescriptorCapSideShift) == pathVertexCapSideEnd;
          break;

      }

      return PathVertexDescriptor(
        sourceIndex,
        subdivision,
        type,
        isEnd
      );
    }
  `)}var z=class extends N{constructor(e,t,o,i){super(e,"vec2",1,(n,s,l)=>n.setUniform2fv(e,o(s,l),i),t)}};var L=class extends N{constructor(e,t,o){super(e,"int",1,(i,n,s)=>i.setUniform1iv(e,o(n,s)),t)}};function kt(r,e){let t=null,o=r.vertices.length,i=.99619469809,n=g(),s=g(),l=g(),p=g(),d=g(),m=g(),c=le(),v=r.vertices[0];D(s,e),q(n,0,1,0),Q(v.vRight,s,n,n,l,s,i),D(v.frame.up,s),D(v.frame.right,l);let h=r.positions,x=r.offset;t=v;for(let _=1;_<o;++_){v=r.vertices[_],W(d,v.vLeft,v.vRight);let S=ie(d);S>0?(S=1/Math.sqrt(S),d[0]*=S,d[1]*=S,d[2]*=S):(d[0]=v.vRight[0],d[1]=v.vRight[1],d[2]=v.vRight[2]),m[0]=h[x]+t.frame.up[0],m[1]=h[x+1]+t.frame.up[1],m[2]=h[x+2]+t.frame.up[2],x+=3;let nt=q(b,h[x],h[x+1],h[x+2]);ce(nt,d,c),de(c,pe(m,v.vLeft),p)?(p[0]-=h[x],p[1]-=h[x+1],p[2]-=h[x+2],O(s,p),se(l,d,s),O(l,l)):Q(d,t.frame.up,t.frame.right,n,l,s,i),D(v.frame.up,s),D(v.frame.right,l),t=v}}var Y=.001;function At(r,e,t,o){if(!o)return J(r,1,0);let i=I(t,e.up),n=I(t,e.right);return G(b,e.right,i),G(Ze,e.up,-n),W(b,b,Ze),O(b,b),J(r,I(b,e.right),I(b,e.up))}function dt(r,e,t,o=0){return ae(r,e)*Math.sign(t)>=-o*oe(r)}function ee(r,e,t){return t!==0&&!E(r,T)&&dt(r,e,t,Y)}var b=g(),Ze=g();var Xe=Math.acos(-2*Y),Ke=10,Ye={0:{indexCount:Ke*2,poleCount:1,vertexCount:Ke},1:{indexCount:8,poleCount:4,vertexCount:8}},j=class{constructor(e){this.type=e,this.vertices=[],this.normals=[],this.indices=[],this.poles=[],this.poleIndices=[],this.joinTriangleBudgets={0:{0:0,1:0,2:0},1:{0:0,1:0,2:0}}}addVertex(e,t){return this.vertices.push(R(e)),this.normals.push(R(t)),this.vertices.length-1}addPole(e,t=null){return this.poles.push({position:R(e),normal:t?R(t):null}),this.poles.length-1}addSegment(e,t=null){this.indices.push(e.v0),this.indices.push(e.v1),t&&(this.poleIndices.push(t.v0),this.poleIndices.push(t.v1))}get numSegments(){return this.indices.length/2}translate(e,t){for(let o of this.vertices)o[0]+=e,o[1]+=t;for(let o of this.poles)o.position[0]+=e,o.position[1]+=t}get usedMemory(){return this.vertices.length*H(this.vertices[0])*2+H(this.indices)}},et={top:[0,-.5],bottom:[0,.5]};function te(r){let e=.5,t=10,o=new j(0),i={v0:0,v1:0};o.addPole(f(0,0));for(let s=0;s<t;++s){let l=s*2*Math.PI/t,p=Math.cos(l),d=Math.sin(l),m=f(p*e,d*e),c=f(p,d);o.addVertex(m,c)}for(let s=0;s<t-1;++s){let l={v0:s,v1:s+1};o.addSegment(l,i)}let n={v0:t-1,v1:0};if(o.addSegment(n,i),r!=="center"){let s=et[r];o.translate(s[0],s[1])}return rt(o,2)}var tt={center:te("center"),top:te("top"),bottom:te("bottom")},Jt={center:re("center"),top:re("top"),bottom:re("bottom")};function re(r){let e=new j(1),t=f(-.5,-.5),o=f(.5,-.5),i=f(.5,.5),n=f(-.5,.5),s=f(0,-1),l=f(1,0),p=f(0,1),d=f(-1,0);if(e.addPole(f(0,.5),p),e.addPole(f(0,.5)),e.addPole(f(0,-.5)),e.addPole(f(0,-.5),s),e.addVertex(t,s),e.addVertex(o,s),e.addSegment({v0:0,v1:1},{v0:3,v1:3}),e.addVertex(o,l),e.addVertex(i,l),e.addSegment({v0:2,v1:3},{v0:2,v1:1}),e.addVertex(i,p),e.addVertex(n,p),e.addSegment({v0:4,v1:5},{v0:0,v1:0}),e.addVertex(n,d),e.addVertex(t,d),e.addSegment({v0:6,v1:7},{v0:1,v1:2}),r!=="center"){let m=et[r];e.translate(m[0],m[1])}return rt(e,1)}function rt(r,e){let t=pt(r,e),o=ut(r,e);return r.joinTriangleBudgets={0:{0:t,1:t,2:3*t},1:{0:o,1:o,2:3*o}},r}function pt(r,e){let t=0,o=0;for(let i=0;i<r.vertices.length;++i){let n=r.vertices[i];t+=ee(n,X,1)?e:0,o+=ee(n,X,-1)?e:0}return Math.max(t,o)}function ut(r,e){let t=[],o=0;for(let n=0;n<r.vertices.length;++n){let s=r.vertices[n];if(E(s,T))continue;let l=Math.atan2(s[1],s[0]),p=Z.normalize(l-Xe,0,!0),d=Z.normalize(l+Xe,0,!0);t.push({angle:p,diff:e},{angle:d,diff:-e}),p>d&&(o+=e)}t.sort((n,s)=>n.angle-s.angle||s.diff-n.diff);let i=o;for(let n of t)o+=n.diff,i=Math.max(i,o);return i}function ot(r,e){let{vertex:t}=r;r.include(Ge,e);let o=e.upVectorAlignment===1;t.uniforms.add(new P("angleCutoff",l=>l.cutoffAngle)),t.code.add(a`float reciprocalClamped(float value) {
float signValue = value < 0.0 ? -1.0 : 1.0;
return signValue / max(abs(value), 1e-6);
}`),o?t.code.add(a`vec2 applyMiterStretch(vec2 vertex, float rotationAngle, vec2 rotationRight) {
if (rotationAngle == 0.0) {
return vertex;
}
float k = reciprocalClamped(cos(0.5 * rotationAngle));
mat2 miterStretch = mat2(
1. + (k - 1.) * rotationRight.x * rotationRight.x,
(k - 1.) * rotationRight.x * rotationRight.y,
(k - 1.) * rotationRight.x * rotationRight.y,
1. + (k - 1.) * rotationRight.y * rotationRight.y
);
return miterStretch * vertex;
}`):t.code.add(a`vec2 applyMiterStretch(vec2 vertex, float rotationAngle) {
if (rotationAngle == 0.0) {
return vertex;
}
float k = reciprocalClamped(cos(0.5 * rotationAngle));
return vec2(k, 1.) * vertex;
}`);let{vertexCount:i,indexCount:n,poleCount:s}=Ye[e.pathProfileType];switch(t.uniforms.add(new z("pathProfileVertices",i,l=>l.profile.vertices.flat()),new z("pathProfileNormals",i,l=>l.profile.normals.flat())),t.code.add(a`mat3 mat3FromRotation(float angle, vec3 axis) {
float x = axis.x;
float y = axis.y;
float z = axis.z;
float s = sin(angle);
float c = cos(angle);
float t = 1.0 - c;
return mat3(
x * x * t + c,      y * x * t + z * s,  z * x * t - y * s,
x * y * t - z * s,  y * y * t + c,      z * y * t + x * s,
x * z * t + y * s,  y * z * t - x * s,  z * z * t + c
);
}`),t.code.add(a`struct ExtrusionFrame {
vec3 up;
vec3 right;
};
struct ExtrudedVertex {
ExtrusionFrame positionFrame;
ExtrusionFrame normalFrame;
vec2 profileVertex;
vec2 profileNormal;
vec2 rotationRight;
float maxDistance;
float capPositionOffset;
float capNormalOffset;
bool isCap;
};`),o?t.code.add(a`vec2 getPathRotationRight(ExtrusionFrame frame) {
vec3 rotationUp = getFrameRotationUp();
float a = dot(rotationUp, frame.up);
float b = dot(rotationUp, frame.right);
vec3 vertex = normalize(frame.up * -b + frame.right * a);
return vec2(dot(vertex, frame.right), dot(vertex, frame.up));
}`):t.code.add(a`vec2 getPathRotationRight() {
return vec2(1., 0.);
}`),e.pathJoinType===2&&t.constants.add("numJoinSubdivisions","float",3),t.code.add(a`
      ExtrudedVertex evaluateJoinVertex(PathVertexDescriptor vertexDescriptor, ExtrusionFrame frame) {
        ExtrusionFrame positionFrame = frame;
        ExtrusionFrame subdivisionFrame = frame;
        vec2 profileVertex = pathProfileVertices[vertexDescriptor.sourceIndex];
        vec2 profileNormal = pathProfileNormals[vertexDescriptor.sourceIndex];
        float profileRotation = getProfileRotation();
        vec2 rotationRight = getPathRotationRight(${u(o,a`frame`)});
        bool isBevel = abs(profileRotation) >= angleCutoff;

        // determine if the current profile vertex is on the inside or outside of the rotationAxis
        // this determines if the geometry folds inwards or is bend outwards
        float b = dot(profileVertex, rotationRight);
        bool isBend = b * profileRotation >= 0.;

        bool isBevelBend = isBevel && isBend;

        float subdivisionRotation = ${u(e.pathJoinType===2,a`(-0.5 + float(vertexDescriptor.subdivision) / numJoinSubdivisions) * profileRotation`,a`(-0.5 + float(vertexDescriptor.subdivision / 2u)) * profileRotation`)};
        if (subdivisionRotation != 0.) {
          mat3 subdivisionTransform = mat3FromRotation(subdivisionRotation, getFrameRotationUp());
          ${u(o,a`subdivisionFrame.up = normalize(subdivisionTransform * subdivisionFrame.up);`)}
          subdivisionFrame.right = normalize(subdivisionTransform * subdivisionFrame.right);
        }

        if (isBevelBend) {
          positionFrame = subdivisionFrame;
        } else {
          profileVertex = applyMiterStretch(
            profileVertex,
            profileRotation${u(o,a`,
              rotationRight`)}
          );
        }

       ${u(e.pathJoinType===2,a`
          ExtrusionFrame normalFrame = subdivisionFrame;
          `,a`
           ExtrusionFrame normalFrame;
           if (isBevelBend && (vertexDescriptor.subdivision == 1u || vertexDescriptor.subdivision == 2u)) {
            normalFrame = frame;
           } else {
            normalFrame = subdivisionFrame;
           }`)};

        rotationRight = isBend ? vec2(0.) : rotationRight;
        float maxDistance = isBend
        ? 0.
        : getMaxStretchDistance();

        return ExtrudedVertex(
          positionFrame,
          normalFrame,
          profileVertex,
          profileNormal,
          rotationRight,
          maxDistance,
          0.,
          0.,
          false
        );
      }
    `),t.code.add(a`
        ExtrudedVertex evaluateConnectingVertex(PathVertexDescriptor vertexDescriptor, ExtrusionFrame frame) {
          vec2 profileVertex = pathProfileVertices[vertexDescriptor.sourceIndex];
          vec2 profileNormal = pathProfileNormals[vertexDescriptor.sourceIndex];

          float profilePlaneVertexOffset = ${u(e.pathCapType===2,a`vertexDescriptor.isEnd ? 0.5 : -0.5`,a`0.`)};

          return ExtrudedVertex(
            frame,
            frame,
            profileVertex,
            profileNormal,
            vec2(0.),
            0.,
            profilePlaneVertexOffset,
            0.,
            true
          );
        }
    `),e.pathCapType){case 1:case 2:t.code.add(a`
          ExtrudedVertex evaluateFlatCapVertex(PathVertexDescriptor vertexDescriptor, ExtrusionFrame frame) {
            vec2 profileVertex = pathProfileVertices[vertexDescriptor.sourceIndex];
            bool isEnd = vertexDescriptor.isEnd;
            float normalOffset = isEnd ? 1. : -1.;
            float profilePlaneOffset = ${u(e.pathCapType===2,a`isEnd ? 0.5 : -0.5`,a`0.0`)};
            vec2 normal = vec2(0.);

            return ExtrudedVertex(
              frame,
              frame,
              profileVertex,
              normal,
              vec2(0.),
              0.,
              profilePlaneOffset,
              normalOffset,
              true
            );
          }
        `);break;case 3:t.uniforms.add(new A("pathProfilePoles",s,l=>l.profile.poles.flatMap(({position:p,normal:d})=>[...p,...d??mt]),{supportsNaN:!0}),new L("pathProfilePoleIndices",n,l=>l.profile.poleIndices)),t.include(U),t.constants.add("pathNumRoundCapExtrusionSubdivisions","float",3),t.code.add(a`ExtrudedVertex evaluateRoundCapPoleVertex(PathVertexDescriptor vertexDescriptor, ExtrusionFrame frame) {
bool isEnd = vertexDescriptor.isEnd;
float capSign = isEnd ? 1. : -1.;
float offsetScale = capSign * 0.5;
vec4 pole = pathProfilePoles[vertexDescriptor.sourceIndex];
vec2 polePosition = pole.xy;
bool hasPoleNormal = !isnan(pole.z);
vec2 poleNormal = hasPoleNormal ? pole.zw : vec2(0.);
float normalOffset = hasPoleNormal ? 0. : capSign;
return ExtrudedVertex(
frame,
frame,
polePosition,
poleNormal,
vec2(0.),
0.,
offsetScale,
normalOffset,
true
);
}
ExtrudedVertex evaluateRoundCapInnerVertex(PathVertexDescriptor vertexDescriptor, ExtrusionFrame frame) {
bool isEnd = vertexDescriptor.isEnd;
float capSign = isEnd ? 1. : -1.;
float offsetScale = capSign * 0.5;
float subdivision = float(vertexDescriptor.subdivision);
float t = 1. - (subdivision + 1.) / pathNumRoundCapExtrusionSubdivisions;
float theta = t * HALF_PI;
float t1 = sin(theta);
float t2 = cos(theta);
int poleIndex = pathProfilePoleIndices[vertexDescriptor.sourceIndex];
vec4 pole = pathProfilePoles[poleIndex];
vec2 polePosition = pole.xy;
bool hasPoleNormal = !isnan(pole.z);
vec2 profileVertex = pathProfileVertices[vertexDescriptor.sourceIndex];
vec2 poleOffsetScaled = (profileVertex - polePosition) * t1;
vec2 poleVertex = poleOffsetScaled + polePosition;
vec2 profileNormal = hasPoleNormal
? pole.zw
: normalize(poleOffsetScaled) * t1;
float normalOffset = hasPoleNormal ? 0. : capSign * t2;
return ExtrudedVertex(
frame,
frame,
poleVertex,
profileNormal,
vec2(0.),
0.,
offsetScale * t2,
normalOffset,
true
);
}`)}t.code.add(a`
      ExtrudedVertex evaluateVertex() {
        PathVertexDescriptor vertexDescriptor = getDescriptor();
        ExtrusionFrame frame = ExtrusionFrame(
          getFrameUp(),
          getFrameRight()
        );

        switch (vertexDescriptor.type) {
          case pathVertexTypeJoin:
            return evaluateJoinVertex(vertexDescriptor, frame);

          case pathVertexTypeCapConnectingProfile:
            return evaluateConnectingVertex(vertexDescriptor, frame);

          ${u(e.pathCapType===1||e.pathCapType===2,a`
          case pathVertexTypeCapProfile:
            return evaluateFlatCapVertex(vertexDescriptor, frame);
          `)}

          ${u(e.pathCapType===3,a`
          case pathVertexTypeCapProfile:
            return evaluateRoundCapPoleVertex(vertexDescriptor, frame);
          case pathVertexTypeRoundCapInnerProfile:
            return evaluateRoundCapInnerVertex(vertexDescriptor, frame);
          `)}

          default:
            return ExtrudedVertex(
              frame,
              frame,
              vec2(0.),
              vec2(0.),
              vec2(0.),
              0.,
              0.,
              0.,
              false
            );
        }
      }
    `)}var mt=ne(NaN,NaN);function sr(){return fe().u32("pathVertexInfo",{integer:!0}).freeze()}function at(r){let e=[{type:"vec3f32",name:"position"},{type:"vec2snorm16",name:"profileRight"},{type:"vec2snorm16",name:"profileUp"}];return r.upVectorAlignment===1&&e.push({type:"vec2snorm16",name:"pathRotationUp"}),r.hasVVSize&&e.push({type:"f32",name:"sizeFeatureAttribute"}),r.hasPathSize&&e.push({type:"vec2f32",name:"size"}),r.hasVVColor&&e.push({type:"f32",name:"colorFeatureAttribute"}),r.hasPathColor&&e.push({type:"vec4unorm8",name:"color"}),r.hasVVOpacity&&e.push({type:"f32",name:"opacityFeatureAttribute"}),me()&&e.push({type:"vec4unorm8",name:"olidColor"}),e.push({type:"f16",name:"pathMaxStretchDistance"},{type:"snorm16",name:"profileRotation"}),r.hasPathOpacity&&e.push({type:"unorm8",name:"opacity"}),new Ae(e)}function st(r,e){let{vertex:t}=r,o=new Ue("componentTextureBuffer",c=>c.textureBuffer),i=new Me({layout:at(e),itemIndexExpression:"getFrameIndex()",bufferUniform:o}).createBuilder(r,e);t.uniforms.add(new Se("size",c=>c.size));let{hasVVSize:n,hasVVColor:s,hasVVOpacity:l,hasPathSize:p,hasPathColor:d,hasPathOpacity:m}=e;n?(t.uniforms.add(new V("vvSizeMinSize",c=>c.vvSize.minSize),new V("vvSizeMaxSize",c=>c.vvSize.maxSize),new V("vvSizeOffset",c=>c.vvSize.offset),new V("vvSizeFactor",c=>c.vvSize.factor),new V("vvSizeFallback",c=>c.vvSize.fallback)),t.code.add(a`
    vec2 getSize() {
      float value = ${i.getTextureAttribute("sizeFeatureAttribute")};
      if (isnan(value)) {
        return vvSizeFallback.xz;
      }
      return size * clamp(vvSizeOffset + value * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize).xz;
    }
    `)):p?t.code.add(a`
    vec2 getSize(){
      return ${i.getTextureAttribute("size")};
    }
    `):t.code.add(a`vec2 getSize(){
return size;
}`),l?(t.constants.add("vvOpacityNumber","int",8),t.uniforms.add(new M("vvOpacityValues",8,c=>c.vvOpacity.values),new M("vvOpacityOpacities",8,c=>c.vvOpacity.opacityValues),new P("vvOpacityFallback",c=>c.vvOpacity.fallback,{supportsNaN:!0})),t.code.add(a`
    vec4 applyOpacity(vec4 color) {
      // if we encounter NaN in the color it means the color is in the fallback case where the symbol color
      // is not defined and there is no valid color visual variable override. In this case just return a fully
      // transparent color
      if (isnan(color.r)) {
        return vec4(0);
      }

      float value = ${i.getTextureAttribute("opacityFeatureAttribute")};

      if (isnan(value)) {
        // If there is a color vv then it will already have taken care of applying the fallback
        return ${u(s,"color","vec4(color.rgb, vvOpacityFallback)")};
      }

      if (value <= vvOpacityValues[0]) {
        return vec4(color.rgb, vvOpacityOpacities[0]);
      }

      for (int i = 1; i < vvOpacityNumber; ++i) {
        if (vvOpacityValues[i] >= value) {
          float f = (value - vvOpacityValues[i-1]) / (vvOpacityValues[i] - vvOpacityValues[i-1]);
          return vec4(color.rgb, mix(vvOpacityOpacities[i-1], vvOpacityOpacities[i], f));
        }
      }

      return vec4(color.rgb, vvOpacityOpacities[vvOpacityNumber - 1]);
    }
    `)):m?t.code.add(a`
    vec4 applyOpacity(vec4 color){
      return vec4(color.rgb, ${i.getTextureAttribute("opacity")});
    }
    `):t.code.add(a`vec4 applyOpacity(vec4 color){
return color;
}`),s?(t.constants.add("vvColorNumber","int",k),t.uniforms.add(new M("vvColorValues",k,c=>c.vvColor.values),new A("vvColorColors",k,c=>c.vvColor.colors),new ye("vvColorFallback",c=>c.vvColor.fallback)),t.code.add(a`
    vec4 getColor() {
      float value = ${i.getTextureAttribute("colorFeatureAttribute")};
      if (isnan(value)) {
        return applyOpacity(vvColorFallback);
      }

      if (value <= vvColorValues[0]) {
        return applyOpacity(vvColorColors[0]);
      }

      for (int i = 1; i < vvColorNumber; ++i) {
        if (vvColorValues[i] >= value) {
          float f = (value - vvColorValues[i-1]) / (vvColorValues[i] - vvColorValues[i-1]);
          return applyOpacity(mix(vvColorColors[i-1], vvColorColors[i], f));
        }
      }

      return applyOpacity(vvColorColors[vvColorNumber - 1]);
    }
    `)):d?t.code.add(a`
    vec4 getColor(){
      return applyOpacity(${i.getTextureAttribute("color")});
    }
    `):t.code.add(a`vec4 getColor(){
return applyOpacity(vec4(1, 1, 1, 1));
}`),t.include(U),t.code.add(a`
    vec3 decompressAxis(vec2 axis) {
      float z = 1.0 - abs(axis.x) - abs(axis.y);
      return normalize(vec3(axis + sign(axis) * min(z, 0.0), z));
    }

    float getProfileRotation() {
      return PI * ${i.getTextureAttribute("profileRotation")};
    }

    float getMaxStretchDistance() {
      return ${i.getTextureAttribute("pathMaxStretchDistance")};
    }

    vec3 getFrameUp() {
      return decompressAxis(${i.getTextureAttribute("profileUp")});
    }

    vec3 getFrameRight() {
      return decompressAxis(${i.getTextureAttribute("profileRight")});
    }
  `),e.output===11&&t.code.add(a`
    vec4 getOlidColor() {
      return ${i.getTextureAttribute("olidColor")};
    }
  `),t.code.add(a`
    vec3 getFrameRotationUp() {
      return ${e.upVectorAlignment===1?a`decompressAxis(${i.getTextureAttribute("pathRotationUp")})`:a`getFrameUp()`};
    }
  `),r.include(ot,e),t.code.add(a`
    vec3 calculateVPos(ExtrudedVertex extrudedVertex) {
      vec2 size = getSize();
      vec3 origin = ${i.getTextureAttribute("position")};
      vec3 right = extrudedVertex.positionFrame.right;
      vec3 up = extrudedVertex.positionFrame.up;
      vec2 profileVertex = extrudedVertex.profileVertex * size;
    `),t.code.add(a`if(extrudedVertex.isCap) {
float positionOffsetAlongProfilePlaneNormal = extrudedVertex.capPositionOffset * size[0];
vec3 forward = cross(up, right);
vec3 offset = right * profileVertex.x + up * profileVertex.y + forward * positionOffsetAlongProfilePlaneNormal;
return origin + offset;
}
vec2 rotationRight = extrudedVertex.rotationRight;
float maxDistance = extrudedVertex.maxDistance;`),t.code.add(a`rotationRight *= size;
rotationRight = length(rotationRight) > 0.0 ? normalize(rotationRight) : vec2(0, 0);
float rx = dot(profileVertex, rotationRight);
if (abs(rx) > maxDistance) {
vec2 rotationUp = vec2(-rotationRight.y, rotationRight.x);
float ry = dot(profileVertex, rotationUp);
profileVertex = rotationRight * maxDistance * sign(rx) + rotationUp * ry;
}
vec3 offset = right * profileVertex.x + up * profileVertex.y;
return origin + offset;
}`),t.code.add(a`vec3 localNormal(ExtrudedVertex extrudedVertex) {
vec3 right = extrudedVertex.normalFrame.right;
vec3 up = extrudedVertex.normalFrame.up;
vec2 profileNormal = extrudedVertex.profileNormal;
vec3 normal = right * profileNormal.x + up * profileNormal.y;
if(extrudedVertex.isCap) {
vec3 forward = cross(up, right);
normal += forward * extrudedVertex.capNormalOffset;
}
return normal;
}`)}var it=class extends ge{constructor(){super(...arguments),this.size=f(1,1),this.cutoffAngle=0,this.profile=tt.center,this.hasPathSize=!1,this.hasPathColor=!1,this.hasPathOpacity=!1}};function vt(r){let e=new De,{vertex:t,fragment:o,varyings:i}=e;Ve(t,r),i.add("vpos","vec3",{invariant:!0}),e.include(st,r);let{output:n,pbrMode:s,snowCover:l,offsetBackfaces:p}=r,d=ue(n),m=n===11;switch((d||m)&&(m?(e.varyings.add("objectAndLayerIdColorVarying","vec4"),e.vertex.code.add(a`void forwardObjectAndLayerIdColor() {
objectAndLayerIdColorVarying = getOlidColor();
}`),e.fragment.code.add(a`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)):(e.vertex.code.add(a`void forwardObjectAndLayerIdColor() {}`),e.fragment.code.add(a`void outputObjectAndLayerIdColor() {}`)),e.include(F),e.include(Te,r),p&&(K(t,r),e.include(ve)),i.add("vnormal","vec3"),i.add("vcolor","vec4"),t.main.add(a`
      ExtrudedVertex extrudedVertex = evaluateVertex();
      vpos = calculateVPos(extrudedVertex);
      vnormal = normalize(localNormal(extrudedVertex));
      gl_Position = transformPosition(proj, view, vpos);
      ${u(p,"gl_Position = offsetBackfacingClipPosition(gl_Position, vpos, vnormal, cameraPosition);")}

      forwardObjectAndLayerIdColor();
      vcolor = getColor();
      forwardLinearDepthToReadShadow();
    `)),n){case 0:case 1:case 2:e.include(Oe,r),o.include(ze,r),o.include(Fe,r),e.include(Ee,r),o.include(B,r),o.include(C,r),e.include(ke,r),K(o,r),Re(o),o.uniforms.add(we),o.uniforms.add(t.uniforms.get("localOrigin"),new V("ambient",c=>c.ambient),new V("diffuse",c=>c.diffuse),new P("opacity",c=>c.opacity)),o.include(be),o.include(Ne,r),o.uniforms.add(Ie).main.add(a`
        discardBySlice(vpos);

        vec3 viewDirection = normalize(vpos - cameraPosition);
        vec3 normal = shadingNormal(vnormal, viewDirection);
        float ssao = evaluateAmbientOcclusionInverse();
        vec3 upNormal = getLocalUp(vpos, localOrigin);

        vec3 albedo = vcolor.rgb * max(ambient, diffuse); // combine the old material parameters into a single one
        float combinedOpacity = vcolor.a * opacity;

        ${u(l,a`float snow = getSnow(normal, upNormal);
                 albedo = mix(albedo, vec3(1), snow);
                 ssao = mix(ssao, 1.0, snow);`)}

        vec3 posWorld = vpos + localOrigin;
        float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
        vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
        float shadow = readShadow(additionalAmbientScale, vpos);

        ${u(s===2&&l,"applySnowToMRR(snow);")}
        vec3 shadedColor = evaluateSceneLighting(normal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
        vec4 finalColor = vec4(shadedColor, combinedOpacity);
        outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${u(l,", snow")});`);break;case 3:e.include(F),t.main.add(a`ExtrudedVertex extrudedVertex = evaluateVertex();
vpos = calculateVPos(extrudedVertex);
gl_Position = transformPosition(proj, view, vpos);`),e.fragment.include(C,r),o.main.add(a`discardBySlice(vpos);`);break;case 5:case 6:case 7:case 8:e.include(F),i.add("depth","float"),t.uniforms.add(he).main.add(a`ExtrudedVertex extrudedVertex = evaluateVertex();
vpos = calculateVPos(extrudedVertex);
gl_Position = transformPositionWithDepth(proj, view, vpos, nearFar, depth);`),o.include(C,r),e.include(Pe,r),o.main.add(a`discardBySlice(vpos);
outputDepth(depth);`);break;case 11:e.fragment.include(C,r),o.main.add(a`discardBySlice(vpos);
outputObjectAndLayerIdColor();`);break;case 4:e.include(F),t.include(B,r),i.add("vnormal","vec3"),i.add("vcolor","vec4"),t.uniforms.add(xe).main.add(a`ExtrudedVertex extrudedVertex = evaluateVertex();
vpos = calculateVPos(extrudedVertex);
vnormal = normalize((viewNormal * vec4(localNormal(extrudedVertex), 1.0)).xyz);
vcolor = getColor();
gl_Position = transformPosition(proj, view, vpos);`),e.fragment.include(C,r),o.uniforms.add(new P("opacity",c=>c.opacity)),o.main.add(a`discardBySlice(vpos);
vec3 normal = normalize(vnormal);
if (gl_FrontFacing == false) normal = -normal;
fragColor = vec4(vec3(0.5) + 0.5 * normal, vcolor.a * opacity);`);break;case 10:e.include(F),t.include(B,r),i.add("vnormal","vec3"),t.main.add(a`ExtrudedVertex extrudedVertex = evaluateVertex();
vpos = calculateVPos(extrudedVertex);
gl_Position = transformPosition(proj, view, vpos);`),e.fragment.include(C,r),e.include(Ce,r),o.main.add(a`discardBySlice(vpos);
calculateOcclusionAndOutputHighlight();`)}return e}var Wr=Object.freeze(Object.defineProperty({__proto__:null,build:vt},Symbol.toStringTag,{value:"Module"}));export{kt as a,At as b,dt as c,ee as d,ht as e,qe as f,gt as g,Vt as h,tt as i,Jt as j,sr as k,at as l,it as m,vt as n,Wr as o};
