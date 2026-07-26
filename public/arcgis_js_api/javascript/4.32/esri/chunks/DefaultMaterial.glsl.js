// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ForwardLinearDepth.glsl ../views/3d/webgl-engine/core/shaderLibrary/Offset.glsl ../views/3d/webgl-engine/core/shaderLibrary/ShaderOutput ../views/3d/webgl-engine/core/shaderLibrary/Slice.glsl ../views/3d/webgl-engine/core/shaderLibrary/Transform.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/InstancedDoublePrecision.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/NormalAttribute.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/PositionAttribute.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/SymbolColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/TextureCoordinateAttribute.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/VertexColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/VertexNormal.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/VerticalOffset.glsl ../views/3d/webgl-engine/core/shaderLibrary/default/DefaultMaterialAuxiliaryPasses.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/ComputeNormalTexture.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/EvaluateAmbientOcclusion.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/EvaluateSceneLighting.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/MainLighting.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/Normals.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/PhysicallyBasedRendering.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/PhysicallyBasedRenderingParameters.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/ReadShadowMap.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/TerrainDepthTest.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/TextureTransformUV.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/VisualVariables.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/DiscardOrAdjustAlpha.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/MixExternalColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/View.glsl ../views/3d/webgl-engine/core/shaderModules/Float3PassUniform ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/3d/webgl-engine/lib/VertexAttribute ../views/3d/webgl-engine/shaders/OutputColorHighlightOID.glsl ../views/webgl/ShaderBuilder ../webscene/support/AlphaCutoff".split(" "),
function(t,F,G,H,I,J,K,h,L,M,N,O,P,Q,R,S,T,k,U,V,W,l,u,X,f,Y,Z,aa,m,v,ba,w,c,ca,da,ea,fa,ha){function x(b){const a=new fa.ShaderBuilder,{vertex:g,fragment:e,varyings:n}=a,{output:ia,normalType:p,offsetBackfaces:y,instancedColor:z,spherical:A,receiveShadows:ja,snowCover:q,pbrMode:B,textureAlphaPremultiplied:ka,instancedDoublePrecision:la,hasVertexColors:C,hasVertexTangents:D,hasColorTexture:E,hasNormalTexture:ma,hasNormalTextureTransform:na,hasColorTextureTransform:oa}=b;m.addProjViewLocalOrigin(g,
b);a.include(L.PositionAttribute);n.add("vpos","vec3");a.include(Y.VisualVariables,b);a.include(K.InstancedDoublePrecision,b);a.include(Q.VerticalOffset,b);a.include(f.colorTextureUV,b);if(!H.isColorOrColorEmission(ia))return a.include(R.DefaultMaterialAuxiliaryPasses,b),a;a.include(f.normalTextureUV,b);a.include(f.emissiveTextureUV,b);a.include(f.occlusionTextureUV,b);a.include(f.metallicRoughnessTextureUV,b);m.addCameraPosition(g,b);a.include(h.NormalAttribute,b);a.include(J.Transform,b);const r=
p===h.NormalType.Attribute||p===h.NormalType.Compressed;r&&y&&a.include(G.Offset);a.include(S.ComputeNormalTexture,b);a.include(P.VertexNormal,b);z&&a.attributes.add(da.VertexAttribute.INSTANCECOLOR,"vec4");n.add("vPositionLocal","vec3");a.include(N.TextureCoordinateAttribute,b);a.include(F.ForwardLinearDepth,b);a.include(M.SymbolColor,b);a.include(O.VertexColor,b);g.uniforms.add(new ba.Float4PassUniform("externalColor",d=>d.externalColor));n.add("vcolorExt","vec4");a.include(X.terrainDepthTest,b);
g.main.add(c.glsl`
    forwardNormalizedVertexColor();
    vcolorExt = externalColor;
    ${c.If(z,"vcolorExt *\x3d instanceColor * 0.003921568627451;")}
    vcolorExt *= vvColor();
    vcolorExt *= getSymbolColor();
    forwardColorMixMode();

    vpos = getVertexInLocalOriginSpace();
    vPositionLocal = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    ${c.If(r,"vNormalWorld \x3d dpNormal(vvLocalNormal(normalModel()));")}
    vpos = addVerticalOffset(vpos, localOrigin);
    ${c.If(D,"vTangent \x3d dpTransformVertexTangent(tangent);")}
    gl_Position = transformPosition(proj, view, vpos);
    ${c.If(r&&y,"gl_Position \x3d offsetBackfacingClipPosition(gl_Position, vpos, vNormalWorld, cameraPosition);")}

    forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
    forwardLinearDepth();
    forwardTextureCoordinates();
    forwardColorUV();
    forwardNormalUV();
    forwardEmissiveUV();
    forwardOcclusionUV();
    forwardMetallicRoughnessUV();

    if (vcolorExt.a < ${c.glsl.float(ha.alphaCutoff)}) {
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
    }
  `);a.include(k.EvaluateSceneLighting,b);a.include(T.EvaluateAmbientOcclusion,b);a.include(Z.DiscardOrAdjustAlphaPass,b);a.include(la?u.ReadShadowMapPass:u.ReadShadowMapDraw,b);a.fragment.include(I.SliceDraw,b);a.include(ea.outputColorHighlightOID,b);m.addCameraPosition(e,b);e.uniforms.add(g.uniforms.get("localOrigin"),new v.Float3PassUniform("ambient",d=>d.ambient),new v.Float3PassUniform("diffuse",d=>d.diffuse),new w.FloatPassUniform("opacity",d=>d.opacity),new w.FloatPassUniform("layerOpacity",
d=>d.layerOpacity));E&&e.uniforms.add(new ca.Texture2DPassUniform("tex",d=>d.texture));a.include(l.PhysicallyBasedRenderingParameters,b);a.include(W.PhysicallyBasedRendering,b);e.include(aa.MixExternalColor);a.include(V.Normals,b);k.addAmbientBoostFactor(e);k.addLightingGlobalFactor(e);U.addMainLightIntensity(e);e.main.add(c.glsl`
    discardBySlice(vpos);
    discardByTerrainDepth();
    ${E?c.glsl`
            vec4 texColor = texture(tex, ${oa?"colorUV":"vuv0"});
            ${c.If(ka,"texColor.rgb /\x3d texColor.a;")}
            discardOrAdjustAlpha(texColor);`:c.glsl`vec4 texColor = vec4(1.0);`}
    shadingParams.viewDirection = normalize(vpos - cameraPosition);
    ${p===h.NormalType.ScreenDerivative?c.glsl`vec3 normal = screenDerivativeNormal(vPositionLocal);`:c.glsl`shadingParams.normalView = vNormalWorld;
                vec3 normal = shadingNormal(shadingParams);`}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse() * getBakedOcclusion();

    vec3 posWorld = vpos + localOrigin;

      float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
      float shadow = ${ja?"max(lightingGlobalFactor * (1.0 - additionalAmbientScale), readShadowMap(vpos, linearDepth))":c.If(A,"lightingGlobalFactor * (1.0 - additionalAmbientScale)","0.0")};

    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(${c.If(C,"vColor.rgb *")} matColor, texColor.rgb, vcolorExt.rgb, int(colorMixMode));
    float opacity_ = layerOpacity * mixExternalOpacity(${c.If(C,"vColor.a * ")} opacity, texColor.a, vcolorExt.a, int(colorMixMode));
    ${ma?`mat3 tangentSpace = computeTangentSpace(${D?"normal":"normal, vpos, vuv0"});\n            vec3 shadingNormal = computeTextureNormal(tangentSpace, ${na?"normalUV":"vuv0"});`:"vec3 shadingNormal \x3d normal;"}
    vec3 normalGround = ${A?"normalize(posWorld);":"vec3(0.0, 0.0, 1.0);"}

    ${c.If(q,c.glsl`
          float snow = smoothstep(0.5, 0.55, dot(normal, normalGround));
          albedo = mix(albedo, vec3(1), snow);
          shadingNormal = mix(shadingNormal, normal, snow);
          ssao = mix(ssao, 1.0, snow);`)}

    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;

    ${B===l.PBRMode.Normal||B===l.PBRMode.Schematic?c.glsl`
            float additionalAmbientIrradiance = additionalAmbientIrradianceFactor * mainLightIntensity[2];
            ${c.If(q,c.glsl`mrr = mix(mrr, vec3(0.0, 1.0, 0.04), snow);`)}
            vec4 emission = ${q?"mix(getEmissions(), vec4(0.0), snow)":"getEmissions()"};
            vec3 shadedColor = evaluateSceneLightingPBR(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, shadingParams.viewDirection, normalGround, mrr, emission, additionalAmbientIrradiance);`:c.glsl`vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight);`}
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOID(finalColor, vpos);
  `);return a}const pa=Object.freeze(Object.defineProperty({__proto__:null,build:x},Symbol.toStringTag,{value:"Module"}));t.DefaultMaterial=pa;t.build=x});