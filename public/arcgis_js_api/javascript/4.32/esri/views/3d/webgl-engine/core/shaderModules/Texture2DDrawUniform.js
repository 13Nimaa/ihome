// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../webgl/BindType","../../../../webgl/Uniform"],function(a,c,d){class e extends d.Uniform{constructor(b,f){super(b,"sampler2D",c.BindType.Draw,(g,h,k)=>g.bindTexture(b,f(h,k)))}}a.Texture2DDrawUniform=e;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});