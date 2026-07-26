// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/libs/gl-matrix-2/factories/vec2f64 ../views/3d/webgl-engine/core/shaderLibrary/HighlightCellGridScreenSpacePass.glsl ../views/3d/webgl-engine/core/shaderModules/Float2DrawUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DDrawUniform ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(b,g,h,k,l,m,c,n){function e(){const a=new n.ShaderBuilder;a.include(h.HighlightCellGridScreenSpacePass);a.outputs.add("fragSingleHighlight",
"vec2",0);a.fragment.uniforms.add(new k.Float2DrawUniform("blurSize",d=>d.blurSize),new m.Texture2DDrawUniform("blurInput",d=>d.blurInput)).main.add(l.glsl`vec2 highlightTextureSize = vec2(textureSize(blurInput,0));
vec2 center = texture(blurInput, sUV).rg;
if (vOutlinePossible == 0.0) {
fragSingleHighlight = center;
} else {
vec2 sum = center * 0.204164;
sum += texture(blurInput, sUV + blurSize * 1.407333).rg * 0.304005;
sum += texture(blurInput, sUV - blurSize * 1.407333).rg * 0.304005;
sum += texture(blurInput, sUV + blurSize * 3.294215).rg * 0.093913;
sum += texture(blurInput, sUV - blurSize * 3.294215).rg * 0.093913;
fragSingleHighlight = sum;
}`);return a}class f extends c.NoParameters{constructor(){super(...arguments);this.blurSize=g.create()}}c=Object.freeze(Object.defineProperty({__proto__:null,SingleHighlightBlurDrawParameters:f,build:e},Symbol.toStringTag,{value:"Module"}));b.SingleHighlightBlur=c;b.SingleHighlightBlurDrawParameters=f;b.build=e});