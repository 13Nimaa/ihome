// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/math/mat4 ../core/libs/gl-matrix-2/factories/mat4f64 ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/output/ReadDepth.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/ReadShadowMap.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/CameraSpace.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/RgbaFloatEncoding.glsl ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Matrix4BindUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DBindUniform ../views/3d/webgl-engine/shaders/ReadShadowMapConfiguration ../views/webgl/ShaderBuilder".split(" "),
function(d,f,e,l,m,n,p,q,r,t,g,u,v){function h(){const a=new v.ShaderBuilder,c=a.fragment;c.include(q.RgbaFloatEncoding);c.include(m.ReadDepth);a.include(p.CameraSpace);a.include(l.ScreenSpacePass);a.include(n.ReadShadowMapPass,w);c.uniforms.add(new g.Texture2DBindUniform("shadowMap",b=>b.shadowMap.depthTexture),new g.Texture2DBindUniform("depthMap",b=>b.depth?.attachment),new t.Matrix4BindUniform("inverseViewMatrix",b=>f.invert(k,f.translate(k,b.camera.viewMatrix,b.camera.center))));c.constants.add("sampleValue",
"float",x);a.outputs.add("sampleCount","float");c.main.add(r.glsl`sampleCount = 0.0;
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
vec3 lvpos = lightSpacePosition(worldSpacePos.xyz, shadowMatrix);
if (lvpos.z >= 1.0 || lvpos.x < 0.0 || lvpos.x > 1.0 || lvpos.y < 0.0 || lvpos.y > 1.0) {
return;
}
ivec2 texSize = textureSize(shadowMap, 0);
ivec2 uvShadow = ivec2(cascadeCoordinates(i, texSize, lvpos) * vec2(texSize));
float depthShadow = readShadowMapDepth(uvShadow, shadowMap);
bool shadow = depthShadow < lvpos.z;
if (shadow) {
sampleCount = sampleValue;
}`);return a}const x=1/255,k=e.create(),w=new u.ReadShadowMapConfiguration;e=Object.freeze(Object.defineProperty({__proto__:null,ShadowCastMaxSamples:255,build:h},Symbol.toStringTag,{value:"Module"}));d.ShadowCastAccumulate=e;d.ShadowCastMaxSamples=255;d.build=h});