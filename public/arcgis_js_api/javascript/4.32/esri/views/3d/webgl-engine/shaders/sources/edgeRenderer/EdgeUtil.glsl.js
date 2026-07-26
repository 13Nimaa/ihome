// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../collections/Component/Material/shader/ComponentData.glsl ../../../core/shaderLibrary/attributes/NormalAttribute.glsl ../../../core/shaderLibrary/util/DoublePrecision.glsl ../../../core/shaderLibrary/util/RgbaFloatEncoding.glsl ../../../core/shaderModules/Float3DrawUniform ../../../core/shaderModules/Float3PassUniform ../../../core/shaderModules/glsl ../../../core/shaderModules/Matrix3DrawUniform ../../../core/shaderModules/Matrix3PassUniform ../../../core/shaderModules/Matrix4BindUniform ../../../core/shaderModules/Texture2DDrawUniform ../../../lib/VertexAttribute".split(" "),
function(e,p,q,r,t,g,h,b,k,u,v,w,l){e.EdgeType=void 0;(function(a){a[a.Solid=0]="Solid";a[a.Sketch=1]="Sketch";a[a.Mixed=2]="Mixed";a[a.COUNT=3]="COUNT"})(e.EdgeType||(e.EdgeType={}));e.EdgeSilhouette=void 0;(function(a){a[a.REGULAR=0]="REGULAR";a[a.SILHOUETTE=1]="SILHOUETTE"})(e.EdgeSilhouette||(e.EdgeSilhouette={}));e.EdgeUtil=function(a,f){const d=a.vertex;d.include(t.RgbaFloatEncoding);a.include(q.NormalAttribute,f);const {silhouette:m,legacy:n,spherical:x}=f;d.uniforms.add(new w.Texture2DDrawUniform("componentDataTex",
c=>c.componentDataTexture));a.attributes.add(l.VertexAttribute.COMPONENTINDEX,"float");d.constants.add("lineWidthFractionFactor","float",8);d.constants.add("extensionLengthOffset","float",128);d.code.add(b.glsl`
    vec2 _componentTextureCoords(float componentIndex, float fieldOffset) {
      float fieldIndex = ${b.glsl.float(3)}  * componentIndex + fieldOffset;
      float texSize = float(textureSize(componentDataTex, 0).x);
      float colIndex = mod(fieldIndex, texSize);
      float rowIndex = floor(fieldIndex / texSize);

      return vec2(colIndex, rowIndex) + 0.5;
    }

    struct ComponentData {
      vec4 color;
      vec3 normal;
      vec3 normal2;
      float lineWidth;
      float extensionLength;
      float type;
      float verticalOffset;
    };

    ComponentData readComponentData() {
      vec2 colorIndex = _componentTextureCoords(componentIndex, ${b.glsl.float(0)});
      vec2 otherIndex = _componentTextureCoords(componentIndex, ${b.glsl.float(1)});
      vec2 verticalOffsetIndex = _componentTextureCoords(float(componentIndex), ${b.glsl.float(2)} );
      vec3 normal = normalModel();
      vec3 normal2 = ${m?b.glsl`decompressNormal(normal2Compressed)`:b.glsl`normal`};

      vec4 colorValue = texelFetch(componentDataTex, ivec2(colorIndex), 0);
      vec4 otherValue = texelFetch(componentDataTex, ivec2(otherIndex), 0);
      float verticalOffset = uninterpolatedRGBAToFloat(texelFetch(componentDataTex, ivec2(verticalOffsetIndex), 0)) * ${b.glsl.float(p.maxElevationOffset)};

      return ComponentData(
        vec4(colorValue.rgb, colorValue.a * otherValue.w), // otherValue.w stores separate opacity
        normal, normal2,
        otherValue.x * (255.0 / ${b.glsl.float(8)} ),
        otherValue.y * 255.0 - ${b.glsl.float(128)},
        -(otherValue.z * 255.0) + 0.5, // SOLID (=0/255) needs to be > 0.0, SKETCHY (=1/255) needs to be <= 0;
        verticalOffset
      );
    }
  `);n?d.code.add(b.glsl`vec3 _modelToWorldNormal(vec3 normal) {
return (model * vec4(normal, 0.0)).xyz;
}
vec3 _modelToViewNormal(vec3 normal) {
return (localView * model * vec4(normal, 0.0)).xyz;
}`):(d.uniforms.add(new k.Matrix3DrawUniform("transformNormalGlobalFromModel",c=>c.transformNormalGlobalFromModel)),d.code.add(b.glsl`vec3 _modelToWorldNormal(vec3 normal) {
return transformNormalGlobalFromModel * normal;
}`));m?(a.attributes.add(l.VertexAttribute.NORMAL2COMPRESSED,"vec2"),d.code.add(b.glsl`vec3 worldNormal(ComponentData data) {
return _modelToWorldNormal(normalize(data.normal + data.normal2));
}`)):d.code.add(b.glsl`vec3 worldNormal(ComponentData data) {
return _modelToWorldNormal(data.normal);
}`);n?d.code.add(b.glsl`void worldAndViewFromModelPosition(vec3 modelPos, float verticalOffset, out vec3 worldPos, out vec3 viewPos) {
worldPos = (model * vec4(modelPos, 1.0)).xyz;
viewPos = (localView * vec4(worldPos, 1.0)).xyz;
}`):(d.include(r.DoublePrecision,f),d.uniforms.add(new u.Matrix3PassUniform("transformViewFromCameraRelativeRS",c=>c.transformViewFromCameraRelativeRS),new k.Matrix3DrawUniform("transformWorldFromModelRS",c=>c.transformWorldFromModelRS),new g.Float3DrawUniform("transformWorldFromModelTL",c=>c.transformWorldFromModelTL),new g.Float3DrawUniform("transformWorldFromModelTH",c=>c.transformWorldFromModelTH),new h.Float3PassUniform("transformWorldFromViewTL",c=>c.transformWorldFromViewTL),new h.Float3PassUniform("transformWorldFromViewTH",
c=>c.transformWorldFromViewTH)),d.code.add(b.glsl`
      void worldAndViewFromModelPosition(vec3 modelPos, float verticalOffset, out vec3 worldPos, out vec3 viewPos) {
        vec3 rotatedModelPosition = transformWorldFromModelRS * modelPos;

        vec3 transformCameraRelativeFromModel = dpAdd(
          transformWorldFromModelTL,
          transformWorldFromModelTH,
          -transformWorldFromViewTL,
          -transformWorldFromViewTH
        );

        worldPos = transformCameraRelativeFromModel + rotatedModelPosition;

        if (verticalOffset != 0.0) {
          vec3 vUp = ${x?"normalize(transformWorldFromModelTL + rotatedModelPosition);":"vec3(0.0, 0.0, 1.0);"}
          worldPos += verticalOffset * vUp;
        }

        viewPos = transformViewFromCameraRelativeRS * worldPos;
      }
    `));d.uniforms.add(new v.Matrix4BindUniform("transformProjFromView",c=>c.camera.projectionMatrix)).code.add(b.glsl`vec4 projFromViewPosition(vec3 position) {
return transformProjFromView * vec4(position, 1.0);
}`);d.code.add(b.glsl`float calculateExtensionLength(float extensionLength, float lineLength) {
return extensionLength / (log2(max(1.0, 256.0 / lineLength)) * 0.2 + 1.0);
}`)};e.usesSketchLogic=function(a){return a===e.EdgeType.Sketch||a===e.EdgeType.Mixed};Object.defineProperty(e,Symbol.toStringTag,{value:"Module"})});