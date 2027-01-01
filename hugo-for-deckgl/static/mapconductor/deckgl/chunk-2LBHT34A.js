import{a as Te,b as qs}from"./chunk-4V2IQDGK.js";import{a as Ho,b as Xo}from"./chunk-UBBMDA2Q.js";import{h as sf}from"./chunk-WMYA5PRL.js";import{a as Ql,d as tf,e as ef,f as Le,g as $o,h as Lt,i as Zo,j as nf,k as of,l as ct,m as Gi,o as Xs,q as lt,r as Ko,s as rf}from"./chunk-2QB2SDR7.js";import{b as ti,c as ei,d as $s,e as Zs,g as tt,j as Jl,k as Hs,w as he}from"./chunk-BQZ7JTR6.js";import{a as Um,b as Ee,c as Vm}from"./chunk-OOJM4CTU.js";var sg=Um((kU,El)=>{"use strict";El.exports=Ps;El.exports.default=Ps;function Ps(i,t,e){e=e||2;var n=t&&t.length,o=n?t[0]*e:i.length,r=ng(i,0,o,e,!0),s=[];if(!r||r.next===r.prev)return s;var a,c,l,f,h,u,d;if(n&&(r=z1(i,t,r,e)),i.length>80*e){a=l=i[0],c=f=i[1];for(var p=e;p<o;p+=e)h=i[p],u=i[p+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>f&&(f=u);d=Math.max(l-a,f-c),d=d!==0?32767/d:0}return bo(r,s,e,a,c,d,0),s}function ng(i,t,e,n,o){var r,s;if(o===Sl(i,t,e,n)>0)for(r=t;r<e;r+=n)s=ig(r,i[r],i[r+1],s);else for(r=e-n;r>=t;r-=n)s=ig(r,i[r],i[r+1],s);return s&&ws(s,s.next)&&(Mo(s),s=s.next),s}function Xe(i,t){if(!i)return i;t||(t=i);var e=i,n;do if(n=!1,!e.steiner&&(ws(e,e.next)||Y(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,o,r,s){if(i){!s&&r&&U1(i,n,o,r);for(var a=i,c,l;i.prev!==i.next;){if(c=i.prev,l=i.next,r?R1(i,n,o,r):O1(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Mo(i),i=l.next,a=l.next;continue}if(i=l,i===a){s?s===1?(i=k1(Xe(i),t,e),bo(i,t,e,n,o,r,2)):s===2&&D1(i,t,e,n,o,r):bo(Xe(i),t,e,n,o,r,1);break}}}}function O1(i){var t=i.prev,e=i,n=i.next;if(Y(t,e,n)>=0)return!1;for(var o=t.x,r=e.x,s=n.x,a=t.y,c=e.y,l=n.y,f=o<r?o<s?o:s:r<s?r:s,h=a<c?a<l?a:l:c<l?c:l,u=o>r?o>s?o:s:r>s?r:s,d=a>c?a>l?a:l:c>l?c:l,p=n.next;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&Di(o,a,r,c,s,l,p.x,p.y)&&Y(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function R1(i,t,e,n){var o=i.prev,r=i,s=i.next;if(Y(o,r,s)>=0)return!1;for(var a=o.x,c=r.x,l=s.x,f=o.y,h=r.y,u=s.y,d=a<c?a<l?a:l:c<l?c:l,p=f<h?f<u?f:u:h<u?h:u,m=a>c?a>l?a:l:c>l?c:l,g=f>h?f>u?f:u:h>u?h:u,x=Cl(d,p,t,e,n),_=Cl(m,g,t,e,n),y=i.prevZ,v=i.nextZ;y&&y.z>=x&&v&&v.z<=_;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==o&&y!==s&&Di(a,f,c,h,l,u,y.x,y.y)&&Y(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==o&&v!==s&&Di(a,f,c,h,l,u,v.x,v.y)&&Y(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&y!==o&&y!==s&&Di(a,f,c,h,l,u,y.x,y.y)&&Y(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==o&&v!==s&&Di(a,f,c,h,l,u,v.x,v.y)&&Y(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function k1(i,t,e){var n=i;do{var o=n.prev,r=n.next.next;!ws(o,r)&&og(o,n,n.next,r)&&Co(o,r)&&Co(r,o)&&(t.push(o.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mo(n),Mo(n.next),n=i=r),n=n.next}while(n!==i);return Xe(n)}function D1(i,t,e,n,o,r){var s=i;do{for(var a=s.next.next;a!==s.prev;){if(s.i!==a.i&&W1(s,a)){var c=rg(s,a);s=Xe(s,s.next),c=Xe(c,c.next),bo(s,t,e,n,o,r,0),bo(c,t,e,n,o,r,0);return}a=a.next}s=s.next}while(s!==i)}function z1(i,t,e,n){var o=[],r,s,a,c,l;for(r=0,s=t.length;r<s;r++)a=t[r]*n,c=r<s-1?t[r+1]*n:i.length,l=ng(i,a,c,n,!1),l===l.next&&(l.steiner=!0),o.push(G1(l));for(o.sort(N1),r=0;r<o.length;r++)e=B1(o[r],e);return e}function N1(i,t){return i.x-t.x}function B1(i,t){var e=j1(i,t);if(!e)return t;var n=rg(e,i);return Xe(n,n.next),Xe(e,e.next)}function j1(i,t){var e=t,n=i.x,o=i.y,r=-1/0,s;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){var a=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(a<=n&&a>r&&(r=a,s=e.x<e.next.x?e:e.next,a===n))return s}e=e.next}while(e!==t);if(!s)return null;var c=s,l=s.x,f=s.y,h=1/0,u;e=s;do n>=e.x&&e.x>=l&&n!==e.x&&Di(o<f?n:r,o,l,f,o<f?r:n,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(n-e.x),Co(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&F1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==c);return s}function F1(i,t){return Y(i.prev,i,t.prev)<0&&Y(t.next,i,i.next)<0}function U1(i,t,e,n){var o=i;do o.z===0&&(o.z=Cl(o.x,o.y,t,e,n)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,V1(o)}function V1(i){var t,e,n,o,r,s,a,c,l=1;do{for(e=i,i=null,r=null,s=0;e;){for(s++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(o=e,e=e.nextZ,a--):(o=n,n=n.nextZ,c--),r?r.nextZ=o:i=o,o.prevZ=r,r=o;e=n}r.nextZ=null,l*=2}while(s>1);return i}function Cl(i,t,e,n,o){return i=(i-e)*o|0,t=(t-n)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G1(i){var t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Di(i,t,e,n,o,r,s,a){return(o-s)*(t-a)>=(i-s)*(r-a)&&(i-s)*(n-a)>=(e-s)*(t-a)&&(e-s)*(r-a)>=(o-s)*(n-a)}function W1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Y1(i,t)&&(Co(i,t)&&Co(t,i)&&q1(i,t)&&(Y(i.prev,i,t.prev)||Y(i,t.prev,t))||ws(i,t)&&Y(i.prev,i,i.next)>0&&Y(t.prev,t,t.next)>0)}function Y(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ws(i,t){return i.x===t.x&&i.y===t.y}function og(i,t,e,n){var o=_s(Y(i,t,e)),r=_s(Y(i,t,n)),s=_s(Y(e,n,i)),a=_s(Y(e,n,t));return!!(o!==r&&s!==a||o===0&&vs(i,e,t)||r===0&&vs(i,n,t)||s===0&&vs(e,i,n)||a===0&&vs(e,t,n))}function vs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _s(i){return i>0?1:i<0?-1:0}function Y1(i,t){var e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&og(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Co(i,t){return Y(i.prev,i,i.next)<0?Y(i,t,i.next)>=0&&Y(i,i.prev,t)>=0:Y(i,t,i.prev)<0||Y(i,i.next,t)<0}function q1(i,t){var e=i,n=!1,o=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&o<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rg(i,t){var e=new Ml(i.i,i.x,i.y),n=new Ml(t.i,t.x,t.y),o=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=o,o.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ig(i,t,e,n){var o=new Ml(i,t,e);return n?(o.next=n.next,o.prev=n,n.next.prev=o,n.next=o):(o.prev=o,o.next=o),o}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}Ps.deviation=function(i,t,e,n){var o=t&&t.length,r=o?t[0]*e:i.length,s=Math.abs(Sl(i,0,r,e));if(o)for(var a=0,c=t.length;a<c;a++){var l=t[a]*e,f=a<c-1?t[a+1]*e:i.length;s-=Math.abs(Sl(i,l,f,e))}var h=0;for(a=0;a<n.length;a+=3){var u=n[a]*e,d=n[a+1]*e,p=n[a+2]*e;h+=Math.abs((i[u]-i[p])*(i[d+1]-i[u+1])-(i[u]-i[d])*(i[p+1]-i[u+1]))}return s===0&&h===0?0:Math.abs((h-s)/s)};function Sl(i,t,e,n){for(var o=0,r=t,s=e-n;r<e;r+=n)o+=(i[s]-i[r])*(i[r+1]+i[s+1]),s=r;return o}Ps.flatten=function(i){for(var t=i[0][0].length,e={vertices:[],holes:[],dimensions:t},n=0,o=0;o<i.length;o++){for(var r=0;r<i[o].length;r++)for(var s=0;s<t;s++)e.vertices.push(i[o][r][s]);o>0&&(n+=i[o-1].length,e.holes.push(n))}return e}});import{createMapCameraPosition as KS}from"@mapconductor/js-sdk-core";import{cameraFromPaddedCenter as sM,cameraWithPaddedCenter as aM,PolygonTiler as cM,POLYGON_TILE_LAYER_ID as lM,polygonTileRasterLayerState as fM,POLYLINE_TILE_LAYER_ID as hM,polylineTileRasterLayerState as uM,CIRCLE_TILE_LAYER_ID as dM,circleTileRasterLayerState as pM}from"@mapconductor/js-sdk-core";import{BaseMapViewController as gM,MapUISettingsDiagnostics as Cm,buildVisibleRegion as mM,isEmptyCameraRestriction as yM}from"@mapconductor/js-sdk-core";function ue(i,t){if(!i)throw new Error(t||"loader assertion failed.")}var jt={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document},Gm=jt.self||jt.window||jt.global||{},Wm=jt.window||jt.self||jt.global||{},Ym=jt.global||jt.self||jt.window||{},qm=jt.document||{};var Ae=!!(typeof process!="object"||String(process)!=="[object process]"||process.browser);var af=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version),$m=af&&parseFloat(af[1])||0;var Ks="4.5.5",Zm=Ks[0]>="0"&&Ks[0]<="9"?`v${Ks}`:"";function Hm(){let i=new ti({id:"loaders.gl"});return globalThis.loaders||={},globalThis.loaders.log=i,globalThis.loaders.version=Zm,globalThis.probe||={},globalThis.probe.loaders=i,i}var Js=Hm();var Xm=i=>typeof i=="boolean",Ft=i=>typeof i=="function",Ut=i=>i!==null&&typeof i=="object",Jo=i=>Ut(i)&&i.constructor==={}.constructor;var Qs=i=>typeof SharedArrayBuffer<"u"&&i instanceof SharedArrayBuffer,ii=i=>Ut(i)&&typeof i.byteLength=="number"&&typeof i.slice=="function";var ta=i=>!!i&&Ft(i[Symbol.iterator]),ea=i=>!!i&&Ft(i[Symbol.asyncIterator]);var vt=i=>typeof Response<"u"&&i instanceof Response||Ut(i)&&Ft(i.arrayBuffer)&&Ft(i.text)&&Ft(i.json);var _t=i=>typeof Blob<"u"&&i instanceof Blob;var cf=i=>typeof ReadableStream<"u"&&i instanceof ReadableStream||Ut(i)&&Ft(i.tee)&&Ft(i.cancel)&&Ft(i.getReader);var lf=i=>Ut(i)&&Ft(i.read)&&Ft(i.pipe)&&Xm(i.readable),Wi=i=>cf(i)||lf(i);function ia(i,t){return ff(i||{},t)}function ff(i,t,e=0){if(e>3)return t;let n={...i};for(let[o,r]of Object.entries(t))r&&typeof r=="object"&&!Array.isArray(r)?n[o]=ff(n[o]||{},t[o],e+1):n[o]=t[o];return n}var hf="latest";function Km(){return globalThis._loadersgl_?.version||(globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.5.5"),globalThis._loadersgl_.version}var uf=Km();function ot(i,t){if(!i)throw new Error(t||"loaders.gl assertion failed.")}var Vt={self:typeof self<"u"&&self,window:typeof window<"u"&&window,global:typeof global<"u"&&global,document:typeof document<"u"&&document},cE=Vt.self||Vt.window||Vt.global||{},lE=Vt.window||Vt.self||Vt.global||{},fE=Vt.global||Vt.self||Vt.window||{},hE=Vt.document||{};var bt=typeof process!="object"||String(process)!=="[object process]"||process.browser;var pf=typeof window<"u"&&typeof window.orientation<"u",df=typeof process<"u"&&process.version&&/v([0-9]*)/.exec(process.version),uE=df&&parseFloat(df[1])||0;var Yi=class{name;workerThread;isRunning=!0;result;_resolve=()=>{};_reject=()=>{};constructor(t,e){this.name=t,this.workerThread=e,this.result=new Promise((n,o)=>{this._resolve=n,this._reject=o})}postMessage(t,e){this.workerThread.postMessage({source:"loaders.gl",type:t,payload:e})}done(t){ot(this.isRunning),this.isRunning=!1,this._resolve(t)}error(t){ot(this.isRunning),this.isRunning=!1,this._reject(t)}};var ni=class{terminate(){}};var na=new Map;function gf(i){ot(i.source&&!i.url||!i.source&&i.url);let t=na.get(i.source||i.url);return t||(i.url&&(t=Jm(i.url),na.set(i.url,t)),i.source&&(t=mf(i.source),na.set(i.source,t))),ot(t),t}function Jm(i){if(!i.startsWith("http"))return i;let t=Qm(i);return mf(t)}function mf(i){let t=new Blob([i],{type:"application/javascript"});return URL.createObjectURL(t)}function Qm(i){return`try {
  importScripts('${i}');
} catch (error) {
  console.error(error);
  throw error;
}`}function oa(i,t=!0,e){let n=e||new Set;if(i){if(yf(i))n.add(i);else if(yf(i.buffer))n.add(i.buffer);else if(!ArrayBuffer.isView(i)){if(t&&typeof i=="object")for(let o in i)oa(i[o],t,n)}}return e===void 0?Array.from(n):[]}function yf(i){return i?i instanceof ArrayBuffer||typeof MessagePort<"u"&&i instanceof MessagePort||typeof ImageBitmap<"u"&&i instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas:!1}var ra=()=>{},de=class{name;source;url;terminated=!1;worker;onMessage;onError;_loadableURL="";static isSupported(){return typeof Worker<"u"&&bt||typeof ni<"u"&&!bt}constructor(t){let{name:e,source:n,url:o}=t;ot(n||o),this.name=e,this.source=n,this.url=o,this.onMessage=ra,this.onError=r=>console.log(r),this.worker=bt?this._createBrowserWorker():this._createNodeWorker()}destroy(){this.onMessage=ra,this.onError=ra,this.worker.terminate(),this.terminated=!0}get isRunning(){return!!this.onMessage}postMessage(t,e){e=e||oa(t),this.worker.postMessage(t,e)}_getErrorFromErrorEvent(t){let e="Failed to load ";return e+=`worker ${this.name} from ${this.url}. `,t.message&&(e+=`${t.message} in `),t.lineno&&(e+=`:${t.lineno}:${t.colno}`),new Error(e)}_createBrowserWorker(){this._loadableURL=gf({source:this.source,url:this.url});let t=new Worker(this._loadableURL,{name:this.name});return t.onmessage=e=>{e.data?this.onMessage(e.data):this.onError(new Error("No data received"))},t.onerror=e=>{this.onError(this._getErrorFromErrorEvent(e)),this.terminated=!0},t.onmessageerror=e=>console.error(e),t}_createNodeWorker(){let t;if(this.url){let n=this.url.includes(":/")||this.url.startsWith("/")?this.url:`./${this.url}`,o=this.url.endsWith(".ts")||this.url.endsWith(".mjs")?"module":"commonjs";t=new ni(n,{eval:!1,type:o})}else if(this.source)t=new ni(this.source,{eval:!0});else throw new Error("no worker");return t.on("message",e=>{this.onMessage(e)}),t.on("error",e=>{this.onError(e)}),t.on("exit",e=>{}),t}};var qi=class{name="unnamed";source;url;maxConcurrency=1;maxMobileConcurrency=1;onDebug=()=>{};reuseWorkers=!0;props={};jobQueue=[];idleQueue=[];count=0;isDestroyed=!1;static isSupported(){return de.isSupported()}constructor(t){this.source=t.source,this.url=t.url,this.setProps(t)}destroy(){this.idleQueue.forEach(t=>t.destroy()),this.isDestroyed=!0}setProps(t){this.props={...this.props,...t},t.name!==void 0&&(this.name=t.name),t.maxConcurrency!==void 0&&(this.maxConcurrency=t.maxConcurrency),t.maxMobileConcurrency!==void 0&&(this.maxMobileConcurrency=t.maxMobileConcurrency),t.reuseWorkers!==void 0&&(this.reuseWorkers=t.reuseWorkers),t.onDebug!==void 0&&(this.onDebug=t.onDebug)}async startJob(t,e=(o,r,s)=>o.done(s),n=(o,r)=>o.error(r)){let o=new Promise(r=>(this.jobQueue.push({name:t,onMessage:e,onError:n,onStart:r}),this));return this._startQueuedJob(),await o}async _startQueuedJob(){if(!this.jobQueue.length)return;let t=this._getAvailableWorker();if(!t)return;let e=this.jobQueue.shift();if(e){this.onDebug({message:"Starting job",name:e.name,workerThread:t,backlog:this.jobQueue.length});let n=new Yi(e.name,t);t.onMessage=o=>e.onMessage(n,o.type,o.payload),t.onError=o=>e.onError(n,o),e.onStart(n);try{await n.result}catch(o){console.error(`Worker exception: ${o}`)}finally{this.returnWorkerToQueue(t)}}}returnWorkerToQueue(t){!bt||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(t.destroy(),this.count--):this.idleQueue.push(t),this.isDestroyed||this._startQueuedJob()}_getAvailableWorker(){if(this.idleQueue.length>0)return this.idleQueue.shift()||null;if(this.count<this._getMaxConcurrency()){this.count++;let t=`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`;return new de({name:t,source:this.source,url:this.url})}return null}_getMaxConcurrency(){return pf?this.maxMobileConcurrency:this.maxConcurrency}};var ty={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}},Ie=class i{props;workerPools=new Map;static _workerFarm;static isSupported(){return de.isSupported()}static getWorkerFarm(t={}){return i._workerFarm=i._workerFarm||new i({}),i._workerFarm.setProps(t),i._workerFarm}constructor(t){this.props={...ty},this.setProps(t),this.workerPools=new Map}destroy(){for(let t of this.workerPools.values())t.destroy();this.workerPools=new Map}setProps(t){this.props={...this.props,...t};for(let e of this.workerPools.values())e.setProps(this._getWorkerPoolProps())}getWorkerPool(t){let{name:e,source:n,url:o}=t,r=this.workerPools.get(e);return r||(r=new qi({name:e,source:n,url:o}),r.setProps(this._getWorkerPoolProps()),this.workerPools.set(e,r)),r}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}};function sa(i,t={}){let e=t[i.id]||{},n=bt?i.workerFile||`${i.id}-worker.js`:`${i.id}-worker-node.js`,o=e.workerUrl;if(!o&&i.id==="compression"&&(o=t.workerUrl),(t._workerType||t?.core?._workerType)==="test"&&(bt?o=`modules/${i.module}/dist/${n}`:o=`modules/${i.module}/src/workers/${i.id}-worker-node.ts`),!o){let s=i.version;s==="latest"&&(s=hf);let a=s?`@${s}`:"";o=`https://unpkg.com/@loaders.gl/${i.module}${a}/dist/${n}`}return ot(o),o}function aa(i,t=uf){ot(i,"no worker provided");let e=i.version;return!(!t||!e)}function ca(i,t){if(!Ie.isSupported())return!1;let e=t?._nodeWorkers??t?.core?._nodeWorkers;if(!bt&&!e)return!1;let n=t?.worker??t?.core?.worker;return!!(i.worker&&n)}async function la(i,t,e,n,o){let r=i.id,s=sa(i,e),c=Ie.getWorkerFarm(e?.core).getWorkerPool({name:r,url:s});e=JSON.parse(JSON.stringify(e||{})),e._workerLoaderId=i.id,n=JSON.parse(JSON.stringify(n||{}));let l=await c.startJob("process-on-worker",ey.bind(null,o));return l.postMessage("process",{input:t,options:e,context:n}),await(await l.result).result}async function ey(i,t,e,n){switch(e){case"done":t.done(n);break;case"error":t.error(new Error(n.error));break;case"process":let{id:o,input:r,options:s}=n;try{let a=await i(r,s);t.postMessage("done",{id:o,result:a})}catch(a){let c=a instanceof Error?a.message:"unknown error";t.postMessage("error",{id:o,error:c})}break;default:console.warn(`parse-with-worker unknown message ${e}`)}}function fa(i,t,e){if(e=e||i.byteLength,i.byteLength<e||t.byteLength<e)return!1;let n=new Uint8Array(i),o=new Uint8Array(t);for(let r=0;r<n.length;++r)if(n[r]!==o[r])return!1;return!0}function ha(...i){return xf(i)}function xf(i){let t=i.map(r=>r instanceof ArrayBuffer?new Uint8Array(r):r),e=t.reduce((r,s)=>r+s.byteLength,0),n=new Uint8Array(e),o=0;for(let r of t)n.set(r,o),o+=r.byteLength;return n.buffer}async function ua(i){let t=[];for await(let e of i)t.push(iy(e));return ha(...t)}function iy(i){if(i instanceof ArrayBuffer)return i;if(ArrayBuffer.isView(i)){let{buffer:t,byteOffset:e,byteLength:n}=i;return vf(t,e,n)}return vf(i)}function vf(i,t=0,e=i.byteLength-t){let n=new Uint8Array(i,t,e),o=new Uint8Array(n.length);return o.set(n),o.buffer}var ny="Queued Requests",oy="Active Requests",ry="Cancelled Requests",sy="Queued Requests Ever",ay="Active Requests Ever",cy={id:"request-scheduler",throttleRequests:!0,maxRequests:6,debounceTime:0},oi=class{props;stats;activeRequestCount=0;requestQueue=[];requestMap=new Map;updateTimer=null;constructor(t={}){this.props={...cy,...t},this.stats=new ei({id:this.props.id}),this.stats.get(ny),this.stats.get(oy),this.stats.get(ry),this.stats.get(sy),this.stats.get(ay)}setProps(t){t.throttleRequests!==void 0&&(this.props.throttleRequests=t.throttleRequests),t.maxRequests!==void 0&&(this.props.maxRequests=t.maxRequests),t.debounceTime!==void 0&&(this.props.debounceTime=t.debounceTime)}scheduleRequest(t,e=()=>0){if(!this.props.throttleRequests)return Promise.resolve({done:()=>{}});if(this.requestMap.has(t))return this.requestMap.get(t);let n={handle:t,priority:0,getPriority:e},o=new Promise(r=>(n.resolve=r,n));return this.requestQueue.push(n),this.requestMap.set(t,o),this._issueNewRequests(),o}_issueRequest(t){let{handle:e,resolve:n}=t,o=!1,r=()=>{o||(o=!0,this.requestMap.delete(e),this.activeRequestCount--,this.updateTimer===null&&(this.updateTimer=setTimeout(()=>this._issueNewRequestsAsync(),0)))};return this.activeRequestCount++,n?n({done:r}):Promise.resolve({done:r})}_issueNewRequests(){this.updateTimer!==null&&clearTimeout(this.updateTimer),this.updateTimer=setTimeout(()=>this._issueNewRequestsAsync(),this.props.debounceTime)}_issueNewRequestsAsync(){this.updateTimer!==null&&clearTimeout(this.updateTimer),this.updateTimer=null;let t=Math.max(this.props.maxRequests-this.activeRequestCount,0);if(t!==0){this._updateAllRequests();for(let e=0;e<t;++e){let n=this.requestQueue.shift();n&&this._issueRequest(n)}}}_updateAllRequests(){let t=this.requestQueue;for(let e=0;e<t.length;++e){let n=t[e];this._updateRequest(n)||(t.splice(e,1),this.requestMap.delete(n.handle),e--)}t.sort((e,n)=>e.priority-n.priority)}_updateRequest(t){return t.priority=t.getPriority(t.handle),t.priority<0?(t.resolve(null),!1):!0}};var ly="",_f={};function da(i){for(let t in _f)if(i.startsWith(t)){let e=_f[t];i=i.replace(t,e)}return!i.startsWith("http://")&&!i.startsWith("https://")&&(i=`${ly}${i}`),i}function tr(i){return i&&typeof i=="object"&&i.isBuffer}function ri(i){if(tr(i))return i;if(i instanceof ArrayBuffer)return i;if(Qs(i))return Qo(i);if(ArrayBuffer.isView(i)){let t=i.buffer;return i.byteOffset===0&&i.byteLength===i.buffer.byteLength?t:t.slice(i.byteOffset,i.byteOffset+i.byteLength)}if(typeof i=="string"){let t=i;return new TextEncoder().encode(t).buffer}if(i&&typeof i=="object"&&i._toArrayBuffer)return i._toArrayBuffer();throw new Error("toArrayBuffer")}function $i(i){if(i instanceof ArrayBuffer)return i;if(Qs(i))return Qo(i);let{buffer:t,byteOffset:e,byteLength:n}=i;return t instanceof ArrayBuffer&&e===0&&n===t.byteLength?t:Qo(t,e,n)}function Qo(i,t=0,e=i.byteLength-t){let n=new Uint8Array(i,t,e),o=new Uint8Array(n.length);return o.set(n),o.buffer}function pa(i){return ArrayBuffer.isView(i)?i:new Uint8Array(i)}var Kt={};Ee(Kt,{dirname:()=>hy,filename:()=>fy,join:()=>uy,resolve:()=>dy});function Pf(){if(typeof process<"u"&&typeof process.cwd<"u")return process.cwd();let i=window.location?.pathname;return i?.slice(0,i.lastIndexOf("/")+1)||""}function fy(i){let t=i?i.lastIndexOf("/"):-1;return t>=0?i.substr(t+1):i}function hy(i){let t=i?i.lastIndexOf("/"):-1;return t>=0?i.substr(0,t):""}function uy(...i){return i=i.map((e,n)=>(n&&(e=e.replace(new RegExp("^/"),"")),n!==i.length-1&&(e=e.replace(new RegExp("/$"),"")),e)),i.join("/")}function dy(...i){let t=[];for(let r=0;r<i.length;r++)t[r]=i[r];let e="",n=!1,o;for(let r=t.length-1;r>=-1&&!n;r--){let s;r>=0?s=t[r]:(o===void 0&&(o=Pf()),s=o),s.length!==0&&(e=`${s}/${e}`,n=s.charCodeAt(0)===Zi)}return e=py(e,!n),n?`/${e}`:e.length>0?e:"."}var Zi=47,ga=46;function py(i,t){let e="",n=-1,o=0,r,s=!1;for(let a=0;a<=i.length;++a){if(a<i.length)r=i.charCodeAt(a);else{if(r===Zi)break;r=Zi}if(r===Zi){if(!(n===a-1||o===1))if(n!==a-1&&o===2){if(e.length<2||!s||e.charCodeAt(e.length-1)!==ga||e.charCodeAt(e.length-2)!==ga){if(e.length>2){let c=e.length-1,l=c;for(;l>=0&&e.charCodeAt(l)!==Zi;--l);if(l!==c){e=l===-1?"":e.slice(0,l),n=a,o=0,s=!1;continue}}else if(e.length===2||e.length===1){e="",n=a,o=0,s=!1;continue}}t&&(e.length>0?e+="/..":e="..",s=!0)}else{let c=i.slice(n+1,a);e.length>0?e+=`/${c}`:e=c,s=!1}n=a,o=0}else r===ga&&o!==-1?++o:o=-1}return e}var er=class extends Error{constructor(t,e){super(t),this.reason=e.reason,this.url=e.url,this.response=e.response}reason;url;response};var yy=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,xy=/^([-\w.]+\/[-\w.+]+)/;function ma(i,t){return i.toLowerCase()===t.toLowerCase()}function wf(i){let t=xy.exec(i);return t?t[1]:i}function ya(i){let t=yy.exec(i);return t?t[1]:""}var bf=/\?.*/;function Cf(i){let t=i.match(bf);return t&&t[0]}function pe(i){return i.replace(bf,"")}function Mf(i){if(i.length<50)return i;let t=i.slice(i.length-15);return`${i.substr(0,32)}...${t}`}function Oe(i){return vt(i)?i.url:_t(i)?("name"in i?i.name:"")||"":typeof i=="string"?i:""}function si(i){if(vt(i)){let t=i.headers.get("content-type")||"",e=pe(i.url);return wf(t)||ya(e)}return _t(i)?i.type||"":typeof i=="string"?ya(i):""}function Sf(i){return vt(i)?i.headers["content-length"]||-1:_t(i)?i.size:typeof i=="string"?i.length:i instanceof ArrayBuffer||ArrayBuffer.isView(i)?i.byteLength:-1}async function ir(i){if(vt(i))return i;let t={},e=Sf(i);e>=0&&(t["content-length"]=String(e));let n=Oe(i),o=si(i);o&&(t["content-type"]=o);let r=await _y(i);r&&(t["x-first-bytes"]=r),typeof i=="string"&&(i=new TextEncoder().encode(i));let s=new Response(i,{headers:t});return Object.defineProperty(s,"url",{value:n}),s}async function Ef(i){if(!i.ok)throw await vy(i)}async function vy(i){let t=Mf(i.url),e=`Failed to fetch resource (${i.status}) ${i.statusText}: ${t}`;e=e.length>100?`${e.slice(0,100)}...`:e;let n={reason:i.statusText,url:i.url,response:i};try{let o=i.headers.get("Content-Type");n.reason=!i.bodyUsed&&o?.includes("application/json")?await i.json():await i.text()}catch{}return new er(e,n)}async function _y(i){if(typeof i=="string")return`data:,${i.slice(0,5)}`;if(i instanceof Blob){let e=i.slice(0,5);return await new Promise(n=>{let o=new FileReader;o.onload=r=>n(r?.target?.result),o.readAsDataURL(e)})}if(i instanceof ArrayBuffer){let e=i.slice(0,5);return`data:base64,${Py(e)}`}return null}function Py(i){let t="",e=new Uint8Array(i);for(let n=0;n<e.byteLength;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function wy(i){return!by(i)&&!Cy(i)}function by(i){return i.startsWith("http:")||i.startsWith("https:")}function Cy(i){return i.startsWith("data:")}async function xa(i,t){if(typeof i=="string"){let e=da(i);return wy(e)&&globalThis.loaders?.fetchNode?globalThis.loaders?.fetchNode(e,t):await fetch(e,t)}return await ir(i)}var Hi=new ti({id:"loaders.gl"}),nr=class{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}},or=class{console;constructor(){this.console=console}log(...t){return this.console.log.bind(this.console,...t)}info(...t){return this.console.info.bind(this.console,...t)}warn(...t){return this.console.warn.bind(this.console,...t)}error(...t){return this.console.error.bind(this.console,...t)}};var rr={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new or,useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:Ae,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},Tf={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"};var va=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function _a(){globalThis.loaders=globalThis.loaders||{};let{loaders:i}=globalThis;return i._state||(i._state={}),i._state}function Pa(){let i=_a();return i.globalOptions=i.globalOptions||{...rr,core:{...rr.core}},Jt(i.globalOptions)}function If(i,t,e,n){return e=e||[],e=Array.isArray(e)?e:[e],My(i,e),Jt(Ey(t,i,n))}function Jt(i){let t=Ly(i);Of(t);for(let e of va)t.core&&t.core[e]!==void 0&&delete t[e];return t.core&&t.core._workerType!==void 0&&delete t._worker,t}function My(i,t){Lf(i,null,rr,Tf,t);for(let e of t){let n=i&&i[e.id]||{},o=e.options&&e.options[e.id]||{},r=e.deprecatedOptions&&e.deprecatedOptions[e.id]||{};Lf(n,e.id,o,r,t)}}function Lf(i,t,e,n,o){let r=t||"Top level",s=t?`${t}.`:"";for(let a in i){let c=!t&&Ut(i[a]),l=a==="baseUri"&&!t,f=a==="workerUrl"&&t;if(!(a in e)&&!l&&!f){if(a in n)Hi.level>0&&Hi.warn(`${r} loader option '${s}${a}' no longer supported, use '${n[a]}'`)();else if(!c&&Hi.level>0){let h=Sy(a,o);Hi.warn(`${r} loader option '${s}${a}' not recognized. ${h}`)()}}}}function Sy(i,t){let e=i.toLowerCase(),n="";for(let o of t)for(let r in o.options){if(i===r)return`Did you mean '${o.id}.${r}'?`;let s=r.toLowerCase();(e.startsWith(s)||s.startsWith(e))&&(n=n||`Did you mean '${o.id}.${r}'?`)}return n}function Ey(i,t,e){let n=i.options||{},o={...n};n.core&&(o.core={...n.core}),Of(o),o.core?.log===null&&(o.core={...o.core,log:new nr}),Af(o,Jt(Pa()));let r=Jt(t);return Af(o,r),Ty(o,e),Ay(o),o}function Af(i,t){for(let e in t)if(e in t){let n=t[e];Jo(n)&&Jo(i[e])?i[e]={...i[e],...t[e]}:i[e]=t[e]}}function Ty(i,t){if(!t)return;i.core?.baseUrl!==void 0||(i.core||={},i.core.baseUrl=Kt.dirname(pe(t)))}function Ly(i){let t={...i};return i.core&&(t.core={...i.core}),t}function Of(i){i.baseUri!==void 0&&(i.core||={},i.core.baseUrl===void 0&&(i.core.baseUrl=i.baseUri));for(let e of va)if(i[e]!==void 0){let o=i.core=i.core||{};o[e]===void 0&&(o[e]=i[e])}let t=i._worker;t!==void 0&&(i.core||={},i.core._workerType===void 0&&(i.core._workerType=t))}function Ay(i){let t=i.core;if(t)for(let e of va)t[e]!==void 0&&(i[e]=t[e])}function Xi(i){return i?(Array.isArray(i)&&(i=i[0]),Array.isArray(i?.extensions)):!1}function Ki(i){ue(i,"null loader"),ue(Xi(i),"invalid loader");let t;return Array.isArray(i)&&(t=i[1],i=i[0],i={...i,options:{...i.options,...t}}),(i?.parseTextSync||i?.parseText)&&(i.text=!0),i.text||(i.binary=!0),i}var Rf=()=>{let i=_a();return i.loaderRegistry=i.loaderRegistry||[],i.loaderRegistry};function wa(i){let t=Rf();i=Array.isArray(i)?i:[i];for(let e of i){let n=Ki(e);t.find(o=>n===o)||t.unshift(n)}}function kf(){return Rf()}var Iy=/\.([^.]+)$/;async function Nf(i,t=[],e,n){if(!Bf(i))return null;let o=Jt(e||{});if(o.core||={},i instanceof Response&&Df(i)){let s=await i.clone().text(),a=sr(s,t,{...o,core:{...o.core,nothrow:!0}},n);if(a)return a}let r=sr(i,t,{...o,core:{...o.core,nothrow:!0}},n);if(r)return r;if(_t(i)&&(i=await i.slice(0,10).arrayBuffer(),r=sr(i,t,o,n)),!r&&i instanceof Response&&Df(i)){let s=await i.clone().text();r=sr(s,t,o,n)}if(!r&&!o.core.nothrow)throw new Error(jf(i));return r}function Df(i){let t=si(i);return!!(t&&(t.startsWith("text/")||t==="application/json"||t.endsWith("+json")))}function sr(i,t=[],e,n){if(!Bf(i))return null;let o=Jt(e||{});if(o.core||={},t&&!Array.isArray(t))return Ki(t);let r=[];t&&(r=r.concat(t)),o.core.ignoreRegisteredLoaders||r.push(...kf()),Ry(r);let s=Oy(i,r,o,n);if(!s&&!o.core.nothrow)throw new Error(jf(i));return s}function Oy(i,t,e,n){let o=Oe(i),r=si(i),s=pe(o)||n?.url,a=null,c="";return e?.core?.mimeType&&(a=ba(t,e?.core?.mimeType),c=`match forced by supplied MIME type ${e?.core?.mimeType}`),a=a||ky(t,s),c=c||(a?`matched url ${s}`:""),a=a||ba(t,r),c=c||(a?`matched MIME type ${r}`:""),a=a||zy(t,i),c=c||(a?`matched initial data ${Ff(i)}`:""),e?.core?.fallbackMimeType&&(a=a||ba(t,e?.core?.fallbackMimeType),c=c||(a?`matched fallback MIME type ${r}`:"")),c&&Js.log(1,`selectLoader selected ${a?.name}: ${c}.`),a}function Bf(i){return!(i instanceof Response&&i.status===204)}function jf(i){let t=Oe(i),e=si(i),n="No valid loader found (";n+=t?`${Kt.filename(t)}, `:"no url provided, ",n+=`MIME type: ${e?`"${e}"`:"not provided"}, `;let o=i?Ff(i):"";return n+=o?` first bytes: "${o}"`:"first bytes: not available",n+=")",n}function Ry(i){for(let t of i)Ki(t)}function ky(i,t){let e=t&&Iy.exec(t),n=e&&e[1];return n?Dy(i,n):null}function Dy(i,t){t=t.toLowerCase();for(let e of i)for(let n of e.extensions)if(n.toLowerCase()===t)return e;return null}function ba(i,t){for(let e of i)if(e.mimeTypes?.some(n=>ma(t,n))||ma(t,`application/x.${e.id}`))return e;return null}function zy(i,t){if(!t)return null;for(let e of i)if(typeof t=="string"){if(Ny(t,e))return e}else if(ArrayBuffer.isView(t)){if(zf(t.buffer,t.byteOffset,e))return e}else if(t instanceof ArrayBuffer&&zf(t,0,e))return e;return null}function Ny(i,t){return t.testText?t.testText(i):(Array.isArray(t.tests)?t.tests:[t.tests]).some(n=>i.startsWith(n))}function zf(i,t,e){return(Array.isArray(e.tests)?e.tests:[e.tests]).some(o=>By(i,t,e,o))}function By(i,t,e,n){if(ii(n))return fa(n,i,n.byteLength);switch(typeof n){case"function":return n($i(i));case"string":let o=Ca(i,t,n.length);return n===o;default:return!1}}function Ff(i,t=5){return typeof i=="string"?i.slice(0,t):ArrayBuffer.isView(i)?Ca(i.buffer,i.byteOffset,t):i instanceof ArrayBuffer?Ca(i,0,t):""}function Ca(i,t,e){if(i.byteLength<t+e)return"";let n=new DataView(i),o="";for(let r=0;r<e;r++)o+=String.fromCharCode(n.getUint8(t+r));return o}var jy=256*1024;function*Uf(i,t){let e=t?.chunkSize||jy,n=0,o=new TextEncoder;for(;n<i.length;){let r=Math.min(i.length-n,e),s=i.slice(n,n+r);n+=r,yield $i(o.encode(s))}}function*Vf(i,t={}){let{chunkSize:e=262144}=t,n=0;for(;n<i.byteLength;){let o=Math.min(i.byteLength-n,e),r=new ArrayBuffer(o),s=new Uint8Array(i,n,o);new Uint8Array(r).set(s),n+=o,yield r}}async function*Gf(i,t){let e=t?.chunkSize||1048576,n=0;for(;n<i.size;){let o=n+e,r=await i.slice(n,o).arrayBuffer();n=o,yield r}}function Ma(i,t){return Ae?Fy(i,t):Uy(i,t)}async function*Fy(i,t){let e=i.getReader(),n;try{for(;;){let o=n||e.read();t?._streamReadAhead&&(n=e.read());let{done:r,value:s}=await o;if(r)return;yield ri(s)}}catch{e.releaseLock()}}async function*Uy(i,t){for await(let e of i)yield ri(e)}function Wf(i,t){if(typeof i=="string")return Uf(i,t);if(i instanceof ArrayBuffer)return Vf(i,t);if(_t(i))return Gf(i,t);if(Wi(i))return Ma(i,t);if(vt(i)){let e=i.body;if(!e)throw new Error("Readable stream not available on Response");return Ma(e,t)}throw new Error("makeIterator")}var Yf="Cannot convert supplied data type";function Vy(i,t,e){if(t.text&&typeof i=="string")return i;if(tr(i)&&(i=i.buffer),ii(i)){let n=pa(i);return t.text&&!t.binary?new TextDecoder("utf8").decode(n):ri(n)}throw new Error(Yf)}async function qf(i,t,e){if(typeof i=="string"||ii(i))return Vy(i,t,e);if(_t(i)&&(i=await ir(i)),vt(i))return await Ef(i),t.binary?await i.arrayBuffer():await i.text();if(Wi(i)&&(i=Wf(i,e)),ta(i)||ea(i))return ua(i);throw new Error(Yf)}function ar(i,t){let e=Pa(),n=i||e,o=n.fetch??n.core?.fetch;return typeof o=="function"?o:Ut(o)?r=>xa(r,o):t?.fetch?t?.fetch:xa}function $f(i,t,e){if(e)return e;let n={fetch:ar(t,i),...i};if(n.url){let o=pe(n.url);n.baseUrl=o,n.queryString=Cf(n.url),n.filename=Kt.filename(o),n.baseUrl=Kt.dirname(o)}return Array.isArray(n.loaders)||(n.loaders=null),n}function Zf(i,t){if(i&&!Array.isArray(i))return i;let e;if(i&&(e=Array.isArray(i)?i:[i]),t&&t.loaders){let n=Array.isArray(t.loaders)?t.loaders:[t.loaders];e=e?[...e,...n]:n}return e&&e.length?e:void 0}async function Ji(i,t,e,n){t&&!Array.isArray(t)&&!Xi(t)&&(n=void 0,e=t,t=void 0),i=await i,e=e||{};let o=Oe(i),s=Zf(t,n),a=await Nf(i,s,e);if(!a)return null;let c=If(e,a,s,o);return n=$f({url:o,_parse:Ji,loaders:s},c,n||null),await Gy(a,i,c,n)}async function Gy(i,t,e,n){if(aa(i),e=ia(i.options,e),vt(t)){let{ok:r,redirected:s,status:a,statusText:c,type:l,url:f}=t,h=Object.fromEntries(t.headers.entries());n.response={headers:h,ok:r,redirected:s,status:a,statusText:c,type:l,url:f}}t=await qf(t,i,e);let o=i;if(o.parseTextSync&&typeof t=="string")return o.parseTextSync(t,e,n);if(ca(i,e))return await la(i,t,e,n,Ji);if(o.parseText&&typeof t=="string")return await o.parseText(t,e,n);if(o.parse)return await o.parse(t,e,n);throw ot(!o.parseSync),new Error(`${i.id} loader - no parser found and worker is disabled`)}async function ge(i,t,e,n){let o,r;!Array.isArray(t)&&!Xi(t)?(o=[],r=t,n=void 0):(o=t,r=e);let s=ar(r),a=i;return typeof i=="string"&&(a=await s(i)),_t(i)&&(a=await s(i)),typeof i=="string"&&(Jt(r||{}).core?.baseUrl||(r={...r,core:{...r?.core,baseUrl:i}})),Array.isArray(o)?await Ji(a,o,r):await Ji(a,o,r)}var Hf="4.5.5";var Wy=globalThis.loaders?.parseImageNode,Sa=typeof Image<"u",Ea=typeof ImageBitmap<"u",Yy=!!Wy,Ta=Ae?!0:Yy;function Xf(i){switch(i){case"auto":return Ea||Sa||Ta;case"imagebitmap":return Ea;case"image":return Sa;case"data":return Ta;default:throw new Error(`@loaders.gl/images: image ${i} not supported in this environment`)}}function Kf(){if(Ea)return"imagebitmap";if(Sa)return"image";if(Ta)return"data";throw new Error("Install '@loaders.gl/polyfills' to parse images under Node.js")}function qy(i){let t=$y(i);if(!t)throw new Error("Not an image");return t}function Jf(i){switch(qy(i)){case"data":return i;case"image":case"imagebitmap":let t=document.createElement("canvas"),e=t.getContext("2d");if(!e)throw new Error("getImageData");return t.width=i.width,t.height=i.height,e.drawImage(i,0,0),e.getImageData(0,0,i.width,i.height);default:throw new Error("getImageData")}}function $y(i){return typeof ImageBitmap<"u"&&i instanceof ImageBitmap?"imagebitmap":typeof Image<"u"&&i instanceof Image?"image":i&&typeof i=="object"&&i.data&&i.width&&i.height?"data":null}var Zy=/^data:image\/svg\+xml/,Hy=/\.svg((\?|#).*)?$/;function cr(i){return i&&(Zy.test(i)||Hy.test(i))}function Qf(i,t){if(cr(t)){let n=new TextDecoder().decode(i);try{typeof unescape=="function"&&typeof encodeURIComponent=="function"&&(n=unescape(encodeURIComponent(n)))}catch(r){throw new Error(r.message)}return`data:image/svg+xml;base64,${btoa(n)}`}return La(i,t)}function La(i,t){if(cr(t))throw new Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(i)])}async function lr(i,t,e){let n=Qf(i,e),o=self.URL||self.webkitURL,r=typeof n!="string"&&o.createObjectURL(n);try{return await Xy(r||n,t)}finally{r&&o.revokeObjectURL(r)}}async function Xy(i,t){let e=new Image;return e.src=i,t.image&&t.image.decode&&e.decode?(await e.decode(),e):await new Promise((n,o)=>{try{e.onload=()=>n(e),e.onerror=r=>{let s=r instanceof Error?r.message:"error";o(new Error(s))}}catch(r){o(r)}})}var th=!0;async function eh(i,t,e){let n;cr(e)?n=await lr(i,t,e):n=La(i,e);let o=t&&t.imagebitmap;return await Ky(n,o)}async function Ky(i,t=null){if((Jy(t)||!th)&&(t=null),t)try{return await createImageBitmap(i,t)}catch(e){console.warn(e),th=!1}return await createImageBitmap(i)}function Jy(i){if(!i)return!0;for(let t in i)if(Object.prototype.hasOwnProperty.call(i,t))return!1;return!0}function ih(i){return!i0(i,"ftyp",4)||(i[8]&96)===0?null:Qy(i)}function Qy(i){switch(t0(i,8,12).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}function t0(i,t,e){return String.fromCharCode(...i.slice(t,e))}function e0(i){return[...i].map(t=>t.charCodeAt(0))}function i0(i,t,e=0){let n=e0(t);for(let o=0;o<n.length;++o)if(n[o]!==i[o+e])return!1;return!0}var Gt=!1,Qi=!0;function fr(i){let t=tn(i);return o0(t)||a0(t)||r0(t)||s0(t)||n0(t)}function n0(i){let t=new Uint8Array(i instanceof DataView?i.buffer:i),e=ih(t);return e?{mimeType:e.mimeType,width:0,height:0}:null}function o0(i){let t=tn(i);return t.byteLength>=24&&t.getUint32(0,Gt)===2303741511?{mimeType:"image/png",width:t.getUint32(16,Gt),height:t.getUint32(20,Gt)}:null}function r0(i){let t=tn(i);return t.byteLength>=10&&t.getUint32(0,Gt)===1195984440?{mimeType:"image/gif",width:t.getUint16(6,Qi),height:t.getUint16(8,Qi)}:null}function s0(i){let t=tn(i);return t.byteLength>=14&&t.getUint16(0,Gt)===16973&&t.getUint32(2,Qi)===t.byteLength?{mimeType:"image/bmp",width:t.getUint32(18,Qi),height:t.getUint32(22,Qi)}:null}function a0(i){let t=tn(i);if(!(t.byteLength>=3&&t.getUint16(0,Gt)===65496&&t.getUint8(2)===255))return null;let{tableMarkers:n,sofMarkers:o}=c0(),r=2;for(;r+9<t.byteLength;){let s=t.getUint16(r,Gt);if(o.has(s))return{mimeType:"image/jpeg",height:t.getUint16(r+5,Gt),width:t.getUint16(r+7,Gt)};if(!n.has(s))return null;r+=2,r+=t.getUint16(r,Gt)}return null}function c0(){let i=new Set([65499,65476,65484,65501,65534]);for(let e=65504;e<65520;++e)i.add(e);return{tableMarkers:i,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}function tn(i){if(i instanceof DataView)return i;if(ArrayBuffer.isView(i))return new DataView(i.buffer);if(i instanceof ArrayBuffer)return new DataView(i);throw new Error("toDataView")}async function nh(i,t){let{mimeType:e}=fr(i)||{},n=globalThis.loaders?.parseImageNode;return ue(n),await n(i,e)}async function oh(i,t,e){t=t||{};let o=(t.image||{}).type||"auto",{url:r}=e||{},s=l0(o),a;switch(s){case"imagebitmap":a=await eh(i,t,r);break;case"image":a=await lr(i,t,r);break;case"data":a=await nh(i,t);break;default:ue(!1)}return o==="data"&&(a=Jf(a)),a}function l0(i){switch(i){case"auto":case"data":return Kf();default:return Xf(i),i}}var f0=["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],h0=["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],u0={image:{type:"auto",decode:!0}},Aa={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:Hf,mimeTypes:h0,extensions:f0,parse:oh,tests:[i=>!!fr(new DataView(i))],options:u0};var d0=new ti({id:"deck"}),L=d0;var Ia={};function rh(i){Ia=i}function q(i,t,e,n){L.level>0&&Ia[i]&&Ia[i].call(null,t,e,n)}function p0(i){let t=i[0],e=i[i.length-1];return t==="{"&&e==="}"||t==="["&&e==="]"}var sh={dataType:null,batchType:null,id:"JSON",name:"JSON",module:"",version:"",options:{},extensions:["json","geojson"],mimeTypes:["application/json","application/geo+json"],testText:p0,parseTextSync:JSON.parse};function g0(){let i="9.4.3",t=globalThis.deck&&globalThis.deck.VERSION;if(t&&t!==i)throw new Error(`deck.gl - multiple versions detected: ${t} vs ${i}`);return t||(L.log(1,`deck.gl ${i}`)(),globalThis.deck={...globalThis.deck,VERSION:i,version:i,log:L,_registerLoggers:rh},wa([sh,[Aa,{imagebitmap:{premultiplyAlpha:"none"}}]])),i}var ah=g0();var WL=1/Math.PI*180,YL=1/180*Math.PI,m0={EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1};globalThis.mathgl=globalThis.mathgl||{config:{...m0}};var Z=globalThis.mathgl.config;function Oa(i,{precision:t=Z.precision}={}){return i=y0(i),`${parseFloat(i.toPrecision(t))}`}function At(i){return Array.isArray(i)||ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rt(i,t,e){return v0(i,n=>Math.max(t,Math.min(e,n)))}function Pt(i,t,e){return At(i)?i.map((n,o)=>Pt(n,t[o],e)):e*t+(1-e)*i}function et(i,t,e){let n=Z.EPSILON;e&&(Z.EPSILON=e);try{if(i===t)return!0;if(At(i)&&At(t)){if(i.length!==t.length)return!1;for(let o=0;o<i.length;++o)if(!et(i[o],t[o]))return!1;return!0}return i&&i.equals?i.equals(t):t&&t.equals?t.equals(i):typeof i=="number"&&typeof t=="number"?Math.abs(i-t)<=Z.EPSILON*Math.max(1,Math.abs(i),Math.abs(t)):!1}finally{Z.EPSILON=n}}function y0(i){return Math.round(i/Z.EPSILON)*Z.EPSILON}function x0(i){return i.clone?i.clone():new Array(i.length)}function v0(i,t,e){if(At(i)){let n=i;e=e||x0(n);for(let o=0;o<e.length&&o<n.length;++o){let r=typeof i=="number"?i:i[o];e[o]=t(r,o,e)}return e}return t(i)}var me=class extends Array{clone(){return new this.constructor().copy(this)}fromArray(t,e=0){for(let n=0;n<this.ELEMENTS;++n)this[n]=t[n+e];return this.check()}toArray(t=[],e=0){for(let n=0;n<this.ELEMENTS;++n)t[e+n]=this[n];return t}toObject(t){return t}from(t){return Array.isArray(t)?this.copy(t):this.fromObject(t)}to(t){return t===this?this:At(t)?this.toArray(t):this.toObject(t)}toTarget(t){return t?this.to(t):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(Z)}formatString(t){let e="";for(let n=0;n<this.ELEMENTS;++n)e+=(n>0?", ":"")+Oa(this[n],t);return`${t.printTypes?this.constructor.name:""}[${e}]`}equals(t){if(!t||this.length!==t.length)return!1;for(let e=0;e<this.ELEMENTS;++e)if(!et(this[e],t[e]))return!1;return!0}exactEquals(t){if(!t||this.length!==t.length)return!1;for(let e=0;e<this.ELEMENTS;++e)if(this[e]!==t[e])return!1;return!0}negate(){for(let t=0;t<this.ELEMENTS;++t)this[t]=-this[t];return this.check()}lerp(t,e,n){if(n===void 0)return this.lerp(this,t,e);for(let o=0;o<this.ELEMENTS;++o){let r=t[o],s=typeof e=="number"?e:e[o];this[o]=r+n*(s-r)}return this.check()}min(t){for(let e=0;e<this.ELEMENTS;++e)this[e]=Math.min(t[e],this[e]);return this.check()}max(t){for(let e=0;e<this.ELEMENTS;++e)this[e]=Math.max(t[e],this[e]);return this.check()}clamp(t,e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],t[n]),e[n]);return this.check()}add(...t){for(let e of t)for(let n=0;n<this.ELEMENTS;++n)this[n]+=e[n];return this.check()}subtract(...t){for(let e of t)for(let n=0;n<this.ELEMENTS;++n)this[n]-=e[n];return this.check()}scale(t){if(typeof t=="number")for(let e=0;e<this.ELEMENTS;++e)this[e]*=t;else for(let e=0;e<this.ELEMENTS&&e<t.length;++e)this[e]*=t[e];return this.check()}multiplyByScalar(t){for(let e=0;e<this.ELEMENTS;++e)this[e]*=t;return this.check()}check(){if(Z.debug&&!this.validate())throw new Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let t=this.length===this.ELEMENTS;for(let e=0;e<this.ELEMENTS;++e)t=t&&Number.isFinite(this[e]);return t}sub(t){return this.subtract(t)}setScalar(t){for(let e=0;e<this.ELEMENTS;++e)this[e]=t;return this.check()}addScalar(t){for(let e=0;e<this.ELEMENTS;++e)this[e]+=t;return this.check()}subScalar(t){return this.addScalar(-t)}multiplyScalar(t){for(let e=0;e<this.ELEMENTS;++e)this[e]*=t;return this.check()}divideScalar(t){return this.multiplyByScalar(1/t)}clampScalar(t,e){for(let n=0;n<this.ELEMENTS;++n)this[n]=Math.min(Math.max(this[n],t),e);return this.check()}get elements(){return this}};function _0(i,t){if(i.length!==t)return!1;for(let e=0;e<i.length;++e)if(!Number.isFinite(i[e]))return!1;return!0}function N(i){if(!Number.isFinite(i))throw new Error(`Invalid number ${JSON.stringify(i)}`);return i}function ye(i,t,e=""){if(Z.debug&&!_0(i,t))throw new Error(`math.gl: ${e} some fields set to invalid numbers'`);return i}function Wt(i,t){if(!i)throw new Error(`math.gl assertion ${t}`)}var ai=class extends me{get x(){return this[0]}set x(t){this[0]=N(t)}get y(){return this[1]}set y(t){this[1]=N(t)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let t=0;for(let e=0;e<this.ELEMENTS;++e)t+=this[e]*this[e];return t}magnitudeSquared(){return this.lengthSquared()}distance(t){return Math.sqrt(this.distanceSquared(t))}distanceSquared(t){let e=0;for(let n=0;n<this.ELEMENTS;++n){let o=this[n]-t[n];e+=o*o}return N(e)}dot(t){let e=0;for(let n=0;n<this.ELEMENTS;++n)e+=this[n]*t[n];return N(e)}normalize(){let t=this.magnitude();if(t!==0)for(let e=0;e<this.ELEMENTS;++e)this[e]/=t;return this.check()}multiply(...t){for(let e of t)for(let n=0;n<this.ELEMENTS;++n)this[n]*=e[n];return this.check()}divide(...t){for(let e of t)for(let n=0;n<this.ELEMENTS;++n)this[n]/=e[n];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(t){return this.distance(t)}distanceToSquared(t){return this.distanceSquared(t)}getComponent(t){return Wt(t>=0&&t<this.ELEMENTS,"index is out of range"),N(this[t])}setComponent(t,e){return Wt(t>=0&&t<this.ELEMENTS,"index is out of range"),this[t]=e,this.check()}addVectors(t,e){return this.copy(t).add(e)}subVectors(t,e){return this.copy(t).subtract(e)}multiplyVectors(t,e){return this.copy(t).multiply(e)}addScaledVector(t,e){return this.add(new this.constructor(t).multiplyScalar(e))}};var it={};Ee(it,{add:()=>M0,angle:()=>G0,ceil:()=>S0,clone:()=>P0,copy:()=>b0,create:()=>ch,cross:()=>N0,dist:()=>J0,distance:()=>uh,div:()=>K0,divide:()=>hh,dot:()=>z0,equals:()=>$0,exactEquals:()=>q0,floor:()=>E0,forEach:()=>ex,fromValues:()=>w0,inverse:()=>k0,len:()=>Z0,length:()=>ph,lerp:()=>B0,max:()=>L0,min:()=>T0,mul:()=>X0,multiply:()=>fh,negate:()=>R0,normalize:()=>D0,random:()=>j0,rotate:()=>V0,round:()=>A0,scale:()=>I0,scaleAndAdd:()=>O0,set:()=>C0,sqrDist:()=>Q0,sqrLen:()=>tx,squaredDistance:()=>dh,squaredLength:()=>gh,str:()=>Y0,sub:()=>H0,subtract:()=>lh,transformMat2:()=>F0,transformMat2d:()=>U0,transformMat3:()=>Ra,transformMat4:()=>ka,zero:()=>W0});var j=typeof Float32Array<"u"?Float32Array:Array,Yt=Math.random;function Ct(i){return i>=0?Math.round(i):i%.5===0?Math.floor(i):Math.round(i)}var iA=Math.PI/180;function ch(){let i=new j(2);return j!=Float32Array&&(i[0]=0,i[1]=0),i}function P0(i){let t=new j(2);return t[0]=i[0],t[1]=i[1],t}function w0(i,t){let e=new j(2);return e[0]=i,e[1]=t,e}function b0(i,t){return i[0]=t[0],i[1]=t[1],i}function C0(i,t,e){return i[0]=t,i[1]=e,i}function M0(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i}function lh(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i}function fh(i,t,e){return i[0]=t[0]*e[0],i[1]=t[1]*e[1],i}function hh(i,t,e){return i[0]=t[0]/e[0],i[1]=t[1]/e[1],i}function S0(i,t){return i[0]=Math.ceil(t[0]),i[1]=Math.ceil(t[1]),i}function E0(i,t){return i[0]=Math.floor(t[0]),i[1]=Math.floor(t[1]),i}function T0(i,t,e){return i[0]=Math.min(t[0],e[0]),i[1]=Math.min(t[1],e[1]),i}function L0(i,t,e){return i[0]=Math.max(t[0],e[0]),i[1]=Math.max(t[1],e[1]),i}function A0(i,t){return i[0]=Ct(t[0]),i[1]=Ct(t[1]),i}function I0(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i}function O0(i,t,e,n){return i[0]=t[0]+e[0]*n,i[1]=t[1]+e[1]*n,i}function uh(i,t){let e=t[0]-i[0],n=t[1]-i[1];return Math.sqrt(e*e+n*n)}function dh(i,t){let e=t[0]-i[0],n=t[1]-i[1];return e*e+n*n}function ph(i){let t=i[0],e=i[1];return Math.sqrt(t*t+e*e)}function gh(i){let t=i[0],e=i[1];return t*t+e*e}function R0(i,t){return i[0]=-t[0],i[1]=-t[1],i}function k0(i,t){return i[0]=1/t[0],i[1]=1/t[1],i}function D0(i,t){let e=t[0],n=t[1],o=e*e+n*n;return o>0&&(o=1/Math.sqrt(o)),i[0]=t[0]*o,i[1]=t[1]*o,i}function z0(i,t){return i[0]*t[0]+i[1]*t[1]}function N0(i,t,e){let n=t[0]*e[1]-t[1]*e[0];return i[0]=i[1]=0,i[2]=n,i}function B0(i,t,e,n){let o=t[0],r=t[1];return i[0]=o+n*(e[0]-o),i[1]=r+n*(e[1]-r),i}function j0(i,t){t=t===void 0?1:t;let e=Yt()*2*Math.PI;return i[0]=Math.cos(e)*t,i[1]=Math.sin(e)*t,i}function F0(i,t,e){let n=t[0],o=t[1];return i[0]=e[0]*n+e[2]*o,i[1]=e[1]*n+e[3]*o,i}function U0(i,t,e){let n=t[0],o=t[1];return i[0]=e[0]*n+e[2]*o+e[4],i[1]=e[1]*n+e[3]*o+e[5],i}function Ra(i,t,e){let n=t[0],o=t[1];return i[0]=e[0]*n+e[3]*o+e[6],i[1]=e[1]*n+e[4]*o+e[7],i}function ka(i,t,e){let n=t[0],o=t[1];return i[0]=e[0]*n+e[4]*o+e[12],i[1]=e[1]*n+e[5]*o+e[13],i}function V0(i,t,e,n){let o=t[0]-e[0],r=t[1]-e[1],s=Math.sin(n),a=Math.cos(n);return i[0]=o*a-r*s+e[0],i[1]=o*s+r*a+e[1],i}function G0(i,t){let e=i[0],n=i[1],o=t[0],r=t[1],s=Math.sqrt((e*e+n*n)*(o*o+r*r)),a=s&&(e*o+n*r)/s;return Math.acos(Math.min(Math.max(a,-1),1))}function W0(i){return i[0]=0,i[1]=0,i}function Y0(i){return`vec2(${i[0]}, ${i[1]})`}function q0(i,t){return i[0]===t[0]&&i[1]===t[1]}function $0(i,t){let e=i[0],n=i[1],o=t[0],r=t[1];return Math.abs(e-o)<=1e-6*Math.max(1,Math.abs(e),Math.abs(o))&&Math.abs(n-r)<=1e-6*Math.max(1,Math.abs(n),Math.abs(r))}var Z0=ph,H0=lh,X0=fh,K0=hh,J0=uh,Q0=dh,tx=gh,ex=(function(){let i=ch();return function(t,e,n,o,r,s){let a,c;for(e||(e=2),n||(n=0),o?c=Math.min(o*e+n,t.length):c=t.length,a=n;a<c;a+=e)i[0]=t[a],i[1]=t[a+1],r(i,i,s),t[a]=i[0],t[a+1]=i[1];return t}})();function mh(i,t,e){let n=t[0],o=t[1],r=e[3]*n+e[7]*o||1;return i[0]=(e[0]*n+e[4]*o)/r,i[1]=(e[1]*n+e[5]*o)/r,i}function hr(i,t,e){let n=t[0],o=t[1],r=t[2],s=e[3]*n+e[7]*o+e[11]*r||1;return i[0]=(e[0]*n+e[4]*o+e[8]*r)/s,i[1]=(e[1]*n+e[5]*o+e[9]*r)/s,i[2]=(e[2]*n+e[6]*o+e[10]*r)/s,i}function yh(i,t,e){let n=t[0],o=t[1];return i[0]=e[0]*n+e[2]*o,i[1]=e[1]*n+e[3]*o,i[2]=t[2],i}function xh(i,t,e){let n=t[0],o=t[1];return i[0]=e[0]*n+e[2]*o,i[1]=e[1]*n+e[3]*o,i[2]=t[2],i[3]=t[3],i}function ur(i,t,e){let n=t[0],o=t[1],r=t[2];return i[0]=e[0]*n+e[3]*o+e[6]*r,i[1]=e[1]*n+e[4]*o+e[7]*r,i[2]=e[2]*n+e[5]*o+e[8]*r,i[3]=t[3],i}var ft={};Ee(ft,{add:()=>rx,angle:()=>ja,bezier:()=>xx,ceil:()=>sx,clone:()=>ix,copy:()=>nx,create:()=>dr,cross:()=>Re,dist:()=>Ex,distance:()=>bh,div:()=>Sx,divide:()=>wh,dot:()=>en,equals:()=>bx,exactEquals:()=>wx,floor:()=>ax,forEach:()=>Ax,fromValues:()=>pr,hermite:()=>yx,inverse:()=>px,len:()=>Fa,length:()=>vh,lerp:()=>gx,max:()=>lx,min:()=>cx,mul:()=>Mx,multiply:()=>Ph,negate:()=>dx,normalize:()=>Da,random:()=>vx,rotateX:()=>za,rotateY:()=>Na,rotateZ:()=>Ba,round:()=>fx,scale:()=>hx,scaleAndAdd:()=>ux,set:()=>ox,slerp:()=>mx,sqrDist:()=>Tx,sqrLen:()=>Lx,squaredDistance:()=>Ch,squaredLength:()=>Mh,str:()=>Px,sub:()=>Cx,subtract:()=>_h,transformMat3:()=>nn,transformMat4:()=>ke,transformQuat:()=>on,zero:()=>_x});function dr(){let i=new j(3);return j!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0),i}function ix(i){let t=new j(3);return t[0]=i[0],t[1]=i[1],t[2]=i[2],t}function vh(i){let t=i[0],e=i[1],n=i[2];return Math.sqrt(t*t+e*e+n*n)}function pr(i,t,e){let n=new j(3);return n[0]=i,n[1]=t,n[2]=e,n}function nx(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i}function ox(i,t,e,n){return i[0]=t,i[1]=e,i[2]=n,i}function rx(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i[2]=t[2]+e[2],i}function _h(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i[2]=t[2]-e[2],i}function Ph(i,t,e){return i[0]=t[0]*e[0],i[1]=t[1]*e[1],i[2]=t[2]*e[2],i}function wh(i,t,e){return i[0]=t[0]/e[0],i[1]=t[1]/e[1],i[2]=t[2]/e[2],i}function sx(i,t){return i[0]=Math.ceil(t[0]),i[1]=Math.ceil(t[1]),i[2]=Math.ceil(t[2]),i}function ax(i,t){return i[0]=Math.floor(t[0]),i[1]=Math.floor(t[1]),i[2]=Math.floor(t[2]),i}function cx(i,t,e){return i[0]=Math.min(t[0],e[0]),i[1]=Math.min(t[1],e[1]),i[2]=Math.min(t[2],e[2]),i}function lx(i,t,e){return i[0]=Math.max(t[0],e[0]),i[1]=Math.max(t[1],e[1]),i[2]=Math.max(t[2],e[2]),i}function fx(i,t){return i[0]=Ct(t[0]),i[1]=Ct(t[1]),i[2]=Ct(t[2]),i}function hx(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i[2]=t[2]*e,i}function ux(i,t,e,n){return i[0]=t[0]+e[0]*n,i[1]=t[1]+e[1]*n,i[2]=t[2]+e[2]*n,i}function bh(i,t){let e=t[0]-i[0],n=t[1]-i[1],o=t[2]-i[2];return Math.sqrt(e*e+n*n+o*o)}function Ch(i,t){let e=t[0]-i[0],n=t[1]-i[1],o=t[2]-i[2];return e*e+n*n+o*o}function Mh(i){let t=i[0],e=i[1],n=i[2];return t*t+e*e+n*n}function dx(i,t){return i[0]=-t[0],i[1]=-t[1],i[2]=-t[2],i}function px(i,t){return i[0]=1/t[0],i[1]=1/t[1],i[2]=1/t[2],i}function Da(i,t){let e=t[0],n=t[1],o=t[2],r=e*e+n*n+o*o;return r>0&&(r=1/Math.sqrt(r)),i[0]=t[0]*r,i[1]=t[1]*r,i[2]=t[2]*r,i}function en(i,t){return i[0]*t[0]+i[1]*t[1]+i[2]*t[2]}function Re(i,t,e){let n=t[0],o=t[1],r=t[2],s=e[0],a=e[1],c=e[2];return i[0]=o*c-r*a,i[1]=r*s-n*c,i[2]=n*a-o*s,i}function gx(i,t,e,n){let o=t[0],r=t[1],s=t[2];return i[0]=o+n*(e[0]-o),i[1]=r+n*(e[1]-r),i[2]=s+n*(e[2]-s),i}function mx(i,t,e,n){let o=Math.acos(Math.min(Math.max(en(t,e),-1),1)),r=Math.sin(o),s=Math.sin((1-n)*o)/r,a=Math.sin(n*o)/r;return i[0]=s*t[0]+a*e[0],i[1]=s*t[1]+a*e[1],i[2]=s*t[2]+a*e[2],i}function yx(i,t,e,n,o,r){let s=r*r,a=s*(2*r-3)+1,c=s*(r-2)+r,l=s*(r-1),f=s*(3-2*r);return i[0]=t[0]*a+e[0]*c+n[0]*l+o[0]*f,i[1]=t[1]*a+e[1]*c+n[1]*l+o[1]*f,i[2]=t[2]*a+e[2]*c+n[2]*l+o[2]*f,i}function xx(i,t,e,n,o,r){let s=1-r,a=s*s,c=r*r,l=a*s,f=3*r*a,h=3*c*s,u=c*r;return i[0]=t[0]*l+e[0]*f+n[0]*h+o[0]*u,i[1]=t[1]*l+e[1]*f+n[1]*h+o[1]*u,i[2]=t[2]*l+e[2]*f+n[2]*h+o[2]*u,i}function vx(i,t){t=t===void 0?1:t;let e=Yt()*2*Math.PI,n=Yt()*2-1,o=Math.sqrt(1-n*n)*t;return i[0]=Math.cos(e)*o,i[1]=Math.sin(e)*o,i[2]=n*t,i}function ke(i,t,e){let n=t[0],o=t[1],r=t[2],s=e[3]*n+e[7]*o+e[11]*r+e[15];return s=s||1,i[0]=(e[0]*n+e[4]*o+e[8]*r+e[12])/s,i[1]=(e[1]*n+e[5]*o+e[9]*r+e[13])/s,i[2]=(e[2]*n+e[6]*o+e[10]*r+e[14])/s,i}function nn(i,t,e){let n=t[0],o=t[1],r=t[2];return i[0]=n*e[0]+o*e[3]+r*e[6],i[1]=n*e[1]+o*e[4]+r*e[7],i[2]=n*e[2]+o*e[5]+r*e[8],i}function on(i,t,e){let n=e[0],o=e[1],r=e[2],s=e[3],a=t[0],c=t[1],l=t[2],f=o*l-r*c,h=r*a-n*l,u=n*c-o*a,d=o*u-r*h,p=r*f-n*u,m=n*h-o*f,g=s*2;return f*=g,h*=g,u*=g,d*=2,p*=2,m*=2,i[0]=a+f+d,i[1]=c+h+p,i[2]=l+u+m,i}function za(i,t,e,n){let o=[],r=[];return o[0]=t[0]-e[0],o[1]=t[1]-e[1],o[2]=t[2]-e[2],r[0]=o[0],r[1]=o[1]*Math.cos(n)-o[2]*Math.sin(n),r[2]=o[1]*Math.sin(n)+o[2]*Math.cos(n),i[0]=r[0]+e[0],i[1]=r[1]+e[1],i[2]=r[2]+e[2],i}function Na(i,t,e,n){let o=[],r=[];return o[0]=t[0]-e[0],o[1]=t[1]-e[1],o[2]=t[2]-e[2],r[0]=o[2]*Math.sin(n)+o[0]*Math.cos(n),r[1]=o[1],r[2]=o[2]*Math.cos(n)-o[0]*Math.sin(n),i[0]=r[0]+e[0],i[1]=r[1]+e[1],i[2]=r[2]+e[2],i}function Ba(i,t,e,n){let o=[],r=[];return o[0]=t[0]-e[0],o[1]=t[1]-e[1],o[2]=t[2]-e[2],r[0]=o[0]*Math.cos(n)-o[1]*Math.sin(n),r[1]=o[0]*Math.sin(n)+o[1]*Math.cos(n),r[2]=o[2],i[0]=r[0]+e[0],i[1]=r[1]+e[1],i[2]=r[2]+e[2],i}function ja(i,t){let e=i[0],n=i[1],o=i[2],r=t[0],s=t[1],a=t[2],c=Math.sqrt((e*e+n*n+o*o)*(r*r+s*s+a*a)),l=c&&en(i,t)/c;return Math.acos(Math.min(Math.max(l,-1),1))}function _x(i){return i[0]=0,i[1]=0,i[2]=0,i}function Px(i){return`vec3(${i[0]}, ${i[1]}, ${i[2]})`}function wx(i,t){return i[0]===t[0]&&i[1]===t[1]&&i[2]===t[2]}function bx(i,t){let e=i[0],n=i[1],o=i[2],r=t[0],s=t[1],a=t[2];return Math.abs(e-r)<=1e-6*Math.max(1,Math.abs(e),Math.abs(r))&&Math.abs(n-s)<=1e-6*Math.max(1,Math.abs(n),Math.abs(s))&&Math.abs(o-a)<=1e-6*Math.max(1,Math.abs(o),Math.abs(a))}var Cx=_h,Mx=Ph,Sx=wh,Ex=bh,Tx=Ch,Fa=vh,Lx=Mh,Ax=(function(){let i=dr();return function(t,e,n,o,r,s){let a,c;for(e||(e=3),n||(n=0),o?c=Math.min(o*e+n,t.length):c=t.length,a=n;a<c;a+=e)i[0]=t[a],i[1]=t[a+1],i[2]=t[a+2],r(i,i,s),t[a]=i[0],t[a+1]=i[1],t[a+2]=i[2];return t}})();var Ua=[0,0,0],gr,E=class i extends ai{static get ZERO(){return gr||(gr=new i(0,0,0),Object.freeze(gr)),gr}constructor(t=0,e=0,n=0){super(-0,-0,-0),arguments.length===1&&At(t)?this.copy(t):(Z.debug&&(N(t),N(e),N(n)),this[0]=t,this[1]=e,this[2]=n)}set(t,e,n){return this[0]=t,this[1]=e,this[2]=n,this.check()}copy(t){return this[0]=t[0],this[1]=t[1],this[2]=t[2],this.check()}fromObject(t){return Z.debug&&(N(t.x),N(t.y),N(t.z)),this[0]=t.x,this[1]=t.y,this[2]=t.z,this.check()}toObject(t){return t.x=this[0],t.y=this[1],t.z=this[2],t}get ELEMENTS(){return 3}get z(){return this[2]}set z(t){this[2]=N(t)}angle(t){return ja(this,t)}cross(t){return Re(this,this,t),this.check()}rotateX({radians:t,origin:e=Ua}){return za(this,this,e,t),this.check()}rotateY({radians:t,origin:e=Ua}){return Na(this,this,e,t),this.check()}rotateZ({radians:t,origin:e=Ua}){return Ba(this,this,e,t),this.check()}transform(t){return this.transformAsPoint(t)}transformAsPoint(t){return ke(this,this,t),this.check()}transformAsVector(t){return hr(this,this,t),this.check()}transformByMatrix3(t){return nn(this,this,t),this.check()}transformByMatrix2(t){return yh(this,this,t),this.check()}transformByQuaternion(t){return on(this,this,t),this.check()}};var mr,yr=class i extends ai{static get ZERO(){return mr||(mr=new i(0,0,0,0),Object.freeze(mr)),mr}constructor(t=0,e=0,n=0,o=0){super(-0,-0,-0,-0),At(t)&&arguments.length===1?this.copy(t):(Z.debug&&(N(t),N(e),N(n),N(o)),this[0]=t,this[1]=e,this[2]=n,this[3]=o)}set(t,e,n,o){return this[0]=t,this[1]=e,this[2]=n,this[3]=o,this.check()}copy(t){return this[0]=t[0],this[1]=t[1],this[2]=t[2],this[3]=t[3],this.check()}fromObject(t){return Z.debug&&(N(t.x),N(t.y),N(t.z),N(t.w)),this[0]=t.x,this[1]=t.y,this[2]=t.z,this[3]=t.w,this}toObject(t){return t.x=this[0],t.y=this[1],t.z=this[2],t.w=this[3],t}get ELEMENTS(){return 4}get z(){return this[2]}set z(t){this[2]=N(t)}get w(){return this[3]}set w(t){this[3]=N(t)}transform(t){return ke(this,this,t),this.check()}transformByMatrix3(t){return ur(this,this,t),this.check()}transformByMatrix2(t){return xh(this,this,t),this.check()}transformByQuaternion(t){return on(this,this,t),this.check()}applyMatrix4(t){return t.transform(this,this),this}};var li=class extends me{toString(){let t="[";if(Z.printRowMajor){t+="row-major:";for(let e=0;e<this.RANK;++e)for(let n=0;n<this.RANK;++n)t+=` ${this[n*this.RANK+e]}`}else{t+="column-major:";for(let e=0;e<this.ELEMENTS;++e)t+=` ${this[e]}`}return t+="]",t}getElementIndex(t,e){return e*this.RANK+t}getElement(t,e){return this[e*this.RANK+t]}setElement(t,e,n){return this[e*this.RANK+t]=N(n),this}getColumn(t,e=new Array(this.RANK).fill(-0)){let n=t*this.RANK;for(let o=0;o<this.RANK;++o)e[o]=this[n+o];return e}setColumn(t,e){let n=t*this.RANK;for(let o=0;o<this.RANK;++o)this[n+o]=e[o];return this}};function Sh(){let i=new j(9);return j!=Float32Array&&(i[1]=0,i[2]=0,i[3]=0,i[5]=0,i[6]=0,i[7]=0),i[0]=1,i[4]=1,i[8]=1,i}function Eh(i,t){if(i===t){let e=t[1],n=t[2],o=t[5];i[1]=t[3],i[2]=t[6],i[3]=e,i[5]=t[7],i[6]=n,i[7]=o}else i[0]=t[0],i[1]=t[3],i[2]=t[6],i[3]=t[1],i[4]=t[4],i[5]=t[7],i[6]=t[2],i[7]=t[5],i[8]=t[8];return i}function Th(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*s-a*l,u=-f*r+a*c,d=l*r-s*c,p=e*h+n*u+o*d;return p?(p=1/p,i[0]=h*p,i[1]=(-f*n+o*l)*p,i[2]=(a*n-o*s)*p,i[3]=u*p,i[4]=(f*e-o*c)*p,i[5]=(-a*e+o*r)*p,i[6]=d*p,i[7]=(-l*e+n*c)*p,i[8]=(s*e-n*r)*p,i):null}function Lh(i){let t=i[0],e=i[1],n=i[2],o=i[3],r=i[4],s=i[5],a=i[6],c=i[7],l=i[8];return t*(l*r-s*c)+e*(-l*o+s*a)+n*(c*o-r*a)}function Va(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3],a=t[4],c=t[5],l=t[6],f=t[7],h=t[8],u=e[0],d=e[1],p=e[2],m=e[3],g=e[4],x=e[5],_=e[6],y=e[7],v=e[8];return i[0]=u*n+d*s+p*l,i[1]=u*o+d*a+p*f,i[2]=u*r+d*c+p*h,i[3]=m*n+g*s+x*l,i[4]=m*o+g*a+x*f,i[5]=m*r+g*c+x*h,i[6]=_*n+y*s+v*l,i[7]=_*o+y*a+v*f,i[8]=_*r+y*c+v*h,i}function Ah(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3],a=t[4],c=t[5],l=t[6],f=t[7],h=t[8],u=e[0],d=e[1];return i[0]=n,i[1]=o,i[2]=r,i[3]=s,i[4]=a,i[5]=c,i[6]=u*n+d*s+l,i[7]=u*o+d*a+f,i[8]=u*r+d*c+h,i}function Ih(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3],a=t[4],c=t[5],l=t[6],f=t[7],h=t[8],u=Math.sin(e),d=Math.cos(e);return i[0]=d*n+u*s,i[1]=d*o+u*a,i[2]=d*r+u*c,i[3]=d*s-u*n,i[4]=d*a-u*o,i[5]=d*c-u*r,i[6]=l,i[7]=f,i[8]=h,i}function Ga(i,t,e){let n=e[0],o=e[1];return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[3]=o*t[3],i[4]=o*t[4],i[5]=o*t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],i}function Oh(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=e+e,a=n+n,c=o+o,l=e*s,f=n*s,h=n*a,u=o*s,d=o*a,p=o*c,m=r*s,g=r*a,x=r*c;return i[0]=1-h-p,i[3]=f-x,i[6]=u+g,i[1]=f+x,i[4]=1-l-p,i[7]=d-m,i[2]=u-g,i[5]=d+m,i[8]=1-l-h,i}var Wa;(function(i){i[i.COL0ROW0=0]="COL0ROW0",i[i.COL0ROW1=1]="COL0ROW1",i[i.COL0ROW2=2]="COL0ROW2",i[i.COL1ROW0=3]="COL1ROW0",i[i.COL1ROW1=4]="COL1ROW1",i[i.COL1ROW2=5]="COL1ROW2",i[i.COL2ROW0=6]="COL2ROW0",i[i.COL2ROW1=7]="COL2ROW1",i[i.COL2ROW2=8]="COL2ROW2"})(Wa||(Wa={}));var Ix=Object.freeze([1,0,0,0,1,0,0,0,1]),G=class extends li{static get IDENTITY(){return Rx()}static get ZERO(){return Ox()}get ELEMENTS(){return 9}get RANK(){return 3}get INDICES(){return Wa}constructor(t,...e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(t)?this.copy(t):e.length>0?this.copy([t,...e]):this.identity()}copy(t){return this[0]=t[0],this[1]=t[1],this[2]=t[2],this[3]=t[3],this[4]=t[4],this[5]=t[5],this[6]=t[6],this[7]=t[7],this[8]=t[8],this.check()}identity(){return this.copy(Ix)}fromObject(t){return this.check()}fromQuaternion(t){return Oh(this,t),this.check()}set(t,e,n,o,r,s,a,c,l){return this[0]=t,this[1]=e,this[2]=n,this[3]=o,this[4]=r,this[5]=s,this[6]=a,this[7]=c,this[8]=l,this.check()}setRowMajor(t,e,n,o,r,s,a,c,l){return this[0]=t,this[1]=o,this[2]=a,this[3]=e,this[4]=r,this[5]=c,this[6]=n,this[7]=s,this[8]=l,this.check()}determinant(){return Lh(this)}transpose(){return Eh(this,this),this.check()}invert(){return Th(this,this),this.check()}multiplyLeft(t){return Va(this,t,this),this.check()}multiplyRight(t){return Va(this,this,t),this.check()}rotate(t){return Ih(this,this,t),this.check()}scale(t){return Array.isArray(t)?Ga(this,this,t):Ga(this,this,[t,t]),this.check()}translate(t){return Ah(this,this,t),this.check()}transform(t,e){let n;switch(t.length){case 2:n=Ra(e||[-0,-0],t,this);break;case 3:n=nn(e||[-0,-0,-0],t,this);break;case 4:n=ur(e||[-0,-0,-0,-0],t,this);break;default:throw new Error("Illegal vector")}return ye(n,t.length),n}transformVector(t,e){return this.transform(t,e)}transformVector2(t,e){return this.transform(t,e)}transformVector3(t,e){return this.transform(t,e)}},xr,vr=null;function Ox(){return xr||(xr=new G([0,0,0,0,0,0,0,0,0]),Object.freeze(xr)),xr}function Rx(){return vr||(vr=new G,Object.freeze(vr)),vr}var H={};Ee(H,{add:()=>ov,adjoint:()=>jx,clone:()=>Dx,copy:()=>zx,create:()=>kx,decompose:()=>Hx,determinant:()=>$a,equals:()=>cv,exactEquals:()=>av,frob:()=>nv,fromQuat:()=>tc,fromQuat2:()=>qx,fromRotation:()=>Vx,fromRotationTranslation:()=>Dh,fromRotationTranslationScale:()=>Xx,fromRotationTranslationScaleOrigin:()=>Kx,fromScaling:()=>Ux,fromTranslation:()=>Fx,fromValues:()=>Nx,fromXRotation:()=>Gx,fromYRotation:()=>Wx,fromZRotation:()=>Yx,frustum:()=>ec,getRotation:()=>Zx,getScaling:()=>zh,getTranslation:()=>$x,identity:()=>kh,invert:()=>qa,lookAt:()=>oc,mul:()=>lv,multiply:()=>rn,multiplyScalar:()=>rv,multiplyScalarAndAdd:()=>sv,ortho:()=>nc,orthoNO:()=>Bh,orthoZO:()=>tv,perspective:()=>ic,perspectiveFromFieldOfView:()=>Qx,perspectiveNO:()=>Nh,perspectiveZO:()=>Jx,rotate:()=>Xa,rotateX:()=>Ka,rotateY:()=>Ja,rotateZ:()=>Qa,scale:()=>Ha,set:()=>Bx,str:()=>iv,sub:()=>fv,subtract:()=>jh,targetTo:()=>ev,translate:()=>Za,transpose:()=>Ya});function kx(){let i=new j(16);return j!=Float32Array&&(i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0),i[0]=1,i[5]=1,i[10]=1,i[15]=1,i}function Dx(i){let t=new j(16);return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],t}function zx(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15],i}function Nx(i,t,e,n,o,r,s,a,c,l,f,h,u,d,p,m){let g=new j(16);return g[0]=i,g[1]=t,g[2]=e,g[3]=n,g[4]=o,g[5]=r,g[6]=s,g[7]=a,g[8]=c,g[9]=l,g[10]=f,g[11]=h,g[12]=u,g[13]=d,g[14]=p,g[15]=m,g}function Bx(i,t,e,n,o,r,s,a,c,l,f,h,u,d,p,m,g){return i[0]=t,i[1]=e,i[2]=n,i[3]=o,i[4]=r,i[5]=s,i[6]=a,i[7]=c,i[8]=l,i[9]=f,i[10]=h,i[11]=u,i[12]=d,i[13]=p,i[14]=m,i[15]=g,i}function kh(i){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function Ya(i,t){if(i===t){let e=t[1],n=t[2],o=t[3],r=t[6],s=t[7],a=t[11];i[1]=t[4],i[2]=t[8],i[3]=t[12],i[4]=e,i[6]=t[9],i[7]=t[13],i[8]=n,i[9]=r,i[11]=t[14],i[12]=o,i[13]=s,i[14]=a}else i[0]=t[0],i[1]=t[4],i[2]=t[8],i[3]=t[12],i[4]=t[1],i[5]=t[5],i[6]=t[9],i[7]=t[13],i[8]=t[2],i[9]=t[6],i[10]=t[10],i[11]=t[14],i[12]=t[3],i[13]=t[7],i[14]=t[11],i[15]=t[15];return i}function qa(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=e*a-n*s,y=e*c-o*s,v=e*l-r*s,P=n*c-o*a,w=n*l-r*a,S=o*l-r*c,M=f*m-h*p,C=f*g-u*p,b=f*x-d*p,R=h*g-u*m,O=h*x-d*m,A=u*x-d*g,k=_*A-y*O+v*R+P*b-w*C+S*M;return k?(k=1/k,i[0]=(a*A-c*O+l*R)*k,i[1]=(o*O-n*A-r*R)*k,i[2]=(m*S-g*w+x*P)*k,i[3]=(u*w-h*S-d*P)*k,i[4]=(c*b-s*A-l*C)*k,i[5]=(e*A-o*b+r*C)*k,i[6]=(g*v-p*S-x*y)*k,i[7]=(f*S-u*v+d*y)*k,i[8]=(s*O-a*b+l*M)*k,i[9]=(n*b-e*O-r*M)*k,i[10]=(p*w-m*v+x*_)*k,i[11]=(h*v-f*w-d*_)*k,i[12]=(a*C-s*R-c*M)*k,i[13]=(e*R-n*C+o*M)*k,i[14]=(m*y-p*P-g*_)*k,i[15]=(f*P-h*y+u*_)*k,i):null}function jx(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],g=t[14],x=t[15],_=e*a-n*s,y=e*c-o*s,v=e*l-r*s,P=n*c-o*a,w=n*l-r*a,S=o*l-r*c,M=f*m-h*p,C=f*g-u*p,b=f*x-d*p,R=h*g-u*m,O=h*x-d*m,A=u*x-d*g;return i[0]=a*A-c*O+l*R,i[1]=o*O-n*A-r*R,i[2]=m*S-g*w+x*P,i[3]=u*w-h*S-d*P,i[4]=c*b-s*A-l*C,i[5]=e*A-o*b+r*C,i[6]=g*v-p*S-x*y,i[7]=f*S-u*v+d*y,i[8]=s*O-a*b+l*M,i[9]=n*b-e*O-r*M,i[10]=p*w-m*v+x*_,i[11]=h*v-f*w-d*_,i[12]=a*C-s*R-c*M,i[13]=e*R-n*C+o*M,i[14]=m*y-p*P-g*_,i[15]=f*P-h*y+u*_,i}function $a(i){let t=i[0],e=i[1],n=i[2],o=i[3],r=i[4],s=i[5],a=i[6],c=i[7],l=i[8],f=i[9],h=i[10],u=i[11],d=i[12],p=i[13],m=i[14],g=i[15],x=t*s-e*r,_=t*a-n*r,y=e*a-n*s,v=l*p-f*d,P=l*m-h*d,w=f*m-h*p,S=t*w-e*P+n*v,M=r*w-s*P+a*v,C=l*y-f*_+h*x,b=d*y-p*_+m*x;return c*S-o*M+g*C-u*b}function rn(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3],a=t[4],c=t[5],l=t[6],f=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],g=t[13],x=t[14],_=t[15],y=e[0],v=e[1],P=e[2],w=e[3];return i[0]=y*n+v*a+P*h+w*m,i[1]=y*o+v*c+P*u+w*g,i[2]=y*r+v*l+P*d+w*x,i[3]=y*s+v*f+P*p+w*_,y=e[4],v=e[5],P=e[6],w=e[7],i[4]=y*n+v*a+P*h+w*m,i[5]=y*o+v*c+P*u+w*g,i[6]=y*r+v*l+P*d+w*x,i[7]=y*s+v*f+P*p+w*_,y=e[8],v=e[9],P=e[10],w=e[11],i[8]=y*n+v*a+P*h+w*m,i[9]=y*o+v*c+P*u+w*g,i[10]=y*r+v*l+P*d+w*x,i[11]=y*s+v*f+P*p+w*_,y=e[12],v=e[13],P=e[14],w=e[15],i[12]=y*n+v*a+P*h+w*m,i[13]=y*o+v*c+P*u+w*g,i[14]=y*r+v*l+P*d+w*x,i[15]=y*s+v*f+P*p+w*_,i}function Za(i,t,e){let n=e[0],o=e[1],r=e[2],s,a,c,l,f,h,u,d,p,m,g,x;return t===i?(i[12]=t[0]*n+t[4]*o+t[8]*r+t[12],i[13]=t[1]*n+t[5]*o+t[9]*r+t[13],i[14]=t[2]*n+t[6]*o+t[10]*r+t[14],i[15]=t[3]*n+t[7]*o+t[11]*r+t[15]):(s=t[0],a=t[1],c=t[2],l=t[3],f=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=t[9],g=t[10],x=t[11],i[0]=s,i[1]=a,i[2]=c,i[3]=l,i[4]=f,i[5]=h,i[6]=u,i[7]=d,i[8]=p,i[9]=m,i[10]=g,i[11]=x,i[12]=s*n+f*o+p*r+t[12],i[13]=a*n+h*o+m*r+t[13],i[14]=c*n+u*o+g*r+t[14],i[15]=l*n+d*o+x*r+t[15]),i}function Ha(i,t,e){let n=e[0],o=e[1],r=e[2];return i[0]=t[0]*n,i[1]=t[1]*n,i[2]=t[2]*n,i[3]=t[3]*n,i[4]=t[4]*o,i[5]=t[5]*o,i[6]=t[6]*o,i[7]=t[7]*o,i[8]=t[8]*r,i[9]=t[9]*r,i[10]=t[10]*r,i[11]=t[11]*r,i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15],i}function Xa(i,t,e,n){let o=n[0],r=n[1],s=n[2],a=Math.sqrt(o*o+r*r+s*s),c,l,f,h,u,d,p,m,g,x,_,y,v,P,w,S,M,C,b,R,O,A,k,V;return a<1e-6?null:(a=1/a,o*=a,r*=a,s*=a,l=Math.sin(e),c=Math.cos(e),f=1-c,h=t[0],u=t[1],d=t[2],p=t[3],m=t[4],g=t[5],x=t[6],_=t[7],y=t[8],v=t[9],P=t[10],w=t[11],S=o*o*f+c,M=r*o*f+s*l,C=s*o*f-r*l,b=o*r*f-s*l,R=r*r*f+c,O=s*r*f+o*l,A=o*s*f+r*l,k=r*s*f-o*l,V=s*s*f+c,i[0]=h*S+m*M+y*C,i[1]=u*S+g*M+v*C,i[2]=d*S+x*M+P*C,i[3]=p*S+_*M+w*C,i[4]=h*b+m*R+y*O,i[5]=u*b+g*R+v*O,i[6]=d*b+x*R+P*O,i[7]=p*b+_*R+w*O,i[8]=h*A+m*k+y*V,i[9]=u*A+g*k+v*V,i[10]=d*A+x*k+P*V,i[11]=p*A+_*k+w*V,t!==i&&(i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i)}function Ka(i,t,e){let n=Math.sin(e),o=Math.cos(e),r=t[4],s=t[5],a=t[6],c=t[7],l=t[8],f=t[9],h=t[10],u=t[11];return t!==i&&(i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i[4]=r*o+l*n,i[5]=s*o+f*n,i[6]=a*o+h*n,i[7]=c*o+u*n,i[8]=l*o-r*n,i[9]=f*o-s*n,i[10]=h*o-a*n,i[11]=u*o-c*n,i}function Ja(i,t,e){let n=Math.sin(e),o=Math.cos(e),r=t[0],s=t[1],a=t[2],c=t[3],l=t[8],f=t[9],h=t[10],u=t[11];return t!==i&&(i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=t[7],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i[0]=r*o-l*n,i[1]=s*o-f*n,i[2]=a*o-h*n,i[3]=c*o-u*n,i[8]=r*n+l*o,i[9]=s*n+f*o,i[10]=a*n+h*o,i[11]=c*n+u*o,i}function Qa(i,t,e){let n=Math.sin(e),o=Math.cos(e),r=t[0],s=t[1],a=t[2],c=t[3],l=t[4],f=t[5],h=t[6],u=t[7];return t!==i&&(i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=t[11],i[12]=t[12],i[13]=t[13],i[14]=t[14],i[15]=t[15]),i[0]=r*o+l*n,i[1]=s*o+f*n,i[2]=a*o+h*n,i[3]=c*o+u*n,i[4]=l*o-r*n,i[5]=f*o-s*n,i[6]=h*o-a*n,i[7]=u*o-c*n,i}function Fx(i,t){return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=t[0],i[13]=t[1],i[14]=t[2],i[15]=1,i}function Ux(i,t){return i[0]=t[0],i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=t[1],i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=t[2],i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function Vx(i,t,e){let n=e[0],o=e[1],r=e[2],s=Math.sqrt(n*n+o*o+r*r),a,c,l;return s<1e-6?null:(s=1/s,n*=s,o*=s,r*=s,c=Math.sin(t),a=Math.cos(t),l=1-a,i[0]=n*n*l+a,i[1]=o*n*l+r*c,i[2]=r*n*l-o*c,i[3]=0,i[4]=n*o*l-r*c,i[5]=o*o*l+a,i[6]=r*o*l+n*c,i[7]=0,i[8]=n*r*l+o*c,i[9]=o*r*l-n*c,i[10]=r*r*l+a,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i)}function Gx(i,t){let e=Math.sin(t),n=Math.cos(t);return i[0]=1,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=n,i[6]=e,i[7]=0,i[8]=0,i[9]=-e,i[10]=n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function Wx(i,t){let e=Math.sin(t),n=Math.cos(t);return i[0]=n,i[1]=0,i[2]=-e,i[3]=0,i[4]=0,i[5]=1,i[6]=0,i[7]=0,i[8]=e,i[9]=0,i[10]=n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function Yx(i,t){let e=Math.sin(t),n=Math.cos(t);return i[0]=n,i[1]=e,i[2]=0,i[3]=0,i[4]=-e,i[5]=n,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=1,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function Dh(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3],a=n+n,c=o+o,l=r+r,f=n*a,h=n*c,u=n*l,d=o*c,p=o*l,m=r*l,g=s*a,x=s*c,_=s*l;return i[0]=1-(d+m),i[1]=h+_,i[2]=u-x,i[3]=0,i[4]=h-_,i[5]=1-(f+m),i[6]=p+g,i[7]=0,i[8]=u+x,i[9]=p-g,i[10]=1-(f+d),i[11]=0,i[12]=e[0],i[13]=e[1],i[14]=e[2],i[15]=1,i}function qx(i,t){let e=new j(3),n=-t[0],o=-t[1],r=-t[2],s=t[3],a=t[4],c=t[5],l=t[6],f=t[7],h=n*n+o*o+r*r+s*s;return h>0?(e[0]=(a*s+f*n+c*r-l*o)*2/h,e[1]=(c*s+f*o+l*n-a*r)*2/h,e[2]=(l*s+f*r+a*o-c*n)*2/h):(e[0]=(a*s+f*n+c*r-l*o)*2,e[1]=(c*s+f*o+l*n-a*r)*2,e[2]=(l*s+f*r+a*o-c*n)*2),Dh(i,t,e),i}function $x(i,t){return i[0]=t[12],i[1]=t[13],i[2]=t[14],i}function zh(i,t){let e=t[0],n=t[1],o=t[2],r=t[4],s=t[5],a=t[6],c=t[8],l=t[9],f=t[10];return i[0]=Math.sqrt(e*e+n*n+o*o),i[1]=Math.sqrt(r*r+s*s+a*a),i[2]=Math.sqrt(c*c+l*l+f*f),i}function Zx(i,t){let e=new j(3);zh(e,t);let n=1/e[0],o=1/e[1],r=1/e[2],s=t[0]*n,a=t[1]*o,c=t[2]*r,l=t[4]*n,f=t[5]*o,h=t[6]*r,u=t[8]*n,d=t[9]*o,p=t[10]*r,m=s+f+p,g=0;return m>0?(g=Math.sqrt(m+1)*2,i[3]=.25*g,i[0]=(h-d)/g,i[1]=(u-c)/g,i[2]=(a-l)/g):s>f&&s>p?(g=Math.sqrt(1+s-f-p)*2,i[3]=(h-d)/g,i[0]=.25*g,i[1]=(a+l)/g,i[2]=(u+c)/g):f>p?(g=Math.sqrt(1+f-s-p)*2,i[3]=(u-c)/g,i[0]=(a+l)/g,i[1]=.25*g,i[2]=(h+d)/g):(g=Math.sqrt(1+p-s-f)*2,i[3]=(a-l)/g,i[0]=(u+c)/g,i[1]=(h+d)/g,i[2]=.25*g),i}function Hx(i,t,e,n){t[0]=n[12],t[1]=n[13],t[2]=n[14];let o=n[0],r=n[1],s=n[2],a=n[4],c=n[5],l=n[6],f=n[8],h=n[9],u=n[10];e[0]=Math.sqrt(o*o+r*r+s*s),e[1]=Math.sqrt(a*a+c*c+l*l),e[2]=Math.sqrt(f*f+h*h+u*u);let d=1/e[0],p=1/e[1],m=1/e[2],g=o*d,x=r*p,_=s*m,y=a*d,v=c*p,P=l*m,w=f*d,S=h*p,M=u*m,C=g+v+M,b=0;return C>0?(b=Math.sqrt(C+1)*2,i[3]=.25*b,i[0]=(P-S)/b,i[1]=(w-_)/b,i[2]=(x-y)/b):g>v&&g>M?(b=Math.sqrt(1+g-v-M)*2,i[3]=(P-S)/b,i[0]=.25*b,i[1]=(x+y)/b,i[2]=(w+_)/b):v>M?(b=Math.sqrt(1+v-g-M)*2,i[3]=(w-_)/b,i[0]=(x+y)/b,i[1]=.25*b,i[2]=(P+S)/b):(b=Math.sqrt(1+M-g-v)*2,i[3]=(x-y)/b,i[0]=(w+_)/b,i[1]=(P+S)/b,i[2]=.25*b),i}function Xx(i,t,e,n){let o=t[0],r=t[1],s=t[2],a=t[3],c=o+o,l=r+r,f=s+s,h=o*c,u=o*l,d=o*f,p=r*l,m=r*f,g=s*f,x=a*c,_=a*l,y=a*f,v=n[0],P=n[1],w=n[2];return i[0]=(1-(p+g))*v,i[1]=(u+y)*v,i[2]=(d-_)*v,i[3]=0,i[4]=(u-y)*P,i[5]=(1-(h+g))*P,i[6]=(m+x)*P,i[7]=0,i[8]=(d+_)*w,i[9]=(m-x)*w,i[10]=(1-(h+p))*w,i[11]=0,i[12]=e[0],i[13]=e[1],i[14]=e[2],i[15]=1,i}function Kx(i,t,e,n,o){let r=t[0],s=t[1],a=t[2],c=t[3],l=r+r,f=s+s,h=a+a,u=r*l,d=r*f,p=r*h,m=s*f,g=s*h,x=a*h,_=c*l,y=c*f,v=c*h,P=n[0],w=n[1],S=n[2],M=o[0],C=o[1],b=o[2],R=(1-(m+x))*P,O=(d+v)*P,A=(p-y)*P,k=(d-v)*w,V=(1-(u+x))*w,B=(g+_)*w,U=(p+y)*S,Qe=(g-_)*S,qo=(1-(u+m))*S;return i[0]=R,i[1]=O,i[2]=A,i[3]=0,i[4]=k,i[5]=V,i[6]=B,i[7]=0,i[8]=U,i[9]=Qe,i[10]=qo,i[11]=0,i[12]=e[0]+M-(R*M+k*C+U*b),i[13]=e[1]+C-(O*M+V*C+Qe*b),i[14]=e[2]+b-(A*M+B*C+qo*b),i[15]=1,i}function tc(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=e+e,a=n+n,c=o+o,l=e*s,f=n*s,h=n*a,u=o*s,d=o*a,p=o*c,m=r*s,g=r*a,x=r*c;return i[0]=1-h-p,i[1]=f+x,i[2]=u-g,i[3]=0,i[4]=f-x,i[5]=1-l-p,i[6]=d+m,i[7]=0,i[8]=u+g,i[9]=d-m,i[10]=1-l-h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,i}function ec(i,t,e,n,o,r,s){let a=1/(e-t),c=1/(o-n),l=1/(r-s);return i[0]=r*2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=r*2*c,i[6]=0,i[7]=0,i[8]=(e+t)*a,i[9]=(o+n)*c,i[10]=(s+r)*l,i[11]=-1,i[12]=0,i[13]=0,i[14]=s*r*2*l,i[15]=0,i}function Nh(i,t,e,n,o){let r=1/Math.tan(t/2);if(i[0]=r/e,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=r,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,o!=null&&o!==1/0){let s=1/(n-o);i[10]=(o+n)*s,i[14]=2*o*n*s}else i[10]=-1,i[14]=-2*n;return i}var ic=Nh;function Jx(i,t,e,n,o){let r=1/Math.tan(t/2);if(i[0]=r/e,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=r,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,o!=null&&o!==1/0){let s=1/(n-o);i[10]=o*s,i[14]=o*n*s}else i[10]=-1,i[14]=-n;return i}function Qx(i,t,e,n){let o=Math.tan(t.upDegrees*Math.PI/180),r=Math.tan(t.downDegrees*Math.PI/180),s=Math.tan(t.leftDegrees*Math.PI/180),a=Math.tan(t.rightDegrees*Math.PI/180),c=2/(s+a),l=2/(o+r);return i[0]=c,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=l,i[6]=0,i[7]=0,i[8]=-((s-a)*c*.5),i[9]=(o-r)*l*.5,i[10]=n/(e-n),i[11]=-1,i[12]=0,i[13]=0,i[14]=n*e/(e-n),i[15]=0,i}function Bh(i,t,e,n,o,r,s){let a=1/(t-e),c=1/(n-o),l=1/(r-s);return i[0]=-2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*c,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=2*l,i[11]=0,i[12]=(t+e)*a,i[13]=(o+n)*c,i[14]=(s+r)*l,i[15]=1,i}var nc=Bh;function tv(i,t,e,n,o,r,s){let a=1/(t-e),c=1/(n-o),l=1/(r-s);return i[0]=-2*a,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*c,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=l,i[11]=0,i[12]=(t+e)*a,i[13]=(o+n)*c,i[14]=r*l,i[15]=1,i}function oc(i,t,e,n){let o,r,s,a,c,l,f,h,u,d,p=t[0],m=t[1],g=t[2],x=n[0],_=n[1],y=n[2],v=e[0],P=e[1],w=e[2];return Math.abs(p-v)<1e-6&&Math.abs(m-P)<1e-6&&Math.abs(g-w)<1e-6?kh(i):(h=p-v,u=m-P,d=g-w,o=1/Math.sqrt(h*h+u*u+d*d),h*=o,u*=o,d*=o,r=_*d-y*u,s=y*h-x*d,a=x*u-_*h,o=Math.sqrt(r*r+s*s+a*a),o?(o=1/o,r*=o,s*=o,a*=o):(r=0,s=0,a=0),c=u*a-d*s,l=d*r-h*a,f=h*s-u*r,o=Math.sqrt(c*c+l*l+f*f),o?(o=1/o,c*=o,l*=o,f*=o):(c=0,l=0,f=0),i[0]=r,i[1]=c,i[2]=h,i[3]=0,i[4]=s,i[5]=l,i[6]=u,i[7]=0,i[8]=a,i[9]=f,i[10]=d,i[11]=0,i[12]=-(r*p+s*m+a*g),i[13]=-(c*p+l*m+f*g),i[14]=-(h*p+u*m+d*g),i[15]=1,i)}function ev(i,t,e,n){let o=t[0],r=t[1],s=t[2],a=n[0],c=n[1],l=n[2],f=o-e[0],h=r-e[1],u=s-e[2],d=f*f+h*h+u*u;d>0&&(d=1/Math.sqrt(d),f*=d,h*=d,u*=d);let p=c*u-l*h,m=l*f-a*u,g=a*h-c*f;return d=p*p+m*m+g*g,d>0&&(d=1/Math.sqrt(d),p*=d,m*=d,g*=d),i[0]=p,i[1]=m,i[2]=g,i[3]=0,i[4]=h*g-u*m,i[5]=u*p-f*g,i[6]=f*m-h*p,i[7]=0,i[8]=f,i[9]=h,i[10]=u,i[11]=0,i[12]=o,i[13]=r,i[14]=s,i[15]=1,i}function iv(i){return`mat4(${i[0]}, ${i[1]}, ${i[2]}, ${i[3]}, ${i[4]}, ${i[5]}, ${i[6]}, ${i[7]}, ${i[8]}, ${i[9]}, ${i[10]}, ${i[11]}, ${i[12]}, ${i[13]}, ${i[14]}, ${i[15]})`}function nv(i){return Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]+i[3]*i[3]+i[4]*i[4]+i[5]*i[5]+i[6]*i[6]+i[7]*i[7]+i[8]*i[8]+i[9]*i[9]+i[10]*i[10]+i[11]*i[11]+i[12]*i[12]+i[13]*i[13]+i[14]*i[14]+i[15]*i[15])}function ov(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i[2]=t[2]+e[2],i[3]=t[3]+e[3],i[4]=t[4]+e[4],i[5]=t[5]+e[5],i[6]=t[6]+e[6],i[7]=t[7]+e[7],i[8]=t[8]+e[8],i[9]=t[9]+e[9],i[10]=t[10]+e[10],i[11]=t[11]+e[11],i[12]=t[12]+e[12],i[13]=t[13]+e[13],i[14]=t[14]+e[14],i[15]=t[15]+e[15],i}function jh(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i[2]=t[2]-e[2],i[3]=t[3]-e[3],i[4]=t[4]-e[4],i[5]=t[5]-e[5],i[6]=t[6]-e[6],i[7]=t[7]-e[7],i[8]=t[8]-e[8],i[9]=t[9]-e[9],i[10]=t[10]-e[10],i[11]=t[11]-e[11],i[12]=t[12]-e[12],i[13]=t[13]-e[13],i[14]=t[14]-e[14],i[15]=t[15]-e[15],i}function rv(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i[2]=t[2]*e,i[3]=t[3]*e,i[4]=t[4]*e,i[5]=t[5]*e,i[6]=t[6]*e,i[7]=t[7]*e,i[8]=t[8]*e,i[9]=t[9]*e,i[10]=t[10]*e,i[11]=t[11]*e,i[12]=t[12]*e,i[13]=t[13]*e,i[14]=t[14]*e,i[15]=t[15]*e,i}function sv(i,t,e,n){return i[0]=t[0]+e[0]*n,i[1]=t[1]+e[1]*n,i[2]=t[2]+e[2]*n,i[3]=t[3]+e[3]*n,i[4]=t[4]+e[4]*n,i[5]=t[5]+e[5]*n,i[6]=t[6]+e[6]*n,i[7]=t[7]+e[7]*n,i[8]=t[8]+e[8]*n,i[9]=t[9]+e[9]*n,i[10]=t[10]+e[10]*n,i[11]=t[11]+e[11]*n,i[12]=t[12]+e[12]*n,i[13]=t[13]+e[13]*n,i[14]=t[14]+e[14]*n,i[15]=t[15]+e[15]*n,i}function av(i,t){return i[0]===t[0]&&i[1]===t[1]&&i[2]===t[2]&&i[3]===t[3]&&i[4]===t[4]&&i[5]===t[5]&&i[6]===t[6]&&i[7]===t[7]&&i[8]===t[8]&&i[9]===t[9]&&i[10]===t[10]&&i[11]===t[11]&&i[12]===t[12]&&i[13]===t[13]&&i[14]===t[14]&&i[15]===t[15]}function cv(i,t){let e=i[0],n=i[1],o=i[2],r=i[3],s=i[4],a=i[5],c=i[6],l=i[7],f=i[8],h=i[9],u=i[10],d=i[11],p=i[12],m=i[13],g=i[14],x=i[15],_=t[0],y=t[1],v=t[2],P=t[3],w=t[4],S=t[5],M=t[6],C=t[7],b=t[8],R=t[9],O=t[10],A=t[11],k=t[12],V=t[13],B=t[14],U=t[15];return Math.abs(e-_)<=1e-6*Math.max(1,Math.abs(e),Math.abs(_))&&Math.abs(n-y)<=1e-6*Math.max(1,Math.abs(n),Math.abs(y))&&Math.abs(o-v)<=1e-6*Math.max(1,Math.abs(o),Math.abs(v))&&Math.abs(r-P)<=1e-6*Math.max(1,Math.abs(r),Math.abs(P))&&Math.abs(s-w)<=1e-6*Math.max(1,Math.abs(s),Math.abs(w))&&Math.abs(a-S)<=1e-6*Math.max(1,Math.abs(a),Math.abs(S))&&Math.abs(c-M)<=1e-6*Math.max(1,Math.abs(c),Math.abs(M))&&Math.abs(l-C)<=1e-6*Math.max(1,Math.abs(l),Math.abs(C))&&Math.abs(f-b)<=1e-6*Math.max(1,Math.abs(f),Math.abs(b))&&Math.abs(h-R)<=1e-6*Math.max(1,Math.abs(h),Math.abs(R))&&Math.abs(u-O)<=1e-6*Math.max(1,Math.abs(u),Math.abs(O))&&Math.abs(d-A)<=1e-6*Math.max(1,Math.abs(d),Math.abs(A))&&Math.abs(p-k)<=1e-6*Math.max(1,Math.abs(p),Math.abs(k))&&Math.abs(m-V)<=1e-6*Math.max(1,Math.abs(m),Math.abs(V))&&Math.abs(g-B)<=1e-6*Math.max(1,Math.abs(g),Math.abs(B))&&Math.abs(x-U)<=1e-6*Math.max(1,Math.abs(x),Math.abs(U))}var lv=rn,fv=jh;var ht={};Ee(ht,{add:()=>rc,ceil:()=>hv,clone:()=>Uh,copy:()=>Gh,create:()=>Fh,cross:()=>vv,dist:()=>Ev,distance:()=>Zh,div:()=>Sv,divide:()=>$h,dot:()=>cc,equals:()=>bv,exactEquals:()=>Xh,floor:()=>uv,forEach:()=>Iv,fromValues:()=>Vh,inverse:()=>xv,len:()=>Lv,length:()=>_r,lerp:()=>lc,max:()=>pv,min:()=>dv,mul:()=>Mv,multiply:()=>qh,negate:()=>yv,normalize:()=>ac,random:()=>_v,round:()=>gv,scale:()=>sc,scaleAndAdd:()=>mv,set:()=>Wh,sqrDist:()=>Tv,sqrLen:()=>Av,squaredDistance:()=>Hh,squaredLength:()=>Pr,str:()=>wv,sub:()=>Cv,subtract:()=>Yh,transformMat4:()=>fc,transformQuat:()=>hc,zero:()=>Pv});function Fh(){let i=new j(4);return j!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0,i[3]=0),i}function Uh(i){let t=new j(4);return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t}function Vh(i,t,e,n){let o=new j(4);return o[0]=i,o[1]=t,o[2]=e,o[3]=n,o}function Gh(i,t){return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=t[3],i}function Wh(i,t,e,n,o){return i[0]=t,i[1]=e,i[2]=n,i[3]=o,i}function rc(i,t,e){return i[0]=t[0]+e[0],i[1]=t[1]+e[1],i[2]=t[2]+e[2],i[3]=t[3]+e[3],i}function Yh(i,t,e){return i[0]=t[0]-e[0],i[1]=t[1]-e[1],i[2]=t[2]-e[2],i[3]=t[3]-e[3],i}function qh(i,t,e){return i[0]=t[0]*e[0],i[1]=t[1]*e[1],i[2]=t[2]*e[2],i[3]=t[3]*e[3],i}function $h(i,t,e){return i[0]=t[0]/e[0],i[1]=t[1]/e[1],i[2]=t[2]/e[2],i[3]=t[3]/e[3],i}function hv(i,t){return i[0]=Math.ceil(t[0]),i[1]=Math.ceil(t[1]),i[2]=Math.ceil(t[2]),i[3]=Math.ceil(t[3]),i}function uv(i,t){return i[0]=Math.floor(t[0]),i[1]=Math.floor(t[1]),i[2]=Math.floor(t[2]),i[3]=Math.floor(t[3]),i}function dv(i,t,e){return i[0]=Math.min(t[0],e[0]),i[1]=Math.min(t[1],e[1]),i[2]=Math.min(t[2],e[2]),i[3]=Math.min(t[3],e[3]),i}function pv(i,t,e){return i[0]=Math.max(t[0],e[0]),i[1]=Math.max(t[1],e[1]),i[2]=Math.max(t[2],e[2]),i[3]=Math.max(t[3],e[3]),i}function gv(i,t){return i[0]=Ct(t[0]),i[1]=Ct(t[1]),i[2]=Ct(t[2]),i[3]=Ct(t[3]),i}function sc(i,t,e){return i[0]=t[0]*e,i[1]=t[1]*e,i[2]=t[2]*e,i[3]=t[3]*e,i}function mv(i,t,e,n){return i[0]=t[0]+e[0]*n,i[1]=t[1]+e[1]*n,i[2]=t[2]+e[2]*n,i[3]=t[3]+e[3]*n,i}function Zh(i,t){let e=t[0]-i[0],n=t[1]-i[1],o=t[2]-i[2],r=t[3]-i[3];return Math.sqrt(e*e+n*n+o*o+r*r)}function Hh(i,t){let e=t[0]-i[0],n=t[1]-i[1],o=t[2]-i[2],r=t[3]-i[3];return e*e+n*n+o*o+r*r}function _r(i){let t=i[0],e=i[1],n=i[2],o=i[3];return Math.sqrt(t*t+e*e+n*n+o*o)}function Pr(i){let t=i[0],e=i[1],n=i[2],o=i[3];return t*t+e*e+n*n+o*o}function yv(i,t){return i[0]=-t[0],i[1]=-t[1],i[2]=-t[2],i[3]=-t[3],i}function xv(i,t){return i[0]=1/t[0],i[1]=1/t[1],i[2]=1/t[2],i[3]=1/t[3],i}function ac(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=e*e+n*n+o*o+r*r;return s>0&&(s=1/Math.sqrt(s)),i[0]=e*s,i[1]=n*s,i[2]=o*s,i[3]=r*s,i}function cc(i,t){return i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3]}function vv(i,t,e,n){let o=e[0]*n[1]-e[1]*n[0],r=e[0]*n[2]-e[2]*n[0],s=e[0]*n[3]-e[3]*n[0],a=e[1]*n[2]-e[2]*n[1],c=e[1]*n[3]-e[3]*n[1],l=e[2]*n[3]-e[3]*n[2],f=t[0],h=t[1],u=t[2],d=t[3];return i[0]=h*l-u*c+d*a,i[1]=-(f*l)+u*s-d*r,i[2]=f*c-h*s+d*o,i[3]=-(f*a)+h*r-u*o,i}function lc(i,t,e,n){let o=t[0],r=t[1],s=t[2],a=t[3];return i[0]=o+n*(e[0]-o),i[1]=r+n*(e[1]-r),i[2]=s+n*(e[2]-s),i[3]=a+n*(e[3]-a),i}function _v(i,t){t=t===void 0?1:t;let e,n,o,r,s,a;do e=Yt()*2-1,n=Yt()*2-1,s=e*e+n*n;while(s>=1);do o=Yt()*2-1,r=Yt()*2-1,a=o*o+r*r;while(a>=1);let c=Math.sqrt((1-s)/a);return i[0]=t*e,i[1]=t*n,i[2]=t*o*c,i[3]=t*r*c,i}function fc(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3];return i[0]=e[0]*n+e[4]*o+e[8]*r+e[12]*s,i[1]=e[1]*n+e[5]*o+e[9]*r+e[13]*s,i[2]=e[2]*n+e[6]*o+e[10]*r+e[14]*s,i[3]=e[3]*n+e[7]*o+e[11]*r+e[15]*s,i}function hc(i,t,e){let n=t[0],o=t[1],r=t[2],s=e[0],a=e[1],c=e[2],l=e[3],f=l*n+a*r-c*o,h=l*o+c*n-s*r,u=l*r+s*o-a*n,d=-s*n-a*o-c*r;return i[0]=f*l+d*-s+h*-c-u*-a,i[1]=h*l+d*-a+u*-s-f*-c,i[2]=u*l+d*-c+f*-a-h*-s,i[3]=t[3],i}function Pv(i){return i[0]=0,i[1]=0,i[2]=0,i[3]=0,i}function wv(i){return`vec4(${i[0]}, ${i[1]}, ${i[2]}, ${i[3]})`}function Xh(i,t){return i[0]===t[0]&&i[1]===t[1]&&i[2]===t[2]&&i[3]===t[3]}function bv(i,t){let e=i[0],n=i[1],o=i[2],r=i[3],s=t[0],a=t[1],c=t[2],l=t[3];return Math.abs(e-s)<=1e-6*Math.max(1,Math.abs(e),Math.abs(s))&&Math.abs(n-a)<=1e-6*Math.max(1,Math.abs(n),Math.abs(a))&&Math.abs(o-c)<=1e-6*Math.max(1,Math.abs(o),Math.abs(c))&&Math.abs(r-l)<=1e-6*Math.max(1,Math.abs(r),Math.abs(l))}var Cv=Yh,Mv=qh,Sv=$h,Ev=Zh,Tv=Hh,Lv=_r,Av=Pr,Iv=(function(){let i=Fh();return function(t,e,n,o,r,s){let a,c;for(e||(e=4),n||(n=0),o?c=Math.min(o*e+n,t.length):c=t.length,a=n;a<c;a+=e)i[0]=t[a],i[1]=t[a+1],i[2]=t[a+2],i[3]=t[a+3],r(i,i,s),t[a]=i[0],t[a+1]=i[1],t[a+2]=i[2],t[a+3]=i[3];return t}})();var pc;(function(i){i[i.COL0ROW0=0]="COL0ROW0",i[i.COL0ROW1=1]="COL0ROW1",i[i.COL0ROW2=2]="COL0ROW2",i[i.COL0ROW3=3]="COL0ROW3",i[i.COL1ROW0=4]="COL1ROW0",i[i.COL1ROW1=5]="COL1ROW1",i[i.COL1ROW2=6]="COL1ROW2",i[i.COL1ROW3=7]="COL1ROW3",i[i.COL2ROW0=8]="COL2ROW0",i[i.COL2ROW1=9]="COL2ROW1",i[i.COL2ROW2=10]="COL2ROW2",i[i.COL2ROW3=11]="COL2ROW3",i[i.COL3ROW0=12]="COL3ROW0",i[i.COL3ROW1=13]="COL3ROW1",i[i.COL3ROW2=14]="COL3ROW2",i[i.COL3ROW3=15]="COL3ROW3"})(pc||(pc={}));var Ov=45*Math.PI/180,Rv=1,uc=.1,dc=500,kv=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),F=class extends li{static get IDENTITY(){return zv()}static get ZERO(){return Dv()}get ELEMENTS(){return 16}get RANK(){return 4}get INDICES(){return pc}constructor(t){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),arguments.length===1&&Array.isArray(t)?this.copy(t):this.identity()}copy(t){return this[0]=t[0],this[1]=t[1],this[2]=t[2],this[3]=t[3],this[4]=t[4],this[5]=t[5],this[6]=t[6],this[7]=t[7],this[8]=t[8],this[9]=t[9],this[10]=t[10],this[11]=t[11],this[12]=t[12],this[13]=t[13],this[14]=t[14],this[15]=t[15],this.check()}set(t,e,n,o,r,s,a,c,l,f,h,u,d,p,m,g){return this[0]=t,this[1]=e,this[2]=n,this[3]=o,this[4]=r,this[5]=s,this[6]=a,this[7]=c,this[8]=l,this[9]=f,this[10]=h,this[11]=u,this[12]=d,this[13]=p,this[14]=m,this[15]=g,this.check()}setRowMajor(t,e,n,o,r,s,a,c,l,f,h,u,d,p,m,g){return this[0]=t,this[1]=r,this[2]=l,this[3]=d,this[4]=e,this[5]=s,this[6]=f,this[7]=p,this[8]=n,this[9]=a,this[10]=h,this[11]=m,this[12]=o,this[13]=c,this[14]=u,this[15]=g,this.check()}toRowMajor(t){return t[0]=this[0],t[1]=this[4],t[2]=this[8],t[3]=this[12],t[4]=this[1],t[5]=this[5],t[6]=this[9],t[7]=this[13],t[8]=this[2],t[9]=this[6],t[10]=this[10],t[11]=this[14],t[12]=this[3],t[13]=this[7],t[14]=this[11],t[15]=this[15],t}identity(){return this.copy(kv)}fromObject(t){return this.check()}fromQuaternion(t){return tc(this,t),this.check()}frustum(t){let{left:e,right:n,bottom:o,top:r,near:s=uc,far:a=dc}=t;return a===1/0?Nv(this,e,n,o,r,s):ec(this,e,n,o,r,s,a),this.check()}lookAt(t){let{eye:e,center:n=[0,0,0],up:o=[0,1,0]}=t;return oc(this,e,n,o),this.check()}ortho(t){let{left:e,right:n,bottom:o,top:r,near:s=uc,far:a=dc}=t;return nc(this,e,n,o,r,s,a),this.check()}orthographic(t){let{fovy:e=Ov,aspect:n=Rv,focalDistance:o=1,near:r=uc,far:s=dc}=t;Kh(e);let a=e/2,c=o*Math.tan(a),l=c*n;return this.ortho({left:-l,right:l,bottom:-c,top:c,near:r,far:s})}perspective(t){let{fovy:e=45*Math.PI/180,aspect:n=1,near:o=.1,far:r=500}=t;return Kh(e),ic(this,e,n,o,r),this.check()}determinant(){return $a(this)}getScale(t=[-0,-0,-0]){return t[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),t[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),t[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),t}getTranslation(t=[-0,-0,-0]){return t[0]=this[12],t[1]=this[13],t[2]=this[14],t}getRotation(t,e){t=t||[-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0],e=e||[-0,-0,-0];let n=this.getScale(e),o=1/n[0],r=1/n[1],s=1/n[2];return t[0]=this[0]*o,t[1]=this[1]*r,t[2]=this[2]*s,t[3]=0,t[4]=this[4]*o,t[5]=this[5]*r,t[6]=this[6]*s,t[7]=0,t[8]=this[8]*o,t[9]=this[9]*r,t[10]=this[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,t}getRotationMatrix3(t,e){t=t||[-0,-0,-0,-0,-0,-0,-0,-0,-0],e=e||[-0,-0,-0];let n=this.getScale(e),o=1/n[0],r=1/n[1],s=1/n[2];return t[0]=this[0]*o,t[1]=this[1]*r,t[2]=this[2]*s,t[3]=this[4]*o,t[4]=this[5]*r,t[5]=this[6]*s,t[6]=this[8]*o,t[7]=this[9]*r,t[8]=this[10]*s,t}transpose(){return Ya(this,this),this.check()}invert(){return qa(this,this),this.check()}multiplyLeft(t){return rn(this,t,this),this.check()}multiplyRight(t){return rn(this,this,t),this.check()}rotateX(t){return Ka(this,this,t),this.check()}rotateY(t){return Ja(this,this,t),this.check()}rotateZ(t){return Qa(this,this,t),this.check()}rotateXYZ(t){return this.rotateX(t[0]).rotateY(t[1]).rotateZ(t[2])}rotateAxis(t,e){return Xa(this,this,t,e),this.check()}scale(t){return Ha(this,this,Array.isArray(t)?t:[t,t,t]),this.check()}translate(t){return Za(this,this,t),this.check()}transform(t,e){return t.length===4?(e=fc(e||[-0,-0,-0,-0],t,this),ye(e,4),e):this.transformAsPoint(t,e)}transformAsPoint(t,e){let{length:n}=t,o;switch(n){case 2:o=ka(e||[-0,-0],t,this);break;case 3:o=ke(e||[-0,-0,-0],t,this);break;default:throw new Error("Illegal vector")}return ye(o,t.length),o}transformAsVector(t,e){let n;switch(t.length){case 2:n=mh(e||[-0,-0],t,this);break;case 3:n=hr(e||[-0,-0,-0],t,this);break;default:throw new Error("Illegal vector")}return ye(n,t.length),n}transformPoint(t,e){return this.transformAsPoint(t,e)}transformVector(t,e){return this.transformAsPoint(t,e)}transformDirection(t,e){return this.transformAsVector(t,e)}makeRotationX(t){return this.identity().rotateX(t)}makeTranslation(t,e,n){return this.identity().translate([t,e,n])}},wr,br;function Dv(){return wr||(wr=new F([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),Object.freeze(wr)),wr}function zv(){return br||(br=new F,Object.freeze(br)),br}function Kh(i){if(i>Math.PI*2)throw Error("expected radians")}function Nv(i,t,e,n,o,r){let s=2*r/(e-t),a=2*r/(o-n),c=(e+t)/(e-t),l=(o+n)/(o-n),f=-1,h=-1,u=-2*r;return i[0]=s,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=a,i[6]=0,i[7]=0,i[8]=c,i[9]=l,i[10]=f,i[11]=h,i[12]=0,i[13]=0,i[14]=u,i[15]=0,i}function Jh(){let i=new j(4);return j!=Float32Array&&(i[0]=0,i[1]=0,i[2]=0),i[3]=1,i}function Qh(i){return i[0]=0,i[1]=0,i[2]=0,i[3]=1,i}function gc(i,t,e){e=e*.5;let n=Math.sin(e);return i[0]=n*t[0],i[1]=n*t[1],i[2]=n*t[2],i[3]=Math.cos(e),i}function mc(i,t,e){let n=t[0],o=t[1],r=t[2],s=t[3],a=e[0],c=e[1],l=e[2],f=e[3];return i[0]=n*f+s*a+o*l-r*c,i[1]=o*f+s*c+r*a-n*l,i[2]=r*f+s*l+n*c-o*a,i[3]=s*f-n*a-o*c-r*l,i}function tu(i,t,e){e*=.5;let n=t[0],o=t[1],r=t[2],s=t[3],a=Math.sin(e),c=Math.cos(e);return i[0]=n*c+s*a,i[1]=o*c+r*a,i[2]=r*c-o*a,i[3]=s*c-n*a,i}function eu(i,t,e){e*=.5;let n=t[0],o=t[1],r=t[2],s=t[3],a=Math.sin(e),c=Math.cos(e);return i[0]=n*c-r*a,i[1]=o*c+s*a,i[2]=r*c+n*a,i[3]=s*c-o*a,i}function iu(i,t,e){e*=.5;let n=t[0],o=t[1],r=t[2],s=t[3],a=Math.sin(e),c=Math.cos(e);return i[0]=n*c+o*a,i[1]=o*c-n*a,i[2]=r*c+s*a,i[3]=s*c-r*a,i}function nu(i,t){let e=t[0],n=t[1],o=t[2];return i[0]=e,i[1]=n,i[2]=o,i[3]=Math.sqrt(Math.abs(1-e*e-n*n-o*o)),i}function sn(i,t,e,n){let o=t[0],r=t[1],s=t[2],a=t[3],c=e[0],l=e[1],f=e[2],h=e[3],u,d,p,m,g;return u=o*c+r*l+s*f+a*h,u<0&&(u=-u,c=-c,l=-l,f=-f,h=-h),1-u>1e-6?(d=Math.acos(u),g=Math.sin(d),p=Math.sin((1-n)*d)/g,m=Math.sin(n*d)/g):(p=1-n,m=n),i[0]=p*o+m*c,i[1]=p*r+m*l,i[2]=p*s+m*f,i[3]=p*a+m*h,i}function ou(i,t){let e=t[0],n=t[1],o=t[2],r=t[3],s=e*e+n*n+o*o+r*r,a=s?1/s:0;return i[0]=-e*a,i[1]=-n*a,i[2]=-o*a,i[3]=r*a,i}function ru(i,t){return i[0]=-t[0],i[1]=-t[1],i[2]=-t[2],i[3]=t[3],i}function yc(i,t){let e=t[0]+t[4]+t[8],n;if(e>0)n=Math.sqrt(e+1),i[3]=.5*n,n=.5/n,i[0]=(t[5]-t[7])*n,i[1]=(t[6]-t[2])*n,i[2]=(t[1]-t[3])*n;else{let o=0;t[4]>t[0]&&(o=1),t[8]>t[o*3+o]&&(o=2);let r=(o+1)%3,s=(o+2)%3;n=Math.sqrt(t[o*3+o]-t[r*3+r]-t[s*3+s]+1),i[o]=.5*n,n=.5/n,i[3]=(t[r*3+s]-t[s*3+r])*n,i[r]=(t[r*3+o]+t[o*3+r])*n,i[s]=(t[s*3+o]+t[o*3+s])*n}return i}var su=rc;var au=sc,cu=cc,lu=lc,fu=_r;var hu=Pr;var uu=ac;var du=(function(){let i=dr(),t=pr(1,0,0),e=pr(0,1,0);return function(n,o,r){let s=en(o,r);return s<-.999999?(Re(i,t,o),Fa(i)<1e-6&&Re(i,e,o),Da(i,i),gc(n,i,Math.PI),n):s>.999999?(n[0]=0,n[1]=0,n[2]=0,n[3]=1,n):(Re(i,o,r),n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=1+s,uu(n,n))}})(),DA=(function(){let i=Jh(),t=Jh();return function(e,n,o,r,s,a){return sn(i,n,s,a),sn(t,o,r,a),sn(e,i,t,2*a*(1-a)),e}})(),zA=(function(){let i=Sh();return function(t,e,n,o){return i[0]=n[0],i[3]=n[1],i[6]=n[2],i[1]=o[0],i[4]=o[1],i[7]=o[2],i[2]=-e[0],i[5]=-e[1],i[8]=-e[2],uu(t,yc(t,i))}})();var jv=[0,0,0,1],fi=class extends me{constructor(t=0,e=0,n=0,o=1){super(-0,-0,-0,-0),Array.isArray(t)&&arguments.length===1?this.copy(t):this.set(t,e,n,o)}copy(t){return this[0]=t[0],this[1]=t[1],this[2]=t[2],this[3]=t[3],this.check()}set(t,e,n,o){return this[0]=t,this[1]=e,this[2]=n,this[3]=o,this.check()}fromObject(t){return this[0]=t.x,this[1]=t.y,this[2]=t.z,this[3]=t.w,this.check()}fromMatrix3(t){return yc(this,t),this.check()}fromAxisRotation(t,e){return gc(this,t,e),this.check()}identity(){return Qh(this),this.check()}setAxisAngle(t,e){return this.fromAxisRotation(t,e)}get ELEMENTS(){return 4}get x(){return this[0]}set x(t){this[0]=N(t)}get y(){return this[1]}set y(t){this[1]=N(t)}get z(){return this[2]}set z(t){this[2]=N(t)}get w(){return this[3]}set w(t){this[3]=N(t)}len(){return fu(this)}lengthSquared(){return hu(this)}dot(t){return cu(this,t)}rotationTo(t,e){return du(this,t,e),this.check()}add(t){return su(this,this,t),this.check()}calculateW(){return nu(this,this),this.check()}conjugate(){return ru(this,this),this.check()}invert(){return ou(this,this),this.check()}lerp(t,e,n){return n===void 0?this.lerp(this,t,e):(lu(this,t,e,n),this.check())}multiplyRight(t){return mc(this,this,t),this.check()}multiplyLeft(t){return mc(this,t,this),this.check()}normalize(){let t=this.len(),e=t>0?1/t:0;return this[0]=this[0]*e,this[1]=this[1]*e,this[2]=this[2]*e,this[3]=this[3]*e,t===0&&(this[3]=1),this.check()}rotateX(t){return tu(this,this,t),this.check()}rotateY(t){return eu(this,this,t),this.check()}rotateZ(t){return iu(this,this,t),this.check()}scale(t){return au(this,this,t),this.check()}slerp(t,e,n){let o,r,s;switch(arguments.length){case 1:({start:o=jv,target:r,ratio:s}=t);break;case 2:o=this,r=t,s=e;break;default:o=t,r=e,s=n}return sn(this,o,r,s),this.check()}transformVector4(t,e=new yr){return hc(e,t,this),ye(e,4)}lengthSq(){return this.lengthSquared()}setFromAxisAngle(t,e){return this.setAxisAngle(t,e)}premultiply(t){return this.multiplyLeft(t)}multiply(t){return this.multiplyRight(t)}};var an={};Ee(an,{EPSILON1:()=>Fv,EPSILON10:()=>Hv,EPSILON11:()=>Xv,EPSILON12:()=>Kv,EPSILON13:()=>Jv,EPSILON14:()=>Qv,EPSILON15:()=>t_,EPSILON16:()=>e_,EPSILON17:()=>i_,EPSILON18:()=>n_,EPSILON19:()=>o_,EPSILON2:()=>Uv,EPSILON20:()=>r_,EPSILON3:()=>Vv,EPSILON4:()=>Gv,EPSILON5:()=>Wv,EPSILON6:()=>Yv,EPSILON7:()=>qv,EPSILON8:()=>$v,EPSILON9:()=>Zv,PI_OVER_FOUR:()=>a_,PI_OVER_SIX:()=>c_,PI_OVER_TWO:()=>s_,TWO_PI:()=>l_});var Fv=.1,Uv=.01,Vv=.001,Gv=1e-4,Wv=1e-5,Yv=1e-6,qv=1e-7,$v=1e-8,Zv=1e-9,Hv=1e-10,Xv=1e-11,Kv=1e-12,Jv=1e-13,Qv=1e-14,t_=1e-15,e_=1e-16,i_=1e-17,n_=1e-18,o_=1e-19,r_=1e-20,s_=Math.PI/2,a_=Math.PI/4,c_=Math.PI/6,l_=Math.PI*2;var f_=`struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,pu=`layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,xc={name:"layer",source:f_,vs:pu,fs:pu,getUniforms:i=>({opacity:Math.pow(i.opacity,.45454545454545453)}),uniformTypes:{opacity:"f32"}};var h_=`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,ut={name:"color",dependencies:[],source:h_,getUniforms:i=>({})};var u_=`const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry_: VertexGeometry = VertexGeometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec2<f32>(0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0)
);

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,gu="#define SMOOTH_EDGE_RADIUS 0.5",d_=`${gu}

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0)
);
`,p_=`${gu}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,Cr={name:"geometry",source:u_,vs:d_,fs:p_};var I;(function(i){i[i.Start=1]="Start",i[i.Move=2]="Move",i[i.End=4]="End",i[i.Cancel=8]="Cancel"})(I||(I={}));var W;(function(i){i[i.None=0]="None",i[i.Left=1]="Left",i[i.Right=2]="Right",i[i.Up=4]="Up",i[i.Down=8]="Down",i[i.Horizontal=3]="Horizontal",i[i.Vertical=12]="Vertical",i[i.All=15]="All"})(W||(W={}));var T;(function(i){i[i.Possible=1]="Possible",i[i.Began=2]="Began",i[i.Changed=4]="Changed",i[i.Ended=8]="Ended",i[i.Recognized=8]="Recognized",i[i.Cancelled=16]="Cancelled",i[i.Failed=32]="Failed"})(T||(T={}));var mu="compute",vc="auto",De="manipulation",ze="none",cn="pan-x",ln="pan-y";function _c(i){if(i.includes(ze))return ze;let t=i.includes(cn),e=i.includes(ln);return t&&e?ze:t||e?t?cn:ln:i.includes(De)?De:vc}var fn=class{constructor(t,e){this.actions="",this.manager=t,this.set(e)}set(t){t===mu&&(t=this.compute()),this.manager.element&&(this.manager.element.style.touchAction=t,this.actions=t)}update(){this.set(this.manager.options.touchAction)}compute(){let t=[];for(let e of this.manager.recognizers)e.options.enable&&(t=t.concat(e.getTouchAction()));return _c(t.join(" "))}};function hi(i){return i.trim().split(/\s+/g)}function Mr(i,t,e){if(i)for(let n of hi(t))i.addEventListener(n,e,!1)}function Sr(i,t,e){if(i)for(let n of hi(t))i.removeEventListener(n,e,!1)}function Pc(i){return(i.ownerDocument||i).defaultView}function wc(i,t){let e=i;for(;e;){if(e===t)return!0;e=e.parentNode}return!1}function Er(i){let t=i.length;if(t===1)return{x:Math.round(i[0].clientX),y:Math.round(i[0].clientY)};let e=0,n=0,o=0;for(;o<t;)e+=i[o].clientX,n+=i[o].clientY,o++;return{x:Math.round(e/t),y:Math.round(n/t)}}function bc(i){let t=[],e=0;for(;e<i.pointers.length;)t[e]={clientX:Math.round(i.pointers[e].clientX),clientY:Math.round(i.pointers[e].clientY)},e++;return{timeStamp:Date.now(),pointers:t,center:Er(t),deltaX:i.deltaX,deltaY:i.deltaY}}function ui(i,t){let e=t.x-i.x,n=t.y-i.y;return Math.sqrt(e*e+n*n)}function hn(i,t){let e=t.clientX-i.clientX,n=t.clientY-i.clientY;return Math.sqrt(e*e+n*n)}function yu(i,t){let e=t.x-i.x,n=t.y-i.y;return Math.atan2(n,e)*180/Math.PI}function Cc(i,t){let e=t.clientX-i.clientX,n=t.clientY-i.clientY;return Math.atan2(n,e)*180/Math.PI}function di(i,t){return i===t?W.None:Math.abs(i)>=Math.abs(t)?i<0?W.Left:W.Right:t<0?W.Up:W.Down}function xu(i,t){let e=t.center,n=i.offsetDelta,o=i.prevDelta,r=i.prevInput;return(t.eventType===I.Start||r?.eventType===I.End)&&(o=i.prevDelta={x:r?.deltaX||0,y:r?.deltaY||0},n=i.offsetDelta={x:e.x,y:e.y}),{deltaX:o.x+(e.x-n.x),deltaY:o.y+(e.y-n.y)}}function Tr(i,t,e){return{x:t/i||0,y:e/i||0}}function vu(i,t){return hn(t[0],t[1])/hn(i[0],i[1])}function _u(i,t){return Cc(t[1],t[0])-Cc(i[1],i[0])}function Pu(i,t){let e=i.lastInterval||t,n=t.timeStamp-e.timeStamp,o,r,s,a;if(t.eventType!==I.Cancel&&(n>25||e.velocity===void 0)){let c=t.deltaX-e.deltaX,l=t.deltaY-e.deltaY,f=Tr(n,c,l);r=f.x,s=f.y,o=Math.abs(f.x)>Math.abs(f.y)?f.x:f.y,a=di(c,l),i.lastInterval=t}else o=e.velocity,r=e.velocityX,s=e.velocityY,a=e.direction;t.velocity=o,t.velocityX=r,t.velocityY=s,t.direction=a}function Mc(i,t){return"pointerId"in i?i.pointerId:t}function wu(i,t){i.movementOrigin=new Map(t.map((e,n)=>[Mc(e,n),{clientX:e.clientX,clientY:e.clientY}])),i.firstMovementTime=void 0}function m_(i,t){let e=t.pointers.map(Mc);if(i.movementOrigin?.size===e.length&&e.every(o=>i.movementOrigin.has(o))||wu(i,t.pointers),t.distancePerPointer=t.pointers.map((o,r)=>hn(i.movementOrigin.get(e[r]),o)),t.eventType&I.Move&&t.distancePerPointer.some(o=>o>0)&&(i.firstMovementTime??(i.firstMovementTime=t.timeStamp)),t.movementDeltaTime=i.firstMovementTime===void 0?0:t.timeStamp-i.firstMovementTime,t.eventType&(I.End|I.Cancel)){let o=t.changedPointers.map(r=>Mc(r,t.pointers.indexOf(r)));wu(i,t.pointers.filter((r,s)=>!o.includes(e[s])))}}function bu(i,t){let{session:e}=i,{pointers:n}=t,{length:o}=n;e.firstInput||(e.firstInput=bc(t)),o>1&&!e.firstMultiple?e.firstMultiple=bc(t):o===1&&(e.firstMultiple=!1);let{firstInput:r,firstMultiple:s}=e,a=s?s.center:r.center,c=t.center=Er(n);t.timeStamp=Date.now(),t.deltaTime=t.timeStamp-r.timeStamp,m_(e,t),t.angle=yu(a,c),t.distance=ui(a,c);let{deltaX:l,deltaY:f}=xu(e,t);t.deltaX=l,t.deltaY=f,t.offsetDirection=di(t.deltaX,t.deltaY);let h=Tr(t.deltaTime,t.deltaX,t.deltaY);t.overallVelocityX=h.x,t.overallVelocityY=h.y,t.overallVelocity=Math.abs(h.x)>Math.abs(h.y)?h.x:h.y,t.scale=s?vu(s.pointers,n):1,t.rotation=s?_u(s.pointers,n):0,t.maxPointers=e.prevInput?t.pointers.length>e.prevInput.maxPointers?t.pointers.length:e.prevInput.maxPointers:t.pointers.length;let u=i.element;return wc(t.srcEvent.target,u)&&(u=t.srcEvent.target),t.target=u,Pu(e,t),t}function Cu(i,t,e){let n=e.pointers.length,o=e.changedPointers.length,r=t&I.Start&&n-o===0,s=t&(I.End|I.Cancel)&&n-o===0;e.isFirst=!!r,e.isFinal=!!s,r&&(i.session={}),e.eventType=t;let a=bu(i,e);i.emit("hammer.input",a),i.recognize(a),i.session.prevInput=a}var un=class{constructor(t){this.evEl="",this.evWin="",this.evTarget="",this.domHandler=e=>{this.manager.options.enable&&this.handler(e)},this.manager=t,this.element=t.element,this.target=t.options.inputTarget||t.element}callback(t,e){Cu(this.manager,t,e)}init(){Mr(this.element,this.evEl,this.domHandler),Mr(this.target,this.evTarget,this.domHandler),Mr(Pc(this.element),this.evWin,this.domHandler)}destroy(){Sr(this.element,this.evEl,this.domHandler),Sr(this.target,this.evTarget,this.domHandler),Sr(Pc(this.element),this.evWin,this.domHandler)}};var y_={pointerdown:I.Start,pointermove:I.Move,pointerup:I.End,pointercancel:I.Cancel,pointerout:I.Cancel},x_="pointerdown",v_="pointermove pointerup pointercancel",dn=class extends un{constructor(t){super(t),this.evEl=x_,this.evWin=v_,this.store=this.manager.session.pointerEvents=[],this.init()}handler(t){let{store:e}=this,n=!1,o=y_[t.type],r=t.pointerType,s=r==="touch",a=e.findIndex(c=>c.pointerId===t.pointerId);o&I.Start&&(t.buttons||s)?a<0&&(e.push(t),a=e.length-1):o&(I.End|I.Cancel)&&(n=!0),!(a<0)&&(e[a]=t,this.callback(o,{pointers:e,changedPointers:[t],eventType:o,pointerType:r,srcEvent:t}),n&&e.splice(a,1))}};var __=["","webkit","Moz","MS","ms","o"];function Mu(i,t){let e=t[0].toUpperCase()+t.slice(1);for(let n of __){let o=n?n+e:t;if(o in i)return o}}var P_=1,Su=2,Eu={touchAction:"compute",enable:!0,inputTarget:null,cssProps:{userSelect:"none",userDrag:"none",touchCallout:"none",tapHighlightColor:"rgba(0,0,0,0)"}},pn=class{constructor(t,e){this.options={...Eu,...e,cssProps:{...Eu.cssProps,...e.cssProps},inputTarget:e.inputTarget||t},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=t,this.input=new dn(this),this.touchAction=new fn(this,this.options.touchAction),this.toggleCssProps(!0)}set(t){return Object.assign(this.options,t),t.touchAction&&this.touchAction.update(),t.inputTarget&&(this.input.destroy(),this.input.target=t.inputTarget,this.input.init()),this}stop(t){this.session.stopped=t?Su:P_}recognize(t){let{session:e}=this;if(e.stopped)return;this.session.prevented&&t.srcEvent.preventDefault();let n,{recognizers:o}=this,{curRecognizer:r}=e;(!r||r&&r.state&T.Recognized)&&(r=e.curRecognizer=null);let s=0;for(;s<o.length;)n=o[s],e.stopped!==Su&&(!r||n===r||n.canRecognizeWith(r))?n.recognize(t):n.reset(),!r&&n.state&(T.Began|T.Changed|T.Ended)&&(r=e.curRecognizer=n),s++}get(t){let{recognizers:e}=this;for(let n=0;n<e.length;n++)if(e[n].options.event===t)return e[n];return null}add(t){if(Array.isArray(t)){for(let n of t)this.add(n);return this}let e=this.get(t.options.event);return e&&this.remove(e),this.recognizers.push(t),t.manager=this,this.touchAction.update(),t}remove(t){if(Array.isArray(t)){for(let n of t)this.remove(n);return this}let e=typeof t=="string"?this.get(t):t;if(e){let{recognizers:n}=this,o=n.indexOf(e);o!==-1&&(n.splice(o,1),this.touchAction.update())}return this}on(t,e){if(!t||!e)return;let{handlers:n}=this;for(let o of hi(t))n[o]=n[o]||[],n[o].push(e)}off(t,e){if(!t)return;let{handlers:n}=this;for(let o of hi(t))e?n[o]&&n[o].splice(n[o].indexOf(e),1):delete n[o]}emit(t,e){let n=this.handlers[t]&&this.handlers[t].slice();if(!n||!n.length)return;let o=e;o.type=t,o.preventDefault=function(){e.srcEvent.preventDefault()};let r=0;for(;r<n.length;)n[r](o),r++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(t){let{element:e}=this;if(e){for(let[n,o]of Object.entries(this.options.cssProps)){let r=Mu(e.style,n);t?(this.oldCssProps[r]=e.style[r],e.style[r]=o):e.style[r]=this.oldCssProps[r]||""}t||(this.oldCssProps={})}}};var w_=1;function Tu(){return w_++}function Sc(i){return i&T.Cancelled?"cancel":i&T.Ended?"end":i&T.Changed?"move":i&T.Began?"start":""}var It=class{constructor(t){this.options=t,this.id=Tu(),this.state=T.Possible,this.simultaneous={},this.requireFail=[]}set(t){return Object.assign(this.options,t),this.manager.touchAction.update(),this}recognizeWith(t){if(Array.isArray(t)){for(let o of t)this.recognizeWith(o);return this}let e;if(typeof t=="string"){if(e=this.manager.get(t),!e)throw new Error(`Cannot find recognizer ${t}`)}else e=t;let{simultaneous:n}=this;return n[e.id]||(n[e.id]=e,e.recognizeWith(this)),this}dropRecognizeWith(t){if(Array.isArray(t)){for(let n of t)this.dropRecognizeWith(n);return this}let e;return typeof t=="string"?e=this.manager.get(t):e=t,e&&delete this.simultaneous[e.id],this}requireFailure(t){if(Array.isArray(t)){for(let o of t)this.requireFailure(o);return this}let e;if(typeof t=="string"){if(e=this.manager.get(t),!e)throw new Error(`Cannot find recognizer ${t}`)}else e=t;let{requireFail:n}=this;return n.indexOf(e)===-1&&(n.push(e),e.requireFailure(this)),this}dropRequireFailure(t){if(Array.isArray(t)){for(let n of t)this.dropRequireFailure(n);return this}let e;if(typeof t=="string"?e=this.manager.get(t):e=t,e){let n=this.requireFail.indexOf(e);n>-1&&this.requireFail.splice(n,1)}return this}hasRequireFailures(){return!!this.requireFail.find(t=>t.options.enable)}canRecognizeWith(t){return!!this.simultaneous[t.id]}emit(t){if(!t)return;let{state:e}=this;e<T.Ended&&this.manager.emit(this.options.event+Sc(e),t),this.manager.emit(this.options.event,t),t.additionalEvent&&this.manager.emit(t.additionalEvent,t),e>=T.Ended&&this.manager.emit(this.options.event+Sc(e),t)}tryEmit(t){this.canEmit()?this.emit(t):this.state=T.Failed}canEmit(){let t=0;for(;t<this.requireFail.length;){if(!(this.requireFail[t].state&(T.Failed|T.Possible)))return!1;t++}return!0}recognize(t){let e={...t};if(!this.options.enable){this.reset(),this.state=T.Failed;return}this.state&(T.Recognized|T.Cancelled|T.Failed)&&(this.state=T.Possible),this.state=this.process(e),this.state&(T.Began|T.Changed|T.Ended|T.Cancelled)&&this.tryEmit(e)}getEventNames(){return[this.options.event]}reset(){}};function b_(i){return Math.abs(((i+180)%360+360)%360-180)}function C_(i,t){return(t.distance===void 0||i.distance>=t.distance)&&(t.distancePerPointer===void 0||i.distancePerPointer.length>0&&i.distancePerPointer.every(e=>e>=t.distancePerPointer))&&(t.movementDeltaTime===void 0||i.movementDeltaTime>=t.movementDeltaTime)&&(t.rotation===void 0||b_(i.rotation)>=t.rotation)&&(t.scale===void 0||Math.abs(i.scale-1)>=t.scale)}var Ne=class extends It{attrTest(t){let e=this.options.pointers;return e===0||t.pointers.length===e}coherentTest(t){let e=this.options.coherent;return!e?.length||e.some(n=>C_(t,n))}process(t){let{state:e}=this,{eventType:n}=t,o=e&(T.Began|T.Changed),r=this.attrTest(t);return o&&(n&I.Cancel||!r)?e|T.Cancelled:o||r?n&I.End?e|T.Ended:e&T.Began?e|T.Changed:T.Began:T.Failed}};var M_=["","start","move","end","cancel"],pi=class extends It{constructor(t={}){super({enable:!0,event:"doubleclickdrag",pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...t}),this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[De]}getEventNames(){return M_.map(t=>this.options.event+t)}process(t){let{options:e}=this;return t.pointers.length===e.pointers?t.eventType&I.Start?this._handleStart(t):t.eventType&I.Move?this._handleMove(t):t.eventType&I.Cancel?this._handleEnd(t,!0):t.eventType&I.End?this._handleEnd(t,!1):T.Failed:(this.reset(),T.Failed)}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(t){if(t){if(this.state===T.Began){if(!this._drag?.active||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,t),this.manager.emit(this.options.event,t);return}if(this.state===T.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,t),this.manager.emit(this.options.event,t);return}if(this.state===T.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,t),this.manager.emit(`${this.options.event}end`,t),this._emittedStart=!1;return}if(this.state===T.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,t),this.manager.emit(`${this.options.event}cancel`,t),this._emittedStart=!1}}}_handleStart(t){let e=this._getPointerId(t);return this._lastTap&&this._isTapMatch(t,this._lastTap)?(this._tapStart=null,this._lastTap=null,this._drag={startCenter:t.center,pointerId:e,active:!1},this._emittedStart=!1,T.Began):(this._tapStart={center:t.center,timeStamp:t.timeStamp,pointerId:e},this._lastTap=null,this._drag=null,this._emittedStart=!1,T.Failed)}_handleMove(t){if(!this._drag||!this._isSamePointer(t,this._drag.pointerId))return T.Failed;let e=this._drag.startCenter.y-t.center.y;return!this._drag.active&&Math.abs(e)<this.options.dragThreshold?T.Began:(this._drag.active=!0,t.scale=Math.pow(2,e/this.options.pixelsPerScale),this._emittedStart?T.Changed:T.Began)}_handleEnd(t,e){if(this._drag&&this._isSamePointer(t,this._drag.pointerId)){let{active:n,startCenter:o}=this._drag;if(this._drag=null,this._tapStart=null,this._lastTap=null,!n)return this._emittedStart=!1,T.Failed;let r=o.y-t.center.y;return t.scale=Math.pow(2,r/this.options.pixelsPerScale),e?T.Cancelled:T.Ended}return!this._tapStart||!this._isSamePointer(t,this._tapStart.pointerId)?(e&&this.reset(),T.Failed):(this._isValidTap(t)?this._lastTap={center:t.center,timeStamp:t.timeStamp,pointerId:this._tapStart.pointerId}:this._lastTap=null,this._tapStart=null,T.Failed)}_isTapMatch(t,e){return t.timeStamp-e.timeStamp<=this.options.interval&&ui(t.center,e.center)<=this.options.threshold}_isValidTap(t){return t.deltaTime<=this.options.time&&t.distance<=this.options.threshold}_getPointerId(t){return"pointerId"in t.srcEvent?t.srcEvent.pointerId:null}_isSamePointer(t,e){return e===null||this._getPointerId(t)===e}};var Be=class extends It{constructor(t={}){super({enable:!0,event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...t}),this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[De]}process(t){let{options:e}=this,n=t.pointers.length===e.pointers,o=t.distance<e.threshold,r=t.deltaTime<e.time;if(this.reset(),t.eventType&I.Start&&this.count===0)return this.failTimeout();if(o&&r&&n){if(t.eventType!==I.End)return this.failTimeout();let s=this.pTime?t.timeStamp-this.pTime<e.interval:!0,a=!this.pCenter||ui(this.pCenter,t.center)<e.posThreshold;if(this.pTime=t.timeStamp,this.pCenter=t.center,!a||!s?this.count=1:this.count+=1,this._input=t,this.count%e.taps===0)return this.hasRequireFailures()?(this._timer=setTimeout(()=>{this.state=T.Recognized,this.tryEmit(this._input)},e.interval),T.Began):T.Recognized}return T.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=T.Failed},this.options.interval),T.Failed}reset(){clearTimeout(this._timer)}emit(t){this.state===T.Recognized&&(t.tapCount=this.count,this.manager.emit(this.options.event,t))}};var gi=class extends Ne{constructor(){super(...arguments),this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=t=>{t.device==="trackpad"&&this.handleTrackpadEvent(t)}}set(t){let{wheelSession:e,...n}=t;return e&&e!==this.wheelSession&&(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=null,this.wheelSession=e),super.set(n),this.updateWheelSessionSubscription(),this}getTrackpadInput(t,e={}){let{srcEvent:n}=t,o=e.deltaX??t.deltaX,r=e.deltaY??t.deltaY,s=di(o,r),a=Math.sqrt(t.deltaX*t.deltaX+t.deltaY*t.deltaY),c=n;return{pointers:[c,c],changedPointers:[c,c],pointerType:"trackpad",srcEvent:c,eventType:t.eventType,timeStamp:t.timeStamp,deltaTime:t.deltaTime,center:t.center,deltaX:o,deltaY:r,angle:Math.atan2(r,o)*180/Math.PI,distance:Math.sqrt(o*o+r*r),distancePerPointer:[a,a],movementDeltaTime:t.deltaTime,scale:1,rotation:0,direction:s,offsetDirection:s,velocity:t.velocity,velocityX:t.velocityX,velocityY:t.velocityY,overallVelocity:t.overallVelocity,overallVelocityX:t.overallVelocityX,overallVelocityY:t.overallVelocityY,maxPointers:2,target:n.target||this.manager.element,additionalEvent:"",...e}}updateWheelSessionSubscription(){let t=!!(this.wheelSession&&this.options.enable&&this.options.trackpad&&this.options.pointers===2);t&&!this.wheelSessionUnsubscribe?this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent):!t&&this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null)}};var S_=["","start","move","end","cancel","up","down","left","right"],xe=class extends gi{constructor(t={}){super({enable:!0,pointers:1,event:"pan",threshold:10,direction:W.All,trackpad:!1,coherent:[],...t}),this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){let{options:{direction:t}}=this,e=[];return t&W.Horizontal&&e.push(ln),t&W.Vertical&&e.push(cn),e}getEventNames(){return S_.map(t=>this.options.event+t)}directionTest(t){let{options:e}=this,n=!0,{distance:o}=t,{direction:r}=t,s=t.deltaX,a=t.deltaY;return r&e.direction||(e.direction&W.Horizontal?(r=s===0?W.None:s<0?W.Left:W.Right,n=s!==this.pX,o=Math.abs(t.deltaX)):(r=a===0?W.None:a<0?W.Up:W.Down,n=a!==this.pY,o=Math.abs(t.deltaY))),t.direction=r,n&&o>e.threshold&&!!(r&e.direction)}attrTest(t){let e=!!(this.state&T.Began),n=!(this.options.coherent?.length&&t.eventType&(I.End|I.Cancel));return super.attrTest(t)&&(e||n&&this.coherentTest(t)&&this.directionTest(t))}emit(t){this.pX=t.deltaX,this.pY=t.deltaY;let e=W[t.direction].toLowerCase();e&&(t.additionalEvent=this.options.event+e),super.emit(t)}handleTrackpadEvent(t){t.isFirst&&(this.trackpadGesture=!t.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(T.Recognized|T.Cancelled|T.Failed)&&(this.state=T.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(t,{deltaX:-t.deltaX,deltaY:-t.deltaY,velocity:-t.velocity,velocityX:-t.velocityX,velocityY:-t.velocityY,overallVelocity:-t.overallVelocity,overallVelocityX:-t.overallVelocityX,overallVelocityY:-t.overallVelocityY})),t.isFinal&&(this.trackpadGesture=!1))}};var E_=["","start","move","end","cancel","in","out"],mi=class extends gi{constructor(t={}){super({enable:!0,event:"pinch",threshold:0,pointers:2,trackpad:!1,coherent:[],...t}),this.trackpadGesture=!1}getTouchAction(){return[ze]}getEventNames(){return E_.map(t=>this.options.event+t)}attrTest(t){let e=!!this.options.coherent?.length,n=!!(this.state&T.Began),o=!(e&&t.eventType&(I.End|I.Cancel));return super.attrTest(t)&&(n||o&&(e?this.coherentTest(t):Math.abs(t.scale-1)>this.options.threshold))}emit(t){if(t.scale!==1){let e=t.scale<1?"in":"out";t.additionalEvent=this.options.event+e}super.emit(t)}handleTrackpadEvent(t){t.isFirst&&(this.trackpadGesture=t.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(T.Recognized|T.Cancelled|T.Failed)&&(this.state=T.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(t,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-t.deltaY/100)})),t.isFinal&&(this.trackpadGesture=!1))}};var qt=class{constructor(t,e,n){this.element=t,this.callback=e,this.options=n}listen(t,e){e?this.element.addEventListener(t,this.handleEvent,{passive:!1}):this.element.removeEventListener(t,this.handleEvent)}};var Lu=typeof navigator<"u"&&navigator.userAgent?navigator.userAgent.toLowerCase():"";var I_=Lu.indexOf("firefox")!==-1,O_=40,R_=.25,Lr=class extends qt{constructor(t,e,n){n.enable=n.enable??!1,super(t,e,n),this.handleEvent=o=>{if(!this.options.enable)return;let r=o.deltaY;globalThis.WheelEvent&&(I_&&o.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL&&(r/=globalThis.devicePixelRatio),o.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE&&(r*=O_)),o.shiftKey&&r&&(r=r*R_),this.callback({type:"wheel",center:{x:o.clientX,y:o.clientY},delta:-r,device:this.options.wheelSession?.device??"unknown",srcEvent:o,pointerType:"mouse",target:o.target})},n.enable&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{}),this.listen("wheel",!0))}destroy(){this.listen("wheel",!1),this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0}enableEventType(t,e){t==="wheel"&&this.options.enable!==e&&(this.options.enable=e,e&&!this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{})),this.listen("wheel",e),e||(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0))}};var k_=4.000244140625,Au=40,D_=0,z_=1,N_=40,Iu=40,B_=120,j_={classificationDelay:32,endDelay:80},Ar=class{constructor(t,e={}){this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=n=>{if(!this.hasSubscribers)return"unknown";let o=U_(n,this.pressedControlKeys.size>0),r=this.session;if(r&&o.timeStamp-r.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return"unknown";r=null}r?(this.scheduleEnd(),this.addSample(r,o)):(r=this.startPendingSession(o),this.scheduleEnd());let{device:s}=r;return s==="unknown"&&(s=Ec(r.samples,!1),s!=="unknown"&&this.begin(r,s)),s},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||this.session.device!=="unknown")return;let n=this.session,o=Ec(n.samples,!0);this.begin(n,o==="unknown"?"mouse":o)},this.end=()=>{if(!this.session)return;if(this.session.device==="unknown"){let o=this.session,r=Ec(o.samples,!0);this.begin(o,r==="unknown"?"mouse":r)}if(!this.session)return;let n=this.session;this.emit(I.End,n.lastEvent),this.reset()},this.handleKeyDown=n=>{n.key==="Control"&&this.pressedControlKeys.add(n.code||n.key)},this.handleKeyUp=n=>{n.key==="Control"&&(n.code?this.pressedControlKeys.delete(n.code):this.pressedControlKeys.clear())},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=t,this.options={...j_,...e},this.element?.addEventListener("wheel",this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){return this.session?.device??"unknown"}on(t){let e={listener:t};return this.subscriptions.set(t,e),this.updateControlKeyEventListeners(),()=>{this.subscriptions.get(t)===e&&this.off(t)}}off(t){this.subscriptions.delete(t),this.updateControlKeyEventListeners(),this.hasSubscribers||this.reset()}cancel(){let t=this.session;t&&t.device!=="unknown"&&this.emit(I.Cancel,t.lastEvent),this.reset()}destroy(){this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),this.element?.removeEventListener("wheel",this.handleEvent)}startPendingSession(t){let e={samples:[t],device:"unknown",firstTimeStamp:t.timeStamp,lastTimeStamp:t.timeStamp,totalDeltaX:t.deltaX,totalDeltaY:t.deltaY,velocityX:0,velocityY:0,lastEvent:t.event};return this.session=e,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),e}addSample(t,e){if(t.samples.push(e),t.lastTimeStamp=e.timeStamp,t.lastEvent=e.event,t.totalDeltaX+=e.deltaX,t.totalDeltaY+=e.deltaY,t.device!=="unknown"){let n=t.samples[t.samples.length-2],o=e.timeStamp-n.timeStamp;t.velocityX=o>0?e.deltaX/o:0,t.velocityY=o>0?e.deltaY/o:0,this.emit(I.Move,e.event,{velocityX:t.velocityX,velocityY:t.velocityY})}}begin(t,e){t.device=e,this.clearClassificationTimer(),this.emit(I.Start,t.samples[0].event);let n=t.lastTimeStamp-t.firstTimeStamp;t.velocityX=n>0?t.totalDeltaX/n:0,t.velocityY=n>0?t.totalDeltaY/n:0,this.emit(I.Move,t.lastEvent,{velocityX:t.velocityX,velocityY:t.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(t,e,n){let o=this.session;if(!o||o.device==="unknown")return;let r=t===I.Start,s=t===I.End||t===I.Cancel,a=r?o.firstTimeStamp:o.lastTimeStamp,c=r?0:Math.max(0,a-o.firstTimeStamp),l=r?0:o.totalDeltaX,f=r?0:o.totalDeltaY,h=c>0?l/c:0,u=c>0?f/c:0,d=r?0:n?.velocityX??o.velocityX,p=r?0:n?.velocityY??o.velocityY,m={eventType:t,device:o.device,srcEvent:e,timeStamp:a,center:{x:e.clientX,y:e.clientY},deltaX:l,deltaY:f,deltaTime:c,velocity:Math.abs(d)>Math.abs(p)?d:p,velocityX:d,velocityY:p,overallVelocity:Math.abs(h)>Math.abs(u)?h:u,overallVelocityX:h,overallVelocityY:u,isFirst:r,isFinal:s};for(let{listener:g}of[...this.subscriptions.values()])g(m)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){this.classificationTimer!==null&&(globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null)}clearEndTimer(){this.endTimer!==null&&(globalThis.clearTimeout(this.endTimer),this.endTimer=null)}updateControlKeyEventListeners(){let t=this.hasSubscribers,e=F_();!e||t===this.listeningForControlKeys||(this.listeningForControlKeys=t,t?(e.addEventListener("keydown",this.handleKeyDown,!0),e.addEventListener("keyup",this.handleKeyUp,!0),e.addEventListener("blur",this.handleWindowBlur)):(e.removeEventListener("keydown",this.handleKeyDown,!0),e.removeEventListener("keyup",this.handleKeyUp,!0),e.removeEventListener("blur",this.handleWindowBlur),this.pressedControlKeys.clear()))}};function F_(){return typeof window<"u"?window:globalThis.document?.defaultView}function U_(i,t){let e=i.deltaX,n=i.deltaY;return i.deltaMode===z_&&(e*=Au,n*=Au),{event:i,timeStamp:i.timeStamp,deltaX:e,deltaY:n,isControlKeyDown:t}}function Ec(i,t){return i.some(({event:e,isControlKeyDown:n})=>e.ctrlKey&&!n)?"trackpad":i.some(({event:e})=>e.deltaMode!==D_)||i.some(V_)||i.every(({event:e})=>{let n=e.wheelDelta;return n!==void 0&&Math.abs(n)%40===0})?"mouse":i.some(({deltaX:e})=>e!==0)||i.length>1&&G_(i)?"trackpad":t?"mouse":"unknown"}function V_({event:i,deltaX:t,deltaY:e}){if(t!==0||e===0)return!1;let n=Math.abs(e/k_);if(Number.isInteger(n))return!0;let o=i.wheelDelta;return typeof o=="number"&&o!==0&&o%B_===0}function G_(i){for(let t=0;t<i.length;t++){let e=i[t];if(Math.abs(e.deltaX)>Iu||Math.abs(e.deltaY)>Iu||t>0&&e.timeStamp-i[t-1].timeStamp>N_)return!1}return!0}var Ou=["mousedown","mousemove","mouseup","mouseover","mouseout","mouseenter","mouseleave"],Ir=class extends qt{constructor(t,e,n){super(t,e,{enable:!0,...n}),this.handleEvent=r=>{this.handleOverEvent(r),this.handleOutEvent(r),this.handleEnterEvent(r),this.handleLeaveEvent(r),this.handleMoveEvent(r)},this.pressed=!1;let{enable:o=!1}=this.options;this.enableMoveEvent=o,this.enableLeaveEvent=o,this.enableEnterEvent=o,this.enableOutEvent=o,this.enableOverEvent=o,o&&Ou.forEach(r=>this.listen(r,!0))}destroy(){Ou.forEach(t=>this.listen(t,!1))}enableEventType(t,e){switch(t){case"pointermove":this.enableMoveEvent!==e&&(this.enableMoveEvent=e,this.listen("mousedown",e),this.listen("mousemove",e),this.listen("mouseup",e));break;case"pointerover":this.enableOverEvent!==e&&(this.enableOverEvent=e,this.listen("mouseover",e));break;case"pointerout":this.enableOutEvent!==e&&(this.enableOutEvent=e,this.listen("mouseout",e));break;case"pointerenter":this.enableEnterEvent!==e&&(this.enableEnterEvent=e,this.listen("mouseenter",e));break;case"pointerleave":this.enableLeaveEvent!==e&&(this.enableLeaveEvent=e,this.listen("mouseleave",e));break;default:}}handleOverEvent(t){this.enableOverEvent&&t.type==="mouseover"&&this._emit("pointerover",t)}handleOutEvent(t){this.enableOutEvent&&t.type==="mouseout"&&this._emit("pointerout",t)}handleEnterEvent(t){this.enableEnterEvent&&t.type==="mouseenter"&&this._emit("pointerenter",t)}handleLeaveEvent(t){this.enableLeaveEvent&&t.type==="mouseleave"&&this._emit("pointerleave",t)}handleMoveEvent(t){if(this.enableMoveEvent)switch(t.type){case"mousedown":t.button>=0&&(this.pressed=!0);break;case"mousemove":t.buttons===0&&(this.pressed=!1),this.pressed||this._emit("pointermove",t);break;case"mouseup":this.pressed=!1;break;default:}}_emit(t,e){this.callback({type:t,center:{x:e.clientX,y:e.clientY},srcEvent:e,pointerType:"mouse",target:e.target})}};var Ru=["keydown","keyup"],Or=class extends qt{constructor(t,e,n){super(t,e,{enable:!0,tabIndex:0,...n}),this.handleEvent=r=>{let s=r.target||r.srcElement;s.tagName==="INPUT"&&s.type==="text"||s.tagName==="TEXTAREA"||(this.enableDownEvent&&r.type==="keydown"&&this.callback({type:"keydown",srcEvent:r,key:r.key,target:r.target}),this.enableUpEvent&&r.type==="keyup"&&this.callback({type:"keyup",srcEvent:r,key:r.key,target:r.target}))};let{enable:o=!1}=this.options;this.enableDownEvent=o,this.enableUpEvent=o,t.tabIndex=this.options.tabIndex,t.style.outline="none",o&&Ru.forEach(r=>this.listen(r,!0))}destroy(){Ru.forEach(t=>this.listen(t,!1))}enableEventType(t,e){t==="keydown"&&this.enableDownEvent!==e&&(this.enableDownEvent=e,this.listen(t,e)),t==="keyup"&&this.enableUpEvent!==e&&(this.enableUpEvent=e,this.listen(t,e))}};var Rr=class extends qt{constructor(t,e,n){n.enable=n.enable??!1,super(t,e,n),this.handleEvent=o=>{this.options.enable&&this.callback({type:"contextmenu",center:{x:o.clientX,y:o.clientY},srcEvent:o,pointerType:"mouse",target:o.target})},n.enable&&this.listen("contextmenu",!0)}destroy(){this.listen("contextmenu",!1)}enableEventType(t,e){t==="contextmenu"&&this.options.enable!==e&&(this.options.enable=e,this.listen("contextmenu",e))}};var W_={pointerdown:1,pointermove:2,pointerup:4,mousedown:1,mousemove:2,mouseup:4},Y_=0,q_=1,$_=2,Z_=1,H_=2,X_=4;function ku(i){let t=W_[i.srcEvent.type];if(!t)return null;let{buttons:e,button:n}=i.srcEvent,o=!1,r=!1,s=!1;return t===2?(o=!!(e&Z_),r=!!(e&X_),s=!!(e&H_)):(o=n===Y_,r=n===q_,s=n===$_),{leftButton:o,middleButton:r,rightButton:s}}function Du(i,t){let e=i.center;if(!e)return null;let n=t.getBoundingClientRect(),o=n.width/t.offsetWidth||1,r=n.height/t.offsetHeight||1,s={x:(e.x-n.left-t.clientLeft)/o,y:(e.y-n.top-t.clientTop)/r};return{center:e,offsetCenter:s}}var K_={srcElement:"root",priority:0},kr=class{constructor(t,e){this.handleEvent=n=>{if(this.isEmpty())return;let o=this._normalizeEvent(n),r=n.srcEvent.target;for(;r&&r!==o.rootElement;){if(this._emit(o,r),o.handled)return;r=r.parentNode}this._emit(o,"root")},this.eventManager=t,this.recognizerName=e,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(t,e,n,o=!1,r=!1){let{handlers:s,handlersByElement:a}=this,c={...K_,...n},l=a.get(c.srcElement);l||(l=[],a.set(c.srcElement,l));let f={type:t,handler:e,srcElement:c.srcElement,priority:c.priority};o&&(f.once=!0),r&&(f.passive=!0),s.push(f),this._active=this._active||!f.passive;let h=l.length-1;for(;h>=0&&!(l[h].priority>=f.priority);)h--;l.splice(h+1,0,f)}remove(t,e){let{handlers:n,handlersByElement:o}=this;for(let r=n.length-1;r>=0;r--){let s=n[r];if(s.type===t&&s.handler===e){n.splice(r,1);let a=o.get(s.srcElement);a.splice(a.indexOf(s),1),a.length===0&&o.delete(s.srcElement)}}this._active=n.some(r=>!r.passive)}_emit(t,e){let n=this.handlersByElement.get(e);if(n){let o=!1,r=()=>{t.handled=!0},s=()=>{t.handled=!0,o=!0},a=[];for(let c=0;c<n.length;c++){let{type:l,handler:f,once:h}=n[c];if(f({...t,type:l,stopPropagation:r,stopImmediatePropagation:s}),h&&a.push(n[c]),o)break}for(let c=0;c<a.length;c++){let{type:l,handler:f}=a[c];this.remove(l,f)}}}_normalizeEvent(t){let e=this.eventManager.getElement();return{...t,...ku(t),...Du(t,e),preventDefault:()=>{t.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:e}}};function J_(i){if("recognizer"in i)return i;let t,e=Array.isArray(i)?[...i]:[i];if(typeof e[0]=="function"){let n=e.shift(),o=e.shift()||{};t=new n(o)}else t=e.shift();return{recognizer:t,recognizeWith:typeof e[0]=="string"?[e[0]]:e[0],requireFailure:typeof e[1]=="string"?[e[1]]:e[1]}}var gn=class{constructor(t=null,e={}){if(this._onBasicInput=n=>{this.manager.emit(n.srcEvent.type,n)},this._onOtherEvent=n=>{this.manager.emit(n.type,n)},this.options={recognizers:[],events:{},touchAction:"compute",tabIndex:0,cssProps:{},...e},this.events=new Map,this.element=t,this.wheelSession=new Ar(t),!!t){this.manager=new pn(t,this.options);for(let n of this.options.recognizers){let{recognizer:o,recognizeWith:r,requireFailure:s}=J_(n);this.manager.add(o),r&&o.recognizeWith(r),s&&o.requireFailure(s)}this.manager.on("hammer.input",this._onBasicInput),this.wheelInput=new Lr(t,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new Ir(t,this._onOtherEvent,{enable:!1}),this.keyInput=new Or(t,this._onOtherEvent,{enable:!1,tabIndex:e.tabIndex}),this.contextmenuInput=new Rr(t,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}}getElement(){return this.element}destroy(){if(!this.element){this.wheelSession.destroy();return}this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()}on(t,e,n){this._addEventHandler(t,e,n,!1)}once(t,e,n){this._addEventHandler(t,e,n,!0)}watch(t,e,n){this._addEventHandler(t,e,n,!1,!0)}off(t,e){this._removeEventHandler(t,e)}emit(t){this.manager?.emit(t.type,t)}_toggleRecognizer(t,e){let{manager:n}=this;if(!n)return;let o=n.get(t);o&&(o.set({enable:e,wheelSession:this.wheelSession}),n.touchAction.update()),this.wheelInput?.enableEventType(t,e),this.moveInput?.enableEventType(t,e),this.keyInput?.enableEventType(t,e),this.contextmenuInput?.enableEventType(t,e)}_addEventHandler(t,e,n,o,r){if(typeof t!="string"){n=e;for(let[l,f]of Object.entries(t))this._addEventHandler(l,f,n,o,r);return}let{manager:s,events:a}=this;if(!s)return;let c=a.get(t);if(!c){let l=this._getRecognizerName(t)||t;c=new kr(this,l),a.set(t,c),s&&s.on(t,c.handleEvent)}c.add(t,e,n,o,r),c.isEmpty()||this._toggleRecognizer(c.recognizerName,!0)}_removeEventHandler(t,e){if(typeof t!="string"){for(let[r,s]of Object.entries(t))this._removeEventHandler(r,s);return}let{events:n}=this,o=n.get(t);if(o&&(o.remove(t,e),o.isEmpty())){let{recognizerName:r}=o,s=!1;for(let a of n.values())if(a.recognizerName===r&&!a.isEmpty()){s=!0;break}s||this._toggleRecognizer(r,!1)}}_getRecognizerName(t){return this.manager.recognizers.find(e=>e.getEventNames().includes(t))?.options.event}};var Tc={DEFAULT:"default",LNGLAT:"lnglat",METER_OFFSETS:"meter-offsets",LNGLAT_OFFSETS:"lnglat-offsets",CARTESIAN:"cartesian"};Object.defineProperty(Tc,"IDENTITY",{get:()=>(L.deprecated("COORDINATE_SYSTEM.IDENTITY","COORDINATE_SYSTEM.CARTESIAN")(),Tc.CARTESIAN)});var J={WEB_MERCATOR:1,GLOBE:2,WEB_MERCATOR_AUTO_OFFSET:4,IDENTITY:0},nt={common:0,meters:1,pixels:2},yi={click:"onClick",dblclick:"onClick",panstart:"onDragStart",panmove:"onDrag",panend:"onDragEnd"},Lc={multipan:[xe,{threshold:10,pointers:2,trackpad:!0}],pinch:[mi,{trackpad:!0},null,["multipan"]],pan:[xe,{threshold:1},["pinch"],["multipan"]],dblclick:[Be,{event:"dblclick",taps:2,enable:!1}],dblclickdrag:[pi,{event:"dblclickdrag",enable:!1},["dblclick"],null],click:[Be,{event:"click"},["dblclickdrag"],["dblclick","dblclickdrag"]]};function Q_(i,t){if(i===t)return!0;if(Array.isArray(i)){let e=i.length;if(!t||t.length!==e)return!1;for(let n=0;n<e;n++)if(i[n]!==t[n])return!1;return!0}return!1}function $t(i){let t={},e;return n=>{for(let o in n)if(!Q_(n[o],t[o])){e=i(n),t=n;break}return e}}var zu=[0,0,0,0],tP=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],Nu=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],eP=[0,0,0],Bu=[0,0,0],iP={default:-1,cartesian:0,lnglat:1,"meter-offsets":2,"lnglat-offsets":3};function je(i){let t=iP[i];if(t===void 0)throw new Error(`Invalid coordinateSystem: ${i}`);return t}var nP=$t(rP);function Ac(i,t,e=Bu){e.length<3&&(e=[e[0],e[1],0]);let n=e,o,r=!0;switch(t==="lnglat-offsets"||t==="meter-offsets"?o=e:o=i.isGeospatial?[Math.fround(i.longitude),Math.fround(i.latitude),0]:null,i.projectionMode){case J.WEB_MERCATOR:t==="lnglat"?(o=[0,0,0],r=!1):t==="cartesian"&&(r=!1,o=i.unprojectPosition([Math.fround(i.center[0]),Math.fround(i.center[1]),0]));break;case J.WEB_MERCATOR_AUTO_OFFSET:t==="lnglat"?n=o:t==="cartesian"&&(n=[Math.fround(i.center[0]),Math.fround(i.center[1]),0],o=i.unprojectPosition(n),n[0]-=e[0],n[1]-=e[1],n[2]-=e[2]);break;case J.IDENTITY:n=i.position.map(Math.fround),n[2]=n[2]||0;break;case J.GLOBE:r=!1,o=null;break;default:r=!1}return{geospatialOrigin:o,shaderCoordinateOrigin:n,offsetMode:r}}function oP(i,t,e){let{viewMatrixUncentered:n,projectionMatrix:o}=i,{viewMatrix:r,viewProjectionMatrix:s}=i,a=zu,c=zu,l=i.cameraPosition,{geospatialOrigin:f,shaderCoordinateOrigin:h,offsetMode:u}=Ac(i,t,e);return u&&(c=i.projectPosition(f||h),l=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],c[3]=1,a=ht.transformMat4([],c,s),r=n||r,s=H.multiply([],o,r),s=H.multiply([],s,tP)),{viewMatrix:r,viewProjectionMatrix:s,projectionCenter:a,originCommon:c,cameraPosCommon:l,shaderCoordinateOrigin:h,geospatialOrigin:f}}function ju({viewport:i,devicePixelRatio:t=1,modelMatrix:e=null,coordinateSystem:n="default",coordinateOrigin:o=Bu,autoWrapLongitude:r=!1}){n==="default"&&(n=i.isGeospatial?"lnglat":"cartesian");let s=nP({viewport:i,devicePixelRatio:t,coordinateSystem:n,coordinateOrigin:o});return s.wrapLongitude=r,s.modelMatrix=e||Nu,s}function rP({viewport:i,devicePixelRatio:t,coordinateSystem:e,coordinateOrigin:n}){let{projectionCenter:o,viewProjectionMatrix:r,originCommon:s,cameraPosCommon:a,shaderCoordinateOrigin:c,geospatialOrigin:l}=oP(i,e,n),f=i.getDistanceScales(),h=[i.width*t,i.height*t],u=ht.transformMat4([],[0,0,-i.focalDistance,1],i.projectionMatrix)[3]||1,d={coordinateSystem:je(e),projectionMode:i.projectionMode,coordinateOrigin:c,commonOrigin:s.slice(0,3),center:o,pseudoMeters:!!i._pseudoMeters,viewportSize:h,devicePixelRatio:t,focalDistance:u,commonUnitsPerMeter:f.unitsPerMeter,commonUnitsPerWorldUnit:f.unitsPerMeter,commonUnitsPerWorldUnit2:eP,scale:i.scale,wrapLongitude:!1,viewProjectionMatrix:r,modelMatrix:Nu,cameraPosition:a};if(l){let p=i.getDistanceScales(l);switch(e){case"meter-offsets":d.commonUnitsPerWorldUnit=p.unitsPerMeter,d.commonUnitsPerWorldUnit2=p.unitsPerMeter2;break;case"lnglat":case"lnglat-offsets":i._pseudoMeters||(d.commonUnitsPerMeter=p.unitsPerMeter),d.commonUnitsPerWorldUnit=p.unitsPerDegree,d.commonUnitsPerWorldUnit2=p.unitsPerDegree2;break;case"cartesian":d.commonUnitsPerWorldUnit=[1,1,p.unitsPerMeter[2]],d.commonUnitsPerWorldUnit2=[0,0,p.unitsPerMeter2[2]];break;default:break}}if(i.projectionMode===J.GLOBE&&e==="meter-offsets"){let g=n[0]*Math.PI/180,x=n[1]*Math.PI/180,_=Math.cos(x),y=((n[2]||0)/6370972+1)*256;d.commonOrigin=[Math.sin(g)*_*y,-Math.cos(g)*_*y,Math.sin(x)*y]}return d}var sP=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],aP=sP.map(i=>`const COORDINATE_SYSTEM_${i.toUpperCase().replaceAll("-","_")}: i32 = ${je(i)};`).join(""),cP=Object.keys(J).map(i=>`const PROJECTION_MODE_${i}: i32 = ${J[i]};`).join(""),lP=Object.keys(nt).map(i=>`const UNIT_${i.toUpperCase()}: i32 = ${nt[i]};`).join(""),fP=`${aP}
${cP}
${lP}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateSystem: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  pseudoMeters: i32,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

// Structure to carry additional geometry data used by deck.gl filters.
struct Geometry {
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  position: vec4<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry: Geometry;
`,Fu=`${fP}

// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
      project.pseudoMeters == 0) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z\u2011axis with the given up vector.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  let ux = select(
    vec3<f32>(1.0, 0.0, 0.0),
    normalize(vec3<f32>(uz.y, -uz.x, 0.0)),
    abs(uz.z) == 1.0
  );
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  let cosPhi = cos(phi);
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Mercator y of project_mercator_'s latitude clamp: log(tan(PI / 4 + radians(89.9) / 2))
const MAX_MERCATOR_Y: f32 = 7.0439589847;

// Inverse of project_globe_ followed by project_mercator_, without forming lat/lng:
// Mercator y = atanh(sin(lat)) = log((D + |z|) / |xy|), which stays accurate near the poles
fn project_globe_to_mercator_(spherePos: vec3<f32>) -> vec2<f32> {
  let D = length(spherePos);
  let h = max(length(spherePos.xy), 1e-20);
  let y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
  let x = atan2(spherePos.x, -spherePos.y);
  return (vec2<f32>(x, y) + PI) * WORLD_SCALE;
}

// Flat common space (Mercator or cartesian) of a common position; identity except under GLOBE.
// WGSL has no function overloading: pass position.xyz for a vec4. See project.glsl.ts.
fn project_common_position_to_flat(commonPosition: vec3<f32>) -> vec2<f32> {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return project_globe_to_mercator_(commonPosition);
  }
  return commonPosition.xy;
}

// World copy of a flat x nearest to referenceX
fn project_wrap_flat_x_(x: f32, referenceX: f32) -> f32 {
  return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}

// Flat position in the world copy nearest to referenceX (e.g. a bounds centre); geospatial only
fn project_common_position_to_flat_wrapped(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Flat position continuous across the antimeridian under GLOBE (seam moved opposite referenceX,
// e.g. the camera); identity for flat modes. For periodic patterns.
fn project_common_position_to_flat_continuous(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
      let offsetCommon = (enuMatrix * vec3<f32>(-position_world.x, -position_world.y, position_world.z)) * metersToCommon;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
        project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}

// True when the globe hides commonPosition from the camera: the segment from the camera to the
// position passes through the sphere. Exact at any altitude. Always false for flat projections.
fn project_globe_is_occluded(commonPosition: vec3<f32>) -> bool {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return false;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let rayLength2 = dot(ray, ray);
  if (rayLength2 == 0.0) {
    return false;
  }
  let t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
  let closest = eye + ray * t;
  return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}

// Distance from eye along the unit direction to the first globe surface point, or fallback
fn project_globe_ray_distance_(eye: vec3<f32>, direction: vec3<f32>, fallback: f32) -> f32 {
  let b = dot(eye, direction);
  let discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
  if (discriminant < 0.0) {
    return fallback;
  }
  let distance = -b - sqrt(discriminant);
  return select(fallback, distance, distance > 0.0);
}

// Screen-space radius, in pixels, that a billboard is assumed to cover around its anchor
const GLOBE_BILLBOARD_FOOTPRINT_PIXELS: f32 = 64.0;

// Clip-space position for a billboard anchored at commonPosition. Under GLOBE the billboard is
// moved toward the camera by the amount the globe surface rises within its footprint, so the
// curve of the globe does not clip a sprite whose anchor is visible. The shift is zero where the
// surface faces the camera and grows with the grazing angle, about 1.8 km at zoom 12 with pitch
// 60, so other 3D geometry that is in front of the anchor by less than the shift no longer hides
// the sprite. Pair with project_globe_is_occluded. Identity for flat projections.
fn project_globe_billboard_clipspace(clipPosition: vec4<f32>, commonPosition: vec3<f32>) -> vec4<f32> {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return clipPosition;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let anchorDistance = length(ray);
  if (anchorDistance == 0.0) {
    return clipPosition;
  }
  let direction = ray / anchorDistance;
  // On screen, the surface is nearest toward the point of the globe below the camera
  let inward = -eye - dot(-eye, direction) * direction;
  let inwardLength = length(inward);
  if (inwardLength == 0.0) {
    return clipPosition;
  }
  // Ray through the inward edge of the footprint
  let footprint = project_pixel_size_float(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
  let edgeDirection = normalize(ray + inward / inwardLength * footprint);
  let surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
  let edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
  let shift = surfaceDistance - edgeDistance;
  if (shift <= 0.0) {
    return clipPosition;
  }
  let shiftedClip = project_common_position_to_clipspace(vec4<f32>(commonPosition - direction * shift, 1.0));
  return vec4<f32>(clipPosition.xy, shiftedClip.z / shiftedClip.w * clipPosition.w, clipPosition.w);
}
`;var hP=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"],uP=hP.map(i=>`const int COORDINATE_SYSTEM_${i.toUpperCase().replaceAll("-","_")} = ${je(i)};`).join(""),dP=Object.keys(J).map(i=>`const int PROJECTION_MODE_${i} = ${J[i]};`).join(""),pP=Object.keys(nt).map(i=>`const int UNIT_${i.toUpperCase()} = ${nt[i]};`).join(""),Uu=`${uP}
${dP}
${pP}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateSystem;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
bool pseudoMeters;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
project.pseudoMeters == false) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
vec3 ux = abs(uz.z) == 1.0 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(uz.y, -uz.x, 0));
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
const float MAX_MERCATOR_Y = 7.0439589847;
vec2 project_globe_to_mercator_(vec3 spherePos) {
float D = length(spherePos);
float h = max(length(spherePos.xy), 1e-20);
float y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
float x = atan(spherePos.x, -spherePos.y);
return (vec2(x, y) + PI) * WORLD_SCALE;
}
vec2 project_common_position_to_flat(vec3 commonPosition) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
return project_globe_to_mercator_(commonPosition);
}
return commonPosition.xy;
}
vec2 project_common_position_to_flat(vec4 commonPosition) {
return project_common_position_to_flat(commonPosition.xyz);
}
float project_wrap_flat_x_(float x, float referenceX) {
return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}
vec2 project_common_position_to_flat_wrapped(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_wrapped(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_wrapped(commonPosition.xyz, referenceX);
}
vec2 project_common_position_to_flat_continuous(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_continuous(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_continuous(commonPosition.xyz, referenceX);
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
position_world.xyz += project.coordinateOrigin;
}
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
float metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
vec3 offsetCommon = (enuMatrix * vec3(-position_world.xy, position_world.z)) * metersToCommon;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
bool project_globe_is_occluded(vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return false;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float rayLength2 = dot(ray, ray);
if (rayLength2 == 0.0) {
return false;
}
float t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
vec3 closest = eye + ray * t;
return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}
float project_globe_ray_distance_(vec3 eye, vec3 direction, float fallback) {
float b = dot(eye, direction);
float discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
if (discriminant < 0.0) {
return fallback;
}
float distance = -b - sqrt(discriminant);
return distance > 0.0 ? distance : fallback;
}
#define GLOBE_BILLBOARD_FOOTPRINT_PIXELS 64.0
vec4 project_globe_billboard_clipspace(vec4 clipPosition, vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return clipPosition;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float anchorDistance = length(ray);
if (anchorDistance == 0.0) {
return clipPosition;
}
vec3 direction = ray / anchorDistance;
vec3 inward = -eye - dot(-eye, direction) * direction;
float inwardLength = length(inward);
if (inwardLength == 0.0) {
return clipPosition;
}
float footprint = project_pixel_size(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
vec3 edgeDirection = normalize(ray + inward / inwardLength * footprint);
float surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
float edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
float shift = surfaceDistance - edgeDistance;
if (shift <= 0.0) {
return clipPosition;
}
vec4 shiftedClip = project_common_position_to_clipspace(vec4(commonPosition - direction * shift, 1.0));
clipPosition.z = shiftedClip.z / shiftedClip.w * clipPosition.w;
return clipPosition;
}
`;var gP={};function mP(i=gP){return"viewport"in i?ju(i):{}}var Qt={name:"project",dependencies:[tf,Cr],source:Fu,vs:Uu,getUniforms:mP,uniformTypes:{wrapLongitude:"f32",coordinateSystem:"i32",commonUnitsPerMeter:"vec3<f32>",projectionMode:"i32",scale:"f32",commonUnitsPerWorldUnit:"vec3<f32>",commonUnitsPerWorldUnit2:"vec3<f32>",center:"vec4<f32>",modelMatrix:"mat4x4<f32>",viewProjectionMatrix:"mat4x4<f32>",viewportSize:"vec2<f32>",devicePixelRatio:"f32",focalDistance:"f32",cameraPosition:"vec3<f32>",coordinateOrigin:"vec3<f32>",commonOrigin:"vec3<f32>",pseudoMeters:"f32"}};var yP=`// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,xP=`vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`,dt={name:"project32",dependencies:[Qt],source:yP,vs:xP};function Ic(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function ve(i,t){let e=ht.transformMat4([],t,i);return ht.scale(e,e,1/e[3]),e}function Vu(i,t,e){return e*t+(1-e)*i}function mn(i,t,e){return i<t?t:i>e?e:i}function vP(i){return Math.log(i)*Math.LOG2E}var yn=Math.log2||vP;function Ot(i,t){if(!i)throw new Error(t||"@math.gl/web-mercator: assertion failed.")}var Rt=Math.PI,Gu=Rt/4,Mt=Rt/180,Oc=180/Rt,xi=512,Dr=4003e4,kt=85.051129,Wu=1.5;function xn(i){return Math.pow(2,i)}function zr(i){return yn(i)}function Q(i){let[t,e]=i;Ot(Number.isFinite(t)),Ot(Number.isFinite(e)&&e>=-90&&e<=90,"invalid latitude");let n=t*Mt,o=e*Mt,r=xi*(n+Rt)/(2*Rt),s=xi*(Rt+Math.log(Math.tan(Gu+o*.5)))/(2*Rt);return[r,s]}function pt(i){let[t,e]=i,n=t/xi*(2*Rt)-Rt,o=2*(Math.atan(Math.exp(e/xi*(2*Rt)-Rt))-Gu);return[n*Oc,o*Oc]}function Rc(i){let{latitude:t}=i;Ot(Number.isFinite(t));let e=Math.cos(t*Mt);return zr(Dr*e)-9}function vn(i){let t=Math.cos(i*Mt);return xi/Dr/t}function vi(i){let{latitude:t,longitude:e,highPrecision:n=!1}=i;Ot(Number.isFinite(t)&&Number.isFinite(e));let o=xi,r=Math.cos(t*Mt),s=o/360,a=s/r,c=o/Dr/r,l={unitsPerMeter:[c,c,c],metersPerUnit:[1/c,1/c,1/c],unitsPerDegree:[s,a,c],degreesPerUnit:[1/s,1/a,1/c]};if(n){let f=Mt*Math.tan(t*Mt)/r,h=s*f/2,u=o/Dr*f,d=u/a*c;l.unitsPerDegree2=[0,h,u],l.unitsPerMeter2=[d,0,d]}return l}function _n(i,t){let[e,n,o]=i,[r,s,a]=t,{unitsPerMeter:c,unitsPerMeter2:l}=vi({longitude:e,latitude:n,highPrecision:!0}),f=Q(i);f[0]+=r*(c[0]+l[0]*s),f[1]+=s*(c[1]+l[1]*s);let h=pt(f),u=(o||0)+(a||0);return Number.isFinite(o)||Number.isFinite(a)?[h[0],h[1],u]:h}function Nr(i){let{height:t,pitch:e,bearing:n,altitude:o,scale:r,center:s}=i,a=Ic();H.translate(a,a,[0,0,-o]),H.rotateX(a,a,-e*Mt),H.rotateZ(a,a,n*Mt);let c=r/t;return H.scale(a,a,[c,c,c]),s&&H.translate(a,a,ft.negate([],s)),a}function kc(i){let{width:t,height:e,altitude:n,pitch:o=0,offset:r,center:s,scale:a,nearZMultiplier:c=1,farZMultiplier:l=1}=i,{fovy:f=te(Wu)}=i;n!==void 0&&(f=te(n));let h=f*Mt,u=o*Mt,d=Fe(f),p=d;s&&(p+=s[2]*a/Math.cos(u)/e);let m=h*(.5+(r?r[1]:0)/e),g=Math.sin(m)*p/Math.sin(mn(Math.PI/2-u-m,.01,Math.PI-.01)),x=Math.sin(u)*g+p,_=p*10,y=Math.min(x*l,_);return{fov:h,aspect:t/e,focalDistance:d,near:c,far:y}}function te(i){return 2*Math.atan(.5/i)*Oc}function Fe(i){return .5/Math.tan(.5*i*Mt)}function _e(i,t){let[e,n,o=0]=i;return Ot(Number.isFinite(e)&&Number.isFinite(n)&&Number.isFinite(o)),ve(t,[e,n,o,1])}function ee(i,t,e=0){let[n,o,r]=i;if(Ot(Number.isFinite(n)&&Number.isFinite(o),"invalid pixel coordinate"),Number.isFinite(r))return ve(t,[n,o,r,1]);let s=ve(t,[n,o,0,1]),a=ve(t,[n,o,1,1]),c=s[2],l=a[2],f=c===l?0:((e||0)-c)/(l-c);return it.lerp([],s,a,f)}function Br(i){let{width:t,height:e,bounds:n,minExtent:o=0,maxZoom:r=24,offset:s=[0,0]}=i,[[a,c],[l,f]]=n,h=_P(i.padding),u=Q([a,mn(f,-kt,kt)]),d=Q([l,mn(c,-kt,kt)]),p=[Math.max(Math.abs(d[0]-u[0]),o),Math.max(Math.abs(d[1]-u[1]),o)],m=[t-h.left-h.right-Math.abs(s[0])*2,e-h.top-h.bottom-Math.abs(s[1])*2];Ot(m[0]>0&&m[1]>0);let g=m[0]/p[0],x=m[1]/p[1],_=(h.right-h.left)/2/g,y=(h.top-h.bottom)/2/x,v=[(d[0]+u[0])/2+_,(d[1]+u[1])/2+y],P=pt(v),w=Math.min(r,yn(Math.abs(Math.min(g,x))));return Ot(Number.isFinite(w)),{longitude:P[0],latitude:P[1],zoom:w}}function _P(i=0){return typeof i=="number"?{top:i,bottom:i,left:i,right:i}:(Ot(Number.isFinite(i.top)&&Number.isFinite(i.bottom)&&Number.isFinite(i.left)&&Number.isFinite(i.right)),i)}var Yu=Math.PI/180;function jr(i,t=0){let{width:e,height:n,unproject:o}=i,r={targetZ:t},s=o([0,n],r),a=o([e,n],r),c,l,f=i.fovy?.5*i.fovy*Yu:Math.atan(.5/i.altitude),h=(90-i.pitch)*Yu;return f>h-.01?(c=qu(i,0,t),l=qu(i,e,t)):(c=o([0,0],r),l=o([e,0],r)),[s,a,l,c]}function qu(i,t,e){let{pixelUnprojectionMatrix:n}=i,o=ve(n,[t,0,1,1]),r=ve(n,[t,i.height,1,1]),a=(e*i.distanceScales.unitsPerMeter[2]-o[2])/(r[2]-o[2]),c=it.lerp([],o,r,a),l=pt(c);return l.push(e),l}var $u=.01,wP=["longitude","latitude","zoom"],Zu={curve:1.414,speed:1.2};function Dc(i,t,e,n){let{startZoom:o,startCenterXY:r,uDelta:s,w0:a,u1:c,S:l,rho:f,rho2:h,r0:u}=Hu(i,t,n);if(c<$u){let v={};for(let P of wP){let w=i[P],S=t[P];v[P]=Vu(w,S,e)}return v}let d=e*l,p=Math.cosh(u)/Math.cosh(u+f*d),m=a*((Math.cosh(u)*Math.tanh(u+f*d)-Math.sinh(u))/h)/c,g=1/p,x=o+zr(g),_=it.scale([],s,m);it.add(_,_,r);let y=pt(_);return{longitude:y[0],latitude:y[1],zoom:x}}function zc(i,t,e){let n={...Zu,...e},{screenSpeed:o,speed:r,maxDuration:s}=n,{S:a,rho:c}=Hu(i,t,n),l=1e3*a,f;return Number.isFinite(o)?f=l/(o/c):f=l/r,Number.isFinite(s)&&f>s?0:f}function Hu(i,t,e){e=Object.assign({},Zu,e);let n=e.curve,o=i.zoom,r=[i.longitude,i.latitude],s=xn(o),a=t.zoom,c=[t.longitude,t.latitude],l=xn(a-o),f=Q(r),h=Q(c),u=it.sub([],h,f),d=Math.max(i.width,i.height),p=d/l,m=it.length(u)*s,g=Math.max(m,$u),x=n*n,_=(p*p-d*d+x*x*g*g)/(2*d*x*g),y=(p*p-d*d-x*x*g*g)/(2*p*x*g),v=Math.log(Math.sqrt(_*_+1)-_),P=Math.log(Math.sqrt(y*y+1)-y),w=(P-v)/n;return{startZoom:o,startCenterXY:f,uDelta:u,w0:d,u1:m,S:w,rho:n,rho2:x,r0:v,r1:P}}var Xu=`
layout(std140) uniform shadowUniforms {
  bool drawShadowMap;
  bool useShadowMap;
  vec4 color;
  highp int lightId;
  float lightCount;
  mat4 viewProjectionMatrix0;
  mat4 viewProjectionMatrix1;
  vec4 projectCenter0;
  vec4 projectCenter1;
} shadow;
`,CP=`
const int max_lights = 2;

out vec3 shadow_vPosition[max_lights];

vec4 shadow_setVertexPosition(vec4 position_commonspace) {
  mat4 viewProjectionMatrices[max_lights];
  viewProjectionMatrices[0] = shadow.viewProjectionMatrix0;
  viewProjectionMatrices[1] = shadow.viewProjectionMatrix1;
  vec4 projectCenters[max_lights];
  projectCenters[0] = shadow.projectCenter0;
  projectCenters[1] = shadow.projectCenter1;

  if (shadow.drawShadowMap) {
    return project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[shadow.lightId], projectCenters[shadow.lightId]);
  }
  if (shadow.useShadowMap) {
    for (int i = 0; i < max_lights; i++) {
      if(i < int(shadow.lightCount)) {
        vec4 shadowMap_position = project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[i], projectCenters[i]);
        shadow_vPosition[i] = (shadowMap_position.xyz / shadowMap_position.w + 1.0) / 2.0;
      }
    }
  }
  return gl_Position;
}
`,MP=`
${Xu}
${CP}
`,SP=`
const int max_lights = 2;
uniform sampler2D shadow_uShadowMap0;
uniform sampler2D shadow_uShadowMap1;

in vec3 shadow_vPosition[max_lights];

const vec4 bitPackShift = vec4(1.0, 255.0, 65025.0, 16581375.0);
const vec4 bitUnpackShift = 1.0 / bitPackShift;
const vec4 bitMask = vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0,  0.0);

float shadow_getShadowWeight(vec3 position, sampler2D shadowMap) {
  vec4 rgbaDepth = texture(shadowMap, position.xy);

  float z = dot(rgbaDepth, bitUnpackShift);
  return smoothstep(0.001, 0.01, position.z - z);
}

vec4 shadow_filterShadowColor(vec4 color) {
  if (shadow.drawShadowMap) {
    vec4 rgbaDepth = fract(gl_FragCoord.z * bitPackShift);
    rgbaDepth -= rgbaDepth.gbaa * bitMask;
    return rgbaDepth;
  }
  if (shadow.useShadowMap) {
    float shadowAlpha = 0.0;
    shadowAlpha += shadow_getShadowWeight(shadow_vPosition[0], shadow_uShadowMap0);
    if(shadow.lightCount > 1.0) {
      shadowAlpha += shadow_getShadowWeight(shadow_vPosition[1], shadow_uShadowMap1);
    }
    shadowAlpha *= shadow.color.a / shadow.lightCount;
    float blendedAlpha = shadowAlpha + color.a * (1.0 - shadowAlpha);

    return vec4(
      mix(color.rgb, shadow.color.rgb, shadowAlpha / blendedAlpha),
      blendedAlpha
    );
  }
  return color;
}
`,EP=`
${Xu}
${SP}
`,TP=$t(RP),LP=$t(kP),AP=[0,0,0,1],IP=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0];function OP(i){let{width:t,height:e,pixelUnprojectionMatrix:n}=i,o=[[0,0],[t,0],[t,e],[0,e]],r=o.map(([c,l])=>ee([c,l,-1],n)),s=o.map(([c,l])=>ee([c,l,1],n));if(!i.isGeospatial)return r.concat(s);let a=r.concat(s).filter(c=>c[2]>=0);for(let c=0;c<4;c++){let l=(c+1)%4;for(let[f,h]of[[r[c],s[c]],[r[c],r[l]],[s[c],s[l]]])if(f[2]<0!=h[2]<0){let u=f[2]/(f[2]-h[2]);a.push([f[0]+(h[0]-f[0])*u,f[1]+(h[1]-f[1])*u,0])}}return a.length>0?a:r.concat(s)}function RP({viewport:i,center:t}){return new F(i.viewProjectionMatrix).invert().transform(t)}function kP({viewport:i,shadowMatrices:t}){let e=[],n=OP(i);for(let o of t){let r=o.clone().translate(new E(i.center).negate()),s=n.map(c=>r.transform(c)),a=new F().ortho({left:Math.min(...s.map(c=>c[0])),right:Math.max(...s.map(c=>c[0])),bottom:Math.min(...s.map(c=>c[1])),top:Math.max(...s.map(c=>c[1])),near:Math.min(...s.map(c=>-c[2])),far:Math.max(...s.map(c=>-c[2]))});e.push(a.multiplyRight(o))}return e}function DP(i){let{shadowEnabled:t=!0,project:e}=i;if(!t||!e||!i.shadowMatrices||!i.shadowMatrices.length)return{drawShadowMap:!1,useShadowMap:!1,shadow_uShadowMap0:i.dummyShadowMap,shadow_uShadowMap1:i.dummyShadowMap};let n=Qt.getUniforms(e),o=TP({viewport:e.viewport,center:n.center}),r=[],s=LP({shadowMatrices:i.shadowMatrices,viewport:e.viewport}).slice();for(let c=0;c<i.shadowMatrices.length;c++){let l=s[c],f=l.clone().translate(new E(e.viewport.center).negate());n.coordinateSystem===je("lnglat")&&n.projectionMode===J.WEB_MERCATOR?(s[c]=f,r[c]=o):(s[c]=l.clone().multiplyRight(IP),r[c]=f.transform(o))}let a={drawShadowMap:!!i.drawToShadowMap,useShadowMap:i.shadowMaps?i.shadowMaps.length>0:!1,color:i.shadowColor||AP,lightId:i.shadowLightId||0,lightCount:i.shadowMatrices.length,shadow_uShadowMap0:i.dummyShadowMap,shadow_uShadowMap1:i.dummyShadowMap};for(let c=0;c<s.length;c++)a[`viewProjectionMatrix${c}`]=s[c],a[`projectCenter${c}`]=r[c];for(let c=0;c<2;c++)a[`shadow_uShadowMap${c}`]=i.shadowMaps&&i.shadowMaps[c]||i.dummyShadowMap;return a}var Fr={name:"shadow",dependencies:[Qt],vs:MP,fs:EP,inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    position = shadow_setVertexPosition(geometry.position);
    `,"fs:DECKGL_FILTER_COLOR":`
    color = shadow_filterShadowColor(color);
    `},getUniforms:DP,uniformTypes:{drawShadowMap:"f32",useShadowMap:"f32",color:"vec4<f32>",lightId:"i32",lightCount:"f32",viewProjectionMatrix0:"mat4x4<f32>",viewProjectionMatrix1:"mat4x4<f32>",projectCenter0:"vec4<f32>",projectCenter1:"vec4<f32>"}};var Ur=10,Pn=16777215;function Ju(i,t){i.length===Ur?L.warn(`pickMultipleObjects can only exclude ${Ur} previously picked objects for layers without picking buffers`)():i.push(t)}var zP=`  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
`;function Ku(i){return i.replace(`  vec4 highlightColor;
} picking;`,`  vec4 highlightColor;
${zP}} picking;`)}function Nc(i,t){return[i[t]||0,i[t+1]||0,i[t+2]||0,i[t+3]||0]}var NP=`vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= ${Pn}.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < ${Ur}; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,BP=`struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= ${Pn}u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < ${Ur}; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}
`,gt={...Le,vs:`${Ku(Le.vs)}
${NP}`,fs:Ku(Le.fs),source:BP,uniformTypes:{...Le.uniformTypes,disabledPickingIndexCount:"f32",disabledPickingIndices0:"vec4<f32>",disabledPickingIndices1:"vec4<f32>",disabledPickingIndices2:"vec4<f32>"},defaultUniforms:{...Le.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(i,t){let e=Le.getUniforms(i,t),n=i.disabledPickingIndices||[];return e.disabledPickingIndexCount=n.length,e.disabledPickingIndices0=Nc(n,0),e.disabledPickingIndices1=Nc(n,4),e.disabledPickingIndices2=Nc(n,8),e},inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `,"vs:DECKGL_FILTER_COLOR":`
  picking_setPickingColor(geometry.pickingColor);
  `,"fs:DECKGL_FILTER_COLOR":{order:99,injection:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}}};var FP=[Cr],UP=["vs:DECKGL_FILTER_SIZE(inout vec3 size, VertexGeometry geometry)","vs:DECKGL_FILTER_GL_POSITION(inout vec4 position, VertexGeometry geometry)","vs:DECKGL_FILTER_COLOR(inout vec4 color, VertexGeometry geometry)","fs:DECKGL_FILTER_COLOR(inout vec4 color, FragmentGeometry geometry)"],VP=[];function Qu(i){let t=Ql.getDefaultShaderAssembler(i);for(let n of FP)t.addDefaultModule(n);t._hookFunctions.length=0;let e=i==="glsl"?UP:VP;for(let n of e)t.addShaderHook(n);return t}var GP=[255,255,255],WP=1,YP=0,Vr=class{constructor(t={}){this.type="ambient";let{color:e=GP}=t,{intensity:n=WP}=t;this.id=t.id||`ambient-${YP++}`,this.color=e,this.intensity=n}};var qP=[255,255,255],$P=1,ZP=[0,0,-1],HP=0,wn=class{constructor(t={}){this.type="directional";let{color:e=qP}=t,{intensity:n=$P}=t,{direction:o=ZP}=t,{_shadow:r=!1}=t;this.id=t.id||`directional-${HP++}`,this.color=e,this.intensity=n,this.type="directional",this.direction=new E(o).normalize().toArray(),this.shadow=r}getProjectedLight(t){return this}};var bn=class{constructor(t,e={id:"pass"}){let{id:n}=e;this.id=n,this.device=t,this.props={...e}}setProps(t){Object.assign(this.props,t)}render(t){}cleanup(){}};var XP={depthWriteEnabled:!0,depthCompare:"less-equal",blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"},ie=class extends bn{constructor(){super(...arguments),this._lastRenderIndex=-1}render(t){this._render(t)}_render(t){let{canvasContext:e=this.device.canvasContext}=t,n=t.target??e.getCurrentFramebuffer(),[o,r]=e.getDrawingBufferSize(),s=t.clearCanvas??!0,a=t.clearColor??(s?[0,0,0,0]:!1),c=s?1:!1,l=s?0:!1,f=t.colorMask??15,h={viewport:[0,0,o,r]};t.colorMask&&(h.colorMask=f),t.scissorRect&&(h.scissorRect=t.scissorRect);let{shaderModuleProps:u,viewports:d,views:p,onViewportActive:m,clearStack:g=!0}=t,x=t.pass||"unknown",_=this.device.type==="webgpu";g&&(this._lastRenderIndex=-1);let y=[];if(!d.length)return this.device.beginRenderPass({framebuffer:n,parameters:h,clearColor:a,clearDepth:c,clearStencil:l}).end(),this.device.submit(),y;try{for(let v of d){m?.(v);let P=this._getDrawLayerParams(v,t),w=p&&p[v.id],S=v.subViewports||[v],M=_?S.map(C=>[C]):[S];for(let C of M){let b=this.device.beginRenderPass({framebuffer:n,parameters:h,clearColor:a,clearDepth:c,clearStencil:l});try{for(let R of C){let O=this._drawLayersInViewport(b,{target:n,canvasContext:e,shaderModuleProps:u,viewport:R,view:w,pass:x,layers:t.layers,isPicking:t.isPicking},P);y.push(O)}}finally{b.end(),_&&this.device.submit()}a=!1,c=!1,l=!1}}return y}finally{_||this.device.submit()}}_getDrawLayerParams(t,{layers:e,pass:n,isPicking:o=!1,layerFilter:r,cullRect:s,views:a,effects:c,canvasContext:l=this.device.canvasContext,shaderModuleProps:f},h=!1){let u=[],d=ed(this._lastRenderIndex+1),p={layer:e[0],viewport:t,isPicking:o,renderPass:n,cullRect:s},m={};for(let g=0;g<e.length;g++){let x=e[g],_=this._shouldDrawLayer(x,p,r,m),y={shouldDrawLayer:_};if(_&&!h){y.shouldDrawLayer=!0,y.layerRenderIndex=d(x,_),y.shaderModuleProps=this._getShaderModuleProps(x,c,n,l,f);let v=x.context.device.type==="webgpu"?XP:null;y.layerParameters={...v,...x.context.deck?.props.parameters,...a?.[t.id]?.props.parameters,...this.getLayerParameters(x,g,t)}}u[g]=y}return u}_drawLayersInViewport(t,{layers:e,shaderModuleProps:n,pass:o,target:r,canvasContext:s,viewport:a,view:c,isPicking:l},f){let h=KP(this.device,{canvasContext:s,shaderModuleProps:n,target:r,viewport:a});if(c){let{clear:d,clearColor:p,clearDepth:m,clearStencil:g}=c.props;if(d){let x=[0,0,0,0],_=1,y=0;Array.isArray(p)&&!l?x=[...p.slice(0,3),p[3]||255].map(P=>P/255):p===!1&&(x=!1),m!==void 0&&(_=m),g!==void 0&&(y=g),this.device.beginRenderPass({framebuffer:r,parameters:{viewport:h,scissorRect:h},clearColor:x,clearDepth:_,clearStencil:y}).end()}}let u={totalCount:e.length,visibleCount:0,compositeCount:0,pickableCount:0};t.setParameters({viewport:h});for(let d=0;d<e.length;d++){let p=e[d],m=f[d],{shouldDrawLayer:g}=m;if(g&&p.props.pickable&&u.pickableCount++,p.isComposite&&u.compositeCount++,p.isDrawable&&m.shouldDrawLayer){let{layerRenderIndex:x,shaderModuleProps:_,layerParameters:y}=m;u.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,x),_.project&&(_.project.viewport=a),p.context.renderPass=t;try{p._drawLayer({renderPass:t,shaderModuleProps:_,uniforms:{layerIndex:x},parameters:y})}catch(v){p.raiseError(v,`drawing ${p} to ${o}`)}}}return u}shouldDrawLayer(t){return!0}getShaderModuleProps(t,e,n){return null}getLayerParameters(t,e,n){return t.props.parameters}_shouldDrawLayer(t,e,n,o){if(!(t.props.visible&&this.shouldDrawLayer(t)))return!1;e.layer=t;let s=t.parent;for(;s;){if(!s.props.visible||!s.filterSubLayer(e))return!1;e.layer=s,s=s.parent}if(n){let a=e.layer.id;if(a in o||(o[a]=n(e)),!o[a])return!1}return t.activateViewport(e.viewport),!0}_getShaderModuleProps(t,e,n,o,r){let s=o.cssToDeviceRatio(),a=t.internalState?.propsInTransition||t.props,c={layer:a,picking:{isActive:!1},project:{viewport:t.context.viewport,devicePixelRatio:s,modelMatrix:a.modelMatrix,coordinateSystem:a.coordinateSystem,coordinateOrigin:a.coordinateOrigin,autoWrapLongitude:t.wrapLongitude}};if(e)for(let l of e)td(c,l.getShaderModuleProps?.(t,c));for(let l of t.context.defaultShaderModules)l.name in c||(c[l.name]={});return td(c,this.getShaderModuleProps(t,e,c),r)}};function ed(i=0,t={}){let e={},n=(o,r)=>{let s=o.props._offset,a=o.id,c=o.parent&&o.parent.id,l;if(c&&!(c in t)&&n(o.parent,!1),c in e){let f=e[c]=e[c]||ed(t[c],t);l=f(o,r),e[a]=f}else Number.isFinite(s)?(l=s+(t[c]||0),e[a]=null):l=i;return r&&l>=i&&(i=l+1),t[a]=l,l};return n}function KP(i,{canvasContext:t=i.canvasContext,shaderModuleProps:e,target:n,viewport:o}){let r=e?.project?.devicePixelRatio??t.cssToDeviceRatio(),[,s]=t.getDrawingBufferSize(),a=n?n.height:s,c=o;return[c.x*r,a-(c.y+c.height)*r,c.width*r,c.height*r]}function td(i,...t){for(let e of t)if(e)for(let n in e)i[n]?Object.assign(i[n],e[n]):i[n]=e[n];return i}var Cn=class extends ie{constructor(t,e){super(t,e);let n=t.createTexture({format:"rgba8unorm",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}}),o=t.createTexture({format:"depth16unorm",width:1,height:1});this.fbo=t.createFramebuffer({id:"shadowmap",width:1,height:1,colorAttachments:[n],depthStencilAttachment:o})}delete(){this.fbo&&(this.fbo.destroy(),this.fbo=null)}getShadowMap(){return this.fbo.colorAttachments[0].texture}render(t){let e=this.fbo,n=this.device.canvasContext.cssToDeviceRatio(),o=t.viewports[0],r=o.width*n,s=o.height*n,a=[1,1,1,1];(r!==e.width||s!==e.height)&&e.resize({width:r,height:s}),super.render({...t,clearColor:a,target:e,pass:"shadow"})}getLayerParameters(t,e,n){return{...t.props.parameters,blend:!1,depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0}}shouldDrawLayer(t){return t.props.shadowEnabled!==!1}getShaderModuleProps(t,e,n){return{shadow:{project:n.project,drawToShadowMap:!0},lighting:{enabled:!1}}}};var JP={color:[255,255,255],intensity:1},id=[{color:[255,255,255],intensity:1,direction:[-1,3,-1]},{color:[255,255,255],intensity:.9,direction:[1,-8,-2.5]}],QP=[0,0,0,200/255],_i=class{constructor(t={}){this.id="lighting-effect",this.shadowColor=QP,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.shadowPasses=[],this.dummyShadowMap=null,this.setProps(t)}setup(t){this.context=t;let{device:e,deck:n}=t;this.shadow&&!this.dummyShadowMap&&(this._createShadowPasses(e),n._addDefaultShaderModule(Fr),this.dummyShadowMap=e.createTexture({width:1,height:1}))}setProps(t){this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[];for(let e in t){let n=t[e];switch(n.type){case"ambient":this.ambientLight=n;break;case"directional":this.directionalLights.push(n);break;case"point":this.pointLights.push(n);break;default:}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(e=>e.shadow),this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=t}preRender({layers:t,layerFilter:e,viewports:n,onViewportActive:o,views:r}){if(this.shadow){this.shadowMatrices=this._calculateMatrices();for(let s=0;s<this.shadowPasses.length;s++)this.shadowPasses[s].render({layers:t,layerFilter:e,viewports:n,onViewportActive:o,views:r,shaderModuleProps:{shadow:{shadowLightId:s,dummyShadowMap:this.dummyShadowMap,shadowMatrices:this.shadowMatrices}}})}}getShaderModuleProps(t,e){let n=this.shadow?{project:e.project,shadowMaps:this.shadowPasses.map(a=>a.getShadowMap()),dummyShadowMap:this.dummyShadowMap,shadowColor:this.shadowColor,shadowMatrices:this.shadowMatrices}:{},o={enabled:!0,lights:this._getLights(t)},r=t.props.material,s=r===!1||r===null?{unlit:!0}:r;return{shadow:n,lighting:o,phongMaterial:s,gouraudMaterial:s}}cleanup(t){for(let e of this.shadowPasses)e.delete();this.shadowPasses.length=0,this.dummyShadowMap&&(this.dummyShadowMap.destroy(),this.dummyShadowMap=null,t.deck._removeDefaultShaderModule(Fr))}_calculateMatrices(){let t=[];for(let e of this.directionalLights){let n=new F().lookAt({eye:new E(e.direction).negate()});t.push(n)}return t}_createShadowPasses(t){for(let e=0;e<this.directionalLights.length;e++){let n=new Cn(t);this.shadowPasses[e]=n}}_applyDefaultLights(){let{ambientLight:t,pointLights:e,directionalLights:n}=this;!t&&e.length===0&&n.length===0&&(this.ambientLight=new Vr(JP),this.directionalLights.push(new wn(id[0]),new wn(id[1])))}_getLights(t){let e=[];this.ambientLight&&e.push(this.ambientLight);for(let n of this.pointLights)e.push(n.getProjectedLight({layer:t}));for(let n of this.directionalLights)e.push(n.getProjectedLight({layer:t}));return e}};var Bc=class{constructor(t={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(t)}setOptions(t){Object.assign(this.opts,t)}allocate(t,e,{size:n=1,type:o,padding:r=0,copy:s=!1,initialize:a=!1,maxCount:c}){let l=o||t&&t.constructor||Float32Array,f=e*n+r;if(ArrayBuffer.isView(t)){if(f<=t.length)return t;if(f*t.BYTES_PER_ELEMENT<=t.buffer.byteLength)return new l(t.buffer,0,f)}let h=1/0;c&&(h=c*n+r);let u=this._allocate(l,f,a,h);return t&&s?u.set(t):a||u.fill(0,0,4),this._release(t),u}release(t){this._release(t)}_allocate(t,e,n,o){let r=Math.max(Math.ceil(e*this.opts.overAlloc),1);r>o&&(r=o);let s=this._pool,a=t.BYTES_PER_ELEMENT*r,c=s.findIndex(l=>l.byteLength>=a);if(c>=0){let l=new t(s.splice(c,1)[0],0,r);return n&&l.fill(0),l}return new t(r)}_release(t){if(!ArrayBuffer.isView(t))return;let e=this._pool,{buffer:n}=t,{byteLength:o}=n,r=e.findIndex(s=>s.byteLength>=o);r<0?e.push(n):(r>0||e.length<this.opts.poolSize)&&e.splice(r,0,n),e.length>this.opts.poolSize&&e.shift()}},Dt=new Bc;function wi(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function Sn(i,t){let e=i%t;return e<0?t+e:e}function od(i){return[i[12],i[13],i[14]]}function rd(i){return{left:Pi(i[3]+i[0],i[7]+i[4],i[11]+i[8],i[15]+i[12]),right:Pi(i[3]-i[0],i[7]-i[4],i[11]-i[8],i[15]-i[12]),bottom:Pi(i[3]+i[1],i[7]+i[5],i[11]+i[9],i[15]+i[13]),top:Pi(i[3]-i[1],i[7]-i[5],i[11]-i[9],i[15]-i[13]),near:Pi(i[3]+i[2],i[7]+i[6],i[11]+i[10],i[15]+i[14]),far:Pi(i[3]-i[2],i[7]-i[6],i[11]-i[10],i[15]-i[14])}}var nd=new E;function Pi(i,t,e,n){nd.set(i,t,e);let o=nd.len();return{distance:n/o,normal:new E(-i/o,-t/o,-e/o)}}function tw(i){return i-Math.fround(i)}var Mn;function bi(i,t){let{size:e=1,startIndex:n=0}=t,o=t.endIndex!==void 0?t.endIndex:i.length,r=(o-n)/e;Mn=Dt.allocate(Mn,r,{type:Float32Array,size:e*2});let s=n,a=0;for(;s<o;){for(let c=0;c<e;c++){let l=i[s++];Mn[a+c]=l,Mn[a+c+e]=tw(l)}a+=e*2}return Mn.subarray(0,r*e*2)}function sd(i){let t=null,e=!1;for(let n of i)n&&(t?(e||(t=[[t[0][0],t[0][1]],[t[1][0],t[1][1]]],e=!0),t[0][0]=Math.min(t[0][0],n[0][0]),t[0][1]=Math.min(t[0][1],n[0][1]),t[1][0]=Math.max(t[1][0],n[1][0]),t[1][1]=Math.max(t[1][1],n[1][1])):t=n);return t}var ew=Math.PI/180,iw=wi(),ad=[0,0,0],nw={unitsPerMeter:[1,1,1],metersPerUnit:[1,1,1]};function ow({width:i,height:t,orthographic:e,fovyRadians:n,focalDistance:o,padding:r,near:s,far:a}){let c=i/t,l=e?new F().orthographic({fovy:n,aspect:c,focalDistance:o,near:s,far:a}):new F().perspective({fovy:n,aspect:c,near:s,far:a});if(r){let{left:f=0,right:h=0,top:u=0,bottom:d=0}=r,p=rt((f+i-h)/2,0,i)-i/2,m=rt((u+t-d)/2,0,t)-t/2;l[8]-=p*2/i,l[9]+=m*2/t}return l}var Gr=class i{constructor(t={}){this._frustumPlanes={},this.id=t.id||this.constructor.displayName||"viewport",this.x=t.x||0,this.y=t.y||0,this.width=t.width||1,this.height=t.height||1,this.zoom=t.zoom||0,this.padding=t.padding,this.distanceScales=t.distanceScales||nw,this.focalDistance=t.focalDistance||1,this.position=t.position||ad,this.modelMatrix=t.modelMatrix||null;let{longitude:e,latitude:n}=t;this.isGeospatial=Number.isFinite(n)&&Number.isFinite(e),this._initProps(t),this._initMatrices(t),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return this.distanceScales.metersPerUnit[2]/this.scale}get projectionMode(){return this.isGeospatial?this.zoom<12?J.WEB_MERCATOR:J.WEB_MERCATOR_AUTO_OFFSET:J.IDENTITY}equals(t){return t instanceof i?this===t?!0:t.width===this.width&&t.height===this.height&&t.scale===this.scale&&t.projectionMode===this.projectionMode&&t.resolution===this.resolution&&et(t.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&et(t.projectionMatrix,this.projectionMatrix)&&et(t.viewMatrix,this.viewMatrix):!1}project(t,{topLeft:e=!0}={}){let n=this.projectPosition(t),o=_e(n,this.pixelProjectionMatrix),[r,s]=o,a=e?s:this.height-s;return t.length===2?[r,a]:[r,a,o[2]]}unproject(t,{topLeft:e=!0,targetZ:n}={}){let[o,r,s]=t,a=e?r:this.height-r,c=n&&n*this.distanceScales.unitsPerMeter[2],l=ee([o,a,s],this.pixelUnprojectionMatrix,c),[f,h,u]=this.unprojectPosition(l);return Number.isFinite(s)?[f,h,u]:Number.isFinite(n)?[f,h,n]:[f,h]}projectPosition(t){let[e,n]=this.projectFlat(t),o=(t[2]||0)*this.distanceScales.unitsPerMeter[2];return[e,n,o]}unprojectPosition(t){let[e,n]=this.unprojectFlat(t),o=(t[2]||0)*this.distanceScales.metersPerUnit[2];return[e,n,o]}projectFlat(t){if(this.isGeospatial){let e=Q(t);return e[1]=rt(e[1],-318,830),e}return t}unprojectFlat(t){return this.isGeospatial?pt(t):t}getBounds(t={}){let e={targetZ:t.z||0},n=this.unproject([0,0],e),o=this.unproject([this.width,0],e),r=this.unproject([0,this.height],e),s=this.unproject([this.width,this.height],e);return[Math.min(n[0],o[0],r[0],s[0]),Math.min(n[1],o[1],r[1],s[1]),Math.max(n[0],o[0],r[0],s[0]),Math.max(n[1],o[1],r[1],s[1])]}getDistanceScales(t){return t&&this.isGeospatial?vi({longitude:t[0],latitude:t[1],highPrecision:!0}):this.distanceScales}containsPixel({x:t,y:e,width:n=1,height:o=1}){return t<this.x+this.width&&this.x<t+n&&e<this.y+this.height&&this.y<e+o}getFrustumPlanes(){return this._frustumPlanes.near?this._frustumPlanes:(Object.assign(this._frustumPlanes,rd(this.viewProjectionMatrix)),this._frustumPlanes)}panByPosition(t,e,n){return null}_initProps(t){let e=t.longitude,n=t.latitude;this.isGeospatial&&(Number.isFinite(t.zoom)||(this.zoom=Rc({latitude:n})+Math.log2(this.focalDistance)),this.distanceScales=t.distanceScales||vi({latitude:n,longitude:e}));let o=Math.pow(2,this.zoom);this.scale=o;let{position:r,modelMatrix:s}=t,a=ad;if(r&&(a=s?new F(s).transformAsVector(r,[]):r),this.isGeospatial){let c=this.projectPosition([e,n,0]);this.center=new E(a).scale(this.distanceScales.unitsPerMeter).add(c)}else this.center=this.projectPosition(a)}_initMatrices(t){let{viewMatrix:e=iw,projectionMatrix:n=null,orthographic:o=!1,fovyRadians:r,fovy:s=75,near:a=.1,far:c=1e3,padding:l=null,focalDistance:f=1}=t;this.viewMatrixUncentered=e,this.viewMatrix=new F().multiplyRight(e).translate(new E(this.center).negate()),this.projectionMatrix=n||ow({width:this.width,height:this.height,orthographic:o,fovyRadians:r||s*ew,focalDistance:f,padding:l,near:a,far:c});let h=wi();H.multiply(h,h,this.projectionMatrix),H.multiply(h,h,this.viewMatrix),this.viewProjectionMatrix=h,this.viewMatrixInverse=H.invert([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=od(this.viewMatrixInverse);let u=wi(),d=wi();H.scale(u,u,[this.width/2,-this.height/2,1]),H.translate(u,u,[1,-1,0]),H.multiply(d,u,this.viewProjectionMatrix),this.pixelProjectionMatrix=d,this.pixelUnprojectionMatrix=H.invert(wi(),this.pixelProjectionMatrix),this.pixelUnprojectionMatrix||L.warn("Pixel project matrix not invertible")()}};Gr.displayName="Viewport";var Ci=Gr;var Wr=class i extends Ci{constructor(t={}){let{latitude:e=0,longitude:n=0,zoom:o=0,pitch:r=0,bearing:s=0,nearZMultiplier:a=.1,farZMultiplier:c=1.01,nearZ:l,farZ:f,orthographic:h=!1,projectionMatrix:u,repeat:d=!1,worldOffset:p=0,position:m,padding:g,legacyMeterSizes:x=!1}=t,{width:_,height:y,altitude:v=1.5}=t,P=Math.pow(2,o);_=_||1,y=y||1;let w,S=null;if(u)v=u[5]/2,w=te(v);else{t.fovy?(w=t.fovy,v=Fe(w)):w=te(v);let C;if(g){let{top:b=0,bottom:R=0}=g;C=[0,rt((b+y-R)/2,0,y)-y/2]}S=kc({width:_,height:y,scale:P,center:m&&[0,0,m[2]*vn(e)],offset:C,pitch:r,fovy:w,nearZMultiplier:a,farZMultiplier:c}),Number.isFinite(l)&&(S.near=l),Number.isFinite(f)&&(S.far=f)}let M=Nr({height:y,pitch:r,bearing:s,scale:P,altitude:v});p&&(M=new F().translate([512*p,0,0]).multiplyLeft(M)),super({...t,width:_,height:y,viewMatrix:M,longitude:n,latitude:e,zoom:o,...S,fovy:w,focalDistance:v}),this.latitude=e,this.longitude=n,this.zoom=o,this.pitch=r,this.bearing=s,this.altitude=v,this.fovy=w,this.orthographic=h,this._subViewports=d?[]:null,this._pseudoMeters=x,Object.freeze(this)}get subViewports(){if(this._subViewports&&!this._subViewports.length){let t=this.getBounds(),e=Math.floor((t[0]+180)/360),n=Math.ceil((t[2]-180)/360);for(let o=e;o<=n;o++){let r=o?new i({...this,worldOffset:o}):this;this._subViewports.push(r)}}return this._subViewports}equals(t){return t instanceof i&&t._pseudoMeters===this._pseudoMeters&&super.equals(t)}projectPosition(t){if(this._pseudoMeters)return super.projectPosition(t);let[e,n]=this.projectFlat(t),o=(t[2]||0)*vn(t[1]);return[e,n,o]}unprojectPosition(t){if(this._pseudoMeters)return super.unprojectPosition(t);let[e,n]=this.unprojectFlat(t),o=(t[2]||0)/vn(n);return[e,n,o]}addMetersToLngLat(t,e){return _n(t,e)}panByPosition(t,e,n){let o=ee(e,this.pixelUnprojectionMatrix),r=this.projectFlat(t),s=it.add([],r,it.negate([],o)),a=it.add([],this.center,s),[c,l]=this.unprojectFlat(a);return{longitude:c,latitude:l}}panByPosition3D(t,e){let n=t[2]||0,o=it.sub([],t,this.unproject(e,{targetZ:n}));return{longitude:this.longitude+o[0],latitude:this.latitude+o[1]}}getBounds(t={}){let e=jr(this,t.z||0);return[Math.min(e[0][0],e[1][0],e[2][0],e[3][0]),Math.min(e[0][1],e[1][1],e[2][1],e[3][1]),Math.max(e[0][0],e[1][0],e[2][0],e[3][0]),Math.max(e[0][1],e[1][1],e[2][1],e[3][1])]}fitBounds(t,e={}){let{width:n,height:o}=this,{longitude:r,latitude:s,zoom:a}=Br({width:n,height:o,bounds:t,...e});return new i({width:n,height:o,longitude:r,latitude:s,zoom:a})}};Wr.displayName="WebMercatorViewport";var st=Wr;var cd=[0,0,0];function jc(i,t,e=!1){let n=t.projectPosition(i);if(e&&t instanceof st){let[o,r,s=0]=i,a=t.getDistanceScales([o,r]);n[2]=s*a.unitsPerMeter[2]}return n}function rw(i){let{viewport:t,modelMatrix:e,coordinateOrigin:n}=i,{coordinateSystem:o,fromCoordinateSystem:r,fromCoordinateOrigin:s}=i;return o==="default"&&(o=t.isGeospatial?"lnglat":"cartesian"),r===void 0?r=o:r==="default"&&(r=t.isGeospatial?"lnglat":"cartesian"),s===void 0&&(s=n),{viewport:t,coordinateSystem:o,coordinateOrigin:n,modelMatrix:e,fromCoordinateSystem:r,fromCoordinateOrigin:s}}function Yr(i,{viewport:t,modelMatrix:e,coordinateSystem:n,coordinateOrigin:o,offsetMode:r}){let[s,a,c=0]=i;switch(e&&([s,a,c]=ht.transformMat4([],[s,a,c,1],e)),n){case"default":return Yr(i,{viewport:t,modelMatrix:e,coordinateSystem:t.isGeospatial?"lnglat":"cartesian",coordinateOrigin:o,offsetMode:r});case"lnglat":return jc([s,a,c],t,r);case"lnglat-offsets":return jc([s+o[0],a+o[1],c+(o[2]||0)],t,r);case"meter-offsets":return jc(_n(o,[s,a,c]),t,r);case"cartesian":return t.isGeospatial?[s+o[0],a+o[1],c+o[2]]:t.projectPosition([s,a,c]);default:throw new Error(`Invalid coordinateSystem: ${n}`)}}function ld(i,t){let{viewport:e,coordinateSystem:n,coordinateOrigin:o,modelMatrix:r,fromCoordinateSystem:s,fromCoordinateOrigin:a}=rw(t),{autoOffset:c=!0}=t,{geospatialOrigin:l=cd,shaderCoordinateOrigin:f=cd,offsetMode:h=!1}=c?Ac(e,n,o):{},u=Yr(i,{viewport:e,modelMatrix:r,coordinateSystem:s,coordinateOrigin:a,offsetMode:h});if(h){let d=e.projectPosition(l||f);ft.sub(u,u,d)}return u}var sw={blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"zero",blendAlphaOperation:"add",blendAlphaSrcFactor:"constant",blendAlphaDstFactor:"zero"},Ue=class extends ie{constructor(){super(...arguments),this._colorEncoderState=null}render(t){return"pickingFBO"in t?this._drawPickingBuffer(t):{decodePickingColor:null,stats:super._render(t)}}_drawPickingBuffer({layers:t,layerFilter:e,views:n,viewports:o,onViewportActive:r,pickingFBO:s,deviceRect:{x:a,y:c,width:l,height:f},cullRect:h,effects:u,pass:d="picking",pickZ:p,canvasContext:m,shaderModuleProps:g,clearColor:x}){this.pickZ=p;let _=this._resetColorEncoder(p),y=[a,c,l,f],v=super._render({target:s,layers:t,layerFilter:e,views:n,viewports:o,onViewportActive:r,cullRect:h,effects:u?.filter(w=>w.useInPicking),pass:d,canvasContext:m,isPicking:!0,shaderModuleProps:g,clearColor:x??[0,0,0,0],colorMask:15,scissorRect:y});return this._colorEncoderState=null,{decodePickingColor:_&&aw.bind(null,_),stats:v}}shouldDrawLayer(t){let{pickable:e,operation:n}=t.props;return e&&n.includes("draw")||n.includes("terrain")||n.includes("mask")}getShaderModuleProps(t,e,n){return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:t.internalState?.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(t,e,n){let o={...t.props.parameters},{pickable:r,operation:s}=t.props;return this._colorEncoderState?r&&s.includes("draw")?(Object.assign(o,sw),o.blend=!0,this.device.type==="webgpu"?o.blendConstant=fd(this._colorEncoderState,t,n):o.blendColor=fd(this._colorEncoderState,t,n),s.includes("terrain")&&t.state?._hasPickingCover&&(o.blendAlphaSrcFactor="one")):s.includes("terrain")&&(o.blend=!1):o.blend=!1,o}_resetColorEncoder(t){return this._colorEncoderState=t?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}};function fd(i,t,e){let{byLayer:n,byAlpha:o}=i,r,s=n.get(t);return s?(s.viewports.push(e),r=s.a):(r=n.size+1,r<=255?(s={a:r,layer:t,viewports:[e]},n.set(t,s),o[r]=s):(L.warn("Too many pickable layers, only picking the first 255")(),r=0)),[0,0,0,r/255]}function aw(i,t){let e=i.byAlpha[t[3]];return e&&{pickedLayer:e.layer,pickedViewports:e.viewports,pickedObjectIndex:e.layer.decodePickingColor(t)}}var Pe={NO_STATE:"Awaiting state",MATCHED:"Matched. State transferred from previous layer",INITIALIZED:"Initialized",AWAITING_GC:"Discarded. Awaiting garbage collection",AWAITING_FINALIZATION:"No longer matched. Awaiting garbage collection",FINALIZED:"Finalized! Awaiting garbage collection"},Mi=Symbol.for("component"),St=Symbol.for("propTypes"),qr=Symbol.for("deprecatedProps"),ne=Symbol.for("asyncPropDefaults"),Zt=Symbol.for("asyncPropOriginal"),zt=Symbol.for("asyncPropResolved");function oe(i,t=()=>!0){return Array.isArray(i)?hd(i,t,[]):t(i)?[i]:[]}function hd(i,t,e){let n=-1;for(;++n<i.length;){let o=i[n];Array.isArray(o)?hd(o,t,e):t(o)&&e.push(o)}return e}function Fc({target:i,source:t,start:e=0,count:n=1}){let o=t.length,r=n*o,s=0;for(let a=e;s<o;s++)i[a++]=t[s];for(;s<r;)s<r-s?(i.copyWithin(e+s,e,e+s),s*=2):(i.copyWithin(e+s,e,e+r-s),s=r);return i}var En=class{constructor(t,e,n){this._loadCount=0,this._subscribers=new Set,this.id=t,this.context=n,this.setData(e)}subscribe(t){this._subscribers.add(t)}unsubscribe(t){this._subscribers.delete(t)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(t,e){if(t===this._data&&!e)return;this._data=t;let n=++this._loadCount,o=t;typeof t=="string"&&(o=ge(t)),o instanceof Promise?(this.isLoaded=!1,this._loader=o.then(r=>{this._loadCount===n&&(this.isLoaded=!0,this._error=void 0,this._content=r)}).catch(r=>{this._loadCount===n&&(this.isLoaded=!0,this._error=r||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=t);for(let r of this._subscribers)r.onChange(this.getData())}};var Tn=class{constructor(t){this.protocol=t.protocol||"resource://",this._context={device:t.device,gl:t.device?.gl,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(t){return t.startsWith(this.protocol)?!0:t in this._resources}add({resourceId:t,data:e,forceUpdate:n=!1,persistent:o=!0}){let r=this._resources[t];r?r.setData(e,n):(r=new En(t,e,this._context),this._resources[t]=r),r.persistent=o}remove(t){let e=this._resources[t];e&&(e.delete(),delete this._resources[t])}unsubscribe({consumerId:t}){let e=this._consumers[t];if(e){for(let n in e){let o=e[n],r=this._resources[o.resourceId];r&&r.unsubscribe(o)}delete this._consumers[t],this.prune()}}subscribe({resourceId:t,onChange:e,consumerId:n,requestId:o="default"}){let{_resources:r,protocol:s}=this;t.startsWith(s)&&(t=t.replace(s,""),r[t]||this.add({resourceId:t,data:null,persistent:!1}));let a=r[t];if(this._track(n,o,a,e),a)return a.getData()}prune(){this._pruneRequest||(this._pruneRequest=setTimeout(()=>this._prune(),0))}finalize(){for(let t in this._resources)this._resources[t].delete()}_track(t,e,n,o){let r=this._consumers,s=r[t]=r[t]||{},a=s[e],c=a&&a.resourceId&&this._resources[a.resourceId];c&&(c.unsubscribe(a),this.prune()),n&&(a?(a.onChange=o,a.resourceId=n.id):a={onChange:o,resourceId:n.id},s[e]=a,n.subscribe(a))}_prune(){this._pruneRequest=null;for(let t of Object.keys(this._resources)){let e=this._resources[t];!e.persistent&&!e.inUse()&&(e.delete(),delete this._resources[t])}}};var cw="layerManager.setLayers",lw="layerManager.activateViewport",Ln=class{constructor(t,e){this._lastRenderedLayers=[],this._needsRedraw=!1,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=a=>{q(lw,this,a),a&&(this.context.viewport=a)};let{deck:n,stats:o,viewport:r,timeline:s}=e||{};this.layers=[],this.resourceManager=new Tn({device:t,protocol:"deck://"}),this.context={mousePosition:null,userData:{},layerManager:this,device:t,gl:t?.gl,deck:n,shaderAssembler:Qu(t?.info?.shadingLanguage||"glsl"),defaultShaderModules:[xc],renderPass:void 0,stats:o||new ei({id:"deck.gl"}),viewport:r||new Ci({id:"DEFAULT-INITIAL-VIEWPORT"}),timeline:s||new Zo,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){this.resourceManager.finalize();for(let t of this.layers)this._finalizeLayer(t)}needsRedraw(t={clearRedrawFlags:!1}){let e=this._needsRedraw;t.clearRedrawFlags&&(this._needsRedraw=!1);for(let n of this.layers){let o=n.getNeedsRedraw(t);e=e||o}return e}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?"layers changed":this._defaultShaderModulesChanged?"shader modules changed":this._needsUpdate}setNeedsRedraw(t){this._needsRedraw=this._needsRedraw||t}setNeedsUpdate(t){this._needsUpdate=this._needsUpdate||t}getLayers({layerIds:t}={}){return t?this.layers.filter(e=>t.find(n=>e.id.indexOf(n)===0)):this.layers}setProps(t){"debug"in t&&(this._debug=t.debug),"userData"in t&&(this.context.userData=t.userData),"layers"in t&&(this._nextLayers=t.layers),"onError"in t&&(this.context.onError=t.onError)}setLayers(t,e){q(cw,this,e,t),this._lastRenderedLayers=t;let n=oe(t,Boolean);for(let o of n)o.context=this.context;this._updateLayers(this.layers,n)}updateLayers(){let t=this.needsUpdate();t&&(this.setNeedsRedraw(`updating layers: ${t}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,t)),this._nextLayers=null}addDefaultShaderModule(t){let{defaultShaderModules:e}=this.context;e.find(n=>n.name===t.name)||(e.push(t),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(t){let{defaultShaderModules:e}=this.context,n=e.findIndex(o=>o.name===t.name);n>=0&&(e.splice(n,1),this._defaultShaderModulesChanged=!0)}_handleError(t,e,n){n.raiseError(e,`${t} of ${n}`)}_updateLayers(t,e){let n={};for(let s of t)n[s.id]?L.warn(`Multiple old layers with same id ${s.id}`)():n[s.id]=s;if(this._defaultShaderModulesChanged){for(let s of t)s.setNeedsUpdate(),s.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}let o=[];this._updateSublayersRecursively(e,n,o),this._finalizeOldLayers(n);let r=!1;for(let s of o)if(s.hasUniformTransition()){r=`Uniform transition in ${s}`;break}this._needsUpdate=r,this.layers=o}_updateSublayersRecursively(t,e,n){for(let o of t){o.context=this.context;let r=e[o.id];r===null&&L.warn(`Multiple new layers with same id ${o.id}`)(),e[o.id]=null;let s=null;try{this._debug&&r!==o&&o.validateProps(),r?(this._transferLayerState(r,o),this._updateLayer(o)):this._initializeLayer(o),n.push(o),s=o.isComposite?o.getSubLayers():null}catch(a){this._handleError("matching",a,o)}s&&this._updateSublayersRecursively(s,e,n)}}_finalizeOldLayers(t){for(let e in t){let n=t[e];n&&this._finalizeLayer(n)}}_initializeLayer(t){try{t._initialize(),t.lifecycle=Pe.INITIALIZED}catch(e){this._handleError("initialization",e,t)}}_transferLayerState(t,e){e._transferState(t),e.lifecycle=Pe.MATCHED,e!==t&&(t.lifecycle=Pe.AWAITING_GC)}_updateLayer(t){try{t._update()}catch(e){this._handleError("update",e,t)}}_finalizeLayer(t){this._needsRedraw=this._needsRedraw||`finalized ${t}`,t.lifecycle=Pe.AWAITING_FINALIZATION;try{t._finalize(),t.lifecycle=Pe.FINALIZED}catch(e){this._handleError("finalization",e,t)}}};function $(i,t,e){if(i===t)return!0;if(!e||!i||!t)return!1;if(Array.isArray(i)){if(!Array.isArray(t)||i.length!==t.length)return!1;for(let n=0;n<i.length;n++)if(!$(i[n],t[n],e-1))return!1;return!0}if(Array.isArray(t))return!1;if(typeof i=="object"&&typeof t=="object"){let n=Object.keys(i),o=Object.keys(t);if(n.length!==o.length)return!1;for(let r of n)if(!t.hasOwnProperty(r)||!$(i[r],t[r],e-1))return!1;return!0}return!1}var we="default-canvas",An=class{constructor(t){this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=t.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw="First render",this._needsUpdate="Initialize",this._eventManager=t.eventManager,this._eventManagers=t.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:t.onViewStateChange,onInteractionStateChange:t.onInteractionStateChange},this._pickPosition=t.pickPosition,this._getCanvasContext=t.getCanvasContext,Object.seal(this),this.setProps(t)}finalize(){for(let t in this.controllers){let e=this.controllers[t];e&&e.finalize()}this.controllers={}}needsRedraw(t={clearRedrawFlags:!1}){let e=this._needsRedraw;return t.clearRedrawFlags&&(this._needsRedraw=!1),e}setNeedsUpdate(t){this._needsUpdate=this._needsUpdate||t,this._needsRedraw=this._needsRedraw||t}updateViewStates(){for(let t in this.controllers){let e=this.controllers[t];e&&e.updateTransition()}}getViewports(t){return t?this._viewports.filter(e=>{let n=!t.canvasId||this.getCanvasId(e.id)===t.canvasId,o=!("x"in t)||e.containsPixel(t);return n&&o}):this._viewports}getViews(){let t={};return this.views.forEach(e=>{t[e.id]=e}),t}getView(t){return this.views.find(e=>e.id===t)}getViewState(t){let e=typeof t=="string"?this.getView(t):t,n=e&&this.viewState[e.getViewStateId()]||this.viewState;return e?e.filterViewState(n):n}getViewport(t){return this._viewportMap[t]}getCanvasId(t){let e=typeof t=="string"?this.getView(t):t;return e?this._viewEventManagers[e.id]?.canvasId||this._getCanvasIdFromView(e):void 0}unproject(t,e){let n=this.getViewports(),o={x:t[0],y:t[1]};for(let r=n.length-1;r>=0;--r){let s=n[r];if(s.containsPixel(o)){let a=t.slice();return a[0]-=s.x,a[1]-=s.y,s.unproject(a,e)}}return null}setProps(t){t.views&&this._setViews(t.views),t.viewState&&this._setViewState(t.viewState),("width"in t||"height"in t)&&this._setSize(t.width,t.height),"pickPosition"in t&&(this._pickPosition=t.pickPosition),"eventManagers"in t&&this._setEventManagers(t.eventManagers||{}),this._isUpdating||this._update()}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(t){let e=t.props.viewState;if(e&&typeof e=="object"&&!e.id||this.viewState[t.getViewStateId()])return!0;let n=Object.values(this.viewState);return n.length===0||n.some(o=>!o||typeof o!="object"||Array.isArray(o))}_setSize(t,e){(t!==this.width||e!==this.height)&&(this.width=t,this.height=e,this.setNeedsUpdate("Size changed"))}_setViews(t){if(t=oe(t,Boolean),this._diffViews(t,this.views)){let n=new Set;for(let o of t)n.has(o.id)&&L.warn(`Multiple views with same id ${o.id}`)(),n.add(o.id);this.setNeedsUpdate("views changed")}this.views=t}_setViewState(t){t?(!$(t,this.viewState,3)&&this.setNeedsUpdate("viewState changed"),this.viewState=t):L.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(t){this._eventManagers!==t&&(this._eventManagers=t,this.setNeedsUpdate("eventManagers changed"))}_getCanvasIdFromView(t){return t.props.canvasId||this._getCanvasContext?.(t.id)?.id||we}_getCanvasDimensions(t){let e=this._getCanvasContext?.(t.id),[n,o]=e?.getCSSSize()||[this.width,this.height];return{width:n,height:o}}_getViewEventManager(t){let e=this.getCanvasId(t)||we;return{canvasId:e,eventManager:this._eventManagers[e]||this._eventManager}}_startViewportRebuild(){let t=this.controllers,e=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:t,oldViewEventManagers:e}}_getReusableController(t,e,n){return t&&(e?.canvasId!==n.canvasId||e?.eventManager!==n.eventManager)?(t.finalize(),null):t}_createController(t,e){let n=e.type;return new n({timeline:this.timeline,eventManager:this._getViewEventManager(t).eventManager,onViewStateChange:this._eventCallbacks.onViewStateChange,onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:r=>this.getView(t.id)?.makeViewport({viewState:r,...this._getCanvasDimensions(t)}),pickPosition:(r,s)=>this._pickPosition?.(r,s,t.id)})}_updateController(t,e,n,o){let r=t.controller;if(r&&n){let s={...e,...r,id:t.id,x:n.x,y:n.y,width:n.width,height:n.height};return(!o||o.constructor!==r.type)&&(o=this._createController(t,s)),o&&o.setProps(s),o}return null}_rebuildViewports(){let{views:t}=this,{oldControllers:e,oldViewEventManagers:n}=this._startViewportRebuild(),o=new Map;t.forEach((s,a)=>{o.has(s.id)||o.set(s.id,a)});let r=!1;for(let s=t.length;s--;){let a=t[s],{width:c,height:l}=this._getCanvasDimensions(a),f=this.getViewState(a),h=a.makeViewport({viewState:f,width:c,height:l});if(o.get(a.id)!==s){h&&this._viewports.unshift(h);continue}let u=this._getViewEventManager(a);this._viewEventManagers[a.id]=u;let d=this._getReusableController(e[a.id],n[a.id],u),p=!!a.controller;p&&!this._hasViewState(a)&&(p=!1),p&&!d&&(r=!0),(r||!p)&&d&&(d.finalize(),d=null),this.controllers[a.id]=p?this._updateController(a,f,h,d):null,h&&this._viewports.unshift(h)}for(let s in e){let a=e[s];a&&!this.controllers[s]&&a.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(t=>{t.id&&(this._viewportMap[t.id]=this._viewportMap[t.id]||t)})}_diffViews(t,e){return t.length!==e.length?!0:t.some((n,o)=>!t[o].equals(e[o]))}};var fw=/^(?:\d+\.?\d*|\.\d+)$/;function mt(i){switch(typeof i){case"number":if(!Number.isFinite(i))throw new Error(`Could not parse position string ${i}`);return{type:"literal",value:i};case"string":try{let t=hw(i);return new Vc(t).parseExpression()}catch(t){let e=t instanceof Error?t.message:String(t);throw new Error(`Could not parse position string ${i}: ${e}`)}default:throw new Error(`Could not parse position string ${i}`)}}function Uc(i,t){switch(i.type){case"literal":return i.value;case"percentage":return Math.round(i.value*t);case"binary":let e=Uc(i.left,t),n=Uc(i.right,t);return i.operator==="+"?e+n:e-n;default:throw new Error("Unknown layout expression type")}}function yt(i,t){return Uc(i,t)}function hw(i){let t=[],e=0;for(;e<i.length;){let n=i[e];if(/\s/.test(n)){e++;continue}if(n==="+"||n==="-"||n==="("||n===")"||n==="%"){t.push({type:"symbol",value:n}),e++;continue}if(ud(n)||n==="."){let o=e,r=n===".";for(e++;e<i.length;){let a=i[e];if(ud(a)){e++;continue}if(a==="."&&!r){r=!0,e++;continue}break}let s=i.slice(o,e);if(!fw.test(s))throw new Error("Invalid number token");t.push({type:"number",value:parseFloat(s)});continue}if(dd(n)){let o=e;for(;e<i.length&&dd(i[e]);)e++;let r=i.slice(o,e).toLowerCase();t.push({type:"word",value:r});continue}throw new Error("Invalid token in position string")}return t}var Vc=class{constructor(t){this.index=0,this.tokens=t}parseExpression(){let t=this.parseBinaryExpression();if(this.index<this.tokens.length)throw new Error("Unexpected token at end of expression");return t}parseBinaryExpression(){let t=this.parseFactor(),e=this.peek();for(;uw(e);){this.index++;let n=this.parseFactor();t={type:"binary",operator:e.value,left:t,right:n},e=this.peek()}return t}parseFactor(){let t=this.peek();if(!t)throw new Error("Unexpected end of expression");if(t.type==="symbol"&&t.value==="+")return this.index++,this.parseFactor();if(t.type==="symbol"&&t.value==="-"){this.index++;let e=this.parseFactor();return{type:"binary",operator:"-",left:{type:"literal",value:0},right:e}}if(t.type==="symbol"&&t.value==="("){this.index++;let e=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw new Error("Missing closing parenthesis");return e}if(t.type==="word"&&t.value==="calc"){if(this.index++,!this.consumeSymbol("("))throw new Error("Missing opening parenthesis after calc");let e=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw new Error("Missing closing parenthesis");return e}if(t.type==="number"){this.index++;let e=t.value,n=this.peek();return n&&n.type==="symbol"&&n.value==="%"?(this.index++,{type:"percentage",value:e/100}):n&&n.type==="word"&&n.value==="px"?(this.index++,{type:"literal",value:e}):{type:"literal",value:e}}throw new Error("Unexpected token in expression")}consumeSymbol(t){let e=this.peek();return e&&e.type==="symbol"&&e.value===t?(this.index++,!0):!1}peek(){return this.tokens[this.index]||null}};function ud(i){return i>="0"&&i<="9"}function dd(i){return i>="a"&&i<="z"||i>="A"&&i<="Z"}function uw(i){return!!(i&&i.type==="symbol"&&(i.value==="+"||i.value==="-"))}function $r(i,...t){let e=Object.assign(Object.create({id:i}),...t);return e.id===void 0&&delete e.id,e}function pd(i,t){let e={...i};for(let n in t)n!=="id"&&(Array.isArray(e[n])&&Array.isArray(t[n])?e[n]=dw(e[n],t[n]):e[n]=t[n]);return e}function dw(i,t){i=i.slice();for(let e=0;e<t.length;e++){let n=t[e];Number.isFinite(n)&&(i[e]=n)}return i}var In=class{constructor(t){let{id:e,x:n=0,y:o=0,width:r="100%",height:s="100%",padding:a=null}=t;this.id=e||this.constructor.displayName||"view";let c=Object.prototype.hasOwnProperty.call(t,"id")?t.id:void 0;this.props=$r(this.id,t,{id:c||void 0}),this._x=mt(n),this._y=mt(o),this._width=mt(r),this._height=mt(s),this._padding=a&&{left:mt(a.left||0),right:mt(a.right||0),top:mt(a.top||0),bottom:mt(a.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}equals(t){return this===t?!0:this.constructor===t.constructor&&$({...this.props,id:this.id},{...t.props,id:t.id},2)}clone(t){let e=this.constructor;return new e({...this.props,...t})}makeViewport({width:t,height:e,viewState:n}){n=this.filterViewState(n);let o=this.getDimensions({width:t,height:e});if(!o.height||!o.width)return null;let r=this.getViewportType(n);return new r({...n,...this.props,id:this.id,...o})}getViewStateId(){let{viewState:t}=this.props;return typeof t=="string"?t:t?.id||this.id}filterViewState(t){return this.props.viewState&&typeof this.props.viewState=="object"?this.props.viewState.id?pd(t,this.props.viewState):this.props.viewState:t}getDimensions({width:t,height:e}){let n={x:yt(this._x,t),y:yt(this._y,e),width:yt(this._width,t),height:yt(this._height,e)};return this._padding&&(n.padding={left:yt(this._padding.left,t),top:yt(this._padding.top,e),right:yt(this._padding.right,t),bottom:yt(this._padding.bottom,e)}),n}get controller(){let t=this.props.controller;return t?t===!0?{type:this.ControllerType}:typeof t=="function"?{type:t}:{type:this.ControllerType,...t}:null}};var Nt=class{constructor(t){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=t}get inProgress(){return this._inProgress}start(t){this.cancel(),this.settings=t,this._inProgress=!0,this.settings.onStart?.(this)}end(){this._inProgress&&(this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,this.settings.onEnd?.(this))}cancel(){this._inProgress&&(this.settings.onInterrupt?.(this),this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1)}update(){if(!this._inProgress)return!1;if(this._handle===null){let{_timeline:t,settings:e}=this;this._handle=t.addChannel({delay:t.getTime(),duration:e.duration})}return this.time=this._timeline.getTime(this._handle),this._onUpdate(),this.settings.onUpdate?.(this),this._timeline.isFinished(this._handle)&&this.end(),!0}_onUpdate(){}};var gd=()=>{},md={mode:"preserve"},pw={mode:"hard"},Gc={BREAK:1,SNAP_TO_END:2,IGNORE:3},gw=i=>i,mw=Gc.BREAK,On=class{constructor(t){this._onTransitionUpdate=e=>{let{time:n,settings:{interpolator:o,startProps:r,endProps:s,duration:a,easing:c}}=e,l=c(n/a),f=o.interpolateProps(r,s,l);this.propsInTransition=this.getControllerState({...this.props,...f},md).getViewportProps(),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=t.getControllerState,this.propsInTransition=null,this.transition=new Nt(t.timeline),this.onViewStateChange=t.onViewStateChange||gd,this.onStateChange=t.onStateChange||gd}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}processViewStateChange(t){let e=!1,n=this.props;if(this.props=t,!n||this._shouldIgnoreViewportChange(n,t))return!1;if(this._isTransitionEnabled(t)){let o=n;if(this.transition.inProgress){let{interruption:r,endProps:s}=this.transition.settings;o={...n,...r===Gc.SNAP_TO_END?s:this.propsInTransition||n}}this._triggerTransition(o,t),e=!0}else this.transition.cancel();return e}updateTransition(){this.transition.update()}_isTransitionEnabled(t){let{transitionDuration:e,transitionInterpolator:n}=t;return(e>0||e==="auto")&&!!n}_isUpdateDueToCurrentTransition(t){return this.transition.inProgress&&this.propsInTransition?this.transition.settings.interpolator.arePropsEqual(t,this.propsInTransition):!1}_shouldIgnoreViewportChange(t,e){return this.transition.inProgress?this.transition.settings.interruption===Gc.IGNORE||this._isUpdateDueToCurrentTransition(e):this._isTransitionEnabled(e)?e.transitionInterpolator.arePropsEqual(t,e):!0}_triggerTransition(t,e){let n=this.getControllerState(t,md),o=this.getControllerState(e,pw).shortestPathFrom(n),r=e.transitionInterpolator,s=r.getDuration?r.getDuration(t,e):e.transitionDuration;if(s===0)return;let a=r.initializeProps(t,o);this.propsInTransition={};let c={duration:s,easing:e.transitionEasing||gw,interpolator:r,interruption:e.transitionInterruption||mw,startProps:a.start,endProps:a.end,onStart:e.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(e.onTransitionInterrupt),onEnd:this._onTransitionEnd(e.onTransitionEnd)};this.transition.start(c),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(t){return e=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),t?.(e)}}};function z(i,t){if(!i)throw new Error(t||"deck.gl: assertion failed.")}var Ve=class{constructor(t){let{compare:e,extract:n,required:o}=t;this._propsToCompare=e,this._propsToExtract=n||e,this._requiredProps=o}arePropsEqual(t,e){for(let n of this._propsToCompare)if(!(n in t)||!(n in e)||!et(t[n],e[n]))return!1;return!0}initializeProps(t,e){let n={},o={};for(let r of this._propsToExtract)(r in t||r in e)&&(n[r]=t[r],o[r]=e[r]);return this._checkRequiredProps(n),this._checkRequiredProps(o),{start:n,end:o}}getDuration(t,e){return e.transitionDuration}_checkRequiredProps(t){this._requiredProps&&this._requiredProps.forEach(e=>{let n=t[e];z(Number.isFinite(n)||Array.isArray(n),`${e} is required for transition`)})}};var yw=["longitude","latitude","zoom","bearing","pitch"],xw=["longitude","latitude","zoom"],Ge=class extends Ve{constructor(t={}){let e=Array.isArray(t)?t:t.transitionProps,n=Array.isArray(t)?{}:t;n.transitionProps=Array.isArray(e)?{compare:e,required:e}:e||{compare:yw,required:xw},super(n.transitionProps),this.opts=n}initializeProps(t,e){let n=super.initializeProps(t,e),{makeViewport:o,around:r}=this.opts;if(o&&r){let s=o(t),a=o(e),c=s.unproject(r);n.start.around=r,Object.assign(n.end,{around:a.project(c),aroundPosition:c,width:e.width,height:e.height})}return n}interpolateProps(t,e,n){let o={};for(let r of this._propsToExtract)o[r]=Pt(t[r]||0,e[r]||0,n);if(e.aroundPosition&&this.opts.makeViewport){let r=this.opts.makeViewport({...e,...o});Object.assign(o,r.panByPosition(e.aroundPosition,Pt(t.around,e.around,n)))}return o}};var Ht={transitionDuration:0},vw=300,_w=300,Wc=i=>1-(1-i)*(1-i),Pw=i=>i===1?1:1-Math.pow(2,-10*i),We={WHEEL:["wheel"],PAN:["panstart","panmove","panend"],PINCH:["pinchstart","pinchmove","pinchend"],MULTI_PAN:["multipanstart","multipanmove","multipanend"],DOUBLE_CLICK:["dblclick"],DOUBLE_CLICK_DRAG:["dblclickdragstart","dblclickdragmove","dblclickdragend","dblclickdragcancel"],KEYBOARD:["keydown"]},Ye={},Rn=class{constructor(t){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode="rotate",this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround="pointer",this.keyboard=!0,this.transitionManager=new On({...t,getControllerState:(e,n)=>new this.ControllerState({...e,constraintContext:n,makeViewport:t.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=t.eventManager,this.onViewStateChange=t.onViewStateChange||(()=>{}),this.onStateChange=t.onStateChange||(()=>{}),this.makeViewport=t.makeViewport,this.pickPosition=t.pickPosition}set events(t){this.toggleEvents(this._customEvents,!1),this.toggleEvents(t,!0),this._customEvents=t,this.props&&this.setProps(this.props)}finalize(){for(let t in this._events)this._events[t]&&this.eventManager?.off(t,this.handleEvent);this.transitionManager.finalize()}handleEvent(t){this._controllerState=void 0;let e=this._eventStartBlocked;switch(t.type){case"panstart":return e?!1:this._onPanStart(t);case"panmove":return this._onPan(t);case"panend":return this._onPanEnd(t);case"pinchstart":return e||!this._isTrackpadGestureAllowed(t)?!1:this._onPinchStart(t);case"pinchmove":return this._isTrackpadGestureAllowed(t)?this._onPinch(t):!1;case"pinchend":return this._isTrackpadGestureAllowed(t)?this._onPinchEnd(t):!1;case"multipanstart":return e?!1:this._onMultiPanStart(t);case"multipanmove":return this._onMultiPan(t);case"multipanend":return this._onMultiPanEnd(t);case"dblclick":return this._onDoubleClick(t);case"dblclickdragstart":return e?!1:this._onDoubleClickDragStart(t);case"dblclickdragmove":return this._onDoubleClickDrag(t);case"dblclickdragend":case"dblclickdragcancel":return this._onDoubleClickDragEnd(t);case"wheel":return this._onWheel(t);case"keydown":return this._onKeyDown(t);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(t){let{x:e,y:n}=this.props,{offsetCenter:o}=t;return[o.x-e,o.y-n]}getZoomPosition(t){if(this.zoomAround==="pointer")return t;let e=this.makeViewport(this.controllerState.getViewportProps()),[n,o]=_e(e.center,e.pixelProjectionMatrix);return[n,o]}isPointInBounds(t,e){let{width:n,height:o}=this.props;if(e&&e.handled)return!1;let r=t[0]>=0&&t[0]<=n&&t[1]>=0&&t[1]<=o;return r&&e&&e.stopPropagation(),r}isFunctionKeyPressed(t){let{srcEvent:e}=t;return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(t){let e=setTimeout(()=>{this._eventStartBlocked===e&&(this._eventStartBlocked=null)},t);this._eventStartBlocked=e}setProps(t){t.maxBoundsPadding===void 0&&(t.maxBoundsPadding=null),t.dragMode&&(this.dragMode=t.dragMode);let e=this.props;this.props=t,"transitionInterpolator"in t||(t.transitionInterpolator=this._getTransitionProps().transitionInterpolator),this.transitionManager.processViewStateChange(t);let{inertia:n}=t;this.inertia=Number.isFinite(n)?n:n===!0?vw:0;let{scrollZoom:o=!0,dragPan:r=!0,dragRotate:s=!0,doubleClickZoom:a=!0,doubleClickDragZoom:c=!1,touchZoom:l=!0,touchRotate:f=!1,multiTouchDrag:h=f?"rotate":null,trackpadGesture:u=!1,zoomAround:d="pointer",keyboard:p=!0}=t,m=!!this.onViewStateChange;if(this.toggleEvents(We.WHEEL,m&&o),this.toggleEvents(We.PAN,m),this.toggleEvents(We.PINCH,m&&(l||h==="rotate")),this.toggleEvents(We.MULTI_PAN,m&&!!h),this.toggleEvents(We.DOUBLE_CLICK,m&&a),this.toggleEvents(We.DOUBLE_CLICK_DRAG,m&&c),this.toggleEvents(We.KEYBOARD,m&&p),this.scrollZoom=o,this.dragPan=r,this.dragRotate=s,this.doubleClickZoom=a,this.doubleClickDragZoom=c,this.touchZoom=l,this.touchRotate=h==="rotate",this.multiTouchDrag=h,this.trackpadGesture=u,this.zoomAround=d,this.keyboard=p,(!e||e.height!==t.height||e.width!==t.width||e.maxBounds!==t.maxBounds||e.maxBoundsPadding!==t.maxBoundsPadding)&&t.maxBounds){let x=new this.ControllerState({...t,makeViewport:this.makeViewport}),_=x.getViewportProps();Object.keys(_).some(v=>!$(_[v],t[v],1))&&this.updateViewport(x)}}updateTransition(){this.transitionManager.updateTransition()}toggleEvents(t,e){this.eventManager&&t.forEach(n=>{this._events[n]!==e&&(this._events[n]=e,e?this.eventManager.on(n,this.handleEvent):this.eventManager.off(n,this.handleEvent))})}updateViewport(t,e=null,n={}){let o={...t.getViewportProps(),...e},r=this.controllerState!==t;if(this.state=t.getState(),this._setInteractionState(n),r){let s=this.controllerState&&this.controllerState.getViewportProps();this.onViewStateChange&&this.onViewStateChange({viewState:o,interactionState:this._interactionState,oldViewState:s,viewId:this.props.id})}}_onTransition(t){this.onViewStateChange({...t,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(t){Object.assign(this._interactionState,t),this.onStateChange(this._interactionState)}_getConstraintContext(t,e){return this.props.rubberBand?{mode:e==="update"?"elastic":e==="end"?"rebound":"hard"}:{mode:"hard"}}_getReboundTransition(t,e){if(t.mode!=="rebound")return null;let n=e.getViewportProps();return Object.keys(n).some(r=>!$(this.props[r],n[r],1))?{...this._getTransitionProps(),transitionDuration:_w,transitionEasing:Pw}:null}_onPanStart(t){let e=this.getCenter(t);if(!this.isPointInBounds(e,t))return!1;let n=this.isFunctionKeyPressed(t)||t.rightButton||!1;(this.invertPan||this.dragMode==="pan")&&(n=!n);let o=n?"pan":"rotate",r=this._getConstraintContext(o,"start"),s=n?this.controllerState.panStart({pos:e},r):this.controllerState.rotateStart({pos:e},r);return this._panMove=n,this.updateViewport(s,Ht,{isDragging:!0}),!0}_onPan(t){return this.isDragging()?this._panMove?this._onPanMove(t):this._onPanRotate(t):!1}_onPanEnd(t){return this.isDragging()?this._panMove?this._onPanMoveEnd(t):this._onPanRotateEnd(t):!1}_onPanMove(t){if(!this.dragPan)return!1;let e=this.getCenter(t),n=this.controllerState.pan({pos:e},this._getConstraintContext("pan","update"));return this.updateViewport(n,Ht,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(t){let{inertia:e}=this;if(this.dragPan&&e&&t.velocity){let n=this.getCenter(t),o=[n[0]+t.velocityX*e/2,n[1]+t.velocityY*e/2],r=this.controllerState.pan({pos:o}).panEnd();this.updateViewport(r,{...this._getTransitionProps(),transitionDuration:e,transitionEasing:Wc},{isDragging:!1,isPanning:!0})}else{let n=this.controllerState,o=this._getConstraintContext("pan","end"),r=n.panEnd(o),s=this._getReboundTransition(o,r);this.updateViewport(r,s,{isDragging:!1,isPanning:!!s})}return!0}_onPanRotate(t){if(!this.dragRotate)return!1;let e=this.getCenter(t),n=this.controllerState.rotate({pos:e},this._getConstraintContext("rotate","update"));return this.updateViewport(n,Ht,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(t){let{inertia:e}=this;if(this.dragRotate&&e&&t.velocity){let n=this.getCenter(t),o=[n[0]+t.velocityX*e/2,n[1]+t.velocityY*e/2],r=this.controllerState.rotate({pos:o}).rotateEnd();this.updateViewport(r,{...this._getTransitionProps(),transitionDuration:e,transitionEasing:Wc},{isDragging:!1,isRotating:!0})}else{let n=this.controllerState,o=this._getConstraintContext("rotate","end"),r=n.rotateEnd(o),s=this._getReboundTransition(o,r);this.updateViewport(r,s,{isDragging:!1,isRotating:!!s})}return!0}_onWheel(t){if(!this.scrollZoom||this.trackpadGesture&&t.device!=="mouse")return!1;let e=this.getCenter(t);if(!this.isPointInBounds(e,t))return!1;t.srcEvent.preventDefault();let{speed:n=.01,smooth:o=!1}=this.scrollZoom===!0?{}:this.scrollZoom,{delta:r}=t,s=2/(1+Math.exp(-Math.abs(r*n)));r<0&&s!==0&&(s=1/s);let a=this.getZoomPosition(e),c=o?{...this._getTransitionProps({around:a}),transitionDuration:250}:Ht,l=this.controllerState.zoom({pos:a,scale:s});return this.updateViewport(l,c,{isZooming:!0,isPanning:!0}),o||this._setInteractionState({isZooming:!1,isPanning:!1}),!0}_onMultiPanStart(t){let{multiTouchDrag:e}=this;if(!e||!this._isMultiPanEventAllowed(t,e))return!1;let n=t.offsetCenter;if(!this.isPointInBounds(this.getCenter(t),t))return!1;let o=t.pointerType==="trackpad",r={x:n.x-(o?0:t.deltaX),y:n.y-(o?0:t.deltaY)},s={...t,offsetCenter:r},a=this.getCenter(s),c=e==="pan"?this.controllerState.panStart({pos:a},this._getConstraintContext("pan","start")):this.controllerState.rotateStart({pos:a},this._getConstraintContext("rotate","start"));return this._multiPanMode=e,this._multiPanStartCenter=r,this.updateViewport(c,Ht,{isDragging:!0}),!0}_onMultiPan(t){let{mode:e,event:n}=this._getMultiPanEvent(t);return!e||!n||!this.isDragging()?!1:e==="pan"?this._onPanMove(n):this._onPanRotate(n)}_onMultiPanEnd(t){let{mode:e,event:n}=this._getMultiPanEvent(t);if(!e||!n||!this.isDragging())return this._resetMultiPan(),!1;let o=e==="pan"?this._onPanMoveEnd(n):this._onPanRotateEnd(n);return this._resetMultiPan(),o}_isTrackpadGestureAllowed(t){return t.pointerType!=="trackpad"||this.trackpadGesture}_isMultiPanEventAllowed(t,e){return t.pointerType==="trackpad"?this.trackpadGesture&&(e==="pan"?this.dragPan:this.dragRotate):t.pointerType==="touch"&&(e==="pan"?this.dragPan:this.dragRotate)}_getMultiPanEvent(t){let e=this._multiPanMode,n=this._multiPanStartCenter;return!e||!n?{mode:null,event:null}:{mode:e,event:{...t,offsetCenter:{x:n.x+t.deltaX,y:n.y+t.deltaY}}}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(t){this._doubleClickDragAnchor=null;let e=this.getCenter(t);if(!this.isPointInBounds(e,t))return!1;let n=this.controllerState.zoomStart({pos:this.getZoomPosition(e)},this._getConstraintContext("zoom","start")).rotateStart({pos:e},this._getConstraintContext("rotate","start"));return Ye._startPinchRotation=t.rotation,Ye._lastPinchEvent=t,this.updateViewport(n,Ht,{isDragging:!0}),!0}_onPinch(t){if(!this.touchZoom&&!this.touchRotate||!this.isDragging())return!1;let e=this.controllerState;if(this.touchZoom){let{scale:n}=t,o=this.getCenter(t);e=e.zoom({pos:this.getZoomPosition(o),scale:n},this._getConstraintContext("zoom","update"))}if(this.touchRotate){let{rotation:n}=t;e=e.rotate({deltaAngleX:Ye._startPinchRotation-n},this._getConstraintContext("rotate","update"))}return this.updateViewport(e,Ht,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),Ye._lastPinchEvent=t,!0}_onPinchEnd(t){if(!this.isDragging())return!1;let{inertia:e}=this,{_lastPinchEvent:n}=Ye;if(this.touchZoom&&e&&n&&t.scale!==n.scale){let o=this.getCenter(t),r=this.getZoomPosition(o),s=this.controllerState.rotateEnd(),a=Math.log2(t.scale),c=(a-Math.log2(n.scale))/(t.deltaTime-n.deltaTime),l=Math.pow(2,a+c*e/2);s=s.zoom({pos:r,scale:l}).zoomEnd(),this.updateViewport(s,{...this._getTransitionProps({around:r}),transitionDuration:e,transitionEasing:Wc},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(e)}else{let o=this.controllerState,r=this._getConstraintContext("zoom","end"),s=this._getConstraintContext("rotate","end"),a=o.zoomEnd(r).rotateEnd(s),c=this._getReboundTransition(this.touchZoom?r:s,a);this.updateViewport(a,c,{isDragging:!1,isPanning:!!c&&this.touchZoom,isZooming:!!c&&this.touchZoom,isRotating:!!c&&this.touchRotate})}return Ye._startPinchRotation=null,Ye._lastPinchEvent=null,!0}_onDoubleClick(t){if(!this.doubleClickZoom||Date.now()<this._suppressDoubleClickUntil)return!1;let e=this.getCenter(t);if(!this.isPointInBounds(e,t))return!1;let n=this.isFunctionKeyPressed(t),o=this.getZoomPosition(e),r=this.controllerState.zoom({pos:o,scale:n?.5:2});return this.updateViewport(r,this._getTransitionProps({around:o}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(t){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;let e=this.getCenter(t);if(!this.isPointInBounds(e,t))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(e);let n=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext("zoom","start"));return t.scale!==1&&(n=n.zoom({pos:this._doubleClickDragAnchor,scale:t.scale},this._getConstraintContext("zoom","update"))),this.updateViewport(n,Ht,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(t){let e=this._doubleClickDragAnchor;if(!e)return!1;let n=this.controllerState.zoom({pos:e,scale:t.scale},this._getConstraintContext("zoom","update"));return this.updateViewport(n,Ht,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(t){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;let n=this.controllerState,o=this._getConstraintContext("zoom","end"),r=n.zoomEnd(o),s=this._getReboundTransition(o,r);return this.updateViewport(r,s,{isDragging:!1,isPanning:!!s,isZooming:!!s}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(t){if(!this.keyboard)return!1;let e=this.isFunctionKeyPressed(t),{zoomSpeed:n,moveSpeed:o,rotateSpeedX:r,rotateSpeedY:s}=this.keyboard===!0?{}:this.keyboard,{controllerState:a}=this,c,l={};switch(t.srcEvent.code){case"Minus":c=e?a.zoomOut(n).zoomOut(n):a.zoomOut(n),l.isZooming=!0;break;case"Equal":c=e?a.zoomIn(n).zoomIn(n):a.zoomIn(n),l.isZooming=!0;break;case"ArrowLeft":e?(c=a.rotateLeft(r),l.isRotating=!0):(c=a.moveLeft(o),l.isPanning=!0);break;case"ArrowRight":e?(c=a.rotateRight(r),l.isRotating=!0):(c=a.moveRight(o),l.isPanning=!0);break;case"ArrowUp":e?(c=a.rotateUp(s),l.isRotating=!0):(c=a.moveUp(o),l.isPanning=!0);break;case"ArrowDown":e?(c=a.rotateDown(s),l.isRotating=!0):(c=a.moveDown(o),l.isPanning=!0);break;default:return!1}return this.updateViewport(c,this._getTransitionProps(),l),!0}_getTransitionProps(t){let{transition:e}=this;return!e||!e.transitionInterpolator?Ht:t?{...e,transitionInterpolator:new Ge({...t,...e.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:e}};var Si=Symbol("constraintAround"),kn=class{constructor(t,e,n,o){this.makeViewport=n,this._viewportProps=this.applyConstraints(t,o),this._state=e}getViewportProps(){return this._viewportProps}getState(){return this._state}};function Zr(i,t,e){let n=i-t;return n&&Number.isFinite(n)?t+n*e/(e+Math.abs(n)):t}function Yc(i,t,e){let n=yt(mt(e?.left??0),i),o=yt(mt(e?.right??0),i),r=yt(mt(e?.top??0),t),s=yt(mt(e?.bottom??0),t);return{x:n,y:r,width:i-n-o,height:t-r-s}}function yd(i,t,e){let[n,o]=i.project(t);return n=Number.isFinite(n)?n:i.width/2,o=Number.isFinite(o)?o:i.height/2,{left:n-e.x,right:e.x+e.width-n,top:o-e.y,bottom:e.y+e.height-o}}var xd=5,ww=1.2,vd=512,_d=[[-1/0,-90],[1/0,90]],bw=1;function Dn([i,t]){if(Math.abs(t)>90&&(t=Math.sign(t)*90),Number.isFinite(i)){let[n,o]=Q([i,t]);return[n,rt(o,0,vd)]}let[,e]=Q([0,t]);return[i,rt(e,0,vd)]}var qc=class extends kn{constructor(t){let{width:e,height:n,latitude:o,longitude:r,zoom:s,bearing:a=0,pitch:c=0,altitude:l=1.5,position:f=[0,0,0],maxZoom:h=20,minZoom:u=0,maxPitch:d=60,minPitch:p=0,startPanLngLat:m,startZoomLngLat:g,startRotatePos:x,startRotateLngLat:_,startBearing:y,startPitch:v,startZoom:P,normalize:w=!0,rubberBand:S=!1}=t,{[Si]:M}=t;z(Number.isFinite(r)),z(Number.isFinite(o)),z(Number.isFinite(s));let C=t.maxBounds||(w?_d:null),b=t.maxBoundsPadding||null;super({width:e,height:n,latitude:o,longitude:r,zoom:s,bearing:a,pitch:c,altitude:l,maxZoom:h,minZoom:u,maxPitch:d,minPitch:p,normalize:w,position:f,maxBounds:C,maxBoundsPadding:b,rubberBand:S,[Si]:M},{startPanLngLat:m,startZoomLngLat:g,startRotatePos:x,startRotateLngLat:_,startBearing:y,startPitch:v,startZoom:P},t.makeViewport,t.constraintContext),this.getAltitude=t.getAltitude}panStart({pos:t},e){return this._getUpdatedState({startPanLngLat:this._unproject(t)},e)}pan({pos:t,startPos:e},n){let o=this.getState().startPanLngLat||this._unproject(e);if(!o)return this;let s=this.makeViewport(this.getViewportProps()).panByPosition(o,t);return this._getUpdatedState(s,n)}panEnd(t){return this._getUpdatedState({startPanLngLat:null},t)}rotateStart({pos:t}){let e=this.getAltitude?.(t);return this._getUpdatedState({startRotatePos:t,startRotateLngLat:e!==void 0?this._unproject3D(t,e):void 0,startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:t,deltaAngleX:e=0,deltaAngleY:n=0}){let{startRotatePos:o,startRotateLngLat:r,startBearing:s,startPitch:a}=this.getState();if(!o||s===void 0||a===void 0)return this;let c;if(t?c=this._getNewRotation(t,o,a,s):c={bearing:s+e,pitch:a+n},r){let l=this.makeViewport({...this.getViewportProps(),...c}),f="panByPosition3D"in l?"panByPosition3D":"panByPosition";return this._getUpdatedState({...c,...l[f](r,o)})}return this._getUpdatedState(c)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:t},e){return this._getUpdatedState({startZoomLngLat:this._unproject(t),startZoom:this.getViewportProps().zoom},e)}zoom({pos:t,startPos:e,scale:n},o){let{startZoom:r,startZoomLngLat:s}=this.getState();return s||(r=this.getViewportProps().zoom,s=this._unproject(e)||this._unproject(t)),s?this._getUpdatedState({zoom:r+Math.log2(n),[Si]:{position:s,screenPosition:t}},o):this}zoomEnd(t){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},t)}zoomIn(t=2,e){return this._zoomFromCenter(t,e)}zoomOut(t=2,e){return this._zoomFromCenter(1/t,e)}moveLeft(t=100,e){return this._panFromCenter([t,0],e)}moveRight(t=100,e){return this._panFromCenter([-t,0],e)}moveUp(t=100,e){return this._panFromCenter([0,t],e)}moveDown(t=100,e){return this._panFromCenter([0,-t],e)}rotateLeft(t=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-t})}rotateRight(t=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+t})}rotateUp(t=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+t})}rotateDown(t=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-t})}shortestPathFrom(t){let e=t.getViewportProps(),n={...this.getViewportProps()},{bearing:o,longitude:r}=n;return Math.abs(o-e.bearing)>180&&(n.bearing=o<0?o+360:o-360),Math.abs(r-e.longitude)>180&&(n.longitude=r<0?r+360:r-360),n}applyConstraints(t,e){let n=t,o=n[Si];delete n[Si];let{maxPitch:r,minPitch:s,pitch:a,bearing:c,normalize:l,maxBounds:f,rubberBand:h}=t;l&&(c<-180||c>180)&&(t.bearing=Sn(c+180,360)-180),t.pitch=rt(a,s,r);let u=this._constrainZoom(t.zoom,t),d=h&&e?.mode==="elastic";if(t.zoom=e?.mode==="preserve"?t.zoom:d?Zr(t.zoom,u,bw):u,o){let p=this.makeViewport(t);Object.assign(t,p.panByPosition(o.position,o.screenPosition))}if(l&&(t.longitude<-180||t.longitude>180)&&(t.longitude=Sn(t.longitude+180,360)-180),f){let p=Yc(t.width,t.height,t.maxBoundsPadding),m=this.makeViewport({...t,bearing:0,pitch:0}),g=yd(m,[t.longitude,t.latitude],p),x=Dn(f[0]),_=Dn(f[1]),y=2**t.zoom,v=[x[0]+g.left/y,x[1]+g.bottom/y],P=[_[0]-g.right/y,_[1]-g.top/y],w=Dn([t.longitude,t.latitude]),S=[rt(w[0],v[0],P[0]),rt(w[1],v[1],P[1])],M=w.slice();if(p.width>=0&&(M[0]=e?.mode==="preserve"?w[0]:d?Zr(w[0],S[0],p.width/2/y):S[0]),p.height>=0&&(M[1]=e?.mode==="preserve"?w[1]:d?Zr(w[1],S[1],p.height/2/y):S[1]),M[0]!==w[0]||M[1]!==w[1]){let[C,b]=pt(M);M[0]!==w[0]&&(t.longitude=C),M[1]!==w[1]&&(t.latitude=b)}}return t}_constrainZoom(t,e){e||(e=this.getViewportProps());let{maxZoom:n,maxBounds:o}=e,r=o!==null&&e.width>0&&e.height>0,{minZoom:s}=e;if(r){let a=Yc(e.width,e.height,e.maxBoundsPadding),c=Dn(o[0]),l=Dn(o[1]),f=l[0]-c[0],h=l[1]-c[1];a.width>0&&Number.isFinite(f)&&f>0&&(s=Math.max(s,Math.log2(a.width/f))),a.height>0&&Number.isFinite(h)&&h>0&&(s=Math.max(s,Math.log2(a.height/h))),s>n&&(s=n)}return rt(t,s,n)}_zoomFromCenter(t,e){let{width:n,height:o}=this.getViewportProps();return this.zoom({pos:[n/2,o/2],scale:t},e)}_panFromCenter(t,e){let{width:n,height:o}=this.getViewportProps();return this.pan({startPos:[n/2,o/2],pos:[n/2+t[0],o/2+t[1]]},e)}_getUpdatedState(t,e){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...t,constraintContext:e})}_unproject(t){let e=this.makeViewport(this.getViewportProps());return t&&e.unproject(t)}_unproject3D(t,e){return this.makeViewport(this.getViewportProps()).unproject(t,{targetZ:e})}_getNewRotation(t,e,n,o){let r=t[0]-e[0],s=t[1]-e[1],a=t[1],c=e[1],{width:l,height:f}=this.getViewportProps(),h=r/l,u=0;s>0?Math.abs(f-c)>xd&&(u=s/(c-f)*ww):s<0&&c>xd&&(u=1-a/c),u=rt(u,-1,1);let{minPitch:d,maxPitch:p}=this.getViewportProps(),m=o+180*h,g=n;return u>0?g=n+u*(p-n):u<0&&(g=n-u*(d-n)),{pitch:g,bearing:m}}},zn=class extends Rn{constructor(){super(...arguments),this.ControllerState=qc,this.transition={transitionDuration:300,transitionInterpolator:new Ge({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch","position"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this.rotationPivot="center",this._getAltitude=t=>{if(this.rotationPivot==="2d")return 0;if(this.rotationPivot==="3d"&&this.pickPosition){let{x:e,y:n}=this.props,o=this.pickPosition(e+t[0],n+t[1]);if(o&&o.coordinate&&o.coordinate.length>=3)return o.coordinate[2]}}}setProps(t){"rotationPivot"in t&&(this.rotationPivot=t.rotationPivot||"center"),t.getAltitude=this._getAltitude,t.position=t.position||[0,0,0],t.maxBounds=t.maxBounds||(t.normalize===!1?null:_d),super.setProps(t)}updateViewport(t,e=null,n={}){let o=t.getState();n.isDragging&&o.startRotateLngLat?n={...n,rotationPivotPosition:o.startRotateLngLat}:n.isDragging===!1&&(n={...n,rotationPivotPosition:void 0}),super.updateViewport(t,e,n)}};var Hr=class extends In{constructor(t={}){super(t)}getViewportType(){return st}get ControllerType(){return zn}};Hr.displayName="MapView";var Nn=Hr;var Cw=new _i;function Mw(i,t){let e=i.order??1/0,n=t.order??1/0;return e-n}var Bn=class{constructor(t){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=t,this._needsRedraw="Initial render",this._setEffects([])}addDefaultEffect(t){let e=this._defaultEffects;if(!e.find(n=>n.id===t.id)){let n=e.findIndex(o=>Mw(o,t)>0);n<0?e.push(t):e.splice(n,0,t),t.setup(this._context),this._setEffects(this.effects)}}setProps(t){"effects"in t&&($(t.effects,this.effects,1)||this._setEffects(t.effects))}needsRedraw(t={clearRedrawFlags:!1}){let e=this._needsRedraw;return t.clearRedrawFlags&&(this._needsRedraw=!1),e}getEffects(){return this._resolvedEffects}_setEffects(t){let e={};for(let o of this.effects)e[o.id]=o;let n=[];for(let o of t){let r=e[o.id],s=o;r&&r!==o?r.setProps?(r.setProps(o.props),s=r):r.cleanup(this._context):r||o.setup(this._context),n.push(s),delete e[o.id]}for(let o in e)e[o].cleanup(this._context);this.effects=n,this._resolvedEffects=n.concat(this._defaultEffects),t.some(o=>o instanceof _i)||this._resolvedEffects.push(Cw),this._needsRedraw="effects changed"}finalize(){for(let t of this._resolvedEffects)t.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}};var jn=class extends ie{shouldDrawLayer(t){let{operation:e}=t.props;return e.includes("draw")||e.includes("terrain")}render(t){return this._render(t)}};var Sw="deckRenderer.renderLayers",Fn=class{constructor(t,e={}){this.device=t,this.stats=e.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new jn(t),this.pickLayersPass=new Ue(t),this.renderCount=0,this._needsRedraw="Initial render",this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(t){this.layerFilter!==t.layerFilter&&(this.layerFilter=t.layerFilter,this._needsRedraw="layerFilter changed"),this.drawPickingColors!==t.drawPickingColors&&(this.drawPickingColors=t.drawPickingColors,this._needsRedraw="drawPickingColors changed")}renderLayers(t){let e=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,n={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,...t};if(!t.viewports.length){let a=e.render(n),c="stats"in a?a.stats:a;this._updateStats(c);return}n.effects&&this._preRender(n.effects,n);let o=this.lastPostProcessEffect?this.renderBuffers[0]:n.target;this.lastPostProcessEffect&&(n.clearColor=[0,0,0,0],n.clearCanvas=!0);let r=e.render({...n,target:o}),s="stats"in r?r.stats:r;n.effects&&(this.lastPostProcessEffect&&(n.clearCanvas=t.clearCanvas===void 0?!0:t.clearCanvas),this._postRender(n.effects,n)),this.renderCount++,q(Sw,this,s,t),this._updateStats(s)}needsRedraw(t={clearRedrawFlags:!1}){let e=this._needsRedraw;return t.clearRedrawFlags&&(this._needsRedraw=!1),e}finalize(){let{renderBuffers:t}=this;for(let e of t)e.delete();t.length=0}_updateStats(t){if(!this.stats)return;let e=0;for(let{visibleCount:n}of t)e+=n;this.stats.get("Layers rendered").addCount(e)}_preRender(t,e){this.lastPostProcessEffect=null,e.preRenderStats=e.preRenderStats||{};for(let n of t)e.preRenderStats[n.id]=n.preRender(e),n.postRender&&(this.lastPostProcessEffect=n.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(e.canvasContext)}_resizeRenderBuffers(t=this.device.canvasContext){let{renderBuffers:e}=this,n=t.getDrawingBufferSize(),[o,r]=n;e.length===0&&[0,1].map(s=>{let a=this.device.createTexture({sampler:{minFilter:"linear",magFilter:"linear"},width:o,height:r});e.push(this.device.createFramebuffer({id:`deck-renderbuffer-${s}`,colorAttachments:[a]}))});for(let s of e)s.resize(n)}_postRender(t,e){let{renderBuffers:n}=this,o=e.target??e.canvasContext?.getCurrentFramebuffer()??e.target,r={...e,inputBuffer:n[0],swapBuffer:n[1]};for(let s of t)if(s.postRender){r.target=s.id===this.lastPostProcessEffect?o:void 0;let a=s.postRender(r);r.inputBuffer=a,r.swapBuffer=a===n[0]?n[1]:n[0]}}};var Ew={pickedColor:null,pickedObjectIndex:-1};function $c({pickedColors:i,decodePickingColor:t,deviceX:e,deviceY:n,deviceRadius:o,deviceRect:r}){let{x:s,y:a,width:c,height:l}=r,f=o*o,h=-1,u=0;for(let d=0;d<l;d++){let p=d+a-n,m=p*p;if(m>f)u+=4*c;else for(let g=0;g<c;g++){if(i[u+3]-1>=0){let _=g+s-e,y=_*_+m;y<=f&&(f=y,h=u)}u+=4}}if(h>=0){let d=i.slice(h,h+4),p=t(d);if(p){let m=Math.floor(h/4/c),g=h/4-m*c;return{...p,pickedColor:d,pickedX:s+g,pickedY:a+m}}L.error("Picked non-existent layer. Is picking buffer corrupt?")()}return Ew}function Zc({pickedColors:i,decodePickingColor:t}){let e=new Map;if(i){for(let n=0;n<i.length;n+=4)if(i[n+3]-1>=0){let r=i.slice(n,n+4),s=r.join(",");if(!e.has(s)){let a=t(r);a?e.set(s,{...a,color:r}):L.error("Picked non-existent layer. Is picking buffer corrupt?")()}}}return Array.from(e.values())}function Xr({pickInfo:i,viewports:t,pixelRatio:e,x:n,y:o,z:r}){let s=t[0];t.length>1&&(s=Tw(i?.pickedViewports||t,{x:n,y:o}));let a;if(s){let c=[n-s.x,o-s.y];r!==void 0&&(c[2]=r),a=s.unproject(c)}return{color:null,layer:null,viewport:s,index:-1,picked:!1,x:n,y:o,pixel:[n,o],coordinate:a,devicePixel:i&&"pickedX"in i?[i.pickedX,i.pickedY]:void 0,pixelRatio:e}}function Hc(i){let{pickInfo:t,lastPickedInfo:e,mode:n,layers:o}=i,{pickedColor:r,pickedLayer:s,pickedObjectIndex:a}=t,c=s?[s]:[];if(n==="hover"){let h=e.index,u=e.layerId,d=s?s.props.id:null;if(d!==u||a!==h){if(d!==u){let p=o.find(m=>m.props.id===u);p&&c.unshift(p)}e.layerId=d,e.index=a,e.info=null}}let l=Xr(i),f=new Map;return f.set(null,l),c.forEach(h=>{let u={...l};h===s&&(u.color=r,u.index=a,u.picked=!0),u=Kr({layer:h,info:u,mode:n});let d=u.layer;h===s&&n==="hover"&&(e.info=u),f.set(d.id,u),n==="hover"&&d.updateAutoHighlight(u)}),f}function Kr({layer:i,info:t,mode:e}){for(;i&&t;){let n=t.layer||null;t.sourceLayer=n,t.layer=i,t=i.getPickingInfo({info:t,mode:e,sourceLayer:n}),i=i.parent}return t}function Tw(i,t){for(let e=i.length-1;e>=0;e--){let n=i[e];if(n.containsPixel(t))return n}return i[0]}var Un=class{constructor(t,e={}){this._pickable=!0,this.device=t,this.stats=e.stats,this.pickLayersPass=new Ue(t),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(t){"layerFilter"in t&&(this.layerFilter=t.layerFilter),"_pickable"in t&&(this._pickable=t._pickable)}finalize(){this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(t){return this._pickClosestObjectAsync(t)}pickObjectsAsync(t){return this._pickVisibleObjectsAsync(t)}pickObject(t){return this._pickClosestObject(t)}pickObjects(t){return this._pickVisibleObjects(t)}getLastPickedObject({x:t,y:e,layers:n,viewports:o},r=this.lastPickedInfo.info){let s=r&&r.layer&&r.layer.id,a=r&&r.viewport&&r.viewport.id,c=s?n.find(u=>u.id===s):null,l=a&&o.find(u=>u.id===a)||o[0],f=l&&l.unproject([t-l.x,e-l.y]);return{...r,...{x:t,y:e,viewport:l,coordinate:f,layer:c}}}_resizeBuffer(t=this.device.getDefaultCanvasContext()){if(!this.pickingFBO){let o=this.device.createTexture({format:"rgba8unorm",width:1,height:1,usage:he.RENDER_ATTACHMENT|he.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[o],depthStencilAttachment:"depth16unorm"}),this.device.isTextureFormatRenderable("rgba32float")){let r=this.device.createTexture({format:"rgba32float",width:1,height:1,usage:he.RENDER_ATTACHMENT|he.COPY_SRC}),s=this.device.createFramebuffer({colorAttachments:[r],depthStencilAttachment:"depth16unorm"});this.depthFBO=s}}let[e,n]=t.getDrawingBufferSize();this.pickingFBO?.resize({width:e,height:n}),this.depthFBO?.resize({width:e,height:n})}_getPickable(t){if(this._pickable===!1)return null;let e=t.filter(n=>this.pickLayersPass.shouldDrawLayer(n)&&!n.isComposite);return e.length?e:null}async _pickClosestObjectAsync({layers:t,views:e,viewports:n,x:o,y:r,radius:s=0,depth:a=1,mode:c="query",unproject3D:l,canvasContext:f=this.device.getDefaultCanvasContext(),onViewportActive:h,effects:u}){let d=f.cssToDeviceRatio(),p=this._getPickable(t);if(!p||n.length===0)return{result:[],emptyInfo:Xr({viewports:n,x:o,y:r,pixelRatio:d})};this._resizeBuffer(f);let m=f.cssToDevicePixels([o,r],!0),g=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],x=Math.round(s*d),{width:_,height:y}=this.pickingFBO,v=this._getPickingRect({deviceX:g[0],deviceY:g[1],deviceRadius:x,deviceWidth:_,deviceHeight:y}),P={x:o-s,y:r-s,width:s*2+1,height:s*2+1},w,S=[],M=new Set;for(let C=0;C<a;C++){let b;if(v){let A=await this._drawAndSampleAsync({layers:p,views:e,viewports:n,onViewportActive:h,deviceRect:v,cullRect:P,effects:u,pass:`picking:${c}`,canvasContext:f});b=$c({...A,deviceX:g[0],deviceY:g[1],deviceRadius:x,deviceRect:v})}else b={pickedColor:null,pickedObjectIndex:-1};let R,O=this._getDepthLayers(b,p,l);if(O.length>0){let{pickedColors:A}=await this._drawAndSampleAsync({layers:O,views:e,viewports:n,onViewportActive:h,deviceRect:{x:b.pickedX??g[0],y:b.pickedY??g[1],width:1,height:1},cullRect:P,effects:u,pass:`picking:${c}:z`,canvasContext:f},!0);A[3]&&(R=A[0])}b.pickedLayer&&C+1<a&&(M.add(b.pickedLayer),b.pickedLayer.disablePickingIndex(b.pickedObjectIndex)),w=Hc({pickInfo:b,lastPickedInfo:this.lastPickedInfo,mode:c,layers:p,viewports:n,x:o,y:r,z:R,pixelRatio:d});for(let A of w.values())A.layer&&S.push(A);if(!b.pickedColor)break}for(let C of M)C.restorePickingColors();return{result:S,emptyInfo:w.get(null)}}_pickClosestObject({layers:t,views:e,viewports:n,x:o,y:r,radius:s=0,depth:a=1,mode:c="query",unproject3D:l,canvasContext:f=this.device.getDefaultCanvasContext(),onViewportActive:h,effects:u}){let d=f.cssToDeviceRatio(),p=this._getPickable(t);if(!p||n.length===0)return{result:[],emptyInfo:Xr({viewports:n,x:o,y:r,pixelRatio:d})};this._resizeBuffer(f);let m=f.cssToDevicePixels([o,r],!0),g=[m.x+Math.floor(m.width/2),m.y+Math.floor(m.height/2)],x=Math.round(s*d),{width:_,height:y}=this.pickingFBO,v=this._getPickingRect({deviceX:g[0],deviceY:g[1],deviceRadius:x,deviceWidth:_,deviceHeight:y}),P={x:o-s,y:r-s,width:s*2+1,height:s*2+1},w,S=[],M=new Set;for(let C=0;C<a;C++){let b;if(v){let A=this._drawAndSample({layers:p,views:e,viewports:n,onViewportActive:h,deviceRect:v,cullRect:P,effects:u,pass:`picking:${c}`,canvasContext:f});b=$c({...A,deviceX:g[0],deviceY:g[1],deviceRadius:x,deviceRect:v})}else b={pickedColor:null,pickedObjectIndex:-1};let R,O=this._getDepthLayers(b,p,l);if(O.length>0){let{pickedColors:A}=this._drawAndSample({layers:O,views:e,viewports:n,onViewportActive:h,deviceRect:{x:b.pickedX??g[0],y:b.pickedY??g[1],width:1,height:1},cullRect:P,effects:u,pass:`picking:${c}:z`,canvasContext:f},!0);A[3]&&(R=A[0])}b.pickedLayer&&C+1<a&&(M.add(b.pickedLayer),b.pickedLayer.disablePickingIndex(b.pickedObjectIndex)),w=Hc({pickInfo:b,lastPickedInfo:this.lastPickedInfo,mode:c,layers:p,viewports:n,x:o,y:r,z:R,pixelRatio:d});for(let A of w.values())A.layer&&S.push(A);if(!b.pickedColor)break}for(let C of M)C.restorePickingColors();return{result:S,emptyInfo:w.get(null)}}async _pickVisibleObjectsAsync({layers:t,views:e,viewports:n,x:o,y:r,width:s=1,height:a=1,mode:c="query",maxObjects:l=null,canvasContext:f=this.device.getDefaultCanvasContext(),onViewportActive:h,effects:u}){let d=this._getPickable(t);if(!d||n.length===0)return[];this._resizeBuffer(f);let p=f.cssToDeviceRatio(),m=f.cssToDevicePixels([o,r],!0),g=m.x,x=m.y+m.height,_=f.cssToDevicePixels([o+s,r+a],!0),y=_.x+_.width,v=_.y,P={x:g,y:v,width:y-g,height:x-v},w=await this._drawAndSampleAsync({layers:d,views:e,viewports:n,onViewportActive:h,deviceRect:P,cullRect:{x:o,y:r,width:s,height:a},effects:u,pass:`picking:${c}`,canvasContext:f}),S=Zc(w),M=new Map,C=[],b=Number.isFinite(l);for(let R=0;R<S.length&&!(b&&C.length>=l);R++){let O=S[R],A={color:O.pickedColor,layer:null,index:O.pickedObjectIndex,picked:!0,x:o,y:r,pixelRatio:p};A=Kr({layer:O.pickedLayer,info:A,mode:c});let k=A.layer.id;M.has(k)||M.set(k,new Set);let V=M.get(k),B=A.object??A.index;V.has(B)||(V.add(B),C.push(A))}return C}_pickVisibleObjects({layers:t,views:e,viewports:n,x:o,y:r,width:s=1,height:a=1,mode:c="query",maxObjects:l=null,canvasContext:f=this.device.getDefaultCanvasContext(),onViewportActive:h,effects:u}){let d=this._getPickable(t);if(!d||n.length===0)return[];this._resizeBuffer(f);let p=f.cssToDeviceRatio(),m=f.cssToDevicePixels([o,r],!0),g=m.x,x=m.y+m.height,_=f.cssToDevicePixels([o+s,r+a],!0),y=_.x+_.width,v=_.y,P={x:g,y:v,width:y-g,height:x-v},w=this._drawAndSample({layers:d,views:e,viewports:n,onViewportActive:h,deviceRect:P,cullRect:{x:o,y:r,width:s,height:a},effects:u,pass:`picking:${c}`,canvasContext:f}),S=Zc(w),M=new Map,C=[],b=Number.isFinite(l);for(let R=0;R<S.length&&!(b&&C.length>=l);R++){let O=S[R],A={color:O.pickedColor,layer:null,index:O.pickedObjectIndex,picked:!0,x:o,y:r,pixelRatio:p};A=Kr({layer:O.pickedLayer,info:A,mode:c});let k=A.layer.id;M.has(k)||M.set(k,new Set);let V=M.get(k),B=A.object??A.index;V.has(B)||(V.add(B),C.push(A))}return C}async _drawAndSampleAsync({layers:t,views:e,viewports:n,onViewportActive:o,deviceRect:r,cullRect:s,effects:a,pass:c,canvasContext:l},f=!1){let h=f?this.depthFBO:this.pickingFBO,u={layers:t,layerFilter:this.layerFilter,views:e,viewports:n,onViewportActive:o,pickingFBO:h,deviceRect:r,cullRect:s,effects:a,pass:c,canvasContext:l,pickZ:f,preRenderStats:{},isPicking:!0};for(let P of a)P.useInPicking&&(u.preRenderStats[P.id]=P.preRender(u));let{decodePickingColor:d,stats:p}=this.pickLayersPass.render(u);this._updateStats(p);let{x:m,y:g,width:x,height:_}=r,y=h.colorAttachments[0]?.texture;if(!y)throw new Error("Picking framebuffer color attachment is missing");let v=await this._readTextureDataAsync(y,{x:m,y:g,width:x,height:_},f?Float32Array:Uint8Array);if(!f){let P=!1;for(let w=3;w<v.length;w+=4)if(v[w]!==0){P=!0;break}!P&&v.length>0&&L.warn("Async pick readback returned only zero alpha values",{deviceRect:r,bytes:Array.from(v.subarray(0,Math.min(v.length,16)))})()}return{pickedColors:v,decodePickingColor:d}}async _readTextureDataAsync(t,e,n){let{width:o,height:r}=e,s=t.computeMemoryLayout(e),a=this.device.createBuffer({byteLength:s.byteLength,usage:tt.COPY_DST|tt.MAP_READ});try{t.readBuffer(e,a);let c=await a.readAsync(0,s.byteLength),l=n.BYTES_PER_ELEMENT;if(s.bytesPerRow%l!==0)throw new Error(`Texture readback row stride ${s.bytesPerRow} is not aligned to ${l}-byte elements.`);let f=new n(c.buffer,c.byteOffset,s.byteLength/l),h=o*4,u=s.bytesPerRow/l;if(u<h)throw new Error(`Texture readback row stride ${u} is smaller than packed row length ${h}.`);let d=new n(o*r*4);for(let p=0;p<r;p++){let m=p*u;d.set(f.subarray(m,m+h),p*h)}return d}finally{a.destroy()}}_drawAndSample({layers:t,views:e,viewports:n,onViewportActive:o,deviceRect:r,cullRect:s,effects:a,pass:c,canvasContext:l},f=!1){let h=f?this.depthFBO:this.pickingFBO,u={layers:t,layerFilter:this.layerFilter,views:e,viewports:n,onViewportActive:o,pickingFBO:h,deviceRect:r,cullRect:s,effects:a,pass:c,canvasContext:l,pickZ:f,preRenderStats:{},isPicking:!0};for(let v of a)v.useInPicking&&(u.preRenderStats[v.id]=v.preRender(u));let{decodePickingColor:d,stats:p}=this.pickLayersPass.render(u);this._updateStats(p);let{x:m,y:g,width:x,height:_}=r,y=new(f?Float32Array:Uint8Array)(x*_*4);return this.device.readPixelsToArrayWebGL(h,{sourceX:m,sourceY:g,sourceWidth:x,sourceHeight:_,target:y}),{pickedColors:y,decodePickingColor:d}}_updateStats(t){if(!this.stats)return;let e=0;for(let{visibleCount:n}of t)e+=n;this.stats.get("Layers picked").addCount(e)}_getDepthLayers(t,e,n){if(!n||!this.depthFBO)return[];let{pickedLayer:o}=t,r=o?.state?.terrainDrawMode==="drape";return o&&!r?[o]:e.filter(s=>s.props.operation.includes("terrain"))}_getPickingRect({deviceX:t,deviceY:e,deviceRadius:n,deviceWidth:o,deviceHeight:r}){let s=Math.max(0,t-n),a=Math.max(0,e-n),c=Math.min(o,t+n+1)-s,l=Math.min(r,e+n+1)-a;return c<=0||l<=0?null:{x:s,y:a,width:c,height:l}}};var Lw={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},Aw="top-left",Pd="root",Jr=class{constructor({deck:t,parentElement:e}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=t,e?.classList.add("deck-widget-container"),this.parentElement=e}getWidgets(){return this.resolvedWidgets}setProps(t){if(t.widgets&&!$(t.widgets,this.widgets,1)){let e=t.widgets.filter(Boolean);this._setWidgets(e)}}finalize(){for(let t of this.getWidgets())this._removeWidget(t);this.defaultWidgets.length=0,this.resolvedWidgets.length=0;for(let t in this.containers)this.containers[t].remove()}addDefault(t){this.defaultWidgets.find(e=>e.id===t.id)||(this._addWidget(t),this.defaultWidgets.push(t),this._setWidgets(this.widgets))}onRedraw({viewports:t,layers:e}){let n=t.reduce((o,r)=>(o[r.id]=r,o),{});for(let o of this.getWidgets()){let{viewId:r}=o;if(r){let s=n[r];s&&(o.onViewportChange&&o.onViewportChange(s),o.onRedraw?.({viewports:[s],layers:e}))}else{if(o.onViewportChange)for(let s of t)o.onViewportChange(s);o.onRedraw?.({viewports:t,layers:e})}}this.lastViewports=n,this._updateContainers()}onHover(t,e){for(let n of this.getWidgets()){let{viewId:o}=n;(!o||o===t.viewport?.id)&&n.onHover?.(t,e)}}getCanvasBounds(t){let n=this.deck?.getCanvas?.()?.getBoundingClientRect(),o=this.parentElement?.getBoundingClientRect(),r=this.deck?.getCanvasContext?.(t?.id);if(r&&o){r.updatePosition();let[s,a]=r.getPosition(),[c,l]=r.getCSSSize();return{x:s-o.left,y:a-o.top,width:c,height:l}}return{x:n&&o?n.left-o.left:0,y:n&&o?n.top-o.top:0,width:n?.width||this.deck?.width||0,height:n?.height||this.deck?.height||0}}onEvent(t,e){let n=yi[e.type];if(n)for(let o of this.getWidgets()){let{viewId:r}=o;(!r||r===t.viewport?.id)&&o[n]?.(t,e)}}_setWidgets(t){let e={};for(let n of this.resolvedWidgets)e[n.id]=n;this.resolvedWidgets.length=0;for(let n of this.defaultWidgets)e[n.id]=null,this.resolvedWidgets.push(n);for(let n of t){let o=e[n.id];if(o===null){L.warn(`Multiple widgets with same id ${n.id}`)();continue}o?wd(o)!==wd(n)||o.viewId!==n.viewId||o.placement!==n.placement?(this._removeWidget(o),this._addWidget(n)):n!==o&&(o.setProps(n.props),n=o):this._addWidget(n),e[n.id]=null,this.resolvedWidgets.push(n)}for(let n in e){let o=e[n];o&&this._removeWidget(o)}this.widgets=t}_addWidget(t){let{viewId:e=null,placement:n=Aw}=t,o=t.props._container??e;t.widgetManager=this,t.deck=this.deck,t.rootElement=t._onAdd({deck:this.deck,viewId:e}),t.rootElement&&this._getContainer(o,n).append(t.rootElement),t.updateHTML()}_removeWidget(t){t.onRemove?.(),t.rootElement&&t.rootElement.remove(),t.rootElement=void 0,t.deck=void 0,t.widgetManager=void 0}_getContainer(t,e){if(t&&typeof t!="string")return t;let n=t||Pd,o=this.containers[n];o||(o=document.createElement("div"),o.style.pointerEvents="none",o.style.position="absolute",o.style.overflow="hidden",this.parentElement?.append(o),this.containers[n]=o);let r=o.querySelector(`.${e}`);return r||(r=globalThis.document.createElement("div"),r.className=e,r.style.position="absolute",r.style.zIndex="2",Object.assign(r.style,Lw[e]),o.append(r)),r}_updateContainers(){for(let t in this.containers){let e=this.lastViewports[t]||null,n=t===Pd||e,o=this.containers[t];if(n){let r=this._getContainerBounds(e);o.style.display="block",o.style.left=`${r.x}px`,o.style.top=`${r.y}px`,o.style.width=`${r.width}px`,o.style.height=`${r.height}px`}else o.style.display="none"}}_getContainerBounds(t){if(!t)return{x:0,y:0,width:this.parentElement?.clientWidth||this.deck.width,height:this.parentElement?.clientHeight||this.deck.height};let e=this.getCanvasBounds(t);return{x:e.x+t.x,y:e.y+t.y,width:t.width,height:t.height}}};function wd(i){return i.constructor.defaultProps?.id}function Xc(i,t){t&&Object.entries(t).map(([e,n])=>{e.startsWith("--")?i.style.setProperty(e,n):i.style[e]=n})}function bd(i,t){t&&Object.keys(t).map(e=>{e.startsWith("--")?i.style.removeProperty(e):i.style[e]=""})}var Ei=class{constructor(t){this.viewId=null;let{id:e,...n}=this.constructor.defaultProps;this.props=$r(e,n,t),this.id=this.props.id}setProps(t){let e=this.props,n=this.rootElement;n&&e.className!==t.className&&(e.className&&n.classList.remove(e.className),t.className&&n.classList.add(t.className)),n&&!$(e.style,t.style,1)&&(bd(n,e.style),Xc(n,t.style)),Object.assign(this.props,t),this.props.id===void 0&&delete this.props.id,this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){return this.viewId?[this.viewId]:this.deck?.getViews().map(t=>t.id)??[]}getViewState(t){return this.deck?.viewManager?.getViewState(t)||{}}setViewState(t,e){this.deck?._onViewStateChange({viewId:t,viewState:e,interactionState:{}})}onCreateRootElement(){let t=["deck-widget",this.className,this.props.className],e=document.createElement("div");return t.filter(n=>typeof n=="string"&&n.length>0).forEach(n=>e.classList.add(n)),Xc(e,this.props.style),e}_onAdd(t){return this.onAdd(t)??this.onCreateRootElement()}onAdd(t){}onRemove(){}onViewportChange(t){}onRedraw(t){}onHover(t,e){}onClick(t,e){}onDrag(t,e){}onDragStart(t,e){}onDragEnd(t,e){}};Ei.defaultProps={id:"widget",style:{},_container:null,className:""};var Iw={zIndex:"1",position:"absolute",pointerEvents:"none",color:"#a0a7b4",backgroundColor:"#29323c",padding:"10px",top:"0",left:"0",display:"none"},Vn=class extends Ei{constructor(t={}){super(t),this.placement="fill",this.className="deck-tooltip",this.isVisible=!1,this.setProps(t)}onCreateRootElement(){let t=document.createElement("div");return t.className=this.className,Object.assign(t.style,Iw),t}onRenderHTML(t){}onViewportChange(t){this.isVisible&&t.id===this.lastViewport?.id&&!t.equals(this.lastViewport)&&this.setTooltip(null),this.lastViewport=t}onHover(t){let{deck:e}=this,n=e&&e.props.getTooltip;if(!n)return;let o=n(t),r=this.widgetManager?.getCanvasBounds(t.viewport),s=t.x+(r?.x||0),a=t.y+(r?.y||0);this.setTooltip(o,s,a)}setTooltip(t,e,n){let o=this.rootElement;if(o){if(typeof t=="string")o.innerText=t;else if(t)t.text&&(o.innerText=t.text),t.html&&(o.innerHTML=t.html),t.className&&(o.className=t.className);else{this.isVisible=!1,o.style.display="none";return}this.isVisible=!0,o.style.display="block",o.style.transform=`translate(${e}px, ${n}px)`,t&&typeof t=="object"&&"style"in t&&Object.assign(o.style,t.style)}}};Vn.defaultProps={...Ei.defaultProps,id:"default-tooltip"};var Gn=class{constructor(t){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=t.createEventManager,this._getEventRoot=t.getEventRoot}finalize(){for(let t of Object.values(this.targets))t.eventManager.destroy(),t.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(t){let e=this._normalizeCanvasList(t.canvases),n={},o=[],r=new Map;for(let{canvas:a}of e){let c=this._getEventRoot(a);r.set(c,(r.get(c)||0)+1)}for(let{id:a,canvas:c}of e){let l=this._getEventRoot(c),f=r.get(l)===1?l:c,h=this.targets[a];if(!h||h.device!==t.device||h.canvas!==c||h.eventRoot!==f){h?.eventManager.destroy(),h?.presentationContext.destroy();let u=t.device.createPresentationContext({id:a,canvas:c,useDevicePixels:t.useDevicePixels,autoResize:!0});h={id:a,device:t.device,canvas:c,eventRoot:f,presentationContext:u,eventManager:this._createEventManager(f)}}this._eventRootToCanvasId.set(f,a),this._eventRootToCanvasId.set(c,a),n[a]=h,o.push(a)}for(let[a,c]of Object.entries(this.targets))n[a]||(c.eventManager.destroy(),c.presentationContext.destroy());this.targets=n,this.order=o;let s=Object.fromEntries(Object.entries(n).map(([a,c])=>[a,c.eventManager]));this._haveSameEventManagers(s)||(this.eventManagers=s)}getCanvasIdFromEvent(t){return t?this._eventRootToCanvasId.get(t):void 0}getTarget(t){return this.targets[t||this.order[0]||we]||null}_normalizeCanvasList(t=[]){let e=new Set;return t.map((n,o)=>{let r,s;return typeof n=="string"?(r=document.getElementById(n),z(r,`Canvas with id ${n} not found`),s=n):(r=n,s=r.id||`deckgl-canvas-${o}`),z(!e.has(s),`Duplicate canvas id ${s}`),e.add(s),{id:s,canvas:r}})}_haveSameEventManagers(t){let e=Object.keys(t),n=Object.keys(this.eventManagers);return e.length===n.length&&e.every(o=>t[o]===this.eventManagers[o])}};function re(){}var Ow=({isDragging:i})=>i?"grabbing":"grab";function Cd(i){return i.deviceProps?.debug??i.debug}var Md={id:"",width:"100%",height:"100%",style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:"auto",layerFilter:null,parameters:{},parent:null,device:null,deviceProps:{},gl:null,canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:"none",eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:re,onWebGLInitialized:re,onResize:re,onViewStateChange:re,onInteractionStateChange:re,onBeforeRender:re,onAfterRender:re,onLoad:re,onError:i=>L.error(i.message,i.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:Ow,getTooltip:null,debug:!1,drawPickingColors:!1},Wn=class{constructor(t){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new ei({id:"deck.gl"}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw="Initial render",this._canvasManager=new Gn({createEventManager:o=>this._createEventManager(o),getEventRoot:o=>this._getEventRoot(o)}),this._ownedCanvas=null,this._pickRequest={mode:"hover",x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=o=>{let{_pickRequest:r}=this,s=this._getCanvasIdFromEvent(o);if(o.type==="pointerleave")r.x=-1,r.y=-1,r.radius=0,r.canvasId=s;else{if(o.leftButton||o.rightButton)return;{let a=o.offsetCenter;if(!a)return;r.x=a.x,r.y=a.y,r.radius=this.props.pickingRadius,r.canvasId=s}}this.layerManager&&(this.layerManager.context.mousePosition={x:r.x,y:r.y}),r.event=o},this._onEvent=o=>{let r=yi[o.type],s=o.offsetCenter,a=this._getCanvasIdFromEvent(o);if(!r||!s||!this.layerManager)return;let c=this.layerManager.getLayers(),l=this._getInternalPickingMode();if(!l)return;if(l==="sync"){let h=o.type==="click"&&this._shouldUnproject3D(c)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(s.x,s.y,{unproject3D:!0,canvasId:a},c))):this._getLastPointerDownPickingInfo(s.x,s.y,a,c);this._dispatchPickingEvent(h,o);return}(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(s.x,s.y,a,c))).then(h=>{this._dispatchPickingEvent(h,o)}).catch(h=>this.props.onError?.(h))},this._onPointerDown=o=>{let r=o.offsetCenter,s=this._getCanvasIdFromEvent(o);if(!r)return;let a=this._getInternalPickingMode();if(!a)return;let c=this.layerManager?.getLayers()||[],l=++this._pointerDownPickSequence;if(a==="sync"){let h=this._pickPointSync({x:r.x,y:r.y,canvasId:s,radius:this.props.pickingRadius}),u=this._getFirstPickedInfo(h);this._lastPointerDownInfo=u,this._lastPointerDownInfoPromise=Promise.resolve(u);return}let f=this._pickPointAsync(this._getPointPickOptions(r.x,r.y,{canvasId:s},c)).then(h=>this._getFirstPickedInfo(h)).then(h=>(l===this._pointerDownPickSequence&&(this._lastPointerDownInfo=h),h)).catch(h=>{this.props.onError?.(h);let u=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(r.x,r.y,s,c):{};return l===this._pointerDownPickSequence&&(this._lastPointerDownInfo=u),u});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=f};let e=t;this.props={...Md,...t},t=this.props,this._validateCanvasConfiguration(t),t.viewState&&t.initialViewState&&L.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState,t.device&&(this.device=t.device,this._setDeviceCanvasContext(t.device));let n=this.device;!n&&t.gl&&(t.gl instanceof WebGLRenderingContext&&L.error("WebGL1 context not supported.")(),n=Xo.attach(t.gl,{_cacheShaders:!0,_cachePipelines:!0,_reuseDevices:!0,...t.deviceProps,debug:Cd(t)})),n||(n=this._createDevice(t)),this.animationLoop=this._createAnimationLoop(n,t),this.setProps(e),t._typedArrayManagerProps&&Dt.setOptions(t._typedArrayManagerProps),this.animationLoop.start()}finalize(){this._restoreDeviceResizeHandler(),this.animationLoop?.stop(),this.animationLoop?.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this.layerManager?.finalize(),this.layerManager=null,this.viewManager?.finalize(),this.viewManager=null,this.effectManager?.finalize(),this.effectManager=null,this.deckRenderer?.finalize(),this.deckRenderer=null,this.deckPicker?.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||this.eventManager?.destroy(),this.eventManager=null,this.eventManagers={},this.widgetManager?.finalize(),this.widgetManager=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&(this.canvas.parentElement?.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null}setProps(t){this.stats.get("setProps Time").timeStart(),"onLayerHover"in t&&L.removed("onLayerHover","onHover")(),"onLayerClick"in t&&L.removed("onLayerClick","onClick")(),t.initialViewState&&!$(this.props.initialViewState,t.initialViewState,3)&&(this.viewState=t.initialViewState),z(!("_canvases"in t)||Array.isArray(t._canvases)===this._isMultiCanvasMode()),Object.assign(this.props,t),this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props);let e=Object.create(this.props);if(Object.assign(e,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),t.device&&t.device.id!==this.device?.id){let n=t.device.getDefaultCanvasContext();this.animationLoop?.stop(),!this._isMultiCanvasMode()&&this.canvas!==n.canvas&&(this.canvas?.remove(),this.eventManager?.destroy(),this.canvas=null),this._setDeviceCanvasContext(t.device),L.log(`recreating animation loop for new device! id=${t.device.id}`)(),this.animationLoop=this._createAnimationLoop(t.device,t),this.animationLoop.start()}if(this.animationLoop?.setProps(e),t.useDevicePixels!==void 0&&this._canvasContext?.setProps){this._canvasContext.setProps({useDevicePixels:t.useDevicePixels});for(let n of Object.values(this._canvasManager.targets))n.presentationContext.setProps({useDevicePixels:t.useDevicePixels})}this.layerManager&&(this.viewManager.setProps(e),this.layerManager.activateViewport(this.getViewports()[0]),this.layerManager.setProps(e),this.effectManager.setProps(e),this.deckRenderer.setProps(e),this.deckPicker.setProps(e),this.widgetManager.setProps(e)),this.stats.get("setProps Time").timeEnd()}needsRedraw(t={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return"Deck._animate";let e=this._needsRedraw;t.clearRedrawFlags&&(this._needsRedraw=!1);let n=this.viewManager.needsRedraw(t),o=this.layerManager.needsRedraw(t),r=this.effectManager.needsRedraw(t),s=this.deckRenderer.needsRedraw(t);return e=e||n||o||r||s,e}redraw(t){if(!this.layerManager)return;let e=this.needsRedraw({clearRedrawFlags:!0});e=t||e,e&&(this.stats.get("Redraw Count").incrementCount(),this.props._customRender?this.props._customRender(e):this._drawLayers(e))}get isInitialized(){return this.viewManager!==null}getViews(){return z(this.viewManager),this.viewManager.views}getView(t){return z(this.viewManager),this.viewManager.getView(t)}getViewports(t){return z(this.viewManager),this.viewManager.getViewports(t)}getCanvas(){return this.canvas}getCanvasContext(t){let e=t?this.viewManager?.getView(t)?.props.canvasId:void 0;return this._getCanvasContext(e)}getEventManager(t){if(!t||!this.viewManager)return this.eventManager;let e=this.viewManager.getCanvasId(t)||we;return this.eventManagers[e]||this.eventManager}async pickObjectAsync(t){let e=(await this._pickAsync("pickObjectAsync","pickObject Time",t)).result;return e.length?e[0]:null}async pickObjectsAsync(t){return await this._pickAsync("pickObjectsAsync","pickObjects Time",t)}pickObject(t){let e=this._pick("pickObject","pickObject Time",t).result;return e.length?e[0]:null}pickMultipleObjects(t){return t.depth=t.depth||10,this._pick("pickObject","pickMultipleObjects Time",t).result}pickObjects(t){return this._pick("pickObjects","pickObjects Time",t)}_pickPositionForController(t,e,n){return this._getInternalPickingMode()!=="sync"?null:this.pickObject({x:t,y:e,radius:0,unproject3D:!0,canvasId:n?this.viewManager?.getCanvasId(n):void 0})}_addResources(t,e=!1){for(let n in t)this.layerManager.resourceManager.add({resourceId:n,data:t[n],forceUpdate:e})}_removeResources(t){for(let e of t)this.layerManager.resourceManager.remove(e)}_addDefaultEffect(t){this.effectManager.addDefaultEffect(t)}_addDefaultShaderModule(t){this.layerManager.addDefaultShaderModule(t)}_removeDefaultShaderModule(t){this.layerManager?.removeDefaultShaderModule(t)}_resolveInternalPickingMode(){let{pickAsync:t}=this.props,e=this.device?.type||this.props.deviceProps?.type;if(t==="auto")return e==="webgpu"?"async":"sync";if(t==="sync"&&e==="webgpu")throw new Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return t}_getInternalPickingMode(){try{return this._resolveInternalPickingMode()}catch(t){return this.props.onError?.(t),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:t,emptyInfo:e}){return t[0]||e}_shouldUnproject3D(t=this.layerManager?.getLayers()||[]){return t.some(e=>e.props.pickable==="3d")}_getPointPickOptions(t,e,n={},o=this.layerManager?.getLayers()||[]){return{x:t,y:e,canvasId:n.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(o),...n}}_pickPointSync(t){return this._pick("pickObject","pickObject Time",t)}_pickPointAsync(t){return this._pickAsync("pickObjectAsync","pickObject Time",t)}_getLastPointerDownPickingInfo(t,e,n,o=this.layerManager?.getLayers()||[]){return this.deckPicker.getLastPickedObject({x:t,y:e,layers:o,viewports:this.getViewports({x:t,y:e,canvasId:n})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:t,emptyInfo:e},n){if(!this.widgetManager)return;this.cursorState.isHovering=t.length>0;let o=e,r=!1;for(let s of t)o=s,r=s.layer?.onHover(s,n)||r;r||(this.props.onHover?.(o,n),this.widgetManager.onHover(o,n))}_dispatchPickingEvent(t,e){if(!this.layerManager||!this.widgetManager)return;let n=yi[e.type];if(!n)return;let{layer:o}=t,r=o&&(o[n]||o.props[n]),s=this.props[n],a=!1;r&&(a=r.call(o,t,e)),a||(s?.(t,e),this.widgetManager.onEvent(t,e))}_pickAsync(t,e,n){z(this.deckPicker);let{stats:o}=this,r=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,s=this._getCanvasContext(r)||void 0;o.get("Pick Count").incrementCount(),o.get(e).timeStart(),this._resizeForCanvasTarget(r);let a=this.deckPicker[t]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:r,canvasContext:s});return o.get(e).timeEnd(),a}_pick(t,e,n){z(this.deckPicker);let{stats:o}=this,r=this._isMultiCanvasMode()?n.canvasId||this._getDefaultCanvasId():n.canvasId,s=this._getCanvasContext(r)||void 0;o.get("Pick Count").incrementCount(),o.get(e).timeStart(),this._resizeForCanvasTarget(r);let a=this.deckPicker[t]({layers:this.layerManager.getLayers(n),views:this.viewManager.getViews(),viewports:this.getViewports({...n,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...n,canvasId:r,canvasContext:s});return o.get(e).timeEnd(),a}_createCanvas(t){let e=t.canvas;return typeof e=="string"&&(e=document.getElementById(e),z(e)),e?this._ownedCanvas=null:(e=document.createElement("canvas"),e.id=t.id||"deckgl-overlay",t.width&&typeof t.width=="number"&&(e.width=t.width),t.height&&typeof t.height=="number"&&(e.height=t.height),(t.parent||document.body).appendChild(e),this._ownedCanvas=e),Object.assign(e.style,t.style),e}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||we}_validateCanvasConfiguration(t){Array.isArray(t._canvases)&&(z(!t.canvas),z(!t.gl),z(!t.device?.canvasContext||t.device.getDefaultCanvasContext().offscreenCanvas))}_createEventManager(t){let e=new gn(t,{touchAction:this.props.touchAction,recognizers:Object.keys(Lc).map(n=>{let[o,r,s,a]=Lc[n],c=this.props.eventRecognizerOptions?.[n],l={...r,...c,event:n};return{recognizer:new o(l),recognizeWith:s,requireFailure:a}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(let n in yi)n==="dblclick"?e.watch(n,this._onEvent):e.on(n,this._onEvent);return e}_getEventRoot(t){return t.closest(".deck-events-root")||this.props.parent?.querySelector(".deck-events-root")||t}_syncCanvasTargets(){if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;let t=this._getDefaultCanvasId();this.eventManager=this.eventManagers[t]||null,this.canvas=this._canvasManager.targets[t]?.canvas||null}_setCanvasContext(t){this._canvasContext=t,"style"in t.canvas&&(this.canvas=t.canvas)}_setDeviceCanvasContext(t,e={}){let n=t.getDefaultCanvasContext();this._setCanvasContext(n),this._setDeviceResizeHandler(t,e)}_setDeviceResizeHandler(t,e={}){let n=!!e.syncDrawingBuffer;if(this._deviceResizeHandler?.device===t){this._deviceResizeHandler.syncDrawingBuffer=n;return}this._restoreDeviceResizeHandler();let o=r=>{this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():r===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext,{syncDrawingBuffer:this._deviceResizeHandler?.syncDrawingBuffer})};t.props.onResize=o,this._deviceResizeHandler={device:t,onResize:o,syncDrawingBuffer:n}}_restoreDeviceResizeHandler(){let t=this._deviceResizeHandler;t&&t.device.props?.onResize===t.onResize&&(t.device.props.onResize=re),this._deviceResizeHandler=null}_setCanvasSize(t){if(this._isMultiCanvasMode()||!this.canvas)return;let{width:e,height:n}=t;if(e||e===0){let o=Number.isFinite(e)?`${e}px`:e;this.canvas.style.width=o}if(n||n===0){let o=Number.isFinite(n)?`${n}px`:n;this.canvas.style.position=t.style?.position||"absolute",this.canvas.style.height=o}}_getCanvasIdFromEvent(t){return this._canvasManager.getCanvasIdFromEvent(t?.rootElement)}_getCanvasContext(t){return this._canvasManager.getTarget(t)?.presentationContext||this._canvasContext}_resizeForCanvasTarget(t){let e=this._canvasManager.getTarget(t);if(!e||!this.device?.canvasContext)return;let[n,o]=e.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(n,o)}_createDeviceCanvas(t){if(this._isMultiCanvasMode()){let e=globalThis.OffscreenCanvas;if(!e)throw new Error("`_canvases` requires OffscreenCanvas support.");let n=typeof t.width=="number"&&Number.isFinite(t.width)?t.width:1,o=typeof t.height=="number"&&Number.isFinite(t.height)?t.height:1;return new e(n,o)}return this._createCanvas(t)}_updateCanvasSize(t=this._canvasContext){if(this._isMultiCanvasMode()){this._updateMultiCanvasDimensions();return}let{canvas:e}=this,[n,o]=t?t.getCSSSize():[e?.clientWidth??e?.width??0,e?.clientHeight??e?.height??0];(n!==this.width||o!==this.height)&&(this.width=n,this.height=o,this.viewManager?.setProps({width:n,height:o}),this.layerManager?.activateViewport(this.getViewports()[0]),this.props.onResize({width:n,height:o},t||void 0))}_syncAttachedDrawingBuffer(){if(this._deviceResizeHandler?.syncDrawingBuffer&&this._canvasContext){let{width:t,height:e}=this._canvasContext.canvas;this._canvasContext.setDrawingBufferSize(t,e)}}_onCanvasContextResize(t,e={}){if(e.syncDrawingBuffer){let{width:n,height:o}=t.canvas;t.setDrawingBufferSize(n,o)}this._needsRedraw="Canvas resized",this._updateCanvasSize(t)}_updateMultiCanvasDimensions(){let[t,e]=this._getCanvasContext()?.getCSSSize()||[0,0];(t!==this.width||e!==this.height)&&(this.width=t,this.height=e,this.props.onResize({width:t,height:e})),this._needsRedraw="Canvas resized",this.viewManager?.setNeedsUpdate("Canvas resized"),this.viewManager?.setProps({width:this.width,height:this.height})}_createAnimationLoop(t,e){let{gl:n,onError:o}=e;return new nf({device:t,autoResizeDrawingBuffer:!n&&!Array.isArray(e._canvases),autoResizeViewport:!1,onInitialize:r=>this._setDevice(r.device),onRender:this._onRenderFrame.bind(this),onError:o})}_createDevice(t){let e=this.props.deviceProps?.createCanvasContext,n=typeof e=="object"?e:void 0,o={adapters:[],_cacheShaders:!0,_cachePipelines:!0,...t.deviceProps,debug:Cd(t)};o.adapters.includes(Xo)||o.adapters.push(Xo);let r={alphaMode:this.props.deviceProps?.type==="webgpu"?"premultiplied":void 0};return Zs.createDevice({_reuseDevices:!0,type:"webgl",...o,createCanvasContext:{...r,...n,canvas:this._createDeviceCanvas(t),useDevicePixels:this.props.useDevicePixels,autoResize:!0}})}_getViewState(){return this.props.viewState||this.viewState}_getViews(){let{views:t}=this.props,e=Array.isArray(t)?[...t]:t?[t]:[new Nn({id:"default-view"})];return e.length&&this.props.controller&&(e[0]=e[0].clone({controller:this.props.controller})),e}_onContextLost(){let{onError:t}=this.props;this.animationLoop&&t&&t(new Error("WebGL context is lost"))}_pickAndCallback(){let{_pickRequest:t}=this;if(t.event){let e=t.event,n=this.layerManager?.getLayers()||[],o=this._getPointPickOptions(t.x,t.y,{canvasId:t.canvasId,radius:t.radius,mode:t.mode},n),r=this._getInternalPickingMode(),s=++this._hoverPickSequence;if(t.event=null,t.canvasId=void 0,!r)return;if(r==="sync"){this._applyHoverCallbacks(this._pickPointSync(o),e);return}this._pickPointAsync(o).then(({result:a,emptyInfo:c})=>{s===this._hoverPickSequence&&this._applyHoverCallbacks({result:a,emptyInfo:c},e)}).catch(a=>this.props.onError?.(a))}}_updateCursor(){let t=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(let n of Object.values(this._canvasManager.targets))n.canvas.style.cursor=t;return}let e=this.props.parent||this.canvas;e&&(e.style.cursor=t)}_setDevice(t){if(this.device=t,this._validateInternalPickingMode(),!this.animationLoop)return;let e=!!(this.props.gl&&this.props.device!==t);this._setDeviceCanvasContext(t,{syncDrawingBuffer:e}),this._syncAttachedDrawingBuffer(),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),this.device.type==="webgl"&&this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515}),this.props.onDeviceInitialized(this.device),this.device.type==="webgl"&&this.props.onWebGLInitialized(this.device.gl);let n=new Zo;if(n.play(),this.animationLoop.attachTimeline(n),!this._isMultiCanvasMode()){let s=this.canvas&&this._getEventRoot(this.canvas);z(s),this.eventManager=this._createEventManager(s),this.eventManagers={[we]:this.eventManager}}this.viewManager=new An({timeline:n,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});let o=this.viewManager.getViewports()[0];this.layerManager=new Ln(this.device,{deck:this,stats:this.stats,viewport:o,timeline:n}),this.effectManager=new Bn({deck:this,device:this.device}),this.deckRenderer=new Fn(this.device,{stats:this.stats}),this.deckPicker=new Un(this.device,{stats:this.stats});let r=this.props.parent?.querySelector(".deck-widgets-root")||(this._isMultiCanvasMode()?this.props.parent||this.canvas?.parentElement:null)||this.canvas?.parentElement;this.widgetManager=new Jr({deck:this,parentElement:r}),this.widgetManager.addDefault(new Vn),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(t,e){let{device:n,gl:o}=this.layerManager.context;this._syncAttachedDrawingBuffer(),this.props.onBeforeRender({device:n,gl:o});let r={target:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:"screen",effects:this.effectManager.getEffects(),...e};if(this._isMultiCanvasMode()&&r.pass==="screen"&&!r.target&&this._canvasManager.order.length)for(let s of this._canvasManager.order){let a=r.viewports.filter(f=>this.viewManager.getCanvasId(f.id)===s);if(!a.length){let f=this._canvasManager.targets[s];this._resizeForCanvasTarget(s),this.deckRenderer?.renderLayers({...r,canvasContext:f.presentationContext,target:f.presentationContext.getCurrentFramebuffer(),viewports:[],clearCanvas:!0}),f.presentationContext.present();continue}let c=this._canvasManager.targets[s];this._resizeForCanvasTarget(s);let l=c.presentationContext.getCurrentFramebuffer();this.deckRenderer?.renderLayers({...r,canvasContext:c.presentationContext,target:l,viewports:a}),c.presentationContext.present()}else this.deckRenderer?.renderLayers(r);r.pass==="screen"&&this.widgetManager.onRedraw({viewports:r.viewports,layers:r.layers}),this.props.onAfterRender({device:n,gl:o})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60===0&&(this._getMetrics(),this.stats.reset(),L.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(t){let e=this.props.onViewStateChange(t)||t.viewState;this.viewState&&(this.viewState={...this.viewState,[t.viewId]:e},this.props.viewState||this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(t){this.cursorState.isDragging=t.isDragging||!1,this.props.onInteractionStateChange(t)}_getFrameStats(){let{stats:t}=this;t.get("frameRate").timeEnd(),t.get("frameRate").timeStart();let e=this.animationLoop.stats;t.get("GPU Time").addTime(e.get("GPU Time").lastTiming),t.get("CPU Time").addTime(e.get("CPU Time").lastTiming)}_getMetrics(){let{metrics:t,stats:e}=this;t.fps=e.get("frameRate").getHz(),t.setPropsTime=e.get("setProps Time").time,t.updateAttributesTime=e.get("Update Attributes").time,t.framesRedrawn=e.get("Redraw Count").count,t.pickTime=e.get("pickObject Time").time+e.get("pickMultipleObjects Time").time+e.get("pickObjects Time").time,t.pickCount=e.get("Pick Count").count,t.layersCount=this.layerManager?.layers.length??0,t.drawLayersCount=e.get("Layers rendered").lastSampleCount,t.pickLayersCount=e.get("Layers picked").lastSampleCount,t.updateLayersCount=e.get("Layer updates").count,t.updateAttributesCount=e.get("Attributes updated").count,t.gpuTime=e.get("GPU Time").time,t.cpuTime=e.get("CPU Time").time,t.gpuTimePerFrame=e.get("GPU Time").getAverageTime(),t.cpuTimePerFrame=e.get("CPU Time").getAverageTime();let n=Zs.stats.get("GPU Time and Memory");t.bufferMemory=n.get("Buffer Memory").count,t.textureMemory=n.get("Texture Memory").count,t.renderbufferMemory=n.get("Renderbuffer Memory").count,t.gpuMemory=n.get("GPU Memory").count}};Wn.defaultProps=Md;Wn.VERSION=ah;var Kc=Wn;function Sd(i){switch(i){case"float64":return Float64Array;case"uint8":case"unorm8":return Uint8ClampedArray;default:return Jl(i)}}var Ed=Hs.getDataType.bind(Hs);function Yn(i,t,e){if(t.size>4)return null;let n=e==="webgpu"&&t.type==="uint8"?"unorm8":t.type,o=t.size,r=!!(e!=="webgpu"&&o===3&&n&&["uint8","sint8","unorm8","snorm8","uint16","sint16","unorm16","snorm16"].includes(n));return{attribute:i,format:o>1?`${n}x${o}${r?"-webgl":""}`:t.type,byteOffset:t.offset||0}}function Et(i){return i.stride||i.size*i.bytesPerElement}function Td(i,t){return i.type===t.type&&i.size===t.size&&Et(i)===Et(t)&&(i.offset||0)===(t.offset||0)}function Jc(i,t){t.offset&&L.removed("shaderAttribute.offset","vertexOffset, elementOffset")();let e=Et(i),n=t.vertexOffset!==void 0?t.vertexOffset:i.vertexOffset||0,o=t.elementOffset||0,r=n*e+o*i.bytesPerElement+(i.offset||0);return{...t,offset:r,stride:e}}function Rw(i,t){let e=Jc(i,t);return{high:e,low:{...e,offset:e.offset+i.size*4}}}var qn=class{constructor(t,e,n){this._buffer=null,this.device=t,this.id=e.id||"",this.size=e.size||1;let o=e.logicalType||e.type,r=o==="float64",{defaultValue:s}=e;s=Number.isFinite(s)?[s]:s||new Array(this.size).fill(0);let a;r?a="float32":!o&&e.isIndexed?a="uint32":a=o||"float32";let c=Sd(o||a);this.doublePrecision=r,r&&e.fp64===!1&&(c=Float32Array),this.value=null,this.settings={...e,defaultType:c,defaultValue:s,logicalType:o,type:a,normalized:a.includes("norm"),size:this.size,bytesPerElement:c.BYTES_PER_ELEMENT},this.state={...n,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){let t=this.getAccessor();return t.vertexOffset?t.vertexOffset*Et(t):0}get numInstances(){return this.state.numInstances}set numInstances(t){this.state.numInstances=t}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&(this._buffer.delete(),this._buffer=null),Dt.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&this.device.type!=="webgpu"?null:this.state.externalBuffer||this._buffer}getValue(t=this.id,e=null){let n={};if(this.state.constant){let o=this.value;if(this.device.type==="webgpu"&&this._buffer)n[t]=this._buffer;else if(e){let r=Jc(this.getAccessor(),e),s=r.offset/o.BYTES_PER_ELEMENT,a=r.size||this.size;n[t]=o.subarray(s,s+a)}else n[t]=o}else n[t]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?n[`${t}64Low`]=n[t]:n[`${t}64Low`]=new Float32Array(this.size)),n}_getBufferLayout(t=this.id,e=null){let n=this.getAccessor(),o=[],r={name:this.id,byteStride:this.device.type==="webgpu"&&this.state.constant?0:Et(n)};if(this.doublePrecision){let s=Rw(n,e||{});o.push(Yn(t,{...n,...s.high},this.device.type),Yn(`${t}64Low`,{...n,...s.low},this.device.type))}else if(e){let s=Jc(n,e);o.push(Yn(t,{...n,...s},this.device.type))}else o.push(Yn(t,n,this.device.type));return r.attributes=o.filter(Boolean),r}setAccessor(t){this.state.bufferAccessor=t}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let t=null;if(this.state.constant&&this.value){let e=Array.from(this.value);t=[e,e]}else{let{value:e,numInstances:n,size:o}=this,r=n*o;if(e&&r&&e.length>=r){let s=new Array(o).fill(1/0),a=new Array(o).fill(-1/0);for(let c=0;c<r;)for(let l=0;l<o;l++){let f=e[c++];f<s[l]&&(s[l]=f),f>a[l]&&(a[l]=f)}t=[s,a]}}return this.state.bounds=t,t}setData(t){let{state:e}=this,n;ArrayBuffer.isView(t)?n={value:t}:t instanceof tt?n={buffer:t}:n=t;let o={...this.settings,...n};if(ArrayBuffer.isView(n.value)){if(!n.type)if(this.doublePrecision&&n.value instanceof Float64Array)o.type="float32";else{let s=Ed(n.value);o.type=o.normalized?s.replace("int","norm"):s}o.bytesPerElement=n.value.BYTES_PER_ELEMENT,o.stride=Et(o)}if(e.bounds=null,n.constant){let r=n.value;if(r=this._normalizeValue(r,[],0),this.settings.normalized&&(r=this.normalizeConstant(r)),!(!e.constant||!this._areValuesEqual(r,this.value)))return!1;e.externalBuffer=null,e.constant=!0,this.value=ArrayBuffer.isView(r)?r:new Float32Array(r)}else if(n.buffer){let r=n.buffer;e.externalBuffer=r,e.constant=!1,this.value=n.value||null}else if(n.value){this._checkExternalBuffer(n);let r=n.value,s=r;e.externalBuffer=null,e.constant=!1,this.value=r,this._shouldSplitDoublePrecisionValue(s)&&(s=bi(s,o),r instanceof Float32Array&&(o.stride=o.size*2*Float32Array.BYTES_PER_ELEMENT));let{buffer:a}=this,c=Et(o),l=(o.vertexOffset||0)*c;if(this.settings.isIndexed){let h=this.settings.defaultType;s.constructor!==h&&(s=new h(s))}let f=s.byteLength+l+c*2;(!a||a.byteLength<f)&&(a=this._createBuffer(f)),a.write(s,l)}return this.setAccessor(o),!0}updateSubBuffer(t={}){this.state.bounds=null;let e=this.value,{startOffset:n=0,endOffset:o}=t,r=this._shouldSplitDoublePrecisionValue(e);this.buffer.write(r?bi(e,{size:this.size,startIndex:n,endIndex:o}):e.subarray(n,o),n*(r?8:e.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(t,e=!1){let{state:n}=this,o=n.allocatedValue,r=Dt.allocate(o,t+1,{size:this.size,type:this.settings.defaultType,copy:e});this.value=r;let s=this._shouldSplitDoublePrecisionValue(r),a=s&&r instanceof Float32Array?{...this.settings,stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(a);let{byteOffset:c}=this,{buffer:l}=this,f=r.byteLength*(s&&r instanceof Float32Array?2:1);return(!l||l.byteLength<f+c)&&(l=this._createBuffer(f+c),e&&o&&l.write(this._shouldSplitDoublePrecisionValue(o)?bi(o,this):o,c)),n.allocatedValue=r,n.constant=!1,n.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(t){return!!(this.doublePrecision&&(t instanceof Float64Array||this.device.type==="webgpu"&&t instanceof Float32Array))}_checkExternalBuffer(t){let{value:e}=t;if(!ArrayBuffer.isView(e))throw new Error(`Attribute ${this.id} value is not TypedArray`);let n=this.settings.defaultType,o=!1;if(this.doublePrecision&&(o=e.BYTES_PER_ELEMENT<4),o)throw new Error(`Attribute ${this.id} does not support ${e.constructor.name}`);!(e instanceof n)&&this.settings.normalized&&!("normalized"in t)&&L.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(t){switch(this.settings.type){case"snorm8":return new Float32Array(t).map(e=>(e+128)/255*2-1);case"snorm16":return new Float32Array(t).map(e=>(e+32768)/65535*2-1);case"unorm8":return new Float32Array(t).map(e=>e/255);case"unorm16":return new Float32Array(t).map(e=>e/65535);default:return t}}_normalizeValue(t,e,n){let{defaultValue:o,size:r}=this.settings;if(Number.isFinite(t))return e[n]=t,e;if(!t){let s=r;for(;--s>=0;)e[n+s]=o[s];return e}switch(r){case 4:e[n+3]=Number.isFinite(t[3])?t[3]:o[3];case 3:e[n+2]=Number.isFinite(t[2])?t[2]:o[2];case 2:e[n+1]=Number.isFinite(t[1])?t[1]:o[1];case 1:e[n+0]=Number.isFinite(t[0])?t[0]:o[0];break;default:let s=r;for(;--s>=0;)e[n+s]=Number.isFinite(t[s])?t[s]:o[s]}return e}_areValuesEqual(t,e){if(!t||!e)return!1;let{size:n}=this;for(let o=0;o<n;o++)if(t[o]!==e[o])return!1;return!0}_createBuffer(t){this._buffer&&this._buffer.destroy();let{isIndexed:e,type:n}=this.settings,o=this.device.type==="webgpu"&&!e?tt.VERTEX|tt.STORAGE|tt.COPY_DST|tt.COPY_SRC:(e?tt.INDEX:tt.VERTEX)|tt.COPY_DST;return this._buffer=this.device.createBuffer({...this._buffer?.props,id:this.id,usage:o,indexType:e?n:void 0,byteLength:t}),this._buffer}};var Ld=[],Ad=[];function wt(i,t=0,e=1/0){let n=Ld,o={index:-1,data:i,target:[]};return i?typeof i[Symbol.iterator]=="function"?n=i:i.length>0&&(Ad.length=i.length,n=Ad):n=Ld,(t>0||Number.isFinite(e))&&(n=(Array.isArray(n)?n:Array.from(n)).slice(t,e),o.index=t-1),{iterable:n,objectInfo:o}}function Qr(i){return i&&i[Symbol.asyncIterator]}function ts(i,t){let{size:e,stride:n,offset:o,startIndices:r,nested:s}=t,a=i.BYTES_PER_ELEMENT,c=n?n/a:e,l=o?o/a:0,f=Math.floor((i.length-l)/c);return(h,{index:u,target:d})=>{if(!r){let x=u*c+l;for(let _=0;_<e;_++)d[_]=i[x+_];return d}let p=r[u],m=r[u+1]||f,g;if(s){g=new Array(m-p);for(let x=p;x<m;x++){let _=x*c+l;d=new Array(e);for(let y=0;y<e;y++)d[y]=i[_+y];g[x-p]=d}}else if(c===e)g=i.subarray(p*e+l,m*e+l);else{g=new i.constructor((m-p)*e);let x=0;for(let _=p;_<m;_++){let y=_*c+l;for(let v=0;v<e;v++)g[x++]=i[y+v]}}return g}}var Id=[],$n=[[0,1/0]];function Od(i,t){if(i===$n||(t[0]<0&&(t[0]=0),t[0]>=t[1]))return i;let e=[],n=i.length,o=0;for(let r=0;r<n;r++){let s=i[r];s[1]<t[0]?(e.push(s),o=r+1):s[0]>t[1]?e.push(s):t=[Math.min(s[0],t[0]),Math.max(s[1],t[1])]}return e.splice(o,0,t),e}var Dw={interpolation:{duration:0,easing:i=>i},spring:{stiffness:.05,damping:.5}};function es(i,t){if(!i)return null;Number.isFinite(i)&&(i={type:"interpolation",duration:i});let e=i.type||"interpolation";return{...Dw[e],...t,...i,type:e}}var qe=class extends qn{constructor(t,e){super(t,e,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:$n}),this.constant=!1,this.settings.update=e.update||(e.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(t){this.state.startIndices=t}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:t=!1}={}){let e=this.state.needsRedraw;return this.state.needsRedraw=e&&!t,e}layoutChanged(){return this.state.layoutChanged}setAccessor(t){var e;(e=this.state).layoutChanged||(e.layoutChanged=!Td(t,this.getAccessor())),super.setAccessor(t)}getUpdateTriggers(){let{accessor:t}=this.settings;return[this.id].concat(typeof t!="function"&&t||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(t){if(!t||!this.supportsTransition())return null;let{accessor:e}=this.settings,n=this.settings.transition,o=Array.isArray(e)?t[e.find(r=>t[r])]:t[e];return es(o,n)}setNeedsUpdate(t=this.id,e){if(this.state.needsUpdate=this.state.needsUpdate||t,this.setNeedsRedraw(t),e){let{startRow:n=0,endRow:o=1/0}=e;this.state.updateRanges=Od(this.state.updateRanges,[n,o])}else this.state.updateRanges=$n}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=Id}setNeedsRedraw(t=this.id){this.state.needsRedraw=this.state.needsRedraw||t}allocate(t){let{state:e,settings:n}=this;if(n.noAlloc)return!1;if(n.update){let o=this.isConstant;return super.allocate(t,e.updateRanges!==$n),e.layoutChanged||(e.layoutChanged=o&&this.device.type==="webgpu"),!0}return!1}updateBuffer({numInstances:t,data:e,props:n,context:o}){if(!this.needsUpdate())return!1;let{state:{updateRanges:r},settings:{update:s,noAlloc:a}}=this,c=!0;if(s){for(let[l,f]of r)s.call(o,this,{data:e,startRow:l,endRow:f,props:n,numInstances:t});if(this.value)if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){let l=this.value;this.value=null,this.setConstantValue(o,l)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(let[l,f]of r){let h=Number.isFinite(l)?this.getVertexOffset(l):0,u=Number.isFinite(f)?this.getVertexOffset(f):a||!Number.isFinite(t)?this.value.length:t*this.size;super.updateSubBuffer({startOffset:h,endOffset:u})}this._checkAttributeArray()}else c=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),c}setConstantValue(t,e){var n;if(e===void 0||typeof e=="function")return!1;let o=this.isConstant,r=this.settings.transform&&t?this.settings.transform.call(t,e):e,s=this.settings.defaultType;this.state.constantValue=this._normalizeValue(r,new s(this.size),0);let a=this.setData({constant:!0,value:r});if(this.device.type==="webgpu"){let c=this.state.constantValue;this.doublePrecision&&(c instanceof Float32Array||c instanceof Float64Array)&&(c=bi(c,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:this.size*2*Float32Array.BYTES_PER_ELEMENT}));let l=this._buffer;(!l||l.byteLength<c.byteLength)&&(l=this._createBuffer(c.byteLength)),l.write(c),(n=this.state).layoutChanged||(n.layoutChanged=!o),this.constant=!1}return a&&this.setNeedsRedraw(),this.clearNeedsUpdate(),!0}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(t){let{state:e}=this;return t?(this.clearNeedsUpdate(),e.lastExternalBuffer===t||(e.lastExternalBuffer=t,this.setNeedsRedraw(),this.setData(t)),!0):(e.lastExternalBuffer=null,!1)}setBinaryValue(t,e=null){let{state:n,settings:o}=this;if(!t)return n.binaryValue=null,n.binaryAccessor=null,!1;if(o.noAlloc)return!1;if(n.binaryValue===t)return this.clearNeedsUpdate(),!0;if(n.binaryValue=t,this.setNeedsRedraw(),o.transform||e!==this.startIndices){ArrayBuffer.isView(t)&&(t={value:t});let s=t;z(ArrayBuffer.isView(s.value),`invalid ${o.accessor}`);let a=!!s.size&&s.size!==this.size;return n.binaryAccessor=ts(s.value,{size:s.size||this.size,stride:s.stride,offset:s.offset,startIndices:e,nested:a}),!1}return this.clearNeedsUpdate(),this.setData(t),!0}getVertexOffset(t){let{startIndices:e}=this;return(e?t<e.length?e[t]:this.numInstances:t)*this.size}getValue(){let t=this.settings.shaderAttributes,e=super.getValue();if(!t)return e;for(let n in t)Object.assign(e,super.getValue(n,t[n]));return e}getBufferLayout(t){this.state.layoutChanged=!1;let e=this.settings.shaderAttributes,n=super._getBufferLayout(),{stepMode:o}=this.settings;if(o==="dynamic"?n.stepMode=t?t.isInstanced?"instance":"vertex":"instance":n.stepMode=o??"vertex",!e)return n;for(let r in e){let s=super._getBufferLayout(r,e[r]);n.attributes.push(...s.attributes)}return n}_autoUpdater(t,{data:e,startRow:n,endRow:o,props:r,numInstances:s}){let{settings:a,state:c,value:l,size:f,startIndices:h}=t,{accessor:u,transform:d}=a,p=c.binaryAccessor||(typeof u=="function"?u:r[u]);z(typeof p=="function",`accessor "${u}" is not a function`);let m=t.getVertexOffset(n),{iterable:g,objectInfo:x}=wt(e,n,o);for(let _ of g){x.index++;let y=p(_,x);if(d&&(y=d.call(this,y)),h){let v=(x.index<h.length-1?h[x.index+1]:s)-h[x.index];if(y&&Array.isArray(y[0])){let P=m;for(let w of y)t._normalizeValue(w,l,P),P+=f}else y&&y.length>f?l.set(y,m):(t._normalizeValue(y,x.target,0),Fc({target:l,source:x.target,start:m,count:v}));m+=v*f}else t._normalizeValue(y,l,m),m+=f}}_validateAttributeUpdaters(){let{settings:t}=this;if(!(t.noAlloc||typeof t.update=="function"))throw new Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){let{value:t}=this,e=Math.min(4,this.size);if(t&&t.length>=e){let n=!0;switch(e){case 4:n=n&&Number.isFinite(t[3]);case 3:n=n&&Number.isFinite(t[2]);case 2:n=n&&Number.isFinite(t[1]);case 1:n=n&&Number.isFinite(t[0]);break;default:n=!1}if(!n)throw new Error(`Illegal attribute generated for ${this.id}`)}}};var Zn=class i{gpuDataEvaluators;format;length;id;_gpuVector;_ownsGPUDataEvaluators;_destroyed=!1;static fromGPUVector(t){if(t.bufferLayout)throw new Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${t.name}"`);if(t.data.length===0)throw new Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${t.name}"`);return new i({id:t.name,gpuDataEvaluators:t.data.map(e=>lt.fromGPUData(e,{id:t.name})),gpuVector:t,format:t.format})}static fromGPUDataEvaluators(t,e={}){return new i({id:e.id,gpuDataEvaluators:t,format:e.format})}constructor({id:t,gpuDataEvaluators:e,gpuVector:n,format:o}){if(e.length===0)throw new Error("GPUVectorEvaluator requires at least one GPUData evaluator");zw(e),this.id=t,this.gpuDataEvaluators=e,this.format=o??e[0].format,this.length=e.reduce((r,s)=>r+s.length,0),this._gpuVector=n,this._ownsGPUDataEvaluators=!n}get evaluated(){return!!this._gpuVector}get gpuVector(){if(!this._gpuVector)throw new Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(t){return i.fromGPUDataEvaluators(this.gpuDataEvaluators.map((e,n)=>t(e,n)),{id:this.id})}async evaluate(t,e={}){if(this._destroyed)throw new Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let n=await Promise.all(this.gpuDataEvaluators.map(a=>a.evaluate(t,e))),o=n[0],r=n.map(Rd),s=e.format??this.format??o.format;return this._gpuVector=new Xs({type:"data",name:e.name??this.id??"vector",format:s,data:r,stride:o.stride,byteStride:o.byteStride,rowByteLength:o.rowByteLength,bufferLayout:o.bufferLayout}),this._gpuVector}evaluateSync(t,e={}){if(this._destroyed)throw new Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let n=this.gpuDataEvaluators.map(a=>a.evaluateSync(t,e)),o=n[0],r=n.map(Rd),s=e.format??this.format??o.format;return this._gpuVector=new Xs({type:"data",name:e.name??this.id??"vector",format:s,data:r,stride:o.stride,byteStride:o.byteStride,rowByteLength:o.rowByteLength,bufferLayout:o.bufferLayout}),this._gpuVector}destroy(){if(this._ownsGPUDataEvaluators)for(let t of this.gpuDataEvaluators)t.destroy();this._gpuVector=void 0,this._destroyed=!0}toString(){return this.id??this.constructor.name}};function zw(i){let t=i[0];for(let e of i.slice(1))if(e.type!==t.type||e.size!==t.size||e.normalized!==t.normalized||e.format!==t.format)throw new Error("GPUVectorEvaluator requires matching GPUData evaluator layouts")}function Rd(i){let[t,...e]=i.data;if(!t||e.length>0)throw new Error(`GPUVectorEvaluator requires one GPUData chunk for "${i.name}"`);return t}var el={};Ee(el,{arithmetic:()=>kd,dot:()=>Fd,equalAll:()=>Ud,extent:()=>zd,fround:()=>Nd,gather:()=>Bd,interleave:()=>jd,length:()=>Vd,segmentedMap:()=>Gd,select:()=>Wd,sequence:()=>Yd,swizzle:()=>qd});function Ti({elementWise:i,func:t,inputs:e,output:n,outputBuffer:o}){let r=Array.isArray(e)?e:Object.values(e);for(let p of r)if(!p.value)throw new Error(`${p} does not have CPU value`);let s=n.length,a=n.size,c=new n.ValueType(s*a);for(let p=0;p<s;p++){let m=r.map(g=>X(g,p));if(i)for(let g=0;g<a;g++)c[p*a+g]=t.apply(null,m.map(x=>x[g]));else t.call(null,c.subarray(p*a,p*a+a),...m)}let l=n.ValueType.BYTES_PER_ELEMENT,f=n.offset/l,h=n.stride/l,u=a,d=c;if(f!==0||h!==u){d=new n.ValueType(f+n.byteLength/l);for(let p=0;p<s;p++){let m=p*u,g=f+p*h,x=c.subarray(m,m+a);d.set(x,g),o.write(x,g*l)}}else o.write(c);return{success:!0,value:d}}function X(i,t){let e=i.value,n=i.size,o=i.offset/i.ValueType.BYTES_PER_ELEMENT,r=i.stride/i.ValueType.BYTES_PER_ELEMENT,s=i.isConstant?0:t,a=o+s*r,c=e.slice(a,a+n);if(!i.normalized)return c;let l=new Float32Array(n);for(let f=0;f<n;f++)l[f]=Nw(c[f],i.type);return l}function Nw(i,t){switch(t){case"uint8":return i/255;case"uint16":return i/65535;case"uint32":return i/4294967295;case"sint8":return Math.max(i/127,-1);case"sint16":return Math.max(i/32767,-1);case"sint32":return Math.max(i/2147483647,-1);case"float32":return i;default:throw new Error(`Unsupported normalized source type ${t}`)}}var kd=({inputs:i,output:t,target:e})=>{for(let o of Object.values(i.namedInputs))if(!o.value)throw new Error(`${o} does not have CPU value`);let n=new t.ValueType(t.length*t.size);for(let o=0;o<t.length;o++){let r=Object.fromEntries(Object.entries(i.namedInputs).map(([s,a])=>[s,X(a,o)]));for(let s=0;s<t.size;s++)n[o*t.size+s]=Dd(i.expression,r,s)}return e.write(n),{success:!0,value:n}};function Dd(i,t,e){switch(i.kind){case"input":{let n=t[i.name];return e<n.length?n[e]:n.length===1?n[0]:0}case"literal":return Array.isArray(i.value)?i.value[e]??0:i.value;case"call":{Bw(i.op,i.args.length);let n=i.args.map(o=>Dd(o,t,e));switch(i.op){case"add":return n[0]+n[1];case"subtract":return n[0]-n[1];case"multiply":return n[0]*n[1];case"divide":return n[0]/n[1];case"pow":return Math.pow(n[0],n[1]);case"sqrt":return Math.sqrt(n[0]);case"abs":return Math.abs(n[0]);case"sin":return Math.sin(n[0]);case"cos":return Math.cos(n[0]);case"tan":return Math.tan(n[0]);case"exp":return Math.exp(n[0]);case"log":return Math.log(n[0]);default:{let o=i.op;throw new Error(`Unsupported arithmetic op ${o}`)}}}default:{let n=i;throw new Error(`Unsupported expression node ${n.kind}`)}}}function Bw(i,t){let e=rf[i].arity;if(t!==e)throw new Error(`Arithmetic op '${i}' expects ${e} args, got ${t}`)}var zd=({inputs:i,output:t,target:e})=>{let{sourceValues:n}=i;if(!n.value)throw new Error(`${n} does not have CPU value`);let r=new t.ValueType(t.length*t.size);if(n.length===0)return{success:!1,error:new Error(`${n} is empty`)};for(let s=0;s<n.size;s++){let a=X(n,0)[s],c=s*t.size,l=c+1;r[c]=a,r[l]=a;for(let f=1;f<n.length;f++){let h=X(n,f)[s];h<r[c]&&(r[c]=h),h>r[l]&&(r[l]=h)}}return e.write(r),{success:!0,value:r}};var Nd=({inputs:i,output:t,target:e})=>Ti({func:(n,o)=>{let r=n.length/2,s=new Float64Array(o.buffer);for(let a=0;a<r;a++){let c=s[a];n[a]=Math.fround(c),n[a+r]=c-n[a]}return n},inputs:i,output:t,outputBuffer:e});var Bd=async({inputs:i,output:t,target:e})=>{let{ids:n,sourceValues:o}=i,r=n.value,s=o.value;if(!r)throw new Error(`${n} does not have CPU value`);if(!s)throw new Error(`${o} does not have CPU value`);let a=new t.ValueType(t.length*t.size),c=new Array(t.size).fill(0);for(let l=0;l<t.length;l++){let f=X(n,l),h=Number(f[0]),u=jw(h,o.length)?X(o,h):c;a.set(u,l*t.size)}return e.write(a),{success:!0,value:a}};function jw(i,t){return Number.isInteger(i)&&i>=0&&i<t}var jd=({inputs:i,output:t,target:e})=>Ti({func:(n,...o)=>{let r=0;for(let s of o)n.set(s,r),r+=s.length},inputs:i,output:t,outputBuffer:e});var Fd=({inputs:i,output:t,target:e})=>{let{x:n,y:o}=i,r=new t.ValueType(t.length);for(let s=0;s<t.length;s++){let a=X(n,s),c=X(o,s),l=0;for(let f=0;f<n.size;f++)l+=a[f]*c[f];r[s]=l}return e.write(r),{success:!0,value:r}};var Ud=({inputs:i,output:t,target:e})=>{let{x:n,y:o}=i,r=new t.ValueType(t.length);for(let s=0;s<t.length;s++){let a=X(n,s),c=X(o,s),l=1;for(let f=0;f<n.size;f++)if(a[f]!==c[f]){l=0;break}r[s]=l}return e.write(r),{success:!0,value:r}};var Vd=({inputs:i,output:t,target:e})=>{let{x:n}=i,o=new t.ValueType(t.length);for(let r=0;r<t.length;r++){let s=X(n,r),a=0;for(let c=0;c<n.size;c++)a+=s[c]*s[c];o[r]=Math.sqrt(a)}return e.write(o),{success:!0,value:o}};var Gd=async({inputs:i,output:t,target:e})=>{let{segments:n,vertexCount:o}=i,r=n.value;if(!r)throw new Error(`${n} does not have CPU value`);Fw(r,n,o);let s=new t.ValueType(t.length*t.size),a=0;for(let c=0;c<o;c++){for(;a+1<n.length&&r[Qc(n,a+1)]<=c;)a++;let l=r[Qc(n,a)],f=c*t.size;s[f]=a,s[f+1]=c-l}return e.write(s),{success:!0,value:s}};function Fw(i,t,e){if(t.length<1)throw new Error("segmentedMap segments must contain at least one segment start");let n=0;for(let o=0;o<t.length;o++){let r=i[Qc(t,o)];if(o===0&&r!==0)throw new Error(`segmentedMap segments must start at 0, got ${r}`);if(o>0&&r<n)throw new Error(`segmentedMap segments must be non-decreasing, got ${r} after ${n}`);n=r}if(n>e)throw new Error(`segmentedMap last segment start must be <= vertexCount, got ${n} > ${e}`)}function Qc(i,t){return i.offset/i.ValueType.BYTES_PER_ELEMENT+t*(i.stride/i.ValueType.BYTES_PER_ELEMENT)}var Wd=async({inputs:i,output:t,target:e})=>{let{condition:n,whenTrue:o,whenFalse:r}=i,s=new t.ValueType(t.length*t.size);for(let a=0;a<t.length;a++){let c=X(n,a),l=X(o,a),f=X(r,a);for(let h=0;h<t.size;h++){let u=tl(c,n.size,h);s[a*t.size+h]=u!==0?tl(l,o.size,h):tl(f,r.size,h)}}return e.write(s),{success:!0,value:s}};function tl(i,t,e){return e<t?i[e]:t===1?i[0]:0}var Yd=({inputs:i,output:t,target:e})=>{let n=new t.ValueType(t.length);for(let o=0;o<t.length;o++)n[o]=i.start+o*i.step;return e.write(n),{success:!0,value:n}};var qd=({inputs:i,output:t,target:e})=>{let{columns:n}=i;return Ti({func:(o,r)=>{for(let s=0;s<n.length;s++)o[s]=r[n[s]]},inputs:{x:i.x},output:t,outputBuffer:e})};var il=class{_modules={cpu:el};add(t,e){let n=this._modules[t];if(typeof e.then=="function"){let r=Promise.all([Promise.resolve(n||{}),e]).then(([s,a])=>({...s,...a}));return this._modules[t]=r,r.then(s=>{this._modules[t]=s}).catch(s=>{$s.error(`Failed to register ${t} backend: ${s}`)()}),r}if(n&&typeof n.then=="function"){let r=Promise.resolve(n).then(s=>({...s,...e})).then(s=>(this._modules[t]=s,s)).catch(s=>{throw $s.error(`Failed to register ${t} backend: ${s}`)(),s});return this._modules[t]=r,r}let o={...n||{},...e};return this._modules[t]=o,Promise.resolve(o)}async get(t,e){let n=this._modules[t];if(!n)if(t==="webgl")n=this.add("webgl",import("./chunk-46NLBG6R.js"));else if(t==="webgpu")n=this.add("webgpu",import("./chunk-5DYY6IUE.js"));else throw new Error(`${t} backend not registered`);let r=(await n)[e];if(typeof r!="function")throw new Error(`${t} backend does not implement ${e}`);return r}getSync(t,e){let n=this._modules[t];if(!n)throw new Error(`${t} backend not registered`);if(typeof n.then=="function")throw new Error(`${t} backend is not loaded yet`);let r=n[e];if(typeof r!="function")throw new Error(`${t} backend does not implement ${e}`);return r}clear(){this._modules={}}},Li=new il;var is=class{inputs;dependencies;constructor(t){this.inputs=t,this.dependencies=Array.from(t instanceof Array?t:Object.values(t)).filter(e=>e instanceof lt)}async execute(t,e){return await this._resolveDependencies(t),await this._executeWithHandler(await Li.get(this._getHandlerRegistry(t),this.name),e)}executeSync(t,e){this._resolveDependenciesSync(t);let n=this._executeWithHandler(Li.getSync(this._getHandlerRegistry(t),this.name),e);if(Uw(n))throw new Error(`${this.name} returned a Promise in executeSync()`);return n}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every(t=>!!t.value)}_getHandlerRegistry(t){return this.shouldExecuteOnCPU()?"cpu":t.type}async _resolveDependencies(t){for(let n of this.dependencies)await n.evaluate(t);if(this._getHandlerRegistry(t)==="cpu"||t.type==="null")for(let n of this.dependencies)await n.ensureCPUValue()}_resolveDependenciesSync(t){for(let n of this.dependencies)n.evaluateSync(t);if(this._getHandlerRegistry(t)==="cpu"||t.type==="null")for(let n of this.dependencies)n.ensureCPUValueSync()}_executeWithHandler(t,e){return t({device:e.device,inputs:this.inputs,output:this.output,target:e})}};function Uw(i){return typeof i?.then=="function"}function $d(...i){let t=Vw(i.map(e=>e.type));return t[0]!=="f"&&i.some(e=>e.normalized)&&(t="float32"),{isConstant:i.every(e=>e.isConstant),type:t,size:i.reduce((e,n)=>Math.max(e,n.size),0),length:i.reduce((e,n)=>Math.max(e,n.length),0)}}function Vw(i){let t=0,e=0;for(let n of i){if(n[0]==="f")return"float32";let o=n.endsWith("8")?8:n.endsWith("6")?16:32;n[0]==="u"?t=Math.max(t,o):e=Math.max(e,o)}return t&&!e?`uint${t}`:e&&t<32?`sint${Math.max(e,t*2)}`:"float32"}var nl=class extends is{name="interleave";output;constructor(t){super(t);let{isConstant:e,type:n,length:o}=$d(...t);this.output=new lt({isConstant:e,type:n,size:t.reduce((r,s)=>r+s.size,0),length:o,source:this})}toString(){return`_${this.inputs.join("_")}_`}};function ol(...i){if(i.length===0)throw new Error("interleave() requires at least one input");return i.length===1?Ko(i[0]):new nl(i.map(Ko)).output}function sl(i,t){let e=Ww(t);for(let n of e)n.evaluateSync(i);return Gw(e),t}function Gw(i){let t=new Set(i.flatMap(qw)),e=new Set;for(let n of i)ns(n,e);for(let n of e)n.evaluated&&!t.has(n.buffer)&&n.destroy()}function Ww(i){let t=new Set;return rl(i,t,new Set),Array.from(t)}function rl(i,t,e){if($w(i)){t.add(i);return}if(!(!i||typeof i!="object"||e.has(i))){if(e.add(i),Array.isArray(i)){for(let n of i)rl(n,t,e);return}if(Yw(i))for(let n of Object.values(i))rl(n,t,e)}}function Yw(i){let t=Object.getPrototypeOf(i);return t===Object.prototype||t===null}function ns(i,t){if(i instanceof Zn){for(let n of i.gpuDataEvaluators)ns(n,t);return}let e=i.source;if(e){if(e instanceof lt){t.has(e)||(t.add(e),ns(e,t));return}for(let n of e.dependencies)t.has(n)||(t.add(n),ns(n,t))}}function qw(i){return i instanceof lt?[i.buffer]:i.gpuVector.data.map(t=>t.buffer instanceof of?t.buffer.buffer:t.buffer)}function $w(i){return i instanceof lt||i instanceof Zn}var Xn=class{constructor(t,{id:e,isTransitionAttribute:n}){this.packedBuffers={},this.device=t,this.id=e,this.isTransitionAttribute=n,this.device.type==="webgpu"&&Li.add("webgpu",{interleave:sf})}hasGroups(t){return this.device.type==="webgpu"&&Object.values(t).some(e=>!!e.settings.bufferGroup)}finalize(){for(let t of Object.values(this.packedBuffers))t.packed.destroy();this.packedBuffers={}}getBufferLayouts(t,e){let n=this._getPackedGroups(t,e,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(t,n,e)}getBindings(t,e,n,o){let r=this._getPackedGroups(t,n,{requireValues:!0,excludeAttributes:o}),s={},a=new Set;for(let c of r.values()){let l=!this.packedBuffers[c.id]||c.attributes.some(f=>!!e[f.id]);s[c.id]=this._getPackedBuffer(c,l);for(let f of c.attributes)a.add(f.id)}return{bufferLayouts:this._getBufferLayouts(t,r,n).filter(c=>!o[c.name]&&!t[c.name]?.settings.isIndexed),buffers:s,groupedAttributeIds:a}}_getPackedGroups(t,e,{requireValues:n,excludeAttributes:o}){let r=new Map;for(let a of Object.values(t)){let c=a.settings.bufferGroup;if(!c)continue;let l=r.get(c)||[];l.push(a),r.set(c,l)}let s=new Map;for(let[a,c]of r){let l=this._getPackedGroup(a,c,e,n,o);l&&s.set(a,l)}return s}_getPackedGroup(t,e,n,o,r){if(e.length<2)return null;let s=e.map(d=>d.getBufferLayout(n)),a=s[0].stepMode,c=Math.max(1,e[0].numInstances),l=o&&e.every(d=>d.isConstant);for(let d=0;d<e.length;d++){let p=e[d],m=p.getAccessor(),g=m.size*m.bytesPerElement;if(r[p.id]||p.settings.isIndexed||p.settings.noAlloc||p.doublePrecision||this.isTransitionAttribute(p.id)||s[d].stepMode!==a||p.numInstances!==e[0].numInstances||(m.offset||0)!==0||(m.vertexOffset||0)!==0||Et(m)!==g||o&&(p.isConstant?!p.getConstantValue()||p.getConstantValue().byteLength<g:!ArrayBuffer.isView(p.value)||p.value.byteLength<c*g))return null}let f={},h=[],u=0;for(let d=0;d<e.length;d++){let p=e[d];u=Zd(u),f[p.id]=u;for(let m of s[d].attributes||[])h.push({...m,byteOffset:u+(m.byteOffset||0)});u+=Et(p.getAccessor())}return u=Zd(u),{id:t,attributes:e,byteStride:u,byteOffsets:f,rowCount:c,layout:{name:t,byteStride:l?0:u,stepMode:a,attributes:h}}}_getBufferLayouts(t,e,n){let o=[],r=new Set,s=new Set;for(let a of e.values())for(let c of a.attributes)s.add(c.id);for(let a of Object.values(t)){let c=a.settings.bufferGroup,l=c&&e.get(c);l&&s.has(a.id)?r.has(l.id)||(o.push(l.layout),r.add(l.id)):o.push(a.getBufferLayout(n))}return o}_getPackedBuffer(t,e){let n=JSON.stringify({byteStride:t.layout.byteStride,attributes:t.layout.attributes}),o=this.packedBuffers[t.id];if((!o||o.layoutKey!==n)&&(e=!0),e){o&&(o.packed.destroy(),delete this.packedBuffers[t.id]);let r=this._interleavePackedGroup(t);return this.packedBuffers[t.id]={packed:r,layoutKey:n},r.buffer}if(!o)throw new Error(`Attribute buffer group ${t.id} has no packed buffer`);return o.packed.buffer}_interleavePackedGroup(t){let e=t.attributes.map(o=>this._getInterleaveInput(t,o)),n=ol(...e);return sl(this.device,n),n}_getInterleaveInput(t,e){let n=Et(e.getAccessor()),o=t.byteOffsets[e.id];if(Hn(`${t.id}.${e.id} rowByteLength`,n),Hn(`${t.id}.${e.id} groupByteOffset`,o),e.isConstant){let c=e.getConstantValue();if(!c)throw new Error(`Attribute group ${t.id} is missing constant value ${e.id}`);return Hn(`${t.id}.${e.id} constant byteOffset`,c.byteOffset),new lt({id:e.id,type:"uint32",size:n/4,isConstant:!0,value:new Uint32Array(c.buffer,c.byteOffset,n/Uint32Array.BYTES_PER_ELEMENT)})}let r=e.getBuffer(),s=e.byteOffset,a=e.getAccessor().stride||n;if(Hn(`${t.id}.${e.id} byteOffset`,s),Hn(`${t.id}.${e.id} stride`,a),!r)throw new Error(`Attribute group ${t.id} cannot interleave missing buffer ${e.id}`);return new lt({id:e.id,type:"uint32",size:n/4,offset:s,stride:a,length:t.rowCount,buffer:r})}};function Zd(i){return Math.ceil(i/4)*4}function Hn(i,t){if(t%4!==0)throw new Error(`Attribute buffer groups require 32-bit alignment: ${i}=${t}`)}function al(i){let{source:t,target:e,start:n=0,size:o,getData:r}=i,s=i.end||e.length,a=t.length,c=s-n;if(a>c){e.set(t.subarray(0,c),n);return}if(e.set(t,n),!r)return;let l=a;for(;l<c;){let f=r(l,t);for(let h=0;h<o;h++)e[n+l]=f[h]||0,l++}}function Hd({source:i,target:t,size:e,getData:n,sourceStartIndices:o,targetStartIndices:r}){if(!o||!r)return al({source:i,target:t,size:e,getData:n}),t;let s=0,a=0,c=n&&((f,h)=>n(f+a,h)),l=Math.min(o.length,r.length);for(let f=1;f<l;f++){let h=o[f]*e,u=r[f]*e;al({source:i.subarray(s,h),target:t,start:a,end:u,size:e,getData:c}),s=h,a=u}return a<t.length&&al({source:[],target:t,start:a,size:e,getData:c}),t}function Xd(i){let{device:t,settings:e,value:n}=i,o=new qe(t,e);return o.setData({value:n instanceof Float64Array?new Float64Array(0):new Float32Array(0),normalized:e.normalized}),o}function os(i){switch(i){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw new Error(`No defined attribute type for size "${i}"`)}}function rs(i){switch(i){case 1:return"float32";case 2:return"float32x2";case 3:return"float32x3";case 4:return"float32x4";default:throw new Error("invalid type size")}}function ss(i){i.push(i.shift())}function Kd(i,t){let{settings:e,value:n,size:o}=i,r=i.isDoublePrecisionBuffer?2:1,s=0,{shaderAttributes:a}=i.settings;if(a)for(let c of Object.values(a))s=Math.max(s,c.vertexOffset??0);return(e.noAlloc?n.length:(t+s)*o)*r}function as({device:i,source:t,target:e}){return(!e||e.byteLength<t.byteLength)&&(e?.destroy(),e=i.createBuffer({byteLength:t.byteLength,usage:t.usage})),e}function cs({device:i,buffer:t,attribute:e,fromLength:n,toLength:o,fromStartIndices:r,getData:s=a=>a}){let a=e.isDoublePrecisionBuffer?2:1,c=e.size*a,l=e.byteOffset,f=e.settings.bytesPerElement<4?l/e.settings.bytesPerElement*4:l,h=e.startIndices,u=r&&h,d=e.isConstant;if(!u&&t&&n>=o)return t;let p=e.value instanceof Float64Array?Float32Array:e.value.constructor,m=d?e.value:new p(e.getBuffer().readSyncWebGL(l,o*p.BYTES_PER_ELEMENT).buffer);if(e.settings.normalized&&!d){let y=s;s=(v,P)=>e.normalizeConstant(y(v,P))}let g=d?(y,v)=>s(m,v):(y,v)=>s(m.subarray(y,y+c),v),x=t?new Float32Array(t.readSyncWebGL(f,n*4).buffer):new Float32Array(0),_=new Float32Array(o);return Hd({source:x,target:_,sourceStartIndices:r,targetStartIndices:h,size:c,getData:g}),(!t||t.byteLength<_.byteLength+f)&&(t?.destroy(),t=i.createBuffer({byteLength:_.byteLength+f,usage:35050})),t.write(_,f),t}var Ai=class{constructor({device:t,attribute:e,timeline:n}){this.buffers=[],this.currentLength=0,this.device=t,this.transition=new Nt(n),this.attribute=e,this.attributeInTransition=Xd(e),this.currentStartIndices=e.startIndices}get inProgress(){return this.transition.inProgress}start(t,e,n=1/0){this.settings=t,this.currentStartIndices=this.attribute.startIndices,this.currentLength=Kd(this.attribute,e),this.transition.start({...t,duration:n})}update(){let t=this.transition.update();return t&&this.onUpdate(),t}setBuffer(t){let{stride:e}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:t,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:e})}cancel(){this.transition.cancel()}delete(){this.cancel();for(let t of this.buffers)t.destroy();this.buffers.length=0}};var Kn=class extends Ai{constructor({device:t,attribute:e,timeline:n}){super({device:t,attribute:e,timeline:n}),this.type="interpolation",this.hasUpdated=!1,this.transform=Kw(t,e)}start(t,e){let n=this.currentLength,o=this.currentStartIndices;if(super.start(t,e,t.duration),t.duration<=0){this.transition.cancel();return}let{buffers:r,attribute:s}=this;this.hasUpdated&&ss(r),this.hasUpdated=!1,r[0]=cs({device:this.device,buffer:r[0],attribute:s,fromLength:n,toLength:this.currentLength,fromStartIndices:o,getData:t.enter}),r[1]=as({device:this.device,source:r[0],target:r[1]}),this.setBuffer(r[1]);let{transform:a}=this,c=a.model,l=Math.floor(this.currentLength/s.size);Qd(s)&&(l/=2),c.setVertexCount(l),s.isConstant?(c.setAttributes({aFrom:r[0]}),c.setConstantAttributes({aTo:s.value})):c.setAttributes({aFrom:r[0],aTo:s.getBuffer()}),a.transformFeedback.setBuffers({vCurrent:r[1]})}onUpdate(){let{duration:t,easing:e}=this.settings,{time:n}=this.transition,o=n/t;e&&(o=e(o));let{model:r}=this.transform,s={time:o};r.shaderInputs.setProps({interpolation:s}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}},Zw=`layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,Jd={name:"interpolation",vs:Zw,uniformTypes:{time:"f32"}},Hw=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,Xw=`#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function Qd(i){return i.isDoublePrecisionBuffer}function Kw(i,t){let e=t.size,n=os(e),o=rs(e),r=t.getBufferLayout();return Qd(t)?new Gi(i,{vs:Xw,bufferLayout:[{name:"aFrom",byteStride:8*e,attributes:[{attribute:"aFrom",format:o,byteOffset:0},{attribute:"aFrom64Low",format:o,byteOffset:4*e}]},{name:"aTo",byteStride:8*e,attributes:[{attribute:"aTo",format:o,byteOffset:0},{attribute:"aTo64Low",format:o,byteOffset:4*e}]}],modules:[ef,Jd],defines:{ATTRIBUTE_TYPE:n,ATTRIBUTE_SIZE:e},moduleSettings:{},varyings:["vCurrent","vCurrent64Low"],bufferMode:35980,disableWarnings:!0}):new Gi(i,{vs:Hw,bufferLayout:[{name:"aFrom",format:o},{name:"aTo",format:r.attributes[0].format}],modules:[Jd],defines:{ATTRIBUTE_TYPE:n},varyings:["vCurrent"],disableWarnings:!0})}var Jn=class extends Ai{constructor({device:t,attribute:e,timeline:n}){super({device:t,attribute:e,timeline:n}),this.type="spring",this.texture=nb(t),this.framebuffer=ob(t,this.texture),this.transform=ib(t,e)}start(t,e){let n=this.currentLength,o=this.currentStartIndices;super.start(t,e);let{buffers:r,attribute:s}=this;for(let c=0;c<2;c++)r[c]=cs({device:this.device,buffer:r[c],attribute:s,fromLength:n,toLength:this.currentLength,fromStartIndices:o,getData:t.enter});r[2]=as({device:this.device,source:r[0],target:r[2]}),this.setBuffer(r[1]);let{model:a}=this.transform;a.setVertexCount(Math.floor(this.currentLength/s.size)),s.isConstant?a.setConstantAttributes({aTo:s.value}):a.setAttributes({aTo:s.getBuffer()})}onUpdate(){let{buffers:t,transform:e,framebuffer:n,transition:o}=this,r=this.settings;e.model.setAttributes({aPrev:t[0],aCur:t[1]}),e.transformFeedback.setBuffers({vNext:t[2]});let s={stiffness:r.stiffness,damping:r.damping};e.model.shaderInputs.setProps({spring:s}),e.run({framebuffer:n,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),ss(t),this.setBuffer(t[1]),this.device.readPixelsToArrayWebGL(n)[0]>0||o.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}},Jw=`layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,Qw={name:"spring",vs:Jw,uniformTypes:{damping:"f32",stiffness:"f32"}},tb=`#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,eb=`#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`;function ib(i,t){let e=os(t.size),n=rs(t.size);return new Gi(i,{vs:tb,fs:eb,bufferLayout:[{name:"aPrev",format:n},{name:"aCur",format:n},{name:"aTo",format:t.getBufferLayout().attributes[0].format}],varyings:["vNext"],modules:[Qw],defines:{ATTRIBUTE_TYPE:e},parameters:{depthCompare:"always",blendColorOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}})}function nb(i){return i.createTexture({data:new Uint8Array(4),format:"rgba8unorm",width:1,height:1})}function ob(i,t){return i.createFramebuffer({id:"spring-transition-is-transitioning-framebuffer",width:1,height:1,colorAttachments:[t]})}var rb={interpolation:Kn,spring:Jn},Qn=class{constructor(t,{id:e,timeline:n}){if(!t)throw new Error("AttributeTransitionManager is constructed without device");this.id=e,this.device=t,this.timeline=n,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(let t in this.transitions)this._removeTransition(t)}update({attributes:t,transitions:e,numInstances:n}){this.numInstances=n||1;for(let o in t){let r=t[o],s=r.getTransitionSetting(e);s&&this._updateAttribute(o,r,s)}for(let o in this.transitions){let r=t[o];(!r||!r.getTransitionSetting(e))&&this._removeTransition(o)}}hasAttribute(t){let e=this.transitions[t];return e&&e.inProgress}getAttributes(){let t={};for(let e in this.transitions){let n=this.transitions[e];n.inProgress&&(t[e]=n.attributeInTransition)}return t}run(){if(this.numInstances===0)return!1;for(let e in this.transitions)this.transitions[e].update()&&(this.needsRedraw=!0);let t=this.needsRedraw;return this.needsRedraw=!1,t}_removeTransition(t){this.transitions[t].delete(),delete this.transitions[t]}_updateAttribute(t,e,n){let o=this.transitions[t],r=!o||o.type!==n.type;if(r){o&&this._removeTransition(t);let s=rb[n.type];s?this.transitions[t]=new s({attribute:e,timeline:this.timeline,device:this.device}):(L.error(`unsupported transition type '${n.type}'`)(),r=!1)}(r||e.needsRedraw())&&(this.needsRedraw=!0,this.transitions[t].start(n,this.numInstances))}};var tp="attributeManager.invalidate",sb="attributeManager.updateStart",ab="attributeManager.updateEnd",cb="attribute.updateStart",lb="attribute.allocate",fb="attribute.updateEnd",to=class{constructor(t,{id:e="attribute-manager",stats:n,timeline:o}={}){this.mergeBoundsMemoized=$t(sd),this.id=e,this.device=t,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=n,this.attributeTransitionManager=new Qn(t,{id:`${e}-transitions`,timeline:o}),this.attributeBufferGroups=t.type==="webgpu"?new Xn(t,{id:e,isTransitionAttribute:r=>this.attributeTransitionManager.hasAttribute(r)}):null,Object.seal(this)}finalize(){this.attributeBufferGroups?.finalize();for(let t in this.attributes)this.attributes[t].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(t={clearRedrawFlags:!1}){let e=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!t.clearRedrawFlags,e&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(t){this._add(t)}addInstanced(t){this._add(t,{stepMode:"instance"})}remove(t){for(let e of t)this.attributes[e]!==void 0&&(this.attributes[e].delete(),delete this.attributes[e])}invalidate(t,e){let n=this._invalidateTrigger(t,e);q(tp,this,t,n)}invalidateAll(t){for(let e in this.attributes)this.attributes[e].setNeedsUpdate(e,t);q(tp,this,"all")}update({data:t,numInstances:e,startIndices:n=null,transitions:o,props:r={},buffers:s={},context:a={}}){let c=!1;q(sb,this),this.stats&&this.stats.get("Update Attributes").timeStart();for(let l in this.attributes){let f=this.attributes[l],h=f.settings.accessor;f.startIndices=n,f.numInstances=e,r[l]&&L.removed(`props.${l}`,`data.attributes.${l}`)(),f.setExternalBuffer(s[l])||f.setBinaryValue(typeof h=="string"?s[h]:void 0,t.startIndices)||typeof h=="string"&&!s[h]&&f.setConstantValue(a,r[h])||f.needsUpdate()&&(c=!0,this._updateAttribute({attribute:f,numInstances:e,data:t,props:r,context:a})),this.needsRedraw=this.needsRedraw||f.needsRedraw()}c&&q(ab,this,e),this.stats&&(this.stats.get("Update Attributes").timeEnd(),c&&this.stats.get("Attributes updated").incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:e,transitions:o})}updateTransition(){let{attributeTransitionManager:t}=this,e=t.run();return this.needsRedraw=this.needsRedraw||e,e}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getBounds(t){let e=t.map(n=>this.attributes[n]?.getBounds());return this.mergeBoundsMemoized(e)}getChangedAttributes(t={clearChangedFlags:!1}){let{attributes:e,attributeTransitionManager:n}=this,o={...n.getAttributes()};for(let r in e){let s=e[r];s.needsRedraw(t)&&!n.hasAttribute(r)&&(o[r]=s)}return o}getBufferLayouts(t){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),t):Object.values(this.getAttributes()).map(e=>e.getBufferLayout(t))}hasBufferGroups(){return!!this.attributeBufferGroups?.hasGroups(this.attributes)}getBufferGroupBindings(t,e,n={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),t,e,n):{bufferLayouts:this.getBufferLayouts(e),buffers:{},groupedAttributeIds:new Set}}_add(t,e){for(let n in t){let o=t[n],r={...o,id:n,size:o.isIndexed&&1||o.size||1,...e};this.attributes[n]=new qe(this.device,r)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){let t={};for(let e in this.attributes)this.attributes[e].getUpdateTriggers().forEach(o=>{t[o]||(t[o]=[]),t[o].push(e)});this.updateTriggers=t}_invalidateTrigger(t,e){let{attributes:n,updateTriggers:o}=this,r=o[t];return r&&r.forEach(s=>{let a=n[s];a&&a.setNeedsUpdate(a.id,e)}),r}_updateAttribute(t){let{attribute:e,numInstances:n}=t;if(q(cb,e),e.constant){e.setConstantValue(t.context,e.value);return}e.allocate(n)&&q(lb,e,n),e.updateBuffer(t)&&(this.needsRedraw=!0,q(fb,e,n))}};var eo=class extends Nt{get value(){return this._value}_onUpdate(){let{time:t,settings:{fromValue:e,toValue:n,duration:o,easing:r}}=this,s=r(t/o);this._value=Pt(e,n,s)}};var ep=1e-5;function ip(i,t,e,n,o){let r=t-i,a=(e-t)*o,c=-r*n;return a+c+r+t}function hb(i,t,e,n,o){if(Array.isArray(e)){let r=[];for(let s=0;s<e.length;s++)r[s]=ip(i[s],t[s],e[s],n,o);return r}return ip(i,t,e,n,o)}function np(i,t){if(Array.isArray(i)){let e=0;for(let n=0;n<i.length;n++){let o=i[n]-t[n];e+=o*o}return Math.sqrt(e)}return Math.abs(i-t)}var io=class extends Nt{get value(){return this._currValue}_onUpdate(){let{fromValue:t,toValue:e,damping:n,stiffness:o}=this.settings,{_prevValue:r=t,_currValue:s=t}=this,a=hb(r,s,e,n,o),c=np(a,e),l=np(a,s);c<ep&&l<ep&&(a=e,this.end()),this._prevValue=s,this._currValue=a}};var ub={interpolation:eo,spring:io},no=class{constructor(t){this.transitions=new Map,this.timeline=t}get active(){return this.transitions.size>0}add(t,e,n,o){let{transitions:r}=this;if(r.has(t)){let c=r.get(t),{value:l=c.settings.fromValue}=c;e=l,this.remove(t)}if(o=es(o),!o)return;let s=ub[o.type];if(!s){L.error(`unsupported transition type '${o.type}'`)();return}let a=new s(this.timeline);a.start({...o,fromValue:e,toValue:n}),r.set(t,a)}remove(t){let{transitions:e}=this;e.has(t)&&(e.get(t).cancel(),e.delete(t))}update(){let t={};for(let[e,n]of this.transitions)n.update(),t[e]=n.value,n.inProgress||this.remove(e);return t}clear(){for(let t of this.transitions.keys())this.remove(t)}};function rp(i){let t=i[St];for(let e in t){let n=t[e],{validate:o}=n;if(o&&!o(i[e],n))throw new Error(`Invalid prop ${e}: ${i[e]}`)}}function sp(i,t){let e=ap({newProps:i,oldProps:t,propTypes:i[St],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),n=pb(i,t),o=!1;return n||(o=gb(i,t)),{dataChanged:n,propsChanged:e,updateTriggersChanged:o,extensionsChanged:mb(i,t),transitionsChanged:db(i,t)}}function db(i,t){if(!i.transitions)return!1;let e={},n=i[St],o=!1;for(let r in i.transitions){let s=n[r],a=s&&s.type;(a==="number"||a==="color"||a==="array")&&cl(i[r],t[r],s)&&(e[r]=!0,o=!0)}return o?e:!1}function ap({newProps:i,oldProps:t,ignoreProps:e={},propTypes:n={},triggerName:o="props"}){if(t===i)return!1;if(typeof i!="object"||i===null)return`${o} changed shallowly`;if(typeof t!="object"||t===null)return`${o} changed shallowly`;for(let r of Object.keys(i))if(!(r in e)){if(!(r in t))return`${o}.${r} added`;let s=cl(i[r],t[r],n[r]);if(s)return`${o}.${r} ${s}`}for(let r of Object.keys(t))if(!(r in e)){if(!(r in i))return`${o}.${r} dropped`;if(!Object.hasOwnProperty.call(i,r)){let s=cl(i[r],t[r],n[r]);if(s)return`${o}.${r} ${s}`}}return!1}function cl(i,t,e){let n=e&&e.equal;return n&&!n(i,t,e)||!n&&(n=i&&t&&i.equals,n&&!n.call(i,t))?"changed deeply":!n&&t!==i?"changed shallowly":null}function pb(i,t){if(t===null)return"oldProps is null, initial diff";let e=!1,{dataComparator:n,_dataDiff:o}=i;return n?n(i.data,t.data)||(e="Data comparator detected a change"):i.data!==t.data&&(e="A new data container was supplied"),e&&o&&(e=o(i.data,t.data)||e),e}function gb(i,t){if(t===null)return{all:!0};if("all"in i.updateTriggers&&op(i,t,"all"))return{all:!0};let e={},n=!1;for(let o in i.updateTriggers)o!=="all"&&op(i,t,o)&&(e[o]=!0,n=!0);return n?e:!1}function mb(i,t){if(t===null)return!0;let e=t.extensions,{extensions:n}=i;if(n===e)return!1;if(!e||!n||n.length!==e.length)return!0;for(let o=0;o<n.length;o++)if(!n[o].equals(e[o]))return!0;return!1}function op(i,t,e){let n=i.updateTriggers[e];n=n??{};let o=t.updateTriggers[e];return o=o??{},ap({oldProps:o,newProps:n,triggerName:e})}var yb="count(): argument not an object",xb="count(): argument not a container";function cp(i){if(!_b(i))throw new Error(yb);if(typeof i.count=="function")return i.count();if(Number.isFinite(i.size))return i.size;if(Number.isFinite(i.length))return i.length;if(vb(i))return Object.keys(i).length;throw new Error(xb)}function vb(i){return i!==null&&typeof i=="object"&&i.constructor===Object}function _b(i){return i!==null&&typeof i=="object"}function ll(i,t){if(!t)return i;let e={...i,...t};if("defines"in t&&(e.defines={...i.defines,...t.defines}),"modules"in t&&(e.modules=(i.modules||[]).concat(t.modules),t.modules.some(n=>n.name==="project64"))){let n=e.modules.findIndex(o=>o.name==="project32");n>=0&&e.modules.splice(n,1)}if("inject"in t)if(!i.inject)e.inject=t.inject;else{let n={...i.inject};for(let o in t.inject)n[o]=(n[o]||"")+t.inject[o];e.inject=n}return e}var Pb={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},fl={};function lp(i,t,e,n){if(e instanceof he)return e;e.constructor&&e.constructor.name!=="Object"&&(e={data:e});let o=null;e.compressed&&(o={minFilter:"linear",mipmapFilter:e.data.length>1?"nearest":"linear"});let{width:r,height:s}=e.data,a=t.createTexture({...e,sampler:{...Pb,...o,...n},mipLevels:t.getMipLevelCount(r,s)});return t.type==="webgl"?a.generateMipmapsWebGL():t.type==="webgpu"&&t.generateMipmapsWebGPU(a),fl[a.id]=i,a}function fp(i,t){!t||!(t instanceof he)||fl[t.id]===i&&(t.delete(),delete fl[t.id])}var wb={boolean:{validate(i,t){return!0},equal(i,t,e){return!!i==!!t}},number:{validate(i,t){return Number.isFinite(i)&&(!("max"in t)||i<=t.max)&&(!("min"in t)||i>=t.min)}},color:{validate(i,t){return t.optional&&!i||hl(i)&&(i.length===3||i.length===4)},equal(i,t,e){return $(i,t,1)}},accessor:{validate(i,t){let e=ls(i);return e==="function"||e===ls(t.value)},equal(i,t,e){return typeof t=="function"?!0:$(i,t,1)}},array:{validate(i,t){return t.optional&&!i||hl(i)},equal(i,t,e){let{compare:n}=e,o=Number.isInteger(n)?n:n?1:0;return n?$(i,t,o):i===t}},object:{equal(i,t,e){if(e.ignore)return!0;let{compare:n}=e,o=Number.isInteger(n)?n:n?1:0;return n?$(i,t,o):i===t}},function:{validate(i,t){return t.optional&&!i||typeof i=="function"},equal(i,t,e){return!e.compare&&e.ignore!==!1||i===t}},data:{transform:(i,t,e)=>{if(!i)return i;let{dataTransform:n}=e.props;return n?n(i):typeof i.shape=="string"&&i.shape.endsWith("-table")&&Array.isArray(i.data)?i.data:i}},image:{transform:(i,t,e)=>{let n=e.context;return!n||!n.device?null:lp(e.id,n.device,i,{...t.parameters,...e.props.textureParameters})},release:(i,t,e)=>{fp(e.id,i)}}};function hp(i){let t={},e={},n={};for(let[o,r]of Object.entries(i)){let s=r?.deprecatedFor;if(s)n[o]=Array.isArray(s)?s:[s];else{let a=bb(o,r);t[o]=a,e[o]=a.value}}return{propTypes:t,defaultProps:e,deprecatedProps:n}}function bb(i,t){switch(ls(t)){case"object":return oo(i,t);case"array":return oo(i,{type:"array",value:t,compare:!1});case"boolean":return oo(i,{type:"boolean",value:t});case"number":return oo(i,{type:"number",value:t});case"function":return oo(i,{type:"function",value:t,compare:!0});default:return{name:i,type:"unknown",value:t}}}function oo(i,t){return"type"in t?{name:i,...wb[t.type],...t}:"value"in t?{name:i,type:ls(t.value),...t}:{name:i,type:"object",value:t}}function hl(i){return Array.isArray(i)||ArrayBuffer.isView(i)}function ls(i){return hl(i)?"array":i===null?"null":typeof i}function up(i,t){let e;for(let r=t.length-1;r>=0;r--){let s=t[r];"extensions"in s&&(e=s.extensions)}let n=ul(i.constructor,e),o=Object.create(n);o[Mi]=i,o[Zt]={},o[zt]={};for(let r=0;r<t.length;++r){let s=t[r];for(let a in s)o[a]=s[a]}return Object.freeze(o),o}var Cb="_mergedDefaultProps";function ul(i,t){if(!(i instanceof fs.constructor))return{};let e=Cb;if(t)for(let o of t){let r=o.constructor;r&&(e+=`:${r.extensionName||r.name}`)}let n=dp(i,e);return n||(i[e]=Mb(i,t||[]))}function Mb(i,t){if(!i.prototype)return null;let n=Object.getPrototypeOf(i),o=ul(n),r=dp(i,"defaultProps")||{},s=hp(r),a=Object.assign(Object.create(null),o,s.defaultProps),c=Object.assign(Object.create(null),o?.[St],s.propTypes),l=Object.assign(Object.create(null),o?.[qr],s.deprecatedProps);for(let f of t){let h=ul(f.constructor);h&&(Object.assign(a,h),Object.assign(c,h[St]),Object.assign(l,h[qr]))}return Sb(a,i),Tb(a,c),Eb(a,l),a[St]=c,a[qr]=l,t.length===0&&!dl(i,"_propTypes")&&(i._propTypes=c),a}function Sb(i,t){let e=Ab(t);Object.defineProperties(i,{id:{writable:!0,value:e}})}function Eb(i,t){for(let e in t)Object.defineProperty(i,e,{enumerable:!1,set(n){let o=`${this.id}: ${e}`;for(let r of t[e])dl(this,r)||(this[r]=n);L.deprecated(o,t[e].join("/"))()}})}function Tb(i,t){let e={},n={};for(let o in t){let r=t[o],{name:s,value:a}=r;r.async&&(e[s]=a,n[s]=Lb(s))}i[ne]=e,i[Zt]={},Object.defineProperties(i,n)}function Lb(i){return{enumerable:!0,set(t){typeof t=="string"||t instanceof Promise||Qr(t)?this[Zt][i]=t:this[zt][i]=t},get(){if(this[zt]){if(i in this[zt])return this[zt][i]||this[ne][i];if(i in this[Zt]){let t=this[Mi]&&this[Mi].internalState;if(t&&t.hasAsyncProp(i))return t.getAsyncProp(i)||this[ne][i]}}return this[ne][i]}}}function dl(i,t){return Object.prototype.hasOwnProperty.call(i,t)}function dp(i,t){return dl(i,t)&&i[t]}function Ab(i){let t=i.componentName;return t||L.warn(`${i.name}.componentName not specified`)(),t||i.name}var Ib=0,ro=class{constructor(...t){this.props=up(this,t),this.id=this.props.id,this.count=Ib++}clone(t){let{props:e}=this,n={};for(let o in e[ne])o in e[zt]?n[o]=e[zt][o]:o in e[Zt]&&(n[o]=e[Zt][o]);return new this.constructor({...e,...n,...t})}};ro.componentName="Component";ro.defaultProps={};var fs=ro;var Ob=Object.freeze({}),so=class{constructor(t){this.component=t,this.asyncProps={},this.onAsyncPropUpdated=()=>{},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(let t in this.asyncProps){let e=this.asyncProps[t];e&&e.type&&e.type.release&&e.type.release(e.resolvedValue,e.type,this.component)}this.asyncProps={},this.component=null,this.resetOldProps()}getOldProps(){return this.oldAsyncProps||this.oldProps||Ob}resetOldProps(){this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(t){return t in this.asyncProps}getAsyncProp(t){let e=this.asyncProps[t];return e&&e.resolvedValue}isAsyncPropLoading(t){if(t){let e=this.asyncProps[t];return!!(e&&e.pendingLoadCount>0&&e.pendingLoadCount!==e.resolvedLoadCount)}for(let e in this.asyncProps)if(this.isAsyncPropLoading(e))return!0;return!1}reloadAsyncProp(t,e){this._watchPromise(t,Promise.resolve(e))}setAsyncProps(t){this.component=t[Mi]||this.component;let e=t[zt]||{},n=t[Zt]||t,o=t[ne]||{};for(let r in e){let s=e[r];this._createAsyncPropData(r,o[r]),this._updateAsyncProp(r,s),e[r]=this.getAsyncProp(r)}for(let r in n){let s=n[r];this._createAsyncPropData(r,o[r]),this._updateAsyncProp(r,s)}}_fetch(t,e){return null}_onResolve(t,e){}_onError(t,e){}_updateAsyncProp(t,e){if(this._didAsyncInputValueChange(t,e)){if(typeof e=="string"&&(e=this._fetch(t,e)),e instanceof Promise){this._watchPromise(t,e);return}if(Qr(e)){this._resolveAsyncIterable(t,e);return}this._setPropValue(t,e)}}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps){this.oldAsyncProps=Object.create(this.oldProps);for(let t in this.asyncProps)Object.defineProperty(this.oldAsyncProps,t,{enumerable:!0,value:this.oldProps[t]})}}_didAsyncInputValueChange(t,e){let n=this.asyncProps[t];return e===n.resolvedValue||e===n.lastValue?!1:(n.lastValue=e,!0)}_setPropValue(t,e){this._freezeAsyncOldProps();let n=this.asyncProps[t];n&&(e=this._postProcessValue(n,e),n.resolvedValue=e,n.pendingLoadCount++,n.resolvedLoadCount=n.pendingLoadCount)}_setAsyncPropValue(t,e,n){let o=this.asyncProps[t];o&&n>=o.resolvedLoadCount&&e!==void 0&&(this._freezeAsyncOldProps(),o.resolvedValue=e,o.resolvedLoadCount=n,this.onAsyncPropUpdated(t,e))}_watchPromise(t,e){let n=this.asyncProps[t];if(n){n.pendingLoadCount++;let o=n.pendingLoadCount;e.then(r=>{this.component&&(o<n.resolvedLoadCount||(r=this._postProcessValue(n,r),this._setAsyncPropValue(t,r,o),this._onResolve(t,r)))}).catch(r=>{this._onError(t,r)})}}async _resolveAsyncIterable(t,e){if(t!=="data"){this._setPropValue(t,e);return}let n=this.asyncProps[t];if(!n)return;n.pendingLoadCount++;let o=n.pendingLoadCount,r=[],s=0;for await(let a of e){if(!this.component)return;let{dataTransform:c}=this.component.props;c?r=c(a,r):r=r.concat(a),Object.defineProperty(r,"__diff",{enumerable:!1,value:[{startRow:s,endRow:r.length}]}),s=r.length,this._setAsyncPropValue(t,r,o)}this._onResolve(t,r)}_postProcessValue(t,e){let n=t.type;return n&&this.component&&(n.release&&n.release(t.resolvedValue,n,this.component),n.transform)?n.transform(e,n,this.component):e}_createAsyncPropData(t,e){if(!this.asyncProps[t]){let o=this.component&&this.component.props[St];this.asyncProps[t]={type:o&&o[t],lastValue:null,resolvedValue:e,pendingLoadCount:0,resolvedLoadCount:0}}}};var ao=class extends so{constructor({attributeManager:t,layer:e}){super(e),this.attributeManager=t,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}_fetch(t,e){let n=this.layer,o=n?.props.fetch;return o?o(e,{propName:t,layer:n}):super._fetch(t,e)}_onResolve(t,e){let n=this.layer;if(n){let o=n.props.onDataLoad;t==="data"&&o&&o(e,{propName:t,layer:n})}}_onError(t,e){let n=this.layer;n&&n.raiseError(e,`loading ${t} of ${this.layer}`)}};var Rb="layer.changeFlag",kb="layer.initialize",Db="layer.update",zb="layer.finalize",Nb="layer.matched",pp=2**24-1,Bb=Object.freeze([]),jb=$t(({oldViewport:i,viewport:t})=>i.equals(t)),Tt=new Uint8ClampedArray(0);function gp(i){return i.rowIndexes||i.pickingColors||i.instancePickingColors}function pl(i){return i.rowIndexes}function gl(i){return i.pickingColors||i.instancePickingColors}var Fb={data:{type:"data",value:Bb,async:!0},dataComparator:{type:"function",value:null,optional:!0},_dataDiff:{type:"function",value:i=>i&&i.__diff,optional:!0},dataTransform:{type:"function",value:null,optional:!0},onDataLoad:{type:"function",value:null,optional:!0},onError:{type:"function",value:null,optional:!0},fetch:{type:"function",value:(i,{propName:t,layer:e,loaders:n,loadOptions:o,signal:r})=>{let{resourceManager:s}=e.context;o=o||e.getLoadOptions(),n=n||e.props.loaders,r&&(o={...o,core:{...o?.core,fetch:{...o?.core?.fetch,signal:r}}});let a=s.contains(i);return!a&&!o&&(s.add({resourceId:i,data:ge(i,n),persistent:!1}),a=!0),a?s.subscribe({resourceId:i,onChange:c=>e.internalState?.reloadAsyncProp(t,c),consumerId:e.id,requestId:t}):ge(i,n,o)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:"number",min:0,max:1,value:1},operation:"draw",onHover:{type:"function",value:null,optional:!0},onClick:{type:"function",value:null,optional:!0},onDragStart:{type:"function",value:null,optional:!0},onDrag:{type:"function",value:null,optional:!0},onDragEnd:{type:"function",value:null,optional:!0},coordinateSystem:"default",coordinateOrigin:{type:"array",value:[0,0,0],compare:!0},modelMatrix:{type:"array",value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:"XYZ",colorFormat:"RGBA",parameters:{type:"object",value:{},optional:!0,compare:2},loadOptions:{type:"object",value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:"array",value:[],optional:!0,ignore:!0},getPolygonOffset:{type:"function",value:({layerIndex:i})=>[0,-i*100]},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:"accessor",value:[0,0,128,128]}},co=class extends fs{constructor(){super(...arguments),this.internalState=null,this.lifecycle=Pe.NO_STATE,this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,"layerName")?this.layerName:""}get root(){let t=this;for(;t.parent;)t=t.parent;return t}toString(){return`${this.constructor.layerName||this.constructor.name}({id: '${this.props.id}'})`}project(t){z(this.internalState);let e=this.internalState.viewport||this.context.viewport,n=Yr(t,{viewport:e,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem}),[o,r,s]=_e(n,e.pixelProjectionMatrix);return t.length===2?[o,r]:[o,r,s]}unproject(t){return z(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(t)}projectPosition(t,e){z(this.internalState);let n=this.internalState.viewport||this.context.viewport;return ld(t,{viewport:n,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem,...e})}get isComposite(){return!1}get isDrawable(){return!0}setState(t){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,t),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return this.internalState?!this.internalState.isAsyncPropLoading():!1}get wrapLongitude(){return this.props.wrapLongitude}isPickable(){return this.props.pickable&&this.props.visible}getModels(){let t=this.state;return t&&(t.models||t.model&&[t.model])||[]}setShaderModuleProps(...t){for(let e of this.getModels())e.shaderInputs.setProps(...t)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}getLoadOptions(){return this.props.loadOptions}use64bitPositions(){let{coordinateSystem:t}=this.props;return t==="default"||t==="lnglat"||t==="cartesian"}onHover(t,e){return this.props.onHover&&this.props.onHover(t,e)||!1}onClick(t,e){return this.props.onClick&&this.props.onClick(t,e)||!1}nullPickingColor(){return[0,0,0]}encodePickingColor(t,e=[]){return e[0]=t+1&255,e[1]=t+1>>8&255,e[2]=t+1>>8>>8&255,e}decodePickingColor(t){z(t instanceof Uint8Array);let[e,n,o]=t;return e+n*256+o*65536-1}getNumInstances(){return Number.isFinite(this.props.numInstances)?this.props.numInstances:this.state&&this.state.numInstances!==void 0?this.state.numInstances:cp(this.props.data)}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){return this.getAttributeManager()?.getBounds(["positions","instancePositions"])}getShaders(t){t=ll(t,{disableWarnings:!0,modules:this.context.defaultShaderModules});for(let e of this.props.extensions)t=ll(t,e.getShaders.call(this,e));return t}shouldUpdateState(t){return t.changeFlags.propsOrDataChanged}updateState(t){let e=this.getAttributeManager(),{dataChanged:n}=t.changeFlags;if(n&&e)if(Array.isArray(n))for(let o of n)e.invalidateAll(o);else e.invalidateAll();if(e){let{props:o}=t,r=this.internalState.hasPickingBuffer,s=Number.isInteger(o.highlightedObjectIndex)||!!o.pickable||o.extensions.some(a=>a.getNeedsPickingBuffer.call(this,a));if(r!==s){this.internalState.hasPickingBuffer=s;let a=gp(e.attributes);a&&(s&&a.constant&&(a.constant=!1,e.invalidate(a.id)),!a.value&&!s&&(a.constant=!0,a.value=pl(e.attributes)?[Pn]:[0,0,0]))}}}finalizeState(t){for(let n of this.getModels())n.destroy();let e=this.getAttributeManager();e&&e.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(t){for(let e of this.getModels())e.draw(t.renderPass)}getPickingInfo({info:t,mode:e,sourceLayer:n}){let{index:o}=t;return o>=0&&Array.isArray(this.props.data)&&(t.object=this.props.data[o]),t}raiseError(t,e){e&&(t=new Error(`${e}: ${t.message}`,{cause:t})),this.props.onError?.(t)||this.context?.onError?.(t,this)}getNeedsRedraw(t={clearRedrawFlags:!1}){return this._getNeedsRedraw(t)}needsUpdate(){return this.internalState?this.internalState.needsUpdate||this.hasUniformTransition()||this.shouldUpdateState(this._getUpdateParams()):!1}hasUniformTransition(){return this.internalState?.uniformTransitions.active||!1}activateViewport(t){if(!this.internalState)return;let e=this.internalState.viewport;this.internalState.viewport=t,(!e||!jb({oldViewport:e,viewport:t}))&&(this.setChangeFlags({viewportChanged:!0}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}invalidateAttribute(t="all"){let e=this.getAttributeManager();e&&(t==="all"?e.invalidateAll():e.invalidate(t))}updateAttributes(t){let e=!1;for(let n in t)t[n].layoutChanged()&&(e=!0);for(let n of this.getModels())this._setModelAttributes(n,t,e)}_updateAttributes(){let t=this.getAttributeManager();if(!t)return;let e=this.props,n=this.getNumInstances(),o=this.getStartIndices();t.update({data:e.data,numInstances:n,startIndices:o,props:e,transitions:e.transitions,buffers:e.data.attributes,context:this});let r=t.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(r)}_updateAttributeTransition(){let t=this.getAttributeManager();t&&t.updateTransition()}_updateUniformTransition(){let{uniformTransitions:t}=this.internalState;if(t.active){let e=t.update(),n=Object.create(this.props);for(let o in e)Object.defineProperty(n,o,{value:e[o]});return n}return this.props}calculateInstancePickingColors(t,{numInstances:e}){if(t.constant)return;let n=Math.floor(Tt.length/4);this.internalState.usesPickingColorCache=!0;let o=e>0&&Tt[0]===0;if(n<e||o){e>pp&&L.warn("Layer has too many data objects. Picking might not be able to distinguish all objects.")(),Tt=Dt.allocate(Tt,e,{size:4,copy:!0,maxCount:Math.max(e,pp)});let r=Math.floor(Tt.length/4),s=[0,0,0],a=o?0:n;for(let c=a;c<r;c++)this.encodePickingColor(c,s),Tt[c*4+0]=s[0],Tt[c*4+1]=s[1],Tt[c*4+2]=s[2],Tt[c*4+3]=0}t.value=Tt.subarray(0,e*4)}_setModelAttributes(t,e,n=!1){if(!Object.keys(e).length)return;let o=this.getAttributeManager();if(o?.hasBufferGroups()){this._setGroupedModelAttributes(t,o,e);return}if(n){let c=this.getAttributeManager();t.setBufferLayout(c.getBufferLayouts(t)),e=c.getAttributes()}let r=t.userData?.excludeAttributes||{},s={},a={};for(let c in e){if(r[c])continue;let l=e[c].getValue();for(let f in l){let h=l[f];h instanceof tt?e[c].settings.isIndexed?t.setIndexBuffer(h):s[f]=h:h&&(a[f]=h)}}t.setAttributes(s),t.setConstantAttributes(a)}_setGroupedModelAttributes(t,e,n){let o=t.userData?.excludeAttributes||{},r=e.getBufferGroupBindings(n,t,o);t.setBufferLayout(r.bufferLayouts);let s={...r.buffers},a={},c=e.getAttributes();for(let l in c){if(o[l]||r.groupedAttributeIds.has(l))continue;let f=c[l],h=f.getValue();for(let u in h){let d=h[u];d instanceof tt?f.settings.isIndexed?t.setIndexBuffer(d):s[u]=d:d&&(a[u]=d)}}t.setAttributes(s),t.setConstantAttributes(a)}disablePickingIndex(t){let e=this.props.data;if(!("attributes"in e)){this._disablePickingIndex(t);return}let n=this.getAttributeManager().attributes,o=pl(n),r=gl(n),s=o&&e.attributes&&e.attributes[o.id];if(s&&s.value){let c=s.value;for(let l=0;l<e.length;l++){let f=o.getVertexOffset(l);c[f]===t&&this._disablePickingIndex(l)}return}let a=r&&e.attributes&&e.attributes[r.id];if(a&&a.value){let c=a.value,l=this.encodePickingColor(t);for(let f=0;f<e.length;f++){let h=r.getVertexOffset(f);c[h]===l[0]&&c[h+1]===l[1]&&c[h+2]===l[2]&&this._disablePickingIndex(f)}}else this._disablePickingIndex(t)}_disablePickingIndex(t){let e=this.getAttributeManager().attributes,n=pl(e);if(n){let a=n.getVertexOffset(t),c=n.getVertexOffset(t+1),l=new Uint32Array(c-a);l.fill(Pn),n.buffer.write(l,a*l.BYTES_PER_ELEMENT);return}let o=gl(e);if(!o){this.internalState&&Ju(this.internalState.disabledPickingIndices,t);return}let r=o.getVertexOffset(t),s=o.getVertexOffset(t+1);o.buffer.write(new Uint8Array(s-r),r)}restorePickingColors(){let t=this.getAttributeManager().attributes,e=gp(t);if(!e){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}let n=gl(t);this.internalState.usesPickingColorCache&&n&&n.value.buffer!==Tt.buffer&&(n.value=Tt.subarray(0,n.value.length)),e.updateSubBuffer({startOffset:0})}_initialize(){z(!this.internalState),q(kb,this);let t=this._getAttributeManager();this.internalState=new ao({attributeManager:t,layer:this}),this._clearChangeFlags(),this.state={},Object.defineProperty(this.state,"attributeManager",{get:()=>(L.deprecated("layer.state.attributeManager","layer.getAttributeManager()")(),t)}),this.internalState.uniformTransitions=new no(this.context.timeline),this.internalState.onAsyncPropUpdated=this._onAsyncPropUpdated.bind(this),this.internalState.setAsyncProps(this.props),this.initializeState(this.context);for(let e of this.props.extensions)e.initializeState.call(this,this.context,e);this.setChangeFlags({dataChanged:"init",propsChanged:"init",viewportChanged:!0,extensionsChanged:!0}),this._update()}_transferState(t){q(Nb,this,this===t);let{state:e,internalState:n}=t;this!==t&&(this.internalState=n,this.state=e,this.internalState.setAsyncProps(this.props),this._diffProps(this.props,this.internalState.getOldProps()))}_update(){let t=this.needsUpdate();if(q(Db,this,t),!t)return;this.context.stats.get("Layer updates").incrementCount();let e=this.props,n=this.context,o=this.internalState,r=n.viewport,s=this._updateUniformTransition();o.propsInTransition=s,n.viewport=o.viewport||r,this.props=s;try{let a=this._getUpdateParams(),c=this.getModels();if(n.device)this.updateState(a);else try{this.updateState(a)}catch{}for(let f of this.props.extensions)f.updateState.call(this,a,f);this.setNeedsRedraw(),this._updateAttributes();let l=this.getModels()[0]!==c[0];this._postUpdate(a,l)}finally{n.viewport=r,this.props=e,this._clearChangeFlags(),o.needsUpdate=!1,o.resetOldProps()}}_finalize(){q(zb,this),this.finalizeState(this.context);for(let t of this.props.extensions)t.finalizeState.call(this,this.context,t)}_drawLayer({renderPass:t,shaderModuleProps:e=null,uniforms:n={},parameters:o={}}){this._updateAttributeTransition();let r=this.props,s=this.context;this.props=this.internalState.propsInTransition||r;try{e&&this.setShaderModuleProps(e);let{getPolygonOffset:a}=this.props,c=a&&a(n)||[0,0];s.device instanceof Ho&&s.device.setParametersWebGL({polygonOffset:c});let l=s.device instanceof Ho?null:Ub(o);if(Vb(this.getModels(),t,o,l),s.device instanceof Ho)s.device.withParametersWebGL(o,()=>{let f={renderPass:t,shaderModuleProps:e,uniforms:n,parameters:o,context:s};for(let h of this.props.extensions)h.draw.call(this,f,h);this.draw(f)});else{l?.renderPassParameters&&t.setParameters(l.renderPassParameters);let f={renderPass:t,shaderModuleProps:e,uniforms:n,parameters:o,context:s};for(let h of this.props.extensions)h.draw.call(this,f,h);this.draw(f)}}finally{this.props=r}}getChangeFlags(){return this.internalState?.changeFlags}setChangeFlags(t){if(!this.internalState)return;let{changeFlags:e}=this.internalState;for(let o in t)if(t[o]){let r=!1;switch(o){case"dataChanged":let s=t[o],a=e[o];s&&Array.isArray(a)&&(e.dataChanged=Array.isArray(s)?a.concat(s):s,r=!0);default:e[o]||(e[o]=t[o],r=!0)}r&&q(Rb,this,o,t)}let n=!!(e.dataChanged||e.updateTriggersChanged||e.propsChanged||e.extensionsChanged);e.propsOrDataChanged=n,e.somethingChanged=n||e.viewportChanged||e.stateChanged}_clearChangeFlags(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}}_diffProps(t,e){let n=sp(t,e);if(n.updateTriggersChanged)for(let o in n.updateTriggersChanged)n.updateTriggersChanged[o]&&this.invalidateAttribute(o);if(n.transitionsChanged)for(let o in n.transitionsChanged)this.internalState.uniformTransitions.add(o,e[o],t[o],t.transitions?.[o]);return this.setChangeFlags(n)}validateProps(){rp(this.props)}updateAutoHighlight(t){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(t)}_updateAutoHighlight(t){let e={highlightedObjectColor:t.picked?t.color:null},{highlightColor:n}=this.props;t.picked&&typeof n=="function"&&(e.highlightColor=n(t)),this.setShaderModuleProps({picking:e}),this.setNeedsRedraw()}_getAttributeManager(){let t=this.context;return new to(t.device,{id:this.props.id,stats:t.stats,timeline:t.timeline})}_postUpdate(t,e){let{props:n,oldProps:o}=t,r=this.state.model;r?.isInstanced&&r.setInstanceCount(this.getNumInstances());let{autoHighlight:s,highlightedObjectIndex:a,highlightColor:c}=n;if(e||o.autoHighlight!==s||o.highlightedObjectIndex!==a||o.highlightColor!==c){let l={};Array.isArray(c)&&(l.highlightColor=c),(e||o.autoHighlight!==s||a!==o.highlightedObjectIndex)&&(l.highlightedObjectColor=Number.isFinite(a)&&a>=0?this.encodePickingColor(a):null),this.setShaderModuleProps({picking:l})}}_getUpdateParams(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}}_getNeedsRedraw(t){if(!this.internalState)return!1;let e=!1;e=e||this.internalState.needsRedraw&&this.id;let n=this.getAttributeManager(),o=n?n.getNeedsRedraw(t):!1;if(e=e||o,e)for(let r of this.props.extensions)r.onNeedsRedraw.call(this,r);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!t.clearRedrawFlags,e}_onAsyncPropUpdated(){this._diffProps(this.props,this.internalState.getOldProps()),this.setNeedsUpdate()}};co.defaultProps=Fb;co.layerName="Layer";var at=co;function Ub(i){let{blendConstant:t,...e}=i;return t?{pipelineParameters:e,renderPassParameters:{blendConstant:t}}:{pipelineParameters:e}}function Vb(i,t,e,n){for(let o of i)o.device.type==="webgpu"?(Gb(o,t),o.setParameters({...o.parameters,...n?.pipelineParameters})):o.setParameters(e)}function Gb(i,t){let e=t.props.framebuffer||(t.framebuffer??null);if(!e)return;let n=e.colorAttachments.map(s=>s?.texture?.format??null),o=e.depthStencilAttachment?.texture?.format,r=i;(!Wb(r.props.colorAttachmentFormats,n)||r.props.depthStencilAttachmentFormat!==o)&&(r.props.colorAttachmentFormats=n,r.props.depthStencilAttachmentFormat=o,r._setPipelineNeedsUpdate("attachment formats"))}function Wb(i,t){if(i===t)return!0;if(!i||!t||i.length!==t.length)return!1;for(let e=0;e<i.length;e++)if(i[e]!==t[e])return!1;return!0}var Yb="compositeLayer.renderLayers",hs=class extends at{get isComposite(){return!0}get isDrawable(){return!1}get isLoaded(){return super.isLoaded&&this.getSubLayers().every(t=>t.isLoaded)}getSubLayers(){return this.internalState&&this.internalState.subLayers||[]}initializeState(t){}setState(t){super.setState(t),this.setNeedsUpdate()}getPickingInfo({info:t}){let{object:e}=t;return e&&e.__source&&e.__source.parent&&e.__source.parent.id===this.id&&(t.object=e.__source.object,t.index=e.__source.index),t}filterSubLayer(t){return!0}shouldRenderSubLayer(t,e){return e&&e.length}getSubLayerClass(t,e){let{_subLayerProps:n}=this.props;return n&&n[t]&&n[t].type||e}getSubLayerRow(t,e,n){return t.__source={parent:this,object:e,index:n},t}getSubLayerAccessor(t){if(typeof t=="function"){let e={index:-1,data:this.props.data,target:[]};return(n,o)=>n&&n.__source?(e.index=n.__source.index,t(n.__source.object,e)):t(n,o)}return t}getSubLayerProps(t={}){let{opacity:e,pickable:n,visible:o,parameters:r,getPolygonOffset:s,highlightedObjectIndex:a,autoHighlight:c,highlightColor:l,coordinateSystem:f,coordinateOrigin:h,wrapLongitude:u,positionFormat:d,modelMatrix:p,extensions:m,fetch:g,operation:x,_subLayerProps:_}=this.props,y={id:"",updateTriggers:{},opacity:e,pickable:n,visible:o,parameters:r,getPolygonOffset:s,highlightedObjectIndex:a,autoHighlight:c,highlightColor:l,coordinateSystem:f,coordinateOrigin:h,wrapLongitude:u,positionFormat:d,modelMatrix:p,extensions:m,fetch:g,operation:x},v=_&&t.id&&_[t.id],P=v&&v.updateTriggers,w=t.id||"sublayer";if(v){let S=this.props[St],M=t.type?t.type._propTypes:{};for(let C in v){let b=M[C]||S[C];b&&b.type==="accessor"&&(v[C]=this.getSubLayerAccessor(v[C]))}}Object.assign(y,t,v),y.id=`${this.props.id}-${w}`,y.updateTriggers={all:this.props.updateTriggers?.all,...t.updateTriggers,...P};for(let S of m){let M=S.getSubLayerProps.call(this,S);M&&Object.assign(y,M,{updateTriggers:Object.assign(y.updateTriggers,M.updateTriggers)})}return y}_updateAutoHighlight(t){for(let e of this.getSubLayers())e.updateAutoHighlight(t)}_getAttributeManager(){return null}_postUpdate(t,e){let n=this.internalState.subLayers,o=!n||this.needsUpdate();if(o){let r=this.renderLayers();n=oe(r,Boolean),this.internalState.subLayers=n}q(Yb,this,o,n);for(let r of n)r.parent=this}};hs.layerName="CompositeLayer";var se=hs;var Ii=Math.PI/180,mp=180/Math.PI,ds=6370972,Oi=256,yp=.75,qb=.35,$b=1.15;function Zb(){let i=Oi/ds,t=Math.PI/180*Oi;return{unitsPerMeter:[i,i,i],unitsPerMeter2:[0,0,0],metersPerUnit:[1/i,1/i,1/i],unitsPerDegree:[t,t,i],unitsPerDegree2:[0,0,0],degreesPerUnit:[1/t,1/t,1/i]}}var ps=class extends Ci{constructor(t={}){let{longitude:e=0,bearing:n=0,pitch:o=0,zoom:r=0,nearZMultiplier:s=.5,farZMultiplier:a=1,resolution:c=10}=t,{latitude:l=0,height:f,altitude:h=1.5,fovy:u}=t;l=Math.max(Math.min(l,90),-90),f=f||1,u?h=Fe(u):u=te(h);let d=Math.max(Math.min(l,kt),-kt),p=Math.pow(2,r-us(d)),m=o*Ii,g=t.nearZ??s,x=t.farZ??(h+Oi*2*p/f/Math.max(Math.cos(m),.1))*a,_=new F().lookAt({eye:[0,-h,0],up:[0,0,1]}).rotateX(-m).rotateY(-n*Ii).rotateX(l*Ii).rotateZ(-e*Ii).scale(p/f);super({...t,height:f,viewMatrix:_,longitude:e,latitude:l,zoom:r,distanceScales:Zb(),fovy:u,focalDistance:h,near:g,far:x}),this.scale=p,this.latitude=l,this.longitude=e,this.bearing=n,this.pitch=o,this.fovy=u,this.resolution=c}get projectionMode(){return J.GLOBE}getDistanceScales(){return this.distanceScales}getBounds(t={}){let e={targetZ:t.z||0},n=this.unproject([0,this.height/2],e),o=this.unproject([this.width/2,0],e),r=this.unproject([this.width,this.height/2],e),s=this.unproject([this.width/2,this.height],e);return r[0]<this.longitude&&(r[0]+=360),n[0]>this.longitude&&(n[0]-=360),[Math.min(n[0],r[0],o[0],s[0]),Math.min(n[1],r[1],o[1],s[1]),Math.max(n[0],r[0],o[0],s[0]),Math.max(n[1],r[1],o[1],s[1])]}_getRayToGlobe(t,{topLeft:e=!0,targetZ:n}={}){let[o,r]=t,s=e?r:this.height-r,{pixelUnprojectionMatrix:a}=this,c=ml(a,[o,s,-1,1]),l=ml(a,[o,s,1,1]),f=((n||0)/ds+1)*Oi,h=ft.sqrLen(ft.sub([],c,l)),u=ft.sqrLen(c),d=ft.sqrLen(l),m=4*((4*u*d-(h-u-d)**2)/16)/h;return{rayStartPosition:c,rayEndPosition:l,radius:f,rayLengthSquared:h,rayStartDistanceSquared:u,distanceToCenterSquared:m}}_getRayDistanceToGlobeCenterRatio(t,e){let{distanceToCenterSquared:n,radius:o}=this._getRayToGlobe(t,e);return Math.sqrt(Math.max(0,n))/o}getZoomAnchorStrength(t){let e=this._getRayDistanceToGlobeCenterRatio(t);return e>$b?0:1-Math.max(0,Math.min(1,(e-yp)/(1-yp)))*(1-qb)}unproject(t,{topLeft:e=!0,targetZ:n}={}){let[o,r,s]=t,a=e?r:this.height-r,{pixelUnprojectionMatrix:c}=this,l;if(Number.isFinite(s))l=ml(c,[o,a,s,1]);else{let{rayStartPosition:d,rayEndPosition:p,radius:m,rayLengthSquared:g,rayStartDistanceSquared:x,distanceToCenterSquared:_}=this._getRayToGlobe(t,{topLeft:e,targetZ:n}),y=Math.sqrt(x-_),v=Math.sqrt(Math.max(0,m*m-_)),P=(y-v)/Math.sqrt(g);l=ft.lerp([],d,p,P)}let[f,h,u]=this.unprojectPosition(l);return Number.isFinite(s)?[f,h,u]:Number.isFinite(n)?[f,h,n]:[f,h]}projectPosition(t){let[e,n,o=0]=t,r=e*Ii,s=n*Ii,a=Math.cos(s),c=(o/ds+1)*Oi;return[Math.sin(r)*a*c,-Math.cos(r)*a*c,Math.sin(s)*c]}unprojectPosition(t){let[e,n,o]=t,r=ft.len(t),s=Math.asin(o/r),c=Math.atan2(e,-n)*mp,l=s*mp,f=(r/Oi-1)*ds;return[c,l,f]}projectFlat(t){return t}unprojectFlat(t){return t}panByPosition(t,e,n){if(!n){let u=this.getZoomAnchorStrength(e);if(u===0)return{longitude:this.longitude,latitude:this.latitude};let d=this.unproject(e),p=Sn(t[0]-d[0]+180,360)-180,m=this.longitude+p*u,g=Math.max(Math.min(this.latitude+(t[1]-d[1])*u,90),-90);return{longitude:m,latitude:g}}let[o,r,s]=t,c=.25/Math.pow(2,this.zoom-us(this.latitude)),l=o+c*(n[0]-e[0]),f=r-c*(n[1]-e[1]);f=Math.max(Math.min(f,90),-90);let h={longitude:l,latitude:f,zoom:s-us(r)};return h.zoom+=us(h.latitude),h}};ps.displayName="GlobeViewport";var yl=ps;function us(i,t){t&&(i=Math.max(Math.min(i,kt),-kt));let e=Math.PI*Math.cos(i*Math.PI/180);return Math.log2(e)}function ml(i,t){let e=ht.transformMat4([],t,i);return ht.scale(e,e,1/e[3]),e}var xl={bearing:0,pitch:0,position:[0,0,0]},Hb={speed:1.2,curve:1.414},Ri=class extends Ve{constructor(t={}){super({compare:["longitude","latitude","zoom","bearing","pitch","position"],extract:["width","height","longitude","latitude","zoom","bearing","pitch","position"],required:["width","height","latitude","longitude","zoom"]}),this.opts={...Hb,...t}}interpolateProps(t,e,n){let o=Dc(t,e,n,this.opts);for(let r in xl)o[r]=Pt(t[r]||xl[r],e[r]||xl[r],n);return o}getDuration(t,e){let{transitionDuration:n}=e;return n==="auto"&&(n=zc(t,e,this.opts)),n}};var be=class{constructor(t){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;let{attributes:e={}}=t;this.typedArrayManager=Dt,this.attributes={},this._attributeDefs=e,this.opts=t,this.updateGeometry(t)}updateGeometry(t){Object.assign(this.opts,t);let{data:e,buffers:n={},getGeometry:o,geometryBuffer:r,positionFormat:s,dataChanged:a,normalize:c=!0}=this.opts;if(this.data=e,this.getGeometry=o,this.positionSize=r&&r.size||(s==="XY"?2:3),this.buffers=n,this.normalize=c,r&&(z(e.startIndices),this.getGeometry=this.getGeometryFromBuffer(r),c||(n.vertexPositions=r)),this.geometryBuffer=n.vertexPositions,Array.isArray(a))for(let l of a)this._rebuildGeometry(l);else this._rebuildGeometry()}updatePartialGeometry({startRow:t,endRow:e}){this._rebuildGeometry({startRow:t,endRow:e})}getGeometryFromBuffer(t){let e=t.value||t;return ArrayBuffer.isView(e)?ts(e,{size:this.positionSize,offset:t.offset,stride:t.stride,startIndices:this.data.startIndices}):null}_allocate(t,e){let{attributes:n,buffers:o,_attributeDefs:r,typedArrayManager:s}=this;for(let a in r)if(a in o)s.release(n[a]),n[a]=null;else{let c=r[a];c.copy=e,n[a]=s.allocate(n[a],t,c)}}_forEachGeometry(t,e,n){let{data:o,getGeometry:r}=this,{iterable:s,objectInfo:a}=wt(o,e,n);for(let c of s){a.index++;let l=r?r(c,a):null;t(l,a.index)}}_rebuildGeometry(t){if(!this.data)return;let{indexStarts:e,vertexStarts:n,instanceCount:o}=this,{data:r,geometryBuffer:s}=this,{startRow:a=0,endRow:c=1/0}=t||{},l={};if(t||(e=[0],n=[0]),this.normalize||!s)this._forEachGeometry((h,u)=>{let d=h&&this.normalizeGeometry(h);l[u]=d,n[u+1]=n[u]+(d?this.getGeometrySize(d):0)},a,c),o=n[n.length-1];else if(n=r.startIndices,o=n[r.length]||0,ArrayBuffer.isView(s))o=o||s.length/this.positionSize;else if(s instanceof tt){let h=this.positionSize*4;o=o||s.byteLength/h}else if(s.buffer){let h=s.stride||this.positionSize*4;o=o||s.buffer.byteLength/h}else if(s.value){let h=s.value,u=s.stride/h.BYTES_PER_ELEMENT||this.positionSize;o=o||h.length/u}this._allocate(o,!!t),this.indexStarts=e,this.vertexStarts=n,this.instanceCount=o;let f={};this._forEachGeometry((h,u)=>{let d=l[u]||h;f.vertexStart=n[u],f.indexStart=e[u];let p=u<n.length-1?n[u+1]:o;f.geometrySize=p-n[u],f.geometryIndex=u,this.updateGeometryAttributes(d,f)},a,c),this.vertexCount=e[e.length-1]}};import{bearingFromNativeHeading as Mm,computeOffset as Im,createGeoPoint as Sm,createMapCameraPosition as Em,toNativeHeading as xM}from"@mapconductor/js-sdk-core";import{AbstractZoomAltitudeConverter as vM,WebMercatorZoomAltitudeConverter as _M}from"@mapconductor/js-sdk-core";import{DefaultMarkerEventController as CM}from"@mapconductor/js-sdk-core";import{MapViewHolderBase as LM}from"@mapconductor/js-sdk-core";import{MapProvider as IM,PolylineTiler as OM,PolylineTilingOptions as RM,CircleTiler as kM,CircleTilingOptions as DM}from"@mapconductor/js-sdk-core";var Xb=new Uint32Array([0,2,1,0,3,2]),Kb=new Float32Array([0,1,0,0,1,0,1,1]);function vl(i,t){if(!t)return Jb(i);let e=Math.max(Math.abs(i[0][0]-i[3][0]),Math.abs(i[1][0]-i[2][0])),n=Math.max(Math.abs(i[1][1]-i[0][1]),Math.abs(i[2][1]-i[3][1])),o=Math.ceil(e/t)+1,r=Math.ceil(n/t)+1,s=(o-1)*(r-1)*6,a=new Uint32Array(s),c=new Float32Array(o*r*2),l=new Float64Array(o*r*3),f=0,h=0;for(let u=0;u<o;u++){let d=u/(o-1);for(let p=0;p<r;p++){let m=p/(r-1),g=Qb(i,d,m);l[f*3+0]=g[0],l[f*3+1]=g[1],l[f*3+2]=g[2]||0,c[f*2+0]=d,c[f*2+1]=1-m,u>0&&p>0&&(a[h++]=f-r,a[h++]=f-r-1,a[h++]=f-1,a[h++]=f-r,a[h++]=f-1,a[h++]=f),f++}}return{vertexCount:s,positions:l,indices:a,texCoords:c}}function Jb(i){let t=new Float64Array(12);for(let e=0;e<i.length;e++)t[e*3+0]=i[e][0],t[e*3+1]=i[e][1],t[e*3+2]=i[e][2]||0;return{vertexCount:6,positions:t,indices:Xb,texCoords:Kb}}function Qb(i,t,e){return Pt(Pt(i[0],i[1],e),Pt(i[3],i[2],e),t)}var t1=`
struct BitmapUniforms {
  bounds: vec4<f32>,
  coordinateConversion: f32,
  desaturate: f32,
  tintColor: vec3<f32>,
  transparentColor: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> bitmap: BitmapUniforms;
@group(0) @binding(auto) var bitmapTexture: texture_2d<f32>;
@group(0) @binding(auto) var bitmapTextureSampler: sampler;
`,xp=`layout(std140) uniform bitmapUniforms {
  vec4 bounds;
  float coordinateConversion;
  float desaturate;
  vec3 tintColor;
  vec4 transparentColor;
} bitmap;
`,vp={name:"bitmap",source:t1,vs:xp,fs:xp,uniformTypes:{bounds:"vec4<f32>",coordinateConversion:"f32",desaturate:"f32",tintColor:"vec3<f32>",transparentColor:"vec4<f32>"}};var _p=`struct Attributes {
  @location(0) positions: vec3<f32>,
  @location(1) positions64Low: vec3<f32>,
  @location(2) texCoords: vec2<f32>,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vTexCoord: vec2<f32>,
  @location(1) vTexPos: vec2<f32>,
  @location(2) pickingColor: vec3<f32>,
  @location(3) pickingDepth: f32,
};

// from degrees to Web Mercator
fn lnglat_to_mercator(lnglat: vec2<f32>) -> vec2<f32> {
  let x = lnglat.x;
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// from Web Mercator to degrees
fn mercator_to_lnglat(xy: vec2<f32>) -> vec2<f32> {
  let position = xy / WORLD_SCALE;
  return degrees(vec2<f32>(
    position.x - PI,
    atan(exp(position.y - PI)) * 2.0 - PI * 0.5
  ));
}

fn color_desaturate(colorValue: vec3<f32>) -> vec3<f32> {
  let luminance = (colorValue.r + colorValue.g + colorValue.b) * 0.333333333;
  return mix(colorValue, vec3<f32>(luminance), bitmap.desaturate);
}

fn color_tint(colorValue: vec3<f32>) -> vec3<f32> {
  return colorValue * bitmap.tintColor;
}

fn apply_opacity(colorValue: vec3<f32>, alpha: f32) -> vec4<f32> {
  if (bitmap.transparentColor.a == 0.0) {
    return vec4<f32>(colorValue, alpha);
  }
  let blendedAlpha = alpha + bitmap.transparentColor.a * (1.0 - alpha);
  let highLightRatio = alpha / blendedAlpha;
  let blendedRGB = mix(bitmap.transparentColor.rgb, colorValue, highLightRatio);
  return vec4<f32>(blendedRGB, blendedAlpha);
}

fn getUV(position: vec2<f32>) -> vec2<f32> {
  return vec2<f32>(
    (position.x - bitmap.bounds[0]) / (bitmap.bounds[2] - bitmap.bounds[0]),
    (position.y - bitmap.bounds[3]) / (bitmap.bounds[1] - bitmap.bounds[3])
  );
}

// Pack the top 12 bits of two normalized floats into three 8-bit values.
fn packUVsIntoRGB(uv: vec2<f32>) -> vec3<f32> {
  let uv8bit = floor(uv * 256.0);
  let uvFraction = fract(uv * 256.0);
  let uvFraction4bit = floor(uvFraction * 16.0);
  let fractions = uvFraction4bit.x + uvFraction4bit.y * 16.0;
  return vec3<f32>(uv8bit, fractions) / 255.0;
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var output: Varyings;
  geometry.worldPosition = attributes.positions;
  geometry.uv = attributes.texCoords;
  geometry.pickingColor = picking_getPickingColorFromIndex(0u);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    attributes.positions,
    attributes.positions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  output.position = projectedPosition.clipPosition;
  output.vTexCoord = attributes.texCoords;
  output.vTexPos = vec2<f32>(0.0);
  output.pickingColor = geometry.pickingColor;
  output.pickingDepth = output.position.z / output.position.w;

  if (bitmap.coordinateConversion < -0.5) {
    output.vTexPos = geometry.position.xy + project.commonOrigin.xy;
  } else if (bitmap.coordinateConversion > 0.5) {
    output.vTexPos = geometry.worldPosition.xy;
  }

  return output;
}

@fragment
fn fragmentMain(input: Varyings) -> @location(0) vec4<f32> {
  var uv = input.vTexCoord;
  if (bitmap.coordinateConversion < -0.5) {
    uv = getUV(mercator_to_lnglat(input.vTexPos));
  } else if (bitmap.coordinateConversion > 0.5) {
    uv = getUV(lnglat_to_mercator(input.vTexPos));
  }

  let bitmapColor = textureSample(bitmapTexture, bitmapTextureSampler, uv);
  var fragColor = apply_opacity(
    color_tint(color_desaturate(bitmapColor.rgb)),
    bitmapColor.a * layer.opacity
  );

  geometry.uv = uv;

  if (picking.isActive > 0.5) {
    if (picking.isAttribute > 0.5) {
      return vec4<f32>(input.pickingDepth, 0.0, 0.0, 1.0);
    }
    return vec4<f32>(packUVsIntoRGB(uv), 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(input.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`;var Pp=`#version 300 es
#define SHADER_NAME bitmap-layer-vertex-shader

in vec2 texCoords;
in vec3 positions;
in vec3 positions64Low;

out vec2 vTexCoord;
out vec2 vTexPos;

const vec3 pickingColor = vec3(1.0, 0.0, 0.0);

void main(void) {
  geometry.worldPosition = positions;
  geometry.uv = texCoords;
  geometry.pickingColor = pickingColor;

  gl_Position = project_position_to_clipspace(positions, positions64Low, vec3(0.0), geometry.position);
  DECKGL_FILTER_GL_POSITION(gl_Position, geometry);

  vTexCoord = texCoords;

  if (bitmap.coordinateConversion < -0.5) {
    vTexPos = geometry.position.xy + project.commonOrigin.xy;
  } else if (bitmap.coordinateConversion > 0.5) {
    vTexPos = geometry.worldPosition.xy;
  }

  vec4 color = vec4(0.0);
  DECKGL_FILTER_COLOR(color, geometry);
}
`;var e1=`
vec3 packUVsIntoRGB(vec2 uv) {
  // Extract the top 8 bits. We want values to be truncated down so we can add a fraction
  vec2 uv8bit = floor(uv * 256.);

  // Calculate the normalized remainders of u and v parts that do not fit into 8 bits
  // Scale and clamp to 0-1 range
  vec2 uvFraction = fract(uv * 256.);
  vec2 uvFraction4bit = floor(uvFraction * 16.);

  // Remainder can be encoded in blue channel, encode as 4 bits for pixel coordinates
  float fractions = uvFraction4bit.x + uvFraction4bit.y * 16.;

  return vec3(uv8bit, fractions) / 255.;
}
`,wp=`#version 300 es
#define SHADER_NAME bitmap-layer-fragment-shader

#ifdef GL_ES
precision highp float;
#endif

uniform sampler2D bitmapTexture;

in vec2 vTexCoord;
in vec2 vTexPos;

out vec4 fragColor;

/* projection utils */
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / PI / 2.0;

// from degrees to Web Mercator
vec2 lnglat_to_mercator(vec2 lnglat) {
  float x = lnglat.x;
  float y = clamp(lnglat.y, -89.9, 89.9);
  return vec2(
    radians(x) + PI,
    PI + log(tan(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// from Web Mercator to degrees
vec2 mercator_to_lnglat(vec2 xy) {
  xy /= WORLD_SCALE;
  return degrees(vec2(
    xy.x - PI,
    atan(exp(xy.y - PI)) * 2.0 - PI * 0.5
  ));
}
/* End projection utils */

// apply desaturation
vec3 color_desaturate(vec3 color) {
  float luminance = (color.r + color.g + color.b) * 0.333333333;
  return mix(color, vec3(luminance), bitmap.desaturate);
}

// apply tint
vec3 color_tint(vec3 color) {
  return color * bitmap.tintColor;
}

// blend with background color
vec4 apply_opacity(vec3 color, float alpha) {
  if (bitmap.transparentColor.a == 0.0) {
    return vec4(color, alpha);
  }
  float blendedAlpha = alpha + bitmap.transparentColor.a * (1.0 - alpha);
  float highLightRatio = alpha / blendedAlpha;
  vec3 blendedRGB = mix(bitmap.transparentColor.rgb, color, highLightRatio);
  return vec4(blendedRGB, blendedAlpha);
}

vec2 getUV(vec2 pos) {
  return vec2(
    (pos.x - bitmap.bounds[0]) / (bitmap.bounds[2] - bitmap.bounds[0]),
    (pos.y - bitmap.bounds[3]) / (bitmap.bounds[1] - bitmap.bounds[3])
  );
}

${e1}

void main(void) {
  vec2 uv = vTexCoord;
  if (bitmap.coordinateConversion < -0.5) {
    vec2 lnglat = mercator_to_lnglat(vTexPos);
    uv = getUV(lnglat);
  } else if (bitmap.coordinateConversion > 0.5) {
    vec2 commonPos = lnglat_to_mercator(vTexPos);
    uv = getUV(commonPos);
  }
  vec4 bitmapColor = texture(bitmapTexture, uv);

  fragColor = apply_opacity(color_tint(color_desaturate(bitmapColor.rgb)), bitmapColor.a * layer.opacity);

  geometry.uv = uv;
  DECKGL_FILTER_COLOR(fragColor, geometry);

  if (bool(picking.isActive) && !bool(picking.isAttribute)) {
    // Since instance information is not used, we can use picking color for pixel index
    fragColor.rgb = packUVsIntoRGB(uv);
  }
}
`;var i1={image:{type:"image",value:null,async:!0},bounds:{type:"array",value:[1,0,0,1],compare:!0},_imageCoordinateSystem:"default",desaturate:{type:"number",min:0,max:1,value:0},transparentColor:{type:"color",value:[0,0,0,0]},tintColor:{type:"color",value:[255,255,255]},textureParameters:{type:"object",ignore:!0,value:null}},lo=class extends at{getShaders(){return super.getShaders({vs:Pp,fs:wp,source:_p,modules:[ut,dt,gt,vp]})}initializeState(){let t=this.getAttributeManager(),e=!0;t.add({indices:{size:1,isIndexed:!0,update:n=>n.value=this.state.mesh.indices,noAlloc:e},positions:{size:3,type:"float64",fp64:this.use64bitPositions(),update:n=>n.value=this.state.mesh.positions,noAlloc:e},texCoords:{size:2,update:n=>n.value=this.state.mesh.texCoords,noAlloc:e}})}updateState({props:t,oldProps:e,changeFlags:n}){let o=this.getAttributeManager();if(n.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),o.invalidateAll()),t.bounds!==e.bounds){let r=this.state.mesh,s=this._createMesh();this.state.model.setVertexCount(s.vertexCount);for(let a in s)r&&r[a]!==s[a]&&o.invalidate(a);this.setState({mesh:s,...this._getCoordinateUniforms()})}else t._imageCoordinateSystem!==e._imageCoordinateSystem&&this.setState(this._getCoordinateUniforms())}getPickingInfo(t){let{image:e}=this.props,n=t.info;if(!n.color||!e)return n.bitmap=null,n;let{width:o,height:r}=e;n.index=0;let s=n1(n.color);return n.bitmap={size:{width:o,height:r},uv:s,pixel:[Math.floor(s[0]*o),Math.floor(s[1]*r)]},n}disablePickingIndex(){this.setState({disablePicking:!0})}restorePickingColors(){this.setState({disablePicking:!1})}_updateAutoHighlight(t){super._updateAutoHighlight({...t,color:this.encodePickingColor(0)})}_createMesh(){let{bounds:t}=this.props,e=t;return bp(t)&&(e=[[t[0],t[1]],[t[0],t[3]],[t[2],t[3]],[t[2],t[1]]]),vl(e,this.context.viewport.resolution)}_getModel(){let t=this.context.device.type==="webgpu"?this.getAttributeManager().getBufferLayouts({isInstanced:!1}).filter(e=>e.name!=="indices"):this.getAttributeManager().getBufferLayouts();return new ct(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:t,topology:"triangle-list",isInstanced:!1})}draw(t){let{shaderModuleProps:e}=t,{model:n,coordinateConversion:o,bounds:r,disablePicking:s}=this.state,{image:a,desaturate:c,transparentColor:l,tintColor:f}=this.props;if(!(e.picking.isActive&&s)&&a&&n){let h={bitmapTexture:a,bounds:r,coordinateConversion:o,desaturate:c,tintColor:f.slice(0,3).map(u=>u/255),transparentColor:l.map(u=>u/255)};n.shaderInputs.setProps({bitmap:h}),n.draw(this.context.renderPass)}}_getCoordinateUniforms(){let{_imageCoordinateSystem:t}=this.props;if(t!=="default"){let{bounds:e}=this.props;if(!bp(e))throw new Error("_imageCoordinateSystem only supports rectangular bounds");let n=this.context.viewport.resolution?"lnglat":"cartesian";if(t=t==="lnglat"?"lnglat":"cartesian",t==="lnglat"&&n==="cartesian")return{coordinateConversion:-1,bounds:e};if(t==="cartesian"&&n==="lnglat"){let o=Q([e[0],e[1]]),r=Q([e[2],e[3]]);return{coordinateConversion:1,bounds:[o[0],o[1],r[0],r[1]]}}}return{coordinateConversion:0,bounds:[0,0,0,0]}}};lo.layerName="BitmapLayer";lo.defaultProps=i1;var $e=lo;function n1(i){let[t,e,n]=i,o=(n&240)/256,r=(n&15)/16;return[(t+r)/256,(e+o)/256]}function bp(i){return Number.isFinite(i[0])}var Cp=`layout(std140) uniform iconUniforms {
  float sizeScale;
  vec2 iconsTextureDim;
  float sizeBasis;
  float sizeMinPixels;
  float sizeMaxPixels;
  bool billboard;
  highp int sizeUnits;
  float alphaCutoff;
} icon;
`,Mp={name:"icon",vs:Cp,fs:Cp,uniformTypes:{sizeScale:"f32",iconsTextureDim:"vec2<f32>",sizeBasis:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",billboard:"f32",sizeUnits:"i32",alphaCutoff:"f32"}};var Sp=`#version 300 es
#define SHADER_NAME icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float iconConstraint = icon.sizeBasis == 0.0 ? iconSize.x : iconSize.y;
float instanceScale = iconConstraint == 0.0 ? 0.0 : sizePixels / iconConstraint;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`;var Ep=`#version 300 es
#define SHADER_NAME icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in float vColorMode;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
vec4 texColor = texture(iconsTexture, vTextureCoords);
vec3 color = mix(texColor.rgb, vColor.rgb, vColorMode);
float a = texColor.a * layer.opacity * vColor.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color, a);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var o1=`struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, s), vec2<f32>(-s, c));
  return rotation * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  // write geometry fields used by filters + FS
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  // convert size in meters to pixels, then clamp
  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );

  // scale icon height to match instanceSize
  let iconConstraint = select(iconSize.y, iconSize.x, icon.sizeBasis == 0.0);
  let instanceScale = select(sizePixels / iconConstraint, 0.0, iconConstraint == 0.0);

  // scale and rotate vertex in "pixel" units; then add per-instance pixel offset
  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  if (icon.billboard != 0) {
    let anchorCommon = project_position_vec3_f64(inp.instancePositions, inp.instancePositions64Low);
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0)); // TODO, &geometry.position);
    pos = project_globe_billboard_clipspace(pos, anchorCommon);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);

    var offset = vec3<f32>(pixelOffset, 0.0);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipOffset = project_pixel_size_to_clipspace(offset.xy);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
    // Hide icons whose anchor is behind the globe; culling handles non-billboard icons
    if (project_globe_is_occluded(anchorCommon)) {
      pos = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
    outp.position = pos;
  } else {
    var offset_common = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    // DECKGL_FILTER_SIZE(offset_common, geometry);
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offset_common); // TODO, &geometry.position);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);
    outp.position = pos;
  }

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.vColor = inp.instanceColors;
  // DECKGL_FILTER_COLOR(outp.vColor, geometry);

  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = geometry.pickingColor;

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  // expose to deck.gl filter hooks
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);

  // if colorMode == 0, use pixel color from the texture
  // if colorMode == 1 (or picking), use texture as transparency mask
  let rgb = mix(texColor.rgb, inp.vColor.rgb, inp.vColorMode);
  let a = texColor.a * layer.opacity * inp.vColor.a;

  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`;function Tp(i){return o1.replace("PICKING_COLOR_ATTRIBUTE",i?"@location(10) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",i?"picking_getPickingColorFromIndex(inp.rowIndexes)":"picking_getPickingColorFromIndex(inp.instanceIndex)")}var r1=1024,s1=4,Lp=()=>{},Ap={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},a1={x:0,y:0,width:0,height:0};function c1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function l1(i,t,e,n){let o=Math.min(e/t.width,n/t.height),r=Math.floor(t.width*o),s=Math.floor(t.height*o);return o===1?{image:t,width:r,height:s}:(i.canvas.height=s,i.canvas.width=r,i.clearRect(0,0,r,s),i.drawImage(t,0,0,t.width,t.height,0,0,r,s),{image:i.canvas,width:r,height:s})}function fo(i){return i&&(i.id||i.url)}function Op(i){let{device:t}=i;t.type==="webgl"?i.generateMipmapsWebGL():t.type==="webgpu"&&t.generateMipmapsWebGPU(i)}function f1(i,t,e,n){let{width:o,height:r,device:s}=i,a=s.createTexture({format:"rgba8unorm",width:t,height:e,sampler:n,mipLevels:s.getMipLevelCount(t,e)}),c=s.createCommandEncoder();c.copyTextureToTexture({sourceTexture:i,destinationTexture:a,width:o,height:r});let l=c.finish();return s.submit(l),Op(a),i.destroy(),a}function Ip(i,t,e){for(let n=0;n<t.length;n++){let{icon:o,xOffset:r}=t[n],s=fo(o);i[s]={...o,x:r,y:e}}}function h1({icons:i,buffer:t,mapping:e={},xOffset:n=0,yOffset:o=0,rowHeight:r=0,canvasWidth:s}){let a=[];for(let c=0;c<i.length;c++){let l=i[c],f=fo(l);if(!e[f]){let{height:h,width:u}=l;n+u+t>s&&(Ip(e,a,o),n=0,o=r+o+t,r=0,a=[]),a.push({icon:l,xOffset:n}),n=n+u+t,r=Math.max(r,h)}}return a.length>0&&Ip(e,a,o),{mapping:e,rowHeight:r,xOffset:n,yOffset:o,canvasWidth:s,canvasHeight:c1(r+o+t)}}function u1(i,t,e){if(!i||!t)return null;e=e||{};let n={},{iterable:o,objectInfo:r}=wt(i);for(let s of o){r.index++;let a=t(s,r),c=fo(a);if(!a)throw new Error("Icon is missing.");if(!a.url)throw new Error("Icon url is missing.");!n[c]&&(!e[c]||a.url!==e[c].url)&&(n[c]={...a,source:s,sourceIndex:r.index})}return n}var ho=class{constructor(t,{onUpdate:e=Lp,onError:n=Lp}){this._loadOptions=null,this._texture=null,this._externalTexture=null,this._mapping={},this._samplerParameters=null,this._pendingCount=0,this._autoPacking=!1,this._xOffset=0,this._yOffset=0,this._rowHeight=0,this._buffer=s1,this._canvasWidth=r1,this._canvasHeight=0,this._canvas=null,this.device=t,this.onUpdate=e,this.onError=n}finalize(){this._texture?.delete(),this._texture=null}getTexture(){return this._texture||this._externalTexture}getIconMapping(t){let e=this._autoPacking?fo(t):t;return this._mapping[e]||a1}setProps({loadOptions:t,autoPacking:e,iconAtlas:n,iconMapping:o,textureParameters:r}){t&&(this._loadOptions=t),e!==void 0&&(this._autoPacking=e),o&&(this._mapping=o),n&&(this._texture?.delete(),this._texture=null,this._externalTexture=n),r&&(this._samplerParameters=r)}get isLoaded(){return this._pendingCount===0}packIcons(t,e){if(!this._autoPacking||typeof document>"u")return;let n=Object.values(u1(t,e,this._mapping)||{});if(n.length>0){let{mapping:o,xOffset:r,yOffset:s,rowHeight:a,canvasHeight:c}=h1({icons:n,buffer:this._buffer,canvasWidth:this._canvasWidth,mapping:this._mapping,rowHeight:this._rowHeight,xOffset:this._xOffset,yOffset:this._yOffset});this._rowHeight=a,this._mapping=o,this._xOffset=r,this._yOffset=s,this._canvasHeight=c,this._texture||(this._texture=this.device.createTexture({format:"rgba8unorm",data:null,width:this._canvasWidth,height:this._canvasHeight,sampler:this._samplerParameters||Ap,mipLevels:this.device.getMipLevelCount(this._canvasWidth,this._canvasHeight)})),this._texture.height!==this._canvasHeight&&(this._texture=f1(this._texture,this._canvasWidth,this._canvasHeight,this._samplerParameters||Ap)),this.onUpdate(!0),this._canvas=this._canvas||document.createElement("canvas"),this._loadIcons(n)}}_loadIcons(t){let e=this._canvas.getContext("2d",{willReadFrequently:!0});for(let n of t)this._pendingCount++,ge(n.url,this._loadOptions).then(o=>{let r=fo(n),s=this._mapping[r],{x:a,y:c,width:l,height:f}=s,{image:h,width:u,height:d}=l1(e,o,l,f),p=a+(l-u)/2,m=c+(f-d)/2;this._texture?.copyExternalImage({image:h,x:p,y:m,width:u,height:d}),s.x=p,s.y=m,s.width=u,s.height=d,this._texture&&Op(this._texture),this.onUpdate(u!==l||d!==f)}).catch(o=>{this.onError({url:n.url,source:n.source,sourceIndex:n.sourceIndex,loadOptions:this._loadOptions,error:o})}).finally(()=>{this._pendingCount--})}};var Rp=[0,0,0,255],d1={iconAtlas:{type:"image",value:null,async:!0},iconMapping:{type:"object",value:{},async:!0},sizeScale:{type:"number",value:1,min:0},billboard:!0,sizeUnits:"pixels",sizeBasis:"height",sizeMinPixels:{type:"number",min:0,value:0},sizeMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},alphaCutoff:{type:"number",value:.05,min:0,max:1},getPosition:{type:"accessor",value:i=>i.position},getIcon:{type:"accessor",value:i=>i.icon},getColor:{type:"accessor",value:Rp},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},onIconError:{type:"function",value:null,optional:!0},textureParameters:{type:"object",ignore:!0,value:null}},uo=class extends at{getShaders(){let t=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:Sp,fs:Ep,source:Tp(t),defines:t?{USE_ROW_INDEXES:!0}:{},modules:[dt,ut,gt,Mp]})}initializeState(){this.state={iconManager:new ho(this.context.device,{onUpdate:this._onUpdate.bind(this),onError:this._onError.bind(this)})},this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getSize",defaultValue:1},instanceIconDefs:{size:7,bufferGroup:"icon-instance-data",accessor:"getIcon",transform:this.getInstanceIconDef,shaderAttributes:{instanceOffsets:{size:2,elementOffset:0},instanceIconFrames:{size:4,elementOffset:2},instanceColorModes:{size:1,elementOffset:6}}},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,bufferGroup:"icon-instance-data",accessor:"getColor",defaultValue:Rp},instanceAngles:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getAngle"},instancePixelOffset:{size:2,transition:!0,bufferGroup:"icon-instance-data",accessor:"getPixelOffset"},...this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{}})}updateState(t){super.updateState(t);let{props:e,oldProps:n,changeFlags:o}=t,r=this.getAttributeManager(),{iconAtlas:s,iconMapping:a,data:c,getIcon:l,textureParameters:f}=e,{iconManager:h}=this.state;if(typeof s=="string")return;let u=s||this.internalState.isAsyncPropLoading("iconAtlas");h.setProps({loadOptions:e.loadOptions,autoPacking:!u,iconAtlas:s,iconMapping:u?a:null,textureParameters:f}),u?n.iconMapping!==e.iconMapping&&r.invalidate("getIcon"):(o.dataChanged||o.updateTriggersChanged&&(o.updateTriggersChanged.all||o.updateTriggersChanged.getIcon))&&h.packIcons(c,l),o.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),r.invalidateAll())}get isLoaded(){return super.isLoaded&&this.state.iconManager.isLoaded}finalizeState(t){super.finalizeState(t),this.state.iconManager.finalize()}draw({uniforms:t}){this._drawModel(this.state.model)}_drawModel(t){let{sizeScale:e,sizeBasis:n,sizeMinPixels:o,sizeMaxPixels:r,sizeUnits:s,billboard:a,alphaCutoff:c}=this.props,{iconManager:l}=this.state,f=l.getTexture();if(f){let h={iconsTexture:f,iconsTextureDim:[f.width,f.height],sizeUnits:nt[s],sizeScale:e,sizeBasis:n==="height"?1:0,sizeMinPixels:o,sizeMaxPixels:r,billboard:a,alphaCutoff:c};t.shaderInputs.setProps({icon:h}),t.draw(this.context.renderPass)}}_getModel(t=this.props.id){let e=[-1,1,1,1,-1,-1,1,-1];return new ct(this.context.device,{...this.getShaders(),id:t,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Lt({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array(e)}}}),isInstanced:!0})}_onUpdate(t){t?(this.getAttributeManager()?.invalidate("getIcon"),this.setNeedsUpdate()):this.setNeedsRedraw()}_onError(t){let e=this.getCurrentLayer()?.props.onIconError;e?e(t):L.error(t.error.message)()}getInstanceIconDef(t){let{x:e,y:n,width:o,height:r,mask:s,anchorX:a=o/2,anchorY:c=r/2}=this.state.iconManager.getIconMapping(t);return[o/2-a,r/2-c,e,n,o,r,s?1:0]}};uo.defaultProps=d1;uo.layerName="IconLayer";var Ze=uo;var kp=`layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,Dp={name:"scatterplot",vs:kp,fs:kp,source:"",uniformTypes:{radiusScale:"f32",radiusMinPixels:"f32",radiusMaxPixels:"f32",lineWidthScale:"f32",lineWidthMinPixels:"f32",lineWidthMaxPixels:"f32",stroked:"f32",filled:"f32",antialiasing:"f32",billboard:"f32",radiusUnits:"i32",lineWidthUnits:"i32"}};var zp=`#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`;var Np=`#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var p1=`// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: i32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
  @location(6) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = project_globe_billboard_clipspace(projectedPosition.clipPosition, geometry.position.xyz);
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
    // Hide points whose anchor is behind the globe; culling handles non-billboard points
    if (project_globe_is_occluded(projectedPosition.commonPosition.xyz)) {
      varyings.position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  // var geometry: Geometry;
  // geometry.uv = unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled != 0) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled == 0) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;

  clip_filterColor(varyings.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`;function Bp(i){return p1.replace("PICKING_COLOR_ATTRIBUTE",i?"@location(8) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",i?"picking_getPickingColorFromIndex(attributes.rowIndexes)":"picking_getPickingColorFromIndex(attributes.instanceIndex)")}var g1=`struct ClipUniforms {
  enabled: i32,
  mode: i32,
  bounds: vec4<f32>,
  worldWidth: f32,
};

@group(2) @binding(auto) var<uniform> clipUniforms: ClipUniforms;

fn clip_isInBounds(coordinates: vec2<f32>) -> bool {
  return coordinates.x >= clipUniforms.bounds.x &&
    coordinates.y >= clipUniforms.bounds.y &&
    coordinates.x < clipUniforms.bounds.z &&
    coordinates.y < clipUniforms.bounds.w;
}

// Geometry-mode coordinates: flat (Mercator / cartesian) common space, matching the bounds set by
// ClipExtension.draw() in every projection mode including globe. Continuous within each triangle
// (the globe seam is moved opposite the camera); clip_filterColor wraps about the bounds centre.
fn clip_getCoordinates(commonPosition: vec4<f32>) -> vec2<f32> {
  return project_common_position_to_flat_continuous(
    commonPosition.xyz, project_common_position_to_flat(project.cameraPosition).x
  );
}

// Move a flat position to the world copy nearest the bounds centre, so bounds that cross the
// antimeridian (right edge unwrapped past one world width) clip correctly
fn clip_isGeometryInBounds(coordinates: vec2<f32>) -> bool {
  var position = coordinates;
  if (clipUniforms.worldWidth > 0.0) {
    let centerX = 0.5 * (clipUniforms.bounds.x + clipUniforms.bounds.z);
    position.x -= clipUniforms.worldWidth * floor((position.x - centerX) / clipUniforms.worldWidth + 0.5);
  }
  return clip_isInBounds(position);
}

fn clip_filterPosition(position: ptr<function, vec4<f32>>, instanceCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 1 &&
    !clip_isInBounds(instanceCoordinates)
  ) {
    *position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
  }
}

fn clip_filterColor(geometryCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 0 &&
    !clip_isGeometryInBounds(geometryCoordinates)
  ) {
    discard;
  }
}
`,m1={name:"clip",source:g1,props:{},uniforms:{},bindingLayout:[{name:"clip",group:2}],uniformTypes:{enabled:"i32",mode:"i32",bounds:"vec4<f32>",worldWidth:"f32"},defaultUniforms:{enabled:0,mode:0,bounds:[0,0,1,1],worldWidth:0},getUniforms(i={}){let t={};return i.enabled!==void 0&&(t.enabled=i.enabled?1:0),i.mode!==void 0&&(t.mode=i.mode==="instance"?1:0),i.bounds!==void 0&&(t.bounds=i.bounds),i.worldWidth!==void 0&&(t.worldWidth=i.worldWidth),t}},ki=m1;var jp=[0,0,0,255],y1={radiusUnits:"meters",radiusScale:{type:"number",min:0,value:1},radiusMinPixels:{type:"number",min:0,value:0},radiusMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},lineWidthUnits:"meters",lineWidthScale:{type:"number",min:0,value:1},lineWidthMinPixels:{type:"number",min:0,value:0},lineWidthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:"accessor",value:i=>i.position},getRadius:{type:"accessor",value:1},getFillColor:{type:"accessor",value:jp},getLineColor:{type:"accessor",value:jp},getLineWidth:{type:"accessor",value:1},getPixelOffset:{type:"accessor",value:[0,0]},strokeWidth:{deprecatedFor:"getLineWidth"},outline:{deprecatedFor:"stroked"},getColor:{deprecatedFor:["getFillColor","getLineColor"]}},po=class extends at{getShaders(){let t=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:zp,fs:Np,source:Bp(t),defines:t?{USE_ROW_INDEXES:!0}:{},modules:[dt,ut,gt,Dp,...this.context.device.type==="webgpu"?[ki]:[]]})}initializeState(){let t=this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceRadius:{size:1,transition:!0,accessor:"getRadius",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineWidths:{size:1,transition:!0,accessor:"getLineWidth",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instancePixelOffset:{size:2,transition:!0,accessor:"getPixelOffset",bufferGroup:"scatterplot-instance-data"},...t})}updateState(t){super.updateState(t),t.changeFlags.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:t}){let{radiusUnits:e,radiusScale:n,radiusMinPixels:o,radiusMaxPixels:r,stroked:s,filled:a,billboard:c,antialiasing:l,lineWidthUnits:f,lineWidthScale:h,lineWidthMinPixels:u,lineWidthMaxPixels:d}=this.props,p={stroked:s,filled:a,billboard:c,antialiasing:l,radiusUnits:nt[e],radiusScale:n,radiusMinPixels:o,radiusMaxPixels:r,lineWidthUnits:nt[f],lineWidthScale:h,lineWidthMinPixels:u,lineWidthMaxPixels:d},m=this.state.model;m.shaderInputs.setProps({scatterplot:p}),m.draw(this.context.renderPass)}_getModel(){let t=[-1,-1,0,1,-1,0,-1,1,0,1,1,0];return new ct(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Lt({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array(t)}}}),isInstanced:!0})}};po.defaultProps=y1;po.layerName="ScatterplotLayer";var Fp=po;var gs={CLOCKWISE:1,COUNTER_CLOCKWISE:-1};function go(i,t,e={}){return Up(i,e)!==t?(x1(i,e),!0):!1}function Up(i,t={}){return Math.sign(ms(i,t))}var _l={x:0,y:1,z:2};function ms(i,t={}){let{start:e=0,end:n=i.length,plane:o="xy"}=t,r=t.size||2,s=0,a=_l[o[0]],c=_l[o[1]];for(let l=e,f=n-r;l<n;l+=r)s+=(i[l+a]-i[f+a])*(i[l+c]+i[f+c]),f=l;return s/2}function x1(i,t){let{start:e=0,end:n=i.length,size:o=2}=t,r=(n-e)/o,s=Math.floor(r/2);for(let a=0;a<s;++a){let c=e+a*o,l=e+(r-1-a)*o;for(let f=0;f<o;++f){let h=i[c+f];i[c+f]=i[l+f],i[l+f]=h}}}function xt(i,t){let e=t.length,n=i.length;if(n>0){let o=!0;for(let r=0;r<e;r++)if(i[n-e+r]!==t[r]){o=!1;break}if(o)return!1}for(let o=0;o<e;o++)i[n+o]=t[o];return!0}function mo(i,t){let e=t.length;for(let n=0;n<e;n++)i[n]=t[n]}function Ce(i,t,e,n,o=[]){let r=n+t*e;for(let s=0;s<e;s++)o[s]=i[r+s];return o}function ys(i,t,e,n,o=[]){let r,s;if(e&8)r=(n[3]-i[1])/(t[1]-i[1]),s=3;else if(e&4)r=(n[1]-i[1])/(t[1]-i[1]),s=1;else if(e&2)r=(n[2]-i[0])/(t[0]-i[0]),s=2;else if(e&1)r=(n[0]-i[0])/(t[0]-i[0]),s=0;else return null;for(let a=0;a<i.length;a++)o[a]=(s&1)===a?n[s]:r*(t[a]-i[a])+i[a];return o}function yo(i,t){let e=0;return i[0]<t[0]?e|=1:i[0]>t[2]&&(e|=2),i[1]<t[1]?e|=4:i[1]>t[3]&&(e|=8),e}function xo(i,t){let{size:e=2,broken:n=!1,gridResolution:o=10,gridOffset:r=[0,0],startIndex:s=0,endIndex:a=i.length}=t||{},c=(a-s)/e,l=[],f=[l],h=Ce(i,0,e,s),u,d,p=Wp(h,o,r,[]),m=[];xt(l,h);for(let g=1;g<c;g++){for(u=Ce(i,g,e,s,u),d=yo(u,p);d;){ys(h,u,d,p,m);let x=yo(m,p);x&&(ys(h,m,x,p,m),d=x),xt(l,m),mo(h,m),P1(p,o,d),n&&l.length>e&&(l=[],f.push(l),xt(l,h)),d=yo(u,p)}xt(l,u),mo(h,u)}return n?f:f[0]}var Vp=0,_1=1;function vo(i,t=null,e){if(!i.length)return[];let{size:n=2,gridResolution:o=10,gridOffset:r=[0,0],edgeTypes:s=!1}=e||{},a=[],c=[{pos:i,types:s?new Array(i.length/n).fill(_1):null,holes:t||[]}],l=[[],[]],f=[];for(;c.length;){let{pos:h,types:u,holes:d}=c.shift();w1(h,n,d[0]||h.length,l),f=Wp(l[0],o,r,f);let p=yo(l[1],f);if(p){let m=Gp(h,u,n,0,d[0]||h.length,f,p),g={pos:m[0].pos,types:m[0].types,holes:[]},x={pos:m[1].pos,types:m[1].types,holes:[]};c.push(g,x);for(let _=0;_<d.length;_++)m=Gp(h,u,n,d[_],d[_+1]||h.length,f,p),m[0]&&(g.holes.push(g.pos.length),g.pos=xs(g.pos,m[0].pos),s&&(g.types=xs(g.types,m[0].types))),m[1]&&(x.holes.push(x.pos.length),x.pos=xs(x.pos,m[1].pos),s&&(x.types=xs(x.types,m[1].types)))}else{let m={positions:h};s&&(m.edgeTypes=u),d.length&&(m.holeIndices=d),a.push(m)}}return a}function Gp(i,t,e,n,o,r,s){let a=(o-n)/e,c=[],l=[],f=[],h=[],u=[],d,p,m,g=Ce(i,a-1,e,n),x=Math.sign(s&8?g[1]-r[3]:g[0]-r[2]),_=t&&t[a-1],y=0,v=0;for(let P=0;P<a;P++)d=Ce(i,P,e,n,d),p=Math.sign(s&8?d[1]-r[3]:d[0]-r[2]),m=t&&t[n/e+P],p&&x&&x!==p&&(ys(g,d,s,r,u),xt(c,u)&&f.push(_),xt(l,u)&&h.push(_)),p<=0?(xt(c,d)&&f.push(m),y-=p):f.length&&(f[f.length-1]=Vp),p>=0?(xt(l,d)&&h.push(m),v+=p):h.length&&(h[h.length-1]=Vp),mo(g,d),x=p,_=m;return[y?{pos:c,types:t&&f}:null,v?{pos:l,types:t&&h}:null]}function Wp(i,t,e,n){let o=Math.floor((i[0]-e[0])/t)*t+e[0],r=Math.floor((i[1]-e[1])/t)*t+e[1];return n[0]=o,n[1]=r,n[2]=o+t,n[3]=r+t,n}function P1(i,t,e){e&8?(i[1]+=t,i[3]+=t):e&4?(i[1]-=t,i[3]-=t):e&2?(i[0]+=t,i[2]+=t):e&1&&(i[0]-=t,i[2]-=t)}function w1(i,t,e,n){let o=1/0,r=-1/0,s=1/0,a=-1/0;for(let c=0;c<e;c+=t){let l=i[c],f=i[c+1];o=l<o?l:o,r=l>r?l:r,s=f<s?f:s,a=f>a?f:a}return n[0][0]=o,n[0][1]=s,n[1][0]=r,n[1][1]=a,n}function xs(i,t){for(let e=0;e<t.length;e++)i.push(t[e]);return i}var b1=85.051129;function Pl(i,t){let{size:e=2,startIndex:n=0,endIndex:o=i.length,normalize:r=!0}=t||{},s=i.slice(n,o);Yp(s,e,0,o-n);let a=xo(s,{size:e,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(r)for(let c of a)qp(c,e);return a}function wl(i,t=null,e){let{size:n=2,normalize:o=!0,edgeTypes:r=!1}=e||{};t=t||[];let s=[],a=[],c=0,l=0;for(let h=0;h<=t.length;h++){let u=t[h]||i.length,d=l,p=C1(i,n,c,u);for(let m=p;m<u;m++)s[l++]=i[m];for(let m=c;m<p;m++)s[l++]=i[m];Yp(s,n,d,l),M1(s,n,d,l,e?.maxLatitude),c=u,a[h]=l}a.pop();let f=vo(s,a,{size:n,gridResolution:360,gridOffset:[-180,-180],edgeTypes:r});if(o)for(let h of f)qp(h.positions,n);return f}function C1(i,t,e,n){let o=-1,r=-1;for(let s=e+1;s<n;s+=t){let a=Math.abs(i[s]);a>o&&(o=a,r=s-1)}return r}function M1(i,t,e,n,o=b1){let r=i[e],s=i[n-t];if(Math.abs(r-s)>180){let a=Ce(i,0,t,e);a[0]+=Math.round((s-r)/360)*360,xt(i,a),a[1]=Math.sign(a[1])*o,xt(i,a),a[0]=r,xt(i,a)}}function Yp(i,t,e,n){let o=i[0],r;for(let s=e;s<n;s+=t){r=i[s];let a=r-o;(a>180||a<-180)&&(r-=Math.round(a/360)*360),i[s]=o=r}}function qp(i,t){let e,n=i.length/t;for(let r=0;r<n&&(e=i[r*t],(e+180)%360===0);r++);let o=-Math.round(e/360)*360;if(o!==0)for(let r=0;r<n;r++)i[r*t]+=o}function $p(i,t,e,n){let o;if(Array.isArray(i[0])){let r=i.length*t;o=new Array(r);for(let s=0;s<i.length;s++)for(let a=0;a<t;a++)o[s*t+a]=i[s][a]||0}else o=i;return e?xo(o,{size:t,gridResolution:e}):n?Pl(o,{size:t}):o}var E1=1,T1=2,_o=4,Po=class extends be{constructor(t){super({...t,attributes:{positions:{size:3,padding:18,initialize:!0,type:t.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:t.isWebGPU?Float32Array:Uint8ClampedArray}}})}get(t){return this.attributes[t]}getPathSegmentIndices(t){let e=this.attributes.segmentTypes,n=this.vertexStarts[t],o=Math.min(this.vertexStarts[t+1]??this.instanceCount,this.instanceCount),r=[];for(let s=n;s<o-1;s++)(e[s]&_o)===0&&r.push(s);return r.length&&(e[n]&_o)!==0&&r.unshift(r.pop()),r}getGeometryFromBuffer(t){return this.normalize||this.opts.isWebGPU?super.getGeometryFromBuffer(t):null}normalizeGeometry(t){return this.normalize?$p(t,this.positionSize,this.opts.resolution,this.opts.wrapLongitude):t}getGeometrySize(t){if(Zp(t)){let n=0;for(let o of t)n+=this.getGeometrySize(o);return n}let e=this.getPathLength(t);return e<2?0:this.isClosed(t)?e<3?0:e+2:e}updateGeometryAttributes(t,e){if(e.geometrySize!==0)if(t&&Zp(t))for(let n of t){let o=this.getGeometrySize(n);e.geometrySize=o,this.updateGeometryAttributes(n,e),e.vertexStart+=o}else this._updateSegmentTypes(t,e),this._updatePositions(t,e)}_updateSegmentTypes(t,e){let n=this.attributes.segmentTypes,o=t?this.isClosed(t):!1,{vertexStart:r,geometrySize:s}=e;n.fill(0,r,r+s),o?(n[r]=_o,n[r+s-2]=_o):(n[r]+=E1,n[r+s-2]+=T1),n[r+s-1]=_o}_updatePositions(t,e){let{positions:n}=this.attributes;if(!n||!t)return;let{vertexStart:o,geometrySize:r}=e,s=new Array(3);for(let a=o,c=0;c<r;a++,c++)this.getPointOnPath(t,c,s),n[a*3]=s[0],n[a*3+1]=s[1],n[a*3+2]=s[2]}getPathLength(t){return t.length/this.positionSize}getPointOnPath(t,e,n=[]){let{positionSize:o}=this;e*o>=t.length&&(e+=1-t.length/o);let r=e*o;return n[0]=t[r],n[1]=t[r+1],n[2]=o===3&&t[r+2]||0,n}isClosed(t){if(!this.normalize)return!!this.opts.loop;let{positionSize:e}=this,n=t.length-e;return t[0]===t[n]&&t[1]===t[n+1]&&(e===2||t[2]===t[n+2])}};function Zp(i){return Array.isArray(i[0])}var L1=`struct PathUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  jointType: f32,
  capType: f32,
  miterLimit: f32,
  billboard: f32,
  widthUnits: i32,
};

@group(0) @binding(auto)
var<uniform> path: PathUniforms;
`,Hp=`layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,Xp={name:"path",source:L1,vs:Hp,fs:Hp,uniformTypes:{widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",jointType:"f32",capType:"f32",miterLimit:"f32",billboard:"f32",widthUnits:"i32"}};var Kp=`const EPSILON: f32 = 0.001;
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct JoinResult {
  offset: vec3<f32>,
  cornerOffset: vec2<f32>,
  miterLength: f32,
  pathPosition: vec2<f32>,
  pathLength: f32,
  jointType: f32,
};

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) instanceTypes: f32,
  @location(2) instanceLeftPositions: vec3<f32>,
  @location(3) instanceStartPositions: vec3<f32>,
  @location(4) instanceEndPositions: vec3<f32>,
  @location(5) instanceRightPositions: vec3<f32>,
  @location(6) instanceLeftPositions64Low: vec3<f32>,
  @location(7) instanceStartPositions64Low: vec3<f32>,
  @location(8) instanceEndPositions64Low: vec3<f32>,
  @location(9) instanceRightPositions64Low: vec3<f32>,
  @location(10) instanceStrokeWidths: f32,
  @location(11) instanceColors: vec4<f32>,
  @location(12) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) vCornerOffset: vec2<f32>,
  @location(2) vMiterLength: f32,
  @location(3) vPathPosition: vec2<f32>,
  @location(4) vPathLength: f32,
  @location(5) vJointType: f32,
  // Location 6 is reserved for TripsLayer's injected vTime varying.
  @location(7) clipCoordinates: vec2<f32>,
#ifdef DASH_ENABLED
  @location(8) vPathBounds: vec2<f32>,
#endif
};

fn flipIfTrue(flag: bool) -> f32 {
  return select(1.0, -1.0, flag);
}

fn clipLine(position: vec4<f32>, refPosition: vec4<f32>) -> vec4<f32> {
  if (position.w < EPSILON) {
    let r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
    return refPosition + (position - refPosition) * r;
  }
  return position;
}

#ifdef DASH_ENABLED
// Return the visible interval of the original segment before clipLine moves either endpoint.
fn getClippedPathRange(startW: f32, endW: f32) -> vec2<f32> {
  let startClipped = startW < EPSILON;
  let endClipped = endW < EPSILON;
  if (startClipped && endClipped) {
    return vec2<f32>(0.0, 0.0);
  }
  if (startClipped || endClipped) {
    let intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
    if (startClipped) {
      return vec2<f32>(intersection, 1.0);
    }
    return vec2<f32>(0.0, intersection);
  }
  return vec2<f32>(0.0, 1.0);
}
#endif

fn getLineJoinOffset(
  prevPoint: vec3<f32>,
  currPoint: vec3<f32>,
  nextPoint: vec3<f32>,
  width: vec2<f32>,
#ifdef DASH_ENABLED
  sourcePathLength: f32,
  sourcePathRange: vec2<f32>,
#endif
#ifdef ANTIALIASING
  coverageScale: f32,
#endif
  positions: vec2<f32>,
  instanceTypes: f32
) -> JoinResult {
  let isEnd = positions.x > 0.0;
  let sideOfPath = positions.y;
  let isJoint = select(0.0, 1.0, sideOfPath == 0.0);

  var deltaA3 = currPoint - prevPoint;
  var deltaB3 = nextPoint - currPoint;

  let rotationResult = project_needs_rotation(currPoint);
  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    deltaA3 = rotationResult.transform * deltaA3;
    deltaB3 = rotationResult.transform * deltaB3;
  }

  let deltaA = deltaA3.xy / width;
  let deltaB = deltaB3.xy / width;

  let lenA = length(deltaA);
  let lenB = length(deltaB);

  let dirA = select(vec2<f32>(0.0, 0.0), normalize(deltaA), lenA > 0.0);
  let dirB = select(vec2<f32>(0.0, 0.0), normalize(deltaB), lenB > 0.0);

  let perpA = vec2<f32>(-dirA.y, dirA.x);
  let perpB = vec2<f32>(-dirB.y, dirB.x);

  var tangent = dirA + dirB;
  tangent = select(perpA, normalize(tangent), length(tangent) > 0.0);
  let miterVec = vec2<f32>(-tangent.y, tangent.x);
  let dir = select(dirB, dirA, isEnd);
  let perp = select(perpB, perpA, isEnd);
#ifdef DASH_ENABLED
  let segmentLength2D = select(lenB, lenA, isEnd);

  // Extrusion happens in the XY plane, so segmentLength2D is a 2D length and pathPosition.y
  // below measures 2D distance along the segment. For a path that also moves in Z the true
  // arc length is longer by this ratio. Scaling pathLength and pathPosition.y by it makes
  // the coordinate measure real 3D distance while leaving the joint tests unchanged, since
  // they compare the two against each other and both are scaled alike. Billboard mode
  // extrudes in clip space, where the perspective divide has already reduced the segment to
  // its screen projection, so its complete common-space length is supplied by the caller.
  // Mirrors path-layer-vertex.glsl.ts.
  let currDelta3 = select(deltaB3, deltaA3, isEnd);
  let currLength2D = length(currDelta3.xy);
  // Do not clamp a valid denominator to EPSILON: high-zoom Web Mercator deltas are often
  // smaller than that in common space, and changing their scale corrupts even flat paths.
  let safeLength2D = select(1.0, currLength2D, currLength2D > 0.0);
  var arcLengthRatio = 1.0;
  var pathPositionOffset = 0.0;
  var pathLength = segmentLength2D;
  if (path.billboard != 0.0) {
    // clipLine may shorten the visible screen-space segment. Preserve the corresponding interval
    // of the complete common-space arclength instead of compressing the full dash period into the
    // visible span. Keep pathLength complete so justification is stable as the camera clips it.
    let visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
    arcLengthRatio = 0.0;
    if (segmentLength2D > 0.0) {
      arcLengthRatio = visiblePathLength / segmentLength2D;
    }
    pathPositionOffset = sourcePathLength * sourcePathRange.x;
    pathLength = sourcePathLength;
  } else if (currLength2D > 0.0) {
    arcLengthRatio = length(currDelta3) / safeLength2D;
    pathLength = segmentLength2D * arcLengthRatio;
  }
#else
  let pathLength = select(lenB, lenA, isEnd);
#endif

  let sinHalfA = abs(dot(miterVec, perp));
  let cosHalfA = abs(dot(dirA, miterVec));
  let turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
  let cornerPosition = sideOfPath * turnDirection;

  var miterSize = 1.0 / max(sinHalfA, EPSILON);
  miterSize = mix(
    min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
    miterSize,
    step(0.0, cornerPosition)
  );

  var offsetVec =
    mix(miterVec * miterSize, perp, step(0.5, cornerPosition)) *
    (sideOfPath + isJoint * turnDirection);

  let isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
  let isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
  let isCap = isStartCap || isEndCap;

  var jointType = path.jointType;
  if (isCap) {
    offsetVec = mix(
      perp * sideOfPath,
      dir * path.capType * 4.0 * flipIfTrue(isStartCap),
      isJoint
    );
    jointType = path.capType;
  }

#ifdef ANTIALIASING
  let coverageOffsetVec = offsetVec * coverageScale;
  var miterLength = dot(coverageOffsetVec, miterVec * turnDirection);
#else
  var miterLength = dot(offsetVec, miterVec * turnDirection);
#endif
  miterLength = select(miterLength, isJoint, isCap);

#ifdef ANTIALIASING
  let offsetFromStartOfPath = coverageOffsetVec + deltaA * select(0.0, 1.0, isEnd);
#else
  let offsetFromStartOfPath = offsetVec + deltaA * select(0.0, 1.0, isEnd);
#endif
  let pathPosition = vec2<f32>(
    dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
    pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
    dot(offsetFromStartOfPath, dir)
#endif
  );
  let isValid = step(f32(instanceTypes), 3.5);
#ifdef ANTIALIASING
  var offset = vec3<f32>(coverageOffsetVec * width * isValid, 0.0);
#else
  var offset = vec3<f32>(offsetVec * width * isValid, 0.0);
#endif

  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    offset = rotationResult.transform * offset;
  }

#ifdef ANTIALIASING
  return JoinResult(
    offset, coverageOffsetVec, miterLength, pathPosition, pathLength, jointType
  );
#else
  return JoinResult(offset, offsetVec, miterLength, pathPosition, pathLength, jointType);
#endif
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let isEnd = attributes.positions.x;

  let prevPosition = mix(attributes.instanceLeftPositions, attributes.instanceStartPositions, isEnd);
  let prevPosition64Low = mix(
    attributes.instanceLeftPositions64Low,
    attributes.instanceStartPositions64Low,
    isEnd
  );
  let currPosition = mix(attributes.instanceStartPositions, attributes.instanceEndPositions, isEnd);
  let currPosition64Low = mix(
    attributes.instanceStartPositions64Low,
    attributes.instanceEndPositions64Low,
    isEnd
  );
  let nextPosition = mix(attributes.instanceEndPositions, attributes.instanceRightPositions, isEnd);
  let nextPosition64Low = mix(
    attributes.instanceEndPositions64Low,
    attributes.instanceRightPositions64Low,
    isEnd
  );

  geometry.worldPosition = currPosition;

  let widthPixels =
    clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * path.widthScale, path.widthUnits),
      path.widthMinPixels,
      path.widthMaxPixels
    ) / 2.0;

  if (path.billboard != 0.0) {
#ifdef DASH_ENABLED
    let prevProjection = project_position_to_clipspace_and_commonspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    let nextProjection = project_position_to_clipspace_and_commonspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
    let prevPositionCommon = prevProjection.commonPosition.xyz;
    let nextPositionCommon = nextProjection.commonPosition.xyz;
    var prevPositionScreen = prevProjection.clipPosition;
    var nextPositionScreen = nextProjection.clipPosition;
#else
    var prevPositionScreen = project_position_to_clipspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    var nextPositionScreen = project_position_to_clipspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
#endif
    let currProjection = project_position_to_clipspace_and_commonspace(
      currPosition, currPosition64Low, ZERO_OFFSET
    );
    geometry.position = currProjection.commonPosition;
    var currPositionScreen = currProjection.clipPosition;
#ifdef DASH_ENABLED
    let currPositionCommon = currProjection.commonPosition.xyz;
    let sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
    let sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
    let billboardPathRange = getClippedPathRange(
      sourcePathStartScreen.w, sourcePathEndScreen.w
    );
#endif

    prevPositionScreen = clipLine(prevPositionScreen, currPositionScreen);
    nextPositionScreen = clipLine(nextPositionScreen, currPositionScreen);
    currPositionScreen = clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));

#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
#ifdef DASH_ENABLED
    let currentDeltaCommon = select(
      nextPositionCommon - currPositionCommon,
      currPositionCommon - prevPositionCommon,
      isEnd > 0.0
    );
    let billboardPathLength = select(
      0.0,
      length(currentDeltaCommon) * project.scale / (widthPixels * project.focalDistance),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionScreen.xyz / prevPositionScreen.w,
      currPositionScreen.xyz / currPositionScreen.w,
      nextPositionScreen.xyz / nextPositionScreen.w,
      project_pixel_size_to_clipspace(vec2<f32>(widthPixels, widthPixels)),
#ifdef DASH_ENABLED
      billboardPathLength,
      billboardPathRange,
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    // Phase and justification use the complete source segment, while cap and joint coverage
    // must still recognize the endpoints moved by clipLine.
    varyings.vPathBounds = billboardPathLength * billboardPathRange;
#endif

    geometry.uv = join.pathPosition;
    varyings.position = vec4<f32>(
      currPositionScreen.xyz + join.offset * currPositionScreen.w,
      currPositionScreen.w
    );
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  } else {
    let prevPositionCommon = project_position_vec3_f64(prevPosition, prevPosition64Low);
    let currPositionCommon = project_position_vec3_f64(currPosition, currPosition64Low);
    let nextPositionCommon = project_position_vec3_f64(nextPosition, nextPosition64Low);

    let width = vec2<f32>(
      project_pixel_size_float(widthPixels),
      project_pixel_size_float(widthPixels)
    );
#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionCommon,
      currPositionCommon,
      nextPositionCommon,
      width,
#ifdef DASH_ENABLED
      1.0,
      vec2<f32>(0.0, 1.0),
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    varyings.vPathBounds = vec2<f32>(0.0, join.pathLength);
#endif

    geometry.position = vec4<f32>(currPositionCommon + join.offset, 1.0);
    geometry.uv = join.pathPosition;
    varyings.position = project_common_position_to_clipspace(geometry.position);
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  varyings.vColor = vec4<f32>(
    attributes.instanceColors.rgb,
    attributes.instanceColors.a * layer.opacity
  );
  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.vPathPosition;

#ifdef ANTIALIASING
  // Coordinates of the outer silhouette, in units of half-width: rounded joints and caps are
  // bounded by the corner offset, everywhere else by the edge of the stroke. Dividing by the
  // screen-space derivative converts the distance to the boundary into device pixels, which stays
  // correct under perspective foreshortening and under extensions that rescale the stroke.
#ifdef DASH_ENABLED
  let isCorner =
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y;
#else
  let isCorner = varyings.vPathPosition.y < 0.0 || varyings.vPathPosition.y > varyings.vPathLength;
#endif
  let isRound = varyings.vJointType > 0.5;

  // Distance to the silhouette in device pixels, from the derivative of the coordinate that
  // bounds it. Computed before the discards below: derivatives need uniform control flow and are
  // undefined after a discard in the quad. See dev-docs/RFCs/v9.4/analytic-antialiasing-rfc.md
  let bodyCoord = abs(varyings.vPathPosition.x);
  let cornerCoord = length(varyings.vCornerOffset);
  // Both evaluated so each derivative stays on one field across the corner/body boundary
  let bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
  let cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
  // Rounded corners still intersect the stroke-width envelope. Extensions may remap
  // vPathPosition.x independently of vCornerOffset, as PathStyleExtension does for offsets.
  let edgePixels = select(bodyPixels, min(cornerPixels, bodyPixels), isRound && isCorner);
#else
  let edgePixels = select(bodyPixels, cornerPixels, isRound && isCorner);
#endif

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  if (isCorner) {
    if (!isRound && varyings.vMiterLength > path.miterLimit + 1.0) {
      discard;
    }
  }

  var color = varyings.vColor;

  // Feather one device pixel across the width only, before premultiplication. edgePixels is a
  // signed device-pixel distance and SMOOTH_EDGE_RADIUS is 0.5, so this ramps across one pixel.
  color.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
  if (
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y
  ) {
#else
  if (
    varyings.vPathPosition.y < 0.0 ||
    varyings.vPathPosition.y > varyings.vPathLength
  ) {
#endif
    if (varyings.vJointType > 0.5 && length(varyings.vCornerOffset) > 1.0) {
      discard;
    }
    if (
      varyings.vJointType < 0.5 &&
      varyings.vMiterLength > path.miterLimit + 1.0
    ) {
      discard;
    }
  }
#endif

  // Fragment-layer injections that discard pixels must run after analytic coverage derivatives.
  // See TripsLayer, which rejects fragments outside of the active time window at this anchor.
  // DECKGL_FILTER_COLOR
  clip_filterColor(varyings.clipCoordinates);
#ifdef ANTIALIASING
  return deckgl_premultiplied_alpha(color);
#else
  return deckgl_premultiplied_alpha(varyings.vColor);
#endif
}
`;var Jp=`#version 300 es
#define SHADER_NAME path-layer-vertex-shader
in vec2 positions;
in float instanceTypes;
in vec3 instanceStartPositions;
in vec3 instanceEndPositions;
in vec3 instanceLeftPositions;
in vec3 instanceRightPositions;
in vec3 instanceLeftPositions64Low;
in vec3 instanceStartPositions64Low;
in vec3 instanceEndPositions64Low;
in vec3 instanceRightPositions64Low;
in float instanceStrokeWidths;
in vec4 instanceColors;
in float rowIndexes;
uniform float opacity;
out vec4 vColor;
out vec2 vCornerOffset;
out float vMiterLength;
out vec2 vPathPosition;
out float vPathLength;
out float vJointType;
#ifdef DASH_ENABLED
out vec2 vPathBounds;
#endif
const float EPSILON = 0.001;
const vec3 ZERO_OFFSET = vec3(0.0);
float flipIfTrue(bool flag) {
return -(float(flag) * 2. - 1.);
}
vec3 getLineJoinOffset(
vec3 prevPoint, vec3 currPoint, vec3 nextPoint,
vec2 width
#ifdef DASH_ENABLED
, float sourcePathLength, vec2 sourcePathRange
#endif
#ifdef ANTIALIASING
, float coverageScale
#endif
) {
bool isEnd = positions.x > 0.0;
float sideOfPath = positions.y;
float isJoint = float(sideOfPath == 0.0);
vec3 deltaA3 = (currPoint - prevPoint);
vec3 deltaB3 = (nextPoint - currPoint);
mat3 rotationMatrix;
bool needsRotation = !path.billboard && project_needs_rotation(currPoint, rotationMatrix);
if (needsRotation) {
deltaA3 = deltaA3 * rotationMatrix;
deltaB3 = deltaB3 * rotationMatrix;
}
vec2 deltaA = deltaA3.xy / width;
vec2 deltaB = deltaB3.xy / width;
float lenA = length(deltaA);
float lenB = length(deltaB);
vec2 dirA = lenA > 0. ? normalize(deltaA) : vec2(0.0, 0.0);
vec2 dirB = lenB > 0. ? normalize(deltaB) : vec2(0.0, 0.0);
vec2 perpA = vec2(-dirA.y, dirA.x);
vec2 perpB = vec2(-dirB.y, dirB.x);
vec2 tangent = dirA + dirB;
tangent = length(tangent) > 0. ? normalize(tangent) : perpA;
vec2 miterVec = vec2(-tangent.y, tangent.x);
vec2 dir = isEnd ? dirA : dirB;
vec2 perp = isEnd ? perpA : perpB;
float L = isEnd ? lenA : lenB;
#ifdef DASH_ENABLED
vec3 currDelta3 = isEnd ? deltaA3 : deltaB3;
float currLength2D = length(currDelta3.xy);
float arcLengthRatio = 1.0;
float pathPositionOffset = 0.0;
float pathLength = L;
if (path.billboard) {
float visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
arcLengthRatio = L > 0.0 ? visiblePathLength / L : 0.0;
pathPositionOffset = sourcePathLength * sourcePathRange.x;
pathLength = sourcePathLength;
} else if (currLength2D > 0.0) {
arcLengthRatio = length(currDelta3) / currLength2D;
pathLength = L * arcLengthRatio;
}
#endif
float sinHalfA = abs(dot(miterVec, perp));
float cosHalfA = abs(dot(dirA, miterVec));
float turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
float cornerPosition = sideOfPath * turnDirection;
float miterSize = 1.0 / max(sinHalfA, EPSILON);
miterSize = mix(
min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
miterSize,
step(0.0, cornerPosition)
);
vec2 offsetVec = mix(miterVec * miterSize, perp, step(0.5, cornerPosition))
* (sideOfPath + isJoint * turnDirection);
bool isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
bool isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
bool isCap = isStartCap || isEndCap;
if (isCap) {
offsetVec = mix(perp * sideOfPath, dir * path.capType * 4.0 * flipIfTrue(isStartCap), isJoint);
vJointType = path.capType;
} else {
vJointType = path.jointType;
}
#ifdef ANTIALIASING
vec2 coverageOffsetVec = offsetVec * coverageScale;
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = coverageOffsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = coverageOffsetVec + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(coverageOffsetVec * width * isValid, 0.0);
#else
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = offsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = vCornerOffset + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(offsetVec * width * isValid, 0.0);
#endif
if (needsRotation) {
offset = rotationMatrix * offset;
}
return offset;
}
void clipLine(inout vec4 position, vec4 refPosition) {
if (position.w < EPSILON) {
float r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
position = refPosition + (position - refPosition) * r;
}
}
#ifdef DASH_ENABLED
vec2 getClippedPathRange(float startW, float endW) {
bool startClipped = startW < EPSILON;
bool endClipped = endW < EPSILON;
if (startClipped && endClipped) {
return vec2(0.0);
}
if (startClipped || endClipped) {
float intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
return startClipped ? vec2(intersection, 1.0) : vec2(0.0, intersection);
}
return vec2(0.0, 1.0);
}
#endif
void main() {
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
float isEnd = positions.x;
vec3 prevPosition = mix(instanceLeftPositions, instanceStartPositions, isEnd);
vec3 prevPosition64Low = mix(instanceLeftPositions64Low, instanceStartPositions64Low, isEnd);
vec3 currPosition = mix(instanceStartPositions, instanceEndPositions, isEnd);
vec3 currPosition64Low = mix(instanceStartPositions64Low, instanceEndPositions64Low, isEnd);
vec3 nextPosition = mix(instanceEndPositions, instanceRightPositions, isEnd);
vec3 nextPosition64Low = mix(instanceEndPositions64Low, instanceRightPositions64Low, isEnd);
geometry.worldPosition = currPosition;
vec2 widthPixels = vec2(clamp(
project_size_to_pixel(instanceStrokeWidths * path.widthScale, path.widthUnits),
path.widthMinPixels, path.widthMaxPixels) / 2.0);
vec3 width;
if (path.billboard) {
#ifdef DASH_ENABLED
vec4 prevPositionCommon;
vec4 nextPositionCommon;
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET, prevPositionCommon
);
#else
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET
);
#endif
vec4 currPositionScreen = project_position_to_clipspace(currPosition, currPosition64Low, ZERO_OFFSET, geometry.position);
#ifdef DASH_ENABLED
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET, nextPositionCommon
);
#else
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET
);
#endif
#ifdef DASH_ENABLED
vec4 sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
vec4 sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
vec2 billboardPathRange = getClippedPathRange(
sourcePathStartScreen.w, sourcePathEndScreen.w
);
#endif
clipLine(prevPositionScreen, currPositionScreen);
clipLine(nextPositionScreen, currPositionScreen);
clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));
width = vec3(widthPixels, 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = vec2(0.5 / project.devicePixelRatio);
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
#ifdef DASH_ENABLED
vec3 currentDeltaCommon = isEnd > 0.0
? geometry.position.xyz - prevPositionCommon.xyz
: nextPositionCommon.xyz - geometry.position.xyz;
float billboardPathLength = width.x > 0.0
? length(currentDeltaCommon) * project.scale / (width.x * project.focalDistance)
: 0.0;
#endif
vec3 offset = getLineJoinOffset(
prevPositionScreen.xyz / prevPositionScreen.w,
currPositionScreen.xyz / currPositionScreen.w,
nextPositionScreen.xyz / nextPositionScreen.w,
project_pixel_size_to_clipspace(width.xy)
#ifdef DASH_ENABLED
,
billboardPathLength, billboardPathRange
#endif
#ifdef ANTIALIASING
,
coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = billboardPathLength * billboardPathRange;
#endif
DECKGL_FILTER_GL_POSITION(currPositionScreen, geometry);
gl_Position = vec4(currPositionScreen.xyz + offset * currPositionScreen.w, currPositionScreen.w);
} else {
prevPosition = project_position(prevPosition, prevPosition64Low);
currPosition = project_position(currPosition, currPosition64Low);
nextPosition = project_position(nextPosition, nextPosition64Low);
width = vec3(project_pixel_size(widthPixels), 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = project_pixel_size(vec2(0.5 / project.devicePixelRatio));
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
vec3 offset = getLineJoinOffset(
prevPosition, currPosition, nextPosition, width.xy
#ifdef DASH_ENABLED
, 1.0, vec2(0.0, 1.0)
#endif
#ifdef ANTIALIASING
, coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = vec2(0.0, vPathLength);
#endif
geometry.position = vec4(currPosition + offset, 1.0);
gl_Position = project_common_position_to_clipspace(geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`;var Qp=`#version 300 es
#define SHADER_NAME path-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 vCornerOffset;
in float vMiterLength;
in vec2 vPathPosition;
in float vPathLength;
in float vJointType;
#ifdef DASH_ENABLED
in vec2 vPathBounds;
#endif
out vec4 fragColor;
void main(void) {
geometry.uv = vPathPosition;
#ifdef ANTIALIASING
#ifdef DASH_ENABLED
bool isCorner = vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y;
#else
bool isCorner = vPathPosition.y < 0.0 || vPathPosition.y > vPathLength;
#endif
bool isRound = vJointType > 0.5;
float bodyCoord = abs(vPathPosition.x);
float cornerCoord = length(vCornerOffset);
float bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
float cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
float edgePixels = isRound && isCorner ? min(cornerPixels, bodyPixels) : bodyPixels;
#else
float edgePixels = isRound && isCorner ? cornerPixels : bodyPixels;
#endif
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
if (isCorner) {
if (!isRound && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
fragColor.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
if (vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y) {
#else
if (vPathPosition.y < 0.0 || vPathPosition.y > vPathLength) {
#endif
if (vJointType > 0.5 && length(vCornerOffset) > 1.0) {
discard;
}
if (vJointType < 0.5 && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var eg=[0,0,0,255],A1={widthUnits:"meters",widthScale:{type:"number",min:0,value:1},widthMinPixels:{type:"number",min:0,value:0},widthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},jointRounded:!1,capRounded:!1,miterLimit:{type:"number",min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,getPath:{type:"accessor",value:i=>i.path},getColor:{type:"accessor",value:eg},getWidth:{type:"accessor",value:1},rounded:{deprecatedFor:["jointRounded","capRounded"]}},bl={enter:(i,t)=>t.length?t.subarray(t.length-i.length):i};function I1(i){if(i.isGeospatial)return null;let{unitsPerMeter:t}=i.distanceScales;return[t[0],t[1],t[2]]}function tg(i,t){return i===t||!!(i&&t&&i.length===t.length&&i.every((e,n)=>e===t[n]))}var wo=class extends at{getShaders(){let{antialiasing:t}=this.props;return super.getShaders({vs:Jp,fs:Qp,source:Kp,defines:t?{ANTIALIASING:1}:{},modules:[dt,ut,gt,Xp,...this.context.device.type==="webgpu"?[ki]:[]]})}get wrapLongitude(){return!1}getBounds(){return this.context.device.type==="webgpu"?null:this.getAttributeManager()?.getBounds(["vertexPositions"])}getPathProjectionScale(t){let e=this.props.coordinateSystem;if(!!!this.getAttributeManager()?.getAttributes().instanceDashOffsets)return null;if(t instanceof st&&t.zoom>=12&&(e==="default"||e==="lnglat"||e==="cartesian")){let s=Qt.getUniforms({viewport:t,coordinateSystem:e,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[t.projectionMode,s.coordinateOrigin[1],s.commonOrigin[1],...s.commonUnitsPerWorldUnit,...s.commonUnitsPerWorldUnit2,s.commonUnitsPerMeter[2]]}let r=I1(t);return r?[t.projectionMode,...r]:[t.projectionMode]}shouldUpdateState(t){let{viewport:e}=this.context;return super.shouldUpdateState(t)||this.state?.tessellationResolution!==e.resolution||!tg(this.state?.pathProjectionScale,this.getPathProjectionScale(e))}initializeState(){let e=this.context.device.type==="webgpu";this.getAttributeManager().addInstanced({...e?{pathPositions:{size:24,type:"float32",transition:!1,accessor:"getPath",update:this.calculateWebGPUPositions,shaderAttributes:{instanceLeftPositions:{size:3,elementOffset:0},instanceStartPositions:{size:3,elementOffset:3},instanceEndPositions:{size:3,elementOffset:6},instanceRightPositions:{size:3,elementOffset:9},instanceLeftPositions64Low:{size:3,elementOffset:12},instanceStartPositions64Low:{size:3,elementOffset:15},instanceEndPositions64Low:{size:3,elementOffset:18},instanceRightPositions64Low:{size:3,elementOffset:21}},noAlloc:!0}}:{vertexPositions:{size:3,vertexOffset:1,type:"float64",fp64:this.use64bitPositions(),transition:bl,accessor:"getPath",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}}},instanceTypes:{size:1,type:e?"float32":"uint8",update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{size:1,accessor:"getWidth",transition:e?!1:bl,defaultValue:1,bufferGroup:"path-instance-data"},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",accessor:"getColor",transition:e?!1:bl,defaultValue:eg,bufferGroup:"path-instance-data"},rowIndexes:{size:1,type:"uint32",accessor:(o,{index:r})=>o&&o.__source?o.__source.index:r,bufferGroup:"path-instance-data"}}),this.setState({pathTesselator:new Po({fp64:this.use64bitPositions(),isWebGPU:e}),tessellationResolution:this.context.viewport.resolution,pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(t){super.updateState(t);let{props:e,oldProps:n,changeFlags:o}=t,r=this.getAttributeManager(),{viewport:s}=this.context,a=this.state.tessellationResolution!==s.resolution,c=this.getPathProjectionScale(s),l=!tg(this.state.pathProjectionScale,c),h=o.updateTriggersChanged&&(o.updateTriggersChanged.all||o.updateTriggersChanged.getPath)||e._pathType!==n._pathType||e.positionFormat!==n.positionFormat||e.wrapLongitude!==n.wrapLongitude||a;if(o.dataChanged||h){let{pathTesselator:d}=this.state,p=e.data.attributes||{};d.updateGeometry({data:e.data,geometryBuffer:p.getPath,buffers:p,normalize:!e._pathType,loop:e._pathType==="loop",getGeometry:e.getPath,positionFormat:e.positionFormat,wrapLongitude:e.wrapLongitude,resolution:s.resolution,dataChanged:h?void 0:o.dataChanged}),this.setState({numInstances:d.instanceCount,startIndices:d.vertexStarts,tessellationResolution:s.resolution,pathProjectionScale:c}),!o.dataChanged||h?r.invalidateAll():l&&r.invalidate("instanceDashOffsets")}else l&&(this.setState({pathProjectionScale:c}),r.invalidate("instanceDashOffsets"));(o.extensionsChanged||e.antialiasing!==n.antialiasing)&&(this.state.model?.destroy(),this.state.model=this._getModel(),r.invalidateAll())}getPickingInfo(t){let e=super.getPickingInfo(t),{index:n}=e,o=this.props.data;return o[0]&&o[0].__source&&(e.object=o.find(r=>r.__source.index===n)),e}disablePickingIndex(t){let e=this.props.data;if(e[0]&&e[0].__source)for(let n=0;n<e.length;n++)e[n].__source.index===t&&this._disablePickingIndex(n);else super.disablePickingIndex(t)}draw({uniforms:t}){let{jointRounded:e,capRounded:n,billboard:o,miterLimit:r,widthUnits:s,widthScale:a,widthMinPixels:c,widthMaxPixels:l}=this.props,f=this.state.model,h={jointType:Number(e),capType:Number(n),billboard:o,widthUnits:nt[s],widthScale:a,miterLimit:r,widthMinPixels:c,widthMaxPixels:l};f.shaderInputs.setProps({path:h}),f.draw(this.context.renderPass)}_getModel(){let t=[0,1,2,1,4,2,1,3,4,3,5,4],e=[0,0,0,-1,0,1,1,-1,1,1,1,0];return new ct(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Lt({topology:"triangle-list",attributes:{indices:new Uint16Array(t),positions:{value:new Float32Array(e),size:2}}}),isInstanced:!0})}calculatePositions(t){let{pathTesselator:e}=this.state;t.startIndices=e.vertexStarts,t.value=e.get("positions")}calculateSegmentTypes(t){let{pathTesselator:e}=this.state;t.startIndices=e.vertexStarts,t.value=e.get("segmentTypes")}calculateWebGPUPositions(t){let{pathTesselator:e}=this.state,n=e.get("positions");if(!n){t.value=null;return}let o=e.instanceCount,r=new Float32Array(o*24),s=[-1,0,1,2];for(let a=0;a<o;a++){let c=a*24;for(let l=0;l<4;l++){let f=a+s[l],h=c+l*3;for(let u=0;u<3;u++){let d=f>=0&&f<o?n[f*3+u]:0,p=Math.fround(d);r[h+u]=p,r[h+u+12]=d-p}}}t.startIndices=e.vertexStarts,t.value=r}};wo.defaultProps=A1;wo.layerName="PathLayer";var He=wo;var hg=Vm(sg(),1);var bs=gs.CLOCKWISE,ag=gs.COUNTER_CLOCKWISE,Me={isClosed:!0};function $1(i){if(i=i&&i.positions||i,!Array.isArray(i)&&!ArrayBuffer.isView(i))throw new Error("invalid polygon")}function zi(i){return"positions"in i?i.positions:i}function So(i){return"holeIndices"in i?i.holeIndices:null}function Z1(i){return Array.isArray(i[0])}function H1(i){return i.length>=1&&i[0].length>=2&&Number.isFinite(i[0][0])}function X1(i){let t=i[0],e=i[i.length-1];return t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]}function K1(i,t,e,n){for(let o=0;o<t;o++)if(i[e+o]!==i[n-t+o])return!1;return!0}function cg(i,t,e,n,o){let r=t,s=e.length;for(let a=0;a<s;a++)for(let c=0;c<n;c++)i[r++]=e[a][c]||0;if(!X1(e))for(let a=0;a<n;a++)i[r++]=e[0][a]||0;return Me.start=t,Me.end=r,Me.size=n,go(i,o,Me),r}function lg(i,t,e,n,o=0,r,s){r=r||e.length;let a=r-o;if(a<=0)return t;let c=t;for(let l=0;l<a;l++)i[c++]=e[o+l];if(!K1(e,n,o,r))for(let l=0;l<n;l++)i[c++]=e[o+l];return Me.start=t,Me.end=c,Me.size=n,go(i,s,Me),c}function Cs(i,t){$1(i);let e=[],n=[];if("positions"in i){let{positions:o,holeIndices:r}=i;if(r){let s=0;for(let a=0;a<=r.length;a++)s=lg(e,s,o,t,r[a-1],r[a],a===0?bs:ag),n.push(s);return n.pop(),{positions:e,holeIndices:n}}i=o}if(!Z1(i))return lg(e,0,i,t,0,e.length,bs),e;if(!H1(i)){let o=0;for(let[r,s]of i.entries())o=cg(e,o,s,t,r===0?bs:ag),n.push(o);return n.pop(),{positions:e,holeIndices:n}}return cg(e,0,i,t,bs),e}function Tl(i,t,e){let n=i.length/3,o=0;for(let r=0;r<n;r++){let s=(r+1)%n;o+=i[r*3+t]*i[s*3+e],o-=i[s*3+t]*i[r*3+e]}return Math.abs(o/2)}function fg(i,t,e,n){let o=i.length/3;for(let r=0;r<o;r++){let s=r*3,a=i[s+0],c=i[s+1],l=i[s+2];i[s+t]=a,i[s+e]=c,i[s+n]=l}}function ug(i,t,e,n){let o=So(i);o&&(o=o.map(a=>a/t));let r=zi(i),s=n&&t===3;if(e){let a=r.length;r=r.slice();let c=[];for(let l=0;l<a;l+=t){c[0]=r[l],c[1]=r[l+1],s&&(c[2]=r[l+2]);let f=e(c);r[l]=f[0],r[l+1]=f[1],s&&(r[l+2]=f[2])}}if(s){let a=Tl(r,0,1),c=Tl(r,0,2),l=Tl(r,1,2);if(!a&&!c&&!l)return[];a>c&&a>l||(c>l?(e||(r=r.slice()),fg(r,0,2,1)):(e||(r=r.slice()),fg(r,2,0,1)))}return(0,hg.default)(r,o,t)}var Eo=class extends be{constructor(t){let{fp64:e,IndexType:n=Uint32Array}=t;super({...t,attributes:{positions:{size:3,type:e?Float64Array:Float32Array},vertexValid:{type:Uint16Array,size:1},indices:{type:n,size:1}}})}get(t){let{attributes:e}=this;return t==="indices"?e.indices&&e.indices.subarray(0,this.vertexCount):e[t]}updateGeometry(t){super.updateGeometry(t);let e=this.buffers.indices;if(e)this.vertexCount=(e.value||e).length;else if(this.data&&!this.getGeometry)throw new Error("missing indices buffer")}normalizeGeometry(t){if(this.normalize){let e=Cs(t,this.positionSize);return this.opts.resolution?vo(zi(e),So(e),{size:this.positionSize,gridResolution:this.opts.resolution,edgeTypes:!0}):this.opts.wrapLongitude?wl(zi(e),So(e),{size:this.positionSize,maxLatitude:86,edgeTypes:!0}):e}return t}getGeometrySize(t){if(pg(t)){let e=0;for(let n of t)e+=this.getGeometrySize(n);return e}return zi(t).length/this.positionSize}getGeometryFromBuffer(t){return this.normalize||!this.buffers.indices?super.getGeometryFromBuffer(t):null}updateGeometryAttributes(t,e){if(t&&pg(t))for(let n of t){let o=this.getGeometrySize(n);e.geometrySize=o,this.updateGeometryAttributes(n,e),e.vertexStart+=o,e.indexStart=this.indexStarts[e.geometryIndex+1]}else{let n=t;this._updateIndices(n,e),this._updatePositions(n,e),this._updateVertexValid(n,e)}}_updateIndices(t,{geometryIndex:e,vertexStart:n,indexStart:o}){let{attributes:r,indexStarts:s,typedArrayManager:a}=this,c=r.indices;if(!c||!t)return;let l=o,f=ug(t,this.positionSize,this.opts.preproject,this.opts.full3d);c=a.allocate(c,o+f.length,{copy:!0});for(let h=0;h<f.length;h++)c[l++]=f[h]+n;s[e+1]=o+f.length,r.indices=c}_updatePositions(t,{vertexStart:e,geometrySize:n}){let{attributes:{positions:o},positionSize:r}=this;if(!o||!t)return;let s=zi(t);for(let a=e,c=0;c<n;a++,c++){let l=s[c*r],f=s[c*r+1],h=r>2?s[c*r+2]:0;o[a*3]=l,o[a*3+1]=f,o[a*3+2]=h}}_updateVertexValid(t,{vertexStart:e,geometrySize:n}){let{positionSize:o}=this,r=this.attributes.vertexValid,s=t&&So(t);if(t&&t.edgeTypes?r.set(t.edgeTypes,e):r.fill(1,e,e+n),s)for(let a=0;a<s.length;a++)r[e+s[a]/o-1]=0;r[e+n-1]=0}};function pg(i){return Array.isArray(i)&&i.length>0&&!Number.isFinite(i[0])}var J1=`struct SolidPolygonUniforms {
  extruded: f32,
  isWireframe: f32,
  elevationScale: f32,
};

@group(0) @binding(auto) var<uniform> solidPolygon: SolidPolygonUniforms;
`,gg=`layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,mg={name:"solidPolygon",source:J1,vs:gg,fs:gg,uniformTypes:{extruded:"f32",isWireframe:"f32",elevationScale:"f32"}};var Ms=`in vec4 fillColors;
in vec4 lineColors;
in float rowIndexes;
out vec4 vColor;
struct PolygonProps {
vec3 positions;
vec3 positions64Low;
vec3 normal;
float elevations;
};
vec3 project_offset_normal(vec3 vector) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
return normalize(vector * project.commonUnitsPerWorldUnit);
}
return project_normal(vector);
}
void calculatePosition(PolygonProps props) {
vec3 pos = props.positions;
vec3 pos64Low = props.positions64Low;
vec3 normal = props.normal;
vec4 colors = solidPolygon.isWireframe ? lineColors : fillColors;
geometry.worldPosition = props.positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
if (solidPolygon.extruded) {
pos.z += props.elevations * solidPolygon.elevationScale;
}
gl_Position = project_position_to_clipspace(pos, pos64Low, vec3(0.), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (solidPolygon.extruded) {
#ifdef IS_SIDE_VERTEX
normal = project_offset_normal(normal);
#else
normal = project_normal(normal);
#endif
geometry.normal = normal;
vec3 lightColor = lighting_getLightColor(colors.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, colors.a * layer.opacity);
} else {
vColor = vec4(colors.rgb, colors.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`;var yg=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader
in vec3 vertexPositions;
in vec3 vertexPositions64Low;
in float elevations;
${Ms}
void main(void) {
PolygonProps props;
props.positions = vertexPositions;
props.positions64Low = vertexPositions64Low;
props.elevations = elevations;
props.normal = vec3(0.0, 0.0, 1.0);
calculatePosition(props);
}
`;var xg=`#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader-side
#define IS_SIDE_VERTEX
in vec2 positions;
in vec3 vertexPositions;
in vec3 nextVertexPositions;
in vec3 vertexPositions64Low;
in vec3 nextVertexPositions64Low;
in float elevations;
in float instanceVertexValid;
${Ms}
void main(void) {
if(instanceVertexValid < 0.5){
gl_Position = vec4(0.);
return;
}
PolygonProps props;
vec3 pos;
vec3 pos64Low;
vec3 nextPos;
vec3 nextPos64Low;
#if RING_WINDING_ORDER_CW == 1
pos = vertexPositions;
pos64Low = vertexPositions64Low;
nextPos = nextVertexPositions;
nextPos64Low = nextVertexPositions64Low;
#else
pos = nextVertexPositions;
pos64Low = nextVertexPositions64Low;
nextPos = vertexPositions;
nextPos64Low = vertexPositions64Low;
#endif
props.positions = mix(pos, nextPos, positions.x);
props.positions64Low = mix(pos64Low, nextPos64Low, positions.x);
props.normal = vec3(
pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
0.0);
props.elevations = elevations * positions.y;
calculatePosition(props);
}
`;var vg=`#version 300 es
#define SHADER_NAME solid-polygon-layer-fragment-shader
precision highp float;
in vec4 vColor;
out vec4 fragColor;
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function _g(){return`fn project_offset_normal(vector: vec3<f32>) -> vec3<f32> {
  if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
    return normalize(vector * project.commonUnitsPerWorldUnit);
  }
  return project_normal(vector);
}

fn apply_polygon_color(
  colors: vec4<f32>,
  normal: vec3<f32>,
  position: vec4<f32>
) -> vec4<f32> {
  if (solidPolygon.extruded > 0.5) {
    let lightColor = lighting_getLightColor2(
      colors.rgb,
      project.cameraPosition,
      position.xyz,
      normal
    );
    return vec4<f32>(lightColor, colors.a * layer.opacity);
  }
  return vec4<f32>(colors.rgb, colors.a * layer.opacity);
}
`}function Pg(){return`@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0, 0.0);

  clip_filterColor(inp.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = inp.vColor;

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`}function Q1(){return`${_g()}

struct Attributes {
  @location(0) vertexPositions: vec3<f32>,
  @location(1) vertexPositions64Low: vec3<f32>,
  @location(2) elevations: f32,
  @location(3) fillColors: vec4<f32>,
  @location(4) lineColors: vec4<f32>,
  @location(5) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;

  var pos = attributes.vertexPositions;
  if (solidPolygon.extruded > 0.5) {
    pos.z += attributes.elevations * solidPolygon.elevationScale;
  }

  geometry.worldPosition = attributes.vertexPositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    pos,
    attributes.vertexPositions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_normal(vec3<f32>(0.0, 0.0, 1.0));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${Pg()}
`}function tC(i){return`const RING_WINDING_ORDER_CW: bool = ${i?"true":"false"};

${_g()}

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) vertexPositions: vec3<f32>,
  @location(2) vertexPositions64Low: vec3<f32>,
  @location(3) nextVertexPositions: vec3<f32>,
  @location(4) nextVertexPositions64Low: vec3<f32>,
  @location(5) vertexValid: f32,
  @location(6) elevations: f32,
  @location(7) fillColors: vec4<f32>,
  @location(8) lineColors: vec4<f32>,
  @location(9) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;
  outp.position = vec4<f32>(0.0);
  outp.vColor = vec4<f32>(0.0);
  outp.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);
  outp.clipCoordinates = vec2<f32>(0.0);

  if (attributes.vertexValid < 0.5) {
    return outp;
  }

  let pos = select(attributes.nextVertexPositions, attributes.vertexPositions, RING_WINDING_ORDER_CW);
  let pos64Low = select(
    attributes.nextVertexPositions64Low,
    attributes.vertexPositions64Low,
    RING_WINDING_ORDER_CW
  );
  let nextPos = select(attributes.vertexPositions, attributes.nextVertexPositions, RING_WINDING_ORDER_CW);
  let nextPos64Low = select(
    attributes.vertexPositions64Low,
    attributes.nextVertexPositions64Low,
    RING_WINDING_ORDER_CW
  );

  let position = mix(pos, nextPos, attributes.positions.x);
  let position64Low = mix(pos64Low, nextPos64Low, attributes.positions.x);

  var worldPosition = position;
  if (solidPolygon.extruded > 0.5) {
    worldPosition.z += attributes.elevations * attributes.positions.y * solidPolygon.elevationScale;
  }

  geometry.worldPosition = position;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    worldPosition,
    position64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_offset_normal(vec3<f32>(
    pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
    nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
    0.0
  ));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${Pg()}
`}function wg(i,t){return i==="top"?Q1():tC(t)}var Es=[0,0,0,255],eC={filled:!0,extruded:!1,wireframe:!1,_normalize:!0,_windingOrder:"CW",_full3d:!1,elevationScale:{type:"number",min:0,value:1},getPolygon:{type:"accessor",value:i=>i.polygon},getElevation:{type:"accessor",value:1e3},getFillColor:{type:"accessor",value:Es},getLineColor:{type:"accessor",value:Es},material:!0},Ss={enter:(i,t)=>t.length?t.subarray(t.length-i.length):i},To=class extends at{getShaders(t){let e=!this.props._normalize&&this.props._windingOrder==="CCW"?0:1;return super.getShaders({vs:t==="top"?yg:xg,fs:vg,source:wg(t,!!e),defines:{RING_WINDING_ORDER_CW:e},modules:[dt,ut,$o,gt,mg,...this.context.device.type==="webgpu"?[ki]:[]]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds(["vertexPositions"])}initializeState(){let{viewport:t}=this.context,{coordinateSystem:e}=this.props,{_full3d:n}=this.props;t.isGeospatial&&e==="default"&&(e="lnglat");let o;e==="lnglat"&&(n?o=t.projectPosition.bind(t):o=t.projectFlat.bind(t)),this.setState({numInstances:0,polygonTesselator:new Eo({preproject:o,fp64:this.use64bitPositions(),IndexType:Uint32Array})});let r=this.getAttributeManager(),s=!0,a=this.context.device.type==="webgpu";r.add({indices:{size:1,isIndexed:!0,update:this.calculateIndices,noAlloc:s},vertexPositions:{size:3,type:"float64",stepMode:"dynamic",fp64:this.use64bitPositions(),transition:Ss,accessor:"getPolygon",update:this.calculatePositions,noAlloc:s,shaderAttributes:{nextVertexPositions:{vertexOffset:1}}},[a?"vertexValid":"instanceVertexValid"]:{size:1,type:a?"float32":"uint16",stepMode:"instance",update:this.calculateVertexValid,noAlloc:s},elevations:{size:1,stepMode:"dynamic",transition:Ss,accessor:"getElevation",bufferGroup:"solid-polygon-instance-data"},fillColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:Ss,accessor:"getFillColor",defaultValue:Es,bufferGroup:"solid-polygon-instance-data"},lineColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:Ss,accessor:"getLineColor",defaultValue:Es,bufferGroup:"solid-polygon-instance-data"},rowIndexes:{size:1,type:"uint32",stepMode:"dynamic",accessor:(c,{index:l})=>c&&c.__source?c.__source.index:l,bufferGroup:"solid-polygon-instance-data"}})}getPickingInfo(t){let e=super.getPickingInfo(t),{index:n}=e,o=this.props.data;return o[0]&&o[0].__source&&(e.object=o.find(r=>r.__source.index===n)),e}disablePickingIndex(t){let e=this.props.data;if(e[0]&&e[0].__source)for(let n=0;n<e.length;n++)e[n].__source.index===t&&this._disablePickingIndex(n);else super.disablePickingIndex(t)}draw({uniforms:t}){let{extruded:e,filled:n,wireframe:o,elevationScale:r}=this.props,{topModel:s,sideModel:a,wireframeModel:c,polygonTesselator:l}=this.state,f={extruded:!!e,elevationScale:r,isWireframe:!1};c&&o&&(c.setInstanceCount(l.instanceCount-1),c.shaderInputs.setProps({solidPolygon:{...f,isWireframe:!0}}),c.draw(this.context.renderPass)),a&&n&&(a.setInstanceCount(l.instanceCount-1),a.shaderInputs.setProps({solidPolygon:f}),a.draw(this.context.renderPass)),s&&n&&(s.setVertexCount(l.vertexCount),s.shaderInputs.setProps({solidPolygon:f}),s.draw(this.context.renderPass))}updateState(t){super.updateState(t),this.updateGeometry(t);let{props:e,oldProps:n,changeFlags:o}=t,r=this.getAttributeManager();(o.extensionsChanged||e.filled!==n.filled||e.extruded!==n.extruded)&&(this.state.models?.forEach(a=>a.destroy()),this.setState(this._getModels()),r.invalidateAll())}updateGeometry({props:t,oldProps:e,changeFlags:n}){if(n.dataChanged||n.updateTriggersChanged&&(n.updateTriggersChanged.all||n.updateTriggersChanged.getPolygon)){let{polygonTesselator:r}=this.state,s=t.data.attributes||{};r.updateGeometry({data:t.data,normalize:t._normalize,geometryBuffer:s.getPolygon,buffers:s,getGeometry:t.getPolygon,positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude,resolution:this.context.viewport.resolution,fp64:this.use64bitPositions(),dataChanged:n.dataChanged,full3d:t._full3d}),this.setState({numInstances:r.instanceCount,startIndices:r.vertexStarts}),n.dataChanged||this.getAttributeManager().invalidateAll()}}_getModels(){let{id:t,filled:e,extruded:n}=this.props,o,r,s;if(e){let a=this.getShaders("top");a.defines={...a.defines,NON_INSTANCED_MODEL:1};let c=this.getAttributeManager().getBufferLayouts({isInstanced:!1});this.context.device.type==="webgpu"&&(c=c.filter(l=>l.name!=="indices"&&l.name!=="vertexValid"&&l.name!=="instanceVertexValid"&&l.name!=="nextVertexPositions")),o=new ct(this.context.device,{...a,id:`${t}-top`,topology:"triangle-list",bufferLayout:c,isIndexed:!0,userData:{excludeAttributes:{vertexValid:!0,instanceVertexValid:!0,nextVertexPositions:!0}}})}if(n){let a=this.getAttributeManager().getBufferLayouts({isInstanced:!0});this.context.device.type==="webgpu"&&(a=a.filter(c=>c.name!=="indices")),r=new ct(this.context.device,{...this.getShaders("side"),id:`${t}-side`,bufferLayout:a,geometry:new Lt({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,1,1,0,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}}),s=new ct(this.context.device,{...this.getShaders("side"),id:`${t}-wireframe`,bufferLayout:a,geometry:new Lt({topology:"line-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,0,1,1,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}})}return{models:[r,s,o].filter(Boolean),topModel:o,sideModel:r,wireframeModel:s}}calculateIndices(t){let{polygonTesselator:e}=this.state;t.startIndices=e.indexStarts,t.value=e.get("indices")}calculatePositions(t){let{polygonTesselator:e}=this.state;t.startIndices=e.vertexStarts,t.value=e.get("positions")}calculateVertexValid(t){let e=this.props.data.attributes?.instanceVertexValid?.value,n=this.context.device.type==="webgpu"&&e?e:this.state.polygonTesselator.get("vertexValid");t.value=this.context.device.type==="webgpu"&&n?Float32Array.from(n):n}};To.defaultProps=eC;To.layerName="SolidPolygonLayer";var Ts=To;function Ls({data:i,getIndex:t,dataRange:e,replace:n}){let{startRow:o=0,endRow:r=1/0}=e,s=i.length,a=s,c=s;for(let u=0;u<s;u++){let d=t(i[u]);if(a>u&&d>=o&&(a=u),d>=r){c=u;break}}let l=a,h=c-a!==n.length?i.slice(c):void 0;for(let u=0;u<n.length;u++)i[l++]=n[u];if(h){for(let u=0;u<h.length;u++)i[l++]=h[u];i.length=l}return{startRow:a,endRow:a+n.length}}var bg=[0,0,0,255],iC=[0,0,0,255],nC={stroked:!0,filled:!0,extruded:!1,elevationScale:1,wireframe:!1,_normalize:!0,_windingOrder:"CW",lineWidthUnits:"meters",lineWidthScale:1,lineWidthMinPixels:0,lineWidthMaxPixels:Number.MAX_SAFE_INTEGER,lineJointRounded:!1,lineMiterLimit:4,lineAntialiasing:!1,getPolygon:{type:"accessor",value:i=>i.polygon},getFillColor:{type:"accessor",value:iC},getLineColor:{type:"accessor",value:bg},getLineWidth:{type:"accessor",value:1},getElevation:{type:"accessor",value:1e3},material:!0},Lo=class extends se{initializeState(){this.state={paths:[],pathsDiff:null},this.props.getLineDashArray&&L.removed("getLineDashArray","PathStyleExtension")()}updateState({changeFlags:t}){let e=t.dataChanged||t.updateTriggersChanged&&(t.updateTriggersChanged.all||t.updateTriggersChanged.getPolygon);if(e&&Array.isArray(t.dataChanged)){let n=this.state.paths.slice(),o=t.dataChanged.map(r=>Ls({data:n,getIndex:s=>s.__source.index,dataRange:r,replace:this._getPaths(r)}));this.setState({paths:n,pathsDiff:o})}else e&&this.setState({paths:this._getPaths(),pathsDiff:null})}_getPaths(t={}){let{data:e,getPolygon:n,positionFormat:o,_normalize:r}=this.props,s=[],a=o==="XY"?2:3,{startRow:c,endRow:l}=t,{iterable:f,objectInfo:h}=wt(e,c,l);for(let u of f){h.index++;let d=n(u,h);r&&(d=Cs(d,a));let{holeIndices:p}=d,m=d.positions||d;if(p)for(let g=0;g<=p.length;g++){let x=m.slice(p[g-1]||0,p[g]||m.length);s.push(this.getSubLayerRow({path:x},u,h.index))}else s.push(this.getSubLayerRow({path:m},u,h.index))}return s}renderLayers(){let{data:t,_dataDiff:e,stroked:n,filled:o,extruded:r,wireframe:s,_normalize:a,_windingOrder:c,elevationScale:l,transitions:f,positionFormat:h}=this.props,{lineWidthUnits:u,lineWidthScale:d,lineWidthMinPixels:p,lineWidthMaxPixels:m,lineJointRounded:g,lineMiterLimit:x,lineAntialiasing:_,lineDashJustified:y}=this.props,{getFillColor:v,getLineColor:P,getLineWidth:w,getLineDashArray:S,getElevation:M,getPolygon:C,updateTriggers:b,material:R}=this.props,{paths:O,pathsDiff:A}=this.state,k=this.getSubLayerClass("fill",Ts),V=this.getSubLayerClass("stroke",He),B=this.shouldRenderSubLayer("fill",O)&&new k({_dataDiff:e,extruded:r,elevationScale:l,filled:o,wireframe:s,_normalize:a,_windingOrder:c,getElevation:M,getFillColor:v,getLineColor:r&&s?P:bg,material:R,transitions:f},this.getSubLayerProps({id:"fill",updateTriggers:b&&{getPolygon:b.getPolygon,getElevation:b.getElevation,getFillColor:b.getFillColor,lineColors:r&&s,getLineColor:b.getLineColor}}),{data:t,positionFormat:h,getPolygon:C}),U=!r&&n&&this.shouldRenderSubLayer("stroke",O)&&new V({_dataDiff:A&&(()=>A),widthUnits:u,widthScale:d,widthMinPixels:p,widthMaxPixels:m,jointRounded:g,miterLimit:x,antialiasing:_,dashJustified:y,_pathType:"loop",transitions:f&&{getWidth:f.getLineWidth,getColor:f.getLineColor,getPath:f.getPolygon},getColor:this.getSubLayerAccessor(P),getWidth:this.getSubLayerAccessor(w),getDashArray:this.getSubLayerAccessor(S)},this.getSubLayerProps({id:"stroke",updateTriggers:b&&{getWidth:b.getLineWidth,getColor:b.getLineColor,getDashArray:b.getLineDashArray}}),{data:O,positionFormat:h,getPath:Qe=>Qe.path});return[!r&&B,U,r&&B]}};Lo.layerName="PolygonLayer";Lo.defaultProps=nC;var As=Lo;function Cg(i,t){if(!i)return null;let e="startIndices"in i?i.startIndices[t]:t,n=i.featureIds.value[e];return e!==-1?oC(i,n,e):null}function oC(i,t,e){let n={properties:{...i.properties[t]}};for(let o in i.numericProps)n.properties[o]=i.numericProps[o].value[e];return n}function Mg(i){let t={points:null,lines:null,polygons:null};for(let e in t){let n=i[e].globalFeatureIds.value;t[e]=new Uint32Array(n)}return t}var Sg=`layout(std140) uniform sdfUniforms {
  float gamma;
  bool enabled;
  float buffer;
  float outlineBuffer;
  vec4 outlineColor;
} sdf;
`,Eg={name:"sdf",vs:Sg,fs:Sg,uniformTypes:{gamma:"f32",enabled:"f32",buffer:"f32",outlineBuffer:"f32",outlineColor:"vec4<f32>"}};var Ao={none:0,start:1,center:2,end:3},rC=`layout(std140) uniform textUniforms {
  highp vec2 cutoffPixels;
  highp ivec2 align;
  highp float fontSize;
  bool flipY;
} text;

#define ALIGN_MODE_START ${Ao.start}
#define ALIGN_MODE_CENTER ${Ao.center}
#define ALIGN_MODE_END ${Ao.end}
`,Is={name:"text",vs:rC,getUniforms:({contentCutoffPixels:i=[0,0],contentAlignHorizontal:t="none",contentAlignVertical:e="none",fontSize:n,viewport:o})=>({cutoffPixels:i,align:[Ao[t],Ao[e]],fontSize:n,flipY:o?.flipY??!1}),uniformTypes:{cutoffPixels:"vec2<f32>",align:"vec2<i32>",fontSize:"f32",flipY:"f32"}};var Tg=`#version 300 es
#define SHADER_NAME multi-icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
in float rowIndexes;
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
in vec4 instanceClipRect;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
float getPixelOffsetFromAlignment(float anchor, float extent, float clipStart, float clipEnd, int mode) {
if (clipEnd < clipStart) return 0.0;
if (mode == ALIGN_MODE_START) {
return max(- (anchor + clipStart), 0.0);
}
if (mode == ALIGN_MODE_CENTER) {
float _min = max(0., anchor + clipStart);
float _max = min(extent, anchor + clipEnd);
return _min < _max ? (_min + _max) / 2.0 - anchor : 0.0;
}
if (mode == ALIGN_MODE_END) {
return min(extent - (anchor + clipEnd), 0.);
}
return 0.0;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
vec2 anchorPosScreen;
bool globeOccluded = false;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
globeOccluded = project_globe_is_occluded(geometry.position.xyz);
anchorPosScreen = gl_Position.xy / gl_Position.w;
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
vec4 anchorPos = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0));
anchorPosScreen = anchorPos.xy / anchorPos.w;
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
anchorPosScreen = vec2(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 * project.viewportSize / project.devicePixelRatio;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (text.align.x > 0 || text.align.y > 0) {
vec2 viewportPixels = project.viewportSize / project.devicePixelRatio;
vec2 scrollPixels = vec2(
getPixelOffsetFromAlignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
-getPixelOffsetFromAlignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
);
pixelOffset += scrollPixels;
gl_Position.xy += project_pixel_size_to_clipspace(scrollPixels);
}
if (instanceClipRect.z >= 0.) {
if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.x > 0.) {
float vpWidth = project.viewportSize.x / project.devicePixelRatio;
float l = max(anchorPosScreen.x + xy.x, 0.0);
float r = min(anchorPosScreen.x + xy.x + wh.x, vpWidth);
if (r - l < text.cutoffPixels.x) {
gl_Position = vec4(0.0);
}
}
}
if (instanceClipRect.w >= 0.) {
if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.y > 0.) {
float vpHeight = project.viewportSize.y / project.devicePixelRatio;
float t = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
float b = min(anchorPosScreen.y - xy.y, vpHeight);
if (b - t < text.cutoffPixels.y) {
gl_Position = vec4(0.0);
}
}
}
if (globeOccluded) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`;var Lg=`#version 300 es
#define SHADER_NAME multi-icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
if (!bool(picking.isActive)) {
float alpha = texture(iconsTexture, vTextureCoords).a;
vec4 color = vColor;
if (sdf.enabled) {
float distance = alpha;
alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);
if (sdf.outlineBuffer > 0.0) {
float inFill = alpha;
float inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
color = mix(sdf.outlineColor, vColor, inFill);
alpha = inBorder;
}
}
float a = alpha * color.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color.rgb, a * layer.opacity);
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function sC({collision:i=!1}={}){return`struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32
};

struct SdfUniforms {
  gamma: f32,
  enabled: f32,
  buffer: f32,
  outlineBuffer: f32,
  outlineColor: vec4<f32>
};

${i?`struct CollisionUniforms {
  sort: i32,
  enabled: i32
};
`:""}

const ALIGN_MODE_START: i32 = 1;
const ALIGN_MODE_CENTER: i32 = 2;
const ALIGN_MODE_END: i32 = 3;

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var<uniform> text: TextUniforms;
@group(0) @binding(auto) var<uniform> sdf: SdfUniforms;
${i?"@group(0) @binding(auto) var<uniform> collision: CollisionUniforms;":""}
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;
${i?`@group(0) @binding(auto) var collision_texture : texture_2d<f32>;
`:""}

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, -s), vec2<f32>(s, c));
  return rotation * vertex;
}

fn get_pixel_offset_from_alignment(
  anchor: f32,
  extent: f32,
  clipStart: f32,
  clipEnd: f32,
  mode: i32
) -> f32 {
  if (clipEnd < clipStart) {
    return 0.0;
  }
  if (mode == ALIGN_MODE_START) {
    return max(-(anchor + clipStart), 0.0);
  }
  if (mode == ALIGN_MODE_CENTER) {
    let minValue = max(0.0, anchor + clipStart);
    let maxValue = min(extent, anchor + clipEnd);
    if (minValue < maxValue) {
      return (minValue + maxValue) / 2.0 - anchor;
    }
    return 0.0;
  }
  if (mode == ALIGN_MODE_END) {
    return min(extent - (anchor + clipEnd), 0.0);
  }
  return 0.0;
}

${i?`fn collision_match(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  let textureSize = vec2<i32>(textureDimensions(collision_texture));
  let pixelCoords = clamp(
    vec2<i32>(texCoords * vec2<f32>(textureSize)),
    vec2<i32>(0),
    textureSize - vec2<i32>(1)
  );
  let collisionPickingColor = textureLoad(collision_texture, pixelCoords, 0);
  let delta = dot(abs(collisionPickingColor.rgb - pickingColor), vec3<f32>(1.0));
  return step(delta, 0.001);
}

fn collision_is_visible(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  if (collision.enabled == 0) {
    return 1.0;
  }

  var accumulator = 0.0;
  let stepSize = vec2<f32>(1.0) / project.viewportSize;

  for (var i: i32 = -2; i <= 2; i = i + 1) {
    for (var j: i32 = -2; j <= 2; j = j + 1) {
      let delta = vec2<f32>(f32(j), f32(i)) * stepSize;
      accumulator = accumulator + collision_match(texCoords + delta, pickingColor);
    }
  }

  return pow(accumulator / 25.0, 2.2);
}
`:""}

struct Attributes {
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  @location(10) rowIndexes: u32,
  @location(11) instanceClipRect: vec4<f32>,
  ${i?"@location(12) collisionPriorities: f32,":""}
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  var pos: vec4<f32>;
  var anchorPosScreen: vec2<f32>;
  // Hide glyphs whose anchor is behind the globe; culling handles non-billboard glyphs
  var globeOccluded = false;
  if (icon.billboard != 0) {
    let anchorCommon = project_position_vec3_f64(inp.instancePositions, inp.instancePositions64Low);
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    pos = project_globe_billboard_clipspace(pos, anchorCommon);
    globeOccluded = project_globe_is_occluded(anchorCommon);
    anchorPosScreen = pos.xy / pos.w;

    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    let anchorPos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    anchorPosScreen = anchorPos.xy / anchorPos.w;
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offsetCommon);
  }

  anchorPosScreen = vec2<f32>(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 *
    project.viewportSize / project.devicePixelRatio;
  var xy = project_size_vec2(inp.instanceClipRect.xy) * project.scale;
  var wh = project_size_vec2(inp.instanceClipRect.zw) * project.scale;

  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (text.align.x > 0 || text.align.y > 0) {
    let viewportPixels = project.viewportSize / project.devicePixelRatio;
    let scrollPixels = vec2<f32>(
      get_pixel_offset_from_alignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
      -get_pixel_offset_from_alignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
    );
    pixelOffset = pixelOffset + scrollPixels;
    let scrollClipOffset = project_pixel_size_to_clipspace(scrollPixels);
    pos.x = pos.x + scrollClipOffset.x;
    pos.y = pos.y + scrollClipOffset.y;
  }

  if (inp.instanceClipRect.z >= 0.0) {
    if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.x > 0.0) {
      let viewportWidth = project.viewportSize.x / project.devicePixelRatio;
      let left = max(anchorPosScreen.x + xy.x, 0.0);
      let right = min(anchorPosScreen.x + xy.x + wh.x, viewportWidth);
      if (right - left < text.cutoffPixels.x) {
        pos = vec4<f32>(0.0);
      }
    }
  }
  if (inp.instanceClipRect.w >= 0.0) {
    if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.y > 0.0) {
      let viewportHeight = project.viewportSize.y / project.devicePixelRatio;
      let top = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
      let bottom = min(anchorPosScreen.y - xy.y, viewportHeight);
      if (bottom - top < text.cutoffPixels.y) {
        pos = vec4<f32>(0.0);
      }
    }
  }

  ${i?`  if (collision.sort != 0) {
    pos.z = -0.001 * inp.collisionPriorities * pos.w;
  }
  `:""}

  if (globeOccluded) {
    pos = vec4<f32>(0.0, 0.0, 2.0, 1.0);
  }

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.position = pos;
  outp.vColor = inp.instanceColors;
  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);
  var alpha = texColor.a;
  var color = inp.vColor;

  if (sdf.enabled > 0.5) {
    let distance = alpha;
    alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);

    if (sdf.outlineBuffer > 0.0) {
      let inFill = alpha;
      let inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
      color = mix(sdf.outlineColor, inp.vColor, inFill);
      alpha = inBorder;
    }
  } else if (inp.vColorMode == 0.0) {
    color = texColor;
  }

  var a = alpha * color.a * layer.opacity;
  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  ${i?`  let collisionFade = collision_is_visible(inp.position.xy / project.viewportSize, inp.pickingColor);
  a = a * collisionFade;
  if (a <= 0.0001) {
    discard;
  }
  `:""}

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(color.rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`}var Ag=sC();var Ll=192/256;var aC={getIconOffsets:{type:"accessor",value:i=>i.offsets},getContentBox:{type:"accessor",value:[0,0,-1,-1]},fontSize:1,alphaCutoff:.001,smoothing:.1,outlineWidth:0,outlineColor:{type:"color",value:[0,0,0,255]},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none"},Io=class extends Ze{getShaders(){let t=super.getShaders();return{...t,modules:[...t.modules,Is,Eg],vs:Tg,fs:Lg,source:Ag}}initializeState(){super.initializeState();let t=this.getAttributeManager(),e=t.attributes.instanceIconDefs;e.settings.update=this.calculateInstanceIconDefs,t.addInstanced({rowIndexes:{type:"uint32",size:1,bufferGroup:"icon-instance-data",accessor:(n,{index:o})=>o},instanceClipRect:{size:4,bufferGroup:"icon-instance-data",accessor:"getContentBox",defaultValue:[0,0,-1,-1]}})}updateState(t){super.updateState(t);let{props:e,oldProps:n,changeFlags:o}=t,{outlineColor:r}=e;if(o.extensionsChanged){this.state.fillModel?.destroy();let s=this.context.device.type==="webgpu"?this._getModel(`${this.props.id}-fill`):void 0;this.setState({fillModel:s,models:s?[this.state.model,s]:[this.state.model]})}if(o.updateTriggersChanged&&(o.updateTriggersChanged.getIcon||o.updateTriggersChanged.getIconOffsets)&&this.getAttributeManager().invalidate("instanceIconDefs"),r!==n.outlineColor){let s=[r[0]/255,r[1]/255,r[2]/255,(r[3]??255)/255];this.setState({outlineColor:s})}!e.sdf&&e.outlineWidth&&L.warn(`${this.id}: fontSettings.sdf is required to render outline`)()}draw(t){let{sdf:e,smoothing:n,fontSize:o,outlineWidth:r,contentCutoffPixels:s,contentAlignHorizontal:a,contentAlignVertical:c}=this.props,{outlineColor:l}=this.state,f=r?Math.max(n,Ll*(1-r)):-1,h=this.state.model,u={buffer:Ll,outlineBuffer:f,gamma:n,enabled:!!e,outlineColor:l},d={contentCutoffPixels:s,contentAlignHorizontal:a,contentAlignVertical:c,fontSize:o,viewport:this.context.viewport};if(h.shaderInputs.setProps({sdf:u,text:d}),super.draw(t),e&&r){let{iconManager:p}=this.state;if(p.getTexture()){let g=this.state.fillModel||h;g.shaderInputs.setProps({sdf:{...u,outlineBuffer:Ll},text:d}),this._drawModel(g)}}}calculateInstanceIconDefs(t,{startRow:e,endRow:n}){let{data:o,getIcon:r,getIconOffsets:s}=this.props,a=t.getVertexOffset(e),c=t.value,{iterable:l,objectInfo:f}=wt(o,e,n);for(let h of l){f.index++;let u=r(h,f),d=s(h,f);if(u){let p=0;for(let m of Array.from(u)){let g=super.getInstanceIconDef(m);g[0]=d[p*2],g[1]+=d[p*2+1],g[6]=1,c.set(g,a),a+=t.size,p++}}}}};Io.defaultProps=aC;Io.layerName="MultiIconLayer";var Ig=Io;var Al=new Float64Array(256);for(let i=0;i<256;i++){let t=.5-Math.pow(i/255,.45454545454545453);Al[i]=t*Math.abs(t)}Al[255]=-1e20;var Oo=class{constructor({fontSize:t=24,buffer:e=3,radius:n=8,cutoff:o=.25,fontFamily:r="sans-serif",fontWeight:s="normal",fontStyle:a="normal",lang:c=null}={}){e=this.buffer=Math.round(e),this.radius=n,this.cutoff=o,this.lang=c;let l=this.size=Math.ceil(t)+e*4,f=this._createCanvas(l),h=this.ctx=f.getContext("2d",{willReadFrequently:!0});h.font=`${a} ${s} ${t}px ${r}`,h.textBaseline="alphabetic",h.textAlign="left",h.fillStyle="black",c&&(h.lang=c);let d=(this.maxGlyphDim=l-e)+2*e;this.gridOuter=new Float64Array(d*d),this.gridInner=new Float64Array(d*d),this.f=new Float64Array(d),this.z=new Float64Array(d+1),this.v=new Uint16Array(d)}_createCanvas(t){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(t,t);let e=document.createElement("canvas");return e.width=e.height=t,e}draw(t){let{width:e,actualBoundingBoxAscent:n,actualBoundingBoxDescent:o,actualBoundingBoxLeft:r,actualBoundingBoxRight:s}=this.ctx.measureText(t),a=Math.ceil(n),c=Math.floor(-r),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(s)-c)),f=Math.max(0,Math.min(this.maxGlyphDim,a+Math.ceil(o))),h=l+2*this.buffer,u=f+2*this.buffer,d=h*u,p=new Uint8ClampedArray(d),m={data:p,width:h,height:u,glyphWidth:l,glyphHeight:f,glyphTop:a,glyphLeft:c,glyphAdvance:e};if(l===0||f===0)return m;let{ctx:g,buffer:x,gridInner:_,gridOuter:y}=this;g.clearRect(x,x,l,f),g.fillText(t,x-c,x+a);let v=g.getImageData(x,x,l,f);y.fill(1e20,0,d),_.fill(0,0,d);let P=3;for(let C=0;C<f;C++){let b=(C+x)*h+x;for(let R=0;R<l;R++,P+=4,b++){let O=v.data[P];if(O===0)continue;let A=Al[O];y[b]=Math.max(0,A),_[b]=Math.max(0,-A)}}Og(y,0,0,h,u,h,this.f,this.v,this.z,x);let w=Math.min(x,1);Og(_,x-w,x-w,l+2*w,f+2*w,h,this.f,this.v,this.z);let S=255/this.radius,M=255*(1-this.cutoff);for(let C=0;C<d;C++){let b=Math.sqrt(y[C])-Math.sqrt(_[C]);p[C]=M-S*b}return m}};function Og(i,t,e,n,o,r,s,a,c,l=0){for(let f=t+l;f<t+n-l;f++)Rg(i,e*r+f,r,o,s,a,c);for(let f=e;f<e+o;f++)Rg(i,f*r+t,1,n,s,a,c)}function Rg(i,t,e,n,o,r,s){r[0]=0,s[0]=-1e20,s[1]=1e20,o[0]=i[t];for(let a=1,c=0;a<n;a++){let l=o[a]=i[t+a*e],f=a*a,h;do{let u=r[c];h=(l-o[u]+f-u*u)/(a-u)/2}while(h<=s[c]&&--c>-1);c++,r[c]=a,s[c]=h,s[c+1]=1e20}for(let a=0,c=0;a<n;a++){for(;s[c+1]<a;)c++;let l=r[c],f=a-l;i[t+a*e]=o[l]+f*f}}var cC=32,lC=[];function fC(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function kg({characterSet:i,measureText:t,buffer:e,maxCanvasWidth:n,mapping:o={},xOffset:r=0,yOffsetMin:s=0,yOffsetMax:a=0}){let l=r,f=s,h=a;for(let u of i)if(!o[u]){let{advance:d,width:p,ascent:m,descent:g}=t(u),x=m+g;l+p+e*2>n&&(l=0,f=h),o[u]={x:l+e,y:f+e,width:p,height:x,advance:d,anchorX:p/2,anchorY:m},l+=p+e*2,h=Math.max(h,f+x+e*2)}return{mapping:o,xOffset:l,yOffsetMin:f,yOffsetMax:h,canvasHeight:fC(h)}}function Dg(i,t,e,n){let o=0;for(let r=t;r<e;r++){let s=i[r];o+=n[s]?.advance||0}return o}function zg(i,t,e,n,o,r){let s=t,a=0;for(let c=t;c<e;c++){let l=Dg(i,c,c+1,o);a+l>n&&(s<c&&r.push(c),s=c,a=0),a+=l}return a}function hC(i,t,e,n,o,r){let s=t,a=t,c=t,l=0;for(let f=t;f<e;f++)if((i[f]===" "||i[f+1]===" "||f+1===e)&&(c=f+1),c>a){let h=Dg(i,a,c,o);l+h>n&&(s<a&&(r.push(a),s=a,l=0),h>n&&(h=zg(i,a,c,n,o,r),s=r[r.length-1])),a=c,l+=h}return l}function uC(i,t,e,n,o=0,r){r===void 0&&(r=i.length);let s=[];return t==="break-all"?zg(i,o,r,e,n,s):hC(i,o,r,e,n,s),s}function dC(i,t,e,n,o,r){let s=0,a=0;for(let c=t;c<e;c++){let l=i[c],f=n[l];f&&(a=Math.max(a,f.height))}for(let c=t;c<e;c++){let l=i[c],f=n[l];f?(o[c]=s+f.anchorX,s+=f.advance):(L.warn(`Missing character: ${l} (${l.codePointAt(0)})`)(),o[c]=s,s+=cC)}r[0]=s,r[1]=a}function Ng(i,t,e,n,o,r){let s=Array.from(i),a=s.length,c=new Array(a),l=new Array(a),f=new Array(a),h=(n==="break-word"||n==="break-all")&&isFinite(o)&&o>0,u=[0,0],d=[0,0],p=0,m=t+e/2,g=0,x=0;for(let _=0;_<=a;_++){let y=s[_];if((y===`
`||_===a)&&(x=_),x>g){let v=h?uC(s,n,o,r,g,x):lC;for(let P=0;P<=v.length;P++){let w=P===0?g:v[P-1],S=P<v.length?v[P]:x;dC(s,w,S,r,c,d);for(let M=w;M<S;M++)l[M]=m,f[M]=d[0];p++,m+=e,u[0]=Math.max(u[0],d[0])}g=x}y===`
`&&(c[g]=0,l[g]=0,f[g]=0,g++)}return u[1]=p*e,{x:c,y:l,rowWidth:f,size:u}}function Bg({value:i,length:t,stride:e,offset:n,startIndices:o,characterSet:r}){let s=i.BYTES_PER_ELEMENT,a=e?e/s:1,c=n?n/s:0,l=o[t]||Math.ceil((i.length-c)/a),f=r&&new Set,h=new Array(t),u=i;if(a>1||c>0){let d=i.constructor;u=new d(l);for(let p=0;p<l;p++)u[p]=i[p*a+c]}for(let d=0;d<t;d++){let p=o[d],m=o[d+1]||l,g=u.subarray(p,m);h[d]=String.fromCodePoint.apply(null,g),f&&g.forEach(f.add,f)}if(f)for(let d of f)r.add(String.fromCodePoint(d));return{texts:h,characterCount:l}}var Ni=class{constructor(t=5){this._cache={},this._order=[],this.limit=t}get(t){let e=this._cache[t];return e&&(this._deleteOrder(t),this._appendOrder(t)),e}set(t,e){this._cache[t]?(this.delete(t),this._cache[t]=e,this._appendOrder(t)):(Object.keys(this._cache).length===this.limit&&this.delete(this._order[0]),this._cache[t]=e,this._appendOrder(t))}delete(t){this._cache[t]&&(delete this._cache[t],this._deleteOrder(t))}_deleteOrder(t){let e=this._order.indexOf(t);e>=0&&this._order.splice(e,1)}_appendOrder(t){this._order.push(t)}};function pC(){let i=[];for(let t=32;t<128;t++)i.push(String.fromCharCode(t));return i}var Ke={fontFamily:"Monaco, monospace",fontWeight:"normal",characterSet:pC(),fontSize:64,buffer:4,sdf:!1,cutoff:.25,radius:12,smoothing:.1},jg=1024,Fg=.9,Ug=.3,Gg=3,Os=new Ni(Gg);function gC(i,t){let e;typeof t=="string"?e=new Set(Array.from(t)):e=new Set(t);let n=Os.get(i);if(!n)return e;for(let o in n.mapping)e.has(o)&&e.delete(o);return e}function mC(i,t){for(let e=0;e<i.length;e++)t.data[4*e+3]=i[e]}function Vg(i,t,e,n){i.font=`${n} ${e}px ${t}`,i.fillStyle="#000",i.textBaseline="alphabetic",i.textAlign="left"}function yC(i,t,e){if(e===void 0){let o=i.measureText("A");return o.fontBoundingBoxAscent?{advance:0,width:0,ascent:Math.ceil(o.fontBoundingBoxAscent),descent:Math.ceil(o.fontBoundingBoxDescent)}:{advance:0,width:0,ascent:t*Fg,descent:t*Ug}}let n=i.measureText(e);return n.actualBoundingBoxAscent?{advance:n.width,width:Math.ceil(n.actualBoundingBoxRight-n.actualBoundingBoxLeft),ascent:Math.ceil(n.actualBoundingBoxAscent),descent:Math.ceil(n.actualBoundingBoxDescent)}:{advance:n.width,width:n.width,ascent:t*Fg,descent:t*Ug}}function Wg(i){L.assert(Number.isFinite(i)&&i>=Gg,"Invalid cache limit"),Os=new Ni(i)}var Ro=class{constructor(){this.props={...Ke}}get atlas(){return this._atlas}get mapping(){return this._atlas&&this._atlas.mapping}setProps(t={}){Object.assign(this.props,t),t._getFontRenderer&&(this._getFontRenderer=t._getFontRenderer),this._key=this._getKey();let e=gC(this._key,this.props.characterSet),n=Os.get(this._key);if(n&&e.size===0){this._atlas!==n&&(this._atlas=n);return}let o=this._generateFontAtlas(e,n);this._atlas=o,Os.set(this._key,o)}_generateFontAtlas(t,e){let{fontFamily:n,fontWeight:o,fontSize:r,buffer:s,sdf:a,radius:c,cutoff:l}=this.props,f=e&&e.data;f||(f=document.createElement("canvas"),f.width=jg);let h=f.getContext("2d",{willReadFrequently:!0});Vg(h,n,r,o);let u=v=>yC(h,r,v),d;this._getFontRenderer?d=this._getFontRenderer(this.props):a&&(d={measure:u,draw:xC(this.props)});let{mapping:p,canvasHeight:m,xOffset:g,yOffsetMin:x,yOffsetMax:_}=kg({measureText:v=>d?d.measure(v):u(v),buffer:s,characterSet:t,maxCanvasWidth:jg,...e&&{mapping:e.mapping,xOffset:e.xOffset,yOffsetMin:e.yOffsetMin,yOffsetMax:e.yOffsetMax}});if(f.height!==m){let v=f.height>0?h.getImageData(0,0,f.width,f.height):null;f.height=m,v&&h.putImageData(v,0,0)}if(Vg(h,n,r,o),d)for(let v of t){let P=p[v],w=P.width,{data:S,left:M=0,top:C=0}=d.draw(v),b=P.x-M,R=P.y-C,O=Math.max(0,Math.round(b)),A=Math.max(0,Math.round(R)),k=Math.min(S.width,f.width-O),V=Math.min(S.height,f.height-A);h.putImageData(S,O,A,0,0,k,V),P.x=O,P.y=A,P.width=k,P.height=V,P.anchorX+=k/2-M-w/2,P.anchorY+=C}else for(let v of t){let P=p[v];h.fillText(v,P.x,P.y+P.anchorY)}let y=d?d.measure():u();return{baselineOffset:(y.ascent-y.descent)/2,xOffset:g,yOffsetMin:x,yOffsetMax:_,mapping:p,data:f,width:f.width,height:f.height}}_getKey(){let{fontFamily:t,fontWeight:e,fontSize:n,buffer:o,sdf:r,radius:s,cutoff:a}=this.props;return r?`${t} ${e} ${n} ${o} ${s} ${a}`:`${t} ${e} ${n} ${o}`}};function xC({fontSize:i,buffer:t,radius:e,cutoff:n,fontFamily:o,fontWeight:r}){let s=new Oo({fontSize:i,buffer:t,radius:e,cutoff:n,fontFamily:o,fontWeight:`${r}`});return a=>{let{data:c,width:l,height:f}=s.draw(a),h=new ImageData(l,f);return mC(c,h),{data:h,left:t,top:t}}}var vC=`struct TextBackgroundUniforms {
  billboard: f32,
  sizeScale: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  borderRadius: vec4<f32>,
  padding: vec4<f32>,
  sizeUnits: i32,
  stroked: f32,
};

@group(0) @binding(auto) var<uniform> textBackground: TextBackgroundUniforms;
`,Yg=`layout(std140) uniform textBackgroundUniforms {
  bool billboard;
  float sizeScale;
  float sizeMinPixels;
  float sizeMaxPixels;
  vec4 borderRadius;
  vec4 padding;
  highp int sizeUnits;
  bool stroked;
} textBackground;
`,qg={name:"textBackground",source:vC,vs:Yg,fs:Yg,uniformTypes:{billboard:"f32",sizeScale:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",borderRadius:"vec4<f32>",padding:"vec4<f32>",sizeUnits:"i32",stroked:"f32"}};var $g=`#version 300 es
#define SHADER_NAME text-background-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in vec4 instanceRects;
in vec4 instanceClipRect;
in float instanceSizes;
in float instanceAngles;
in vec2 instancePixelOffsets;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
out vec4 vFillColor;
out vec4 vLineColor;
out float vLineWidth;
out vec2 uv;
out vec2 dimensions;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = radians(angle);
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
uv = positions;
vLineWidth = instanceLineWidths;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * textBackground.sizeScale, textBackground.sizeUnits),
textBackground.sizeMinPixels, textBackground.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
dimensions = instanceRects.zw * instanceScale + textBackground.padding.xy + textBackground.padding.zw;
vec2 pixelOffset = (positions * instanceRects.zw + instanceRects.xy) * instanceScale + mix(-textBackground.padding.xy, textBackground.padding.zw, positions);
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles);
pixelOffset += instancePixelOffsets;
pixelOffset.y *= -1.0;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (instanceClipRect.z >= 0.0) {
dimensions.x = wh.x;
pixelOffset.x = xy.x + uv.x * wh.x + mix(-textBackground.padding.x, textBackground.padding.z, uv.x);
}
if (instanceClipRect.w >= 0.0) {
dimensions.y = wh.y;
float v = 1.0 - uv.y;
pixelOffset.y = xy.y + v * wh.y + mix(-textBackground.padding.y, textBackground.padding.w, v);
}
if (textBackground.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`;var Zg=`#version 300 es
#define SHADER_NAME text-background-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in float vLineWidth;
in vec2 uv;
in vec2 dimensions;
out vec4 fragColor;
float round_rect(vec2 p, vec2 size, vec4 radii) {
vec2 pixelPositionCB = (p - 0.5) * size;
vec2 sizeCB = size * 0.5;
float maxBorderRadius = min(size.x, size.y) * 0.5;
vec4 borderRadius = vec4(min(radii, maxBorderRadius));
borderRadius.xy =
(pixelPositionCB.x > 0.0) ? borderRadius.xy : borderRadius.zw;
borderRadius.x = (pixelPositionCB.y > 0.0) ? borderRadius.x : borderRadius.y;
vec2 q = abs(pixelPositionCB) - sizeCB + borderRadius.x;
return -(min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - borderRadius.x);
}
float rect(vec2 p, vec2 size) {
vec2 pixelPosition = p * size;
return min(min(pixelPosition.x, size.x - pixelPosition.x),
min(pixelPosition.y, size.y - pixelPosition.y));
}
vec4 get_stroked_fragColor(float dist) {
float isBorder = smoothedge(dist, vLineWidth);
return mix(vFillColor, vLineColor, isBorder);
}
void main(void) {
geometry.uv = uv;
if (textBackground.borderRadius != vec4(0.0)) {
float distToEdge = round_rect(uv, dimensions, textBackground.borderRadius);
float shapeAlpha = smoothedge(-distToEdge, 0.0);
if (shapeAlpha == 0.0) {
discard;
}
if (textBackground.stroked) {
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
fragColor.a *= shapeAlpha;
} else {
if (textBackground.stroked) {
float distToEdge = rect(uv, dimensions);
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;var Hg=`struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32,
};

@group(0) @binding(auto) var<uniform> text: TextUniforms;

fn rotate_by_angle(vertex: vec2<f32>, angle: f32) -> vec2<f32> {
  let angleRadian = radians(angle);
  let cosine = cos(angleRadian);
  let sine = sin(angleRadian);
  let rotationMatrix = mat2x2<f32>(
    vec2<f32>(cosine, -sine),
    vec2<f32>(sine, cosine)
  );
  return rotationMatrix * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec2<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceRects: vec4<f32>,
  @location(6) instanceClipRect: vec4<f32>,
  @location(7) instancePixelOffsets: vec2<f32>,
  @location(8) instanceFillColors: vec4<f32>,
  @location(9) instanceLineColors: vec4<f32>,
  @location(10) instanceLineWidths: f32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) vLineWidth: f32,
  @location(3) uv: vec2<f32>,
  @location(4) dimensions: vec2<f32>,
  @location(5) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  geometry.worldPosition = attributes.instancePositions;
  geometry.uv = attributes.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex);

  var varyings: Varyings;
  varyings.uv = attributes.positions;
  varyings.vLineWidth = attributes.instanceLineWidths;

  let sizePixels = clamp(
    project_unit_size_to_pixel(
      attributes.instanceSizes * textBackground.sizeScale,
      textBackground.sizeUnits
    ),
    textBackground.sizeMinPixels,
    textBackground.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  varyings.dimensions = attributes.instanceRects.zw * instanceScale +
    textBackground.padding.xy + textBackground.padding.zw;

  var pixelOffset =
    (attributes.positions * attributes.instanceRects.zw + attributes.instanceRects.xy) *
      instanceScale +
    mix(-textBackground.padding.xy, textBackground.padding.zw, attributes.positions);
  pixelOffset = rotate_by_angle(pixelOffset, attributes.instanceAngles);
  pixelOffset = pixelOffset + attributes.instancePixelOffsets;
  pixelOffset.y = pixelOffset.y * -1.0;

  var xy = project_size_vec2(attributes.instanceClipRect.xy) * project.scale;
  let wh = project_size_vec2(attributes.instanceClipRect.zw) * project.scale;
  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (attributes.instanceClipRect.z >= 0.0) {
    varyings.dimensions.x = wh.x;
    pixelOffset.x = xy.x + varyings.uv.x * wh.x + mix(
      -textBackground.padding.x,
      textBackground.padding.z,
      varyings.uv.x
    );
  }
  if (attributes.instanceClipRect.w >= 0.0) {
    varyings.dimensions.y = wh.y;
    // Assign the same corners in the flipped order of the default offset above so the strip
    // stays front-facing
    let v = 1.0 - varyings.uv.y;
    pixelOffset.y = xy.y + v * wh.y + mix(
      -textBackground.padding.y,
      textBackground.padding.w,
      v
    );
  }

  if (textBackground.billboard > 0.5) {
    let anchorCommon = project_position_vec3_f64(attributes.instancePositions, attributes.instancePositions64Low);
    var position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    position = project_globe_billboard_clipspace(position, anchorCommon);
    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    position = vec4<f32>(
      position.x + clipOffset.x,
      position.y + clipOffset.y,
      position.z,
      position.w
    );
    // Hide backgrounds whose anchor is behind the globe; culling handles non-billboard ones
    if (project_globe_is_occluded(anchorCommon)) {
      position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
    varyings.position = position;
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    varyings.position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offsetCommon
    );
  }

  varyings.vFillColor = vec4<f32>(
    attributes.instanceFillColors.rgb,
    attributes.instanceFillColors.a * layer.opacity
  );
  varyings.vLineColor = vec4<f32>(
    attributes.instanceLineColors.rgb,
    attributes.instanceLineColors.a * layer.opacity
  );
  varyings.pickingColor = geometry.pickingColor;
  return varyings;
}

fn round_rect(point: vec2<f32>, size: vec2<f32>, radii: vec4<f32>) -> f32 {
  let pixelPosition = (point - 0.5) * size;
  let halfSize = size * 0.5;
  let maxBorderRadius = min(size.x, size.y) * 0.5;
  var borderRadius = min(radii, vec4<f32>(maxBorderRadius));

  borderRadius = select(borderRadius.zwxy, borderRadius, pixelPosition.x > 0.0);
  let radius = select(borderRadius.y, borderRadius.x, pixelPosition.y > 0.0);
  let q = abs(pixelPosition) - halfSize + radius;
  return -(min(max(q.x, q.y), 0.0) + length(max(q, vec2<f32>(0.0))) - radius);
}

fn rect(point: vec2<f32>, size: vec2<f32>) -> f32 {
  let pixelPosition = point * size;
  return min(
    min(pixelPosition.x, size.x - pixelPosition.x),
    min(pixelPosition.y, size.y - pixelPosition.y)
  );
}

fn get_stroked_frag_color(
  distanceToEdge: f32,
  lineWidth: f32,
  fillColor: vec4<f32>,
  lineColor: vec4<f32>
) -> vec4<f32> {
  let isBorder = smoothedge(distanceToEdge, lineWidth);
  return mix(fillColor, lineColor, isBorder);
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.uv;
  var fragColor: vec4<f32>;

  if (any(textBackground.borderRadius != vec4<f32>(0.0))) {
    let distanceToEdge = round_rect(
      varyings.uv,
      varyings.dimensions,
      textBackground.borderRadius
    );
    let shapeAlpha = smoothedge(-distanceToEdge, 0.0);
    if (shapeAlpha == 0.0) {
      discard;
    }
    if (textBackground.stroked > 0.5) {
      fragColor = get_stroked_frag_color(
        distanceToEdge,
        varyings.vLineWidth,
        varyings.vFillColor,
        varyings.vLineColor
      );
    } else {
      fragColor = varyings.vFillColor;
    }
    fragColor.a = fragColor.a * shapeAlpha;
  } else if (textBackground.stroked > 0.5) {
    let distanceToEdge = rect(varyings.uv, varyings.dimensions);
    fragColor = get_stroked_frag_color(
      distanceToEdge,
      varyings.vLineWidth,
      varyings.vFillColor,
      varyings.vLineColor
    );
  } else {
    fragColor = varyings.vFillColor;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highlightAlpha = picking.highlightColor.a;
      let blendedAlpha = highlightAlpha + fragColor.a * (1.0 - highlightAlpha);
      if (blendedAlpha > 0.0) {
        let highlightRatio = highlightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highlightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`;var _C={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,fontSize:1,borderRadius:{type:"object",value:0},padding:{type:"array",value:[0,0,0,0]},getPosition:{type:"accessor",value:i=>i.position},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},getBoundingRect:{type:"accessor",value:[0,0,0,0]},getClipRect:{type:"accessor",value:[0,0,-1,-1]},getFillColor:{type:"accessor",value:[0,0,0,255]},getLineColor:{type:"accessor",value:[0,0,0,255]},getLineWidth:{type:"accessor",value:1}},ko=class extends at{getShaders(){return super.getShaders({vs:$g,fs:Zg,source:Hg,modules:[dt,ut,gt,qg,Is]})}initializeState(){this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getSize",defaultValue:1},instanceAngles:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getAngle"},instanceRects:{size:4,bufferGroup:"text-background-instance-data",accessor:"getBoundingRect"},instanceClipRect:{size:4,bufferGroup:"text-background-instance-data",accessor:"getClipRect",defaultValue:[0,0,-1,-1]},instancePixelOffsets:{size:2,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getPixelOffset"},instanceFillColors:{size:4,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255]},instanceLineColors:{size:4,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255]},instanceLineWidths:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getLineWidth",defaultValue:1}})}updateState(t){super.updateState(t);let{changeFlags:e}=t;e.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:t}){let{billboard:e,sizeScale:n,sizeUnits:o,sizeMinPixels:r,sizeMaxPixels:s,getLineWidth:a,fontSize:c}=this.props,{padding:l,borderRadius:f}=this.props;l.length<4&&(l=[l[0],l[1],l[0],l[1]]),Array.isArray(f)||(f=[f,f,f,f]);let h=this.state.model,u={billboard:e,stroked:!!a,borderRadius:f,padding:l,sizeUnits:nt[o],sizeScale:n,sizeMinPixels:r,sizeMaxPixels:s},d={fontSize:c,viewport:this.context.viewport};h.shaderInputs.setProps({textBackground:u,text:d}),h.draw(this.context.renderPass)}_getModel(){let t=[0,1,1,1,0,0,1,0];return new ct(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new Lt({topology:"triangle-strip",vertexCount:4,attributes:{positions:{size:2,value:new Float32Array(t)}}}),isInstanced:!0})}};ko.defaultProps=_C;ko.layerName="TextBackgroundLayer";var Xg=ko;var Kg={start:1,middle:0,end:-1},Jg={top:1,center:0,bottom:-1},Il=[0,0,0,255],PC=1,wC={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,background:!1,getBackgroundColor:{type:"accessor",value:[255,255,255,255]},getBorderColor:{type:"accessor",value:Il},getBorderWidth:{type:"accessor",value:0},backgroundBorderRadius:{type:"object",value:0},backgroundPadding:{type:"array",value:[0,0,0,0]},characterSet:{type:"object",value:Ke.characterSet},fontFamily:Ke.fontFamily,fontWeight:Ke.fontWeight,lineHeight:PC,outlineWidth:{type:"number",value:0,min:0},outlineColor:{type:"color",value:Il},fontSettings:{type:"object",value:{},compare:1},wordBreak:"break-word",maxWidth:{type:"number",value:-1},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none",getText:{type:"accessor",value:i=>i.text},getPosition:{type:"accessor",value:i=>i.position},getColor:{type:"accessor",value:Il},getSize:{type:"accessor",value:32},getAngle:{type:"accessor",value:0},getTextAnchor:{type:"accessor",value:"middle"},getAlignmentBaseline:{type:"accessor",value:"center"},getPixelOffset:{type:"accessor",value:[0,0]},getContentBox:{type:"accessor",value:[0,0,-1,-1]},backgroundColor:{deprecatedFor:["background","getBackgroundColor"]}},Do=class extends se{constructor(){super(...arguments),this.getBoundingRect=(t,e)=>{let{size:[n,o]}=this.transformParagraph(t,e),{getTextAnchor:r,getAlignmentBaseline:s}=this.props,a=Kg[typeof r=="function"?r(t,e):r],c=Jg[typeof s=="function"?s(t,e):s];return[(a-1)*n/2,(c-1)*o/2,n,o]},this.getIconOffsets=(t,e)=>{let{getTextAnchor:n,getAlignmentBaseline:o}=this.props,{x:r,y:s,rowWidth:a,size:[,c]}=this.transformParagraph(t,e),l=Kg[typeof n=="function"?n(t,e):n],f=Jg[typeof o=="function"?o(t,e):o],h=r.length,u=new Array(h*2),d=0;for(let p=0;p<h;p++)u[d++]=(l-1)*a[p]/2+r[p],u[d++]=(f-1)*c/2+s[p];return u}}initializeState(){this.state={styleVersion:0,fontAtlasManager:new Ro},this.props.maxWidth>0&&L.once(1,"v8.9 breaking change: TextLayer maxWidth is now relative to text size")()}updateState(t){let{props:e,oldProps:n,changeFlags:o}=t;(o.dataChanged||o.updateTriggersChanged&&(o.updateTriggersChanged.all||o.updateTriggersChanged.getText))&&this._updateText(),(this._updateFontAtlas()||e.lineHeight!==n.lineHeight||e.wordBreak!==n.wordBreak||e.maxWidth!==n.maxWidth)&&this.setState({styleVersion:this.state.styleVersion+1})}getPickingInfo({info:t}){return t.object=t.index>=0?this.props.data[t.index]:null,t}_updateFontAtlas(){let{fontSettings:t,fontFamily:e,fontWeight:n,_getFontRenderer:o}=this.props,{fontAtlasManager:r,characterSet:s}=this.state,a={...t,characterSet:s,fontFamily:e,fontWeight:n,_getFontRenderer:o};if(!r.mapping)return r.setProps(a),!0;for(let c in a)if(a[c]!==r.props[c])return r.setProps(a),!0;return!1}_updateText(){let{data:t,characterSet:e}=this.props,n=t.attributes?.getText,{getText:o}=this.props,r=t.startIndices,s,a=e==="auto"&&new Set;if(n&&r){let{texts:c,characterCount:l}=Bg({...ArrayBuffer.isView(n)?{value:n}:n,length:t.length,startIndices:r,characterSet:a});s=l,o=(f,{index:h})=>c[h]}else{let{iterable:c,objectInfo:l}=wt(t);r=[0],s=0;for(let f of c){l.index++;let h=Array.from(o(f,l)||"");a&&h.forEach(a.add,a),s+=h.length,r.push(s)}}this.setState({getText:o,startIndices:r,numInstances:s,characterSet:a||e})}transformParagraph(t,e){let{fontAtlasManager:n}=this.state,o=n.mapping,{baselineOffset:r}=n.atlas,{fontSize:s}=n.props,a=this.state.getText,{wordBreak:c,lineHeight:l,maxWidth:f}=this.props,h=a(t,e)||"";return Ng(h,r,l*s,c,f*s,o)}renderLayers(){let{startIndices:t,numInstances:e,getText:n,fontAtlasManager:{atlas:o,mapping:r},styleVersion:s}=this.state,{data:a,_dataDiff:c,getPosition:l,getColor:f,getSize:h,getAngle:u,getPixelOffset:d,getBackgroundColor:p,getBorderColor:m,getBorderWidth:g,getContentBox:x,backgroundBorderRadius:_,backgroundPadding:y,background:v,billboard:P,fontSettings:w,outlineWidth:S,outlineColor:M,sizeScale:C,sizeUnits:b,sizeMinPixels:R,sizeMaxPixels:O,contentCutoffPixels:A,contentAlignHorizontal:k,contentAlignVertical:V,transitions:B,updateTriggers:U}=this.props,Qe=this.getSubLayerClass("characters",Ig),qo=this.getSubLayerClass("background",Xg),{fontSize:Kl}=this.state.fontAtlasManager.props;return[v&&new qo({getFillColor:p,getLineColor:m,getLineWidth:g,borderRadius:_,padding:y,getPosition:l,getSize:h,getAngle:u,getPixelOffset:d,getClipRect:x,billboard:P,sizeScale:C,sizeUnits:b,sizeMinPixels:R,sizeMaxPixels:O,fontSize:Kl,transitions:B&&{getPosition:B.getPosition,getAngle:B.getAngle,getSize:B.getSize,getFillColor:B.getBackgroundColor,getLineColor:B.getBorderColor,getLineWidth:B.getBorderWidth,getPixelOffset:B.getPixelOffset}},this.getSubLayerProps({id:"background",updateTriggers:{getPosition:U.getPosition,getAngle:U.getAngle,getSize:U.getSize,getFillColor:U.getBackgroundColor,getLineColor:U.getBorderColor,getLineWidth:U.getBorderWidth,getPixelOffset:U.getPixelOffset,getBoundingRect:{getText:U.getText,getTextAnchor:U.getTextAnchor,getAlignmentBaseline:U.getAlignmentBaseline,styleVersion:s}}}),{data:a.attributes&&a.attributes.background?{length:a.length,attributes:a.attributes.background}:a,_dataDiff:c,autoHighlight:!1,getBoundingRect:this.getBoundingRect}),new Qe({sdf:w.sdf,smoothing:Number.isFinite(w.smoothing)?w.smoothing:Ke.smoothing,outlineWidth:S/(w.radius||Ke.radius),outlineColor:M,iconAtlas:o,iconMapping:r,getPosition:l,getColor:f,getSize:h,getAngle:u,getPixelOffset:d,getContentBox:x,billboard:P,sizeScale:C,sizeUnits:b,sizeMinPixels:R,sizeMaxPixels:O,fontSize:Kl,contentCutoffPixels:A,contentAlignHorizontal:k,contentAlignVertical:V,transitions:B&&{getPosition:B.getPosition,getAngle:B.getAngle,getColor:B.getColor,getSize:B.getSize,getPixelOffset:B.getPixelOffset,getContentBox:B.getContentBox}},this.getSubLayerProps({id:"characters",updateTriggers:{all:U.getText,getPosition:U.getPosition,getAngle:U.getAngle,getColor:U.getColor,getSize:U.getSize,getPixelOffset:U.getPixelOffset,getContentBox:U.getContentBox,getIconOffsets:{getTextAnchor:U.getTextAnchor,getAlignmentBaseline:U.getAlignmentBaseline,styleVersion:s}}}),{data:a,_dataDiff:c,startIndices:t,numInstances:e,getIconOffsets:this.getIconOffsets,getIcon:n})]}static set fontAtlasCacheLimit(t){Wg(t)}};Do.defaultProps=wC;Do.layerName="TextLayer";var Qg=Do;var zo={circle:{type:Fp,props:{filled:"filled",stroked:"stroked",lineWidthMaxPixels:"lineWidthMaxPixels",lineWidthMinPixels:"lineWidthMinPixels",lineWidthScale:"lineWidthScale",lineWidthUnits:"lineWidthUnits",pointRadiusMaxPixels:"radiusMaxPixels",pointRadiusMinPixels:"radiusMinPixels",pointRadiusScale:"radiusScale",pointRadiusUnits:"radiusUnits",pointAntialiasing:"antialiasing",pointBillboard:"billboard",getFillColor:"getFillColor",getLineColor:"getLineColor",getLineWidth:"getLineWidth",getPointRadius:"getRadius"}},icon:{type:Ze,props:{iconAtlas:"iconAtlas",iconMapping:"iconMapping",iconSizeMaxPixels:"sizeMaxPixels",iconSizeMinPixels:"sizeMinPixels",iconSizeScale:"sizeScale",iconSizeUnits:"sizeUnits",iconAlphaCutoff:"alphaCutoff",iconBillboard:"billboard",getIcon:"getIcon",getIconAngle:"getAngle",getIconColor:"getColor",getIconPixelOffset:"getPixelOffset",getIconSize:"getSize"}},text:{type:Qg,props:{textSizeMaxPixels:"sizeMaxPixels",textSizeMinPixels:"sizeMinPixels",textSizeScale:"sizeScale",textSizeUnits:"sizeUnits",textBackground:"background",textBackgroundPadding:"backgroundPadding",textFontFamily:"fontFamily",textFontWeight:"fontWeight",textLineHeight:"lineHeight",textMaxWidth:"maxWidth",textOutlineColor:"outlineColor",textOutlineWidth:"outlineWidth",textWordBreak:"wordBreak",textCharacterSet:"characterSet",textBillboard:"billboard",textFontSettings:"fontSettings",getText:"getText",getTextAngle:"getAngle",getTextColor:"getColor",getTextPixelOffset:"getPixelOffset",getTextSize:"getSize",getTextAnchor:"getTextAnchor",getTextAlignmentBaseline:"getAlignmentBaseline",getTextBackgroundColor:"getBackgroundColor",getTextBorderColor:"getBorderColor",getTextBorderWidth:"getBorderWidth"}}},No={type:He,props:{lineWidthUnits:"widthUnits",lineWidthScale:"widthScale",lineWidthMinPixels:"widthMinPixels",lineWidthMaxPixels:"widthMaxPixels",lineJointRounded:"jointRounded",lineCapRounded:"capRounded",lineMiterLimit:"miterLimit",lineBillboard:"billboard",lineAntialiasing:"antialiasing",getLineColor:"getColor",getLineWidth:"getWidth"}},Rs={type:Ts,props:{extruded:"extruded",filled:"filled",wireframe:"wireframe",elevationScale:"elevationScale",material:"material",_full3d:"_full3d",getElevation:"getElevation",getFillColor:"getFillColor",getLineColor:"getLineColor"}};function Bi({type:i,props:t}){let e={};for(let n in t)e[n]=i.defaultProps[t[n]];return e}function ks(i,t,e="getPosition"){let{transitions:n,updateTriggers:o}=i.props,r={updateTriggers:{},transitions:n&&{[e]:n.geometry}};for(let s in t){let a=t[s],c=i.props[s];s.startsWith("get")&&(c=i.getSubLayerAccessor(c),r.updateTriggers[a]=o[s],n&&(r.transitions[a]=n[s])),r[a]=c}return r}function em(i){if(Array.isArray(i))return i;switch(L.assert(i.type,"GeoJSON does not have type"),i.type){case"Feature":return[i];case"FeatureCollection":return L.assert(Array.isArray(i.features),"GeoJSON does not have features array"),i.features;default:return[{geometry:i}]}}function Ol(i,t,e={}){let n={pointFeatures:[],lineFeatures:[],polygonFeatures:[],polygonOutlineFeatures:[]},{startRow:o=0,endRow:r=i.length}=e;for(let s=o;s<r;s++){let a=i[s],{geometry:c}=a;if(c)if(c.type==="GeometryCollection"){L.assert(Array.isArray(c.geometries),"GeoJSON does not have geometries array");let{geometries:l}=c;for(let f=0;f<l.length;f++){let h=l[f];tm(h,n,t,a,s)}}else tm(c,n,t,a,s)}return n}function tm(i,t,e,n,o){let{type:r,coordinates:s}=i,{pointFeatures:a,lineFeatures:c,polygonFeatures:l,polygonOutlineFeatures:f}=t;if(!CC(r,s)){L.warn(`${r} coordinates are malformed`)();return}switch(r){case"Point":a.push(e({geometry:i},n,o));break;case"MultiPoint":s.forEach(h=>{a.push(e({geometry:{type:"Point",coordinates:h}},n,o))});break;case"LineString":c.push(e({geometry:i},n,o));break;case"MultiLineString":s.forEach(h=>{c.push(e({geometry:{type:"LineString",coordinates:h}},n,o))});break;case"Polygon":l.push(e({geometry:i},n,o)),s.forEach(h=>{f.push(e({geometry:{type:"LineString",coordinates:h}},n,o))});break;case"MultiPolygon":s.forEach(h=>{l.push(e({geometry:{type:"Polygon",coordinates:h}},n,o)),h.forEach(u=>{f.push(e({geometry:{type:"LineString",coordinates:u}},n,o))})});break;default:}}var bC={Point:1,MultiPoint:2,LineString:2,MultiLineString:3,Polygon:3,MultiPolygon:4};function CC(i,t){let e=bC[i];for(L.assert(e,`Unknown GeoJSON type ${i}`);t&&--e>0;)t=t[0];return t&&Number.isFinite(t[0])}function im(){return{points:{},lines:{},polygons:{},polygonsOutline:{}}}function Ds(i){return i.geometry.coordinates}function nm(i,t){let e=im(),{pointFeatures:n,lineFeatures:o,polygonFeatures:r,polygonOutlineFeatures:s}=i;return e.points.data=n,e.points._dataDiff=t.pointFeatures&&(()=>t.pointFeatures),e.points.getPosition=Ds,e.lines.data=o,e.lines._dataDiff=t.lineFeatures&&(()=>t.lineFeatures),e.lines.getPath=Ds,e.polygons.data=r,e.polygons._dataDiff=t.polygonFeatures&&(()=>t.polygonFeatures),e.polygons.getPolygon=Ds,e.polygonsOutline.data=s,e.polygonsOutline._dataDiff=t.polygonOutlineFeatures&&(()=>t.polygonOutlineFeatures),e.polygonsOutline.getPath=Ds,e}function om(i){let t=im(),{points:e,lines:n,polygons:o}=i,r=Mg(i);t.points.data={length:e.positions.value.length/e.positions.size,attributes:{...e.attributes,getPosition:e.positions,rowIndexes:{size:1,type:"uint32",value:r.points}},properties:e.properties,numericProps:e.numericProps,featureIds:e.featureIds},t.lines.data={length:n.pathIndices.value.length-1,startIndices:n.pathIndices.value,attributes:{...n.attributes,getPath:n.positions,rowIndexes:{size:1,type:"uint32",value:r.lines}},properties:n.properties,numericProps:n.numericProps,featureIds:n.featureIds},t.lines._pathType="open";let s=o.positions.value.length/o.positions.size,a=Array(s).fill(1);for(let c of o.primitivePolygonIndices.value)a[c-1]=0;return t.polygons.data={length:o.polygonIndices.value.length-1,startIndices:o.polygonIndices.value,attributes:{...o.attributes,getPolygon:o.positions,instanceVertexValid:{size:1,value:new Uint16Array(a)},rowIndexes:{size:1,type:"uint32",value:r.polygons}},properties:o.properties,numericProps:o.numericProps,featureIds:o.featureIds},t.polygons._normalize=!1,o.triangles&&(t.polygons.data.attributes.indices=o.triangles.value),t.polygonsOutline.data={length:o.primitivePolygonIndices.value.length-1,startIndices:o.primitivePolygonIndices.value,attributes:{...o.attributes,getPath:o.positions,rowIndexes:{size:1,type:"uint32",value:r.polygons}},properties:o.properties,numericProps:o.numericProps,featureIds:o.featureIds},t.polygonsOutline._pathType="open",t}var MC=["points","linestrings","polygons"],SC={...Bi(zo.circle),...Bi(zo.icon),...Bi(zo.text),...Bi(No),...Bi(Rs),stroked:!0,filled:!0,extruded:!1,wireframe:!1,_full3d:!1,iconAtlas:{type:"object",value:null},iconMapping:{type:"object",value:{}},getIcon:{type:"accessor",value:i=>i.properties.icon},getText:{type:"accessor",value:i=>i.properties.text},pointType:"circle",getRadius:{deprecatedFor:"getPointRadius"}},Bo=class extends se{initializeState(){this.state={layerProps:{},features:{},featuresDiff:{}}}updateState({props:t,changeFlags:e}){if(!e.dataChanged)return;let{data:n}=this.props,o=n&&"points"in n&&"polygons"in n&&"lines"in n;this.setState({binary:o}),o?this._updateStateBinary({props:t,changeFlags:e}):this._updateStateJSON({props:t,changeFlags:e})}_updateStateBinary({props:t,changeFlags:e}){let n=om(t.data);this.setState({layerProps:n})}_updateStateJSON({props:t,changeFlags:e}){let n=em(t.data),o=this.getSubLayerRow.bind(this),r={},s={};if(Array.isArray(e.dataChanged)){let c=this.state.features;for(let l in c)r[l]=c[l].slice(),s[l]=[];for(let l of e.dataChanged){let f=Ol(n,o,l);for(let h in c)s[h].push(Ls({data:r[h],getIndex:u=>u.__source.index,dataRange:l,replace:f[h]}))}}else r=Ol(n,o);let a=nm(r,s);this.setState({features:r,featuresDiff:s,layerProps:a})}getPickingInfo(t){let e=super.getPickingInfo(t),{index:n,sourceLayer:o}=e;return e.featureType=MC.find(r=>o.id.startsWith(`${this.id}-${r}-`)),n>=0&&o.id.startsWith(`${this.id}-points-text`)&&this.state.binary&&(e.index=this.props.data.points.globalFeatureIds.value[n]),e}_updateAutoHighlight(t){let e=`${this.id}-points-`,n=t.featureType==="points";for(let o of this.getSubLayers())o.id.startsWith(e)===n&&o.updateAutoHighlight(t)}_renderPolygonLayer(){let{extruded:t,wireframe:e}=this.props,{layerProps:n}=this.state,o="polygons-fill",r=this.shouldRenderSubLayer(o,n.polygons?.data)&&this.getSubLayerClass(o,Rs.type);if(r){let s=ks(this,Rs.props,"getPolygon"),a=t&&e;return a||delete s.getLineColor,s.updateTriggers.lineColors=a,new r(s,this.getSubLayerProps({id:o,updateTriggers:s.updateTriggers}),n.polygons)}return null}_renderLineLayers(){let{extruded:t,stroked:e}=this.props,{layerProps:n}=this.state,o="polygons-stroke",r="linestrings",s=!t&&e&&this.shouldRenderSubLayer(o,n.polygonsOutline?.data)&&this.getSubLayerClass(o,No.type),a=this.shouldRenderSubLayer(r,n.lines?.data)&&this.getSubLayerClass(r,No.type);if(s||a){let c=ks(this,No.props,"getPath");return[s&&new s(c,this.getSubLayerProps({id:o,updateTriggers:c.updateTriggers}),n.polygonsOutline),a&&new a(c,this.getSubLayerProps({id:r,updateTriggers:c.updateTriggers}),n.lines)]}return null}_renderPointLayers(){let{pointType:t}=this.props,{layerProps:e,binary:n}=this.state,{highlightedObjectIndex:o}=this.props;!n&&Number.isFinite(o)&&(o=e.points.data.findIndex(a=>a.__source.index===o));let r=new Set(t.split("+")),s=[];for(let a of r){let c=`points-${a}`,l=zo[a],f=l&&this.shouldRenderSubLayer(c,e.points?.data)&&this.getSubLayerClass(c,l.type);if(f){let h=ks(this,l.props),u=e.points;if(a==="text"&&n){let{rowIndexes:d,...p}=u.data.attributes;u={...u,data:{...u.data,attributes:p}}}s.push(new f(h,this.getSubLayerProps({id:c,updateTriggers:h.updateTriggers,highlightedObjectIndex:o}),u))}}return s}renderLayers(){let{extruded:t}=this.props,e=this._renderPolygonLayer(),n=this._renderLineLayers(),o=this._renderPointLayers();return[!t&&e,n,o,t&&e]}getSubLayerAccessor(t){let{binary:e}=this.state;return!e||typeof t!="function"?super.getSubLayerAccessor(t):(n,o)=>{let{data:r,index:s}=o,a=Cg(r,s);return t(a,o)}}};Bo.layerName="GeoJsonLayer";Bo.defaultProps=SC;var Rl=Bo;var zs=class{constructor(t){this.index=t,this.isVisible=!1,this.isSelected=!1,this.parent=null,this.children=[],this.content=null,this._loader=void 0,this._abortController=null,this._loaderId=0,this._isLoaded=!1,this._isCancelled=!1,this._needsReload=!1}get bbox(){return this._bbox}set bbox(t){this._bbox||(this._bbox=t,"west"in t?this.boundingBox=[[t.west,t.south],[t.east,t.north]]:this.boundingBox=[[t.left,t.top],[t.right,t.bottom]])}get data(){return this.isLoading&&this._loader?this._loader.then(()=>this.data):this.content}get isLoaded(){return this._isLoaded&&!this._needsReload}get isLoading(){return!!this._loader&&!this._isCancelled}get needsReload(){return this._needsReload||this._isCancelled}get byteLength(){let t=this.content?this.content.byteLength:0;return Number.isFinite(t)||console.error("byteLength not defined in tile data"),t}async _loadData({getData:t,getRequestPriority:e,requestScheduler:n,onLoad:o,onError:r}){let{index:s,id:a,bbox:c,userData:l,zoom:f}=this,h=this._loaderId;this._abortController=new AbortController;let{signal:u}=this._abortController,d=await n.scheduleRequest(this,e);if(!d){this._isCancelled=!0;return}if(this._isCancelled){d.done();return}let p=null,m;try{p=await t({index:s,id:a,bbox:c,userData:l,zoom:f,signal:u})}catch(g){m=g||!0}finally{d.done()}if(h===this._loaderId){if(this._loader=void 0,this.content=p,this._isCancelled&&!p){this._isLoaded=!1;return}this._isLoaded=!0,this._isCancelled=!1,m?r(m,this):o(this)}}loadData(t){return this._isLoaded=!1,this._isCancelled=!1,this._needsReload=!1,this._loaderId++,this._loader=this._loadData(t),this._loader}setNeedsReload(){this.isLoading&&(this.abort(),this._loader=void 0),this._needsReload=!0}abort(){this.isLoaded||(this._isCancelled=!0,this._abortController?.abort())}};var K={OUTSIDE:-1,INTERSECTING:0,INSIDE:1};var rm=new E,EC=new E,ji=class i{constructor(t=[0,0,0],e=[0,0,0],n){n=n||rm.copy(t).add(e).scale(.5),this.center=new E(n),this.halfDiagonal=new E(e).subtract(this.center),this.minimum=new E(t),this.maximum=new E(e)}clone(){return new i(this.minimum,this.maximum,this.center)}equals(t){return this===t||!!t&&this.minimum.equals(t.minimum)&&this.maximum.equals(t.maximum)}transform(t){return this.center.transformAsPoint(t),this.halfDiagonal.transform(t),this.minimum.transform(t),this.maximum.transform(t),this}intersectPlane(t){let{halfDiagonal:e}=this,n=EC.from(t.normal),o=e.x*Math.abs(n.x)+e.y*Math.abs(n.y)+e.z*Math.abs(n.z),r=this.center.dot(n)+t.distance;return r-o>0?K.INSIDE:r+o<0?K.OUTSIDE:K.INTERSECTING}distanceTo(t){return Math.sqrt(this.distanceSquaredTo(t))}distanceSquaredTo(t){let e=rm.from(t).subtract(this.center),{halfDiagonal:n}=this,o=0,r;return r=Math.abs(e.x)-n.x,r>0&&(o+=r*r),r=Math.abs(e.y)-n.y,r>0&&(o+=r*r),r=Math.abs(e.z)-n.z,r>0&&(o+=r*r),o}};var jo=new E,sm=new E,Fi=class i{constructor(t=[0,0,0],e=0){this.radius=-0,this.center=new E,this.fromCenterRadius(t,e)}fromCenterRadius(t,e){return this.center.from(t),this.radius=e,this}fromCornerPoints(t,e){return e=jo.from(e),this.center=new E().from(t).add(e).scale(.5),this.radius=this.center.distance(e),this}equals(t){return this===t||!!t&&this.center.equals(t.center)&&this.radius===t.radius}clone(){return new i(this.center,this.radius)}union(t){let e=this.center,n=this.radius,o=t.center,r=t.radius,s=jo.copy(o).subtract(e),a=s.magnitude();if(n>=a+r)return this.clone();if(r>=a+n)return t.clone();let c=(n+a+r)*.5;return sm.copy(s).scale((-n+c)/a).add(e),this.center.copy(sm),this.radius=c,this}expand(t){let n=jo.from(t).subtract(this.center).magnitude();return n>this.radius&&(this.radius=n),this}transform(t){this.center.transform(t);let e=H.getScaling(jo,t);return this.radius=Math.max(e[0],Math.max(e[1],e[2]))*this.radius,this}distanceSquaredTo(t){let e=this.distanceTo(t);return e*e}distanceTo(t){let n=jo.from(t).subtract(this.center);return Math.max(0,n.len()-this.radius)}intersectPlane(t){let e=this.center,n=this.radius,r=t.normal.dot(e)+t.distance;return r<-n?K.OUTSIDE:r<n?K.INTERSECTING:K.INSIDE}};var TC=new E,LC=new E,Ns=new E,Bs=new E,js=new E,AC=new E,IC=new E,ae={COLUMN0ROW0:0,COLUMN0ROW1:1,COLUMN0ROW2:2,COLUMN1ROW0:3,COLUMN1ROW1:4,COLUMN1ROW2:5,COLUMN2ROW0:6,COLUMN2ROW1:7,COLUMN2ROW2:8},Fo=class i{constructor(t=[0,0,0],e=[0,0,0,0,0,0,0,0,0]){this.center=new E().from(t),this.halfAxes=new G(e)}get halfSize(){let t=this.halfAxes.getColumn(0),e=this.halfAxes.getColumn(1),n=this.halfAxes.getColumn(2);return[new E(t).len(),new E(e).len(),new E(n).len()]}get quaternion(){let t=this.halfAxes.getColumn(0),e=this.halfAxes.getColumn(1),n=this.halfAxes.getColumn(2),o=new E(t).normalize(),r=new E(e).normalize(),s=new E(n).normalize();return this.halfAxes.determinant()<0&&s.negate(),new fi().fromMatrix3(new G([...o,...r,...s])).normalize()}fromCenterHalfSizeQuaternion(t,e,n){let o=new fi(n),r=new G().fromQuaternion(o);return r[0]=r[0]*e[0],r[1]=r[1]*e[0],r[2]=r[2]*e[0],r[3]=r[3]*e[1],r[4]=r[4]*e[1],r[5]=r[5]*e[1],r[6]=r[6]*e[2],r[7]=r[7]*e[2],r[8]=r[8]*e[2],this.center=new E().from(t),this.halfAxes=r,this}clone(){return new i(this.center,this.halfAxes)}equals(t){return this===t||!!t&&this.center.equals(t.center)&&this.halfAxes.equals(t.halfAxes)}getBoundingSphere(t=new Fi){let e=this.halfAxes,n=e.getColumn(0,Ns),o=e.getColumn(1,Bs),r=e.getColumn(2,js),s=TC.copy(n).add(o).add(r);return t.center.copy(this.center),t.radius=s.magnitude(),t}intersectPlane(t){let e=this.center,n=t.normal,o=this.halfAxes,r=n.x,s=n.y,a=n.z,c=Math.abs(r*o[ae.COLUMN0ROW0]+s*o[ae.COLUMN0ROW1]+a*o[ae.COLUMN0ROW2])+Math.abs(r*o[ae.COLUMN1ROW0]+s*o[ae.COLUMN1ROW1]+a*o[ae.COLUMN1ROW2])+Math.abs(r*o[ae.COLUMN2ROW0]+s*o[ae.COLUMN2ROW1]+a*o[ae.COLUMN2ROW2]),l=n.dot(e)+t.distance;return l<=-c?K.OUTSIDE:l>=c?K.INSIDE:K.INTERSECTING}distanceTo(t){return Math.sqrt(this.distanceSquaredTo(t))}distanceSquaredTo(t){let e=LC.from(t).subtract(this.center),n=this.halfAxes,o=n.getColumn(0,Ns),r=n.getColumn(1,Bs),s=n.getColumn(2,js),a=o.magnitude(),c=r.magnitude(),l=s.magnitude();o.normalize(),r.normalize(),s.normalize();let f=0,h;return h=Math.abs(e.dot(o))-a,h>0&&(f+=h*h),h=Math.abs(e.dot(r))-c,h>0&&(f+=h*h),h=Math.abs(e.dot(s))-l,h>0&&(f+=h*h),f}computePlaneDistances(t,e,n=[-0,-0]){let o=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,s=this.center,a=this.halfAxes,c=a.getColumn(0,Ns),l=a.getColumn(1,Bs),f=a.getColumn(2,js),h=AC.copy(c).add(l).add(f).add(s),u=IC.copy(h).subtract(t),d=e.dot(u);return o=Math.min(d,o),r=Math.max(d,r),h.copy(s).add(c).add(l).subtract(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),h.copy(s).add(c).subtract(l).add(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),h.copy(s).add(c).subtract(l).subtract(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),s.copy(h).subtract(c).add(l).add(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),s.copy(h).subtract(c).add(l).subtract(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),s.copy(h).subtract(c).subtract(l).add(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),s.copy(h).subtract(c).subtract(l).subtract(f),u.copy(h).subtract(t),d=e.dot(u),o=Math.min(d,o),r=Math.max(d,r),n[0]=o,n[1]=r,n}transform(t){this.center.transformAsPoint(t);let e=this.halfAxes.getColumn(0,Ns);e.transformAsPoint(t);let n=this.halfAxes.getColumn(1,Bs);n.transformAsPoint(t);let o=this.halfAxes.getColumn(2,js);return o.transformAsPoint(t),this.halfAxes=new G([...e,...n,...o]),this}getTransform(){throw new Error("not implemented")}};var am=new E,cm=new E,ce=class i{constructor(t=[0,0,1],e=0){this.normal=new E,this.distance=-0,this.fromNormalDistance(t,e)}fromNormalDistance(t,e){return Wt(Number.isFinite(e)),this.normal.from(t).normalize(),this.distance=e,this}fromPointNormal(t,e){t=am.from(t),this.normal.from(e).normalize();let n=-this.normal.dot(t);return this.distance=n,this}fromCoefficients(t,e,n,o){return this.normal.set(t,e,n),Wt(et(this.normal.len(),1)),this.distance=o,this}clone(){return new i(this.normal,this.distance)}equals(t){return et(this.distance,t.distance)&&et(this.normal,t.normal)}getPointDistance(t){return this.normal.dot(t)+this.distance}transform(t){let e=cm.copy(this.normal).transformAsVector(t).normalize(),n=this.normal.scale(-this.distance).transform(t);return this.fromPointNormal(n,e)}projectPointOntoPlane(t,e=[0,0,0]){let n=am.from(t),o=this.getPointDistance(n),r=cm.copy(this.normal).scale(o);return n.subtract(r).to(e)}};var lm=[new E([1,0,0]),new E([0,1,0]),new E([0,0,1])],fm=new E,OC=new E,le=class i{constructor(t=[]){this.planes=t}fromBoundingSphere(t){this.planes.length=2*lm.length;let e=t.center,n=t.radius,o=0;for(let r of lm){let s=this.planes[o],a=this.planes[o+1];s||(s=this.planes[o]=new ce),a||(a=this.planes[o+1]=new ce);let c=fm.copy(r).scale(-n).add(e);s.fromPointNormal(c,r);let l=fm.copy(r).scale(n).add(e),f=OC.copy(r).negate();a.fromPointNormal(l,f),o+=2}return this}computeVisibility(t){let e=K.INSIDE;for(let n of this.planes)switch(t.intersectPlane(n)){case K.OUTSIDE:return K.OUTSIDE;case K.INTERSECTING:e=K.INTERSECTING;break;default:}return e}computeVisibilityWithPlaneMask(t,e){if(Wt(Number.isFinite(e),"parentPlaneMask is required."),e===i.MASK_OUTSIDE||e===i.MASK_INSIDE)return e;let n=i.MASK_INSIDE,o=this.planes;for(let r=0;r<this.planes.length;++r){let s=r<31?1<<r:0;if(r<31&&(e&s)===0)continue;let a=o[r],c=t.intersectPlane(a);if(c===K.OUTSIDE)return i.MASK_OUTSIDE;c===K.INTERSECTING&&(n|=s)}return n}};le.MASK_OUTSIDE=4294967295;le.MASK_INSIDE=0;le.MASK_INDETERMINATE=2147483647;var UG=new E,VG=new E,GG=new E,WG=new E,YG=new E;var KG=new E,JG=new E,QG=new E,t5=new E,e5=new E,i5=new E,n5=new E,o5=new E,r5=new E,s5=new E,a5=new E,c5=new E;var Xt=new G,kC=new G,DC=new G,Fs=new G,hm=new G;function zl(i,t={}){let e=an.EPSILON20,n=10,o=0,r=0,s=kC,a=DC;s.identity(),a.copy(i);let c=e*zC(a);for(;r<n&&NC(a)>c;)BC(a,Fs),hm.copy(Fs).transpose(),a.multiplyRight(Fs),a.multiplyLeft(hm),s.multiplyRight(Fs),++o>2&&(++r,o=0);return t.unitary=s.toTarget(t.unitary),t.diagonal=a.toTarget(t.diagonal),t}function zC(i){let t=0;for(let e=0;e<9;++e){let n=i[e];t+=n*n}return Math.sqrt(t)}var kl=[1,0,0],Dl=[2,2,1];function NC(i){let t=0;for(let e=0;e<3;++e){let n=i[Xt.getElementIndex(Dl[e],kl[e])];t+=2*n*n}return Math.sqrt(t)}function BC(i,t){let e=an.EPSILON15,n=0,o=1;for(let l=0;l<3;++l){let f=Math.abs(i[Xt.getElementIndex(Dl[l],kl[l])]);f>n&&(o=l,n=f)}let r=kl[o],s=Dl[o],a=1,c=0;if(Math.abs(i[Xt.getElementIndex(s,r)])>e){let l=i[Xt.getElementIndex(s,s)],f=i[Xt.getElementIndex(r,r)],h=i[Xt.getElementIndex(s,r)],u=(l-f)/2/h,d;u<0?d=-1/(-u+Math.sqrt(1+u*u)):d=1/(u+Math.sqrt(1+u*u)),a=1/Math.sqrt(1+d*d),c=d*a}return G.IDENTITY.to(t),t[Xt.getElementIndex(r,r)]=t[Xt.getElementIndex(s,s)]=a,t[Xt.getElementIndex(s,r)]=c,t[Xt.getElementIndex(r,s)]=-c,t}var Se=new E,jC=new E,FC=new E,UC=new E,VC=new E,GC=new G,WC={diagonal:new G,unitary:new G};function Nl(i,t=new Fo){if(!i||i.length===0)return t.halfAxes=new G([0,0,0,0,0,0,0,0,0]),t.center=new E,t;let e=i.length,n=new E(0,0,0);for(let C of i)n.add(C);let o=1/e;n.multiplyByScalar(o);let r=0,s=0,a=0,c=0,l=0,f=0;for(let C of i){let b=Se.copy(C).subtract(n);r+=b.x*b.x,s+=b.x*b.y,a+=b.x*b.z,c+=b.y*b.y,l+=b.y*b.z,f+=b.z*b.z}r*=o,s*=o,a*=o,c*=o,l*=o,f*=o;let h=GC;h[0]=r,h[1]=s,h[2]=a,h[3]=s,h[4]=c,h[5]=l,h[6]=a,h[7]=l,h[8]=f;let{unitary:u}=zl(h,WC),d=t.halfAxes.copy(u),p=d.getColumn(0,FC),m=d.getColumn(1,UC),g=d.getColumn(2,VC),x=-Number.MAX_VALUE,_=-Number.MAX_VALUE,y=-Number.MAX_VALUE,v=Number.MAX_VALUE,P=Number.MAX_VALUE,w=Number.MAX_VALUE;for(let C of i)Se.copy(C),x=Math.max(Se.dot(p),x),_=Math.max(Se.dot(m),_),y=Math.max(Se.dot(g),y),v=Math.min(Se.dot(p),v),P=Math.min(Se.dot(m),P),w=Math.min(Se.dot(g),w);p=p.multiplyByScalar(.5*(v+x)),m=m.multiplyByScalar(.5*(P+_)),g=g.multiplyByScalar(.5*(w+y)),t.center.copy(p).add(m).add(g);let S=jC.set(x-v,_-P,y-w).multiplyByScalar(.5),M=new G([S[0],0,0,0,S[1],0,0,0,S[2]]);return t.halfAxes.multiplyRight(M),t}var Ui=512,um=3,dm=[[.5,.5],[0,0],[0,1],[1,0],[1,1]],pm=dm.concat([[0,.5],[.5,0],[1,.5],[.5,1]]),YC=pm.concat([[.25,.5],[.75,.5]]),Bl=class i{constructor(t,e,n){this.x=t,this.y=e,this.z=n}get children(){if(!this._children){let t=this.x*2,e=this.y*2,n=this.z+1;this._children=[new i(t,e,n),new i(t,e+1,n),new i(t+1,e,n),new i(t+1,e+1,n)]}return this._children}update(t){let{viewport:e,cullingVolume:n,elevationBounds:o,minZ:r,maxZ:s,bounds:a,offset:c,project:l}=t,f=this.getBoundingVolume(o,c,l);if(a&&!this.insideBounds(a)||n.computeVisibility(f)<0||l&&this.beyondHorizon(e.cameraPosition,l,o[1]))return!1;if(!this.childVisible){let{z:u}=this;if(u<s&&u>=r){let d=f.distanceTo(e.cameraPosition)*e.scale/e.height;u+=Math.floor(Math.log2(d))}if(u>=s)return this.selected=!0,!0}this.selected=!1,this.childVisible=!0;for(let u of this.children)u.update(t);return!0}getSelected(t=[]){if(this.selected&&t.push(this),this._children)for(let e of this._children)e.getSelected(t);return t}beyondHorizon(t,e,n){let o=t[0],r=t[1],s=t[2],a=Math.sqrt(o*o+r*r+s*s),c=Math.atan2(o,-r)*180/Math.PI,l=Math.asin(s/a)*180/Math.PI,[f,h]=Vi(this.x,this.y,this.z),[u,d]=Vi(this.x+1,this.y+1,this.z),p=(f+u)/2,m=p+((c-p+540)%360-180),g=Math.max(f,Math.min(m,u)),x=Math.max(d,Math.min(l,h)),_=e([g,x,n]),y=_[0]*o+_[1]*r+_[2]*s,v=_[0]*_[0]+_[1]*_[1]+_[2]*_[2];return y<=v}insideBounds([t,e,n,o]){let r=Math.pow(2,this.z),s=Ui/r;return this.x*s<n&&this.y*s<o&&(this.x+1)*s>t&&(this.y+1)*s>e}getBoundingVolume(t,e,n){if(n){let c=this.z<1?YC:this.z<2?pm:dm,l=[];for(let f of c){let h=Vi(this.x+f[0],this.y+f[1],this.z);h[2]=t[0],l.push(n(h)),t[0]!==t[1]&&(h[2]=t[1],l.push(n(h)))}return Nl(l)}let o=Math.pow(2,this.z),r=Ui/o,s=this.x*r+e*Ui,a=Ui-(this.y+1)*r;return new ji([s,a,t[0]],[s+r,a+r,t[1]])}};function gm(i,t,e,n){let o=i instanceof yl?i.projectPosition:null,r=Object.values(i.getFrustumPlanes()).map(({normal:d,distance:p})=>new ce(d.clone().negate(),p)),s=new le(r),a=i.distanceScales.unitsPerMeter[2],c=e&&e[0]*a||0,l=e&&e[1]*a||0,f=i instanceof st&&i.pitch<=60?t:0;if(n){let[d,p,m,g]=n,x=Q([d,g]),_=Q([m,p]);n=[x[0],Ui-x[1],_[0],Ui-_[1]]}let h=new Bl(0,0,0),u={viewport:i,project:o,cullingVolume:s,elevationBounds:[c,l],minZ:f,maxZ:t,bounds:n,offset:0};if(h.update(u),i instanceof st&&i.subViewports&&i.subViewports.length>1){for(u.offset=-1;h.update(u)&&!(--u.offset<-um););for(u.offset=1;h.update(u)&&!(++u.offset>um););}return h.getSelected()}var fe=512,qC=[-1/0,-1/0,1/0,1/0],Fl={type:"object",value:null,validate:(i,t)=>t.optional&&i===null||typeof i=="string"||Array.isArray(i)&&i.every(e=>typeof e=="string"),equal:(i,t)=>{if(i===t)return!0;if(!Array.isArray(i)||!Array.isArray(t))return!1;let e=i.length;if(e!==t.length)return!1;for(let n=0;n<e;n++)if(i[n]!==t[n])return!1;return!0}};function Us(i,t){let e=[t.transformAsPoint([i[0],i[1]]),t.transformAsPoint([i[2],i[1]]),t.transformAsPoint([i[0],i[3]]),t.transformAsPoint([i[2],i[3]])];return[Math.min(...e.map(o=>o[0])),Math.min(...e.map(o=>o[1])),Math.max(...e.map(o=>o[0])),Math.max(...e.map(o=>o[1]))]}function $C(i){return Math.abs(i.split("").reduce((t,e)=>(t<<5)-t+e.charCodeAt(0)|0,0))}function Ul(i,t){if(!i||!i.length)return null;let{index:e,id:n}=t;if(Array.isArray(i)){let r=$C(n)%i.length;i=i[r]}let o=i;for(let r of Object.keys(e)){let s=new RegExp(`{${r}}`,"g");o=o.replace(s,String(e[r]))}return Number.isInteger(e.y)&&Number.isInteger(e.z)&&(o=o.replace(/\{-y\}/g,String(Math.pow(2,e.z)-e.y-1))),o}function ZC(i,t,e){let n;if(t&&t.length===2){let[o,r]=t,s=i.getBounds({z:o}),a=i.getBounds({z:r});n=[Math.min(s[0],a[0]),Math.min(s[1],a[1]),Math.max(s[2],a[2]),Math.max(s[3],a[3])]}else n=i.getBounds();return i.isGeospatial?[Math.max(n[0],e[0]),Math.max(n[1],e[1]),Math.min(n[2],e[2]),Math.min(n[3],e[3])]:[Math.max(Math.min(n[0],e[2]),e[0]),Math.max(Math.min(n[1],e[3]),e[1]),Math.min(Math.max(n[2],e[0]),e[2]),Math.min(Math.max(n[3],e[1]),e[3])]}function ym({viewport:i,z:t,cullRect:e}){return(i.subViewports||[i]).map(o=>jl(o,t||0,e))}function jl(i,t,e){if(!Array.isArray(t)){let r=e.x-i.x,s=e.y-i.y,{width:a,height:c}=e,l={targetZ:t},f=i.unproject([r,s],l),h=i.unproject([r+a,s],l),u=i.unproject([r,s+c],l),d=i.unproject([r+a,s+c],l);return[Math.min(f[0],h[0],u[0],d[0]),Math.min(f[1],h[1],u[1],d[1]),Math.max(f[0],h[0],u[0],d[0]),Math.max(f[1],h[1],u[1],d[1])]}let n=jl(i,t[0],e),o=jl(i,t[1],e);return[Math.min(n[0],o[0]),Math.min(n[1],o[1]),Math.max(n[2],o[2]),Math.max(n[3],o[3])]}function HC(i,t,e){return e?Us(i,e).map(o=>o*t/fe):i.map(n=>n*t/fe)}function Vl(i,t){return Math.pow(2,i)*fe/t}function Vi(i,t,e){let n=Vl(e,fe),o=i/n*360-180,r=Math.PI-2*Math.PI*t/n,s=180/Math.PI*Math.atan(.5*(Math.exp(r)-Math.exp(-r)));return[o,s]}function mm(i,t,e,n){let o=Vl(e,n);return[i/o*fe,t/o*fe]}function Gl(i,t,e,n,o=fe){if(i.isGeospatial){let[l,f]=Vi(t,e,n),[h,u]=Vi(t+1,e+1,n);return{west:l,north:f,east:h,south:u}}let[r,s]=mm(t,e,n,o),[a,c]=mm(t+1,e+1,n,o);return{left:r,top:s,right:a,bottom:c}}function XC(i,t,e,n,o){let r=ZC(i,null,n),s=Vl(t,e),[a,c,l,f]=HC(r,s,o),h=[];for(let u=Math.floor(a);u<l;u++)for(let d=Math.floor(c);d<f;d++)h.push({x:u,y:d,z:t});return h}function Wl({viewport:i,maxZoom:t,minZoom:e,zRange:n,extent:o,tileSize:r=fe,modelMatrix:s,modelMatrixInverse:a,zoomOffset:c=0,visibleMinZoom:l,visibleMaxZoom:f}){let h=i.isGeospatial?Math.round(i.zoom+Math.log2(fe/r)+c):Math.ceil(i.zoom+c);if(typeof e=="number"&&Number.isFinite(e)&&h<e){if(!o)return[];h=e}if(typeof t=="number"&&Number.isFinite(t)&&h>t&&(h=t),l!=null&&i.zoom<l)return[];if(f!=null&&i.zoom>f)return[];let u=o;return s&&a&&o&&!i.isGeospatial&&(u=Us(o,s)),i.isGeospatial?gm(i,h,n,o):XC(i,h,r,u||qC,a)}function xm(i){let t={},e;return n=>{for(let o in n)if(!KC(n[o],t[o])){e=i(n),t=n;break}return e}}function KC(i,t){if(i===t)return!0;if(Array.isArray(i)){let e=i.length;if(!t||t.length!==e)return!1;for(let n=0;n<e;n++)if(i[n]!==t[n])return!1;return!0}return!1}var vm=1,Vs=2,JC="never",QC="no-overlap",Vo="best-available",tM=5,Pm=0,wm=1e8,_m=wm-Pm-1,eM={[Vo]:nM,[QC]:oM,[JC]:()=>{}},iM={extent:null,tileSize:512,maxZoom:null,minZoom:null,maxCacheSize:null,maxCacheByteSize:null,refinementStrategy:"best-available",zRange:null,maxRequests:6,debounceTime:0,zoomOffset:0,visibleMinZoom:null,visibleMaxZoom:null,onTileLoad:()=>{},onTileUnload:()=>{},onTileError:()=>{}},Uo=class{constructor(t){this._getCullBounds=xm(ym),this.opts={...iM,...t},this.setOptions(this.opts),this.onTileLoad=e=>{if(this._cache.get(e.id)!==e){this.opts.onTileUnload?.(e);return}this.opts.onTileLoad?.(e),this.opts.maxCacheByteSize!==null&&(this._cacheByteSize+=e.byteLength,this._resizeCache())},this._requestScheduler=new oi({throttleRequests:this.opts.maxRequests>0||this.opts.debounceTime>0,maxRequests:this.opts.maxRequests,debounceTime:this.opts.debounceTime}),this._cache=new Map,this._tiles=[],this._dirty=!1,this._cacheByteSize=0,this._viewport=null,this._zRange=null,this._selectedTiles=null,this._frameNumber=0,this._modelMatrix=new F,this._modelMatrixInverse=new F}get tiles(){return this._tiles}get selectedTiles(){return this._selectedTiles}get isLoaded(){return this._selectedTiles!==null&&this._selectedTiles.every(t=>t.isLoaded)}get needsReload(){return this._selectedTiles!==null&&this._selectedTiles.some(t=>t.needsReload)}setOptions(t){Object.assign(this.opts,t),Number.isFinite(t.maxZoom)&&(this._maxZoom=Math.floor(t.maxZoom)),Number.isFinite(t.minZoom)&&(this._minZoom=Math.ceil(t.minZoom)),this._viewport=null}finalize(){for(let t of this._cache.values())t.isLoading&&t.abort(),this.opts.onTileUnload?.(t);this._cache.clear(),this._tiles=[],this._selectedTiles=null}reloadAll(){for(let t of this._cache.keys()){let e=this._cache.get(t);!this._selectedTiles||!this._selectedTiles.includes(e)?this._cache.delete(t):e.setNeedsReload()}}update(t,{zRange:e,modelMatrix:n}={zRange:null,modelMatrix:null}){let o=n?new F(n):new F,r=!o.equals(this._modelMatrix);if(!this._viewport||!t.equals(this._viewport)||!et(this._zRange,e)||r){r&&(this._modelMatrixInverse=o.clone().invert(),this._modelMatrix=o),this._viewport=t,this._zRange=e;let a=this.getTileIndices({viewport:t,maxZoom:this._maxZoom,minZoom:this._minZoom,zRange:e,modelMatrix:this._modelMatrix,modelMatrixInverse:this._modelMatrixInverse});this._selectedTiles=a.map(c=>this._getTile(c,!0)),this._dirty&&this._rebuildTree()}else this.needsReload&&(this._selectedTiles=this._selectedTiles.map(a=>this._getTile(a.index,!0)));let s=this.updateTileStates();return this._pruneRequests(),this._dirty&&this._resizeCache(),s&&this._frameNumber++,this._frameNumber}isTileVisible(t,e,n){if(!t.isVisible)return!1;if(e&&this._viewport){let o=this._getCullBounds({viewport:this._viewport,z:this._zRange,cullRect:e}),{bbox:r}=t;for(let[s,a,c,l]of o){let f;if("west"in r)f=r.west<c&&r.east>s&&r.south<l&&r.north>a;else{if(n&&!F.IDENTITY.equals(n)){let[d,p,m,g]=Us([r.left,r.top,r.right,r.bottom],n);r={left:d,top:p,right:m,bottom:g}}let h=Math.min(r.top,r.bottom),u=Math.max(r.top,r.bottom);f=r.left<c&&r.right>s&&h<l&&u>a}if(f)return!0}return!1}return!0}getTileIndices({viewport:t,maxZoom:e,minZoom:n,zRange:o,modelMatrix:r,modelMatrixInverse:s}){let{tileSize:a,extent:c,zoomOffset:l,visibleMinZoom:f,visibleMaxZoom:h}=this.opts;return Wl({viewport:t,maxZoom:e,minZoom:n,zRange:o,tileSize:a,extent:c,modelMatrix:r,modelMatrixInverse:s,zoomOffset:l,visibleMinZoom:f,visibleMaxZoom:h})}getTileId(t){return`${t.x}-${t.y}-${t.z}`}getTileZoom(t){return t.z}getTileMetadata(t){let{tileSize:e}=this.opts;return{bbox:Gl(this._viewport,t.x,t.y,t.z,e)}}getParentIndex(t){let e=Math.floor(t.x/2),n=Math.floor(t.y/2),o=t.z-1;return{x:e,y:n,z:o}}updateTileStates(){let t=this.opts.refinementStrategy||Vo,e=new Array(this._cache.size),n=0;for(let o of this._cache.values())e[n++]=o.isVisible,o.isSelected=!1,o.isVisible=!1;for(let o of this._selectedTiles)o.isSelected=!0,o.isVisible=!0;(typeof t=="function"?t:eM[t])(Array.from(this._cache.values())),n=0;for(let o of this._cache.values())if(e[n++]!==o.isVisible)return!0;return!1}_getRequestPriority(t){if(!t.isSelected&&!t.isVisible)return-1;let e=this._getTileDistancePriority(t);return t.isSelected?Pm+e:wm+e}_getTileDistancePriority(t){let{width:e,height:n}=this._viewport||{};if(!this._viewport||!e||!n)return 0;try{let o=this._getTileScreenCorners(t.bbox),r=[e/2,n/2];if(o.length===4){if(this._isPointInPolygon(r,o))return 0;let s=o.reduce((a,c,l)=>{let f=o[(l+1)%o.length];return Math.min(a,this._getPointToSegmentDistanceSquared(r,c,f))},Number.MAX_SAFE_INTEGER);return Math.min(s,_m)}}catch{}return _m}_getTileScreenCorners(t){return("west"in t?[[t.west,t.south],[t.east,t.south],[t.east,t.north],[t.west,t.north]]:[[t.left,t.top],[t.right,t.top],[t.right,t.bottom],[t.left,t.bottom]]).map(n=>this._viewport.project(n)).filter(([n,o])=>Number.isFinite(n)&&Number.isFinite(o))}_isPointInPolygon(t,e){let n=!1,[o,r]=t;for(let s=0,a=e.length-1;s<e.length;a=s++){let[c,l]=e[s],[f,h]=e[a];l>r!=h>r&&o<(f-c)*(r-l)/(h-l)+c&&(n=!n)}return n}_getPointToSegmentDistanceSquared(t,e,n){let[o,r]=t,[s,a]=e,[c,l]=n,f=c-s,h=l-a,u=f*f+h*h,d=u?Math.max(0,Math.min(1,((o-s)*f+(r-a)*h)/u)):0,p=s+d*f,m=a+d*h,g=o-p,x=r-m;return g*g+x*x}_pruneRequests(){let{maxRequests:t=0}=this.opts,e=[],n=0;for(let o of this._cache.values())o.isLoading&&(n++,!o.isSelected&&!o.isVisible&&e.push(o));for(;t>0&&n>t&&e.length>0;)e.shift().abort(),n--}_rebuildTree(){let{_cache:t}=this;for(let e of t.values())e.parent=null,e.children&&(e.children.length=0);for(let e of t.values()){let n=this._getNearestAncestor(e);e.parent=n,n?.children&&n.children.push(e)}}_resizeCache(){let{_cache:t,opts:e}=this,n=e.maxCacheSize??(e.maxCacheByteSize!==null?1/0:tM*this.selectedTiles.length),o=e.maxCacheByteSize??1/0;if(t.size>n||this._cacheByteSize>o){for(let[s,a]of t)if(!a.isVisible&&!a.isSelected&&(this._cacheByteSize-=e.maxCacheByteSize!==null?a.byteLength:0,t.delete(s),this.opts.onTileUnload?.(a)),t.size<=n&&this._cacheByteSize<=o)break;this._rebuildTree(),this._dirty=!0}this._dirty&&(this._tiles=Array.from(this._cache.values()).sort((s,a)=>s.zoom-a.zoom),this._dirty=!1)}_getTile(t,e){let n=this.getTileId(t),o=this._cache.get(n),r=!1;return!o&&e?(o=new zs(t),Object.assign(o,this.getTileMetadata(o.index)),Object.assign(o,{id:n,zoom:this.getTileZoom(o.index)}),r=!0,this._cache.set(n,o),this._dirty=!0):o&&o.needsReload&&(r=!0),o&&r&&o.loadData({getData:this.opts.getTileData,getRequestPriority:this._getRequestPriority.bind(this),requestScheduler:this._requestScheduler,onLoad:this.onTileLoad,onError:this.opts.onTileError}),o}_getNearestAncestor(t){let{_minZoom:e=0}=this,n=t.index;for(;this.getTileZoom(n)>e;){n=this.getParentIndex(n);let o=this._getTile(n);if(o)return o}return null}};function nM(i){for(let t of i)t.state=0;for(let t of i)t.isSelected&&!bm(t)&&Yl(t);for(let t of i)t.isVisible=!!(t.state&Vs)}function oM(i){for(let e of i)e.state=0;for(let e of i)e.isSelected&&bm(e);let t=Array.from(i).sort((e,n)=>e.zoom-n.zoom);for(let e of t)if(e.isVisible=!!(e.state&Vs),e.children&&(e.isVisible||e.state&vm))for(let n of e.children)n.state=vm;else e.isSelected&&Yl(e)}function bm(i){let t=i;for(;t;){if(t.isLoaded||t.content)return t.state|=Vs,!0;t=t.parent}return!1}function Yl(i){for(let t of i.children)t.isLoaded||t.content?t.state|=Vs:Yl(t)}var rM={TilesetClass:Uo,data:{type:"data",value:[]},dataComparator:Fl.equal,renderSubLayers:{type:"function",value:i=>new Rl(i)},getTileData:{type:"function",optional:!0,value:null},onViewportLoad:{type:"function",optional:!0,value:null},onTileLoad:{type:"function",value:i=>{}},onTileUnload:{type:"function",value:i=>{}},onTileError:{type:"function",value:i=>console.error(i)},extent:{type:"array",optional:!0,value:null,compare:!0},tileSize:512,maxZoom:null,minZoom:0,maxCacheSize:null,maxCacheByteSize:null,refinementStrategy:Vo,zRange:null,maxRequests:6,debounceTime:0,zoomOffset:0,visibleMinZoom:null,visibleMaxZoom:null},Go=class extends se{initializeState(){this.state={tileset:null,isLoaded:!1}}finalizeState(){this.state?.tileset?.finalize()}get isLoaded(){return!!this.state?.tileset?.selectedTiles?.every(t=>t.isLoaded&&(!t.content||!t.layers||t.layers.every(e=>e.isLoaded)))}shouldUpdateState({changeFlags:t}){return t.somethingChanged}updateState({changeFlags:t}){let{tileset:e}=this.state,n=t.propsOrDataChanged||t.updateTriggersChanged,o=t.dataChanged||t.updateTriggersChanged&&(t.updateTriggersChanged.all||t.updateTriggersChanged.getTileData);e?n&&(e.setOptions(this._getTilesetOptions()),o?e.reloadAll():e.tiles.forEach(r=>{r.layers=null})):(e=new this.props.TilesetClass(this._getTilesetOptions()),this.setState({tileset:e})),this._updateTileset()}_getTilesetOptions(){let{tileSize:t,maxCacheSize:e,maxCacheByteSize:n,refinementStrategy:o,extent:r,maxZoom:s,minZoom:a,maxRequests:c,debounceTime:l,zoomOffset:f,visibleMinZoom:h,visibleMaxZoom:u}=this.props;return{maxCacheSize:e,maxCacheByteSize:n,maxZoom:s,minZoom:a,tileSize:t,refinementStrategy:o,extent:r,maxRequests:c,debounceTime:l,zoomOffset:f,visibleMinZoom:h,visibleMaxZoom:u,getTileData:this.getTileData.bind(this),onTileLoad:this._onTileLoad.bind(this),onTileError:this._onTileError.bind(this),onTileUnload:this._onTileUnload.bind(this)}}_updateTileset(){let t=this.state.tileset,{zRange:e,modelMatrix:n}=this.props,o=t.update(this.context.viewport,{zRange:e,modelMatrix:n}),{isLoaded:r}=t,s=this.state.isLoaded!==r,a=this.state.frameNumber!==o;r&&(s||a)&&this._onViewportLoad(),a&&this.setState({frameNumber:o}),this.state.isLoaded=r}_onViewportLoad(){let{tileset:t}=this.state,{onViewportLoad:e}=this.props;e&&e(t.selectedTiles)}_onTileLoad(t){this.props.onTileLoad(t),t.layers=null,this.setNeedsUpdate()}_onTileError(t,e){this.props.onTileError(t),e.layers=null,this.setNeedsUpdate()}_onTileUnload(t){this.props.onTileUnload(t)}getTileData(t){let{data:e,getTileData:n,fetch:o}=this.props,{signal:r}=t;return t.url=typeof e=="string"||Array.isArray(e)?Ul(e,t):null,n?n(t):o&&t.url?o(t.url,{propName:"data",layer:this,signal:r}):null}renderSubLayers(t){return this.props.renderSubLayers(t)}getSubLayerPropsByTile(t){return null}getPickingInfo(t){let e=t.sourceLayer,n=e.props.tile,o=t.info;return o.picked&&(o.tile=n),o.sourceTile=n,o.sourceTileSubLayer=e,o}_updateAutoHighlight(t){t.sourceTileSubLayer.updateAutoHighlight(t)}renderLayers(){let{visibleMinZoom:t,visibleMaxZoom:e,minZoom:n,extent:o}=this.props,r=this.context.viewport.zoom;if(t!=null&&r<t||e!=null&&r>e||n!=null&&!o&&r<n){for(let a of this.state.tileset.tiles)a.layers=null;return[]}return this.state.tileset.tiles.map(a=>{let c=this.getSubLayerPropsByTile(a);if(!(!a.isLoaded&&!a.content))if(a.layers)c&&a.layers[0]&&Object.keys(c).some(l=>a.layers[0].props[l]!==c[l])&&(a.layers=a.layers.map(l=>l.clone(c)));else{let l=this.renderSubLayers({...this.props,...this.getSubLayerProps({id:a.id,updateTriggers:this.props.updateTriggers}),data:a.content,_offset:0,tile:a});a.layers=oe(l,Boolean).map(f=>f.clone({tile:a,...c}))}return a.layers})}filterSubLayer({layer:t,cullRect:e}){let{tile:n}=t.props,{modelMatrix:o}=this.props;return this.state.tileset.isTileVisible(n,e,o?new F(o):null)}};Go.defaultProps=rM;Go.layerName="TileLayer";var Wo=Go;import{createGeoPoint as zM}from"@mapconductor/js-sdk-core";import"@mapconductor/js-sdk-core";import{AbstractMarkerController as qM,LocalTileServer as Am,MARKER_HIT_RADIUS_MOUSE_PX as $M,MARKER_HIT_RADIUS_TOUCH_PX as ZM,MarkerManager as HM,MarkerTileRenderer as XM,MarkerTilingOptions as KM,RasterLayerSource as JM,createDefaultIcon as QM,createRasterLayerState as tS,markerHitShape as eS,pickMarkerHit as iS,preferMarkerHit as nS,tilePixelRatio as oS}from"@mapconductor/js-sdk-core";import{parseTilePixelRatio as rS,tilePixelRatioSuffix as sS}from"@mapconductor/js-sdk-core";import{AbstractMarkerOverlayRenderer as hS,MarkerDrawOrderView as uS}from"@mapconductor/js-sdk-core";import{LocalTileServer as pS,RasterLayerController as gS,RasterLayerManager as mS,TileScheme as yS,POLYGON_TILE_LAYER_ID as xS,POLYLINE_TILE_LAYER_ID as vS,CIRCLE_TILE_LAYER_ID as _S}from"@mapconductor/js-sdk-core";import{AbstractCircleOverlayRenderer as SS,AbstractGroundImageOverlayRenderer as ES,AbstractPolygonOverlayRenderer as TS,AbstractPolylineOverlayRenderer as LS,CircleController as AS,CircleManager as IS,GroundImageController as OS,GroundImageManager as RS,PolygonController as kS,PolygonManager as DS,PolylineController as zS,PolylineManager as NS,buildUnwrappedPolygonRings as BS,buildUnwrappedPolylinePath as jS,circleToRing as FS}from"@mapconductor/js-sdk-core";var Om=class Rm extends _M{constructor(t=vM.DEFAULT_ZOOM0_ALTITUDE){super(t,Rm.DECKGL_TO_GOOGLE_ZOOM_OFFSET)}};Om.DECKGL_TO_GOOGLE_ZOOM_OFFSET=1;var Ws=Om,Je=new Ws,PM=1.83,km=-.9,Gs=60;function wM(i){return Math.round(i)}function Dm(i,t,e){let n=e*Math.PI/180;return Je.zoomLevelToAltitude({zoomLevel:i,latitude:t,tilt:0})*Math.cos(n)*Math.tan(n)*PM}function Zl(i){let t=xM(i.bearing);if(i.tilt>=0)return{longitude:i.position.longitude,latitude:i.position.latitude,zoom:Je.toNativeZoom(wM(i.zoom),i.position.latitude),bearing:t,pitch:i.tilt};let e=Math.min(Math.abs(i.tilt),Gs),n=Je.toNativeZoom(i.zoom,i.position.latitude),o=Im({origin:i.position,distance:Dm(n,i.position.latitude,e),heading:t}),r=i.zoom+km*(e/Gs);return{longitude:o.longitude,latitude:o.latitude,zoom:Je.toNativeZoom(r,o.latitude),bearing:t,pitch:e}}function bM({longitude:i,latitude:t,zoom:e,bearing:n,pitch:o,logicalTiltHint:r=null}){let s=Math.min(Math.abs(o),Gs);if(r!=null&&r<0&&s>0){let a=Sm({latitude:t,longitude:i}),l=Je.toUnifiedZoom(e,t)-km*(s/Gs),f=Je.toNativeZoom(l,t),h=Im({origin:a,distance:Dm(f,t,s),heading:n+180});return Em({position:h,zoom:l,bearing:Mm(n),tilt:-s})}return Em({position:Sm({latitude:t,longitude:i}),zoom:Je.toUnifiedZoom(e,t),bearing:Mm(n),tilt:o})}var MM=class extends CM{constructor(i){super(i)}},SM=140,EM=40,TM=class extends gM{constructor(i,t,e,n,o,r,s,a=null){super(),this.holder=i,this.markerController=t,this.circleController=e,this.polylineController=n,this.polygonController=o,this.groundImageController=r,this.rasterLayerController=s,this.markerEventController=null,this.pendingMarkerListeners=new Map,this.zoomConverter=new Ws,this.destroyed=!1,this.moving=!1,this.idleTimer=null,this.cameraPaddings=null,this.map=i.map,this.logicalTiltHint=a,this.registerOverlayController(this.markerController),this.registerOverlayController(this.circleController),this.registerOverlayController(this.polylineController),this.registerOverlayController(this.polygonController),this.registerOverlayController(this.groundImageController),this.registerOverlayController(this.rasterLayerController),this.polygonController.tiler=new cM,this.polygonController.tiler.onTemplate=async(c,l)=>{c?await this.rasterLayerController.upsert(fM(c,l)):await this.rasterLayerController.removeById(lM)},this.polylineController.tiler&&(this.polylineController.tiler.onTemplate=async(c,l)=>{c?await this.rasterLayerController.upsert(uM(c,l)):await this.rasterLayerController.removeById(hM)}),this.circleController.tiler&&(this.circleController.tiler.onTemplate=async(c,l)=>{c?await this.rasterLayerController.upsert(pM(c,l)):await this.rasterLayerController.removeById(dM)}),t.onRasterLayerUpdate=async c=>{c?await s.updateInternal(c):await s.removeInternal("mc-marker-tiles")},this.installListeners()}getMap(){return this.map}installListeners(){this.map.onViewStateChanged=(i,t)=>{this.markerController.renderer.followHeading();let e=this.getCameraPosition();this.moving||(this.moving=!0,this.notifyCameraMoveStart(e)),this.notifyCameraMove(e),this.scheduleIdle(t)},this.map.onClick=i=>{this.dispatchTap(this.holder.fromScreenOffsetSync({x:i.x,y:i.y}))},this.map.onLongClick=i=>{this.emitMapLongClick(this.holder.fromScreenOffsetSync(i))}}scheduleIdle(i){this.idleTimer!=null&&clearTimeout(this.idleTimer),this.idleTimer=setTimeout(()=>{this.idleTimer=null,this.moving=!1,!this.destroyed&&this.notifyCameraMoveEnd(this.getCameraPosition())},i?SM:EM)}notifyLoaded(){if(!this.destroyed){if(!this.markerEventController){this.markerEventController=new MM(this.markerController);for(let[i,t]of this.pendingMarkerListeners)this.applyMarkerListener(i,t);this.pendingMarkerListeners.clear()}this.notifyMapInitialized()}}setMarkerListener(i,t){this.markerEventController?this.applyMarkerListener(i,t):this.pendingMarkerListeners.set(i,t)}applyMarkerListener(i,t){let e=this.markerEventController;if(e)switch(i){case"click":e.setClickListener(t);break;case"dragStart":e.setDragStartListener(t);break;case"drag":e.setDragListener(t);break;case"dragEnd":e.setDragEndListener(t);break;case"animateStart":e.setAnimateStartListener(t);break;case"animateEnd":e.setAnimateEndListener(t);break}}dispatchMarkerTap(i){let t=this.markerController.findWithZoom(i,this.map.getZoom(),this.markerEventController?.lastPointerType??"mouse");return t?.state.clickable?(this.markerController.dispatchClick(t.state),!0):!1}getCameraPosition(){let i=this.map.getViewState(),t=bM({longitude:i.longitude,latitude:i.latitude,zoom:i.zoom,bearing:i.bearing,pitch:i.pitch,logicalTiltHint:this.logicalTiltHint});return sM(t,this.cameraPaddings,this.verticalFov(),this.map.getSize()).copy({visibleRegion:this.getVisibleRegion()})}verticalFov(){return this.map.viewport.fovy}withPaddedCenter(i){let t=i.paddings??this.cameraPaddings;this.cameraPaddings=t;let e=i.tilt>=0?Math.round(i.zoom):i.zoom;return aM(i.copy({paddings:t}),this.verticalFov(),this.map.getSize(),e)}getVisibleRegion(){return mM(this.holder,this.map.getSize())}async moveCamera(i){return this.logicalTiltHint=i.tilt,this.map.setViewState(Zl(this.withPaddedCenter(i))),this.markerController.renderer.followHeading(),!0}async animateCamera(i,t){return this.logicalTiltHint=i.tilt,this.map.setViewState(Zl(this.withPaddedCenter(i)),{durationMillis:t>0?t:500}),!0}async fitBounds(i,t){let{southWest:e,northEast:n}=i;if(!e||!n)return!1;let{width:o,height:r}=this.map.getSize(),s=Math.max(0,Math.min(t,Math.floor(Math.min(o,r)/2)-1)),a=new st({width:o,height:r}).fitBounds([[e.longitude,e.latitude],[n.longitude,n.latitude]],{padding:s});return this.cameraPaddings=null,this.map.setViewState({longitude:a.longitude,latitude:a.latitude,zoom:a.zoom}),!0}applyUISettings(i){let t=i.rotateGesture||i.tiltGesture;this.map.setControllerOptions({dragPan:i.scrollGesture,scrollZoom:i.zoomGesture,doubleClickZoom:i.zoomGesture,touchZoom:i.zoomGesture,dragRotate:t,touchRotate:t,keyboard:i.scrollGesture||i.zoomGesture}),t&&(Cm.warnIfRequested(i.rotateGesture,"rotate","deck.gl","dragRotate handles bearing and pitch together, so rotation stays enabled while tilt is"),Cm.warnIfRequested(i.tiltGesture,"tilt","deck.gl","dragRotate handles bearing and pitch together, so tilt stays enabled while rotation is"))}setCameraRestriction(i){let t=yM(i)?null:i,e=t?.bounds?.southWest??null,n=t?.bounds?.northEast??null;this.map.setControllerOptions({maxBounds:e&&n?[[e.longitude,e.latitude],[n.longitude,n.latitude]]:null});let o=this.map.getViewState().latitude;this.map.setViewState({minZoom:t?.minZoom!=null?this.zoomConverter.toNativeZoom(t.minZoom,o):0,maxZoom:t?.maxZoom!=null?this.zoomConverter.toNativeZoom(t.maxZoom,o):20})}setOnMarkerClickListener(i){this.setMarkerListener("click",i)}setOnMarkerDragStart(i){this.setMarkerListener("dragStart",i)}setOnMarkerDrag(i){this.setMarkerListener("drag",i)}setOnMarkerDragEnd(i){this.setMarkerListener("dragEnd",i)}setOnMarkerAnimateStart(i){this.setMarkerListener("animateStart",i)}setOnMarkerAnimateEnd(i){this.setMarkerListener("animateEnd",i)}setMarkerAnimationOverlayHost(i){this.markerController.setMarkerAnimationOverlayHost(i)}async clearOverlays(){await this.clearOverlayControllers([this.markerController,this.circleController,this.polylineController,this.polygonController,this.groundImageController,this.rasterLayerController])}destroy(){super.destroy(),!this.destroyed&&(this.destroyed=!0,this.idleTimer!=null&&clearTimeout(this.idleTimer),this.idleTimer=null,this.markerEventController?.destroy(),this.clearOverlays().finally(()=>{this.markerController.destroy(),this.map.destroy()}))}},AM=class extends LM{constructor(i,t){super(),this.mapView=i,this.map=t}toScreenOffset(i){return this.map.project(i)}fromScreenOffsetSync(i){return this.map.unproject(i)}},NM=[0,0,0,255],Tm=new Map,Lm=i=>Math.max(0,Math.min(255,Math.round(i)));function Yo(i,t=NM){if(!i)return t;let e=i.trim(),n=Tm.get(e);if(n)return n;let r=BM(e)??jM(e)??FM(e)??t;return Tm.set(e,r),r}function BM(i){if(!i.startsWith("#"))return null;let t=i.slice(1),e=n=>parseInt(n.length===1?n+n:n,16);return t.length===3||t.length===4?[e(t[0]),e(t[1]),e(t[2]),t.length===4?e(t[3]):255]:t.length===6||t.length===8?[e(t.slice(0,2)),e(t.slice(2,4)),e(t.slice(4,6)),t.length===8?e(t.slice(6,8)):255]:null}function jM(i){let t=/^rgba?\(([^)]+)\)$/i.exec(i);if(!t)return null;let e=t[1].split(/[\s,/]+/).filter(Boolean);if(e.length<3)return null;let n=r=>Lm(r.endsWith("%")?parseFloat(r)/100*255:parseFloat(r)),o=e[3]==null?255:Lm((e[3].endsWith("%")?parseFloat(e[3])/100:parseFloat(e[3]))*255);return[n(e[0]),n(e[1]),n(e[2]),o]}function FM(i){if(typeof document>"u")return null;let t=document.createElement("canvas");t.width=1,t.height=1;let e=t.getContext("2d",{willReadFrequently:!0});if(!e||(e.clearRect(0,0,1,1),e.fillStyle="#000000",e.fillStyle=i,e.fillStyle==="#000000"&&i.toLowerCase()!=="black"&&i!=="#000000"))return null;e.fillRect(0,0,1,1);let[n,o,r,s]=e.getImageData(0,0,1,1).data;return[n,o,r,s]}var UM=(i,t)=>i+360*Math.round((t-i)/360);function VM(i){return i?.srcEvent?.defaultPrevented===!0}var Bt={baseMap:0,rasterLayer:250,groundImage:300,polygon:400,circle:420,polyline:440,marker:600},GM={dragPan:!0,dragRotate:!0,scrollZoom:!0,doubleClickZoom:!0,touchZoom:!0,touchRotate:!0,keyboard:!0,inertia:300,maxBounds:null},WM=class{constructor(){this.slots=new Map,this.seq=0,this.listener=null,this.flushScheduled=!1}setChangeListener(i){this.listener=i}set(i,t,e){let n=this.slots.get(i);this.slots.set(i,{layer:t,order:e,seq:n?.seq??this.seq++}),this.scheduleFlush()}remove(i){this.slots.delete(i)&&this.scheduleFlush()}get(i){return this.slots.get(i)?.layer}has(i){return this.slots.has(i)}layers(){return Array.from(this.slots.values()).sort((i,t)=>i.order-t.order||i.seq-t.seq).map(i=>i.layer).filter(i=>i!=null)}clear(){this.slots.clear(),this.scheduleFlush()}scheduleFlush(){this.flushScheduled||(this.flushScheduled=!0,queueMicrotask(()=>{this.flushScheduled=!1,this.listener?.(this.layers())}))}flushNow(){this.flushScheduled=!1,this.listener?.(this.layers())}},YM=class{constructor({container:i,initialViewState:t,controllerOptions:e,onLoad:n}){this.registry=new WM,this.destroyed=!1,this.onViewStateChanged=null,this.onClick=null,this.onLongClick=null,this.handleContextMenu=o=>{o.preventDefault();let r=this.container.getBoundingClientRect();this.onLongClick?.({x:o.clientX-r.left,y:o.clientY-r.top})},this.dragPan={isEnabled:()=>this.controllerOptions.dragPan,enable:()=>this.setControllerOptions({dragPan:!0}),disable:()=>this.setControllerOptions({dragPan:!1})},this.container=i,this.viewState={...t},this.controllerOptions={...GM,...e},this.deck=new Kc({parent:i,views:this.buildView(),viewState:this.viewState,layers:[],deviceProps:{createCanvasContext:{pixelSizeSource:"css-dpr"}},style:{position:"absolute",inset:"0"},onViewStateChange:({viewState:o,interactionState:r})=>{let s=o;this.viewState={longitude:s.longitude,latitude:s.latitude,zoom:s.zoom,bearing:s.bearing??0,pitch:s.pitch??0,minZoom:this.viewState.minZoom,maxZoom:this.viewState.maxZoom},this.applyViewState();let a=!!(r.isDragging||r.isPanning||r.isZooming||r.isRotating||r.inTransition);this.onViewStateChanged?.(this.viewState,a)},onClick:(o,r)=>{VM(r)||this.onClick?.(o)},onLoad:()=>n?.()}),this.registry.setChangeListener(o=>{this.destroyed||this.deck.setProps({layers:o})}),i.addEventListener("contextmenu",this.handleContextMenu)}getViewState(){return this.viewState}getZoom(){return this.viewState.zoom}setViewState(i,t){this.viewState={...this.viewState,...i},this.applyViewState(t)}applyViewState(i){this.destroyed||this.deck.setProps({viewState:i?{...this.viewState,transitionDuration:i.durationMillis,transitionInterpolator:new Ri}:this.viewState})}setControllerOptions(i){this.destroyed||(this.controllerOptions={...this.controllerOptions,...i},this.deck.setProps({views:this.buildView()}))}buildView(){return new Nn({id:"mc-map",repeat:!0,controller:{...this.controllerOptions}})}get viewport(){let i=this.deck.isInitialized?this.deck.getViewports()[0]:null;if(i instanceof st)return i;let{width:t,height:e}=this.getSize();return new st({...this.viewState,width:t,height:e})}getSize(){let i=this.deck.width||this.container.clientWidth||1,t=this.deck.height||this.container.clientHeight||1;return{width:i,height:t}}project(i){let t=this.viewport,e=UM(i.longitude,t.longitude),[n,o]=t.project([e,i.latitude]);return{x:n,y:o}}unproject(i){let[t,e]=this.viewport.unproject([i.x,i.y]);return zM({latitude:e,longitude:t})}getLayer(i){return this.registry.get(i)??void 0}getCanvas(){return this.deck.getCanvas()??this.container}destroy(){this.destroyed||(this.destroyed=!0,this.registry.setChangeListener(null),this.registry.clear(),this.container.removeEventListener("contextmenu",this.handleContextMenu),this.onViewStateChanged=null,this.onClick=null,this.onLongClick=null,this.deck.finalize())}},zm="mc-local-tile";function aS({routeId:i,tileSize:t,cacheKey:e,pixelRatio:n}){let o=`${zm}://${i}/${t}`,r=`{z}/{x}/{y}${sS(n)}.png`;return e?`${o}/${e}/${r}`:`${o}/${r}`}function cS(i){let t=rS(i.match(/(@\d+x)\.png$/)?.[1]);if(i.startsWith(`${zm}://`)){let n=new URL(i),o=n.pathname.split("/").filter(Boolean),r=Number(o[0]);return Number.isFinite(r)?{routeId:n.hostname,tileSize:r,cacheKey:o[1]??null,pixelRatio:t}:null}let e=i.match(/^\/?__tiles\/([^/]+)\/(\d+)(?:\/([^/]+))?\//);return e?{routeId:e[1],tileSize:Number(e[2]),cacheKey:e[3]??null,pixelRatio:t}:null}var lS=class extends qM{constructor(i,t=KM.Default){super({markerManager:HM.defaultManager(null,t.minMarkerCount),renderer:i}),this.tilingOptions=t,this.selected=null,this.zoomConverter=new Ws,this.tileRenderer=null,this.tileRouteId=null,this.tileVersion=0,this.tilePixelRatio=1,this.tileGeneration=0,this.onRasterLayerUpdate=null}getSelectedMarker(){return this.selected}async setSelectedMarker(i){if(!i){let t=this.selected;this.selected=null,t&&this.setDraggingState(t.state,!1);return}this.selected=i,this.setDraggingState(i.state,!0)}updateSelectedPosition(i){let t=this.selected;t?.marker&&(t.marker.position=i,this.renderer.redraw())}async update(i){this.isDragging(i)||await super.update(i)}find(i){return this.findWithZoom(i,this.renderer.holder.map.getZoom(),"mouse")}findWithZoom(i,t,e){if(!i)return null;let o=this.renderer.holder.toScreenOffset(i),r=e==="touch"?ZM:$M,s=this.findAtScreen(o,r);if(s?.exact)return s.item;let a=this.zoomConverter.toUnifiedZoom(t,i.latitude),c=this.tileRenderer?.findHit(i,r,a)??null,l=c?this.markerManager.getEntity(c.item.id):null;return nS(s,c&&l?{...c,item:l}:null)?.item??null}findAtScreen(i,t){let e=this.renderer.holder,n=this.markerManager.allEntities().filter(o=>o.marker?.visible);return iS(i,n,o=>{let r=o.marker,s=r.bitmapIcon??(o.state.icon??QM()).toBitmapIcon();return{anchorScreen:e.toScreenOffset(r.position),...eS(s)}},t)}shouldTile(i,t){return this.tilingOptions.enabled&&t>=this.tilingOptions.minMarkerCount&&!i.draggable&&i.getAnimation()==null}async onTiledMarkersChanged(){await this.syncTiledOverlay()}async syncTiledOverlay(){let i=++this.tileGeneration,t=this.markerManager.allEntities().filter(r=>r.tiling).map(r=>r.state);if(t.length===0){await this.removeTileOverlay();return}this.tileRouteId??(this.tileRouteId=`mc-deckgl-tile-${fS()}`);let e=Am.startServer();this.tilePixelRatio=oS();let n=new XM(t,256,this.tilingOptions.iconScaleCallback??void 0,1,!1,this.tilingOptions.declutterPx,this.tilePixelRatio);this.tileRenderer=n,this.tileVersion++,e.register(this.tileRouteId,n),await n.preloadIcons();let o=aS({routeId:this.tileRouteId,tileSize:256,cacheKey:String(this.tileVersion),pixelRatio:this.tilePixelRatio});i===this.tileGeneration&&await this.onRasterLayerUpdate?.(tS({id:"mc-marker-tiles",source:JM.UrlTemplate({template:o,tileSize:256})}))}async removeTileOverlay(){this.tileGeneration++,this.tileRouteId&&(Am.startServer().unregister(this.tileRouteId),this.tileRenderer=null,this.tileRouteId=null,await this.onRasterLayerUpdate?.(null))}async clear(){await super.clear(),this.renderer.clearEntries(),await this.removeTileOverlay()}destroy(){this.removeTileOverlay(),super.destroy()}};function fS(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID().slice(0,8):Math.random().toString(36).slice(2,10)}var ql="mc-markers",dS=class extends hS{constructor(i){super({holder:i}),this.markerLayer={layerId:ql},this.entries=new Map,this.redrawScheduled=!1,this.drawOrder=new uS,this.supportsAnimationOverlay=!0}async onAdd(i){return i.map(({state:t,bitmapIcon:e})=>{let n={id:t.id,position:t.position,bitmapIcon:e,zIndex:t.zIndex??0,visible:!0};return this.entries.set(t.id,n),n})}async onChange(i){return i.map(({current:t,prev:e,bitmapIcon:n})=>{let o=e.marker;return o?(o.position=t.state.position,o.bitmapIcon=n,o.zIndex=t.state.zIndex??0,this.entries.set(o.id,o),o):null})}async onRemove(i){for(let t of i)t.marker&&this.entries.delete(t.marker.id);this.redraw()}async onPostProcess(){this.redraw()}setMarkerPosition(i,t){i.marker&&(i.marker.position=t,this.redraw())}setMarkerVisible(i,t){i.marker&&(i.marker.visible=t,this.redraw())}followHeading(){let{bearing:i,longitude:t}=this.holder.map.getViewState();this.drawOrder.update(i,t)&&this.redraw()}allEntries(){return Array.from(this.entries.values())}clearEntries(){this.entries.clear(),this.redraw()}redraw(){this.redrawScheduled||(this.redrawScheduled=!0,queueMicrotask(()=>{this.redrawScheduled=!1,this.rebuild()}))}rebuild(){let i=this.allEntries().filter(t=>t.visible).sort((t,e)=>this.drawOrder.order(t.zIndex,t.position)-this.drawOrder.order(e.zIndex,e.position));this.holder.map.registry.set(ql,new Ze({id:ql,data:i,getPosition:t=>[t.position.longitude,t.position.latitude],getIcon:t=>{let{url:e,size:n,anchor:o}=t.bitmapIcon;return{id:`${e}@${n.width}x${n.height}`,url:e,width:n.width,height:n.height,anchorX:n.width*o.x,anchorY:n.height*o.y,mask:!1}},getSize:t=>t.bitmapIcon.size.height,sizeUnits:"pixels",sizeBasis:"height",billboard:!0,pickable:!1}),Bt.marker)}};async function PS(i){if(!i)return null;let t=i instanceof Uint8Array?i:new Uint8Array(i),e=new ArrayBuffer(t.byteLength);return new Uint8Array(e).set(t),createImageBitmap(new Blob([e],{type:"image/png"}),{premultiplyAlpha:"none"})}async function wS(i,t,e){let n=await fetch(i,{headers:t??void 0,signal:e});if(!n.ok)throw new Error(`Tile request failed: ${n.status}`);return createImageBitmap(await n.blob(),{premultiplyAlpha:"none"})}var bS=class{constructor(i){this.holder=i}async onAdd(i){return Promise.all(i.map(({state:t})=>t.visible?this.create(t):null))}async onChange(i){return Promise.all(i.map(async({current:t,prev:e})=>(this.holder.map.registry.remove(e.layer.layerId),t.state.visible?this.create(t.state):null)))}async onRemove(i){for(let t of i)this.holder.map.registry.remove(t.layer.layerId)}async onCameraChanged(i){}async onPostProcess(){}async create(i){let t=await this.resolveSource(i);if(!t)return null;let e={layerId:`mc-raster-${i.id}`},{template:n,tileSize:o,minZoom:r,maxZoom:s,local:a}=t,c=i.extraHeaders&&Object.keys(i.extraHeaders).length>0?i.extraHeaders:null;return this.holder.map.registry.set(e.layerId,new Wo({id:a?.cacheKey?`${e.layerId}-${a.cacheKey}`:e.layerId,data:a?[]:n,tileSize:o,minZoom:r??void 0,maxZoom:s??void 0,opacity:i.opacity,pickable:!1,getTileData:a||c?async({index:l,signal:f})=>{if(a){let u=pS.startServer(),d={x:l.x,y:l.y,z:l.z,pixelRatio:a.pixelRatio},p=u.handleFetchDataUrl(a.routeId,d);return p?CS(p):PS(await u.fetchTileOrThrow(a.routeId,d))}let h=n.replace(/\{z\}/g,String(l.z)).replace(/\{x\}/g,String(l.x)).replace(/\{y\}/g,String(l.y)).replace(/\{-y\}/g,String(2**l.z-l.y-1));return wS(h,c,f)}:null,renderSubLayers:l=>{let f=l.data;if(!f)return null;let[[h,u],[d,p]]=l.tile.boundingBox;return new $e({id:`${l.id}-bitmap`,image:f,bounds:[h,u,d,p],textureParameters:{minFilter:"linear",magFilter:"linear",mipmapFilter:"nearest"},pickable:!1})}}),i.id==="mc-marker-tiles"?Bt.marker-1:i.id===xS?Bt.polygon-10:i.id===_S?Bt.circle-10:i.id===vS?Bt.polyline-10:Bt.rasterLayer+Math.max(-9,Math.min(9,i.zIndex))),e}async resolveSource(i){let{source:t}=i;switch(t.type){case"UrlTemplate":{let e=cS(t.template);return{template:t.scheme===yS.TMS?t.template.replace(/\{y\}/g,"{-y}"):t.template,tileSize:t.tileSize??e?.tileSize??256,minZoom:t.minZoom??null,maxZoom:t.maxZoom??null,local:e}}case"ArcGisService":return{template:`${t.serviceUrl.replace(/\/+$/,"")}/tile/{z}/{y}/{x}`,tileSize:256,minZoom:null,maxZoom:null,local:null};case"TileJson":{let e=await fetch(t.url);if(!e.ok)throw new Error(`Failed to load TileJSON: ${e.status}`);let n=await e.json();if(!n.tiles?.[0])throw new Error("TileJSON does not contain a tile template");return{template:n.tiles[0],tileSize:256,minZoom:n.minzoom??null,maxZoom:n.maxzoom??null,local:null}}}}};function CS(i){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("Failed to decode local tile")),n.src=i})}var MS=class extends gS{get headerSupport(){return{provider:"deck.gl",extraHeaders:!0}}constructor(i){super({rasterLayerManager:new mS,renderer:i})}async composition(i){await this.add(i);for(let t of i)t.visible||this.rasterLayerManager.removeEntity(t.id)}async update(i){await super.update(i),i.visible||this.rasterLayerManager.removeEntity(i.id)}async updateInternal(i){await this.upsert(i)}async removeInternal(i){await this.removeById(i)}},Hl=i=>i.map(t=>[t.longitude,t.latitude]),US=class extends SS{async createCircle(i){let t={layerId:`mc-circle-${i.id}`};return this.apply(t,i),t}async updateCircleProperties({circle:i,current:t}){return this.apply(i,t.state),i}async removeCircle(i){this.holder.map.registry.remove(i.circle.layerId)}apply(i,t){let e=Hl(FS(t.center,t.radiusMeters,t.geodesic));this.holder.map.registry.set(i.layerId,new As({id:i.layerId,data:[{polygon:e}],getPolygon:n=>n.polygon,filled:!0,stroked:t.strokeWidth>0,getFillColor:Yo(t.fillColor,[0,0,0,0]),getLineColor:Yo(t.strokeColor),getLineWidth:t.strokeWidth,lineWidthUnits:"pixels",lineWidthMinPixels:t.strokeWidth>0?1:0,pickable:!1}),Bt.circle+Xl(t.zIndex??0))}},VS=class extends AS{constructor(i){super({circleManager:new IS,renderer:i})}},GS=class extends LS{async createPolyline(i){let t={layerId:`mc-polyline-${i.id}`};return this.apply(t,i),t}async updatePolylineProperties({polyline:i,current:t}){return this.apply(i,t.state),i}async removePolyline(i){this.holder.map.registry.remove(i.polyline.layerId)}apply(i,t){let e=Hl(jS(t.points,t.geodesic));this.holder.map.registry.set(i.layerId,new He({id:i.layerId,data:[{path:e}],getPath:n=>n.path,getColor:Yo(t.strokeColor),getWidth:t.strokeWidth,widthUnits:"pixels",widthMinPixels:1,capRounded:!0,jointRounded:!0,pickable:!1}),Bt.polyline+Xl(t.zIndex))}},WS=class extends zS{constructor(i){super({polylineManager:new NS,renderer:i})}},YS=class extends TS{async createPolygon(i){let t={layerId:`mc-polygon-${i.id}`};return this.apply(t,i),t}async updatePolygonProperties({polygon:i,current:t}){return this.apply(i,t.state),i}async removePolygon(i){this.holder.map.registry.remove(i.polygon.layerId)}apply(i,t){let{outerRings:e,holeRings:n}=BS(t.points,t.holes,t.geodesic),o=[...e,...n].map(Hl);this.holder.map.registry.set(i.layerId,new As({id:i.layerId,data:o.length>0?[{polygon:o}]:[],getPolygon:r=>r.polygon,filled:!0,stroked:t.strokeWidth>0,getFillColor:Yo(t.fillColor,[0,0,0,0]),getLineColor:Yo(t.strokeColor),getLineWidth:t.strokeWidth,lineWidthUnits:"pixels",lineWidthMinPixels:t.strokeWidth>0?1:0,pickable:!1}),Bt.polygon+Xl(t.zIndex))}},qS=class extends kS{constructor(i){super({polygonManager:new DS,renderer:i})}},$S=class extends ES{async createGroundImage(i){if(!i.bounds.southWest||!i.bounds.northEast)return null;let t={layerId:`mc-ground-image-${i.id}`};return this.apply(t,i),t}async updateGroundImageProperties({groundImage:i,current:t}){return!t.state.bounds.southWest||!t.state.bounds.northEast?(this.holder.map.registry.remove(i.layerId),null):(this.apply(i,t.state),i)}async removeGroundImage(i){this.holder.map.registry.remove(i.groundImage.layerId)}apply(i,t){let{southWest:e,northEast:n}=t.bounds;!e||!n||this.holder.map.registry.set(i.layerId,new $e({id:i.layerId,image:t.imageUrl,bounds:[e.longitude,e.latitude,n.longitude,n.latitude],opacity:t.opacity,pickable:!1}),Bt.groundImage)}},ZS=class extends OS{constructor(i){super({groundImageManager:new RS,renderer:i})}};function Xl(i){return Math.max(-9,Math.min(9,i))}var $l="mc-basemap",Nm=class extends IM{async initialize(i){if(this.controller)return this.controller;let t=typeof i.container=="string"?document.getElementById(i.container):i.container;if(!t)throw new Error("Container element not found");getComputedStyle(t).position==="static"&&(t.style.position="relative");let e=new Ws,n=i.initCameraPosition,o=n?.position.latitude??0,r=i.restrictBounds,s=n?Zl(n):{longitude:0,latitude:0,zoom:e.toNativeZoom(0,0),bearing:0,pitch:0},a=!1,c=null,l=new YM({container:t,initialViewState:{...s,minZoom:i.minZoom!=null?e.toNativeZoom(i.minZoom,o):0,maxZoom:i.maxZoom!=null?e.toNativeZoom(i.maxZoom,o):20},controllerOptions:{...r?.southWest&&r.northEast?{maxBounds:[[r.southWest.longitude,r.southWest.latitude],[r.northEast.longitude,r.northEast.latitude]]}:{},...i.options},onLoad:()=>{a=!0,c?.()}});HS(l,i.mapDesignType,t);let f=new AM(t,l),h=new dS(f),u=new WS(new GS(f));u.tiler=new OM(i.polylineTilingOptions??RM.Default);let d=new VS(new US(f));d.tiler=new kM(i.circleTilingOptions??DM.Default);let p=new TM(f,new lS(h,i.markerTilingOptions),d,u,new qS(new YS(f)),new ZS(new $S(f)),new MS(new bS(f)),n?.tilt??null);return c=()=>p.notifyLoaded(),a&&p.notifyLoaded(),this.controller=p,p}destroy(){this.controller?.destroy(),this.controller=null}};function HS(i,t,e){if(e.style.backgroundColor=t.backgroundColor??"",!t.tileUrl){i.registry.remove($l);return}i.registry.set($l,new Wo({id:$l,data:t.tileUrl,tileSize:t.tileSize,minZoom:t.minZoom??void 0,maxZoom:t.maxZoom??void 0,pickable:!1,renderSubLayers:n=>{let o=n.data;if(!o)return null;let[[r,s],[a,c]]=n.tile.boundingBox;return new $e({id:`${n.id}-bitmap`,image:o,bounds:[r,s,a,c],pickable:!1})}}),Bt.baseMap)}import{MapViewElement as JS}from"@mapconductor/js-elements";import{registerCodec as XS}from"@mapconductor/js-elements/codec";var jm=new Map;for(let i of Object.values(Te))i instanceof Te&&jm.set(i.id,i);var Bm=i=>({id:i.id,tileUrl:i.tileUrl,tileSize:i.tileSize,minZoom:i.minZoom,maxZoom:i.maxZoom,backgroundColor:i.backgroundColor,attributionRules:i.attributionRules});XS({name:"DeckGLDesign",test:i=>i instanceof Te,encode:Bm,decode:i=>{let t=i,e=jm.get(t.id);return e&&(t.tileUrl===void 0||JSON.stringify(Bm(e))===JSON.stringify(t))?e:new Te(t)}});var Fm=new Error("DeckGLMapView destroyed before load"),Ys=class extends JS{disposeProvider=null;createdWith=null;recreateQueued=!1;createState(t){return new qs({id:t.stateId,mapDesignType:t.mapDesignType,cameraPosition:t.cameraPosition?KS(t.cameraPosition):void 0})}initializeMap(t,e,n){t.style.overflow="hidden",this.createdWith={designId:e.mapDesignType.id,minZoom:n.minZoom,maxZoom:n.maxZoom};let o=new Nm,r=!0;this.disposeProvider=()=>{r=!1,o.destroy()};let s={container:t,initCameraPosition:e.cameraPosition,mapDesignType:e.mapDesignType,maxZoom:n.maxZoom,minZoom:n.minZoom,restrictBounds:n.restrictBounds??void 0,markerTilingOptions:n.markerTilingOptions,polylineTilingOptions:n.polylineTilingOptions,circleTilingOptions:n.circleTilingOptions,options:n.options};return o.initialize(s).then(a=>a,a=>{throw r?a:Fm})}destroyMap(){this.disposeProvider?.(),this.disposeProvider=null,this.createdWith=null}isDestroyedBeforeLoad(t){return t===Fm}onControllerReady(){return this.recreateIfChanged(),()=>{}}queueLayout(){super.queueLayout(),this.recreateIfChanged()}applyParams(t){super.applyParams(t),this.recreateIfChanged()}recreateIfChanged(){let t=this.createdWith;!t||!this.controller||this.recreateQueued||t.designId===this.state.mapDesignType.id&&t.minZoom===this.params.minZoom&&t.maxZoom===this.params.maxZoom||(this.recreateQueued=!0,queueMicrotask(()=>{this.recreateQueued=!1;let e=this;!e.mounted||!this.isConnected||(e.unmount(),e.mount())}))}};customElements.get("mc-deckgl-map-view")||customElements.define("mc-deckgl-map-view",Ys);export{Te as DeckGLDesign,Ys as DeckGLMapViewElement};
