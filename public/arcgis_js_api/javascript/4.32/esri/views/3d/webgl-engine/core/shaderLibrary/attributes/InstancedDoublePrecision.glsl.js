// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../../core/libs/gl-matrix-2/math/mat3 ../../../../../../core/libs/gl-matrix-2/factories/mat3f64 ../../../../../../core/libs/gl-matrix-2/factories/mat4f64 ../../../../../../chunks/vec32 ../../../../../../core/libs/gl-matrix-2/factories/vec3f64 ../ShaderOutput ../util/DoublePrecision.glsl ../util/View.glsl ../../shaderModules/Float3BindUniform ../../shaderModules/glsl ../../shaderModules/Matrix3PassUniform ../../shaderModules/Matrix4PassUniform ../../../lib/VertexAttribute ../../../../../webgl/doublePrecisionUtils ../../../../../webgl/NoParameters".split(" "),
function(k,r,t,l,m,u,v,w,x,n,e,y,z,g,p,A){class B extends A.NoParameters{constructor(){super(...arguments);this.modelTransformation=null}}const q=t.create(),h=u.create();k.InstancedDoublePassParameters=B;k.InstancedDoublePrecision=function(a,d){const f=d.hasModelTransformation,b=d.instancedDoublePrecision;f&&(a.vertex.uniforms.add(new z.Matrix4PassUniform("model",c=>c.modelTransformation??l.IDENTITY)),a.vertex.uniforms.add(new y.Matrix3PassUniform("normalLocalOriginFromModel",c=>{r.normalFromMat4(q,
c.modelTransformation??l.IDENTITY);return q})));d.instanced&&b&&(a.attributes.add(g.VertexAttribute.INSTANCEMODELORIGINHI,"vec3"),a.attributes.add(g.VertexAttribute.INSTANCEMODELORIGINLO,"vec3"),a.attributes.add(g.VertexAttribute.INSTANCEMODEL,"mat3"),a.attributes.add(g.VertexAttribute.INSTANCEMODELNORMAL,"mat3"));a=a.vertex;b&&(a.include(w.DoublePrecision,d),a.uniforms.add(new n.Float3BindUniform("viewOriginHi",c=>p.encodeDoubleHi(m.set(h,c.camera.viewInverseTransposeMatrix[3],c.camera.viewInverseTransposeMatrix[7],
c.camera.viewInverseTransposeMatrix[11]),h)),new n.Float3BindUniform("viewOriginLo",c=>p.encodeDoubleLo(m.set(h,c.camera.viewInverseTransposeMatrix[3],c.camera.viewInverseTransposeMatrix[7],c.camera.viewInverseTransposeMatrix[11]),h))));a.code.add(e.glsl`
    vec3 getVertexInLocalOriginSpace() {
      return ${f?b?"(model * vec4(instanceModel * localPosition().xyz, 1.0)).xyz":"(model * localPosition()).xyz":b?"instanceModel * localPosition().xyz":"localPosition().xyz"};
    }

    vec3 subtractOrigin(vec3 _pos) {
      ${b?e.glsl`
          // Negated inputs are intentionally the first two arguments. The other way around the obfuscation in dpAdd() stopped
          // working for macOS 14+ and iOS 17+.
          // Issue: https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/56280
          vec3 originDelta = dpAdd(-instanceModelOriginHi, -instanceModelOriginLo, viewOriginHi, viewOriginLo);
          return _pos - originDelta;`:"return vpos;"}
    }
    `);a.code.add(e.glsl`
    vec3 dpNormal(vec4 _normal) {
      return normalize(${f?b?"normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz)":"normalLocalOriginFromModel * _normal.xyz":b?"instanceModelNormal * _normal.xyz":"_normal.xyz"});
    }
    `);d.output===v.ShaderOutput.Normal&&(x.addViewNormal(a),a.code.add(e.glsl`
    vec3 dpNormalView(vec4 _normal) {
      return normalize((viewNormal * ${f?b?"vec4(normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz), 1.0)":"vec4(normalLocalOriginFromModel * _normal.xyz, 1.0)":b?"vec4(instanceModelNormal * _normal.xyz, 1.0)":"_normal"}).xyz);
    }
    `));d.hasVertexTangents&&a.code.add(e.glsl`
    vec4 dpTransformVertexTangent(vec4 _tangent) {
      ${f?b?"return vec4(normalLocalOriginFromModel * (instanceModelNormal * _tangent.xyz), _tangent.w);":"return vec4(normalLocalOriginFromModel * _tangent.xyz, _tangent.w);":b?"return vec4(instanceModelNormal * _tangent.xyz, _tangent.w);":"return _tangent;"}
    }`)};Object.defineProperty(k,Symbol.toStringTag,{value:"Module"})});