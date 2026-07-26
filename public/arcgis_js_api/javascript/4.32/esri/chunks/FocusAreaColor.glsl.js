// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../views/3d/webgl-engine/core/shaderLibrary/ScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/IntegerPassUniform ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(c,h,k,l,e,d,m){function f(){const b=new m.ShaderBuilder;b.include(h.ScreenSpacePass);b.outputs.add("fragColor","vec4",0);b.fragment.uniforms.add(new e.Texture2DPassUniform("colorTexture",
a=>a.color),new e.Texture2DPassUniform("focusArea",a=>a.focusArea),new l.IntegerPassUniform("focusAreaEffectMode",a=>a.effect??1)).main.add(k.glsl`float mask = texture( focusArea, uv, 0.0 ).r;
vec4 color = texture( colorTexture, uv, 0.0 );
vec4 colorDeSaturate = vec4(color.r * 0.25 + color.g * 0.5 + color.b * 0.25);
if (focusAreaEffectMode == 1) {
fragColor = mask > 0.0 ? color : 0.55 * colorDeSaturate + 0.45;
} else {
fragColor = mask > 0.0 ? color : 0.33 * mix(color, colorDeSaturate, 0.);
}`);return b}class g extends d.NoParameters{}d=Object.freeze(Object.defineProperty({__proto__:null,FocusAreaColorPassParameters:g,build:f},Symbol.toStringTag,{value:"Module"}));c.FocusAreaColor=d;c.FocusAreaColorPassParameters=g;c.build=f});