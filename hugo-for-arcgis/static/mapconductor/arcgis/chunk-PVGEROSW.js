import{a as x}from"./chunk-64HGQ5MD.js";import{a as v}from"./chunk-7ZVQJDKG.js";import{a as z}from"./chunk-CDSVA4D7.js";import{a as S}from"./chunk-S7RLYPRD.js";import{a as l}from"./chunk-5GB2UER2.js";import{a as c}from"./chunk-V2KMZWAI.js";import{a as d}from"./chunk-2PTJJN7O.js";import{a as p}from"./chunk-ARWYQ3SF.js";import{a}from"./chunk-3TB76LGV.js";import{a as u,h as f}from"./chunk-VLHUYQSL.js";import{j as n}from"./chunk-HIZDTUJO.js";import{q as m}from"./chunk-DOA3Y73Y.js";var s=class extends c{constructor(){super(...arguments),this.inputScale=1,this.isHorizontal=!0,this.level=0,this.size=u()}};function h(){let r=new S,o=r.fragment;return r.include(z),o.include(p),o.uniforms.add(new d("colorTexture",e=>e.input),new x("isHorizontal",({isHorizontal:e})=>e),new l("level",({isHorizontal:e,level:t})=>e?Math.max(0,t-1):0),new l("inputScale",({inputScale:e})=>e),new v("size",({isHorizontal:e,size:t})=>e?f:t)).constants.add("sampleCount","int",5).code.add(a`
      ${g(5,2)}

      vec3 blurUniformSamples() {
        vec2 uv = uv * size;
        vec2 texelSize = 1.0 / vec2(textureSize(colorTexture, int(level)));
        vec2 offset = isHorizontal ? vec2(2.0 * texelSize.x, 0.0) : vec2(0.0, 2.0 * texelSize.y);

        float middle = float(sampleCount - 1) * 0.5;
        vec3 result = vec3(0.0);

        for(int i = 0; i < sampleCount; ++i) {
          vec2 suv = clamp(uv + offset * (float(i) - middle), texelSize, size - texelSize);
          result += textureLod(colorTexture, suv, level).rgb * inputScale * weights1D[i];
        }

        // for the mipmap, we double the energy at each level to preserve small feature information better
        return result * (isHorizontal ? 1.0 : 2.0);
      }
  `).main.add(a`fragColor = vec4(blurUniformSamples(), 0.0);`),r}function g(r,o){let e=Array(r).fill(0).map((t,i)=>n(i-Math.floor(r/2),o));return m(e),e.reduce((t,i,w)=>`${t}${w===0?"":","} ${i.toFixed(15)}`,"float weights1D["+r+"] = float["+r+"](")+");"}var M=Object.freeze(Object.defineProperty({__proto__:null,BlurEmissionDrawParameters:s,build:h},Symbol.toStringTag,{value:"Module"}));export{s as a,h as b,M as c};
