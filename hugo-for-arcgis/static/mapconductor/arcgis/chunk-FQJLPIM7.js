import{a as b}from"./chunk-CBEJ6F3N.js";import{a as y}from"./chunk-HO7EK3U7.js";import{a as n}from"./chunk-DAP3ZPG4.js";import{a as $}from"./chunk-JYHTZEV4.js";import{a as A}from"./chunk-KJBEAWVY.js";import{e as O}from"./chunk-HHWI2AAK.js";import{c as v}from"./chunk-MI6VGRBC.js";import{h as p,i as c,k as h}from"./chunk-LRDEVOBR.js";import{a as E,b as o}from"./chunk-3TB76LGV.js";function j(s,l){s.include($,l),s.include(O,l);let{fragment:i,outputs:e}=s;i.include(n);let{output:a,hasEmission:f,oitPremultipliedAlpha:m,snowCover:u,emissionDimmingPass:g,renderOccluded:S}=l,d=a===11,r=p(a),I=c(a),C=h(a)&&!r,N=a!==0||S,t=0;(C||r)&&e.add("fragColor","vec4",t++),r&&e.add("fragAlpha","float",t++),f&&e.add("fragEmission","vec4",t++),i.include(n),i.include(b),i.include(v,l),i.include(y,l),g&&i.include(A),i.code.add(E`
    void outputColorHighlightOLID(vec4 finalColor, vec3 emissiveSymbolColor ${o(u,", float snow")}) {
      ${o(d,"finalColor.a = 1.0;")}
      ${o(N,"if (finalColor.a < alphaCutoff) discard;")}

      ${o(r,`float noise = ditherNoise(finalColor);
         fragColor = ${o(m,"finalColor","premultiplyAlpha(finalColor)")};
         fragColor.rgb = fragColor.rgb * floatBlendOutputScale + noise;
         fragAlpha = finalColor.a * floatBlendOutputScale + noise;
        `)}
      ${o(I&&m,"finalColor.rgb /= finalColor.a;")}
      ${o(C,"fragColor = finalColor;")}
      ${o(f,g?"fragEmission = vec4(emissionFilter(premultiplyAlpha(finalColor).rgb, finalColor.a), 0.0);":`fragEmission = ${o(u,"mix(finalColor.a * getEmissions(emissiveSymbolColor), vec4(0.0), snow);","finalColor.a * getEmissions(emissiveSymbolColor);")}
            float emissionNoise = ditherNoise(fragEmission);
            fragEmission.rgb = fragEmission.rgb * floatBlendOutputScale + emissionNoise;
            fragEmission.a = finalColor.a;
            fragEmission = premultiplyAlpha(fragEmission);
            `)}
      calculateOcclusionAndOutputHighlight();
      ${o(d,"outputObjectAndLayerIdColor();")}
    }
  `)}export{j as a};
