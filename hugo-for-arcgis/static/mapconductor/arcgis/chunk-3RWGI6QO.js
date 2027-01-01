import{a as c}from"./chunk-CBEJ6F3N.js";import{c as n}from"./chunk-MI6VGRBC.js";import{a as l}from"./chunk-V2KMZWAI.js";import{a as t}from"./chunk-UFVR4UFU.js";import{b as a}from"./chunk-3TB76LGV.js";var f=class extends l{};function d(r,o){let{frontFaceMask:u,useFloatBlend:s}=o;r.include(n,o),r.include(c),r.uniforms.add(new t("colorTexture",e=>e.colorTexture),new t("alphaTexture",e=>e.alphaTexture),new t("frontFaceTexture",e=>e.frontFaceTexture)).code.add(`
    vec4 oitBlendFragment(sampler2D colorTex, sampler2D frontFaceTex, float frontFaceScale) {
      float srcAlpha = texture(alphaTexture, uv).r * floatBlendInputScale;
      if(srcAlpha < alphaCutoff) {
        return vec4(0.0);
      }
      vec4 frontFace = texture(frontFaceTex, uv);
      ${a(u,"if (frontFace.a == 0.0) return vec4(0.0);")}

      vec4 srcColor = texture(colorTex, uv);
      srcColor.rgb *= floatBlendInputScale / srcAlpha;

      ${a(!s,`float frontWeight = srcAlpha * floatBlendOutputScale;
         frontWeight = clamp((frontWeight - 0.9) * 10.0, 0.0, 1.0);

         float toAlpha = (1.0 + frontFace.a) * 0.5;
         frontFace.a = mix(frontFace.a, toAlpha, frontWeight);`)}
      return vec4(mix(srcColor.rgb, frontFace.rgb * frontFaceScale, frontFace.a), 1.0 - srcColor.a);
    }

    vec4 oitBlendFragment() {
      return oitBlendFragment(colorTexture, frontFaceTexture, 1.0);
    }
  `)}export{f as a,d as b};
