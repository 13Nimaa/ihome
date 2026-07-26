// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ./AlignPixel.glsl ./HUDRenderStyle ../../shaderModules/Float4BindUniform ../../shaderModules/FloatBindUniform ../../shaderModules/glsl ../../shaderModules/Texture2DBindUniform".split(" "),function(c,e,d,f,g,h,k){c.HUDVisibility=function(b){b.vertex.uniforms.add(new g.FloatBindUniform("renderTransparentlyOccludedHUD",a=>a.hudRenderStyle===d.HUDRenderStyle.Occluded?1:a.hudRenderStyle===d.HUDRenderStyle.NotOccluded?0:.75),new f.Float4BindUniform("viewport",a=>a.camera.fullViewport),new k.Texture2DBindUniform("hudVisibilityTexture",
a=>a.hudVisibility?.getTexture()));b.vertex.include(e.AlignPixel);b.vertex.code.add(h.glsl`bool testHUDVisibility(vec4 posProj) {
vec4 posProjCenter = alignToPixelCenter(posProj, viewport.zw);
vec4 occlusionPixel = texture(hudVisibilityTexture, .5 + .5 * posProjCenter.xy / posProjCenter.w);
if (renderTransparentlyOccludedHUD > 0.5) {
return occlusionPixel.r * occlusionPixel.g > 0.0 && occlusionPixel.g * renderTransparentlyOccludedHUD < 1.0;
}
return occlusionPixel.r * occlusionPixel.g > 0.0 && occlusionPixel.g == 1.0;
}`)};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});