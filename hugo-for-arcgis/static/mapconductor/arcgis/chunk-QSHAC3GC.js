import{a as m}from"./chunk-WUP3LKTP.js";import{a as l}from"./chunk-55JULZQW.js";import{a as p}from"./chunk-KMUSXXDB.js";import{a as c}from"./chunk-V2KMZWAI.js";import{a as s}from"./chunk-ZS7V4QV6.js";import{a as d}from"./chunk-3TB76LGV.js";import{a as n}from"./chunk-XIP5CAEV.js";var i=class extends s{constructor(a,o,r,t){super(a,"mat4",1,(w,h,x)=>w.setUniformMatrices4fv(a,o(h,x),t),r)}};var v=class extends c{constructor(){super(...arguments),this.origin=n()}};function V(e){e.uniforms.add(new i("shadowMapMatrix",({origin:a},o)=>o.shadowMap.getShadowMapMatrices(a),4)),e.include(u)}function Z(e){e.uniforms.add(new m("shadowMapMatrix",({origin:a},o)=>o.shadowMap.getShadowMapMatrices(a),4)),e.include(u)}function u(e){e.uniforms.add(new p("cascadeDistances",a=>a.shadowMap.cascadeDistances),new l("numCascades",a=>a.shadowMap.numCascades)).code.add(d`const vec3 invalidShadowmapUVZ = vec3(0.0, 0.0, -1.0);
vec3 lightSpacePosition(vec3 _vpos, mat4 mat) {
vec4 lv = mat * vec4(_vpos, 1.0);
lv.xy /= lv.w;
return 0.5 * lv.xyz + vec3(0.5);
}
vec2 cascadeCoordinates(int i, ivec2 textureSize, vec3 lvpos) {
float xScale = float(textureSize.y) / float(textureSize.x);
return vec2((float(i) + lvpos.x) * xScale, lvpos.y);
}
vec3 calculateUVZShadow(in vec3 _worldPos, in float _linearDepth, in ivec2 shadowMapSize) {
int i = _linearDepth < cascadeDistances[1] ? 0 :
_linearDepth < cascadeDistances[2] ? 1 :
_linearDepth < cascadeDistances[3] ? 2 : 3;
if (i >= numCascades) {
return invalidShadowmapUVZ;
}
vec3 lvpos = lightSpacePosition(_worldPos, shadowMapMatrix[i]);
if (lvpos.z >= 1.0 || lvpos.x < 0.0 || lvpos.x > 1.0 || lvpos.y < 0.0 || lvpos.y > 1.0) {
return invalidShadowmapUVZ;
}
vec2 uvShadow = cascadeCoordinates(i, shadowMapSize, lvpos);
return vec3(uvShadow, lvpos.z);
}`)}var f=class extends s{constructor(a,o){super(a,"sampler2DShadow",0,(r,t)=>r.bindTexture(a,o(t)))}};export{v as a,V as b,Z as c,f as d};
