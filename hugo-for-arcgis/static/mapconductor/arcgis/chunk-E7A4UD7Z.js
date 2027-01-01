import{a as e}from"./chunk-XW2TUNVX.js";import{a as o}from"./chunk-3TB76LGV.js";function l(i){i.uniforms.add(new e("dpDummy",()=>1)).code.add(o`vec3 dpAdd(vec3 hiA, vec3 loA, vec3 hiB, vec3 loB) {
vec3 hiD = hiA + hiB;
vec3 loD = loA + loB;
return  dpDummy * hiD + loD;
}`)}export{l as a};
