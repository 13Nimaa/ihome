/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{F as r,g as o,h as e,S as a}from"./Matrix4BindUniform.js";import{c as t}from"./mat3f64.js";import{c as i}from"./mat4f64.js";import{a as d}from"./vec3f64.js";import{g as s}from"./glsl.js";import{V as n}from"./VertexAttribute.js";import{D as m,M as l}from"./Matrix3DrawUniform.js";import{M as f}from"./Matrix4PassUniform.js";import{N as v}from"./NoParameters.js";import{b as c}from"./StencilUtils.js";function w(r){r.attributes.add(n.POSITION,"vec3"),r.vertex.code.add(s`vec3 positionModel() { return position; }`)}function F(a,t){a.include(w);const i=a.vertex;i.include(m,t),a.varyings.add("vPositionWorldCameraRelative","vec3"),a.varyings.add("vPosition_view","vec3"),i.uniforms.add(new r("transformWorldFromViewTH",(r=>r.transformWorldFromViewTH)),new r("transformWorldFromViewTL",(r=>r.transformWorldFromViewTL)),new o("transformViewFromCameraRelativeRS",(r=>r.transformViewFromCameraRelativeRS)),new f("transformProjFromView",(r=>r.transformProjFromView)),new l("transformWorldFromModelRS",(r=>r.transformWorldFromModelRS)),new e("transformWorldFromModelTH",(r=>r.transformWorldFromModelTH)),new e("transformWorldFromModelTL",(r=>r.transformWorldFromModelTL))),i.code.add(s`vec3 positionWorldCameraRelative() {
vec3 rotatedModelPosition = transformWorldFromModelRS * positionModel();
vec3 transform_CameraRelativeFromModel = dpAdd(
transformWorldFromModelTL,
transformWorldFromModelTH,
-transformWorldFromViewTL,
-transformWorldFromViewTH
);
return transform_CameraRelativeFromModel + rotatedModelPosition;
}`),i.code.add(s`
    void forwardPosition(float fOffset) {
      vPositionWorldCameraRelative = positionWorldCameraRelative();
      if (fOffset != 0.0) {
        vPositionWorldCameraRelative += fOffset * ${t.spherical?s`normalize(transformWorldFromViewTL + vPositionWorldCameraRelative)`:s`vec3(0.0, 0.0, 1.0)`};
      }

      vPosition_view = transformViewFromCameraRelativeRS * vPositionWorldCameraRelative;
      gl_Position = transformProjFromView * vec4(vPosition_view, 1.0);
    }
  `),a.fragment.uniforms.add(new r("transformWorldFromViewTL",(r=>r.transformWorldFromViewTL))),i.code.add(s`vec3 positionWorld() {
return transformWorldFromViewTL + vPositionWorldCameraRelative;
}`),a.fragment.code.add(s`vec3 positionWorld() {
return transformWorldFromViewTL + vPositionWorldCameraRelative;
}`)}class p extends v{constructor(){super(...arguments),this.transformWorldFromViewTH=d(),this.transformWorldFromViewTL=d(),this.transformViewFromCameraRelativeRS=t(),this.transformProjFromView=i()}}class u extends v{constructor(){super(...arguments),this.transformWorldFromModelRS=t(),this.transformWorldFromModelTH=d(),this.transformWorldFromModelTL=d()}}function W(r){r.varyings.add("linearDepth","float")}function h(r){r.vertex.uniforms.add(new c("nearFar",(r=>r.camera.nearFar)))}function V(r){r.vertex.code.add(s`float calculateLinearDepth(vec2 nearFar,float z) {
return (-z - nearFar[0]) / (nearFar[1] - nearFar[0]);
}`)}function C(r,o){const{vertex:e}=r;switch(o.output){case a.Color:case a.ColorEmission:if(o.receiveShadows)return W(r),void e.code.add(s`void forwardLinearDepth() { linearDepth = gl_Position.w; }`);break;case a.Shadow:case a.ShadowHighlight:case a.ShadowExcludeHighlight:case a.ViewshedShadow:return r.include(F,o),W(r),h(r),V(r),void e.code.add(s`void forwardLinearDepth() {
linearDepth = calculateLinearDepth(nearFar, vPosition_view.z);
}`)}e.code.add(s`void forwardLinearDepth() {}`)}function P(r){V(r),r.vertex.code.add(s`vec4 transformPositionWithDepth(mat4 proj, mat4 view, vec3 pos, vec2 nearFar, out float depth) {
vec4 eye = view * vec4(pos, 1.0);
depth = calculateLinearDepth(nearFar,eye.z);
return proj * eye;
}`),r.vertex.code.add(s`vec4 transformPosition(mat4 proj, mat4 view, vec3 pos) {
return proj * (view * vec4(pos, 1.0));
}`)}function R(r,o){o.hasVertexColors?(r.attributes.add(n.COLOR,"vec4"),r.varyings.add("vColor","vec4"),r.vertex.code.add(s`void forwardVertexColor() { vColor = color; }`),r.vertex.code.add(s`void forwardNormalizedVertexColor() { vColor = color * 0.003921568627451; }`)):r.vertex.code.add(s`void forwardVertexColor() {}
void forwardNormalizedVertexColor() {}`)}export{C as F,w as P,P as T,R as V,p as a,u as b,h as c,W as d,F as e};
