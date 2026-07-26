// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/HighlightCellGridScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/HighlightReadBitmap.glsl ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/IntegerPassUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/ShaderBuilder".split(" "),function(c,f,g,h,k,l,m){function d(){const a=new m.ShaderBuilder;a.include(f.HighlightCellGridScreenSpacePass);a.include(g.HighlightReadBitmap);
const {fragment:e}=a;a.outputs.add("fragSingleHighlight","vec2",0);e.uniforms.add(new l.Texture2DPassUniform("highlightTexture",b=>b.highlightTexture),new k.IntegerPassUniform("highlightLevel",b=>b.highlightLevel));e.main.add(h.glsl`ivec2 iuv = ivec2(gl_FragCoord.xy);
vec2 inputTexel = texelFetch(highlightTexture, iuv, 0).rg;
uint bits = readLevelBits(inputTexel, highlightLevel);
bool hasHighlight = (bits & 1u) == 1u;
bool hasOccluded  = (bits & 2u) == 2u;
fragSingleHighlight = vec2(hasHighlight ? 1.0 : 0.0, hasOccluded ? 1.0 : 0.0);`);return a}const n=Object.freeze(Object.defineProperty({__proto__:null,build:d},Symbol.toStringTag,{value:"Module"}));c.HighlightToSingle=n;c.build=d});