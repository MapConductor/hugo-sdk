import{a as d}from"./chunk-DIJP6T7C.js";import{c as f}from"./chunk-Y7RJ4RJY.js";import{f as p}from"./chunk-Q5FTDFC6.js";import{b as i}from"./chunk-LRDEVOBR.js";import{a as r,b as n}from"./chunk-3TB76LGV.js";function l(a){a.vertex.code.add(r`float calculateLinearDepth(vec2 nearFar,float z) {
return (-z - nearFar[0]) / (nearFar[1] - nearFar[0]);
}`)}function w(a,e){let{vertex:o}=a,t=i(e.output);t&&(a.include(d,e),f(a),o.uniforms.add(p),l(a)),o.code.add(r`
    void forwardLinearDepthToWriteShadow() {
      ${n(t,"forwardLinearDepth(calculateLinearDepth(nearFar, vPosition_view.z));")}
    }
  `)}export{l as a,w as b};
