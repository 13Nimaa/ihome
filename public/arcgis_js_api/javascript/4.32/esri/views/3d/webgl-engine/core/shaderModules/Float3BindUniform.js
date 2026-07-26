// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../webgl/BindType","../../../../webgl/Uniform"],function(a,c,d){class e extends d.Uniform{constructor(b,f){super(b,"vec3",c.BindType.Bind,(g,h)=>g.setUniform3fv(b,f(h)))}}a.Float3BindUniform=e;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});