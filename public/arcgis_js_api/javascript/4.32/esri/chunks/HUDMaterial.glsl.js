// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/math/vec2 ../core/libs/gl-matrix-2/factories/vec2f64 ../core/libs/gl-matrix-2/factories/vec4f64 ../geometry/support/Ellipsoid ../views/3d/webgl-engine/core/shaderLibrary/ShaderOutput ../views/3d/webgl-engine/core/shaderLibrary/Slice.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/ObjectAndLayerIdColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/hud/AlignPixel.glsl ../views/3d/webgl-engine/core/shaderLibrary/hud/HUD.glsl ../views/3d/webgl-engine/core/shaderLibrary/hud/HUDOcclusionPass.glsl ../views/3d/webgl-engine/core/shaderLibrary/hud/HUDVisibility.glsl ../views/3d/webgl-engine/core/shaderLibrary/output/OutputHighlight.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/VisualVariables.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/ColorConversion.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/RgbaFloatEncoding.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/ScreenSizePerspective.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/View.glsl ../views/3d/webgl-engine/core/shaderModules/Float2PassUniform ../views/3d/webgl-engine/core/shaderModules/Float4BindUniform ../views/3d/webgl-engine/core/shaderModules/Float4DrawUniform ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatBindUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DBindUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/3d/webgl-engine/lib/OITPass ../views/3d/webgl-engine/lib/VertexAttribute ../views/webgl/ShaderBuilder ../webscene/support/AlphaCutoff".split(" "),
function(t,u,v,C,G,f,H,I,J,K,L,M,N,O,P,Q,w,R,D,S,T,x,U,E,a,V,W,y,n,X,p){function F(b){const d=new X.ShaderBuilder;var h=b.signedDistanceFieldEnabled;d.include(K.HUD,b);d.vertex.include(H.RejectBySlice,b);const {occlusionPass:Y,output:l,oitPass:z}=b;if(Y)return d.include(L.HUDOcclusionPass,b),d;const {vertex:e,fragment:g}=d;d.include(w.ScreenSizePerspective);d.include(O.VisualVariables,b);d.include(I.ObjectAndLayerIdColor,b);d.include(M.HUDVisibility);g.include(Q.RgbaFloatEncoding);g.include(P.ColorConversion);
d.varyings.add("vcolor","vec4");d.varyings.add("vtc","vec2");d.varyings.add("vsize","vec2");const m=l===f.ShaderOutput.Highlight,A=m&&b.occlusionTestEnabled;A&&d.varyings.add("voccluded","float");e.uniforms.add(new S.Float4BindUniform("viewport",c=>c.camera.fullViewport),new D.Float2PassUniform("screenOffset",(c,k)=>u.set(r,2*c.screenOffset[0]*k.camera.pixelRatio,2*c.screenOffset[1]*k.camera.pixelRatio)),new D.Float2PassUniform("anchorPosition",c=>B(c)),new x.Float4PassUniform("materialColor",c=>
c.color),new E.FloatPassUniform("materialRotation",c=>c.rotation));R.addPixelRatio(e);h&&(e.uniforms.add(new x.Float4PassUniform("outlineColor",c=>c.outlineColor)),g.uniforms.add(new x.Float4PassUniform("outlineColor",c=>0<c.outlineColor[3]&&0<c.outlineSize?c.outlineColor:C.ZEROS),new E.FloatPassUniform("outlineSize",c=>0<c.outlineColor[3]&&0<c.outlineSize?c.outlineSize:0)));b.horizonCullingEnabled&&e.uniforms.add(new T.Float4DrawUniform("pointDistanceSphere",(c,k)=>{k=k.camera.eye;c=c.origin;return C.fromValues(c[0]-
k[0],c[1]-k[1],c[2]-k[2],G.earth.radius)}));b.pixelSnappingEnabled&&e.include(J.AlignPixel);b.hasScreenSizePerspective&&(w.addScreenSizePerspective(e),w.addScreenSizePerspectiveAlignment(e));b.debugDrawLabelBorder&&d.varyings.add("debugBorderCoords","vec4");d.attributes.add(n.VertexAttribute.UV0,"vec2");d.attributes.add(n.VertexAttribute.COLOR,"vec4");d.attributes.add(n.VertexAttribute.SIZE,"vec2");d.attributes.add(n.VertexAttribute.ROTATION,"float");d.attributes.add(n.VertexAttribute.FEATUREATTRIBUTE,
"vec4");e.code.add(b.horizonCullingEnabled?a.glsl`bool behindHorizon(vec3 posModel) {
vec3 camToEarthCenter = pointDistanceSphere.xyz - localOrigin;
vec3 camToPos = pointDistanceSphere.xyz + posModel;
float earthRadius = pointDistanceSphere.w;
float a = dot(camToPos, camToPos);
float b = dot(camToPos, camToEarthCenter);
float c = dot(camToEarthCenter, camToEarthCenter) - earthRadius * earthRadius;
return  b > 0.0 && b < a && b * b  > a * c;
}`:a.glsl`bool behindHorizon(vec3 posModel) { return false; }`);e.main.add(a.glsl`
      ProjectHUDAux projectAux;
      vec4 posProj = projectPositionHUD(projectAux);
      forwardObjectAndLayerIdColor();

      if (rejectBySlice(projectAux.posModel)) {
        // Project outside of clip plane
        gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
        return;
      }

      if (behindHorizon(projectAux.posModel)) {
        // Project outside of clip plane
        gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
        return;
      }

      vec2 inputSize;
      ${a.If(b.hasScreenSizePerspective,a.glsl`
          inputSize = screenSizePerspectiveScaleVec2(size, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
          vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,a.glsl`
          inputSize = size;
          vec2 screenOffsetScaled = screenOffset;`)}
      ${a.If(b.vvSize,a.glsl`inputSize *= vvScale(featureAttribute).xx;`)}

      vec2 combinedSize = inputSize * pixelRatio;
      vec4 quadOffset = vec4(0.0);

      ${a.If(b.occlusionTestEnabled,a.glsl`
      bool visible = testHUDVisibility(posProj);
      if (!visible) {
        vtc = vec2(0.0);
        ${a.If(b.debugDrawLabelBorder,"debugBorderCoords \x3d vec4(0.5, 0.5, 1.5 / combinedSize);")}
        return;
      }`)}
      ${a.If(A,a.glsl`voccluded = visible ? 0.0 : 1.0;`)}
    `);var q=a.glsl`
      vec2 uv01 = floor(uv0);
      vec2 uv = uv0 - uv01;
      quadOffset.xy = (uv01 - anchorPosition) * 2.0 * combinedSize;

      ${a.If(b.hasRotation,a.glsl`
          float angle = radians(materialRotation + rotation);
          float cosAngle = cos(angle);
          float sinAngle = sin(angle);
          mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

          quadOffset.xy = rotate * quadOffset.xy;
        `)}

      quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `;const Z=b.pixelSnappingEnabled?h?a.glsl`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:a.glsl`posProj += quadOffset;
if (inputSize.x == size.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:a.glsl`posProj += quadOffset;`;e.main.add(a.glsl`
    ${q}
    ${b.vvColor?"vcolor \x3d interpolateVVColor(featureAttribute.y) * materialColor;":"vcolor \x3d color / 255.0 * materialColor;"}

    ${a.If(l===f.ShaderOutput.ObjectAndLayerIdColor,a.glsl`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < ${a.glsl.float(p.alphaCutoff)};
    ${a.If(h,`alphaDiscard = alphaDiscard && outlineColor.a < ${a.glsl.float(p.alphaCutoff)};`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${Z}
      gl_Position = posProj;
    }

    vtc = uv;

    ${a.If(b.debugDrawLabelBorder,a.glsl`debugBorderCoords = vec4(uv01, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `);g.uniforms.add(new W.Texture2DPassUniform("tex",c=>c.texture));b.occludedFragmentFade&&(g.uniforms.add(new V.Texture2DBindUniform("depthMap",c=>c.mainDepth)),g.uniforms.add(new U.FloatBindUniform("occludedOpacity",c=>c.hudOccludedFragmentOpacity)));q=b.debugDrawLabelBorder?a.glsl`(isBorder > 0.0 ? 0.0 : ${a.glsl.float(p.alphaCutoff)})`:a.glsl.float(p.alphaCutoff);h=a.glsl`
    ${a.If(b.debugDrawLabelBorder,a.glsl`float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));`)}

    ${a.If(b.sampleSignedDistanceFieldTexelCenter,a.glsl`
      float txSize = float(textureSize(tex, 0).x);
      float texelSize = 1.0 / txSize;

      // Calculate how much we have to add/subtract to/from each texel to reach the size of an onscreen pixel
      vec2 scaleFactor = (vsize - txSize) * texelSize;
      vec2 samplePos = vtc + (vec2(1.0, -1.0) * texelSize) * scaleFactor;`,a.glsl`vec2 samplePos = vtc;`)}

    ${h?a.glsl`
      vec4 fillPixelColor = vcolor;

      // Get distance and map it into [-0.5, 0.5]
      float d = rgbaTofloat(texture(tex, samplePos)) - 0.5;

      // Distance in output units (i.e. pixels)
      float dist = d * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - dist, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(dist) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < ${q} ||
          fillPixelColor.a + outlinePixelColor.a < ${a.glsl.float(p.alphaCutoff)}
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
          vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${a.If(!m,a.glsl`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < ${q}) {
          discard;
        }

        ${a.If(!m,a.glsl`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-dist/vsize.x*2.0, 0.0, 1.0), clamp(dist/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `:a.glsl`
          vec4 texColor = texture(tex, vtc, -0.5);
          if (texColor.a < ${q}) {
            discard;
          }
          ${a.If(!m,a.glsl`fragColor = texColor * premultiplyAlpha(vcolor);`)}
          `}

    ${a.If(b.occludedFragmentFade&&!m,a.glsl`
        float zSample = texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x;
        if (zSample < gl_FragCoord.z) {
          fragColor *= occludedOpacity;
        }
        `)}

    ${a.If(!m&&b.debugDrawLabelBorder,a.glsl`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`)}
  `;switch(l){case f.ShaderOutput.Color:case f.ShaderOutput.ColorEmission:d.outputs.add("fragColor","vec4",0);l===f.ShaderOutput.ColorEmission&&d.outputs.add("fragEmission","vec4",1);z===y.OITPass.ColorAlpha&&d.outputs.add("fragAlpha","float",l===f.ShaderOutput.ColorEmission?2:1);g.main.add(a.glsl`
        ${h}
        ${a.If(z===y.OITPass.FrontFace,a.glsl`fragColor.rgb /= fragColor.a;`)}
        ${a.If(l===f.ShaderOutput.ColorEmission,a.glsl`fragEmission = vec4(0.0);`)}
        ${a.If(z===y.OITPass.ColorAlpha,a.glsl`fragAlpha = fragColor.a;`)}`);break;case f.ShaderOutput.ObjectAndLayerIdColor:g.main.add(a.glsl`
        ${h}
        outputObjectAndLayerIdColor();`);break;case f.ShaderOutput.Highlight:d.include(N.OutputHighlight,b),g.main.add(a.glsl`
        ${h}
        outputHighlight(${a.If(A,a.glsl`voccluded == 1.0`,a.glsl`false`)});`)}return d}function B(b){if(b.textureIsSignedDistanceField){var d=b.anchorPosition;b=b.distanceFieldBoundingBox;u.set(r,d[0]*(b[2]-b[0])+b[0],d[1]*(b[3]-b[1])+b[1])}else u.copy(r,b.anchorPosition);return r}const r=v.create();v=Object.freeze(Object.defineProperty({__proto__:null,build:F,calculateAnchorPosition:B},Symbol.toStringTag,{value:"Module"}));t.HUDMaterial=v;t.build=F;t.calculateAnchorPosition=B});