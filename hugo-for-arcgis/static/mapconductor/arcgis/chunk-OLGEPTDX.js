import{a as y}from"./chunk-W2CVTFCY.js";import{a as S,b as C,d as D}from"./chunk-QJEUT3HS.js";import{a as v}from"./chunk-BACOSTZU.js";import{a as d}from"./chunk-DAP3ZPG4.js";import{a as g}from"./chunk-CZ7BFL73.js";import{a as u}from"./chunk-2MMGECSC.js";import{a as h}from"./chunk-S7RLYPRD.js";import{a as f}from"./chunk-VAX6CDPD.js";import{a as c}from"./chunk-ARWYQ3SF.js";import{a as p}from"./chunk-UFVR4UFU.js";import{a}from"./chunk-AWPBUZDX.js";import{a as r}from"./chunk-3TB76LGV.js";import{a as l}from"./chunk-XIP5CAEV.js";var s=class extends C{constructor(){super(...arguments),this.fogColor=l(),this.strength=0,this.amount=0,this.fogColorDistanceWeight=.85,this.inputScale=1}};function b(t){let i=new h,{outputs:n,fragment:o}=i;n.add("fragColor","vec4",0),i.include(y,{needUVs:!0,needEyeDirection:!0}),o.uniforms.add(new g("depthTexture",e=>e.mainDepth),new a("fogStrength",e=>e.strength),new a("fogAmount",e=>e.amount),new f("fogColor",e=>e.fogColor),new a("fogColorDistanceWeight",e=>e.fogColorDistanceWeight)).constants.add("f16Epsilon","float",6103515625e-14),o.include(S),o.include(c),o.include(v),o.include(u),o.include(d),o.main.add(r`float mainDepth = -1.0;
float depthSample = depthFromTexture(depthTexture, uv);
if(depthSample < 1.0 && depthSample > 0.0){
vec3 cameraSpaceRay = normalize(eyeDir);
cameraSpaceRay /= cameraSpaceRay.z;
cameraSpaceRay *= linearizeDepth(depthSample);
mainDepth = max(0.0, length(cameraSpaceRay));
}
vec3 rayDir = normalize(worldRay);
float amount = fogAmount * getDistanceFalloff(mainDepth, rayDir, fogStrength);`);let{hasEmissive:m,useFloatBlend:w}=t;return m&&(n.add("fragEmission","vec4",1),o.include(D,t),o.uniforms.add(new a("inputScale",({inputScale:e})=>e)).main.add(r`vec3 emission = applyEmissiveGlow();
vec3 emissionHSV = rgb2hsv((emission));
vec3 fogHSV = rgb2hsv(fogColor);
float light = emissionHSV.b;
float saturation = pow(light, 0.333);
vec3 fogColor = vec3(emissionHSV.r,
emissionHSV.g * saturation,
fogHSV.b + light);
fogColor = hsv2rgb(fogColor);
float damping = amount < 1.0 ? min(-log(1.0 - amount) * 0.1, 16.0) : 16.0;
fragEmission = vec4(max(emission - damping, 0.0) / inputScale, 1.0);`)),w||!m?o.main.add("fragColor = delinearizeGamma(vec4(tonemapKhronosNeutral(fogColor * amount), amount));"):(o.uniforms.add(new p("colorTexture",({color:e})=>e?.attachment)),o.main.add(r`vec4 src = delinearizeGamma(vec4(tonemapKhronosNeutral(fogColor * amount), amount));
vec4 dst = texture(colorTexture, uv);
fragColor = vec4(vec3(src.rgb * src.a + dst.rgb * (1.0 - src.a)), dst.a);`)),i}var W=Object.freeze(Object.defineProperty({__proto__:null,FogPassParameters:s,build:b},Symbol.toStringTag,{value:"Module"}));export{s as a,b,W as c};
