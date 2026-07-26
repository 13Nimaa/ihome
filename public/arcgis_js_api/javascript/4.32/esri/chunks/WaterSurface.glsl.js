// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ForwardLinearDepth.glsl ../views/3d/webgl-engine/core/shaderLibrary/ShaderOutput ../views/3d/webgl-engine/core/shaderLibrary/Slice.glsl ../views/3d/webgl-engine/core/shaderLibrary/Transform.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/ObjectAndLayerIdColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/output/OutputHighlight.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/EvaluateAmbientLighting.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/MainLighting.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/NormalUtils.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/PhysicallyBasedRenderingParameters.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/ReadShadowMap.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/TerrainDepthTest.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/Water.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/WaterDistortion.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/ColorConversion.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/View.glsl ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/lib/VertexAttribute ../views/3d/webgl-engine/shaders/OutputColorHighlightOID.glsl ../views/webgl/ShaderBuilder ../webscene/support/AlphaCutoff".split(" "),
function(m,x,f,l,y,z,A,B,n,p,C,D,E,F,q,G,r,H,t,c,u,I,J,h){function v(b){const a=new J.ShaderBuilder,{vertex:d,fragment:e}=a,{output:w,draped:K,receiveShadows:L}=b;r.addProjViewLocalOrigin(d,b);a.include(y.Transform,b);a.attributes.add(u.VertexAttribute.POSITION,"vec3");a.attributes.add(u.VertexAttribute.UV0,"vec2");const g=new H.Float4PassUniform("waterColor",k=>k.color);if(f.isColorOrColorEmission(w)&&K)return a.varyings.add("vpos","vec3"),d.uniforms.add(g),d.main.add(c.glsl`
      if (waterColor.a < ${c.glsl.float(h.alphaCutoff)}) {
        // Discard this vertex
        gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
        return;
      }

      vpos = position;
      gl_Position = transformPosition(proj, view, vpos);`),e.uniforms.add(g),e.main.add(c.glsl`fragColor = waterColor;`),a;f.isColorOrColorEmission(w)&&(a.include(p.NormalUtils,b),a.include(x.ForwardLinearDepth,b),a.varyings.add("vuv","vec2"),a.varyings.add("vpos","vec3"),a.varyings.add("vnormal","vec3"),a.varyings.add("vtbnMatrix","mat3"),d.uniforms.add(g),d.main.add(c.glsl`
      if (waterColor.a < ${c.glsl.float(h.alphaCutoff)}) {
        // Discard this vertex
        gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
        return;
      }

      vuv = uv0;
      vpos = position;

      vnormal = getLocalUp(vpos, localOrigin);
      vtbnMatrix = getTBNMatrix(vnormal);
      forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);

      gl_Position = transformPosition(proj, view, vpos);
      forwardLinearDepth();`));a.include(E.terrainDepthTest,b);switch(b.output){case f.ShaderOutput.Color:case f.ShaderOutput.ColorEmission:a.include(B.EvaluateAmbientLighting,{pbrMode:C.PBRMode.Disabled,lightingSphericalHarmonicsOrder:2});a.include(q.WaterDistortion);a.include(D.ReadShadowMapDraw,b);a.include(F.Water,b);a.fragment.include(l.SliceDraw,b);a.include(I.outputColorHighlightOID,b);e.include(G.ColorConversion);r.addCameraPosition(e,b);n.addMainLightDirection(e);n.addMainLightIntensity(e);
e.uniforms.add(g,new t.FloatPassUniform("timeElapsed",({timeElapsed:k})=>k),d.uniforms.get("view"),d.uniforms.get("localOrigin")).main.add(c.glsl`
        discardBySlice(vpos);
        discardByTerrainDepth();
        vec3 localUp = vnormal;
        // the created normal is in tangent space
        vec4 tangentNormalFoam = getSurfaceNormalAndFoam(vuv, timeElapsed);

        // we rotate the normal according to the tangent-bitangent-normal-Matrix
        vec3 n = normalize(vtbnMatrix * tangentNormalFoam.xyz);
        vec3 v = -normalize(vpos - cameraPosition);
        float shadow = ${L?c.glsl`1.0 - readShadowMap(vpos, linearDepth)`:"1.0"};
        vec4 vPosView = view * vec4(vpos, 1.0);
        vec4 final = vec4(getSeaColor(n, v, mainLightDirection, waterColor.rgb, mainLightIntensity, localUp, shadow, tangentNormalFoam.w, vPosView.xyz, vpos + localOrigin), waterColor.w);

        // gamma correction
        fragColor = delinearizeGamma(final);
        outputColorHighlightOID(fragColor, vpos);`);break;case f.ShaderOutput.Normal:a.include(p.NormalUtils,b);a.include(q.WaterDistortion,b);a.fragment.include(l.SliceDraw,b);a.varyings.add("vpos","vec3");a.varyings.add("vuv","vec2");d.uniforms.add(g);d.main.add(c.glsl`
        if (waterColor.a < ${c.glsl.float(h.alphaCutoff)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vuv = uv0;
        vpos = position;

        gl_Position = transformPosition(proj, view, vpos);`);e.uniforms.add(new t.FloatPassUniform("timeElapsed",({timeElapsed:k})=>k)).main.add(c.glsl`discardBySlice(vpos);
vec4 tangentNormalFoam = getSurfaceNormalAndFoam(vuv, timeElapsed);
tangentNormalFoam.xyz = normalize(tangentNormalFoam.xyz);
fragColor = vec4((tangentNormalFoam.xyz + vec3(1.0)) * 0.5, tangentNormalFoam.w);`);break;case f.ShaderOutput.Highlight:a.include(A.OutputHighlight,b);a.varyings.add("vpos","vec3");d.uniforms.add(g);d.main.add(c.glsl`
        if (waterColor.a < ${c.glsl.float(h.alphaCutoff)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = position;
        gl_Position = transformPosition(proj, view, vpos);`);a.fragment.include(l.SliceDraw,b);e.main.add(c.glsl`discardBySlice(vpos);
calculateOcclusionAndOutputHighlight();`);break;case f.ShaderOutput.ObjectAndLayerIdColor:a.include(z.ObjectAndLayerIdColor,b),a.varyings.add("vpos","vec3"),d.uniforms.add(g),d.main.add(c.glsl`
        if (waterColor.a < ${c.glsl.float(h.alphaCutoff)}) {
          // Discard this vertex
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = position;
        gl_Position = transformPosition(proj, view, vpos);
        forwardObjectAndLayerIdColor();`),a.fragment.include(l.SliceDraw,b),e.main.add(c.glsl`discardBySlice(vpos);
outputObjectAndLayerIdColor();`)}return a}const M=Object.freeze(Object.defineProperty({__proto__:null,build:v},Symbol.toStringTag,{value:"Module"}));m.WaterSurface=M;m.build=v});