// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../webgl/BindType","../../../../webgl/Uniform"],function(a,c,d){class e extends d.Uniform{constructor(b,f){super(b,"float",c.BindType.Draw,(g,h,k)=>g.setUniform1f(b,f(h,k)))}}a.FloatDrawUniform=e;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});