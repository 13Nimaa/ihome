// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../util/RgbaFloatEncoding.glsl ../util/View.glsl ../../shaderModules/Float4PassUniform ../../shaderModules/FloatBindUniform ../../shaderModules/FloatPassUniform ../../shaderModules/glsl ../../shaderModules/Texture2DPassUniform ../../../materials/stippleTextureRepository ../../../shaders/ensureColor4".split(" "),function(g,n,h,p,q,k,c,r,l,t){function m(d){const b=d.stipplePattern;return b?l.computeTextureSize(d.stipplePattern)/b.pixelRatio:1}g.LineStipple=function(d,b){if(b.stippleEnabled){var u=
!(b.draped&&b.stipplePreferContinuous),{vertex:e,fragment:f}=d;f.include(n.RgbaFloatEncoding);b.draped||(h.addCameraPosition(e,b),e.uniforms.add(new q.FloatBindUniform("worldToScreenPerDistanceRatio",({camera:a})=>1/a.perScreenPixelRatio)).code.add(c.glsl`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`));d.varyings.add("vStippleDistance","float");d.varyings.add("vStippleDistanceLimits","vec2");d.varyings.add("vStipplePatternStretch","float");e.code.add(c.glsl`
    float discretizeWorldToScreenRatio(float worldToScreenRatio) {
      float step = ${c.glsl.float(.4)};

      float discreteWorldToScreenRatio = log(worldToScreenRatio);
      discreteWorldToScreenRatio = ceil(discreteWorldToScreenRatio / step) * step;
      discreteWorldToScreenRatio = exp(discreteWorldToScreenRatio);
      return discreteWorldToScreenRatio;
    }
  `);e.code.add(c.glsl`vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {`);e.code.add(c.glsl`
    if (segmentLengthPseudoScreen >= ${u?"patternLength":"1e4"}) {
  `);h.addPixelRatio(e);e.code.add(c.glsl`float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
float segmentLengthScreenRounded = flooredRepetitions * patternLength;
float stretch = repetitions / flooredRepetitions;
vStipplePatternStretch = max(0.75, stretch);
return vec2(0.0, segmentLengthScreenRounded);
}
return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
}`);f.uniforms.add(new r.Texture2DPassUniform("stipplePatternTexture",a=>a.stippleTexture),new k.FloatPassUniform("stipplePatternSDFNormalizer",a=>(a=a.stipplePattern)?(Math.floor(.5*(l.computeLongestPattern(a)-1))+.5)/a.pixelRatio:1),new k.FloatPassUniform("stipplePatternPixelSizeInv",a=>1/m(a)));b.stippleOffColorEnabled&&f.uniforms.add(new p.Float4PassUniform("stippleOffColor",a=>t.ensureColor4(a.stippleOffColor)));f.code.add(c.glsl`float getStippleSDF(out bool isClamped) {
float stippleDistanceClamped = clamp(vStippleDistance, vStippleDistanceLimits.x, vStippleDistanceLimits.y);
vec2 aaCorrectedLimits = vStippleDistanceLimits + vec2(1.0, -1.0) / gl_FragCoord.w;
isClamped = vStippleDistance < aaCorrectedLimits.x || vStippleDistance > aaCorrectedLimits.y;
float u = stippleDistanceClamped * gl_FragCoord.w * stipplePatternPixelSizeInv * vLineSizeInv;
u = fract(u);
float encodedSDF = rgbaTofloat(texture(stipplePatternTexture, vec2(u, 0.5)));
float sdf = (encodedSDF * 2.0 - 1.0) * stipplePatternSDFNormalizer;
return (sdf - 0.5) * vStipplePatternStretch + 0.5;
}
float getStippleSDF() {
bool ignored;
return getStippleSDF(ignored);
}
float getStippleAlpha() {
bool isClamped;
float stippleSDF = getStippleSDF(isClamped);
float antiAliasedResult = clamp(stippleSDF * vLineWidth + 0.5, 0.0, 1.0);
return isClamped ? floor(antiAliasedResult + 0.5) : antiAliasedResult;
}`);f.code.add(c.glsl`
    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${c.If(!b.stippleOffColorEnabled,"if (stippleAlpha \x3c threshold) { discard; }")}
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${b.stippleOffColorEnabled?"mix(color, stippleOffColor, stippleAlpha)":"vec4(color.rgb, color.a * stippleAlpha)"};
    }
  `)}else d.fragment.code.add(c.glsl`float getStippleAlpha() { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`)};g.computePixelSize=m;Object.defineProperty(g,Symbol.toStringTag,{value:"Module"})});