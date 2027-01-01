import{b as Fe}from"./chunk-F6JOFC46.js";import{a as ze}from"./chunk-E7L67THM.js";import{a as ee,b as ie,c as je}from"./chunk-KNO6R4L3.js";import{a as ye}from"./chunk-4GSEZ3LM.js";import{p as x,u as Le}from"./chunk-3L6EDKLO.js";import{a as M,g as C}from"./chunk-YCSTV2RV.js";import{o as B,p as w}from"./chunk-JK3L5DUH.js";import{a as Me}from"./chunk-BACOSTZU.js";import{a as q}from"./chunk-6IQ4PC4M.js";import{a as Y}from"./chunk-CZ7BFL73.js";import{a as Ie,g as Ee}from"./chunk-Y32C6C5G.js";import{b as Se}from"./chunk-KJVCCCPW.js";import{b as Ge,c as xe}from"./chunk-M4DPC6UI.js";import{a as F}from"./chunk-XW2TUNVX.js";import{a as Q}from"./chunk-V2KMZWAI.js";import{a as ve}from"./chunk-ARWYQ3SF.js";import{a as r,b as f}from"./chunk-3TB76LGV.js";import{p as be}from"./chunk-67YVG46W.js";import{a as fe}from"./chunk-VLHUYQSL.js";import{b as d,c as de,d as ue,n as $,t as ge,z as pe}from"./chunk-7YYF3UVW.js";import{a as p,c as G,f as y}from"./chunk-XIP5CAEV.js";import{b as k}from"./chunk-53K7ED6P.js";import{a as ce,h as me}from"./chunk-MLSISBOM.js";import{R as V,S as u}from"./chunk-CWSIIVP4.js";import{a as h}from"./chunk-BJBJFRYX.js";import{b as he,i as g}from"./chunk-HIZDTUJO.js";import{f as se}from"./chunk-3GD6RJRP.js";var v=class extends Le{constructor(){super(...arguments),this.consumes={required:["normals"]},this.produces="disabled"}get enabled(){return!this.destroying&&!this.destroyed&&this.produces===x.AMBIENT_ILLUMINATION}get _belowMaxElevation(){return(this.view.state.camera.relativeElevation??1/0)<5e5}get _useGlobalIllumination(){return this._belowMaxElevation&&this.view.stage.renderer.isFeatureEnabled(11)}get _useSSAO(){return this._belowMaxElevation&&this.view.stage.renderer.isFeatureEnabled(3)}_enable(){this.produces=x.AMBIENT_ILLUMINATION,this.requestRender(1)}_disable(){this.produces="disabled",this.requestRender(1)}};h([V()],v.prototype,"consumes",void 0),h([V()],v.prototype,"produces",void 0),v=h([u("esri.views.3d.webgl-engine.effects.AmbientIllumination")],v);var _=class extends C{constructor(){super(...arguments),this.shader=new M(Se,()=>import("./chunk-JSVLOATJ.js"))}initializePipeline(){return w({colorWrite:B})}};_=h([u("esri.views.3d.webgl-engine.effects.ssao.SSAOBlurTechnique")],_);var Be="eXKEvZaUc66cjIKElE1jlJ6MjJ6Ufkl+jn2fcXp5jBx7c6KEflSGiXuXeW6OWs+tfqZ2Yot2Y7Zzfo2BhniEj3xoiXuXj4eGZpqEaHKDWjSMe7palFlzc3BziYOGlFVzg6Zzg7CUY5JrjFF7eYJ4jIKEcyyEonSXe7qUfqZ7j3xofqZ2c4R5lFZ5Y0WUbppoe1l2cIh2ezyUho+BcHN2cG6DbpqJhqp2e1GcezhrdldzjFGUcyxjc3aRjDyEc1h7Sl17c6aMjH92pb6Mjpd4dnqBjMOEhqZleIOBYzB7gYx+fnqGjJuEkWlwnCx7fGl+c4hjfGyRe5qMlNOMfnqGhIWHc6OMi4GDc6aMfqZuc6aMzqJzlKZ+lJ6Me3qRfoFue0WUhoR5UraEa6qMkXiPjMOMlJOGe7JrUqKMjK6MeYRzdod+Sl17boiPc6qEeYBlcIh2c1WEe7GDiWCDa0WMjEmMdod+Y0WcdntzhmN8WjyMjKJjiXtzgYxYaGd+a89zlEV7e2GJfnd+lF1rcK5zc4p5cHuBhL6EcXp5eYB7fnh8iX6HjIKEeaxuiYOGc66RfG2Ja5hzjlGMjEmMe9OEgXuPfHyGhPeEdl6JY02McGuMfnqGhFiMa3WJfnx2l4hwcG1uhmN8c0WMc39og1GBbrCEjE2EZY+JcIh2cIuGhIWHe0mEhIVrc09+gY5+eYBlnCyMhGCDl3drfmmMgX15aGd+gYx+fnuRfnhzY1SMsluJfnd+hm98WtNrcIuGh4SEj0qPdkqOjFF7jNNjdnqBgaqUjMt7boeBhnZ4jDR7c5pze4GGjEFrhLqMjHyMc0mUhKZze4WEa117kWlwbpqJjHZ2eX2Bc09zeId+e0V7WlF7jHJ2l72BfId8l3eBgXyBe897jGl7c66cgW+Xc76EjKNbgaSEjGx4fId8jFFjgZB8cG6DhlFziZhrcIh2fH6HgUqBgXiPY8dahGFzjEmMhEFre2dxhoBzc5SGfleGe6alc7aUeYBlhKqUdlp+cH5za4OEczxza0Gcc4J2jHZ5iXuXjH2Jh5yRjH2JcFx+hImBjH+MpddCl3dreZeJjIt8ZW18bm1zjoSEeIOBlF9oh3N7hlqBY4+UeYFwhLJjeYFwaGd+gUqBYxiEYot2fqZ2ondzhL6EYyiEY02Ea0VjgZB8doaGjHxoc66cjEGEiXuXiXWMiZhreHx8frGMe75rY02Ec5pzfnhzlEp4a3VzjM+EhFFza3mUY7Zza1V5e2iMfGyRcziEhDyEkXZ2Y4OBnCx7g5t2eyBjgV6EhEFrcIh2dod+c4Z+nJ5zjm15jEmUeYxijJp7nL6clIpjhoR5WrZraGd+fnuRa6pzlIiMg6ZzfHx5foh+eX1ufnB5eX1ufnB5aJt7UqKMjIh+e3aBfm5lbYSBhGFze6J4c39oc0mUc4Z+e0V7fKFVe0WEdoaGY02Ec4Z+Y02EZYWBfH6HgU1+gY5+hIWUgW+XjJ57ebWRhFVScHuBfJ6PhBx7WqJzlM+Ujpd4gHZziX6HjHmEgZN+lJt5boiPe2GJgX+GjIGJgHZzeaxufnB5hF2JtdN7jJ57hp57hK6ElFVzg6ZzbmiEbndzhIWHe3uJfoFue3qRhJd2j3xoc65zlE1jc3p8lE1jhniEgXJ7e657vZaUc3qBh52BhIF4aHKDa9drgY5+c52GWqZzbpqJe8tjnM+UhIeMfo2BfGl+hG1zSmmMjKJjZVaGgX15c1lze0mEp4OHa3mUhIWHhDyclJ6MeYOJkXiPc0VzhFiMlKaEboSJa5Jze41re3qRhn+HZYWBe0mEc4p5fnORbox5lEp4hGFjhGGEjJuEc1WEhLZjeHeGa7KlfHx2hLaMeX1ugY5+hIWHhKGPjMN7c1WEho1zhoBzZYx7fnhzlJt5exyUhFFziXtzfmmMa6qMYyiEiXxweV12kZSMeWqXSl17fnhzxmmMrVGEe1mcc4p5eHeGjK6MgY5+doaGa6pzlGV7g1qBh4KHkXiPeW6OaKqafqZ2eXZ5e1V7jGd7boSJc3BzhJd2e0mcYot2h1RoY8dahK6EQmWEWjx7e1l2lL6UgXyBdnR4eU9zc0VreX1umqaBhld7fo2Bc6KEc5Z+hDyEcIeBWtNrfHyGe5qMhMuMe5qMhEGEbVVupcNzg3aHhIF4boeBe0mEdlptc39ofFl5Y8uUlJOGiYt2UmGEcyxjjGx4jFF7a657ZYWBnElzhp57iXtrgZN+tfOEhIOBjE2HgU1+e8tjjKNbiWCDhE15gUqBgYN7fnqGc66ce9d7iYSBj0qPcG6DnGGcT3eGa6qMZY+JlIiMl4hwc3aRdnqBlGV7eHJ2hLZjfnuRhDyEeX6MSk17g6Z+c6aUjHmEhIF4gXyBc76EZW18fGl+fkl+jCxrhoVwhDyUhIqGlL2DlI6EhJd2tdN7eYORhEGMa2Faa6pzc3Bzc4R5lIRznM+UY9eMhDycc5Z+c4p5c4iGY117pb6MgXuPrbJafnx2eYOJeXZ5e657hDyEcziElKZjfoB5eHeGj4WRhGGEe6KGeX1utTStc76EhFGJnCyMa5hzfH6HnNeceYB7hmN8gYuMhIVrczSMgYF8h3N7c5pza5hzjJqEYIRdgYuMlL2DeYRzhGGEeX1uhLaEc4iGeZ1zdl6JhrVteX6Me2iMfm5lWqJzSpqEa6pzdnmchHx2c6OMhNdrhoR5g3aHczxzeW52gV6Ejm15frGMc0Vzc4Z+l3drfniJe+9rWq5rlF1rhGGEhoVwe9OEfoh+e7pac09+c3qBY0lrhDycdnp2lJ6MiYOGhGCDc3aRlL2DlJt5doaGdnp2gYF8gWeOjF2Uc4R5c5Z+jEmMe7KEc4mEeYJ4dmyBe0mcgXiPbqJ7eYB7fmGGiYSJjICGlF1reZ2PnElzbpqJfH6Hc39oe4WEc5eJhK6EhqyJc3qBgZB8c09+hEmEaHKDhFGJc5SGiXWMUpaEa89zc6OMnCyMiXtrho+Be5qMc7KEjJ57dmN+hKGPjICGbmiEe7prdod+hGCDdnmchBx7eX6MkXZ2hGGEa657hm98jFFjY5JreYOJgY2EjHZ2a295Y3FajJ6Mc1J+YzB7e4WBjF2Uc4R5eV12gYxzg1qBeId+c9OUc5pzjFFjgY5+hFiMlIaPhoR5lIpjjIKBlNdSe7KEeX2BfrGMhIqGc65zjE2UhK6EklZ+QmWEeziMWqZza3VzdnR4foh+gYF8n3iJiZhrnKp7gYF8eId+lJ6Me1lrcIuGjKJjhmN8c66MjFF7a6prjJ6UnJ5zezyUfruRWlF7nI5zfHyGe657h4SEe8tjhBx7jFFjc09+c39ojICMeZeJeXt+YzRzjHZ2c0WEcIeBeXZ5onSXkVR+gYJ+eYFwdldzgYF7eX2BjJ6UiXuXlE1jh4SEe1mchLJjc4Z+hqZ7eXZ5bm1zlL6Ue5p7iWeGhKqUY5pzjKJjcIeBe8t7gXyBYIRdlEp4a3mGnK6EfmmMZpqEfFl5gYxzjKZuhGFjhoKGhHx2fnx2eXuMe3aBiWeGvbKMe6KGa5hzYzB7gZOBlGV7hmN8hqZlYot2Y117a6pzc6KEfId8foB5rctrfneJfJ6PcHN2hFiMc5pzjH92c0VzgY2EcElzdmCBlFVzg1GBc65zY4OBboeBcHiBeYJ4ewxzfHx5lIRzlEmEnLKEbk1zfJ6PhmN8eYBljBiEnMOEiXxwezyUcIeBe76EdsKEeX2BdnR4jGWUrXWMjGd7fkl+j4WRlEGMa5Jzho+BhDyEfnqMeXt+g3aHlE1jczClhNN7ZW18eHx8hGFjZW18iXWMjKJjhH57gYuMcIuGWjyMe4ZtjJuExmmMj4WRdntzi4GDhFFzYIRdnGGcjJp7Y0F7e4WEkbCGiX57fnSHa657a6prhBCMe3Z+SmmMjH92eHJ2hK6EY1FzexhrvbKMnI5za4OEfnd+eXuMhImBe897hLaMjN+EfG+BeIOBhF1+eZeJi4GDkXZ2eXKEgZ6Ejpd4c2GHa1V5e5KUfqZuhCx7jKp7lLZrg11+hHx2hFWUoot2nI5zgbh5mo9zvZaUe3qRbqKMfqZ2kbCGhFiM";var te=class extends Q{constructor(){super(...arguments),this.projScale=1}},D=class extends te{constructor(){super(...arguments),this.intensity=1}},ae=class extends Q{},H=class extends ae{constructor(){super(...arguments),this.blurSize=fe()}};var O=class extends C{constructor(){super(...arguments),this.shader=new M(xe,()=>import("./chunk-UTATLNLR.js"))}initializePipeline(){return w({colorWrite:B})}};O=h([u("esri.views.3d.webgl-engine.effects.ssao.SSAOTechnique")],O);var Ce=2,we=class extends v{constructor(e){super(e),this._enableTime=0,this._passParameters=new D,this._drawParameters=new H}initialize(){let e=Uint8Array.from(atob(Be),t=>t.charCodeAt(0)),i=new Ie(32);i.wrapMode=33071,i.pixelFormat=6407,i.wrapMode=10497,i.hasMipmap=!0,this._passParameters.noiseTexture=new Ee(this.renderingContext,i,e),this.addHandles(ce(()=>this._useSSAO,t=>{this._enableTime=0,t?this._enable():this._disable()},me))}destroy(){this._passParameters.noiseTexture=se(this._passParameters.noiseTexture)}render(e){let i=e.find(({name:Te})=>Te==="normals"),t=i?.getTexture(),a=i?.getTexture(be);if(!t||!a)return;let n=this.techniques.getCompiled(O),o=this.techniques.getCompiled(_);if(!n||!o){this._enableTime=performance.now(),this.requestRender(1);return}this._enableTime===0&&(this._enableTime=performance.now());let l=this.renderingContext,c=this.view.qualitySettings.fadeDuration,m=this.bindParameters,b=m.camera,Ze=b.relativeElevation,We=he((5e5-Ze)/2e5,0,1),re=c>0?Math.min(c,performance.now()-this._enableTime)/c:1,Xe=re*We;this._passParameters.normalTexture=t,this._passParameters.depthTexture=a,this._passParameters.projScale=1/b.computeScreenPixelSizeAtDistance(1),this._passParameters.intensity=4*Ne/Ge(b)**6*Xe;let E=b.fullViewport[2],L=b.fullViewport[3],N=this.fboCache.acquire(E,L,"ssao input",2);l.bindFramebuffer(N.fbo),l.setViewport(0,0,E,L),l.bindTechnique(n,m,this._passParameters,this._drawParameters),l.screen.draw();let z=Math.round(E/2),j=Math.round(L/2),K=this.fboCache.acquire(z,j,"ssao blur",0);l.bindFramebuffer(K.fbo),this._drawParameters.colorTexture=N.getTexture(),k(this._drawParameters.blurSize,0,2/L),l.bindTechnique(o,m,this._passParameters,this._drawParameters),l.setViewport(0,0,z,j),l.screen.draw(),N.release();let le=this.fboCache.acquire(z,j,x.AMBIENT_ILLUMINATION,0);return l.bindFramebuffer(le.fbo),l.setViewport(0,0,E,L),l.setClearColor(1,1,1,0),l.clear(16384),this._drawParameters.colorTexture=K.getTexture(),k(this._drawParameters.blurSize,2/E,0),l.bindTechnique(o,m,this._passParameters,this._drawParameters),l.setViewport(0,0,z,j),l.screen.draw(),l.setViewport4fv(b.fullViewport),K.release(),re<1&&this.requestRender(2),le}};we=h([u("esri.views.3d.webgl-engine.effects.ssao.SSAO")],we);var Ne=.5;function Ye(e,i){i.receiveAmbientOcclusion?(e.uniforms.add(new Y("ssaoTex",t=>t.ssao?.getTexture())),e.constants.add("blurSizePixelsInverse","float",1/Ce),e.code.add(r`float evaluateAmbientOcclusionInverse() {
vec2 ssaoTextureSizeInverse = 1.0 / vec2(textureSize(ssaoTex, 0));
return texture(ssaoTex, gl_FragCoord.xy * blurSizePixelsInverse * ssaoTextureSizeInverse).r;
}
float evaluateAmbientOcclusion() {
return 1.0 - evaluateAmbientOcclusionInverse();
}`)):e.code.add(r`float evaluateAmbientOcclusionInverse() { return 1.0; }
float evaluateAmbientOcclusion() { return 0.0; }`)}function qe(e,i){i.receiveGlobalIllumination?(e.uniforms.add(new q("hasGlobalIlluminationTexture",t=>t.globalIllumination!=null),new Y("globalIlluminationTexture",t=>t.globalIllumination?.getTexture())),e.constants.add("globalIlluminationEmissionNoiseThreshold","float",.01),e.code.add(r`vec3 readGlobalIlluminationOcclusionInverse() {
if (!hasGlobalIlluminationTexture) {
return vec3(1.0);
}
ivec2 texel = ivec2(gl_FragCoord.xy);
return vec3(texelFetch(globalIlluminationTexture, texel, 0).a);
}
vec3 readGlobalIlluminationOcclusion() {
return 1.0 - readGlobalIlluminationOcclusionInverse();
}
vec3 suppressBlackNoise(vec3 color) {
float peak = max(color.r, max(color.g, color.b));
if (peak <= globalIlluminationEmissionNoiseThreshold) {
return vec3(0.0);
}
float correctedPeak = (peak - globalIlluminationEmissionNoiseThreshold) / (1.0 - globalIlluminationEmissionNoiseThreshold);
return color * (correctedPeak / peak);
}
vec4 readGlobalIlluminationEmission() {
if (!hasGlobalIlluminationTexture) {
return vec4(0.0);
}
ivec2 texel = ivec2(gl_FragCoord.xy);
vec3 color = texelFetch(globalIlluminationTexture, texel, 0).rgb;
return vec4(suppressBlackNoise(color), 0.0);
}`)):e.code.add(r`vec3 readGlobalIlluminationOcclusionInverse() { return vec3(1.0); }
vec3 readGlobalIlluminationOcclusion() { return vec3(0.0); }
vec4 readGlobalIlluminationEmission() { return vec4(0.0); }`)}var s={create(){return[0,0,0,0,0,0,0,0,0]},copy(e,i){e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8]}};var Je=class{constructor(i=y()){this.intensity=i}},_e=class{constructor(i=y(),t=G(.57735,.57735,.57735)){this.intensity=i,this.direction=t}},R=class{constructor(i=y(),t=G(.57735,.57735,.57735),a=!0,n=1,o=1){this.intensity=i,this.direction=t,this.castShadows=a,this.specularStrength=n,this.environmentStrength=o}},A=class{constructor(){this.r=s.create(),this.g=s.create(),this.b=s.create()}clear(){this.r.fill(0),this.g.fill(0),this.b.fill(0)}};function De(e,i,t){t||=e,t.length=e.length;for(let a=0;a<e.length;a++)t[a]=e[a]*i[a];return t}function P(e,i,t){t.length=e.length;for(let a=0;a<e.length;a++)t[a]=e[a]*i;return t}function Z(e,i,t){t||=e,t.length=e.length;for(let a=0;a<e.length;a++)t[a]=e[a]+i[a];return t}function Ke(e,i){let t=e[0],a=e[1],n=e[2],o=i||s.create();return o[0]=W,o[1]=.4886025119*t,o[2]=.4886025119*n,o[3]=.4886025119*a,o[4]=1.09254843059*t*a,o[5]=1.09254843059*a*n,o[6]=.31539156525*(3*n*n-1),o[7]=1.09254843059*t*n,o[8]=.54627421529*(t*t-a*a),o}var W=.28209479177;function Ve(e,i){ge(Oe,e.direction),Ke(Oe,S),De(S,X),P(S,e.intensity[0],I),Z(i.r,I),P(S,e.intensity[1],I),Z(i.g,I),P(S,e.intensity[2],I),Z(i.b,I)}function He(e,i){i.r[0]+=W*X[0]*e.intensity[0]*4*Math.PI,i.g[0]+=W*X[0]*e.intensity[1]*4*Math.PI,i.b[0]+=W*X[0]*e.intensity[2]*4*Math.PI}function Re(e,i,t){t.clear(),de(i.intensity,0,0,0),ke(e)?He(e,t):Array.isArray(e)&&(d(i.direction,e[0].direction),d(i.intensity,e[0].intensity),i.specularStrength=e[0].specularStrength,i.environmentStrength=e[0].environmentStrength,i.castShadows=e[0].castShadows,Ve(e[2],t),He(e[1],t))}function ke(e){return!Array.isArray(e)}var S=s.create(),I=s.create(),Oe=p(),X=[3.141593,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];var U=class{constructor(){this.color=p(),this.intensity=1}},ne=class{constructor(){this.direction=p(),this.ambient=new U,this.diffuse=new U}},oe=.4,Ae=class{constructor(){this._legacy=new ne,this.globalFactor=.5,this.noonFactor=.5,this._sphericalHarmonics=new A,this._mainLight=new R(p(),G(1,0,0),!1)}get legacy(){return this._legacy}get sh(){return this._sphericalHarmonics}get mainLight(){return this._mainLight}set(i){Re(i,this._mainLight,this._sphericalHarmonics),this.updateLegacy()}updateLegacy(){d(this._legacy.direction,this._mainLight.direction);let i=1/Math.PI;this._legacy.ambient.color[0]=.282095*this._sphericalHarmonics.r[0]*i,this._legacy.ambient.color[1]=.282095*this._sphericalHarmonics.g[0]*i,this._legacy.ambient.color[2]=.282095*this._sphericalHarmonics.b[0]*i,$(this._legacy.diffuse.color,this._mainLight.intensity,i),d(T,this._legacy.diffuse.color),$(T,T,oe*this.globalFactor),ue(this._legacy.ambient.color,this._legacy.ambient.color,T)}copyFrom(i){s.copy(this._sphericalHarmonics.r,i.sh.r),s.copy(this._sphericalHarmonics.g,i.sh.g),s.copy(this._sphericalHarmonics.b,i.sh.b),d(this._mainLight.direction,i.mainLight.direction),d(this._mainLight.intensity,i.mainLight.intensity),this._mainLight.castShadows=i.mainLight.castShadows,this._mainLight.specularStrength=i.mainLight.specularStrength,this._mainLight.environmentStrength=i.mainLight.environmentStrength,this.globalFactor=i.globalFactor,this.noonFactor=i.noonFactor}lerpLighting(i,t,a){if(pe(this._mainLight.intensity,i.mainLight.intensity,t.mainLight.intensity,a),this._mainLight.environmentStrength=g(i.mainLight.environmentStrength,t.mainLight.environmentStrength,a),this._mainLight.specularStrength=g(i.mainLight.specularStrength,t.mainLight.specularStrength,a),d(this._mainLight.direction,t.mainLight.direction),this._mainLight.castShadows=t.mainLight.castShadows,this.globalFactor=g(i.globalFactor,t.globalFactor,a),this.noonFactor=g(i.noonFactor,t.noonFactor,a),i.sh.r.length===t.sh.r.length)for(let n=0;n<t.sh.r.length;n++)this._sphericalHarmonics.r[n]=g(i.sh.r[n],t.sh.r[n],a),this._sphericalHarmonics.g[n]=g(i.sh.g[n],t.sh.g[n],a),this._sphericalHarmonics.b[n]=g(i.sh.b[n],t.sh.b[n],a);else for(let n=0;n<t.sh.r.length;n++)this._sphericalHarmonics.r[n]=t.sh.r[n],this._sphericalHarmonics.g[n]=t.sh.g[n],this._sphericalHarmonics.b[n]=t.sh.b[n];this.updateLegacy()}},T=p();function Pe(e){e.code.add(r`float mapChannel(float x, vec2 p) {
if((x < p.x) && (p.x == 0.0) || !(x < p.x) && (p.x == 1.0)) {
return 0.0;
}
float result = (x < p.x) ? mix(0.0, p.y, x/p.x) : mix(p.y, 1.0, (x - p.x) / (1.0 - p.x) );
return max(result, 0.0);
}`),e.code.add(r`vec3 blackLevelSoftCompression(vec3 color, float averageAmbientRadiance) {
vec2 p = vec2(0.02, 0.0075) * averageAmbientRadiance;
return vec3(mapChannel(color.x, p), mapChannel(color.y, p), mapChannel(color.z, p));
}`)}function $e(e){e.constants.add("ambientBoostFactor","float",oe)}var Qe=new F("lightingGlobalFactor",e=>e.lighting.globalFactor);function qt(e,i){let{pbrMode:t,spherical:a,hasColorTexture:n,receiveGlobalIllumination:o}=i;e.include(ve),e.include(qe,i),e.include(Ye,i),t!==0&&e.include(Fe,i),e.include(ze,i),e.include(ye),e.include(Me,i);let l=!(t===2&&!n);l&&e.include(Pe),$e(e),e.uniforms.add(ee,Qe).code.add(r`
    float additionalDirectedAmbientLight(float lightAlignment) {
      return smoothstep(0.0, 1.0, clamp(lightAlignment * 2.5, 0.0, 1.0));
    }

    float additionalDirectedAmbientLight(vec3 vPosWorld) {
      float lightAlignment = dot(${a?r`normalize(vPosWorld)`:r`vec3(0.0, 0.0, 1.0)`}, mainLightDirection);
      return smoothstep(0.0, 1.0, clamp(lightAlignment * 2.5, 0.0, 1.0));
    }
  `),e.uniforms.add(ie).code.add(r`vec3 evaluateAdditionalLighting(float ambientOcclusion, vec3 vPosWorld) {
float additionalAmbientScale = additionalDirectedAmbientLight(vPosWorld);
return (1.0 - ambientOcclusion) * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor * mainLightIntensity;
}`);let c=o?"globalIlluminationOcclusion":"ssao";switch(e.constants.add("globalIlluminationDirectFactor","float",o?.55:0),e.constants.add("globalIlluminationAmbientFactor","float",o?.85:1),e.constants.add("mainLightIrradianceScale","float",o?.75:1),e.constants.add("ambientIrradianceScale","float",o?1.5:1),o&&(e.constants.add("globalIlluminationOcclusionBoost","float",1.2),e.constants.add("globalIlluminationEmissionBoost","float",2.25),e.constants.add("globalIlluminationEmissionCompressionWeight","float",.75),e.code.add(r`vec3 evaluateGlobalIlluminationOcclusion() {
return min(globalIlluminationOcclusionBoost * readGlobalIlluminationOcclusion(), 1.0);
}
vec3 evaluateGlobalIlluminationEmission(vec3 albedoLinear) {
vec3 emission = globalIlluminationEmissionBoost * (0.75 * albedoLinear + 0.25) * readGlobalIlluminationEmission().rgb;
vec3 compressedEmission = emission / (emission + 1.0);
return mix(emission, compressedEmission, globalIlluminationEmissionCompressionWeight);
}`)),t){case 0:case 4:case 3:e.include(je),e.code.add(r`
        vec3 evaluateSceneLighting(vec3 normal, vec3 albedo, float shadow, float ssao, vec3 additionalLight,
                                   vec3 viewDirection, vec3 upDirection) {
          ${f(o,r`vec3 globalIlluminationOcclusion = evaluateGlobalIlluminationOcclusion();`)}

          vec3 mainLighting = mainLightIrradianceScale * applyShading(normal, shadow);
          vec3 ambientLighting = ambientIrradianceScale * calculateAmbientIrradiance(normal) * (1.0 - ${c});
          vec3 albedoLinear = linearizeGamma(albedo);

          vec3 totalLight = mainLighting + ambientLighting + additionalLight;
          totalLight = min(totalLight, vec3(PI));
          vec3 linearColor = vec3((albedoLinear / PI) * totalLight);
          ${f(o,"linearColor += evaluateGlobalIlluminationEmission(albedoLinear);")}
          return delinearizeGamma(linearColor);
        }
      `);break;case 1:case 2:e.constants.add("groundReflectance","float",o?.35:.2),e.code.add(r`
        const float fillLightIntensity = 0.25;
        const float horizonLightDiffusion = 0.4;

        vec3 evaluateSceneLighting(vec3 normal, vec3 albedo, float shadow, float ssao, vec3 additionalLight,
                                   vec3 viewDirection, vec3 upDirection) {
          PBRShadingInfo inputs;
          calculatePBRInputs(inputs, normal, viewDirection, upDirection, albedo);
          ${f(o,"vec3 globalIlluminationOcclusion = evaluateGlobalIlluminationOcclusion();")}
      `),i.useFillLights?e.uniforms.add(new q("hasFillLights",m=>m.enableFillLights)):e.constants.add("hasFillLights","bool",!1),e.code.add(r`
        vec3 ambientDir = vec3(5.0 * upDirection[1] - upDirection[0] * upDirection[2], - 5.0 * upDirection[0] - upDirection[2] * upDirection[1], upDirection[1] * upDirection[1] + upDirection[0] * upDirection[0]);
        ambientDir = ambientDir != vec3(0.0) ? normalize(ambientDir) : normalize(vec3(5.0, -1.0, 0.0));

        inputs.NdotAmbDir = hasFillLights ? abs(dot(normal, ambientDir)) : 1.0;

        // Calculate the irradiance components: sun, fill lights and the sky.
        // Applying AO to both direct and ambient lighting enhances depth perception.
        // This is an artistic choice; physically, AO should only attenuate ambient lighting.
        vec3 directOcclusionFactor = mix(vec3(1.0), vec3(1.0 - ${c}), globalIlluminationDirectFactor);
        vec3 ambientOcclusionFactor = mix(vec3(1.0), vec3(1.0 - ${c}), globalIlluminationAmbientFactor);
        vec3 mainLightIrradianceComponent = mainLightIrradianceScale * inputs.NdotL * (1.0 - shadow) * mainLightIntensity * directOcclusionFactor;
        vec3 fillLightsIrradianceComponent = inputs.NdotAmbDir * mainLightIntensity * fillLightIntensity * directOcclusionFactor;
        // calculate ambient irradiance for localView and additionalLight for globalView
        vec3 ambientLightIrradianceComponent = ambientIrradianceScale * calculateAmbientIrradiance(normal) * ambientOcclusionFactor + additionalLight;

        // Assemble the overall irradiance of the sky that illuminates the surface
        inputs.skyIrradianceToSurface = ambientLightIrradianceComponent + mainLightIrradianceComponent + fillLightsIrradianceComponent ;
        // Assemble the overall irradiance of the ground that illuminates the surface. for this we use the simple model that changes only the sky irradiance by the groundReflectance
        inputs.groundIrradianceToSurface = groundReflectance * ambientLightIrradianceComponent + mainLightIrradianceComponent + fillLightsIrradianceComponent ;
      `),e.uniforms.add(new F("lightingSpecularStrength",m=>m.lighting.mainLight.specularStrength),new F("lightingEnvironmentStrength",m=>m.lighting.mainLight.environmentStrength)).code.add(r`
        vec3 horizonRingDir = inputs.RdotUP * upDirection - inputs.reflectedView;
        vec3 horizonRingH = normalize(horizonRingDir - viewDirection);
        inputs.NdotH_Horizon = dot(normal, horizonRingH);

        vec3 mainLightRadianceComponent = lightingSpecularStrength * normalDistribution(inputs.NdotH, inputs.roughness) * mainLightIntensity * (1.0 - shadow);
        vec3 horizonLightRadianceComponent = lightingEnvironmentStrength * normalDistribution(inputs.NdotH_Horizon, min(inputs.roughness + horizonLightDiffusion, 1.0)) * mainLightIntensity * fillLightIntensity;

        // calculateAmbientRadiance for localView and additionalLight for global view
        vec3 ambientLightRadianceComponent = lightingEnvironmentStrength * calculateAmbientRadiance() * (1.0 - ${c}) + additionalLight;
        float normalDirectionModifier = mix(1., min(mix(0.1, 2.0, (inputs.NdotUP + 1.) * 0.5), 1.0), clamp(inputs.roughness * 5.0, 0.0 , 1.0));

        // Assemble the overall radiance of the sky that illuminates the surface
        inputs.skyRadianceToSurface = (ambientLightRadianceComponent + horizonLightRadianceComponent) * normalDirectionModifier + mainLightRadianceComponent;

        // Assemble the overall radiance of the ground that illuminates the surface. for this we use the simple model that changes only the sky radiance by the groundReflectance
        inputs.groundRadianceToSurface = 0.5 * groundReflectance * (ambientLightRadianceComponent + horizonLightRadianceComponent) * normalDirectionModifier + mainLightRadianceComponent;

        // Calculate average ambient radiance - This is used in the gamut mapping process to determine the black level for compression
        inputs.averageAmbientRadiance = ambientLightIrradianceComponent[1] * (1.0 + groundReflectance);
      `),e.constants.add("additionalAmbientIrradianceFactor","float",.02),e.code.add(r`
        vec3 reflectedColorComponent = evaluateEnvironmentIllumination(inputs);
        float additionalAmbientIrradiance = additionalAmbientIrradianceFactor * mainLightIntensity[2];
        vec3 additionalMaterialReflectanceComponent = inputs.albedoLinear * additionalAmbientIrradiance;
        vec3 linearColor = reflectedColorComponent + additionalMaterialReflectanceComponent;

        ${f(o,"linearColor += evaluateGlobalIlluminationEmission(inputs.albedoLinear);")}

      ${l?"linearColor = blackLevelSoftCompression(linearColor, inputs.averageAmbientRadiance);":"linearColor = max(vec3(0.0), linearColor - 0.005 * inputs.averageAmbientRadiance);"}

        return delinearizeGamma(linearColor);
      }
    `);break;case 5:case 6:e.constants.add("terrainSpecularity","float",o?.35:.5),e.uniforms.add(ee,ie).code.add(r`
        const float roughnessTerrain = 0.5;

        vec3 evaluateSceneLighting(vec3 normal, vec3 albedo, float shadow, float ssao, vec3 additionalLight,
                                   vec3 viewDirection, vec3 upDirection) {
          PBRShadingInfo inputs;
          calculateSimplifiedInputs(inputs, normal, viewDirection, upDirection, albedo);

          ${f(o,"vec3 globalIlluminationOcclusion = evaluateGlobalIlluminationOcclusion();")}

          // Applying AO to both direct and ambient lighting enhances depth perception.
          // This is an artistic choice; physically, AO should only attenuate ambient lighting.
          vec3 directOcclusionFactor = mix(vec3(1.0), vec3(1.0 - ${c}), globalIlluminationDirectFactor);
          vec3 ambientOcclusionFactor = mix(vec3(1.0), vec3(1.0 - ${c}), globalIlluminationAmbientFactor);
          vec3 mainLightIrradianceComponent = mainLightIrradianceScale * (1.0 - shadow) * inputs.NdotL * mainLightIntensity * directOcclusionFactor;
          vec3 ambientLightIrradianceComponent = ambientIrradianceScale * calculateAmbientIrradiance(normal) * ambientOcclusionFactor + additionalLight;
          vec3 ambientSky = ambientLightIrradianceComponent + mainLightIrradianceComponent;

          vec3 indirectDiffuse = ((1.0 - inputs.NdotUP) * mainLightIrradianceComponent + (1.0 + inputs.NdotUP ) * ambientSky) * 0.5;
          vec3 diffuseColor = inputs.albedoLinear * (1.0 - inputs.f0) * indirectDiffuse / PI;

          vec3 mainLightRadianceComponent = normalDistribution(inputs.NdotH, roughnessTerrain) * mainLightIntensity;
          vec2 dfg = prefilteredDFGAnalytical(roughnessTerrain, inputs.NdotV);
          vec3 specularColor = inputs.f0 * dfg.x + inputs.f90 * dfg.y;
          vec3 specularComponent = terrainSpecularity * specularColor * mainLightRadianceComponent;

          vec3 linearColor = diffuseColor + specularComponent;

          ${f(o,"linearColor += evaluateGlobalIlluminationEmission(inputs.albedoLinear);")}

          return delinearizeGamma(linearColor);
        }
      `);break;case 7:e.code.add(r`vec3 evaluateSceneLighting(vec3 normal, vec3 albedo, float shadow, float ssao, vec3 additionalLight,
vec3 viewDirection, vec3 upDirection) {
return albedo;
}`)}}export{v as a,we as b,Ye as c,Je as d,_e as e,R as f,Ae as g,$e as h,Qe as i,qt as j};
