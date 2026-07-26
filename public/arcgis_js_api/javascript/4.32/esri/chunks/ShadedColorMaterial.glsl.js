// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/factories/vec4f64 ../views/3d/webgl-engine/core/shaderLibrary/ScreenSizeScaling.glsl ../views/3d/webgl-engine/core/shaderLibrary/Slice.glsl ../views/3d/webgl-engine/core/shaderLibrary/Transform.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/TerrainDepthTest.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/ColorConversion.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/View.glsl ../views/3d/webgl-engine/core/shaderModules/Float3PassUniform ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/lib/VertexAttribute ../views/3d/webgl-engine/shaders/OutputColorHighlightOID.glsl ../views/webgl/ShaderBuilder".split(" "),
function(p,l,u,v,w,x,y,q,z,r,e,m,A,B){function t(c){const b=new B.ShaderBuilder;b.include(w.Transform,c);b.include(u.ScreenSizeScaling,c);b.fragment.include(v.SliceDraw,c);b.include(A.outputColorHighlightOID,c);b.include(x.terrainDepthTest,c);const {vertex:n,fragment:g}=b;g.include(y.ColorConversion);q.addProjViewLocalOrigin(n,c);g.uniforms.add(new r.Float4PassUniform("uColor",a=>a.color));b.attributes.add(m.VertexAttribute.POSITION,"vec3");b.varyings.add("vWorldPosition","vec3");c.screenSizeEnabled&&
b.attributes.add(m.VertexAttribute.OFFSET,"vec3");c.shadingEnabled&&(q.addViewNormal(n),b.attributes.add(m.VertexAttribute.NORMAL,"vec3"),b.varyings.add("vViewNormal","vec3"),g.uniforms.add(new z.Float3PassUniform("shadingDirection",a=>a.shadingDirection)),g.uniforms.add(new r.Float4PassUniform("shadedColor",a=>{{var d=a.shadingTint;a=a.color;const k=1-d[3],h=d[3]+a[3]*k;0===h?f[3]=h:(f[0]=(d[0]*d[3]+a[0]*a[3]*k)/h,f[1]=(d[1]*d[3]+a[1]*a[3]*k)/h,f[2]=(d[2]*d[3]+a[2]*a[3]*k)/h,f[3]=a[3]);d=f}return d})));
n.main.add(e.glsl`
      vWorldPosition = ${c.screenSizeEnabled?e.glsl`screenSizeScaling(offset, position)`:e.glsl`position`};
      ${c.shadingEnabled?e.glsl`vec3 worldNormal = normal;
                 vViewNormal = (viewNormal * vec4(worldNormal, 1)).xyz;`:""}
      forwardViewPosDepth((view * vec4(vWorldPosition, 1.0)).xyz);
      gl_Position = transformPosition(proj, view, vWorldPosition);
  `);g.main.add(e.glsl`
      discardBySlice(vWorldPosition);
      discardByTerrainDepth();
      ${c.shadingEnabled?e.glsl`vec3 viewNormalNorm = normalize(vViewNormal);
             float shadingFactor = 1.0 - clamp(-dot(viewNormalNorm, shadingDirection), 0.0, 1.0);
             vec4 finalColor = mix(uColor, shadedColor, shadingFactor);`:e.glsl`vec4 finalColor = uColor;`}
      outputColorHighlightOID(finalColor, vWorldPosition);`);return b}const f=l.create();l=Object.freeze(Object.defineProperty({__proto__:null,build:t},Symbol.toStringTag,{value:"Module"}));p.ShadedColorMaterial=l;p.build=t});