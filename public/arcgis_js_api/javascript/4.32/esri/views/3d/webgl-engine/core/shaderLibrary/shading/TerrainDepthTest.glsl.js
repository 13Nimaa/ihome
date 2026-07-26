// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../output/ReadDepth.glsl","../../shaderModules/glsl","../../shaderModules/Texture2DBindUniform"],function(d,g,e,h){d.terrainDepthTest=function(b,{occlusionPass:a,terrainDepthTest:k,cullAboveTerrain:l}){const f=b.vertex,c=b.fragment;k?(b.varyings.add("viewPosDepth","float"),f.code.add("void forwardViewPosDepth(vec3 pos) {\n    viewPosDepth \x3d pos.z;\n  }"),c.include(g.ReadDepth),c.uniforms.add(new h.Texture2DBindUniform("terrainDepthTexture",m=>m.terrainDepth?.attachment)).code.add(e.glsl`
    ${a?"bool":"void"} discardByTerrainDepth() {
      float depth = texelFetch(terrainDepthTexture, ivec2(gl_FragCoord.xy), 0).r;
      float linearDepth = linearizeDepth(depth);
      ${a?"return viewPosDepth \x3c linearDepth \x26\x26 depth \x3c 1.0;":`if(viewPosDepth ${l?"\x3e":"\x3c\x3d"} linearDepth) discard;`}
    }`)):(f.code.add("void forwardViewPosDepth(vec3 pos) {}"),c.code.add(`${a?"bool":"void"} discardByTerrainDepth() { ${e.If(a,"return false;")}}`))};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});