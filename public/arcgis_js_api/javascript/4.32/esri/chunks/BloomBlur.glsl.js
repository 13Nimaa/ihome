// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/mathUtils ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderLibrary/shading/Gamma.glsl ../views/3d/webgl-engine/core/shaderModules/FloatPassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(b,p,q,r,t,e,u,g,v){function k(a){const f=new v.ShaderBuilder,l=f.fragment;f.include(q.ScreenSpacePass);
f.include(r.Gamma);l.uniforms.add(new u.Texture2DPassUniform("colorTexture",c=>c.color),new t.FloatPassUniform("blurRadius",c=>c.blurRadius));let m="";for(var d=0;15>d;d++)m+=`locations1D[${d}] = ${(d/14*2-1).toFixed(3).toString()};`;d="";for(let c=0;15>c;c++){const w=p.gauss(c-7,2);d+=`locations1DWeights[${c}] = ${w.toFixed(7).toString()};`}a=a.bloomStage===b.BlurDirection.Horizontal;l.code.add(e.glsl`
    float locations1D[${e.glsl.int(15)}];
    float locations1DWeights[${e.glsl.int(15)}];

    vec4 blurUniformSamples(sampler2D toBlur) {
      vec4 res = vec4(0.0);
      vec2 size = vec2(textureSize(toBlur, 0));
      vec2 aspectCorrection = vec2(1.0, size.x / size.y);
      vec2 uvInPixel = uv * size;

      ${m}
      ${d}
      vec2 pixelCenterShift = 0.5 / size;

      for(int i=0;i < ${e.glsl.int(15)}; i++) {
        float uv1D = locations1D[i] + ${a?"pixelCenterShift.x":"pixelCenterShift.y"};
        vec2 uvOffset = ${a?"vec2(uv1D, 0.0)":"vec2(0.0, uv1D)"};

        vec2 uvDistorted = uv + uvOffset * blurRadius * aspectCorrection;
        vec4 sampleColor = texture(toBlur, uvDistorted);
        res += pow(sampleColor, vec4(GAMMA)) * locations1DWeights[i];
      }
      res = pow(res, vec4(INV_GAMMA));
      res.a = 1.0;

      return res;
    }
  `).main.add(e.glsl`fragColor = blurUniformSamples(colorTexture);`);return f}b.BlurDirection=void 0;(function(a){a[a.Horizontal=0]="Horizontal";a[a.Vertical=1]="Vertical";a[a.COUNT=2]="COUNT"})(b.BlurDirection||(b.BlurDirection={}));const h={sunny:5E-4,cloudy:5E-4,rainy:.0022,snowy:.0022,foggy:.0022};class n extends g.NoParameters{constructor(){super(...arguments);this.blurRadius=h.sunny}}g=Object.freeze(Object.defineProperty({__proto__:null,BloomBlurPassParameters:n,get BlurDirection(){return b.BlurDirection},
blurRadiusPresets:h,build:k},Symbol.toStringTag,{value:"Module"}));b.BloomBlur=g;b.BloomBlurPassParameters=n;b.blurRadiusPresets=h;b.build=k});