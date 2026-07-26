// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DBindUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(b,g,h,k,l,c,m){function e(){const a=new m.ShaderBuilder;a.include(g.ScreenSpacePass);a.fragment.uniforms.add(new l.Texture2DPassUniform("colorTexture",d=>d.color),
new k.Texture2DBindUniform("depthTexture",d=>d.mainDepth));a.fragment.main.add(h.glsl`float depthSample = texture(depthTexture, uv).r;
if (depthSample != 1.0 ) {
fragColor = vec4(0);
return;
}
fragColor = texture(colorTexture, uv);`);return a}class f extends c.NoParameters{}c=Object.freeze(Object.defineProperty({__proto__:null,AtmosphereCompositingPassParameters:f,build:e},Symbol.toStringTag,{value:"Module"}));b.AtmosphereCompositing=c;b.AtmosphereCompositingPassParameters=f;b.build=e});