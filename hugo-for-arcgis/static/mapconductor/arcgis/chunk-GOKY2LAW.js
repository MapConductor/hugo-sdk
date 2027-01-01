import{a as P}from"./chunk-I6S5AKCE.js";import{a as v}from"./chunk-TLZ5BXQ2.js";import{a as x}from"./chunk-M4XT2PER.js";import{d as f}from"./chunk-QSHAC3GC.js";import{a as d}from"./chunk-SNTEJV2X.js";import{a}from"./chunk-CZ7BFL73.js";import{a as p}from"./chunk-CSHXCJ3L.js";import{a as u}from"./chunk-3BXJVEWU.js";import{a as s}from"./chunk-6GL5J5YA.js";import{a as g}from"./chunk-CDSVA4D7.js";import{a as m}from"./chunk-S7RLYPRD.js";import{a as r}from"./chunk-AWPBUZDX.js";import{a as o}from"./chunk-3TB76LGV.js";import{A as n,v as c}from"./chunk-7YYF3UVW.js";import{a as h}from"./chunk-XIP5CAEV.js";function w(i){let t=i.fragment;i.include(u),t.include(s),t.code.add(o`vec3 normalFromDepth(sampler2D depthMap, vec3 pixelPos, vec2 fragCoord, vec2 uv) {
ivec2 iuv = ivec2(uv * vec2(textureSize(depthMap, 0)));
float leftPixelDepth = linearizeDepth(texelFetch(depthMap, iuv + ivec2(-1, 0), 0).r);
float rightPixelDepth = linearizeDepth(texelFetch(depthMap, iuv + ivec2(1, 0), 0).r);
float bottomPixelDepth = linearizeDepth(texelFetch(depthMap, iuv + ivec2(0, -1), 0).r);
float topPixelDepth = linearizeDepth(texelFetch(depthMap, iuv + ivec2(0, 1), 0).r);
bool pickLeft = abs(pixelPos.z - leftPixelDepth) < abs(pixelPos.z - rightPixelDepth);
bool pickBottom = abs(pixelPos.z - bottomPixelDepth) < abs(pixelPos.z - topPixelDepth);
vec3 fragCoordHorizontal = pickLeft
? vec3(fragCoord + vec2(-1.0, 0.0), leftPixelDepth)
: vec3(fragCoord + vec2(1.0, 0.0), rightPixelDepth);
vec3 fragCoordVertical = pickBottom
? vec3(fragCoord + vec2(0.0, -1.0), bottomPixelDepth)
: vec3(fragCoord + vec2(0.0, 1.0), topPixelDepth);
vec3 verticalPixelPos = reconstructPosition(fragCoordHorizontal.xy, fragCoordHorizontal.z);
vec3 horizontalPixelPos = reconstructPosition(fragCoordVertical.xy, fragCoordVertical.z);
vec3 normal = normalize(cross(verticalPixelPos - pixelPos, horizontalPixelPos - pixelPos));
return pickLeft == pickBottom ? normal : -normal;
}`)}function b(i){let t=new m;t.include(P),t.include(g),t.include(w);let{fragment:l,outputs:z}=t;return z.add("fragColor","vec4",0),l.uniforms.add(new f("shadowMapExcludingHighlight",({shadowMap:e})=>e.getOutput(7)),new a("shadowHighlight",({shadowHighlight:e})=>e?.getTexture()),new a("depthMap",e=>e.mainDepth),new v("highlightTexture",e=>e.highlightTexture),new d("uColor",e=>e.shadowColor),new r("opacity",e=>e.shadowOpacity),new r("occludedOpacity",e=>e.occludedShadowOpacity),new r("terminationFactor",e=>e.opacityElevation*e.dayNightTerminator),new p("lightingMainDirectionView",({lighting:e,camera:F})=>c(D,n(D,e.mainLight.direction,F.viewInverseTransposeMatrix)))),l.main.add(o`
    ivec2 highlightTextureSize = textureSize(highlightTexture, 0);
    ivec2 highlightIUV = ivec2(uv * vec2(highlightTextureSize));
    uvec2 highlightInfo = texelFetch(highlightTexture, highlightIUV, 0).rg;

    fragColor = vec4(0.0);

    // Calculate bit mask to check if pixel is highlit unoccluded at any level
    uint ored = (highlightInfo.r << 0) | (highlightInfo.g << 8);

    bool visiblyHighlighted = ((ored & ~(ored >> 1)) & (1u+4u+16u+64u)) != 0u;
    if (visiblyHighlighted) {
      return;
    }

    // shadowHighlight is rendered as a full-resolution screen-space buffer, so the current
    // framebuffer pixel maps directly to the corresponding texel in the screen-space highlight texture.
    float shadowHighlightFactor = texelFetch(shadowHighlight, ivec2(gl_FragCoord.xy), 0).r;
    if (shadowHighlightFactor == 0.0) {
      return;
    }

    vec4 currentPixelPos;
    vec3 uvzShadow = calculateUVZShadowAndPixelPosFromDepth(
      uv,
      textureSize(shadowMapExcludingHighlight, 0),
      depthMap,
      currentPixelPos
    );
    if (uvzShadow.z < 0.0) {
      return;
    }

    float shadowExcludingHighlightFactor = texture(shadowMapExcludingHighlight, uvzShadow);

    vec3 normal = normalFromDepth(depthMap, currentPixelPos.xyz, gl_FragCoord.xy, uv);
    bool shaded = dot(normal, lightingMainDirectionView) < ${o.float(.025)};

    float occludedFactor = max(shadowExcludingHighlightFactor, shaded ? 1.0 : 0.0);
    float fragOpacity = mix(opacity, occludedOpacity, occludedFactor);
    fragColor = vec4(uColor.rgb, uColor.a * fragOpacity * terminationFactor);
  `),t.include(x,i),t}var D=h(),A=Object.freeze(Object.defineProperty({__proto__:null,build:b},Symbol.toStringTag,{value:"Module"}));export{b as a,A as b};
