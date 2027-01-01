import{a as r}from"./chunk-3TB76LGV.js";function n(i,a){let e=i.fragment;switch(a.doubleSidedMode){case 0:e.code.add("vec3 shadingNormal(vec3 normalView, vec3 viewDirection) { return normalize(normalView); }");break;case 1:e.code.add(r`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) {
return dot(normalView, viewDirection) > 0.0 ? normalize(-normalView) : normalize(normalView);
}`);break;case 2:e.code.add(r`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) {
return gl_FrontFacing ? normalize(normalView) : normalize(-normalView);
}`);break;default:a.doubleSidedMode;case 3:}}export{n as a};
