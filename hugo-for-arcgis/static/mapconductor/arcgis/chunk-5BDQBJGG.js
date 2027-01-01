import{a as i}from"./chunk-HFCHGUPG.js";import{a as u}from"./chunk-7ZVQJDKG.js";import{a as x}from"./chunk-RGKZSY4H.js";import{b as c}from"./chunk-HHWI2AAK.js";import{a as l}from"./chunk-2PTJJN7O.js";import{a as T}from"./chunk-UFVR4UFU.js";import{a as r}from"./chunk-3TB76LGV.js";import{h as o}from"./chunk-VLHUYQSL.js";import{d}from"./chunk-PR57TGJP.js";function h(t,n){return g(t,n)}function C(t,n){return g(t,n)}function g(t,n){let e=t.fragment,{hasVertexTangents:f,doubleSidedMode:v,hasNormalTexture:p,textureCoordinateType:w,bindType:m,hasNormalTextureTransform:s}=n;f?(t.attributes.add("tangent","vec4"),t.varyings.add("vTangent","vec4"),v===2?e.code.add(r`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = gl_FrontFacing ? vTangent.w : -vTangent.w;
vec3 tangent = normalize(gl_FrontFacing ? vTangent.xyz : -vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`):e.code.add(r`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = vTangent.w;
vec3 tangent = normalize(vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`)):e.code.add(r`mat3 computeTangentSpace(vec3 normal, vec3 pos, vec2 st) {
vec3 Q1 = dFdx(pos);
vec3 Q2 = dFdy(pos);
vec2 stx = dFdx(st);
vec2 sty = dFdy(st);
float det = stx.t * sty.s - sty.t * stx.s;
vec3 T = stx.t * Q2 - sty.t * Q1;
T = T - normal * dot(normal, T);
T *= inversesqrt(max(dot(T,T), 1.e-10));
vec3 B = sign(det) * cross(normal, T);
return mat3(T, B, normal);
}`),p&&w!==0&&(t.include(c,n),e.uniforms.add(m===1?new T("normalTexture",a=>a.textureNormal):new l("normalTexture",a=>a.textureNormal)),s&&(e.uniforms.add(m===1?new x("scale",a=>a.scale??o):new u("scale",a=>a.scale??o)),e.uniforms.add(new i("normalTextureTransformMatrix",a=>a.normalTextureTransformMatrix??d))),e.code.add(r`vec3 computeTextureNormal(mat3 tangentSpace, vec2 uv) {
vec3 rawNormal = textureLookup(normalTexture, uv).rgb * 2.0 - 1.0;`),s&&e.code.add(r`mat3 normalRotation = mat3(normalTextureTransformMatrix[0][0]/scale[0], normalTextureTransformMatrix[0][1]/scale[1], 0.0,
normalTextureTransformMatrix[1][0]/scale[0], normalTextureTransformMatrix[1][1]/scale[1], 0.0,
0.0, 0.0, 0.0 );
rawNormal.xy = (normalRotation * vec3(rawNormal.x, rawNormal.y, 1.0)).xy;`),e.code.add(r`return tangentSpace * rawNormal;
}`))}export{h as a,C as b};
