import{a as s,c}from"./chunk-VTKGTUUL.js";import{a as n}from"./chunk-SNTEJV2X.js";import{a as f}from"./chunk-ELTNJPSM.js";import{a as t}from"./chunk-3TB76LGV.js";import{a as o}from"./chunk-LNAMPR4P.js";import{b as l}from"./chunk-DG6JIRNX.js";import{a as i}from"./chunk-3KHMULED.js";var d=class{constructor(e){this.screenLength=i(e.screenLength),this.minWorldLength=e.minWorldLength??0,this.maxWorldLength=e.maxWorldLength??1/0}};function W(a,e){let r=a.vertex;e.hasVerticalOffset?(h(r),e.hasScreenSizePerspective&&(a.include(s),c(r),f(a.vertex,e)),r.code.add(t`
      vec3 calculateVerticalOffset(vec3 worldPos, vec3 localOrigin) {
        float viewDistance = length((view * vec4(worldPos, 1.0)).xyz);
        ${e.spherical?t`vec3 worldNormal = normalize(worldPos + localOrigin);`:t`vec3 worldNormal = vec3(0.0, 0.0, 1.0);`}
        ${e.hasScreenSizePerspective?t`
            float cosAngle = dot(worldNormal, normalize(worldPos - cameraPosition));
            float verticalOffsetScreenHeight = screenSizePerspectiveScaleFloat(verticalOffset.x, abs(cosAngle), viewDistance, screenSizePerspectiveAlignment);`:t`
            float verticalOffsetScreenHeight = verticalOffset.x;`}
        // Screen sized offset in world space, used for example for line callouts
        float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * viewDistance, verticalOffset.z, verticalOffset.w);
        return worldNormal * worldOffset;
      }

      vec3 addVerticalOffset(vec3 worldPos, vec3 localOrigin) {
        return worldPos + calculateVerticalOffset(worldPos, localOrigin);
      }
    `)):r.code.add(t`vec3 addVerticalOffset(vec3 worldPos, vec3 localOrigin) { return worldPos; }`)}var p=o();function h(a){a.uniforms.add(new n("verticalOffset",(e,r)=>{let{minWorldLength:m,maxWorldLength:v,screenLength:O}=e.verticalOffset,g=Math.tan(.5*r.camera.fovY)/(r.camera.fullViewport[3]*.5),w=r.camera.pixelRatio||1;return l(p,O*w,g,m,v)}))}export{d as a,W as b,h as c};
