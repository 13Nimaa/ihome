// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/shaderModules/FloatPassUniform","../../../core/shaderModules/glsl"],function(b,c,d){b.DistanceFalloff=function(a){a=a.vertex;a.uniforms.add(new c.FloatPassUniform("distanceFalloffFactor",e=>e.distanceFalloffFactor));a.code.add(d.glsl`float distanceBasedPerspectiveFactor(float distance) {
return clamp(sqrt(distanceFalloffFactor / distance), 0.0, 1.0);
}`)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});