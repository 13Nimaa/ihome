// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/output/ReadDepth.glsl ../views/3d/webgl-engine/core/shaderModules/Float2DrawUniform ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DDrawUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/ShaderBuilder".split(" "),function(f,
h,k,l,m,b,n,p,q){function g(){const c=new q.ShaderBuilder,d=c.fragment;c.include(h.ScreenSpacePass);d.include(k.ReadDepth);d.uniforms.add(new p.Texture2DPassUniform("depthMap",a=>a.depthTexture),new n.Texture2DDrawUniform("tex",a=>a.colorTexture),new l.Float2DrawUniform("blurSize",a=>a.blurSize),new m.FloatPassUniform("projScale",(a,e)=>{e=e.camera.distance;return 5E4<e?Math.max(0,a.projScale-(e-5E4)):a.projScale}));d.code.add(b.glsl`
    void blurFunction(vec2 uv, float r, float center_d, float sharpness, inout float wTotal, inout float bTotal) {
      float c = texture(tex, uv).r;
      float d = linearDepthFromTexture(depthMap, uv);

      float ddiff = d - center_d;

      float w = exp(-r * r * ${b.glsl.float(.08)} - ddiff * ddiff * sharpness);
      wTotal += w;
      bTotal += w * c;
    }
  `);c.outputs.add("fragBlur","float");d.main.add(b.glsl`
    float b = 0.0;
    float w_total = 0.0;

    float center_d = linearDepthFromTexture(depthMap, uv);

    float sharpness = -0.05 * projScale / center_d;
    for (int r = -${b.glsl.int(4)}; r <= ${b.glsl.int(4)}; ++r) {
      float rf = float(r);
      vec2 uvOffset = uv + rf * blurSize;
      blurFunction(uvOffset, rf, center_d, sharpness, w_total, b);
    }
    fragBlur = b / w_total;`);return c}const r=Object.freeze(Object.defineProperty({__proto__:null,build:g},Symbol.toStringTag,{value:"Module"}));f.SSAOBlur=r;f.build=g});