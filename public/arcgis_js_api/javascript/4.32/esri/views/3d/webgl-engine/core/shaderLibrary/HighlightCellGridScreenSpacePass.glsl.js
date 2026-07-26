// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../core/libs/gl-matrix-2/math/vec2 ../../../../../core/libs/gl-matrix-2/factories/vec2f64 ../shaderModules/glsl ../shaderModules/Integer2PassUniform ../shaderModules/IntegerPassUniform ../shaderModules/Texture2DPassUniform ../../../../../chunks/HighlightDownsample.glsl".split(" "),function(c,d,k,e,f,l,m,n){const g=k.create();c.HighlightCellGridScreenSpacePass=function(b){const {vertex:h}=b;h.uniforms.add(new m.Texture2DPassUniform("coverageTexture",a=>a.coverageTexture),
new f.Integer2PassUniform("highlightRenderCellCount",a=>d.set(g,a.horizontalCellCount,a.verticalCellCount)),new f.Integer2PassUniform("highlightTextureResolution",({highlightTexture:a})=>d.set(g,a.descriptor.width,a.descriptor.height)),new l.IntegerPassUniform("highlightLevel",a=>a.highlightLevel)).constants.add("cellSize","int",n.gridCellPixelSize);b.varyings.add("sUV","vec2");b.varyings.add("vOutlinePossible","float");h.code.add(e.glsl`const ivec2 cellVertices[4] = ivec2[4](ivec2(0,0), ivec2(1,0), ivec2(0,1), ivec2(1,1));`).main.add(e.glsl`int cellIndex = gl_InstanceID;
int cellX = cellIndex % highlightRenderCellCount[0];
int cellY = (cellIndex - cellX) / highlightRenderCellCount[0];
ivec2 cellPos = ivec2(cellX, cellY);
uvec2 covTexel = uvec2(texelFetch(coverageTexture, cellPos, 0).rg * 255.0);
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
gl_Position = vec4(2.0 * vPos - vec2(1.0), 0.0, 1.0);`)};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});