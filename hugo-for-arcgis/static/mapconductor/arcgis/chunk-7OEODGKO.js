import{a as D}from"./chunk-2NAJM2MZ.js";import{a as I,b as i}from"./chunk-N7GGMD2W.js";import{a as g}from"./chunk-UMOM5RDF.js";import{a as S}from"./chunk-CMBQMVMN.js";import{a as R}from"./chunk-SNTEJV2X.js";import{a as v}from"./chunk-7D3UZVPC.js";import{a as _}from"./chunk-3BXJVEWU.js";import{a as E}from"./chunk-RGKZSY4H.js";import{a as T}from"./chunk-CDSVA4D7.js";import{a as G}from"./chunk-S7RLYPRD.js";import{a as M}from"./chunk-V2KMZWAI.js";import{a as U}from"./chunk-UFVR4UFU.js";import{a as d}from"./chunk-AWPBUZDX.js";import{a as o,b as a}from"./chunk-3TB76LGV.js";import{a as x}from"./chunk-VLHUYQSL.js";import{a as F,b as k,c as n}from"./chunk-LNAMPR4P.js";var y=class extends M{constructor(s){super(),this.data=s,this.sampleScale=x(),this.opacityFromElevation=1,this.gradientColorRamp=B,this.thresholdColor=k(A),this.bandedGradientColorRamp=N,this.bandSize=.1,this.threshold=.5}get shadowCastMap(){return this.data.shadowCastTexture}},$=.7,h=50/255,B=[[0,n(0,0,1,0)],[1,n(0,0,1,$)]],A=n(1,0,0,$),N=[[0,n(h,h,h,0)],[1,n(h,h,h,$)]];function q(z){let s=new G,r=s.fragment;s.include(_),s.include(T);let{rendersSunlight:w,visualization:u}=z;r.constants.add("inverseSampleValue","float",D),r.uniforms.add(new U("shadowCastMap",e=>e.shadowCastMap),new E("sampleScale",e=>e.sampleScale),new d("opacityFromElevation",e=>e.opacityFromElevation));let C=u===2,f=u===3,O=u===1;f&&r.include(I);let P=!C;switch(P&&r.code.add(o`vec4 evaluateColorRamp(float value) {
if (value <= vvColorValues[0]) {
return vvColorColors[0];
}
for (int i = 1; i < colorRampSize; ++i) {
if (vvColorValues[i] >= value) {
float f = (value - vvColorValues[i-1]) / (vvColorValues[i] - vvColorValues[i-1]);
return mix(vvColorColors[i-1], vvColorColors[i], f);
}
}
return vvColorColors[colorRampSize - 1];
}`),u){case 0:r.uniforms.add(new g("vvColorColors",8,e=>e.gradientColorRamp.flatMap(([t,l])=>i(p,l))),new v("colorRampSize",e=>e.gradientColorRamp.length),new S("vvColorValues",8,e=>e.gradientColorRamp.map(([t,l])=>t)));break;case 1:r.uniforms.add(new g("vvColorColors",8,e=>e.bandedGradientColorRamp.flatMap(([t,l])=>i(p,l))),new v("colorRampSize",e=>e.bandedGradientColorRamp.length),new S("vvColorValues",8,e=>e.bandedGradientColorRamp.map(([t,l])=>t)),new d("bandSize",e=>e.bandSize));break;case 3:r.uniforms.add(new R("uColor",e=>i(p,e.thresholdColor)),new d("threshold",e=>e.threshold),new g("vvColorColors",8,e=>e.gradientColorRamp.flatMap(([t,l])=>i(p,l))),new v("colorRampSize",e=>e.gradientColorRamp.length),new S("vvColorValues",8,e=>e.gradientColorRamp.map(([t,l])=>t)));break;case 2:r.uniforms.add(new R("uColor",e=>i(p,e.thresholdColor)),new d("threshold",e=>e.threshold))}let{type:c,selector:V,thresholdStrengthSelector:b}=f?{type:"vec2",selector:"rg",thresholdStrengthSelector:"strength.x"}:{type:"float",selector:"r",thresholdStrengthSelector:"strength"},j=!w;return r.main.add(o`
    ${c} numSamples = texture(shadowCastMap, uv).${V} * inverseSampleValue;

    fragColor = vec4(0.0);

    // In shadow space, zero accumulated samples can be skipped when they would render fully transparent.
    // In sunlight space, zero shadow samples may map to full-strength sunlight, so we keep them.
    ${a(j,o`
    if (${a(P,o`vvColorColors[0].a == 0.0 && `,"")}dot(numSamples, ${c}(1)) < 1.0) {
      return;
    }
    `)}

    // sampleScale is the number of total samples taken, so this brings strength to a 0-1 range.
    // note that sampleScale is always a vec2 even if we have only the primary channel.
    ${c} strength = numSamples * sampleScale.${V};

    ${a(w,o`strength = 1.0 - strength;`)}

    // in threshold mode, step the strength to 0 if we are at or below the threshold, 1 otherwise.
    ${a(C||f,o`
      float thresholdStrength = ${b};
      ${b} = 1.0 - step(thresholdStrength, threshold);
    `)}

    // bail out if we are below the threshold
    ${a(C,o`if (${b} == 0.0) { return; }`)}

    ${a(O,"strength = ceil(strength / bandSize) * bandSize;")}

    ${c} attenuation = opacityFromElevation * strength;

    ${a(f,o`
        vec4 thresholdColor = uColor * attenuation.r;
        vec4 gradientColor = evaluateColorRamp(attenuation.g);
        fragColor = blendColorsPremultiplied(${a(w,o`gradientColor, thresholdColor`,o`thresholdColor, gradientColor`)});
      `,o`fragColor = ${a(C,"uColor * attenuation","evaluateColorRamp(attenuation)")};`)}
  `),s}var p=F(),ie=Object.freeze(Object.defineProperty({__proto__:null,ShadowCastVisualizePassParameters:y,build:q},Symbol.toStringTag,{value:"Module"}));export{y as a,q as b,ie as c};
