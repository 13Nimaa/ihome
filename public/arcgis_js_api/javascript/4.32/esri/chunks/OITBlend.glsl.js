// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(f,m,h,b,g,n){function k(d){const c=new n.ShaderBuilder;c.include(m.ScreenSpacePass);d=d.hasEmission;const e=c.fragment;e.uniforms.add(new b.Texture2DPassUniform("colorTexture",a=>a.colorTexture),new b.Texture2DPassUniform("alphaTexture",
a=>a.alphaTexture),new b.Texture2DPassUniform("frontFaceTexture",a=>a.frontFaceTexture));c.outputs.add("fragColor","vec4",0);d&&(c.outputs.add("fragEmission","vec4",1),e.uniforms.add(new b.Texture2DPassUniform("emissionTexture",a=>a.emissionTexture)),e.uniforms.add(new b.Texture2DPassUniform("emissionFrontFaceTexture",a=>a.emissionFrontFaceTexture)));e.main.add(h.glsl`
      float srcAlpha = texture(alphaTexture, uv).r;
      if(srcAlpha == 0.0){
        fragColor = vec4(0.0);
        return;
      }

      vec4 srcColor = texture(colorTexture, uv);
      vec4 frontFace = texture(frontFaceTexture, uv);

      vec4 transparentColor = vec4(mix(srcColor.rgb / srcAlpha, frontFace.rgb, frontFace.a), 1.0 - srcColor.a);
      fragColor = transparentColor;

      ${h.If(d,"vec4 emission \x3d texture(emissionTexture, uv);\n         vec4 emissionFrontFace \x3d texture(emissionFrontFaceTexture, uv);\n        fragEmission \x3d vec4(mix(emission.rgb / srcAlpha, emissionFrontFace.rgb, emissionFrontFace.a), emissionFrontFace.a);")}
    `);return c}class l extends g.NoParameters{}g=Object.freeze(Object.defineProperty({__proto__:null,OITBlendPassParameters:l,build:k},Symbol.toStringTag,{value:"Module"}));f.OITBlend=g;f.OITBlendPassParameters=l;f.build=k});