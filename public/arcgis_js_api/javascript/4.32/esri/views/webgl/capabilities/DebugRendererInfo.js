// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(a){a.loadDebugRendererInfo=function(b,d){const c=d.debugRendererInfo&&b.getExtension("WEBGL_debug_renderer_info");return c?{getUnmaskedRendererWebGL:()=>b.getParameter(c.UNMASKED_RENDERER_WEBGL)}:null};Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});