// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./util/View.glsl","../shaderModules/FloatBindUniform","../shaderModules/FloatPassUniform","../shaderModules/glsl"],function(c,e,f,g,h){c.ScreenSizeScaling=function(a,d){d.screenSizeEnabled&&(a=a.vertex,e.addCameraPosition(a,d),a.uniforms.add(new f.FloatBindUniform("perScreenPixelRatio",b=>b.camera.perScreenPixelRatio),new g.FloatPassUniform("screenSizeScale",b=>b.screenSizeScale)).code.add(h.glsl`float computeRenderPixelSizeAt( vec3 pWorld ){
vec3 viewForward = - vec3(view[0][2], view[1][2], view[2][2]);
float viewDirectionDistance = abs(dot(viewForward, pWorld - cameraPosition));
return viewDirectionDistance * perScreenPixelRatio;
}
vec3 screenSizeScaling(vec3 position, vec3 anchor){
return position * screenSizeScale * computeRenderPixelSizeAt(anchor) + anchor;
}`))};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});