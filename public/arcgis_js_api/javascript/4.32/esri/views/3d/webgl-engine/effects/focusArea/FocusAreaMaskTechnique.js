// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("require exports ../../core/shaderTechnique/ReloadableShaderModule ../../core/shaderTechnique/ShaderTechnique ../../../../../chunks/FocusAreaMask.glsl ../../../../webgl/enums ../../../../webgl/renderState".split(" "),function(c,a,d,e,f,g,b){class h extends e.ShaderTechnique{constructor(k,l){super(k,l,new d.ReloadableShaderModule(f.FocusAreaMask,()=>new Promise((m,n)=>c(["../../shaders/FocusAreaMask.glsl"],m,n))))}initializePipeline(){return b.makePipelineState({colorWrite:b.defaultColorWrite,
depthTest:{func:g.CompareFunction.LEQUAL}})}}a.FocusAreaMaskTechnique=h;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});