import{c as a}from"./chunk-E52W3D63.js";import{a as h}from"./chunk-TLZ5BXQ2.js";import{a as s}from"./chunk-7D3UZVPC.js";import{a as r}from"./chunk-ZS7V4QV6.js";import{a as o}from"./chunk-3TB76LGV.js";import{a as c}from"./chunk-VLHUYQSL.js";import{b as n}from"./chunk-53K7ED6P.js";var i=class extends r{constructor(l,e){super(l,"ivec2",1,(v,d,u)=>v.setUniform2iv(l,e(d,u)))}};function V(t){let{vertex:l}=t;l.uniforms.add(new h("coverageTexture",e=>e.coverageTexture),new i("highlightRenderCellCount",e=>n(g,e.horizontalCellCount,e.verticalCellCount)),new i("highlightTextureResolution",({highlightTexture:e})=>n(g,e.descriptor.width,e.descriptor.height)),new s("highlightLevel",e=>e.highlightLevel)).constants.add("cellSize","int",a),t.varyings.add("sUV","vec2"),t.varyings.add("vOutlinePossible","float"),l.code.add(o`const ivec2 cellVertices[4] = ivec2[4](ivec2(0,0), ivec2(1,0), ivec2(0,1), ivec2(1,1));`),l.main.add(o`int cellIndex = gl_InstanceID;
int cellX = cellIndex % highlightRenderCellCount[0];
int cellY = (cellIndex - cellX) / highlightRenderCellCount[0];
ivec2 cellPos = ivec2(cellX, cellY);
uvec2 covTexel = texelFetch(coverageTexture, cellPos, 0).rg;
int channelIndex = (highlightLevel >> 2) & 3;
uint channelValue = covTexel[channelIndex];
int highlightIndex = (highlightLevel & 3) << 1;
bool covered = ((channelValue >> highlightIndex) & 1u) == 1u;
if (!covered) {
gl_Position = vec4(0.0);
return;
}
vOutlinePossible = (((channelValue >> highlightIndex) & 2u) == 2u) ? 1.0 : 0.0;
ivec2 iPosInCell = cellVertices[gl_VertexID];
vec2 sPos = vec2(cellPos * cellSize + iPosInCell * (cellSize));
vec2 vPos = sPos / vec2(highlightTextureResolution);
sUV = vPos;
gl_Position = vec4(2.0 * vPos - vec2(1.0), 0.0, 1.0);`)}var g=c();export{V as a};
