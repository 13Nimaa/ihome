// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("require exports ../../core/shaderTechnique/ReloadableShaderModule ../../core/shaderTechnique/ShaderTechnique ../../../../../chunks/HighlightApply.glsl ../../../../webgl/renderState".split(" "),function(c,b,d,e,f,a){class g extends e.ShaderTechnique{constructor(h,k){super(h,k,new d.ReloadableShaderModule(f.HighlightApply,()=>new Promise((l,m)=>c(["../../shaders/HighlightApply.glsl"],l,m))))}initializePipeline(){return a.makePipelineState({blending:a.premultipliedAlphaToPremultipliedAlpha,colorWrite:a.defaultColorWrite})}}
b.HighlightApplyTechnique=g;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});