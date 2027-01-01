import{b as u,c as S}from"./chunk-WYLCE4ZT.js";import{a as x}from"./chunk-W2CVTFCY.js";import{a as s}from"./chunk-6PQHEI6W.js";import{a as h}from"./chunk-KNO6R4L3.js";import{a as d}from"./chunk-CMBQMVMN.js";import{a as f}from"./chunk-BACOSTZU.js";import{a as n}from"./chunk-CZ7BFL73.js";import{a as l}from"./chunk-2MMGECSC.js";import{a as c}from"./chunk-S7RLYPRD.js";import{a as m}from"./chunk-ARWYQ3SF.js";import{a as p}from"./chunk-AWPBUZDX.js";import{a,b as o}from"./chunk-3TB76LGV.js";function z(g){let r=new c,{fragment:e}=r;r.include(x),e.include(m),e.include(l),e.include(s),e.include(f),e.include(S,!0),e.uniforms.add(h,new n("depthTexture",t=>t.mainDepth));let{reduced:i}=g;return i&&e.code.add(a`float getDepth(vec2 uv){
return linearDepthFromTexture(depthTexture, uv);
}
float textureBilinear(vec2 uv) {
vec2 depthTextureSize = vec2(textureSize(depthTexture, 0));
vec2 texelSize = 1.0 / depthTextureSize;
vec2 depthUV = (uv * depthTextureSize) - vec2(0.5);
vec2 f = fract(depthUV);
vec2 snapUV = (floor(depthUV) + vec2(0.5)) / depthTextureSize;
float d0 = getDepth(snapUV);
float d1 = getDepth(snapUV + vec2(texelSize.x, 0.0));
float d2 = getDepth(snapUV + vec2(0.0, texelSize.y));
float d3 = getDepth(snapUV + texelSize);
return mix(mix(d0, d1, f.x), mix(d2, d3, f.x), f.y);
}`),e.uniforms.add(new p("hazeStrength",t=>t.hazeStrength),new d("heightParameters",5,(t,v)=>u(v,t))).main.add(a`
    float depthSample = depthFromTexture(depthTexture, uv);
    if (depthSample == 1.0) {
      discard;
    }

    vec3 rayDir = normalize(worldRay);
    vec3 cameraSpaceRay = normalize(eyeDir);
    cameraSpaceRay /= cameraSpaceRay.z;

    cameraSpaceRay *= ${o(i,"-textureBilinear(uv)","-linearizeDepth(depthSample)")};
    float terrainDepth = max(0.0, length(cameraSpaceRay));

    // Alpha is ignored for haze blending
    float fadeOut = smoothstep(-10000.0, -15000.0, heightParameters[0] - radii[0]);
    vec3 color = (1.0 - fadeOut) * hazeStrength * raymarchAtmosphere(rayDir, mainLightDirection, terrainDepth);

    color = tonemapACES(color);
    fragColor = delinearizeGamma(vec4(color, 1.0));
  `),r}var O=Object.freeze(Object.defineProperty({__proto__:null,build:z},Symbol.toStringTag,{value:"Module"}));export{z as a,O as b};
