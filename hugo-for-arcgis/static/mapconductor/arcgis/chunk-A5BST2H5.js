import{b as X}from"./chunk-APRLCVGA.js";import{a as N,c as Q}from"./chunk-MDSZJNAZ.js";import{a as W}from"./chunk-JA77R3OU.js";import{a as U,b as q,c as R}from"./chunk-VTKGTUUL.js";import{p as G}from"./chunk-7O76C72W.js";import{a as H}from"./chunk-2DQX5VJZ.js";import{a as u}from"./chunk-SNTEJV2X.js";import{a as K}from"./chunk-FQJLPIM7.js";import{a as L}from"./chunk-CBEJ6F3N.js";import{a as E}from"./chunk-DAP3ZPG4.js";import{a as M}from"./chunk-JYHTZEV4.js";import{e as T}from"./chunk-AJZYXEDO.js";import{a as C}from"./chunk-CZ7BFL73.js";import{c as k}from"./chunk-ELTNJPSM.js";import{g as _}from"./chunk-Q5FTDFC6.js";import{a as I}from"./chunk-7D3UZVPC.js";import{a as p}from"./chunk-RGKZSY4H.js";import{a as Z}from"./chunk-6GL5J5YA.js";import{a as J}from"./chunk-S7RLYPRD.js";import{k as v}from"./chunk-LRDEVOBR.js";import{a as g}from"./chunk-UFVR4UFU.js";import{a as f}from"./chunk-AWPBUZDX.js";import{a as o,b as i}from"./chunk-3TB76LGV.js";import{a as V}from"./chunk-VLHUYQSL.js";import{h as B}from"./chunk-LNAMPR4P.js";import{a as $,b as x}from"./chunk-53K7ED6P.js";var le=r=>r?X[r]:0;function se(r){let a=new J;a.include(Q,r),a.vertex.include(T,r);let{output:s,hasOcclusionTexture:h,signedDistanceFieldEnabled:n,pixelSnappingEnabled:S,hasEmission:oe,hasScreenSizePerspective:z,debugDrawLabelBorder:d,hasVVSize:P,hasVVColor:b,hasRotation:ae,occludedFragmentFade:A,sampleSignedDistanceFieldTexelCenter:te,hasVertexColor:y,hasVertexSize:O,hasVertexRotation:w,hasVertexUVi:F}=r;a.include(U),a.include(G,r),a.include(H,r),a.include(K,r);let{vertex:l,fragment:t}=a;t.include(E),t.code.add(o`
    vec4 applyFocusAreaStyle(vec4 color, int style) {
      const float factor = 0.46;
      const float factorBright = 0.32;

      if (style == ${o.int(0)}) {
        float luma = (color.r + color.g + color.b) / 3.0;
        float bright = luma * (1.0 - 0.6 * factorBright) + 0.6 * factorBright * color.a;
        float brightScaled = bright * factorBright;
        return vec4(brightScaled, brightScaled, brightScaled, color.a * factorBright);
      }

      float darkScaled = factor * factor;
      return vec4(color.rgb * darkScaled, color.a * factor);
    }
  `),a.varyings.add("vcolor","vec4"),a.varyings.add("vtc","vec2"),a.varyings.add("vsize","vec2");let c=s===10;l.uniforms.add(_,new p("screenOffset",(e,j)=>x(m,e.screenOffset[0]*2*j.camera.pixelRatio,e.screenOffset[1]*2*j.camera.pixelRatio)),new p("anchorPosition",e=>ee(e)),new u("materialColor",({color:e})=>e),new f("materialRotation",e=>e.rotation),new p("materialSize",e=>e.size),new g("tex",e=>e.texture)),k(l),n&&(l.uniforms.add(new u("outlineColor",e=>e.outlineColor)),t.uniforms.add(new u("outlineColor",e=>Y(e)?e.outlineColor:B),new f("outlineSize",e=>Y(e)?e.outlineSize:0))),S&&l.include(N),z&&(q(l),R(l)),d&&a.varyings.add("debugBorderCoords","vec4"),a.attributes.add("uv0","vec2"),F&&a.attributes.add("uvi","vec4"),y&&a.attributes.add("color","vec4"),O&&a.attributes.add("size","vec2"),w&&a.attributes.add("rotation","float"),(P||b)&&a.attributes.add("featureAttribute","vec4"),l.main.add(o`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      gl_Position = ${W};
      return;
    }

    vec2 vertexSize = materialSize${i(O," * size")};
    vec2 inputSize;
    ${i(z,o`
        inputSize = screenSizePerspectiveScaleVec2(vertexSize, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,o`
        inputSize = vertexSize;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${i(P,o`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);
  `);let re=o`
  ${i(F,o`
    vec2 texSize = vec2(textureSize(tex, 0));
    vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0)) / texSize;
    `,o`
    vec2 uv = mix(vec2(0.), vec2(1.), bvec2(uv0));
    `)}

    quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

    ${i(ae,o`
        float angle = radians(materialRotation${i(w," + rotation")});
        float cosAngle = cos(angle);
        float sinAngle = sin(angle);
        mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

        quadOffset.xy = rotate * quadOffset.xy;
      `)}

    quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,ie=S?n?o`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:o`posProj += quadOffset;
if (inputSize.x == vertexSize.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:o`posProj += quadOffset;`;l.include(L),l.main.add(o`
    ${re}
    ${b?"vcolor = interpolateVVColor(featureAttribute.y) * materialColor;":y?"vcolor = color * materialColor;":"vcolor = materialColor;"}

    ${i(s===11,o`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < alphaCutoff;
    ${i(n,"alphaDiscard = alphaDiscard && outlineColor.a < alphaCutoff;")}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${ie}
      gl_Position = posProj;
    }

    vtc = uv;

    ${i(d,o`debugBorderCoords = vec4(uv0, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `);let D=v(s)&&r.hasFocusAreaStyle&&!r.draped;switch(t.uniforms.add(new g("tex",e=>e.texture)),D&&t.uniforms.add(new I("focusAreaStyle",e=>le(e.focusAreaStyle))),A&&!c&&(t.include(Z),t.uniforms.add(new C("depthMap",e=>e.mainDepth),new f("occludedOpacity",e=>e.occludedFragmentOpacity?.value??1))),h&&t.uniforms.add(new C("texOcclusion",e=>e.hudOcclusion?.attachment)),d?t.main.add(`
        float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));
        // don't discard fragments on debug border
        float textureAlphaCutoff = isBorder > 0.0 ? 0.0 : alphaCutoff;
      `):t.main.add("float textureAlphaCutoff = alphaCutoff;"),t.main.add("vec2 samplePos = vtc;"),te&&t.main.add(o`float txSize = float(textureSize(tex, 0).x);
float texelSize = 1.0 / txSize;
vec2 scaleFactor = (vsize - txSize) * texelSize;
samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`),n?t.main.add(o`
      vec4 fillPixelColor = vcolor;

      // Get distance in output units (i.e. pixels)

      float sdf = texture(tex, samplePos).r;
      float pixelDistance = sdf * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - pixelDistance, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(pixelDistance) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < textureAlphaCutoff ||
          fillPixelColor.a + outlinePixelColor.a < alphaCutoff
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
                              vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${i(!c,o`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < textureAlphaCutoff) {
          discard;
        }

        ${i(!c,o`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `):t.main.add(o`
        vec4 texColor = texture(tex, samplePos, -0.5);
        if (texColor.a < textureAlphaCutoff) {
          discard;
        }
        ${i(!c,o`fragColor = texColor * premultiplyAlpha(vcolor);`)}
      `),A&&!c&&t.main.add(o`
        float zSample = -linearizeDepth(texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x);
        float zFragment = -linearizeDepth(gl_FragCoord.z);
        if (zSample < ${o.float(1-ne)} * zFragment) {
          fragColor *= occludedOpacity;
        }
      `),h&&t.main.add("fragColor *= texelFetch(texOcclusion, ivec2(gl_FragCoord.xy), 0).r;"),!c&&d&&t.main.add("fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);"),s===2&&t.main.add(o`if (fragColor.a < alphaCutoff) {
discard;
}`),D&&t.main.add(o`fragColor = applyFocusAreaStyle(fragColor, focusAreaStyle);`),v(s)&&oe&&t.main.add("fragEmission = vec4(0.0);"),s){case 1:t.main.add(`
        fragColor = vec4(fragColor.rgb * floatBlendOutputScale, fragColor.a);
        fragAlpha = fragColor.a * floatBlendOutputScale;
      `);break;case 2:t.main.add("fragColor.rgb /= fragColor.a;");break;case 11:t.main.add("outputObjectAndLayerIdColor();");break;case 10:a.include(M,r),t.main.add("outputHighlight(false);")}return a}function Y(r){return r.outlineColor[3]>0&&r.outlineSize>0}function ee(r){return r.textureIsSignedDistanceField?ce(r.anchorPosition,r.distanceFieldBoundingBox,m):$(m,r.anchorPosition),m}var m=V();function ce(r,a,s){x(s,r[0]*(a[2]-a[0])+a[0],r[1]*(a[3]-a[1])+a[1])}var ne=.08,qe=Object.freeze(Object.defineProperty({__proto__:null,anchorPosition:ee,build:se},Symbol.toStringTag,{value:"Module"}));export{se as a,ee as b,qe as c};
