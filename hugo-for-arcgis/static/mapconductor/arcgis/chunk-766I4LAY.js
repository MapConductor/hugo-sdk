import{a as t}from"./chunk-3TB76LGV.js";function o(a,e){switch(e.output){case 5:case 6:case 7:case 8:a.fragment.code.add(t`void outputDepth(float _linearDepth){
const float slope_scale = 2.0;
const float bias = 20.0 * .000015259;
float m = max(abs(dFdx(_linearDepth)), abs(dFdy(_linearDepth)));
gl_FragDepth = _linearDepth + slope_scale * m + bias;
}`)}}export{o as a};
