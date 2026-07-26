// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/shaderModules/glsl","../../../lib/VertexAttribute","./EdgeUtil.glsl"],function(d,a,g,e){d.UnpackAttributes=function(f,b){const c=b.type===e.EdgeType.Mixed;b=b.type===e.EdgeType.Solid;f.attributes.add(g.VertexAttribute.SIDENESS,"vec2");f.vertex.code.add(a.glsl`
    struct UnpackedAttributes {
      vec2 sideness;
      vec2 sidenessNorm;
      float lineWidthPixels;
      float extensionLengthPixels;
      ${a.If(c,"float type;")}
    };
  `).code.add(a.glsl`
    UnpackedAttributes unpackAttributes(ComponentData component) {
      vec2 sidenessNorm = sideness;
      vec2 sideness = sidenessNorm * 2.0 - 1.0;
      float extensionLengthPixels = component.extensionLength;
      float lineWidth = component.lineWidth;
      ${a.If(c,"if (component.type \x3c\x3d 0.0) {")}
      ${a.If(!b,"extensionLengthPixels *\x3d variantExtension * 2.0 - 1.0;")}
      ${a.If(c,"}")}
      return UnpackedAttributes(sideness, sidenessNorm, lineWidth, extensionLengthPixels ${a.If(c,", component.type")});
    }
  `)};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});