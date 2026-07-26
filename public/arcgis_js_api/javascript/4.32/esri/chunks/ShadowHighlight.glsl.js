// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/math/mat4 ../core/libs/gl-matrix-2/factories/mat4f64 ./vec32 ../core/libs/gl-matrix-2/factories/vec3f64 ../views/3d/webgl-engine/core/shaderLibrary/NormalFromDepth.glsl ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/ReadShadowMap.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/RgbaFloatEncoding.glsl ../views/3d/webgl-engine/core/shaderModules/Float3BindUniform ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Matrix4BindUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DBindUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/3d/webgl-engine/lib/ShadowMap ../views/3d/webgl-engine/shaders/ReadShadowMapConfiguration ../views/webgl/ShaderBuilder".split(" "),
function(f,g,c,h,r,t,u,v,w,x,y,d,k,z,e,A,l,B,C){function m(){const b=new C.ShaderBuilder;b.include(v.ReadShadowMapPass,D);b.include(u.ScreenSpacePass);b.include(t.NormalFromDepth);const n=b.fragment;n.include(w.RgbaFloatEncoding);n.uniforms.add(new e.Texture2DBindUniform("defaultDepthTex",a=>a.shadowMap.getSnapshot(l.SnapshotSlot.ExcludeHighlight)),new e.Texture2DBindUniform("highlightDepthTex",a=>a.shadowMap.getSnapshot(l.SnapshotSlot.Highlight)),new e.Texture2DBindUniform("depthMap",a=>a.depth?.attachment),
new A.Texture2DPassUniform("highlightTexture",a=>a.highlight),new y.Float4PassUniform("uColor",a=>a.shadowColor),new d.FloatPassUniform("opacity",a=>a.shadowOpacity),new d.FloatPassUniform("occludedOpacity",a=>a.occludedShadowOpacity),new d.FloatPassUniform("terminationFactor",a=>a.opacityElevation*a.dayNightTerminator),new x.Float3BindUniform("lightingMainDirectionView",({lighting:a,camera:E})=>h.normalize(p,h.transformMat4(p,a.mainLight.direction,E.viewInverseTransposeMatrix))),new z.Matrix4BindUniform("inverseViewMatrix",
({camera:a})=>g.invert(q,g.translate(q,a.viewMatrix,a.center)))).main.add(k.glsl`
    ivec2 highlightTextureSize = textureSize(highlightTexture, 0);
    ivec2 highlightIUV = ivec2(uv * vec2(highlightTextureSize));
    vec4 highlightInfo = texelFetch(highlightTexture, highlightIUV, 0);

    fragColor = vec4(0.0);

    // Calculate bit mask to check if pixel is highlit unoccluded at any level
    int ored =
         (int(highlightInfo.r*255.0) << 0)
       | (int(highlightInfo.g*255.0) << 8);
    bool visiblyHighlighted = ((ored & ~(ored >> 1)) & (1+4+16+64)) != 0;
    if (visiblyHighlighted) {
      return;
    }

    // 1.0 is the clear value of depthMap, which means nothing has been drawn there and we should discard
    float depth = depthFromTexture(depthMap, uv);
    if (depth >= 1.0 || depth <= 0.0) {
      return;
    }

    float currentPixelDepth = linearizeDepth(depth);
    vec4 currentPixelPos = vec4(reconstructPosition(gl_FragCoord.xy, currentPixelDepth), 1.0);
    vec4 worldSpacePos = inverseViewMatrix * currentPixelPos;

    mat4 shadowMatrix;
    float linearDepth = -currentPixelDepth;
    int i = chooseCascade(linearDepth, shadowMatrix);
    if (i >= numCascades) {
      return;
    }

    // vertex completely outside? -> no shadow
    vec3 lvpos = lightSpacePosition(worldSpacePos.xyz, shadowMatrix);
    if (lvpos.z >= 1.0 || lvpos.x < 0.0 || lvpos.x > 1.0 || lvpos.y < 0.0 || lvpos.y > 1.0) {
      return;
    }

    ivec2 texSize = textureSize(highlightDepthTex, 0);
    ivec2 uvShadow = ivec2(cascadeCoordinates(i, texSize, lvpos) * vec2(texSize));

    float depthHighlight = readShadowMapDepth(uvShadow, highlightDepthTex);
    bool shadowHighlight = depthHighlight < lvpos.z;
    if (!shadowHighlight) {
      return;
    }

    float depthDefault = readShadowMapDepth(uvShadow, defaultDepthTex);
    bool shadowDefault = depthDefault < lvpos.z;

    vec3 normal = normalFromDepth(depthMap, currentPixelPos.xyz, gl_FragCoord.xy, uv);
    bool shaded = dot(normal, lightingMainDirectionView) < ${k.glsl.float(.025)};

    float fragOpacity = (shadowDefault || shaded) ? occludedOpacity : opacity;
    fragColor = vec4(uColor.rgb, uColor.a * fragOpacity * terminationFactor);
  `);return b}const q=c.create(),p=r.create(),D=new B.ReadShadowMapConfiguration;c=Object.freeze(Object.defineProperty({__proto__:null,build:m},Symbol.toStringTag,{value:"Module"}));f.ShadowHighlight=c;f.build=m});