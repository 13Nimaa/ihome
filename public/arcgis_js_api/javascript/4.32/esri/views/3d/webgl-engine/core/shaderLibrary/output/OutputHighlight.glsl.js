// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../HighlightReadBitmap.glsl ../ShaderOutput ../../shaderModules/glsl ../../shaderModules/Integer2BindUniform ../../shaderModules/IntegerBindUniform ../../shaderModules/Texture2DBindUniform".split(" "),function(e,h,k,c,l,m,f){e.OutputHighlight=function(d,g){const {fragment:b}=d;g.output!==k.ShaderOutput.Highlight?b.code.add(c.glsl`void calculateOcclusionAndOutputHighlight() {}`):(b.uniforms.add(new f.Texture2DBindUniform("depthTexture",a=>a.mainDepth),new f.Texture2DBindUniform("highlightTexture",
a=>a.highlightMixTexture),new m.IntegerBindUniform("highlightLevel",a=>a.highlightLevel??0),new l.Integer2BindUniform("highlightMixOrigin",a=>a.highlightMixOrigin)),d.outputs.add("fragHighlight","vec2",0),d.include(h.HighlightReadBitmap),b.code.add(c.glsl`vec2 getAccumulatedHighlight() {
return texelFetch(highlightTexture, ivec2(gl_FragCoord.xy) - highlightMixOrigin, 0).rg;
}
void outputHighlight(bool occluded) {
if (highlightLevel == 0) {
uint bits = occluded ? 3u : 1u;
fragHighlight = vec2(float(bits) / 255.0, 0.0);
} else {
int ll = (highlightLevel & 3) << 1;
int li = (highlightLevel >> 2) & 3;
uint bits;
if (occluded) {
bits = 3u << ll;
} else {
bits = 1u << ll;
}
vec2 combinedHighlight = getAccumulatedHighlight();
uint accumulatedI = uint(combinedHighlight[li] * 255.0);
combinedHighlight[li] = float(bits | accumulatedI) / 255.0;
fragHighlight = combinedHighlight;
}
}
bool isHighlightOccluded() {
float sceneDepth = texelFetch(depthTexture, ivec2(gl_FragCoord.xy), 0).x;
return gl_FragCoord.z > sceneDepth + 5e-7;
}
void calculateOcclusionAndOutputHighlight() {
outputHighlight(isHighlightOccluded());
}`),g.canHaveOverlay&&b.code.add(c.glsl`void calculateOcclusionAndOutputHighlightOverlay(vec2 highlightToAdd) {
uint levelBits = readLevelBits(highlightToAdd, highlightLevel);
if ((levelBits & 1u) == 0u) { discard; }
outputHighlight(isHighlightOccluded());
}`))};Object.defineProperty(e,Symbol.toStringTag,{value:"Module"})});