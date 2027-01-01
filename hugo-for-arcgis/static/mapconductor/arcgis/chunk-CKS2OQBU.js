import{a as d}from"./chunk-2MMGECSC.js";import{a as p}from"./chunk-CDSVA4D7.js";import{a as n}from"./chunk-S7RLYPRD.js";import{a as o}from"./chunk-V2KMZWAI.js";import{a as r}from"./chunk-UFVR4UFU.js";var a=class extends o{};function f(){let e=new n;return e.include(p),e.fragment.include(d),e.fragment.uniforms.add(new r("referenceDepth",t=>t.referenceDepth?.depthTexture),new r("targetDepth",t=>t.targetDepth?.depthTexture)),e.fragment.code.add(`
    bool outsideFar(float depth) {
      return depth >= 1.0;
    }
  `),e.fragment.main.add(`
    float targetDepth = depthFromTexture(targetDepth, uv);
    if (outsideFar(targetDepth)) {
      discard;
    }

    float referenceDepth = depthFromTexture(referenceDepth, uv);
    float depth = referenceDepth - targetDepth;
    fragColor = vec4(min(0.0, depth), max(0.0, depth), 0.0, 0.0);
  `),e}var l=Object.freeze(Object.defineProperty({__proto__:null,CutFillDepthParameters:a,build:f},Symbol.toStringTag,{value:"Module"}));export{a,f as b,l as c};
