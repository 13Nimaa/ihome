// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ShaderOutput ../views/3d/webgl-engine/core/shaderLibrary/Slice.glsl ../views/3d/webgl-engine/core/shaderLibrary/Transform.glsl ../views/3d/webgl-engine/core/shaderLibrary/attributes/ObjectAndLayerIdColor.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/TerrainDepthTest.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/ColorConversion.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/View.glsl ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/3d/webgl-engine/lib/VertexAttribute ../views/3d/webgl-engine/shaders/OutputColorHighlightOID.glsl ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),
function(d,p,q,r,t,u,v,w,x,c,y,e,z,f,A){function h(b){const a=new A.ShaderBuilder,{vertex:k,fragment:l}=a,{output:B,perspectiveInterpolation:m}=b;w.addProjViewLocalOrigin(k,b);a.include(r.Transform,b);a.include(u.terrainDepthTest,b);a.fragment.include(q.SliceDraw,b);a.include(t.ObjectAndLayerIdColor,b);a.include(z.outputColorHighlightOID,b);a.attributes.add(e.VertexAttribute.POSITION,"vec3");a.attributes.add(e.VertexAttribute.UV0,"vec2");m&&a.attributes.add(e.VertexAttribute.PERSPECTIVEDIVIDE,"float");
k.main.add(c.glsl`
    vpos = position;
    forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
    vTexCoord = uv0;
    gl_Position = transformPosition(proj, view, vpos);
    ${c.If(m,"gl_Position *\x3d perspectiveDivide;")}`);a.varyings.add("vpos","vec3");a.varyings.add("vTexCoord","vec2");l.include(v.ColorConversion);l.uniforms.add(new x.FloatPassUniform("opacity",g=>g.opacity),new y.Texture2DPassUniform("tex",g=>g.texture)).main.add(c.glsl`
    discardBySlice(vpos);
    discardByTerrainDepth();
    ${c.If(B===p.ShaderOutput.ObjectAndLayerIdColor,"fragColor \x3d vec4(0, 0, 0, 1); return;")}
    vec4 finalColor = texture(tex, vTexCoord) * opacity;
    outputColorHighlightOID(finalColor, vpos);`);return a}class n extends f.NoParameters{}f=Object.freeze(Object.defineProperty({__proto__:null,ImageMaterialPassParameters:n,build:h},Symbol.toStringTag,{value:"Module"}));d.ImageMaterial=f;d.ImageMaterialPassParameters=n;d.build=h});