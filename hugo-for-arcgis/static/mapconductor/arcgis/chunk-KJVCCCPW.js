import{a as i}from"./chunk-7ZVQJDKG.js";import{a as d}from"./chunk-2MMGECSC.js";import{a as u}from"./chunk-CDSVA4D7.js";import{a as s}from"./chunk-S7RLYPRD.js";import{a as f}from"./chunk-2PTJJN7O.js";import{a as n}from"./chunk-UFVR4UFU.js";import{a as l}from"./chunk-AWPBUZDX.js";import{a as e}from"./chunk-3TB76LGV.js";function c(){let r=new s,a=r.fragment;return r.include(u),a.include(d),a.uniforms.add(new n("depthMap",t=>t.depthTexture),new f("tex",t=>t.colorTexture),new i("blurSize",t=>t.blurSize),new l("projScale",(t,p)=>{let o=p.camera.distance;return o>5e4?Math.max(0,t.projScale-(o-5e4)):t.projScale})),a.code.add(e`
    void blurFunction(vec2 uv, float r, float center_d, float sharpness, inout float wTotal, inout float bTotal) {
      float c = texture(tex, uv).r;
      float d = linearDepthFromTexture(depthMap, uv);

      float ddiff = d - center_d;

      float w = exp(-r * r * ${e.float(.08)} - ddiff * ddiff * sharpness);
      wTotal += w;
      bTotal += w * c;
    }
  `),r.outputs.add("fragBlur","float"),a.main.add(e`
    float b = 0.0;
    float w_total = 0.0;

    float center_d = linearDepthFromTexture(depthMap, uv);

    float sharpness = -0.05 * projScale / center_d;
    for (int r = -${e.int(4)}; r <= ${e.int(4)}; ++r) {
      float rf = float(r);
      vec2 uvOffset = uv + rf * blurSize;
      blurFunction(uvOffset, rf, center_d, sharpness, w_total, b);
    }
    fragBlur = b / w_total;`),r}var T=Object.freeze(Object.defineProperty({__proto__:null,build:c},Symbol.toStringTag,{value:"Module"}));export{c as a,T as b};
