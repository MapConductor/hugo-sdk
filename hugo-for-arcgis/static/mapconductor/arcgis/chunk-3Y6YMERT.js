import{a as I,b as L}from"./chunk-SRON2AVE.js";import{d as u}from"./chunk-F6JOFC46.js";import{c as W}from"./chunk-77WEO2JA.js";import{a as E,b as F}from"./chunk-KNO6R4L3.js";import{a as D}from"./chunk-TMICADDS.js";import{a as y}from"./chunk-2DQX5VJZ.js";import{a as l}from"./chunk-SNTEJV2X.js";import{a as z}from"./chunk-FQJLPIM7.js";import{a as S}from"./chunk-DAP3ZPG4.js";import{a as O}from"./chunk-JYHTZEV4.js";import{d as s}from"./chunk-AJZYXEDO.js";import{a as N,b}from"./chunk-ELTNJPSM.js";import{e as x}from"./chunk-Q5FTDFC6.js";import{a as i}from"./chunk-6JSO7UOM.js";import{a as C}from"./chunk-RGKZSY4H.js";import{a as T}from"./chunk-S7RLYPRD.js";import{a as c}from"./chunk-UFVR4UFU.js";import{a as d}from"./chunk-AWPBUZDX.js";import{a as o}from"./chunk-3TB76LGV.js";import{a as P}from"./chunk-VLHUYQSL.js";import{a as _}from"./chunk-LNAMPR4P.js";import{b as w}from"./chunk-DG6JIRNX.js";import{b as h}from"./chunk-53K7ED6P.js";import{k as g}from"./chunk-AOSMSGXJ.js";function f(a){a.fragment.uniforms.add(new c("texWaveNormal",e=>e.waveNormal),new c("texWavePerturbation",e=>e.wavePerturbation),new l("waveParams",e=>w(A,e.waveStrength,e.waveTextureRepeat,e.flowStrength,e.flowOffset)),new C("waveDirection",e=>h(j,e.waveDirection[0]*e.waveVelocity,e.waveDirection[1]*e.waveVelocity))),a.fragment.include(I),a.fragment.code.add(o`const vec2  FLOW_JUMP = vec2(6.0/25.0, 5.0/24.0);
vec2 textureDenormalized2D(sampler2D _tex, vec2 _uv) {
return 2.0 * texture(_tex, _uv).rg - 1.0;
}
float sampleNoiseTexture(vec2 _uv) {
return texture(texWavePerturbation, _uv).b;
}
vec3 textureDenormalized3D(sampler2D _tex, vec2 _uv) {
return 2.0 * texture(_tex, _uv).rgb - 1.0;
}
float computeProgress(vec2 uv, float time) {
return fract(time);
}
float computeWeight(vec2 uv, float time) {
float progress = computeProgress(uv, time);
return 1.0 - abs(1.0 - 2.0 * progress);
}
vec3 computeUVPerturbedWeigth(sampler2D texFlow, vec2 uv, float time, float phaseOffset) {
float flowStrength = waveParams[2];
float flowOffset = waveParams[3];
vec2 flowVector = textureDenormalized2D(texFlow, uv) * flowStrength;
float progress = computeProgress(uv, time + phaseOffset);
float weight = computeWeight(uv, time + phaseOffset);
vec2 result = uv;
result -= flowVector * (progress + flowOffset);
result += phaseOffset;
result += (time - progress) * FLOW_JUMP;
return vec3(result, weight);
}
const float TIME_NOISE_TEXTURE_REPEAT = 0.3737;
const float TIME_NOISE_STRENGTH = 7.77;
vec3 getWaveLayer(sampler2D _texNormal, sampler2D _dudv, vec2 _uv, vec2 _waveDir, float time) {
float waveStrength = waveParams[0];
vec2 waveMovement = time * -_waveDir;
float timeNoise = sampleNoiseTexture(_uv * TIME_NOISE_TEXTURE_REPEAT) * TIME_NOISE_STRENGTH;
vec3 uv_A = computeUVPerturbedWeigth(_dudv, _uv + waveMovement, time + timeNoise, 0.0);
vec3 uv_B = computeUVPerturbedWeigth(_dudv, _uv + waveMovement, time + timeNoise, 0.5);
vec3 normal_A = textureDenormalized3D(_texNormal, uv_A.xy) * uv_A.z;
vec3 normal_B = textureDenormalized3D(_texNormal, uv_B.xy) * uv_B.z;
vec3 mixNormal = normalize(normal_A + normal_B);
mixNormal.xy *= waveStrength;
mixNormal.z = sqrt(1.0 - dot(mixNormal.xy, mixNormal.xy));
return mixNormal;
}
vec4 getSurfaceNormalAndFoam(vec2 _uv, float _time) {
float waveTextureRepeat = waveParams[1];
vec3 normal = getWaveLayer(texWaveNormal, texWavePerturbation, _uv * waveTextureRepeat, waveDirection, _time);
float foam  = normals2FoamIntensity(normal, waveParams[0]);
return vec4(normal, foam);
}`)}var A=_(),j=P();function B(a){let e=new T,{vertex:t,fragment:r,varyings:n}=e,{output:p,draped:M,receiveShadows:U}=a;b(t,a),e.include(D),e.attributes.add("position","vec3"),e.attributes.add("uv0","vec2");let v=new l("waterColor",m=>m.color);switch(n.add("vpos","vec3",{invariant:!0}),t.uniforms.add(v),e.include(W,a),p){case 0:case 1:case 2:if(e.include(f),e.include(L,a),e.include(z,a),M)return t.main.add(o`
          if (waterColor.a < ${o.float(i)}) {
            // Discard this vertex
            gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
            return;
          }

          vpos = position;
          gl_Position = transformPosition(proj, view, vpos);
        `),r.uniforms.add(v),r.main.add(o`fragColor = waterColor;`),e;t.include(u,a),n.add("vuv","vec2"),n.add("vnormal","vec3"),n.add("vtbnMatrix","mat3"),t.main.add(o`
        if (waterColor.a < ${o.float(i)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vuv = uv0;
        vpos = position;
        vnormal = getLocalUp(vpos, localOrigin);
        vtbnMatrix = getTBNMatrix(vnormal);

        gl_Position = transformPosition(proj, view, vpos);
        forwardLinearDepthToReadShadow();
      `),r.include(s,a),r.include(S),N(r,a),r.uniforms.add(E,F,v,new d("timeElapsed",({timeElapsed:m})=>m),t.uniforms.get("view"),t.uniforms.get("localOrigin")).main.add(o`
        discardBySlice(vpos);
        // the created normal is in tangent space
        vec4 tangentNormalFoam = getSurfaceNormalAndFoam(vuv, timeElapsed);

        // we rotate the normal according to the tangent-bitangent-normal-Matrix
        vec3 n = normalize(vtbnMatrix * tangentNormalFoam.xyz);
        vec3 v = -normalize(vpos - cameraPosition);
        float shadow = ${U?o`1.0 - readShadowMap(vpos)`:"1.0"};
        vec4 vPosView = view * vec4(vpos, 1.0);
        vec4 final = vec4(getWaterColor(n, v, mainLightDirection, waterColor.rgb, mainLightIntensity, vnormal, shadow, tangentNormalFoam.w, vPosView.xyz, vpos + localOrigin), waterColor.w);

        fragColor = delinearizeGamma(final);
        outputColorHighlightOLID(applySlice(fragColor, vpos), final.rgb);`);break;case 4:e.include(f,a),t.include(u,a),t.main.add(o`
        if (waterColor.a < ${o.float(i)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = position;
        gl_Position = transformPosition(proj, view, vpos);
      `),r.include(s,a),r.main.add(o`discardBySlice(vpos);`),a.drapedNormals?(n.add("vuv","vec2"),t.main.add("vuv = uv0;"),r.uniforms.add(new d("timeElapsed",({timeElapsed:m})=>m)).main.add(o`vec4 tangentNormalFoam = getSurfaceNormalAndFoam(vuv, timeElapsed);
tangentNormalFoam.xyz = normalize(tangentNormalFoam.xyz);
fragColor = vec4((tangentNormalFoam.xyz + vec3(1.0)) * 0.5, tangentNormalFoam.a);`)):(n.add("vnormal","vec3"),t.uniforms.add(x).main.add("vnormal = normalize4(viewNormal * vec4(getLocalUp(vpos, localOrigin), 1.0));"),r.main.add("fragColor = vec4(vec3(0.5) + 0.5 * vnormal, 1.0);"));break;case 3:t.main.add(o`
        if (waterColor.a < ${o.float(i)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = position;
        gl_Position = transformPosition(proj, view, vpos);
      `),r.include(s,a),r.main.add("discardBySlice(vpos);");break;case 10:e.include(O,a),t.main.add(o`
        if (waterColor.a < ${o.float(i)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = position;
        gl_Position = transformPosition(proj, view, vpos);`),r.include(s,a),r.main.add(o`discardBySlice(vpos);
calculateOcclusionAndOutputHighlight();`);break;case 11:e.include(y,a),t.main.add(o`
        if (waterColor.a < ${o.float(i)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = position;
        gl_Position = transformPosition(proj, view, vpos);
        forwardObjectAndLayerIdColor();`),r.include(s,a),r.main.add(o`discardBySlice(vpos);
outputObjectAndLayerIdColor();`);break;default:throw new g("shaderbuilder:missing-output",`Unimplemented shader output ${p} for WaterTechnique`)}return e}var _e=Object.freeze(Object.defineProperty({__proto__:null,build:B},Symbol.toStringTag,{value:"Module"}));export{B as a,_e as b};
