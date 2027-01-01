import{a as z}from"./chunk-TLFFILN7.js";import{a as S}from"./chunk-TMICADDS.js";import{p as P}from"./chunk-7O76C72W.js";import{a as h}from"./chunk-2DQX5VJZ.js";import{a as w}from"./chunk-SNTEJV2X.js";import{a as D}from"./chunk-FQJLPIM7.js";import{a as x}from"./chunk-DAP3ZPG4.js";import{d as f}from"./chunk-AJZYXEDO.js";import{a as g,b}from"./chunk-ELTNJPSM.js";import{e as u,i as C}from"./chunk-Q5FTDFC6.js";import{a as V}from"./chunk-S7RLYPRD.js";import{a as p}from"./chunk-AWPBUZDX.js";import{a as i,b as d}from"./chunk-3TB76LGV.js";import{v}from"./chunk-7YYF3UVW.js";function y(e,o){if(!o.screenSizeEnabled)return;let r=e.vertex;g(r,o),r.uniforms.add(C,new p("screenSizeScale",a=>a.screenSizeScale)).code.add(i`float computeRenderPixelSizeAt( vec3 pWorld ){
vec3 viewForward = - vec3(view[0][2], view[1][2], view[2][2]);
float viewDirectionDistance = abs(dot(viewForward, pWorld - cameraPosition));
return viewDirectionDistance * screenPixelSizePerDistance;
}
vec3 screenSizeScaling(vec3 position, vec3 anchor){
return position * screenSizeScale * computeRenderPixelSizeAt(anchor) + anchor;
}`)}function F(e){let o=new V,{vertex:r,fragment:a,attributes:n,varyings:l}=o,{hasVVColor:s,hasVertexColors:c,screenSizeEnabled:m,shadingEnabled:t}=e;return n.add("position","vec3"),r.inputs.add("position",()=>"position"),b(r,e),o.include(S),o.include(y,e),o.include(z,e),o.include(P,e),o.include(h,e),a.include(f,e),o.include(D,e),s&&n.add("colorFeatureAttribute","float"),m&&n.add("offset","vec3"),c||l.add("vColor","vec4"),t&&(n.add("normal","vec3"),l.add("vViewNormal","vec3"),l.add("vShadedColor","vec4"),r.uniforms.add(u),r.constants.add("shadingTint","vec4",[0,0,0,.25]),a.constants.add("shadingDirection","vec3",v([.5,-.5,-.5])),r.code.add(i`vec4 blendColor(vec4 source, vec4 dest) {
float blendAlpha = source.a + dest.a * (1.0 - source.a);
vec3 blendedColor = blendAlpha == 0.0
? vec3(0.0)
: mix(dest.rgb, source.rgb, source.a / blendAlpha);
return vec4(blendedColor, dest.a);
}`)),l.add("vpos","vec3",{invariant:!0}),r.uniforms.add(new w("uColor",A=>A.color)),r.main.add(i`
      vpos = ${m?"screenSizeScaling(offset, position)":"position"};
      forwardVertexColor();
      forwardObjectAndLayerIdColor();

      ${d(t,"vViewNormal = (viewNormal * vec4(normal, 1)).xyz;")}

      ${c?"vColor *= uColor;":s?"vColor = uColor * interpolateVVColor(colorFeatureAttribute);":"vColor = uColor;"}
      ${d(t,i`vShadedColor = blendColor(shadingTint, vColor);`)}
      gl_Position = transformPosition(proj, view, vpos);`),a.include(x),a.main.add(i`
    discardBySlice(vpos);
    ${t?i`
          float shadingFactor = 1.0 - clamp(-dot(normalize(vViewNormal), shadingDirection), 0.0, 1.0);
          vec4 finalColor = mix(vColor, vShadedColor, shadingFactor);`:i`vec4 finalColor = vColor;`}
    outputColorHighlightOLID(applySlice(finalColor, vpos), finalColor.rgb);`),o}var K=Object.freeze(Object.defineProperty({__proto__:null,build:F},Symbol.toStringTag,{value:"Module"}));export{F as a,K as b};
