import{a as n}from"./chunk-I6S5AKCE.js";import{d as l}from"./chunk-77WEO2JA.js";import{a as s}from"./chunk-CZ7BFL73.js";import{a as d}from"./chunk-CDSVA4D7.js";import{a as r}from"./chunk-S7RLYPRD.js";import{a as o}from"./chunk-3TB76LGV.js";var b=255;function u(p){let a=new r,{fragment:e}=a;a.include(d),a.include(n),e.include(l,!1),e.constants.add("sampleValue","float",.00392156862745098);let t=p.index===1?"vec2":"float";return a.outputs.add("sampleCount",t),e.uniforms.add(new s("depthMap",m=>m.depth?.attachment)).main.add(o`
    sampleCount = ${t}(0.0);

    vec3 uvzShadow = calculateUVZShadowFromDepth(uv, textureSize(shadowMap,0), depthMap);
    // The shadow map sampler returns a value between 0 and 1, we take the midpoint as we count discrete samples
    bool shadow = readShadowMaps(uvzShadow) > 0.5;
    if (shadow) {
      sampleCount = ${t}(sampleValue); // Add 1 to the sample count
    }
  `),a}var v=Object.freeze(Object.defineProperty({__proto__:null,ShadowCastMaxSamples:255,build:u},Symbol.toStringTag,{value:"Module"}));export{b as a,u as b,v as c};
