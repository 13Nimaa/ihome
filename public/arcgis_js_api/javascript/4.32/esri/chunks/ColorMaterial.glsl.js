// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/Slice.glsl ../views/3d/webgl-engine/core/shaderLibrary/Transform.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/ObjectAndLayerIdColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/VertexColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/TerrainDepthTest.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/VisualVariables.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/ColorConversion.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/View.glsl ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/lib/VertexAttribute ../views/3d/webgl-engine/shaders/OutputColorHighlightOID.glsl ../views/webgl/ShaderBuilder".split(" "),
function(e,p,q,r,t,u,v,w,x,y,f,g,z,A){function h(a){const b=new A.ShaderBuilder,{vertex:c,fragment:d,attributes:k,varyings:l}=b,{vvColor:m,hasVertexColors:n}=a;x.addProjViewLocalOrigin(c,a);b.include(q.Transform,a);b.include(t.VertexColor,a);b.include(v.VisualVariables,a);b.include(r.ObjectAndLayerIdColor,a);d.include(p.SliceDraw,a);b.include(z.outputColorHighlightOID,a);b.include(u.terrainDepthTest,a);k.add(g.VertexAttribute.POSITION,"vec3");m&&k.add(g.VertexAttribute.COLORFEATUREATTRIBUTE,"float");
n||l.add("vColor","vec4");l.add("vpos","vec3");c.uniforms.add(new y.Float4PassUniform("uColor",B=>B.color));c.main.add(f.glsl`
      vpos = position;
      forwardNormalizedVertexColor();
      forwardObjectAndLayerIdColor();

      ${n?"vColor *\x3d uColor;":m?"vColor \x3d uColor * interpolateVVColor(colorFeatureAttribute);":"vColor \x3d uColor;"}
      forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
      gl_Position = transformPosition(proj, view, vpos);`);d.include(w.ColorConversion);d.main.add(f.glsl`discardBySlice(vpos);
discardByTerrainDepth();
outputColorHighlightOID(vColor, vpos);`);return b}const C=Object.freeze(Object.defineProperty({__proto__:null,build:h},Symbol.toStringTag,{value:"Module"}));e.ColorMaterial=C;e.build=h});