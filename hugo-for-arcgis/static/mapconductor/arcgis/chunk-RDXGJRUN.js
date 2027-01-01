import{a as w}from"./chunk-KNO6R4L3.js";import{a as x}from"./chunk-TMICADDS.js";import{a as C}from"./chunk-CSHXCJ3L.js";import{a as g,c as v}from"./chunk-Q5FTDFC6.js";import{a as F}from"./chunk-RGKZSY4H.js";import{a as P}from"./chunk-S7RLYPRD.js";import{a as l}from"./chunk-VAX6CDPD.js";import{a as u}from"./chunk-V2KMZWAI.js";import{a as h}from"./chunk-UFVR4UFU.js";import{a as m}from"./chunk-AWPBUZDX.js";import{a as e}from"./chunk-3TB76LGV.js";import{a as p}from"./chunk-VLHUYQSL.js";import{a as s}from"./chunk-XIP5CAEV.js";var c=class extends u{constructor(){super(...arguments),this.texV=p(),this.altitudeFade=0,this.innerScale=0,this.undergroundFadeAlpha=0,this.silhouette=new d}},d=class{constructor(){this.center=s(),this.v1=s(),this.v2=s()}};function y(a){let t=new P,{vertex:r,fragment:n}=t;if(r.uniforms.add(w),a.geometry===2)t.attributes.add("position","vec2"),t.varyings.add("color","vec4"),r.uniforms.add(new C("cameraPosition",i=>i.camera.eye),new m("undergroundFadeAlpha",i=>i.undergroundFadeAlpha)),r.main.add(e`float ndotl = dot(normalize(cameraPosition), mainLightDirection);
float lighting = max(0.0, smoothstep(-1.0, 0.8, 2.0 * ndotl));
color = vec4(vec3(lighting), undergroundFadeAlpha);
gl_Position = vec4(position.xy, 1.0, 1.0);`),n.main.add(e`fragColor = color;`);else{t.include(x),t.attributes.add("position","vec3"),t.varyings.add("vtc","vec2"),t.varyings.add("falloff","float");let i=a.geometry===1;r.uniforms.add(v,g),i||(t.varyings.add("innerFactor","float"),r.uniforms.add(new l("silCircleCenter",o=>o.silhouette.center),new l("silCircleV1",o=>o.silhouette.v1),new l("silCircleV2",o=>o.silhouette.v2),new F("texV",o=>o.texV),new m("innerScale",o=>o.innerScale)));let f=1/128;r.main.add(e`
      ${i?e`
      vec3 pos = position;
      float ndotl = mainLightDirection.z;
      vtc = vec2(0.0, position.z + 0.05);`:e`
      innerFactor = clamp(-position.z, 0.0, 1.0);
      float scale = position.y * (1.0 + innerFactor * innerScale);
      float phi = position.x * ${e.float(6.2831853*f)} + 1.0;
      vec3 pos =  (silCircleCenter + sin(phi) * silCircleV1 + cos(phi) * silCircleV2) * scale;
      float ndotl = dot(normalize(position.y > 0.0 ? pos: silCircleCenter), mainLightDirection);
      vtc.x = position.x  * ${e.float(f)};
      vtc.y = texV.x * (1.0 - position.z) + texV.y * position.z;
      `}
      falloff = max(0.0, smoothstep(-1.0, 0.8, 2.0 * ndotl));

		  gl_Position = transformPosition(proj, view, pos);
		  gl_Position.z = gl_Position.w; // project atmosphere onto the far plane
	  `),n.uniforms.add(new h("tex",o=>o.texture)),i||n.uniforms.add(new m("altitudeFade",o=>o.altitudeFade)),n.main.add(e`
			vec4 atmosphereColor = texture(tex, vtc) * falloff;
      ${i?e`fragColor = atmosphereColor;`:e`
              vec4 innerColor = vec4(atmosphereColor.rgb, 1.0 - altitudeFade);
              fragColor = mix(atmosphereColor, innerColor, smoothstep(0.0, 1.0, innerFactor));
            `}
    `)}return t}var B=Object.freeze(Object.defineProperty({__proto__:null,SilhouetteCircle:d,SimpleAtmospherePassParameters:c,build:y},Symbol.toStringTag,{value:"Module"}));export{c as a,d as b,y as c,B as d};
