// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../core/screenUtils ./vec42 ../core/libs/gl-matrix-2/factories/vec4f64 ../views/3d/webgl-engine/core/shaderModules/BooleanPassUniform ../views/3d/webgl-engine/core/shaderModules/Float4PassUniform ../views/3d/webgl-engine/core/shaderModules/glsl ../views/3d/webgl-engine/core/shaderModules/Texture2DPassUniform ../views/3d/webgl-engine/lib/VertexAttribute ../views/webgl/NoParameters ../views/webgl/ShaderBuilder".split(" "),function(c,d,u,e,l,v,f,g,w,x,y){function m(){const b=new y.ShaderBuilder;
b.attributes.add(w.VertexAttribute.POSITION,"vec2");b.vertex.uniforms.add(new v.Float4PassUniform("drawPosition",(a,h)=>{const k=h.camera.pixelRatio,z=a.magnifier.offset.x*k,A=a.magnifier.offset.y*k;d.screenPointObjectToArray(a.magnifier.position,n);const p=h.camera.screenToRender(n,B);a=Math.ceil(k*a.magnifier.size);const {fullWidth:q,fullHeight:r}=h.camera;return u.set(C,-1+(p[0]+z)/q*2,-1+(p[1]-A)/r*2,a/q*2,a/r*2)}));b.varyings.add("vUV","vec2");b.vertex.main.add(f.glsl`vUV = position;
gl_Position = vec4(drawPosition.xy + vec2(position - 0.5) * drawPosition.zw, 0.0, 1.0);`);b.fragment.uniforms.add(new g.Texture2DPassUniform("textureInput",a=>a.input));b.fragment.uniforms.add(new g.Texture2DPassUniform("textureMask",a=>a.mask));b.fragment.uniforms.add(new g.Texture2DPassUniform("textureOverlay",a=>a.overlay));b.fragment.uniforms.add(new l.BooleanPassUniform("maskEnabled",a=>a.magnifier.maskEnabled));b.fragment.uniforms.add(new l.BooleanPassUniform("overlayEnabled",a=>a.magnifier.overlayEnabled));
b.fragment.code.add(f.glsl`const float barrelFactor = 1.1;
vec2 barrel(vec2 uv) {
vec2 uvn = uv * 2.0 - 1.0;
if (uvn.x == 0.0 && uvn.y == 0.0) {
return vec2(0.5, 0.5);
}
float theta = atan(uvn.y, uvn.x);
float r = pow(length(uvn), barrelFactor);
return r * vec2(cos(theta), sin(theta)) * 0.5 + 0.5;
}`);b.fragment.main.add(f.glsl`float mask = maskEnabled ? texture(textureMask, vUV).a : 1.0;
vec4 inputColor = texture(textureInput, barrel(vUV)) * mask;
vec4 overlayColor = overlayEnabled ? texture(textureOverlay, vUV) : vec4(0);
fragColor = overlayColor + (1.0 - overlayColor.a) * inputColor;`);return b}class t extends x.NoParameters{constructor(){super(...arguments);this.input=this.overlay=this.mask=null;this.size=0}}const n=d.createScreenPointArray(),B=d.createRenderScreenPointArray(),C=e.create();e=Object.freeze(Object.defineProperty({__proto__:null,MagnifierPassParameters:t,build:m},Symbol.toStringTag,{value:"Module"}));c.Magnifier=e;c.MagnifierPassParameters=t;c.build=m});