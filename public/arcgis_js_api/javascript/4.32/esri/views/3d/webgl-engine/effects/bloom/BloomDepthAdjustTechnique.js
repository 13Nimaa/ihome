// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("require exports ../../core/shaderTechnique/ReloadableShaderModule ../../core/shaderTechnique/ShaderTechnique ../../../../../chunks/BloomDepthAdjust.glsl ../../../../webgl/renderState".split(" "),function(c,a,d,e,f,b){class g extends e.ShaderTechnique{constructor(h,k){super(h,k,new d.ReloadableShaderModule(f.BloomDepthAdjust,()=>new Promise((l,m)=>c(["./BloomDepthAdjust.glsl"],l,m))))}initializePipeline(){return b.makePipelineState({colorWrite:b.defaultColorWrite})}}a.BloomDepthAdjustTechnique=
g;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});