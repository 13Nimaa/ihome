// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../../core/libs/gl-matrix-2/factories/vec2f64 ../../../core/shaderLibrary/util/IsNaN.glsl ../../../core/shaderModules/Float2BindUniform ../../../core/shaderModules/glsl ../../../core/shaderModules/Matrix3PassUniform ../../../core/shaderModules/Matrix4BindUniform ../../../core/shaderModules/Matrix4PassUniform".split(" "),function(d,e,f,g,c,h,k,l){const m=e.fromValues(.5,-4E-4);d.AdjustProjectedPosition=function(a,n){a=a.vertex;a.include(f.IsNaN);a.constants.add("depthBias",
"vec2",m);a.uniforms.add(new g.Float2BindUniform("inverseViewport",b=>b.inverseViewport));n.legacy?(a.uniforms.add(new k.Matrix4BindUniform("proj",b=>b.camera.projectionMatrix)),a.code.add(c.glsl`vec2 calculateProjectedBiasXY(vec4 projPos, vec3 globalNormal) {
float offsetXY = depthBias.x;
vec4 projNormal = proj * localView * vec4(globalNormal, 0.0);
return offsetXY * projPos.w * 2.0 * inverseViewport * normalize(projNormal.xyz).xy;
}`)):(a.uniforms.add(new h.Matrix3PassUniform("transformNormalViewFromGlobal",b=>b.transformNormalViewFromGlobal),new l.Matrix4PassUniform("transformProjFromView",b=>b.transformProjFromView)),a.code.add(c.glsl`vec2 calculateProjectedBiasXY(vec4 projPos, vec3 globalNormal) {
float offsetXY = depthBias.x;
vec4 projNormal = transformProjFromView * vec4(transformNormalViewFromGlobal * globalNormal, 0.0);
return offsetXY * projPos.w * 2.0 * inverseViewport * normalize(projNormal.xyz).xy;
}`));a.code.add(c.glsl`float _calculateProjectedBiasZ(vec4 projPos) {
float offsetZ = depthBias.y;
return sqrt(max(projPos.z,0.0)) * offsetZ;
}
vec4 adjustProjectedPosition(vec4 projPos, vec3 worldNormal, float lineWidth) {
vec2 offsetXY = calculateProjectedBiasXY(projPos, worldNormal);
if (!isNaN(offsetXY.x) && !isNaN(offsetXY.y)) {
projPos.xy += offsetXY;
}
projPos.z += _calculateProjectedBiasZ(projPos);
return projPos;
}`)};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});