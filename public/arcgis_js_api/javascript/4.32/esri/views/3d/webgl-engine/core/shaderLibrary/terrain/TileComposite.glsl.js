// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../../../../core/libs/gl-matrix-2/factories/vec2f64 ../../shaderModules/Float2PassUniform ../../shaderModules/FloatPassUniform ../../shaderModules/glsl ../../../lib/VertexAttribute ../../../../../webgl/NoParameters".split(" "),function(b,e,f,g,h,d,k){class l extends k.NoParameters{constructor(){super(...arguments);this.scale=1;this.offset=e.ZEROS}}b.TileComposite=function(a){a.attributes.add(d.VertexAttribute.POSITION,"vec2");a.attributes.add(d.VertexAttribute.UV0,"vec2");a.varyings.add("uv",
"vec2");a.varyings.add("vuv","vec2");a.vertex.uniforms.add(new g.FloatPassUniform("scale",c=>c.scale),new f.Float2PassUniform("offset",c=>c.offset));a.vertex.main.add(h.glsl`gl_Position = vec4(position, 0.0, 1.0);
uv = uv0 * scale + offset;
vuv = uv0;`)};b.TileCompositePassParameters=l;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});