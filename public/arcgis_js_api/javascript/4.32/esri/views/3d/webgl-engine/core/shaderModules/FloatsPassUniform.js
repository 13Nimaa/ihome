// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../webgl/BindType","../../../../webgl/Uniform"],function(a,c,d){class e extends d.Uniform{constructor(b,f,g){super(b,"float",c.BindType.Pass,(h,k,l)=>h.setUniform1fv(b,f(k,l)),g)}}a.FloatsPassUniform=e;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});