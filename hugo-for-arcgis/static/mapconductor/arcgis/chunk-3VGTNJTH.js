import{b as f}from"./chunk-ELTNJPSM.js";import{a as m}from"./chunk-S7RLYPRD.js";import{a as c}from"./chunk-AWPBUZDX.js";import{a as t}from"./chunk-3TB76LGV.js";function S(r){let i=new m,{vertex:a,fragment:s,attributes:e,varyings:u}=i;f(a,r);let{isAttributeDriven:o,usesHalfFloat:d}=r;return e.add("position","vec2"),e.add("uv0","vec2"),o&&(e.add("featureAttribute","float"),u.add("attributeValue","float")),d&&s.constants.add("compressionFactor","float",.25),u.add("unitCirclePos","vec2"),a.uniforms.add(new c("radius",({resolutionForScale:l,searchRadius:p},{camera:n,screenToMapUnitsRatio:v,overlayStretch:b})=>{let R=l===0?1:l/v;return 2*p*R*n.pixelRatio/n.fullViewport[2]/b})),a.main.add(t`
    unitCirclePos = uv0;

    vec4 posProj = proj * (view * vec4(${"position"}, ${t.float(-2)}, 1.0));
    vec4 quadOffset = vec4(unitCirclePos * radius, 0.0, 0.0);

    ${o?t`attributeValue = ${"featureAttribute"};`:""}
    gl_Position = posProj + quadOffset;
  `),s.main.add(t`
    float radiusRatioSquared = dot(unitCirclePos, unitCirclePos);
    if (radiusRatioSquared > 1.0) {
      fragColor = vec4(0.0);
    }
    else {
      float oneMinusRadiusRatioSquared = 1.0 - radiusRatioSquared;
      float density = oneMinusRadiusRatioSquared * oneMinusRadiusRatioSquared ${o?t` * attributeValue`:""} ${d?t` * compressionFactor`:""};
      fragColor = vec4(density);
    }
  `),i}var $=Object.freeze(Object.defineProperty({__proto__:null,build:S},Symbol.toStringTag,{value:"Module"}));export{S as a,$ as b};
