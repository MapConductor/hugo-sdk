import{a as S}from"./chunk-6PQHEI6W.js";import{a as v}from"./chunk-XQ4I5IUD.js";import{a as x}from"./chunk-BACOSTZU.js";import{a as g}from"./chunk-CZ7BFL73.js";import{a as u}from"./chunk-CSHXCJ3L.js";import{a as d}from"./chunk-XW2TUNVX.js";import{a as h}from"./chunk-2MMGECSC.js";import{a as f,c}from"./chunk-MI6VGRBC.js";import{b as p}from"./chunk-DPDITQ2U.js";import{a as m}from"./chunk-V2KMZWAI.js";import{a as r}from"./chunk-UFVR4UFU.js";import{a as o}from"./chunk-AWPBUZDX.js";import{a as i}from"./chunk-3TB76LGV.js";import{a as n}from"./chunk-BJBJFRYX.js";var s=class extends m{constructor(){super(...arguments),this.atmosphereC=1}};function w(a){a.include(S),a.uniforms.add(new o("atmosphereC",t=>t.atmosphereC),new u("cameraPosition",t=>t.camera.eye)).constants.add("skyFalloffHeuristic","float",.11).code.add(i`float getDistanceFalloff(float dist, vec3 rayDir, float weight) {
if(dist == -1.0){
dist = skyFalloffHeuristic * sphereIntersect(cameraPosition, rayDir, atmosphereC).y;
}
return (1.0 - exp(-dist * weight));
}`)}var P=class extends s{constructor(){super(...arguments),this.mipmapLevels=1,this.boost=1,this.scattering=1e-4}},l=class extends f{constructor(){super(...arguments),this.hasFog=!1}};n([p()],l.prototype,"hasFog",void 0);function N(a,t){a.include(c,t),a.include(w),a.include(h),a.include(x),a.uniforms.add(new r("emissionTexture",({emission:e})=>e?.attachment),new g("depthTexture",({mainDepth:e})=>e),new o("scattering",({scattering:e})=>e),new o("boost",({boost:e})=>1+e*.5),new o("levels",({mipmapLevels:e},{camera:D})=>e+1+Math.log2(D.pixelScale)),new d("pixelRatioCorrection",({camera:e})=>Math.log2(e.pixelScale)),new r("mipmapTexture",({mipmapTexture:e})=>e?.getTexture())).constants.add("maxScattering","float",v.maxScattering).constants.add("maxDispersion","float",t.hasFog?1:.1).code.add(i`vec3 readEmission(float level) {
level *= levels;
level = max(0.0, level - pixelRatioCorrection);
return level < 1.0 ?
texture(emissionTexture, uv).rgb * floatBlendInputScale * (1.0 - level) +
textureLod(mipmapTexture, uv, 0.0).rgb * level * 0.5 :
textureLod(mipmapTexture, uv, level - 1.0).rgb / pow(2.0, level);
}
float gauss(float x, float sigmaSq) {
float expon = -(pow(x, 2.0) / (2.0 * sigmaSq));
return exp(expon) / sqrt(6.283185307179586 * sigmaSq);
}
vec3 applyEmissiveGlow() {
float mainDepth = -1.0;
float depthSample = depthFromTexture(depthTexture, uv);
if(depthSample < 1.0 && depthSample > 0.0){
vec3 cameraSpaceRay = normalize(eyeDir);
cameraSpaceRay /= cameraSpaceRay.z;
cameraSpaceRay *= linearizeDepth(depthSample);
mainDepth = max(0.0, length(cameraSpaceRay));
}
vec3 rayDir = normalize(worldRay);
float dispersionPerPixel = getDistanceFalloff(mainDepth, rayDir, scattering * 0.5);
float mainPoint = pow(dispersionPerPixel, 4.0) * maxDispersion;
vec3 emission = vec3(0.0);
float weights = 0.0;
float baseSigmaSq = 0.003 + 0.03 * (boost - 1.0);
float sigmaSq = baseSigmaSq + 0.1 * scattering / maxScattering;
float minPoint = mainPoint - 0.5;
float fullPoint = (minPoint + mainPoint) * 0.5;
for(float level = 0.0; level < levels; ++level) {
float point = level / levels;
float dist = point - mainPoint;
float weight = gauss(dist, sigmaSq) * smoothstep(minPoint, fullPoint, point);
if(weight > 0.0) {
emission += readEmission(point) * weight;
weights += weight;
}
}
return emission * boost / weights;
}`)}export{w as a,P as b,l as c,N as d};
