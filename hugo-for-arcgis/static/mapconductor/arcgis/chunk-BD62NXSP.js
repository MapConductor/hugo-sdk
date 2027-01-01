import{a as O}from"./chunk-XQ4I5IUD.js";import{a as A}from"./chunk-E7L67THM.js";import{a as I,b as M}from"./chunk-KNO6R4L3.js";import{a as P}from"./chunk-6IQ4PC4M.js";import{a as D}from"./chunk-CSHXCJ3L.js";import{a as b}from"./chunk-DOY5YOWM.js";import{a as u}from"./chunk-XW2TUNVX.js";import{a as z}from"./chunk-ZS7V4QV6.js";import{a as s}from"./chunk-3TB76LGV.js";import{c as F}from"./chunk-XIP5CAEV.js";import{g as l}from"./chunk-DO2NYOQI.js";import{N as c,R as a,S as d}from"./chunk-CWSIIVP4.js";import{a as r}from"./chunk-BJBJFRYX.js";import{a as T}from"./chunk-ARRCN5K3.js";import{i as y}from"./chunk-HIZDTUJO.js";var f,v=class extends l{static{f=this}constructor(t){super(t),this.type="rainy",this.cloudCover=.5,this.precipitation=.5}clone(){return new f({cloudCover:this.cloudCover,precipitation:this.precipitation})}get scattering(){return y(f.minScattering,f.maxScattering,this.precipitation**3)}static{this.minScattering=4e-6}static{this.maxScattering=2e-4}};r([c({rainy:"rainy"}),a({json:{write:{isRequired:!0}}})],v.prototype,"type",void 0),r([a({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],v.prototype,"cloudCover",void 0),r([a({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],v.prototype,"precipitation",void 0),v=f=r([d("esri.views.3d.environment.RainyWeather")],v);var n=v;var m=class{constructor(i,e,o,x,W,q,G,J,V=.5){this.coverage=i,this.density=e,this.absorption=o,this.cloudSize=x,this.detailSize=W,this.smoothness=q,this.cloudHeight=G,this.raymarchingSteps=J,this.median=V}},g={sunny:new m([0,.6],[.03,.03],[0,0],[.9,.9],[.8,.8],[.7,.7],[.05,.05],0),cloudy:new m([.3,.65],[.2,.4],[0,0],[.85,.85],[.75,.75],[.3,.4],[1,1],2,.6),rainy:new m([.6,.8],[.5,.8],[.1,.5],[.9,.9],[.75,.75],[.5,.5],[1,1],2,.4),snowy:new m([.25,.75],[.3,.3],[0,0],[.95,.95],[.7,.7],[.69,.75],[.3,1],1,.65),foggy:new m([.8,.8],[.5,.5],[0,0],[.95,.95],[.9,.9],[.55,.55],[.3,.3],0)};g.default=g.sunny;var j=g.cloudy.coverage[0]/g.rainy.coverage[0];var R,h=R=class extends l{constructor(t){super(t),this.type="cloudy",this.cloudCover=.5}clone(){return new R({cloudCover:this.cloudCover})}get scattering(){return y(n.minScattering,n.maxScattering,this.cloudCover)*j}};r([c({cloudy:"cloudy"}),a({json:{write:{isRequired:!0}}})],h.prototype,"type",void 0),r([a({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],h.prototype,"cloudCover",void 0),h=R=r([d("esri.views.3d.environment.CloudyWeather")],h);var k=h;var S,p=S=class extends l{constructor(t){super(t),this.type="snowy",this.cloudCover=.5,this.precipitation=.5,this.snowCover="disabled"}clone(){return new S({cloudCover:this.cloudCover,precipitation:this.precipitation,snowCover:this.snowCover})}get scattering(){return y(n.minScattering,n.maxScattering,this.precipitation**3)}};r([c({snowy:"snowy"}),a({json:{write:{isRequired:!0}}})],p.prototype,"type",void 0),r([a({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],p.prototype,"cloudCover",void 0),r([a({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],p.prototype,"precipitation",void 0),r([a({type:["enabled","disabled"],nonNullable:!0,json:{write:!0}})],p.prototype,"snowCover",void 0),p=S=r([d("esri.views.3d.environment.SnowyWeather")],p);var B=p;var N,C=N=class extends l{constructor(t){super(t),this.type="sunny",this.cloudCover=.5}clone(){return new N({cloudCover:this.cloudCover})}get scattering(){return n.minScattering*(this.cloudCover+.5)}};r([c({sunny:"sunny"}),a({json:{write:{isRequired:!0}}})],C.prototype,"type",void 0),r([a({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],C.prototype,"cloudCover",void 0),C=N=r([d("esri.views.3d.environment.SunnyWeather")],C);var L=C;var H={key:"type",base:L,typeMap:{sunny:L,cloudy:k,rainy:n,snowy:B,foggy:O}},E=Object.keys(H.typeMap);function Io(t,i){return E.includes(t)?!0:(i.error(`"${t}" is not a valid weather type`),!1)}var Mo=1e4,_=1e5;function U(t){t.fragment.uniforms.add(new u("cloudAbsorption",i=>i.clouds.absorption),new u("cloudCoverage",i=>i.clouds.coverage)).code.add(s`vec4 lookupCloudsFromTextureArray(sampler2DArray cubeMap, vec3 rayDir) {
int faceIndex;
vec2 uv;
if(rayDir.z <= 0.0) {
float hazeFactor = smoothstep(-0.01, mix(0.0, 0.075, cloudCoverage), abs(dot(rayDir, vec3(0, 0, 1))));
float shading = clamp(1.0 - cloudAbsorption, 0.6, 1.0) * (1.0 - hazeFactor);
float totalTransmittance = hazeFactor;
return vec4(shading, totalTransmittance, shading, totalTransmittance);
}
if (abs(rayDir.x) >= abs(rayDir.y) && abs(rayDir.x) >= abs(rayDir.z)) {
if(rayDir.x > 0.0) {
faceIndex = 0;
uv = rayDir.yz / rayDir.x;
uv = vec2(-uv.x, uv.y);
} else {
faceIndex = 1;
uv = rayDir.yz / rayDir.x;
uv = vec2(-uv.x, -uv.y);
}
} else if (abs(rayDir.y) >= abs(rayDir.x) && abs(rayDir.y) >= abs(rayDir.z)) {
if(rayDir.y > 0.0) {
faceIndex = 2;
uv = rayDir.xz / rayDir.y;
} else {
faceIndex = 3;
uv = rayDir.xz / rayDir.y;
uv = vec2(uv.x, -uv.y);
}
} else {
if(rayDir.y < 0.0) {
faceIndex = 4;
uv = rayDir.xy / rayDir.z;
uv = vec2(uv.x, -uv.y);
} else {
faceIndex = 5;
uv = rayDir.xy / rayDir.z;
uv = vec2(uv.x, -uv.y);
}
}
uv = 0.5 * (uv + 1.0);
if(faceIndex != 5) {
uv.y = uv.y - 0.5;
}
uv.y = uv.y * 2.0;
vec4 s = texture(cubeMap, vec3(uv, float(faceIndex)));
return s;
}`)}var w=class extends z{constructor(i,e){super(i,"sampler2DArray",0,(o,x)=>o.bindTexture(i,e(x)))}};function Zo(t,i){let e=t.fragment;e.constants.add("radiusCloudsSquared","float",$).code.add(s`vec3 intersectWithCloudLayer(vec3 dir, vec3 cameraPosition, vec3 spherePos) {
float B = 2.0 * dot(cameraPosition, dir);
float C = dot(cameraPosition, cameraPosition) - radiusCloudsSquared;
float det = B * B - 4.0 * C;
float pointIntDist = max(0.0, 0.5 *(-B + sqrt(det)));
return (cameraPosition + dir * pointIntDist) - spherePos;
}`),e.uniforms.add(new u("radiusCurvatureCorrection",({clouds:o})=>o.parallax.radiusCurvatureCorrection)).code.add(s`vec3 correctForPlanetCurvature(vec3 dir) {
dir.z = dir.z * (1.0 - radiusCurvatureCorrection) + radiusCurvatureCorrection;
return dir;
}`),e.code.add(s`vec3 rotateDirectionToAnchorPoint(mat4 rotMat, vec3 inVec) {
return (rotMat * vec4(inVec, 0.0)).xyz;
}`),e.include(A,i),e.constants.add("RIM_COLOR","vec3",F(.28,.175,.035)),e.constants.add("sunsetTransitionFactor","float",.3),e.constants.add("rimScattering","float",140),e.constants.add("backlightFactor","float",.2),e.constants.add("backlightScattering","float",10),e.constants.add("backlightTransition","float",.3),e.uniforms.add(I,M).code.add(s`vec3 calculateCloudColor(vec3 cameraPosition, vec3 worldSpaceRay, vec4 clouds) {
float upDotLight = dot(cameraPosition, mainLightDirection);
float dirDotLight = max(dot(worldSpaceRay, mainLightDirection), 0.0);
float sunsetTransition = clamp(pow(max(upDotLight, 0.0), sunsetTransitionFactor), 0.0, 1.0);
vec3 ambientLight = calculateAmbientIrradiance(cameraPosition);
vec3 combinedLight = clamp((mainLightIntensity + ambientLight )/PI, vec3(0.0), vec3(1.0));
vec3 baseCloudColor = pow(combinedLight * pow(clouds.xyz, vec3(GAMMA)), vec3(INV_GAMMA));
float scatteringMod = max(clouds.a < 0.5 ? clouds.a / 0.5 : - clouds.a / 0.5 + 2.0, 0.0);
float rimLightIntensity = 0.5 + 0.5 * pow(max(upDotLight, 0.0), 0.35);
vec3 directSunScattering = RIM_COLOR * rimLightIntensity * (pow(dirDotLight, rimScattering)) * scatteringMod;
float additionalLight = backlightFactor * pow(dirDotLight, backlightScattering) * (1. - pow(sunsetTransition, backlightTransition)) ;
return vec3(baseCloudColor * (1.0 + additionalLight) + directSunScattering);
}`),t.include(U),e.uniforms.add(new P("readChannelsRG",o=>o.clouds.readChannels===0),new w("cubeMap",o=>o.clouds.data?.cubeMap?.colorTexture)).code.add(s`vec4 sampleCloud(vec3 rayDir, bool readOtherChannel) {
vec4 s = lookupCloudsFromTextureArray(cubeMap, rayDir);
bool readRG = readChannelsRG ^^ readOtherChannel;
s = readRG ? vec4(vec3(s.r), s.g) : vec4(vec3(s.b), s.a);
return length(s) == 0.0 ? vec4(s.rgb, 1.0) : s;
}`),e.uniforms.add(new D("anchorPoint",o=>o.clouds.parallax.anchorPoint),new D("anchorPointNew",o=>o.clouds.parallaxNew.anchorPoint),new b("rotationClouds",o=>o.clouds.parallax.transform),new b("rotationCloudsNew",o=>o.clouds.parallaxNew.transform),new u("cloudsOpacity",o=>o.clouds.opacity),new u("fadeFactor",o=>o.clouds.fadeFactor),new P("crossFade",o=>o.clouds.fadeState===3)).code.add(s`vec4 renderClouds(vec3 worldRay, vec3 cameraPosition) {
vec3 intersectionPoint = intersectWithCloudLayer(worldRay, cameraPosition, anchorPoint);
vec3 worldRayRotated = rotateDirectionToAnchorPoint(rotationClouds, normalize(intersectionPoint));
vec3 worldRayRotatedCorrected = correctForPlanetCurvature(worldRayRotated);
vec4 cloudData = sampleCloud(worldRayRotatedCorrected, crossFade);
vec3 cameraPositionN = normalize(cameraPosition);
vec4 cloudColor = vec4(calculateCloudColor(cameraPositionN, worldRay, cloudData), cloudData.a);
if(crossFade) {
intersectionPoint = intersectWithCloudLayer(worldRay, cameraPosition, anchorPointNew);
worldRayRotated = rotateDirectionToAnchorPoint(rotationCloudsNew, normalize(intersectionPoint));
worldRayRotatedCorrected = correctForPlanetCurvature(worldRayRotated);
cloudData = sampleCloud(worldRayRotatedCorrected, false);
vec4 cloudColorNew = vec4(calculateCloudColor(cameraPositionN, worldRay, cloudData), cloudData.a);
cloudColor = mix(cloudColor, cloudColorNew, fadeFactor);
}
float totalTransmittance = length(cloudColor.rgb) == 0.0 ?
1.0 :
clamp(cloudColor.a * cloudsOpacity + (1.0 - cloudsOpacity), 0.0 , 1.0);
return vec4(cloudColor.rgb, totalTransmittance);
}`)}var $=(T.radius+_)**2;export{g as a,L as b,H as c,Io as d,Mo as e,Zo as f};
