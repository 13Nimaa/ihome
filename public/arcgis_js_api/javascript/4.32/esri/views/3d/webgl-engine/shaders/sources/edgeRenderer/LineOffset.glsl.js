// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../../core/compilerUtils ../../../core/shaderLibrary/util/RgbaFloatEncoding.glsl ../../../core/shaderModules/FloatDrawUniform ../../../core/shaderModules/glsl ../../../core/shaderModules/Texture2DDrawUniform ./EdgeUtil.glsl ./UnpackAttributes.glsl ../../../../../webgl/NoParameters".split(" "),function(h,m,n,k,b,l,c,p,q){class r extends q.NoParameters{}h.LineOffset=function(d,e){d.include(p.UnpackAttributes,e);const {vertex:f,fragment:g}=d;c.usesSketchLogic(e.type)&&(d.varyings.add("vStrokeUV",
"vec2"),f.uniforms.add(new l.Texture2DDrawUniform("strokesTexture",a=>a.strokesTexture.texture),new k.FloatDrawUniform("strokesLog2Resolution",a=>Math.log2(a.strokesTexture.resolution)),new k.FloatDrawUniform("strokeVariants",a=>a.strokesTexture.variants)).code.add(b.glsl`void calculateStyleOutputsSketch(float lineLength, UnpackedAttributes unpackedAttributes) {
vec2 sidenessNorm = unpackedAttributes.sidenessNorm;
float lineIndex = clamp(ceil(log2(lineLength)), 0.0, strokesLog2Resolution);
vStrokeUV = vec2(exp2(lineIndex) * sidenessNorm.y, lineIndex * strokeVariants + variantStroke + 0.5) / vec2(textureSize(strokesTexture, 0));
vStrokeUV.x += variantOffset;
}`),d.fragment.include(n.RgbaFloatEncoding),g.uniforms.add(new l.Texture2DDrawUniform("strokesTexture",a=>a.strokesTexture.texture),new k.FloatDrawUniform("strokesNormalizationScale",a=>a.strokesTexture.normalizationScale)).code.add(b.glsl`float calculateLineOffsetSketch() {
float offsetNorm = rgbaTofloat(texture(strokesTexture, vStrokeUV));
return (offsetNorm - 0.5) * strokesNormalizationScale;
}
float calculateLinePressureSketch() {
return rgbaTofloat(texture(strokesTexture, vStrokeUV + vec2(0.0, 0.5)));
}`));switch(e.type){case c.EdgeType.Solid:f.code.add(b.glsl`void calculateStyleOutputs(UnpackedAttributes unpackedAttributes) {}`);g.code.add(b.glsl`float calculateLineOffset() {
return 0.0;
}
float calculateLinePressure() {
return 1.0;
}`);break;case c.EdgeType.Sketch:f.code.add(b.glsl`void calculateStyleOutputs(UnpackedAttributes unpackedAttributes)
{
calculateStyleOutputsSketch(vLineLengthPixels, unpackedAttributes);
}`);g.code.add(b.glsl`float calculateLineOffset() {
return calculateLineOffsetSketch();
}
float calculateLinePressure() {
return calculateLinePressureSketch();
}`);break;case c.EdgeType.Mixed:d.varyings.add("vType","float");f.code.add(b.glsl`void calculateStyleOutputs(UnpackedAttributes unpackedAttributes)
{
vType = unpackedAttributes.type;
if (unpackedAttributes.type <= 0.0) {
calculateStyleOutputsSketch(vLineLengthPixels, unpackedAttributes);
}
}`);g.code.add(b.glsl`float calculateLineOffset() {
if (vType <= 0.0) {
return calculateLineOffsetSketch();
}
else {
return 0.0;
}
}
float calculateLinePressure() {
if (vType <= 0.0) {
return calculateLinePressureSketch();
}
else {
return 1.0;
}
}`);break;case c.EdgeType.COUNT:break;default:m.neverReached(e.type)}};h.LineOffsetDrawParameters=r;Object.defineProperty(h,Symbol.toStringTag,{value:"Module"})});