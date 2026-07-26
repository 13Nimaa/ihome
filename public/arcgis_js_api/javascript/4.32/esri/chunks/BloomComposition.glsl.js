// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/output/ReadDepth.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/Gamma.glsl ../views/3d/webgl-engine/core/shaderModules/Float2BindUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/FloatsPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/IntegerPassUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DBindUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),
function(d,p,q,r,t,u,h,k,v,w,b,e,x){function l(){const c=new x.ShaderBuilder,f=c.fragment;c.include(p.ScreenSpacePass);c.include(r.Gamma);f.include(q.ReadDepth);f.uniforms.add(new b.Texture2DPassUniform("colorTexture",a=>a.color),new b.Texture2DPassUniform("bloomTexture0",a=>a.bloomTexture0),new b.Texture2DPassUniform("bloomTexture1",a=>a.bloomTexture1),new b.Texture2DPassUniform("bloomTexture2",a=>a.bloomTexture2),new b.Texture2DPassUniform("bloomTexture3",a=>a.bloomTexture3),new b.Texture2DPassUniform("bloomTexture4",
a=>a.bloomTexture4),new u.FloatPassUniform("exposure",a=>a.exposure),new v.IntegerPassUniform("bloomLod",a=>a.bloomLod),new w.Texture2DBindUniform("depthTexture",a=>a.mainDepth),new t.Float2BindUniform("nearFar",a=>a.camera.nearFar),new h.FloatsPassUniform("lodFactors",a=>a.lodFactors,5),new h.FloatsPassUniform("lodFactorsFront",a=>a.lodFactorsFront,5)).code.add(k.glsl`vec3 simpleExposureTonemap(vec3 hdrColor, float exposure) {
vec3 mapped = vec3(1.0) - exp(-hdrColor * exposure);
return mapped;
}`).main.add(k.glsl`vec4 color = texture(colorTexture, uv);
color = vec4(linearizeGamma(color.rgb), color.a);
vec4 lod0 = pow(texture(bloomTexture0, uv), vec4(GAMMA));
vec4 lod1 = pow(texture(bloomTexture1, uv), vec4(GAMMA));
vec4 lod2 = pow(texture(bloomTexture2, uv), vec4(GAMMA));
vec4 lod3 = pow(texture(bloomTexture3, uv), vec4(GAMMA));
vec4 lod4 = pow(texture(bloomTexture4, uv), vec4(GAMMA));
float depthSample = depthFromTexture(depthTexture, uv);
float modifierFactors = 0.0;
float linearDepthNorm = 0.0;
if(depthSample < 1.0 && depthSample > 0.0) {
float linearDepth = -linearizeDepth(depthSample);
float distNearFar = (nearFar[1] - nearFar[0]);
linearDepthNorm = 1.0 - ((linearDepth - nearFar[0]) / distNearFar);
modifierFactors = pow(linearDepthNorm, 8.0) / 1.0;
}
fragColor = mix(lodFactors[0], lodFactorsFront[0],  modifierFactors) * lod0;
fragColor += mix(lodFactors[1], lodFactorsFront[1],  modifierFactors) * lod1;
fragColor += mix(lodFactors[2], lodFactorsFront[2],  modifierFactors) * lod2;
fragColor += mix(lodFactors[3], lodFactorsFront[3],  modifierFactors) * lod3;
fragColor += mix(lodFactors[4], lodFactorsFront[4],  modifierFactors) * lod4;
fragColor = bloomLod == 0 ? lodFactors[0] * lod0 : bloomLod == 1 ? lodFactors[1] * lod1 : bloomLod == 2 ? lodFactors[2] * lod2 : bloomLod == 3 ? lodFactors[3] * lod3 : bloomLod == 4 ? lodFactors[4] * lod4 : fragColor;
fragColor = vec4(simpleExposureTonemap(fragColor.rgb, exposure), fragColor.a);
fragColor += color;
fragColor = delinearizeGamma(fragColor);`);return c}class m extends e.NoParameters{constructor(c=g.sunny,f=[1,.8,.6,.4,.2],a=[.15,.05,.01,0,0]){super();this.exposure=c;this.lodFactors=f;this.lodFactorsFront=a}}const g={sunny:25,cloudy:25,rainy:15,snowy:15,foggy:15};e=new m;class n extends m{constructor(){super(...arguments);this.bloomLod=-1}}const y=Object.freeze(Object.defineProperty({__proto__:null,BloomCompositionPassParameters:n,build:l,defaultCompositionParameters:e,exposurePresets:g},Symbol.toStringTag,
{value:"Module"}));d.BloomComposition=y;d.BloomCompositionPassParameters=n;d.build=l;d.defaultCompositionParameters=e;d.exposurePresets=g});