// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../../core/compilerUtils ../../../core/shaderModules/FloatDrawUniform ../../../core/shaderModules/glsl ./EdgeUtil.glsl ./UnpackAttributes.glsl".split(" "),function(f,k,g,b,a,l){f.LineAmplitude=function(h,c){const d=h.vertex;h.include(l.UnpackAttributes,c);switch(c.type){case a.EdgeType.Solid:d.code.add(b.glsl`float calculateLineAmplitude(UnpackedAttributes unpackedAttributes) {
return 0.0;
}`);break;case a.EdgeType.Sketch:d.uniforms.add(new g.FloatDrawUniform("strokesAmplitude",e=>e.strokesTexture.amplitude)).code.add(b.glsl`float calculateLineAmplitude(UnpackedAttributes unpackedAttributes) {
return strokesAmplitude;
}`);break;case a.EdgeType.Mixed:d.uniforms.add(new g.FloatDrawUniform("strokesAmplitude",e=>e.strokesTexture.amplitude)).code.add(b.glsl`float calculateLineAmplitude(UnpackedAttributes unpackedAttributes) {
float type = unpackedAttributes.type;
if (type <= 0.0) {
return strokesAmplitude;
}
return 0.0;
}`);break;case a.EdgeType.COUNT:break;default:k.neverReached(c.type)}};Object.defineProperty(f,Symbol.toStringTag,{value:"Module"})});