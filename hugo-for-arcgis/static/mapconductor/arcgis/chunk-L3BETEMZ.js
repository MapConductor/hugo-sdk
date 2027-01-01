import{a}from"./chunk-2MMGECSC.js";import{a as o}from"./chunk-CDSVA4D7.js";import{a as d}from"./chunk-S7RLYPRD.js";import{a as t}from"./chunk-UFVR4UFU.js";function p(){let e=new d;return e.include(o),e.fragment.include(a),e.fragment.code.add(`
    bool outsideFar(float depth) {
      return depth >= 1.0;
    }
  `),e.fragment.uniforms.add(new t("referenceDepth",r=>r.referenceDepth?.depthTexture),new t("targetDepth",r=>r.targetDepth?.depthTexture)).main.add(`
    float targetDepth = depthFromTexture(targetDepth, uv);
    if (outsideFar(targetDepth)) {
      discard;
    }

    ivec2 texSize = textureSize(referenceDepth, 0);
    ivec2 coords = ivec2(gl_FragCoord.xy);
    float packedCoords = float(coords.x) + float(coords.y) * float(texSize.x);
    float referenceDepth = depthFromTexture(referenceDepth, uv);

    fragColor = vec4(referenceDepth, packedCoords, referenceDepth, packedCoords);
  `),e}var s=Object.freeze(Object.defineProperty({__proto__:null,build:p},Symbol.toStringTag,{value:"Module"}));export{p as a,s as b};
