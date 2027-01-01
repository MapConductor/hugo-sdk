import{a as d}from"./chunk-3TB76LGV.js";function n(o,r){if(r.output!==11){o.vertex.code.add(d`void forwardObjectAndLayerIdColor() {}`),o.fragment.code.add(d`void outputObjectAndLayerIdColor() {}`);return}let a=r.instanced;o.varyings.add("objectAndLayerIdColorVarying","vec4");let e=a?"instanceOlidColor":"olidColor";o.attributes.add(e,"vec4"),o.vertex.code.add(d`
    void forwardObjectAndLayerIdColor() {
      objectAndLayerIdColorVarying = ${e} * 0.003921568627451;
    }`),o.fragment.code.add(d`void outputObjectAndLayerIdColor() {
fragColor = objectAndLayerIdColorVarying;
}`)}export{n as a};
