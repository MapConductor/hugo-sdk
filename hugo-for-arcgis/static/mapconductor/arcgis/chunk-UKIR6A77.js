import{a as c}from"./chunk-YCOXPAMP.js";import{b as s,d as l}from"./chunk-Q5FTDFC6.js";import{a as u}from"./chunk-S7RLYPRD.js";import{a as n}from"./chunk-ARWYQ3SF.js";import{a as d}from"./chunk-UFVR4UFU.js";import{a as i}from"./chunk-AWPBUZDX.js";import{a as r}from"./chunk-3TB76LGV.js";function v(){let t=new u;t.attributes.add("position","vec2"),t.varyings.add("worldRay","vec3");let{vertex:o,fragment:a}=t;return o.uniforms.add(l,s),o.main.add(r`vec3 posViewNear = (inverseProjectionMatrix * vec4(position, -1.0, 1.0)).xyz;
worldRay = (inverseViewMatrix * vec4(posViewNear, 0.0)).xyz;
gl_Position = vec4(position, 1.0, 1.0);`),a.uniforms.add(new c("inverseModelMatrix",e=>e.inverseModelMatrix),new d("bandTexture",e=>e.bandTexture),new i("heightAboveSeaLevelSquared",e=>e.heightAboveSeaLevelSquared),new i("radiusCloseToGround",e=>e.radiusCloseToGround),new i("radiusBrightnessTransitionEnd",e=>e.radiusBrightnessTransitionEnd)),a.constants.add("bandInner","float",b).constants.add("bandOuter","float",m).constants.add("brightness","float",f).constants.add("brightnessCloseToGround","float",p),a.include(n),a.code.add(r`vec2 wrapBandUv(vec2 uv) {
return vec2(fract(uv.x), clamp(uv.y, 0.0, 1.0));
}`),a.code.add(r`vec3 equatorialToGalactic(vec3 dir) {
return vec3(
dot(dir, vec3(-0.0548755604, -0.8734370902, -0.4838350155)),
dot(dir, vec3( 0.4941094279, -0.4448296300,  0.7469822445)),
dot(dir, vec3(-0.8676661490, -0.1980763734,  0.4559837762))
);
}`),a.main.add(r`
    vec3 worldDir = normalize(worldRay);
    vec3 celestialDir = normalize((inverseModelMatrix * vec4(worldDir, 0.0)).xyz);
    vec3 equatorialDir = vec3(-celestialDir.xy, celestialDir.z);
    vec3 galacticDir = normalize(equatorialToGalactic(equatorialDir));

    float b = asin(clamp(galacticDir.z, -1.0, 1.0));
    float absB = abs(b);
    float l = atan(galacticDir.y, galacticDir.x);

    float bandMask = 1.0 - smoothstep(bandInner, bandOuter, absB);

    if (bandMask == 0.0) {
      discard;
    }

    // The band texture is parameterized by galactic longitude and by latitude remapped from the
    // cropped [-bandOuter, +bandOuter] interval into [0, 1].
    vec2 bandUv = vec2(fract(l / ${r.float(2*Math.PI)} + 0.5), clamp((b + bandOuter) / (2.0 * bandOuter), 0.0, 1.0));
    vec4 bandTexture = texture(bandTexture, wrapBandUv(bandUv));
    vec3 bandColor = linearizeGamma(bandTexture.rgb);

    // The Milky Way is a prominent feature in globe view, but we reduce brightness close to ground because it should not
    // be a dominant feature in these views.
    float brightnessOverground = mix(brightnessCloseToGround, brightness, smoothstep(radiusCloseToGround, radiusBrightnessTransitionEnd, heightAboveSeaLevelSquared));
    vec3 deepSkyColor = bandColor * brightnessOverground;
    fragColor = vec4(delinearizeGamma(deepSkyColor), bandTexture.a * bandMask);
  `),t}var b=2*Math.PI/180,m=36*Math.PI/180,f=1,p=.5,D=Object.freeze(Object.defineProperty({__proto__:null,build:v},Symbol.toStringTag,{value:"Module"}));export{v as a,D as b};
