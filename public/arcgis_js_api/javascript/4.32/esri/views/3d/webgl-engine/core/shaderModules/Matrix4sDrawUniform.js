// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../webgl/BindType","../../../../webgl/Uniform"],function(a,c,d){class e extends d.Uniform{constructor(b,f,g){super(b,"mat4",c.BindType.Draw,(h,k,l,m)=>h.setUniformMatrix4fv(b,f(k,l,m)),g)}}a.Matrix4sDrawUniform=e;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});