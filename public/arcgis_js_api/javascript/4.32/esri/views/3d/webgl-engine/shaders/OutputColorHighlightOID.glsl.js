// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/shaderLibrary/ShaderOutput ../core/shaderLibrary/output/Emissions.glsl ../core/shaderLibrary/output/OutputHighlight.glsl ../core/shaderLibrary/util/ColorConversion.glsl ../core/shaderModules/glsl ../lib/OITPass ../../../../webscene/support/AlphaCutoff".split(" "),function(h,d,n,p,q,b,k,r){h.outputColorHighlightOID=function(c,a){c.include(p.OutputHighlight,a);c.include(n.Emissions,a);c.fragment.include(q.ColorConversion);const l=a.output===d.ShaderOutput.ObjectAndLayerIdColor,
e=d.isColorEmission(a.output),f=d.isColorOrColorEmission(a.output)&&a.oitPass===k.OITPass.ColorAlpha,m=d.isColorOrColorEmission(a.output)&&a.oitPass!==k.OITPass.ColorAlpha;a=a.discardInvisibleFragments;let g=0;(m||e||f)&&c.outputs.add("fragColor","vec4",g++);e&&c.outputs.add("fragEmission","vec4",g++);f&&c.outputs.add("fragAlpha","float",g++);c.fragment.code.add(b.glsl`
    void outputColorHighlightOID(vec4 finalColor, const in vec3 vWorldPosition) {
      ${b.If(l,"finalColor.a \x3d 1.0;")}

      ${b.If(a,`if (finalColor.a < ${b.glsl.float(r.alphaCutoff)}) { discard; }`)}

      finalColor = applySlice(finalColor, vWorldPosition);
      ${b.If(f,b.glsl`fragColor = premultiplyAlpha(finalColor);
             fragAlpha = finalColor.a;`)}
      ${b.If(m,"fragColor \x3d finalColor;")}
      ${b.If(e,"fragEmission \x3d finalColor.a * getEmissions();")}
      calculateOcclusionAndOutputHighlight();
      ${b.If(l,"outputObjectAndLayerIdColor();")}
    }
  `)};Object.defineProperty(h,Symbol.toStringTag,{value:"Module"})});