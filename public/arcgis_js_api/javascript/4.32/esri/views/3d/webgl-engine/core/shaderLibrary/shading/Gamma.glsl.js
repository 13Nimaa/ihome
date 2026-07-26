// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../../../colorUtils","../../shaderModules/glsl"],function(b,c,a){b.Gamma=function(d){d.fragment.code.add(a.glsl`
    const float GAMMA = ${a.glsl.float(c.colorGamma)};
    const float INV_GAMMA = ${a.glsl.float(1/c.colorGamma)};

    vec4 delinearizeGamma(vec4 color) {
      return vec4(pow(color.rgb, vec3(INV_GAMMA)), color.a);
    }

    vec3 linearizeGamma(vec3 color) {
      return pow(color, vec3(GAMMA));
    }
  `)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});