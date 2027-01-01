import{a as n}from"./chunk-7D3UZVPC.js";import{a as m}from"./chunk-CDSVA4D7.js";import{a as l}from"./chunk-S7RLYPRD.js";import{a as c}from"./chunk-V2KMZWAI.js";import{a as r}from"./chunk-UFVR4UFU.js";import{a as i}from"./chunk-AWPBUZDX.js";import{a as f}from"./chunk-3TB76LGV.js";import{a as s}from"./chunk-PPV2NFNS.js";var a=class extends c{constructor(){super(...arguments),this.effect=0,this.fadeFactor=s(1)}};function u(t){let o=new l;return o.include(m),o.outputs.add("fragColor","vec4",0),o.fragment.uniforms.add(new r("colorTexture",e=>e.color),new r("emissionTexture",e=>e.emission),new r("focusArea",e=>e.focusArea),new n("focusAreaEffectMode",e=>e.effect),new i("fadeFactor",e=>e.fadeFactor.value)).constants.add("EffectBright","int",0).code.add("float getLuminance(in vec4 color) { return color.r * 0.25 + color.g * 0.5 + color.b * 0.25; }").main.add(`
      float mask = texture(focusArea, uv).r;
      
      if (focusAreaEffectMode == EffectBright) {
        vec4 color = texture(colorTexture, uv);
        float luminance = getLuminance(color);
        fragColor = mask > 0.0 ? color : mix(color, vec4(0.55 * luminance + 0.45), fadeFactor);
      } else {
        if(mask > 0.0) discard;
        fragColor = vec4(vec3(0.0), fadeFactor * 0.67);
      }
  `),t.hasEmissive&&(o.outputs.add("fragEmission","vec4",1),o.fragment.main.add(f`if (focusAreaEffectMode == EffectBright) {
vec4 color = texture(emissionTexture, uv);
float luminance = getLuminance(color);
fragEmission = mask > 0.0 ? color : mix(color, vec4(0.67 * luminance), fadeFactor);
} else
fragEmission = vec4(vec3(0.0), fadeFactor * 0.9);`)),o}var h=Object.freeze(Object.defineProperty({__proto__:null,FocusAreaPassParameters:a,build:u},Symbol.toStringTag,{value:"Module"}));export{a,u as b,h as c};
