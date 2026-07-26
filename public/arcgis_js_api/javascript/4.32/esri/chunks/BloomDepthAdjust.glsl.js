// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/output/ReadDepth.glsl ../views/3d/webgl-engine/core/shaderModules/Float2PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(b,l,m,n,p,q,g,c,r){function h(){const d=
new r.ShaderBuilder,e=d.fragment;d.include(l.ScreenSpacePass);e.include(m.ReadDepth);e.uniforms.add(new g.Texture2DPassUniform("colorTexture",a=>a.color),new g.Texture2DPassUniform("depthTexture",(a,f)=>f.mainDepth),new n.Float2PassUniform("nearFar",(a,f)=>f.camera.nearFar),new p.FloatPassUniform("depthDistanceModifier",a=>a.depthDistanceModifier));e.main.add(q.glsl`vec4 emissiveValue = texture(colorTexture, uv);
float depthSample = depthFromTexture(depthTexture, uv);
if(depthSample < 1.0 && depthSample > 0.0) {
float linearDepth = -linearizeDepth(depthSample);
float distNearFar = (nearFar[1] - nearFar[0]);
float linearDepthNorm = 1.0 - ((linearDepth - nearFar[0]) / distNearFar);
fragColor = emissiveValue * pow(linearDepthNorm, depthDistanceModifier);
} else {
fragColor = emissiveValue;
}`);return d}class k extends c.NoParameters{constructor(){super(...arguments);this.depthDistanceModifier=1.5}}c=Object.freeze(Object.defineProperty({__proto__:null,BloomDepthAdjustPassParameters:k,build:h},Symbol.toStringTag,{value:"Module"}));b.BloomDepthAdjust=c;b.BloomDepthAdjustPassParameters=k;b.build=h});