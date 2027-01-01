import{a as i}from"./chunk-CDSVA4D7.js";import{a as l}from"./chunk-S7RLYPRD.js";import{a as o}from"./chunk-V2KMZWAI.js";import{a as m}from"./chunk-UFVR4UFU.js";import{a as r}from"./chunk-3TB76LGV.js";var e=class extends o{};function n(a){let{pass:c}=a,t=new l;switch(t.include(i),t.fragment.uniforms.add(new m("cutFillDepthTexture",d=>d.depthTexture)),t.fragment.main.add(r`ivec2 iuv = ivec2(gl_FragCoord.xy) * 2;
vec4 t0 = texelFetch(cutFillDepthTexture, iuv + ivec2(0, 0), 0);
vec4 t1 = texelFetch(cutFillDepthTexture, iuv + ivec2(1, 0), 0);
vec4 t2 = texelFetch(cutFillDepthTexture, iuv + ivec2(0, 1), 0);
vec4 t3 = texelFetch(cutFillDepthTexture, iuv + ivec2(1, 1), 0);`),c){case 0:t.fragment.main.add("fragColor = t0 + t1 + t2 + t3;");break;case 1:t.fragment.main.add(`
        float min01 = min(t0.r, t1.r);
        float minCoordsPacked01 = mix(t0.g, t1.g, float(t1.r < t0.r));

        float min23 = min(t2.r, t3.r);
        float minCoordsPacked23 = mix(t2.g, t3.g, float(t3.r < t2.r));

        float minValue = min(min01, min23);
        float minCoordsPacked = mix(minCoordsPacked01, minCoordsPacked23, float(min23 < min01));

        float max01 = max(t0.b, t1.b);
        float maxCoordsPacked01 = mix(t0.a, t1.a, float(t1.b > t0.b));

        float max23 = max(t2.b, t3.b);
        float maxCoordsPacked23 = mix(t2.a, t3.a, float(t3.b > t2.b));

        float maxValue = max(max01, max23);
        float maxCoordsPacked = mix(maxCoordsPacked01, maxCoordsPacked23, float(max23 > max01));

        fragColor = vec4(minValue, minCoordsPacked, maxValue, maxCoordsPacked);
      `)}return t}var C=Object.freeze(Object.defineProperty({__proto__:null,CutFillReductionParameters:e,build:n},Symbol.toStringTag,{value:"Module"}));export{e as a,n as b,C as c};
