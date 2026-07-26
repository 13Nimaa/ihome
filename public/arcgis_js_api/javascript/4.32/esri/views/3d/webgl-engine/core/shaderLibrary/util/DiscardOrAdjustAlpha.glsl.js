// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../shaderModules/FloatDrawUniform ../../shaderModules/FloatPassUniform ../../shaderModules/glsl ../../../lib/basicInterfaces ../../../../../../webscene/support/AlphaCutoff".split(" "),function(e,h,k,f,c,l){function g(b,a,d){b=b.fragment;a=a.alphaDiscardMode;const m=a===c.AlphaDiscardMode.Blend;a!==c.AlphaDiscardMode.Mask&&a!==c.AlphaDiscardMode.MaskBlend||b.uniforms.add(d);b.code.add(f.glsl`
    void discardOrAdjustAlpha(inout vec4 color) {
      ${a===c.AlphaDiscardMode.Opaque?"color.a \x3d 1.0;":`if (color.a < ${m?f.glsl.float(l.alphaCutoff):"textureAlphaCutoff"}) {\n              discard;\n             } ${f.If(a===c.AlphaDiscardMode.Mask,"else { color.a \x3d 1.0; }")}`}
    }
  `)}e.DiscardOrAdjustAlphaDraw=function(b,a){g(b,a,new h.FloatDrawUniform("textureAlphaCutoff",d=>d.textureAlphaCutoff))};e.DiscardOrAdjustAlphaPass=function(b,a){g(b,a,new k.FloatPassUniform("textureAlphaCutoff",d=>d.textureAlphaCutoff))};Object.defineProperty(e,Symbol.toStringTag,{value:"Module"})});