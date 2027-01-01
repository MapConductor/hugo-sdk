import{a as c}from"./chunk-KJBEAWVY.js";import{a as u}from"./chunk-CDSVA4D7.js";import{a as p}from"./chunk-S7RLYPRD.js";import{a as n}from"./chunk-V2KMZWAI.js";import{a as s}from"./chunk-UFVR4UFU.js";import{a,b as m}from"./chunk-3TB76LGV.js";var l=class extends n{};function f(t){let o=new p;o.include(u);let{hasEmission:r}=t,i=o.fragment;return r&&i.include(c,t),i.uniforms.add(new s("colorTexture",e=>e.color),new s("splatOutputColor",e=>e.splatColor)),r&&i.uniforms.add(new s("emissionTexture",e=>e.emission)),o.outputs.add("fragColor","vec4",0),r&&o.outputs.add("fragEmission","vec4",1),o.fragment.main.add(a`
      vec4 color = texture(colorTexture, uv);
      vec4 splatColor = texture(splatOutputColor, uv);

      fragColor = splatColor + color * (1.0 - splatColor.a);
      ${m(r,a`
          vec4 emission = texture(emissionTexture, uv);
          float srcAlpha = splatColor.a;

          if (srcAlpha == 0.0) {
            fragEmission = emission;
            return;
          }

          vec3 oitFilter = emissionFilter(splatColor.rgb, 1.0 - srcAlpha);
          float opaqueSuppression = smoothstep(0.95, 1.0, srcAlpha);
          vec3 dimming = mix(oitFilter, vec3(0.0), opaqueSuppression);

          fragEmission = vec4(emission.rgb * dimming, emission.a);
        `)}
    `),o}var b=Object.freeze(Object.defineProperty({__proto__:null,GaussianSplatCompositionPassParameters:l,build:f},Symbol.toStringTag,{value:"Module"}));export{l as a,f as b,b as c};
