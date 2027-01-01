import{a as r}from"./chunk-43BPFSPK.js";import{a as o}from"./chunk-3TB76LGV.js";import{a as n}from"./chunk-VLHUYQSL.js";import{b as a}from"./chunk-53K7ED6P.js";function h(t){t.uniforms.add(new r("zProjectionMap",e=>i(e.camera))),t.code.add(o`float linearizeDepth(float depth, vec2 zProjectionConstants) {
float depthNdc = depth * 2.0 - 1.0;
return -(zProjectionConstants[0] / (depthNdc + zProjectionConstants[1] + 1e-7));
}
float linearizeDepth(float depth) {
return linearizeDepth(depth, zProjectionMap);
}`),t.code.add(o`float delinearizeDepth(float linearDepth) {
float c1 = zProjectionMap[0];
float c2 = zProjectionMap[1];
float depthNdc = (-c1/linearDepth) - c2 - 1e-7;
float depthNonlinear01 = (depthNdc + 1.0 ) / 2.0;
return depthNonlinear01;
}`)}function i(t){let e=t.projectionMatrix;return a(p,e[14],e[10])}var p=n();export{h as a,i as b};
