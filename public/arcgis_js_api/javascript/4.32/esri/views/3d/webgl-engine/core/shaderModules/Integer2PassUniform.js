// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../webgl/BindType","../../../../webgl/Uniform"],function(a,c,d){class e extends d.Uniform{constructor(b,f){super(b,"ivec2",c.BindType.Pass,(g,h,k)=>g.setUniform2iv(b,f(h,k)))}}a.Integer2PassUniform=e;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});