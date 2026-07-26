// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../core/libs/gl-matrix-2/math/mat4 ../../../../../core/libs/gl-matrix-2/factories/mat4f64 ../../../../../chunks/vec32 ../../../../../core/libs/gl-matrix-2/factories/vec3f64 ../shaderModules/Float3DrawUniform ../shaderModules/Float3PassUniform ../shaderModules/glsl ../../../../webgl/NoParameters".split(" "),function(h,y,z,e,k,f,n,q,A){function r(c,b,...a){b.hasSlicePlane?(c.uniforms.add(...a),c.code.add(B)):c.code.add("bool rejectBySlice(vec3 pos) { return false; }")}function t(c,
b,...a){r(c,b,...a);b.hasSlicePlane?c.code.add("\n    void discardBySlice(vec3 pos) {\n      if (sliceByPlane(pos)) {\n        discard;\n      }\n    }\n\n    vec4 applySliceOutline(vec4 color, vec3 pos) {\n      SliceFactors factors \x3d calculateSliceFactors(pos);\n\n      factors.front /\x3d 2.0 * fwidth(factors.front);\n      factors.side0 /\x3d 2.0 * fwidth(factors.side0);\n      factors.side1 /\x3d 2.0 * fwidth(factors.side1);\n      factors.side2 /\x3d 2.0 * fwidth(factors.side2);\n      factors.side3 /\x3d 2.0 * fwidth(factors.side3);\n\n      // return after calling fwidth, to avoid aliasing caused by discontinuities in the input to fwidth\n      if (sliceByFactors(factors)) {\n        return color;\n      }\n\n      float outlineFactor \x3d (1.0 - step(0.5, factors.front))\n        * (1.0 - step(0.5, factors.side0))\n        * (1.0 - step(0.5, factors.side1))\n        * (1.0 - step(0.5, factors.side2))\n        * (1.0 - step(0.5, factors.side3));\n\n      return mix(color, vec4(vec3(0.0), color.a), outlineFactor * 0.3);\n    }\n\n    vec4 applySlice(vec4 color, vec3 pos) {\n      return sliceEnabled() ? applySliceOutline(color, pos) : color;\n    }\n  "):
c.code.add(q.glsl`void discardBySlice(vec3 pos) { }
vec4 applySlice(vec4 color, vec3 pos) { return color; }`)}function u(c,b,a){return c.instancedDoublePrecision?e.set(C,a.camera.viewInverseTransposeMatrix[3],a.camera.viewInverseTransposeMatrix[7],a.camera.viewInverseTransposeMatrix[11]):b.slicePlaneLocalOrigin}function v(c,b){return null!=c?e.subtract(m,b.origin,c):b.origin}function w(c,b,a){return c.hasSliceTranslatedView?null!=b?y.translate(D,a.camera.viewMatrix,b):a.camera.viewMatrix:null}function p(c,b,a){if(null==a.slicePlane)return k.ZEROS;
const d=u(c,b,a);b=v(d,a.slicePlane);c=w(c,d,a);return null!=c?e.transformMat4(m,b,c):b}function g(c,b,a,d){if(null==d||null==a.slicePlane)return k.ZEROS;const x=u(c,b,a);b=v(x,a.slicePlane);c=w(c,x,a);return null!=c?(e.add(l,d,b),e.transformMat4(m,b,c),e.transformMat4(l,l,c),e.subtract(l,l,m)):d}class E extends A.NoParameters{constructor(c){super();this.slicePlaneLocalOrigin=c}}const B=q.glsl`struct SliceFactors {
float front;
float side0;
float side1;
float side2;
float side3;
};
SliceFactors calculateSliceFactors(vec3 pos) {
vec3 rel = pos - slicePlaneOrigin;
vec3 slicePlaneNormal = -cross(slicePlaneBasis1, slicePlaneBasis2);
float slicePlaneW = -dot(slicePlaneNormal, slicePlaneOrigin);
float basis1Len2 = dot(slicePlaneBasis1, slicePlaneBasis1);
float basis2Len2 = dot(slicePlaneBasis2, slicePlaneBasis2);
float basis1Dot = dot(slicePlaneBasis1, rel);
float basis2Dot = dot(slicePlaneBasis2, rel);
return SliceFactors(
dot(slicePlaneNormal, pos) + slicePlaneW,
-basis1Dot - basis1Len2,
basis1Dot - basis1Len2,
-basis2Dot - basis2Len2,
basis2Dot - basis2Len2
);
}
bool sliceByFactors(SliceFactors factors) {
return factors.front < 0.0
&& factors.side0 < 0.0
&& factors.side1 < 0.0
&& factors.side2 < 0.0
&& factors.side3 < 0.0;
}
bool sliceEnabled() {
return dot(slicePlaneBasis1, slicePlaneBasis1) != 0.0;
}
bool sliceByPlane(vec3 pos) {
return sliceEnabled() && sliceByFactors(calculateSliceFactors(pos));
}
bool rejectBySlice(vec3 pos) {
return sliceByPlane(pos);
}`,C=k.create(),m=k.create(),l=k.create(),D=z.create();h.RejectBySlice=function(c,b){r(c,b,new f.Float3DrawUniform("slicePlaneOrigin",(a,d)=>p(b,a,d)),new f.Float3DrawUniform("slicePlaneBasis1",(a,d)=>g(b,a,d,d.slicePlane?.basis1)),new f.Float3DrawUniform("slicePlaneBasis2",(a,d)=>g(b,a,d,d.slicePlane?.basis2)))};h.SliceDraw=function(c,b){t(c,b,new f.Float3DrawUniform("slicePlaneOrigin",(a,d)=>p(b,a,d)),new f.Float3DrawUniform("slicePlaneBasis1",(a,d)=>g(b,a,d,d.slicePlane?.basis1)),new f.Float3DrawUniform("slicePlaneBasis2",
(a,d)=>g(b,a,d,d.slicePlane?.basis2)))};h.SlicePass=function(c,b){t(c,b,new n.Float3PassUniform("slicePlaneOrigin",(a,d)=>p(b,a,d)),new n.Float3PassUniform("slicePlaneBasis1",(a,d)=>g(b,a,d,d.slicePlane?.basis1)),new n.Float3PassUniform("slicePlaneBasis2",(a,d)=>g(b,a,d,d.slicePlane?.basis2)))};h.SlicePlaneParameters=E;Object.defineProperty(h,Symbol.toStringTag,{value:"Module"})});