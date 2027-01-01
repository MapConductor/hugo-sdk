import{a}from"./chunk-SNTEJV2X.js";import{a as u}from"./chunk-FQJLPIM7.js";import{a as s}from"./chunk-CBEJ6F3N.js";import{b as d}from"./chunk-ELTNJPSM.js";import{a as c}from"./chunk-S7RLYPRD.js";import{a as i}from"./chunk-AWPBUZDX.js";import{a as r}from"./chunk-3TB76LGV.js";function f(l){let o=new c,{vertex:n,fragment:e}=o;o.include(u,l),d(n,l),n.uniforms.add(new i("width",t=>t.width)),o.attributes.add("position","vec3"),o.attributes.add("normal","vec3"),o.attributes.add("uv0","vec2"),o.attributes.add("length","float"),o.varyings.add("vtc","vec2"),o.varyings.add("vlength","float"),o.varyings.add("vradius","float"),n.main.add(r`vec3 bitangent = normal;
vtc = uv0;
vlength = length;
vradius = 0.5 * width;
vec4 pos = view * vec4(position + vradius * bitangent * uv0.y, 1.0);
gl_Position = proj * pos;`),e.include(s),e.uniforms.add(new i("outlineSize",t=>t.outlineSize),new a("outlineColor",t=>t.outlineColor),new i("stripeLength",t=>t.stripeLength),new a("stripeEvenColor",t=>t.stripeEvenColor),new a("stripeOddColor",t=>t.stripeOddColor));let v=1/Math.sqrt(2);return e.code.add(r`
    const float INV_SQRT2 = ${r.float(v)};

    vec4 arrowColor(vec2 tc, float len) {
      float d = INV_SQRT2 * (tc.x - abs(tc.y));
      d = min(d, INV_SQRT2 * (len - tc.x - abs(tc.y)));
      d = min(d, 1.0 - abs(tc.y));

      if (d < 0.0) {
        return vec4(0.0);
      }
      if (d < outlineSize) {
        return outlineColor;
      }
      return fract(0.5 / stripeLength * tc.x * vradius) >= 0.5 ? stripeOddColor : stripeEvenColor;
    }`),e.main.add(r`vec2 ntc = vec2(vtc.x / vradius, vtc.y);
vec4 color = arrowColor(ntc, vlength / vradius);
if(color.a < alphaCutoff) discard;
outputColorHighlightOLID(color, color.rgb);`),o}var y=Object.freeze(Object.defineProperty({__proto__:null,build:f},Symbol.toStringTag,{value:"Module"}));export{f as a,y as b};
