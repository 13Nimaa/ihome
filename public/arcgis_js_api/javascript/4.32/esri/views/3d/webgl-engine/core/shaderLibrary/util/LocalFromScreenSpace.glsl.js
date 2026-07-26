// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../../core/libs/gl-matrix-2/math/mat4 ../../../../../../core/libs/gl-matrix-2/factories/mat4f64 ../../../../../../core/libs/gl-matrix-2/factories/vec3f64 ./CameraSpace.glsl ../../shaderModules/glsl ../../shaderModules/Matrix4PassUniform ../../../../../webgl/NoParameters".split(" "),function(b,c,e,f,g,h,k,l){class m extends l.NoParameters{constructor(){super(...arguments);this.localOrigin=f.zeros()}}b.LocalFromScreenSpacePassParameters=m;b.localFromScreenSpace=function(d){d.include(g.CameraSpace);
d.fragment.uniforms.add(new k.Matrix4PassUniform("inverseViewMatrix",(a,n)=>{a=c.translate(e.create(),n.camera.viewMatrix,a.localOrigin);return c.invertOrIdentity(a,a)})).code.add(h.glsl`vec4 reconstructLocalPosition(vec2 coord, float linearDepth) {
vec4 cameraSpace = vec4(reconstructPosition(coord, linearDepth), 1.0);
return inverseViewMatrix * cameraSpace;
}`)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});