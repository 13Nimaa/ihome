// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/factories/vec3f64 ../views/3d/webgl-engine/core/shaderLibrary/output/ReadDepth.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/Gamma.glsl ../views/3d/webgl-engine/core/shaderModules/Float3BindUniform ../views/3d/webgl-engine/core/shaderModules/Float3PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DBindUniform ../views/3d/webgl-engine/shaders/ScreenSpacePassAtmosphere.glsl ../views/3d/webgl-engine/shaders/SphereIntersect.glsl ../views/3d/webgl-engine/shaders/ToneMapping.glsl ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),
function(d,l,m,n,p,q,e,g,r,t,u,v,f,w){function h(){const c=new w.ShaderBuilder;c.include(t.ScreenSpacePassAtmosphere,{needUVs:!0,needEyeDirection:!0});const b=c.fragment;b.uniforms.add(new e.FloatPassUniform("atmosphereC",a=>a.atmosphereC),new p.Float3BindUniform("cameraPosition",a=>a.camera.eye),new r.Texture2DBindUniform("depthTexture",a=>a.mainDepth),new e.FloatPassUniform("fogStrength",a=>a.strength),new e.FloatPassUniform("fogAmount",a=>a.amount),new q.Float3PassUniform("fogColor",a=>a.color));
c.include(n.Gamma);b.include(u.SphereIntersect);b.include(v.ToneMapping);b.include(m.ReadDepth);b.code.add(g.glsl`float getFogAmount(float dist, vec3 rayDir) {
if(dist == -1.0){
dist = 0.055 * sphereIntersect(cameraPosition, rayDir, atmosphereC).y;
}
return fogAmount * (1.0 - exp(-dist * fogStrength));
}`);b.main.add(g.glsl`vec3 rayDir = normalize(worldRay);
float terrainDepth = -1.0;
float depthSample = depthFromTexture(depthTexture, uv);
if(depthSample < 1.0 && depthSample > 0.0){
vec3 cameraSpaceRay = normalize(eyeDir);
cameraSpaceRay /= cameraSpaceRay.z;
cameraSpaceRay *= linearizeDepth(depthSample);;
terrainDepth = max(0.0, length(cameraSpaceRay));
}
float fogAmount = getFogAmount(terrainDepth, rayDir);
vec4 fog = vec4(fogColor, 1.0) * fogAmount;
fragColor = delinearizeGamma(vec4(tonemapACES(fog.rgb), fog.a));`);return c}class k extends f.NoParameters{constructor(){super(...arguments);this.color=l.create();this.strength=4E-6;this.atmosphereC=1;this.amount=0}}f=Object.freeze(Object.defineProperty({__proto__:null,FogPassParameters:k,build:h},Symbol.toStringTag,{value:"Module"}));d.Fog=f;d.FogPassParameters=k;d.build=h});