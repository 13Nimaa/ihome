// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("require exports ../../core/shaderTechnique/ReloadableShaderModule ../../core/shaderTechnique/ShaderTechnique ../../../../../chunks/HighlightDownsample.glsl ../../../../webgl/renderState".split(" "),function(c,a,d,e,f,b){class g extends e.ShaderTechnique{constructor(h,k){super(h,k,new d.ReloadableShaderModule(f.HighlightDownsample,()=>new Promise((l,m)=>c(["../../shaders/HighlightDownsample.glsl"],l,m))))}initializePipeline(){return b.makePipelineState({colorWrite:b.defaultColorWrite})}}a.HighlightDownsampleTechnique=
g;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});