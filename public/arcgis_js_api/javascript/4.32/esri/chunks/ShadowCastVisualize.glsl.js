// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/factories/vec4f64 ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/util/CameraSpace.glsl ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ./ShadowCastAccumulate.glsl ../views/3d/webgl-engine/shaders/ShadowCastVisualizeTechniqueConfiguration ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),
function(f,k,t,u,v,d,g,w,x,l,h,y){function m(b){const e=new y.ShaderBuilder,c=e.fragment;e.include(u.CameraSpace);e.include(t.ScreenSpacePass);const {visualization:n,bandsEnabled:p}=b;c.constants.add("inverseSampleValue","float",x.ShadowCastMaxSamples);c.uniforms.add(new w.Texture2DPassUniform("shadowCastMap",a=>a.shadowCastMap),new d.FloatPassUniform("sampleScale",a=>a.sampleScale),new d.FloatPassUniform("opacityFromElevation",a=>a.opacityFromElevation),new v.Float4PassUniform("uColor",a=>a.color));
b=n===l.ShadowCastVisualization.Gradient;const q=n===l.ShadowCastVisualization.Threshold;b&&p?c.uniforms.add(new d.FloatPassUniform("bandSize",a=>a.bandSize)):q&&c.uniforms.add(new d.FloatPassUniform("threshold",a=>a.threshold));c.main.add(g.glsl`
    float record = texture(shadowCastMap, uv).r;
    float pixelSamples = record * inverseSampleValue;

    fragColor = vec4(0.0);
    if (pixelSamples < 1.0) {
      return;
    }

    float strength = pixelSamples * sampleScale;
    ${q?g.glsl`if (strength <= threshold) return;`:""}
    ${b&&p?g.glsl`strength = ceil(strength / bandSize) * bandSize;`:""}
    fragColor = vec4(uColor.xyz, uColor.a * opacityFromElevation ${b?"* strength":""});
  `);return e}class r extends h.NoParameters{constructor(b){super();this._data=b;this.sampleScale=0;this.opacityFromElevation=1;this.color=k.clone(z);this.bandSize=.1;this.threshold=.5}get shadowCastMap(){return this._data.shadowCastTexture}}const z=k.fromValues(.01,0,.25,1);h=Object.freeze(Object.defineProperty({__proto__:null,ShadowCastVisualizePassParameters:r,build:m},Symbol.toStringTag,{value:"Module"}));f.ShadowCastVisualize=h;f.ShadowCastVisualizePassParameters=r;f.build=m});