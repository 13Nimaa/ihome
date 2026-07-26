// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("require exports ../../core/shaderTechnique/ReloadableShaderModule ../../core/shaderTechnique/ShaderTechnique ../../../../../chunks/Magnifier.glsl ../../../../webgl/renderState".split(" "),function(c,b,d,e,f,a){class g extends e.ShaderTechnique{constructor(h,k){super(h,k,new d.ReloadableShaderModule(f.Magnifier,()=>new Promise((l,m)=>c(["../../shaders/Magnifier.glsl"],l,m))))}initializePipeline(){return a.makePipelineState({blending:a.blendWithPremultipliedAlpha,depthTest:null,depthWrite:null,
colorWrite:a.defaultColorWrite})}}b.MagnifierTechnique=g;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});