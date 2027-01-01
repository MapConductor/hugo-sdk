import{d as r,f as d,k as l}from"./chunk-QHZB7KD3.js";import{a as s}from"./chunk-S7RLYPRD.js";import{a as t,b as n}from"./chunk-3TB76LGV.js";function c(a){let{fadingEnabled:p}=a,e=new s,{fragment:i,vertex:u}=e;return e.include(r,a),a.fadingEnabled&&e.vertex.include(d),a.writeNormals&&e.outputs.add("fragNormal","vec4",0),u.main.add(t`
    uint gaussianIndex = fetchOrderedGaussianIndex(uint(gl_InstanceID));
    uvec4 packedGaussian = fetchPackedGaussian(gaussianIndex);

    float opacity = unpackOpacity(packedGaussian);

    ${n(p,t`opacity = applyGaussianSplatFading(opacity, gaussianIndex);`)}

    ${l(a,.25)}
  `),a.preciseDepth&&i.main.add("gl_FragDepth = gaussianSplatDepth();"),a.writeNormals&&i.main.add("fragNormal = vec4(0.0);"),e}var v=Object.freeze(Object.defineProperty({__proto__:null,build:c},Symbol.toStringTag,{value:"Module"}));export{c as a,v as b};
