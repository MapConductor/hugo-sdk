import{a as x}from"./chunk-5H7CYKVQ.js";import{b as i,d as u,e as $}from"./chunk-6FRQOP6Q.js";import{a as s,b as d}from"./chunk-AKLJXMQT.js";import{g as m}from"./chunk-Y32C6C5G.js";import"./chunk-XIX3DG6L.js";import"./chunk-6Y5O2ITR.js";import"./chunk-67YVG46W.js";import"./chunk-XTIYD6ZM.js";import"./chunk-TGJH27MY.js";import"./chunk-3GD6RJRP.js";import"./chunk-C6GS3W7S.js";import"./chunk-AOSMSGXJ.js";import"./chunk-RNEQDW32.js";import"./chunk-DOA3Y73Y.js";import"./chunk-7XNGZQNE.js";import"./chunk-A7CYEUHN.js";function b(t){let{options:e,value:o}=t;return typeof e[o]=="number"}function c(t){let e="";for(let o in t){let r=t[o];if(typeof r=="boolean")r&&(e+=`#define ${o}
`);else if(typeof r=="number")e+=`#define ${o} ${r.toFixed()}
`;else if(typeof r=="object")if(b(r)){let{value:f,options:n,namespace:a}=r,p=a?`${a}_`:"";for(let l in n)e+=`#define ${p}${l} ${n[l].toFixed()}
`;e+=`#define ${o} ${p}${f}
`}else{let f=r.options,n=0;for(let a in f)e+=`#define ${f[a]} ${(n++).toFixed()}
`;e+=`#define ${o} ${f[r.value]}
`}}return e}function g(t,e,o,r=""){return new i(t,r+e.vertexShader,r+e.fragmentShader,o)}export{s as BufferObject,i as DisposableProgram,$ as FramebufferObject,x as ProgramCache,u as Renderbuffer,m as Texture,d as VertexArrayObject,g as createProgram,c as glslifyDefineMap};
