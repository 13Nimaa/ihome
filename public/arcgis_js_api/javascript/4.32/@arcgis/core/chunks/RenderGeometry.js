/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{_ as e}from"./tslib.es6.js";import t from"../core/Evented.js";import{o as r,h as i}from"../core/lang.js";import{s as o}from"./ensureType.js";import{c as a,g as s}from"./maybe.js";import{M as n,P as l}from"../core/scheduling.js";import{watch as c,initial as h,syncAndInitial as d,on as u}from"../core/reactiveUtils.js";import{B as g,g as p}from"../core/Accessor.js";import{property as f}from"../core/accessorSupport/decorators/property.js";import{L as m}from"./Logger.js";import{subclass as v}from"../core/accessorSupport/decorators/subclass.js";import{C as x,w as _,m as y,i as C,v as w,G as b,b as S,c as T}from"./mat4.js";import{q as R,n as O,s as D,i as P,h as I,a as M,e as F,y as E,m as A,f as j}from"./vec3.js";import{a as L,f as H,o as V}from"./vec3f64.js";import{f as z,G as N,D as W,b as U,a as G}from"./GridLocalOriginFactory.js";import{d as q}from"./debugFlags2.js";import{c as k,D as B,h as Z,E as Q,w as X,o as Y}from"./aaBoundingRect.js";import{C as $,e as J,f as K,i as ee,a as te,d as re,P as ie,I as oe,F as ae,S as se,D as ne,A as le}from"./SceneLighting.js";import{S as ce,o as he,M as de,U as ue,i as ge,F as pe,T as fe}from"./Matrix4BindUniform.js";import me from"../views/3d/webgl/RenderCamera.js";import{c as ve,Z as xe}from"./vec4f64.js";import{g as _e}from"./glsl.js";import{c as ye}from"./colorUtils.js";import{Q as Ce,b as we,k as be,h as Se,Z as Te,g as Re,l as Oe,ad as De,af as Pe,p as Ie,q as Me,R as Fe,J as Ee,a2 as Ae,aa as je}from"./StencilUtils.js";import{s as Le}from"./unitUtils.js";import{c as He,l as Ve,a as ze}from"./mathUtils.js";import{s as Ne}from"./signal.js";import{I as We,c as Ue}from"./mat4f64.js";import{d as Ge,h as qe,a as ke}from"./axisAngleDegrees.js";import{h as Be,c as Ze}from"./weather.js";import{B as Qe,S as Xe}from"./ScreenSpacePass.glsl.js";import{B as Ye}from"./BindType.js";import{F as $e}from"./Float4DrawUniform.js";import{N as Je}from"./NoParameters.js";import{S as Ke}from"./ShaderBuilder.js";import{S as et}from"./RenderPlugin.js";import{g as tt,a as rt,e as it,h as ot,p as at,s as st,d as nt,n as lt,i as ct,m as ht}from"./vec2.js";import{InternalRenderCategory as dt}from"../views/3d/webgl.js";import ut from"../views/3d/webgl/RenderNode.js";import{c as gt}from"./vec2f64.js";import{m as pt,p as ft,d as mt}from"./renderState.js";import{i as vt}from"./HighlightDefaults.js";import{R as xt}from"./basicInterfaces.js";import{D as _t,R as yt}from"./Material.js";import{V as Ct}from"./VertexAttribute.js";import{D as wt,c as bt,b as St,l as Tt,U as Rt,d as Ot,j as Dt}from"./enums.js";import{V as Pt}from"./VertexElementDescriptor.js";import{V as It}from"./VertexArrayObject2.js";import{B as Mt}from"./VertexArrayObject.js";import{a as Ft,T as Et}from"./Texture.js";import{N as At}from"./NestedMap.js";import{a as jt,l as Lt,v as Ht,b as Vt}from"./InterleavedLayout.js";import{H as zt}from"./HUDRenderStyle.js";import{c as Nt}from"./mat3f64.js";import{s as Wt,t as Ut}from"./vec4.js";import{V as Gt}from"./ViewingMode.js";import{S as qt,p as kt}from"./ShaderTechniqueConfiguration.js";import{U as Bt}from"./RibbonLineMaterial.js";import{T as Zt,n as Qt}from"./Scheduler.js";import{N as Xt,b as Yt,g as $t}from"./sphere.js";import{m as Jt}from"./mathUtils2.js";var Kt,er,tr,rr,ir,or,ar,sr,nr,lr;!function(e){e[e.ADD=0]="ADD",e[e.UPDATE=1]="UPDATE",e[e.REMOVE=2]="REMOVE"}(Kt||(Kt={})),function(e){e[e.NONE=0]="NONE",e[e.VISIBILITY=1]="VISIBILITY",e[e.GEOMETRY=2]="GEOMETRY",e[e.TRANSFORMATION=4]="TRANSFORMATION",e[e.HIGHLIGHT=8]="HIGHLIGHT",e[e.OCCLUDEE=16]="OCCLUDEE"}(er||(er={})),function(e){e[e.INNER=0]="INNER",e[e.OUTER=1]="OUTER"}(tr||(tr={})),function(e){e[e.REGULAR=0]="REGULAR",e[e.HAS_NORTH_POLE=1]="HAS_NORTH_POLE",e[e.HAS_SOUTH_POLE=2]="HAS_SOUTH_POLE",e[e.HAS_BOTH_POLES=3]="HAS_BOTH_POLES"}(rr||(rr={})),function(e){e[e.FADING=0]="FADING",e[e.IMMEDIATE=1]="IMMEDIATE",e[e.UNFADED=2]="UNFADED"}(ir||(ir={}));class cr{constructor(){this._extent=k(),this.resolution=0,this.renderLocalOrigin=z(0,0,0,"O"),this.pixelRatio=1,this.mapUnitsPerPixel=1,this.canvasGeometries=new hr}get extent(){return this._extent}setupGeometryViewsCyclical(e){this.setupGeometryView();const t=.001*e.range;if(this._extent[0]-t<=e.min){const t=this.canvasGeometries.extents[this.canvasGeometries.numViews++];B(this._extent,e.range,0,t)}if(this._extent[2]+t>=e.max){const t=this.canvasGeometries.extents[this.canvasGeometries.numViews++];B(this._extent,-e.range,0,t)}}setupGeometryView(){this.canvasGeometries.numViews=1,Z(this.canvasGeometries.extents[0],this._extent)}hasSomeSizedView(){for(let e=0;e<this.canvasGeometries.numViews;e++){const t=this.canvasGeometries.extents[e];if(t[0]!==t[2]&&t[1]!==t[3])return!0}return!1}}class hr{constructor(){this.extents=[k(),k(),k()],this.numViews=0}}!function(e){e[e.Color=0]="Color",e[e.ColorNoRasterImage=1]="ColorNoRasterImage",e[e.Highlight=2]="Highlight",e[e.WaterNormal=3]="WaterNormal",e[e.Occluded=4]="Occluded",e[e.ObjectAndLayerIdColor=5]="ObjectAndLayerIdColor"}(or||(or={}));class dr{constructor(e,t,r){this._fbos=e,this._format=t,this._name=r}get valid(){return null!=this._handle?.getTexture()}dispose(){this._handle=a(this._handle)}get texture(){return this._handle?.getTexture()}bind(e,t,r){this._handle&&this._handle.fbo?.width===t&&this._handle.fbo?.height===r||(this._handle?.release(),this._handle=this._fbos.acquire(t,r,this._name,this._format)),e.bindFramebuffer(this._handle?.fbo)}generateMipMap(){this._handle?.getTexture()?.descriptor?.hasMipmap&&this._handle?.getTexture()?.generateMipmap()}}class ur{constructor(e,t,r,i,o=$.RGBA_MIPMAP){this.output=r,this.content=i,this.fbo=new dr(e,o,t)}get valid(){return this.fbo.valid}}class gr{constructor(e){this.targets=[new ur(e,"overlay color",ce.Color,or.Color),new ur(e,"overlay IM color",ce.Color,or.ColorNoRasterImage),new ur(e,"overlay highlight",ce.Highlight,or.Highlight,$.RG),new ur(e,"overlay water",ce.Normal,or.WaterNormal),new ur(e,"overlay occluded",ce.Color,or.Occluded)],he()&&this.targets.push(new ur(e,"overlay olid",ce.ObjectAndLayerIdColor,or.ObjectAndLayerIdColor,$.RGBA))}getTexture(e){return this.targets[e]?.fbo.texture}dispose(){for(const e of this.targets)e.fbo.dispose()}computeValidity(){return this.targets.reduce(((e,t,r)=>t.valid?e|=1<<r:e),0)}}function pr(e){e.fragment.code.add(_e`float normals2FoamIntensity(vec3 n, float waveStrength){
float normalizationFactor =  max(0.015, waveStrength);
return max((n.x + n.y)*0.3303545/normalizationFactor + 0.3303545, 0.0);
}`)}function fr(e){e.fragment.code.add(_e`vec3 foamIntensity2FoamColor(float foamIntensityExternal, float foamPixelIntensity, vec3 skyZenitColor, float dayMod){
return foamIntensityExternal * (0.075 * skyZenitColor * pow(foamPixelIntensity, 4.) +  50.* pow(foamPixelIntensity, 23.0)) * dayMod;
}`)}function mr(e){e.fragment.code.add(_e`
    const float GAMMA = ${_e.float(ye)};
    const float INV_GAMMA = ${_e.float(1/ye)};

    vec4 delinearizeGamma(vec4 color) {
      return vec4(pow(color.rgb, vec3(INV_GAMMA)), color.a);
    }

    vec3 linearizeGamma(vec3 color) {
      return pow(color, vec3(GAMMA));
    }
  `)}function vr(e,t){if(!t.screenSpaceReflections)return;const r=e.fragment;r.include(Ce),r.uniforms.add(new we("nearFar",(e=>e.camera.nearFar)),new be("depthMap",(e=>e.depth?.attachment)),new de("proj",(e=>e.camera.projectionMatrix)),new Se("invResolutionHeight",(e=>1/e.camera.height)),new de("reprojectionMatrix",(e=>e.ssr.reprojectionMatrix))).code.add(_e`
  vec2 reprojectionCoordinate(vec3 projectionCoordinate)
  {
    vec4 zw = proj * vec4(0.0, 0.0, -projectionCoordinate.z, 1.0);
    vec4 reprojectedCoord = reprojectionMatrix * vec4(zw.w * (projectionCoordinate.xy * 2.0 - 1.0), zw.z, zw.w);
    reprojectedCoord.xy /= reprojectedCoord.w;
    return reprojectedCoord.xy * 0.5 + 0.5;
  }

  const int maxSteps = ${t.highStepCount?"150":"75"};

  vec4 applyProjectionMat(mat4 projectionMat, vec3 x)
  {
    vec4 projectedCoord =  projectionMat * vec4(x, 1.0);
    projectedCoord.xy /= projectedCoord.w;
    projectedCoord.xy = projectedCoord.xy*0.5 + 0.5;
    return projectedCoord;
  }

  vec3 screenSpaceIntersection(vec3 dir, vec3 startPosition, vec3 viewDir, vec3 normal)
  {
    vec3 viewPos = startPosition;
    vec3 viewPosEnd = startPosition;

    // Project the start position to the screen
    vec4 projectedCoordStart = applyProjectionMat(proj, viewPos);
    vec3  Q0 = viewPos / projectedCoordStart.w; // homogeneous camera space
    float k0 = 1.0/ projectedCoordStart.w;

    // advance the position in the direction of the reflection
    viewPos += dir;

    vec4 projectedCoordVanishingPoint = applyProjectionMat(proj, dir);

    // Project the advanced position to the screen
    vec4 projectedCoordEnd = applyProjectionMat(proj, viewPos);
    vec3  Q1 = viewPos / projectedCoordEnd.w; // homogeneous camera space
    float k1 = 1.0/ projectedCoordEnd.w;

    // calculate the reflection direction in the screen space
    vec2 projectedCoordDir = (projectedCoordEnd.xy - projectedCoordStart.xy);
    vec2 projectedCoordDistVanishingPoint = (projectedCoordVanishingPoint.xy - projectedCoordStart.xy);

    float yMod = min(abs(projectedCoordDistVanishingPoint.y), 1.0);

    float projectedCoordDirLength = length(projectedCoordDir);
    float maxSt = float(maxSteps);

    // normalize the projection direction depending on maximum steps
    // this determines how blocky the reflection looks
    vec2 dP = yMod * (projectedCoordDir)/(maxSt * projectedCoordDirLength);

    // Normalize the homogeneous camera space coordinates
    vec3  dQ = yMod * (Q1 - Q0)/(maxSt * projectedCoordDirLength);
    float dk = yMod * (k1 - k0)/(maxSt * projectedCoordDirLength);

    // initialize the variables for ray marching
    vec2 P = projectedCoordStart.xy;
    vec3 Q = Q0;
    float k = k0;
    float rayStartZ = -startPosition.z; // estimated ray start depth value
    float rayEndZ = -startPosition.z;   // estimated ray end depth value
    float prevEstimateZ = -startPosition.z;
    float rayDiffZ = 0.0;
    float dDepth;
    float depth;
    float rayDiffZOld = 0.0;

    // early outs
    if (dot(normal, dir) < 0.0 || dot(-viewDir, normal) < 0.0)
      return vec3(P, 0.0);
    float dDepthBefore = 0.0;

    for(int i = 0; i < maxSteps-1; i++)
    {
      depth = -linearDepthFromTexture(depthMap, P); // get linear depth from the depth buffer

      // estimate depth of the marching ray
      rayStartZ = prevEstimateZ;
      dDepth = -rayStartZ - depth;
      rayEndZ = (dQ.z * 0.5 + Q.z)/ ((dk * 0.5 + k));
      rayDiffZ = rayEndZ- rayStartZ;
      prevEstimateZ = rayEndZ;

      if(-rayEndZ > nearFar[1] || -rayEndZ < nearFar[0] || P.y < 0.0  || P.y > 1.0 )
      {
        return vec3(P, 0.);
      }

      // If we detect a hit - return the intersection point, two conditions:
      //  - dDepth > 0.0 - sampled point depth is in front of estimated depth
      //  - if difference between dDepth and rayDiffZOld is not too large
      //  - if difference between dDepth and 0.025/abs(k) is not too large
      //  - if the sampled depth is not behind far plane or in front of near plane

      if((dDepth) < 0.025/abs(k) + abs(rayDiffZ) && dDepth > 0.0 && depth > nearFar[0] && depth < nearFar[1] && abs(P.y - projectedCoordStart.y) > invResolutionHeight)
      {
        float weight = dDepth / (dDepth - dDepthBefore);
        vec2 Pf = mix(P - dP, P, 1.0 - weight);
        if (abs(Pf.y - projectedCoordStart.y) > invResolutionHeight) {
          return vec3(Pf, depth);
        }
        else {
          return vec3(P, depth);
        }
      }

      // continue with ray marching
      P = clamp(P + dP, vec2(0.0), vec2(0.999));
      Q.z += dQ.z;
      k += dk;
      rayDiffZOld = rayDiffZ;
      dDepthBefore = dDepth;
    }
    return vec3(P, 0.0);
  }
  `)}!function(e){e[e.Material=0]="Material",e[e.ShadowMap=1]="ShadowMap",e[e.Highlight=2]="Highlight",e[e.ViewshedShadowMap=3]="ViewshedShadowMap"}(ar||(ar={})),function(e){e[e.Idle=0]="Idle",e[e.Rendering=1]="Rendering",e[e.Ready=2]="Ready",e[e.Fading=3]="Fading"}(sr||(sr={})),function(e){e[e.RG=0]="RG",e[e.BA=1]="BA",e[e.COUNT=2]="COUNT"}(nr||(nr={}));class xr{constructor(){this.startTime=0,this._data=Ne(null),this._readChannels=nr.RG,this.parallax=new _r,this.parallaxNew=new _r,this._anchorPoint=L(),this._fadeState=Ne(lr.HIDE),this._fadeFactor=Ne(1)}get data(){return this._data.value}set data(e){this._data.value=e}get readChannels(){return this._readChannels}get fadeState(){return this._fadeState.value}get fadeFactor(){return this._fadeFactor.value}get opacity(){switch(this.fadeState){case lr.HIDE:return 0;case lr.FADE_OUT:return 1-this.fadeFactor;case lr.FADE_IN:return this.fadeFactor;case lr.SHOW:case lr.CROSS_FADE:return 1}}fade(e,t,r){this.isFading&&this.fadeFactor<1&&(this._fadeFactor.value=r?He((t-this.startTime)/(br*r),0,1):1,1===this.fadeFactor&&this._endFade()),this._evaluateState(e,t),this._updateParallax(e)}_evaluateState(e,t){const r=e.relativeElevation,i=this._updateAnchorPoint(e);var o;(r>1.7*Be||r<-1e4||i>Tr)&&this.opacity>0?this._startFade(lr.HIDE,t):this.isFading||(r>Be||r<-.35*Be||i>Sr*Tr?this.opacity>0&&this._startFade(lr.FADE_OUT,t):null==(o=this.data)||o.running||(0===this.opacity?this._startFade(lr.FADE_IN,t):this.data.state===sr.Ready&&(this.fadeState===lr.SHOW?this._startFade(lr.CROSS_FADE,t):this._startFade(lr.SHOW,t))))}_updateParallax(e){const t=R(e.eye);this.parallax.radiusCurvatureCorrection=.84*Math.sqrt(Math.max(t-Le.radius*Le.radius,0))/Math.sqrt(t),qe(yr,this.parallax.anchorPoint,Cr),x(this.parallax.transform,We,Cr[3],ke(Cr)),qe(yr,this.parallaxNew.anchorPoint,Cr),x(this.parallaxNew.transform,We,Cr[3],ke(Cr))}_updateAnchorPoint(e){return O(this._anchorPoint,e.eye),D(this._anchorPoint,this._anchorPoint,Le.radius),this.fadeState===lr.HIDE&&this.data?.state===sr.Ready?(P(this.parallax.anchorPoint,this._anchorPoint),0):I(M(wr,this.parallax.anchorPoint,this._anchorPoint))}requestFade(){this._fadeFactor.value=0}_startFade(e,t){switch(this._fadeState.value=e,this.startTime=t,e){case lr.CROSS_FADE:this.requestFade(),this._switchReadChannels(),P(this.parallaxNew.anchorPoint,this._anchorPoint);break;case lr.FADE_IN:this.requestFade(),this._switchReadChannels(),P(this.parallax.anchorPoint,this._anchorPoint),P(this.parallaxNew.anchorPoint,this._anchorPoint);break;case lr.FADE_OUT:this.requestFade();break;case lr.SHOW:this._switchReadChannels(),P(this.parallax.anchorPoint,this._anchorPoint),P(this.parallaxNew.anchorPoint,this._anchorPoint),this._endFade();break;case lr.HIDE:this._endFade()}}_endFade(){switch(this._fadeFactor.value=1,this.data&&this.data.state!==sr.Ready&&(this.data.state=sr.Idle),this.fadeState){case lr.CROSS_FADE:P(this.parallax.anchorPoint,this.parallaxNew.anchorPoint),this._fadeState.value=lr.SHOW;break;case lr.FADE_IN:this._fadeState.value=lr.SHOW;break;case lr.FADE_OUT:this._fadeState.value=lr.HIDE;break;case lr.SHOW:case lr.HIDE:break;default:r(this.fadeState)}}_switchReadChannels(){this.data?.state===sr.Ready&&(this._readChannels=1-this._readChannels,this.data.state=sr.Fading)}get isFading(){return this.fadeState===lr.FADE_OUT||this.fadeState===lr.FADE_IN||this.fadeState===lr.CROSS_FADE}}!function(e){e[e.HIDE=0]="HIDE",e[e.FADE_IN=1]="FADE_IN",e[e.SHOW=2]="SHOW",e[e.CROSS_FADE=3]="CROSS_FADE",e[e.FADE_OUT=4]="FADE_OUT"}(lr||(lr={}));class _r{constructor(){this.anchorPoint=L(),this.radiusCurvatureCorrection=0,this.transform=Ue()}}const yr=H(0,0,1),Cr=Ge(),wr=L(),br=1.25,Sr=.5,Tr=2e5;class Rr extends ue{constructor(e,t){super(e,"samplerCube",Ye.Bind,((r,i)=>r.bindTexture(e,t(i))))}}function Or(e){const t=e.fragment;t.constants.add("radiusCloudsSquared","float",Dr).code.add(_e`vec3 intersectWithCloudLayer(vec3 dir, vec3 cameraPosition, vec3 spherePos) {
float B = 2.0 * dot(cameraPosition, dir);
float C = dot(cameraPosition, cameraPosition) - radiusCloudsSquared;
float det = B * B - 4.0 * C;
float pointIntDist = max(0.0, 0.5 *(-B + sqrt(det)));
return (cameraPosition + dir * pointIntDist) - spherePos;
}`),t.uniforms.add(new Se("radiusCurvatureCorrection",(({clouds:e})=>e.parallax.radiusCurvatureCorrection))).code.add(_e`vec3 correctForPlanetCurvature(vec3 dir) {
dir.z = dir.z * (1.0 - radiusCurvatureCorrection) + radiusCurvatureCorrection;
return dir;
}`),t.code.add(_e`vec3 rotateDirectionToAnchorPoint(mat4 rotMat, vec3 inVec) {
return (rotMat * vec4(inVec, 0.0)).xyz;
}`),J(t),K(t);const r=H(.28,.175,.035);t.constants.add("RIM_COLOR","vec3",r),t.code.add(_e`
    vec3 calculateCloudColor(vec3 cameraPosition, vec3 worldSpaceRay, vec4 clouds) {
      float upDotLight = dot(cameraPosition, mainLightDirection);
      float dirDotLight = max(dot(worldSpaceRay, mainLightDirection), 0.0);
      float sunsetTransition = clamp(pow(max(upDotLight, 0.0), ${_e.float(.3)}), 0.0, 1.0);

      // Base color of the clouds that depends on lighting of the sun and sky
      vec3 ambientLight = calculateAmbientIrradiance(cameraPosition,  0.0);
      vec3 combinedLight = clamp((mainLightIntensity + ambientLight )/PI, vec3(0.0), vec3(1.0));
      vec3 baseCloudColor = pow(combinedLight * pow(clouds.xyz, vec3(GAMMA)), vec3(INV_GAMMA));

      // Rim light around the edge of the clouds simulating scattering of the direct lun light
      float scatteringMod = max(clouds.a < 0.5 ? clouds.a / 0.5 : - clouds.a / 0.5 + 2.0, 0.0);
      float rimLightIntensity = 0.5 + 0.5 * pow(max(upDotLight, 0.0), 0.35);
      vec3 directSunScattering = RIM_COLOR * rimLightIntensity * (pow(dirDotLight, ${_e.float(140)})) * scatteringMod;

      // Brighten the clouds around the sun at the sunsets
      float additionalLight = ${_e.float(.2)} * pow(dirDotLight, ${_e.float(10)}) * (1. - pow(sunsetTransition, ${_e.float(.3)})) ;

      return vec3(baseCloudColor * (1.0 + additionalLight) + directSunScattering);
    }
  `),t.uniforms.add(new Qe("readChannelsRG",(e=>e.clouds.readChannels===nr.RG)),new Rr("cubeMap",(e=>e.clouds.data?.cubeMap?.colorTexture??null))).code.add(_e`vec4 sampleCloud(vec3 rayDir, bool readOtherChannel) {
vec4 s = texture(cubeMap, rayDir);
bool readRG = readChannelsRG ^^ readOtherChannel;
s = readRG ? vec4(vec3(s.r), s.g) : vec4(vec3(s.b), s.a);
return length(s) == 0.0 ? vec4(s.rgb, 1.0) : s;
}`),t.uniforms.add(new Te("anchorPoint",(e=>e.clouds.parallax.anchorPoint)),new Te("anchorPointNew",(e=>e.clouds.parallaxNew.anchorPoint)),new de("rotationClouds",(e=>e.clouds.parallax.transform)),new de("rotationCloudsNew",(e=>e.clouds.parallaxNew.transform)),new Se("cloudsOpacity",(e=>e.clouds.opacity)),new Se("fadeFactor",(e=>e.clouds.fadeFactor)),new Qe("crossFade",(e=>e.clouds.fadeState===lr.CROSS_FADE))).code.add(_e`vec4 renderClouds(vec3 worldRay, vec3 cameraPosition) {
vec3 intersectionPoint = intersectWithCloudLayer(worldRay, cameraPosition, anchorPoint);
vec3 worldRayRotated = rotateDirectionToAnchorPoint(rotationClouds, normalize(intersectionPoint));
vec3 worldRayRotatedCorrected = correctForPlanetCurvature(worldRayRotated);
vec4 cloudData = sampleCloud(worldRayRotatedCorrected, crossFade);
vec3 cameraPositionN = normalize(cameraPosition);
vec4 cloudColor = vec4(calculateCloudColor(cameraPositionN, worldRay, cloudData), cloudData.a);
if(crossFade) {
intersectionPoint = intersectWithCloudLayer(worldRay, cameraPosition, anchorPointNew);
worldRayRotated = rotateDirectionToAnchorPoint(rotationCloudsNew, normalize(intersectionPoint));
worldRayRotatedCorrected = correctForPlanetCurvature(worldRayRotated);
cloudData = sampleCloud(worldRayRotatedCorrected, false);
vec4 cloudColorNew = vec4(calculateCloudColor(cameraPositionN, worldRay, cloudData), cloudData.a);
cloudColor = mix(cloudColor, cloudColorNew, fadeFactor);
}
float totalTransmittance = length(cloudColor.rgb) == 0.0 ?
1.0 :
clamp(cloudColor.a * cloudsOpacity + (1.0 - cloudsOpacity), 0.0 , 1.0);
return vec4(cloudColor.rgb, totalTransmittance);
}`)}const Dr=(Le.radius+Ze)**2;function Pr(e){e.code.add(_e`vec3 tonemapACES(vec3 x) {
return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}`)}function Ir(e,t){e.include(ee,t),e.include(mr),e.include(fr),t.cloudReflections&&e.include(Or),e.include(vr,t);const r=e.fragment;r.include(Pr),r.constants.add("fresnelSky","vec3",[.02,1,15]),r.constants.add("fresnelMaterial","vec2",[.02,.1]),r.constants.add("roughness","float",.015),r.constants.add("foamIntensityExternal","float",1.7),r.constants.add("ssrIntensity","float",.65),r.constants.add("ssrHeightFadeStart","float",te),r.constants.add("ssrHeightFadeEnd","float",re),r.constants.add("waterDiffusion","float",.92),r.constants.add("waterSeaColorMod","float",.8),r.constants.add("correctionViewingPowerFactor","float",.4),r.constants.add("skyZenitColor","vec3",[.52,.68,.9]),r.constants.add("skyColor","vec3",[.67,.79,.9]),r.constants.add("cloudFresnelModifier","vec2",[1.2,.01]),r.code.add(_e`PBRShadingWater shadingInfo;
vec3 getSkyGradientColor(in float cosTheta, in vec3 horizon, in vec3 zenit) {
float exponent = pow((1.0 - cosTheta), fresnelSky[2]);
return mix(zenit, horizon, exponent);
}`),r.uniforms.add(new Se("lightingSpecularStrength",(e=>e.lighting.mainLight.specularStrength)),new Se("lightingEnvironmentStrength",(e=>e.lighting.mainLight.environmentStrength))),r.code.add(_e`vec3 getSeaColor(in vec3 n, in vec3 v, in vec3 l, vec3 color, in vec3 lightIntensity, in vec3 localUp, in float shadow, float foamIntensity, vec3 viewPosition, vec3 position) {
float reflectionHit = 0.0;
float reflectionHitDiffused = 0.0;
vec3 seaWaterColor = linearizeGamma(color);
vec3 h = normalize(l + v);
shadingInfo.NdotV = clamp(dot(n, v), 0.001, 1.0);
shadingInfo.VdotN = clamp(dot(v, n), 0.001, 1.0);
shadingInfo.NdotH = clamp(dot(n, h), 0.0, 1.0);
shadingInfo.VdotH = clamp(dot(v, h), 0.0, 1.0);
shadingInfo.LdotH = clamp(dot(l, h), 0.0, 1.0);
float upDotV = max(dot(localUp,v), 0.0);
vec3 skyHorizon = linearizeGamma(skyColor);
vec3 skyZenit = linearizeGamma(skyZenitColor);
vec3 skyColor = getSkyGradientColor(upDotV, skyHorizon, skyZenit );
float upDotL = max(dot(localUp,l),0.0);
float daytimeMod = 0.1 + upDotL * 0.9;
skyColor *= daytimeMod;
float shadowModifier = clamp(shadow, 0.8, 1.0);
vec3 fresnelModifier = fresnelReflection(shadingInfo.VdotN, vec3(fresnelSky[0]), fresnelSky[1]);
vec3 reflSky = lightingEnvironmentStrength * fresnelModifier * skyColor * shadowModifier;
vec3 reflSea = seaWaterColor * mix(skyColor, upDotL * lightIntensity * LIGHT_NORMALIZATION, 2.0 / 3.0) * shadowModifier;
vec3 specular = vec3(0.0);
if(upDotV > 0.0 && upDotL > 0.0) {
vec3 specularSun = brdfSpecularWater(shadingInfo, roughness, vec3(fresnelMaterial[0]), fresnelMaterial[1]);
vec3 incidentLight = lightIntensity * LIGHT_NORMALIZATION * shadow;
float NdotL = clamp(dot(n, l), 0.0, 1.0);
specular = lightingSpecularStrength * NdotL * incidentLight * specularSun;
}
vec3 foam = vec3(0.0);
if(upDotV > 0.0) {
foam = foamIntensity2FoamColor(foamIntensityExternal, foamIntensity, skyZenitColor, daytimeMod);
}
float correctionViewingFactor = pow(max(dot(v, localUp), 0.0), correctionViewingPowerFactor);
vec3 normalCorrectedClouds = mix(localUp, n, correctionViewingFactor);
vec3 reflectedWorld = normalize(reflect(-v, normalCorrectedClouds));`),t.cloudReflections&&r.uniforms.add(new Se("cloudsOpacity",(e=>e.clouds.opacity))).code.add(_e`vec4 cloudsColor = renderClouds(reflectedWorld, position);
cloudsColor.a = 1.0 - cloudsColor.a;
cloudsColor = pow(cloudsColor, vec4(GAMMA));
cloudsColor *= clamp(fresnelModifier.y * cloudFresnelModifier[0] - cloudFresnelModifier[1], 0.0, 1.0) * cloudsOpacity;`),t.screenSpaceReflections?r.uniforms.add(new de("view",(e=>e.camera.viewMatrix)),new be("lastFrameColorTexture",(e=>e.ssr.lastFrameColor?.getTexture())),new Se("fadeFactorSSR",(e=>e.ssr.fadeFactor))).code.add(_e`vec3 viewDir = normalize(viewPosition);
vec4 viewNormalVectorCoordinate = view * vec4(n, 0.0);
vec3 viewNormal = normalize(viewNormalVectorCoordinate.xyz);
vec4 viewUp = view * vec4(localUp, 0.0);
vec3 viewNormalCorrectedSSR = mix(viewUp.xyz, viewNormal, correctionViewingFactor);
vec3 reflected = normalize(reflect(viewDir, viewNormalCorrectedSSR));
vec3 hitCoordinate = screenSpaceIntersection(reflected, viewPosition, viewDir, viewUp.xyz);
vec3 reflectedColor = vec3(0.0);
if (hitCoordinate.z > 0.0)
{
vec2 reprojectedCoordinate = reprojectionCoordinate(hitCoordinate);
vec2 dCoords = smoothstep(0.3, 0.6, abs(vec2(0.5, 0.5) - hitCoordinate.xy));
float heightMod = smoothstep(ssrHeightFadeEnd, ssrHeightFadeStart, -viewPosition.z);
reflectionHit = clamp(1.0 - (1.3 * dCoords.y), 0.0, 1.0) * heightMod * fadeFactorSSR;
reflectionHitDiffused = waterDiffusion * reflectionHit;
reflectedColor = linearizeGamma(texture(lastFrameColorTexture, reprojectedCoordinate).xyz) *
reflectionHitDiffused * fresnelModifier.y * ssrIntensity;
}
float seaColorMod =  mix(waterSeaColorMod, waterSeaColorMod * 0.5, reflectionHitDiffused);
vec3 waterRenderedColor = tonemapACES((1.0 - reflectionHitDiffused) * reflSky + reflectedColor +
reflSea * seaColorMod + specular + foam);`):r.code.add(_e`vec3 waterRenderedColor = tonemapACES(reflSky + reflSea * waterSeaColorMod + specular + foam);`),t.cloudReflections?t.screenSpaceReflections?r.code.add(_e`return waterRenderedColor * (1.0 - (1.0 - reflectionHit) * cloudsColor.a) + (1.0 - reflectionHit) * cloudsColor.xyz;
}`):r.code.add(_e`return waterRenderedColor * (1.0 - cloudsColor.a) + cloudsColor.xyz;
}`):r.code.add(_e`return waterRenderedColor;
}`)}var Mr;function Fr(e,t){const{vertex:r,fragment:i}=e;r.uniforms.add(new $e("overlayTexOffset",((e,t)=>function(e,t){const r=t.overlay?.overlays[tr.INNER]?.extent;Q(r)&&(Lr[0]=e.toMapSpace[0]/X(r)-r[0]/X(r),Lr[1]=e.toMapSpace[1]/Y(r)-r[1]/Y(r));const i=t.overlay?.overlays[tr.OUTER]?.extent;return Q(i)&&(Lr[2]=e.toMapSpace[0]/X(i)-i[0]/X(i),Lr[3]=e.toMapSpace[1]/Y(i)-i[1]/Y(i)),Lr}(e,t))),new $e("overlayTexScale",((e,t)=>function(e,t){const r=t.overlay?.overlays[tr.INNER]?.extent;Q(r)&&(Lr[0]=e.toMapSpace[2]/X(r),Lr[1]=e.toMapSpace[3]/Y(r));const i=t.overlay?.overlays[tr.OUTER]?.extent;return Q(i)&&(Lr[2]=e.toMapSpace[2]/X(i),Lr[3]=e.toMapSpace[3]/Y(i)),Lr}(e,t)))),i.constants.add("overlayOpacity","float",1),i.uniforms.add(new Oe("ovColorTex",((e,t)=>jr(e,t)))),Ar(e,t)}function Er(e,t){const{vertex:r,fragment:i}=e;r.uniforms.add(new Hr("overlayTexOffset"),new Hr("overlayTexScale")),i.uniforms.add(new Re("overlayOpacity",(e=>e.overlayOpacity)),new Oe("ovColorTex",((e,t)=>t.overlay?.getTexture(e.overlayContent)))),Ar(e,t)}function Ar(e,t){const r=t.pbrMode===ie.Water||t.pbrMode===ie.WaterOnIntegratedMesh||t.pbrMode===ie.TerrainWithWater;r&&e.include(Ir,t);const{vertex:i,fragment:o}=e;e.varyings.add("vtcOverlay","vec4"),i.code.add(_e`void setOverlayVTC(in vec2 uv) {
vtcOverlay = vec4(uv, uv) * overlayTexScale + overlayTexOffset;
}`),o.code.add(_e`bool isValid(vec2 uv, vec2 dxdy) {
return (uv.x >= 0.0 + dxdy.x) && (uv.x <= 1.0 - dxdy.x) && (uv.y >= 0.0 + dxdy.y) && (uv.y <= 1.0 - dxdy.y);
}
vec4 getOverlayColor(sampler2D ov0Tex, vec4 texCoords) {
vec4 color0 = texture(ov0Tex, vec2(texCoords.x * 0.5, texCoords.y));
vec4 color1 = texture(ov0Tex, vec2(texCoords.z * 0.5 + 0.5, texCoords.w));
bool isValid0 = isValid(texCoords.xy, fwidth(texCoords.xy));
bool isValid1 = isValid(texCoords.zw, vec2(0.0, 0.0));
return mix(color1 * float(isValid1), color0, float(isValid0));
}`),o.code.add(_e`vec4 getCombinedOverlayColor() {
return overlayOpacity * getOverlayColor(ovColorTex, vtcOverlay);
}`),o.code.add(_e`vec4 getOverlayColorTexel() {
vec4 texCoords = vtcOverlay;
vec2 texDim =  vec2(textureSize(ovColorTex, 0));
vec4 color0 = texelFetch(ovColorTex, ivec2(vec2(texCoords.x * 0.5, texCoords.y) * texDim), 0);
vec4 color1 = texelFetch(ovColorTex, ivec2(vec2(texCoords.z * 0.5 + 0.5, texCoords.w) * texDim), 0);
bool isValid0 = isValid(texCoords.xy, fwidth(texCoords.xy));
bool isValid1 = isValid(texCoords.zw, vec2(0.0, 0.0));
return mix(color1 * float(isValid1), color0, float(isValid0));
}`),o.code.add(_e`vec2 getAllOverlayHighlightValuesEncoded() {
vec4 texCoords = vtcOverlay;
vec2 uvInner = texCoords.xy;
vec2 uvOuter = texCoords.zw;
bool isValidInner = isValid(uvInner, fwidth(uvInner));
bool isValidOuter = isValid(uvOuter, vec2(0.0, 0.0));
vec2 texelCoordInner = uvInner * vec2(0.5, 1.0);
vec2 texelCoordOuter = uvOuter * vec2(0.5, 1.0) + vec2(0.5,0.0);
vec2 texDim =  vec2(textureSize(ovColorTex, 0));
vec2 texelValueInner = texelFetch(ovColorTex, ivec2(texelCoordInner * texDim), 0).rg;
vec2 texelValueOuter = texelFetch(ovColorTex, ivec2(texelCoordOuter * texDim), 0).rg;
return
isValidInner ? texelValueInner :
isValidOuter ? texelValueOuter :
vec2(0.0);
}`),r&&(J(o),K(o),o.code.add(_e`vec4 getOverlayWaterColor(vec4 maskInput, vec4 colorInput, vec3 vposEyeDir,
float shadow, vec3 localUp, mat3 tbn, vec3 position, vec3 positionWorld) {
vec3 n = normalize(tbn *  (2.0 * maskInput.rgb - vec3(1.0)));
vec3 v = vposEyeDir;
vec3 final = getSeaColor(n, v, mainLightDirection, colorInput.rgb, mainLightIntensity, localUp, 1.0 - shadow, maskInput.w, position, positionWorld);
return vec4(final, colorInput.w);
}`))}function jr(e,t){return e.identifier===ar.Material&&ge(e.output)?t.overlay?.getTexture(or.ColorNoRasterImage):e.identifier===ar.Material&&e.output===ce.ObjectAndLayerIdColor?t.overlay?.getTexture(or.ObjectAndLayerIdColor):e.identifier===ar.Highlight?t.overlay?.getTexture(or.Highlight):null}!function(e){e[e.Disabled=0]="Disabled",e[e.Enabled=1]="Enabled",e[e.EnabledWithWater=2]="EnabledWithWater",e[e.COUNT=3]="COUNT"}(Mr||(Mr={}));const Lr=ve();class Hr extends ue{constructor(e){super(e,"vec4")}}class Vr extends Je{constructor(){super(...arguments),this.color=H(1,1,1)}}const zr=Object.freeze(Object.defineProperty({__proto__:null,TextureOnlyPassParameters:Vr,build:function(){const e=new Ke;return e.include(Xe),e.fragment.uniforms.add(new Oe("tex",(e=>e.texture)),new pe("uColor",(e=>e.color))),e.fragment.main.add(_e`vec4 texColor = texture(tex, uv);
fragColor = texColor * vec4(uColor, 1.0);`),e}},Symbol.toStringTag,{value:"Module"}));class Nr extends ue{constructor(e,t){super(e,"ivec2",Ye.Pass,((r,i,o)=>r.setUniform2iv(e,t(i,o))))}}class Wr extends Je{}const Ur=32,Gr=Object.freeze(Object.defineProperty({__proto__:null,HighlightDownsampleDrawParameters:Wr,blurSize:.4,build:function(){const e=new Ke,{outputs:t,fragment:r}=e;return e.include(Xe),r.uniforms.add(new fe("textureInput",(e=>e.input))),r.constants.add("outlineWidth","int",Math.ceil(9)),r.constants.add("cellSize","int",Ur),t.add("fragGrid","vec2"),r.main.add(_e`ivec2 inputTextureSize = textureSize(textureInput, 0);
ivec2 cellBottomLeftCornerInput = ivec2(floor(gl_FragCoord.xy) * vec2(cellSize));
ivec2 coordMid =  cellBottomLeftCornerInput + ivec2(cellSize >> 1);
uvec2 centreTexel = uvec2( texelFetch(textureInput, coordMid, 0).rg * 255.0) & uvec2(0x55u);
float marginSquare = float(outlineWidth*outlineWidth);
uvec2 outputValue = centreTexel & uvec2(0x55u);
for(int y = -outlineWidth; y <= cellSize + outlineWidth; y+=2) {
int dy = y < 0 ? -y : y > cellSize ? y-cellSize : 0;
int xMargin = dy > 0 ? int(ceil(sqrt(marginSquare - float(dy*dy)))) : outlineWidth;
for(int x = -xMargin; x <= cellSize + xMargin; x+=2) {
ivec2 coord = cellBottomLeftCornerInput + ivec2(x, y);
uvec2[4] texels = uvec2[4] (
uvec2(texelFetch(textureInput,coord+ivec2(0,0),0).rg * 255.0) & uvec2(0x55u),
uvec2(texelFetch(textureInput,coord+ivec2(1,0),0).rg * 255.0) & uvec2(0x55u),
uvec2(texelFetch(textureInput,coord+ivec2(0,1),0).rg * 255.0) & uvec2(0x55u),
uvec2(texelFetch(textureInput,coord+ivec2(1,1),0).rg * 255.0) & uvec2(0x55u)
);
if (texels[0] == texels[1] && texels[1] == texels[2] && texels[2] == texels[3] && texels[3] ==  centreTexel) {
continue;
}
for (int i=0; i<4; ++i){
outputValue |= ((texels[i] ^ centreTexel) << 1);
outputValue |= texels[i];
}
}
}
fragGrid = vec2(outputValue) / 255.0;`),e},gridCellPixelSize:Ur,outlineSize:9},Symbol.toStringTag,{value:"Module"}));function qr(e){const{vertex:t}=e;t.uniforms.add(new Oe("coverageTexture",(e=>e.coverageTexture)),new Nr("highlightRenderCellCount",(e=>tt(kr,e.horizontalCellCount,e.verticalCellCount))),new Nr("highlightTextureResolution",(({highlightTexture:e})=>tt(kr,e.descriptor.width,e.descriptor.height))),new oe("highlightLevel",(e=>e.highlightLevel))).constants.add("cellSize","int",Ur),e.varyings.add("sUV","vec2"),e.varyings.add("vOutlinePossible","float"),t.code.add(_e`const ivec2 cellVertices[4] = ivec2[4](ivec2(0,0), ivec2(1,0), ivec2(0,1), ivec2(1,1));`).main.add(_e`int cellIndex = gl_InstanceID;
int cellX = cellIndex % highlightRenderCellCount[0];
int cellY = (cellIndex - cellX) / highlightRenderCellCount[0];
ivec2 cellPos = ivec2(cellX, cellY);
uvec2 covTexel = uvec2(texelFetch(coverageTexture, cellPos, 0).rg * 255.0);
int channelIndex = (highlightLevel >> 2) & 3;
uint channelValue = covTexel[channelIndex];
int highlightIndex = (highlightLevel & 3) << 1;
bool covered = ((channelValue >> highlightIndex) & 1u) == 1u;
if (!covered) {
gl_Position = vec4(0.0);
return;
}
vOutlinePossible = (((channelValue >> highlightIndex) & 2u) == 2u) ? 1.0 : 0.0;
ivec2 iPosInCell = cellVertices[gl_VertexID];
vec2 sPos = vec2(cellPos * cellSize + iPosInCell * (cellSize));
vec2 vPos = sPos / vec2(highlightTextureResolution);
sUV = vPos;
gl_Position = vec4(2.0 * vPos - vec2(1.0), 0.0, 1.0);`)}const kr=gt(),Br=Object.freeze(Object.defineProperty({__proto__:null,build:function(){const e=new Ke;e.include(qr);const{fragment:t}=e;return t.uniforms.add(new Oe("highlightTexture",(e=>e.highlightTexture)),new Oe("highlightOptionsTexture",(e=>e.highlightOptionsTexture)),new Re("pixelRatio",(e=>e.pixelRatio)),new Re("occludedIntensityFactor",(e=>e.occludedFactor)),new De("maxHighlightLevel",(e=>e.highlights.length-1))),t.constants.add("pixelSampleScale","float",1),e.include(Pe),t.code.add(_e`const float pascal17[9] = float[9](12870.0, 11440.0, 8008.0, 4368.0, 1820.0, 560.0, 120.0, 16.0, 1.0);
const float denom17 =  65536.0;
float colorWeight[16] = float[16](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
float colorOcclusion[16] = float[16](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
float weights[16] = float[16](0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0,0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
void applyTexel(vec2 texel, float weight) {
if (texel != vec2(0.0)){
int maxChannel = (maxHighlightLevel >> 2) & 1;
for (int channelIndex = 0; channelIndex <= maxChannel; ++channelIndex){
uint channel = readChannel(texel, channelIndex << 2);
int firstIndex = channelIndex << 2;
int maxIndex  = min(firstIndex + 3, maxHighlightLevel);
for (int highlightIndex = firstIndex; highlightIndex <= maxIndex; ++highlightIndex ) {
uint v = readChannelBits(channel, highlightIndex);
if ((v & 1u) == 1u){
colorWeight[highlightIndex] += weight;
if ((v & 2u) == 2u){
colorOcclusion[highlightIndex] += weight;
}
}
}
}
}
}
vec2 readTexel(ivec2 iuv, int du, int dv) {
return texelFetch(highlightTexture, iuv + ivec2(du, dv), 0).rg;
}
void readAndApplyTexel(ivec2 iuv, int du, int dv, float weight) {
vec2 texel = readTexel(iuv, du, dv);
applyTexel(texel, weight);
}
void readAndApply2TexelsU(ivec2 iuv, int du, int dv, float weight) {
readAndApplyTexel(iuv, -du, dv, weight);
readAndApplyTexel(iuv, +du, dv, weight);
}
float getWeight(int pixelDistance) {
float scaledDistance = float(pixelDistance) * pixelSampleScale / pixelRatio;
float d0f = floor(scaledDistance);
int d0 = int(d0f);
if (d0 >= 8){
return 0.0;
}
float w0 = pascal17[d0];
float w1 = pascal17[d0+1];
float f =  scaledDistance - d0f;
return mix(w0, w1, f);
}`),t.main.add(_e`vec2 highlightTextureSize = vec2(textureSize(highlightTexture,0));
ivec2 iuv = ivec2(sUV * highlightTextureSize);
vec2 centerTexel = texelFetch(highlightTexture, iuv, 0).rg;
bool outlinePossible = false;
if (vOutlinePossible > 0.0){
for (int highlightLevel=0; highlightLevel<= maxHighlightLevel; ++highlightLevel) {
if ((readLevelBits(centerTexel,highlightLevel) & 1u) == 0u) {
outlinePossible = true;
break;
}
}
}
if (outlinePossible) {
int maxPixelDistance = clamp(int(8.0 * pixelRatio / pixelSampleScale), 2, 16);
float weightSum = 0.0;
for(int y = 0; y <= maxPixelDistance; ++y) {
float w = getWeight(y);
weights[y] = w;
weightSum += w * (y == 0 ? 1.0 : 2.0);
}
for(int y = 0; y <= maxPixelDistance; ++y) {
weights[y] = weights[y] / weightSum;
}
float weight0 = weights[0];
applyTexel(centerTexel, weight0 * weight0);
for(int y = 0; y <= maxPixelDistance; y += 1) {
float yFactor = weights[y];
if (y != 0) {
float xFactor = weight0;
float weight = xFactor * yFactor;
if (weight > 0.0) {
readAndApplyTexel(iuv, 0, +y, weight);
readAndApplyTexel(iuv, 0, -y, weight);
}
}
for(int x = 1; x <= maxPixelDistance; x += 1) {
float xFactor = weights[x];
float weight = xFactor * yFactor;
if (weight > 0.0) {
readAndApply2TexelsU(iuv, x, +y, weight);
if (y != 0){
readAndApply2TexelsU(iuv, x, -y, weight);
}
}
}
}
} else {
applyTexel(centerTexel, 1.0);
}
int frontColorIndex = 999;
int maxColorIndex = 0;
for (int i = 0; i <= maxHighlightLevel; ++i) {
if (colorWeight[i] > 0.0){
frontColorIndex = min(frontColorIndex, i);
maxColorIndex = max(maxColorIndex, i);
}
}
if (frontColorIndex == 999){
fragColor = vec4(0.0);
return;
}
vec4 accumulatedColor = vec4(0.0);
for (int curColorIndex = frontColorIndex; curColorIndex <= maxColorIndex; ++curColorIndex) {
float curColorWeight = colorWeight[curColorIndex];
if (curColorWeight <= 0.01){
continue;
}
uint vc = readLevelBits(centerTexel, curColorIndex);
bool centerFilled = (vc & 1u) == 1u;
bool centerOccluded = (vc & 3u) == 3u;
float curColorOcclusion = colorOcclusion[curColorIndex];
bool occluded = centerFilled ? centerOccluded : curColorOcclusion > 0.5 * curColorWeight;
int colorChannel = centerFilled ? 0 : 1;
vec4 colorBase = texelFetch(highlightOptionsTexture, ivec2(curColorIndex, colorChannel), 0);
float occlusionFactor = occluded ? occludedIntensityFactor : 1.0;
float outlineFactor = centerFilled ? 1.0 : smoothstep(0.0, 0.03, curColorWeight);
float intensity = colorBase.a * occlusionFactor * outlineFactor;
vec3 currentColor = colorBase.rgb;
float a0 = accumulatedColor.a;
float a1 = intensity;
float alpha = clamp(a0 + a1 - a0 * a1, 0.0, 1.0);
if (alpha > 0.001){
vec3 blendedColor = ((1.0 - a1) * a0 * accumulatedColor.rgb + a1 * currentColor) / alpha;
accumulatedColor = vec4(blendedColor, alpha);
}
}
fragColor = accumulatedColor;`),e}},Symbol.toStringTag,{value:"Module"}));class Zr extends Ie{constructor(e,t){super(e,t,new Me(Br,(()=>Promise.resolve().then((()=>Br)))))}initializePipeline(){return pt({blending:ft,colorWrite:mt})}}class Qr extends Ie{constructor(e,t){super(e,t,new Me(Gr,(()=>Promise.resolve().then((()=>Gr)))))}initializePipeline(){return pt({colorWrite:mt})}}class Xr extends Je{constructor(){super(...arguments),this.occludedFactor=vt,this.verticalCellCount=0,this.horizontalCellCount=0,this.highlightLevel=0,this.pixelRatio=1}}const Yr=Object.freeze(Object.defineProperty({__proto__:null,build:function(){const e=new Ke;e.include(qr),e.include(Pe);const{fragment:t}=e;return e.outputs.add("fragSingleHighlight","vec2",0),t.uniforms.add(new Oe("highlightTexture",(e=>e.highlightTexture)),new oe("highlightLevel",(e=>e.highlightLevel))),t.main.add(_e`ivec2 iuv = ivec2(gl_FragCoord.xy);
vec2 inputTexel = texelFetch(highlightTexture, iuv, 0).rg;
uint bits = readLevelBits(inputTexel, highlightLevel);
bool hasHighlight = (bits & 1u) == 1u;
bool hasOccluded  = (bits & 2u) == 2u;
fragSingleHighlight = vec2(hasHighlight ? 1.0 : 0.0, hasOccluded ? 1.0 : 0.0);`),e}},Symbol.toStringTag,{value:"Module"}));class $r extends Ie{constructor(e,t){super(e,t,new Me(Yr,(()=>Promise.resolve().then((()=>Yr)))))}initializePipeline(){return pt({colorWrite:mt})}}const Jr=Object.freeze(Object.defineProperty({__proto__:null,build:function(){const e=new Ke;e.include(qr);const{fragment:t}=e;return t.uniforms.add(new Oe("blurInput",(e=>e.singleHighlightBlurTexture)),new ae("blurSize",(e=>e.blurSize)),new Oe("highlightTexture",(e=>e.highlightTexture)),new Oe("highlightOptionsTexture",(e=>e.highlightOptionsTexture)),new oe("highlightLevel",(e=>e.highlightLevel)),new Re("occludedIntensityFactor",(e=>e.occludedFactor))),t.constants.add("inner","float",1-8.6/9),e.include(Pe),t.main.add(_e`vec2 highlightTextureSize = vec2(textureSize(highlightTexture,0));
vec2 uv = sUV;
vec2 center = texture(blurInput, uv).rg;
vec2 blurredHighlightValue = (vOutlinePossible == 0.0)
? center
: center * 0.204164
+ texture(blurInput, uv + blurSize * 1.407333).rg * 0.304005
+ texture(blurInput, uv - blurSize * 1.407333).rg * 0.304005
+ texture(blurInput, uv + blurSize * 3.294215).rg * 0.093913
+ texture(blurInput, uv - blurSize * 3.294215).rg * 0.093913;
float highlightIntensity = blurredHighlightValue.r;
float occlusionWeight = blurredHighlightValue.g;
if (highlightIntensity <= 0.01) {
discard;
}
vec4 fillColor    = texelFetch(highlightOptionsTexture, ivec2(highlightLevel, 0), 0);
vec4 outlineColor = texelFetch(highlightOptionsTexture, ivec2(highlightLevel, 1), 0);
vec2 centerTexel = texelFetch(highlightTexture, ivec2(uv * highlightTextureSize), 0).rg;
uint centerBits = readLevelBits(centerTexel, highlightLevel);
bool centerFilled = (centerBits & 1u) == 1u;
bool centerOccluded = (centerBits & 3u) == 3u;
bool occluded = centerOccluded || (0.5 * highlightIntensity < occlusionWeight);
float occlusionFactor = occluded ? occludedIntensityFactor : 1.0;
float outlineFactor = centerFilled ? 1.0 : smoothstep(0.0, inner, highlightIntensity);
float fillFactor = centerFilled ? 1.0 : 0.0;
vec4 baseColor = mix(outlineColor, fillColor, fillFactor);
float intensity = baseColor.a * occlusionFactor * outlineFactor;
fragColor = vec4(baseColor.rgb, intensity);`),e}},Symbol.toStringTag,{value:"Module"}));class Kr extends Ie{constructor(e,t){super(e,t,new Me(Jr,(()=>Promise.resolve().then((()=>Jr)))))}initializePipeline(){return pt({blending:ft,colorWrite:mt})}}class ei extends Je{constructor(){super(...arguments),this.blurSize=gt()}}const ti=Object.freeze(Object.defineProperty({__proto__:null,SingleHighlightBlurDrawParameters:ei,build:function(){const e=new Ke;return e.include(qr),e.outputs.add("fragSingleHighlight","vec2",0),e.fragment.uniforms.add(new ae("blurSize",(e=>e.blurSize)),new fe("blurInput",(e=>e.blurInput))).main.add(_e`vec2 highlightTextureSize = vec2(textureSize(blurInput,0));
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
}`),e}},Symbol.toStringTag,{value:"Module"}));class ri extends Ie{constructor(e,t){super(e,t,new Me(ti,(()=>Promise.resolve().then((()=>ti)))))}initializePipeline(){return pt({colorWrite:mt})}}const ii=[],oi=[new Pt(Ct.POSITION,3,wt.FLOAT,0,12)],ai=[new Pt(Ct.POSITION,2,wt.FLOAT,0,8)],si=[new Pt(Ct.POSITION,2,wt.FLOAT,0,16),new Pt(Ct.UV0,2,wt.FLOAT,8,16)];let ni=class extends ut{constructor(){super(...arguments),this.produces=dt.HIGHLIGHTS,this.consumes={required:[dt.HIGHLIGHTS,"highlights"]},this._useMultipleHighlights=!1,this._downsampleDrawParameters=new Wr,this._passParameters=new Xr,this._singleHighlightBlurDrawParameters=new ei,this._grid=new li}initialize(){this.addHandles([c((()=>this._updateOptionsTexture()),(()=>{}),h)])}destroy(){this._grid.coverage=a(this._grid.coverage),this._grid.vao=s(this._grid.vao),this._passParameters.highlightOptionsTexture=a(this._passParameters.highlightOptionsTexture)}_updateOptionsTexture(){if(null==this._passParameters.highlightOptionsTexture){const e=new Ft(16,2);e.internalFormat=bt.RGBA,e.samplingMode=St.NEAREST,this._passParameters.highlightOptionsTexture=new Et(this.renderingContext,e,null)}this._passParameters.highlightOptionsTexture.setData(function(e){const t=new Uint8Array(128);let r=0;for(const i of e){const e=4*r,o=4*r+64;++r;const{color:a}=i,s=i.haloColor??a;t[e+0]=a.r,t[e+1]=a.g,t[e+2]=a.b,t[e+3]=i.fillOpacity*a.a*255,t[o+0]=s.r,t[o+1]=s.g,t[o+2]=s.b,t[o+3]=i.haloOpacity*s.a*255}return t}(this.view.state.highlights)),this.requestRender(xt.UPDATE)}precompile(){this.techniques.precompile(Qr),this._useMultipleHighlights?this.techniques.precompile(Zr):(this.techniques.precompile($r),this.techniques.precompile(ri),this.techniques.precompile(Kr))}render(e){const t=e.find((({name:e})=>e===dt.HIGHLIGHTS)),{techniques:r,bindParameters:i,_passParameters:o,renderingContext:a}=this;if(!i.decorations)return t;const s=r.get(Qr);if(!s.compiled)return this.requestRender(xt.UPDATE),t;const n=e.find((({name:e})=>"highlights"===e)).getTexture(),l=()=>{this._gridUpdateResources(n);const e=this._gridComputeCoverage(s,n,i),{horizontalCellCount:t,verticalCellCount:r}=e;return o.horizontalCellCount=t,o.verticalCellCount=r,o.coverageTexture=e.coverage?.getTexture(),e},c=e=>{const t=e.verticalCellCount*e.horizontalCellCount;a.bindVAO(e.vao),a.drawElementsInstanced(Ot.TRIANGLES,6,wt.UNSIGNED_BYTE,0,t)},{camera:h}=i,d=()=>{a.bindFramebuffer(t.fbo),a.setViewport4fv(h.fullViewport)};return this._useMultipleHighlights?this._renderMultiple(n,l,c,d):this._renderSingle(n,l,c,d),o.highlightTexture=null,o.coverageTexture=null,t}_renderMultiple(e,t,r,i){const{techniques:o,bindParameters:a,_passParameters:s,renderingContext:n}=this,l=o.get(Zr);if(!l.compiled)return void this.requestRender(xt.UPDATE);const c=t();s.highlightTexture=e,s.pixelRatio=a.camera.pixelRatio,n.bindTechnique(l,a,s),i(),r(c)}_renderSingle(e,t,r,i){const{fboCache:o,techniques:a,bindParameters:s,_passParameters:n,renderingContext:l}=this,c=a.get($r),h=a.get(ri),d=a.get(Kr);if(!d.compiled||!h.compiled||!c.compiled)return void this.requestRender(xt.UPDATE);const u=t(),{width:g,height:p}=e.descriptor;n.highlightTexture=e;const{camera:f}=s,{fullWidth:m,fullHeight:v,pixelRatio:x}=f,_=Math.ceil(m/x),y=Math.ceil(v/x),{_singleHighlightBlurDrawParameters:C}=this,w=this.view._stage.renderView.renderer,{highlights:b}=s;for(let e=0;e<b.length;++e){const{name:t}=b[e];if(!w.hasHighlightOptions(t))continue;n.highlightLevel=e,l.setClearColor(0,0,0,0);const a=o.acquire(g,p,"single highlight",$.RG);l.bindFramebuffer(a.fbo),l.setViewport(0,0,g,p),l.clear(Tt.COLOR),l.bindTechnique(c,s,n),r(u),C.blurInput=a.getTexture(),tt(C.blurSize,1/_,0);const f=o.acquire(_,y,"single highlight blur h",$.RG);l.unbindTexture(f.fbo?.colorTexture),l.bindFramebuffer(f.fbo),l.setViewport(0,0,_,y),l.clear(Tt.COLOR),l.bindTechnique(h,s,n,C),r(u),a.release(),tt(C.blurSize,0,1/y),n.singleHighlightBlurTexture=f.getTexture(),i(),l.bindTechnique(d,s,n,C),r(u),f.release()}}_gridUpdateResources(e){const t=this._grid,{width:r,height:i}=e.descriptor;if(t.horizontalCellCount=Math.ceil(r/Ur),t.verticalCellCount=Math.ceil(i/Ur),t.vao)return;const o=this.renderingContext,a=Mt.createIndex(o,Rt.STATIC_DRAW,hi);t.vao=new It(o,_t,new Map([["geometry",ii]]),new Map([["geometry",Mt.createVertex(o,Rt.STATIC_DRAW)]]),a)}_gridComputeCoverage(e,t,r){const i=this.renderingContext,o=this._grid,a=t.descriptor,s=Math.ceil(a.width/Ur),n=Math.ceil(a.height/Ur);this._downsampleDrawParameters.input=t,o.coverage?.release();const l=this.fboCache.acquire(s,n,"highlight coverage",$.RG);return o.coverage=l,i.bindFramebuffer(l.fbo),i.bindTechnique(e,r,this._passParameters,this._downsampleDrawParameters),i.setViewport(0,0,s,n),i.screen.draw(),o}get test(){}};e([f()],ni.prototype,"produces",void 0),e([f()],ni.prototype,"consumes",void 0),ni=e([v("esri.views.3d.webgl-engine.effects.highlight.Highlight")],ni);class li{constructor(){this.coverage=null,this.vao=null,this.verticalCellCount=0,this.horizontalCellCount=0,this.viewportWidth=0,this.viewportHeight=0}}let ci=0;const hi=new Uint8Array([0,1,2,2,1,3]);function di(e,t,r,i,o,a=0){const s=i.highlights,n=s.length>1?t.acquire(r.width,r.height,"highlight mix",$.RG):null;if(n){const t=e.getBoundFramebufferObject();e.bindFramebuffer(n.fbo),e.clearFramebuffer(xe),e.bindFramebuffer(t)}const l=n?.getTexture();i.highlightMixTexture=l,tt(i.highlightMixOrigin,a,0),s.forEach(((t,s)=>{s>0&&(e.bindTexture(l,Et.TEXTURE_UNIT_FOR_UPDATES),e.gl.copyTexSubImage2D(Dt.TEXTURE_2D,0,0,0,a,0,r.width,r.height),e.bindTexture(null,Et.TEXTURE_UNIT_FOR_UPDATES)),e.clear(Tt.DEPTH),i.highlightLevel=s,o()})),i.highlightLevel=null,i.highlightMixTexture=null,n?.release()}class ui{constructor(e,t,r,i){this._textures=e,this._techniques=t,this.materialChanged=r,this.requestRender=i,this._id2glMaterialRef=new At}dispose(){this._textures.destroy()}acquire(e,t,r){this._ownMaterial(e);const i=e.produces.get(t);if(!i?.(r))return null;let o=this._id2glMaterialRef.get(r,e.id);if(null==o){const t=e.createGLMaterial({material:e,techniques:this._techniques,textures:this._textures,output:r});o=new gi(t),this._id2glMaterialRef.set(r,e.id,o)}return o.ref(),o.glMaterial}release(e,t){const r=this._id2glMaterialRef.get(t,e.id);null!=r&&(r.unref(),r.referenced||(s(r.glMaterial),this._id2glMaterialRef.delete(t,e.id)))}_ownMaterial(e){e.repository&&e.repository!==this&&m.getLogger("esri.views.3d.webgl-engine.lib.GLMaterialRepository").error("Material is already owned by a different material repository"),e.repository=this}}class gi{constructor(e){this.glMaterial=e,this._refCnt=0}ref(){++this._refCnt}unref(){--this._refCnt,jt(this._refCnt>=0)}get referenced(){return this._refCnt>0}}var pi;!function(e){e[e.Immediate=0]="Immediate",e[e.FadeWithWeather=1]="FadeWithWeather"}(pi||(pi={}));class fi{constructor(e,t){this.width=e,this.height=t}}class mi{constructor(e){this.shadowMap=e,this.slot=Fe.OPAQUE_MATERIAL,this.slicePlane=null,this.hasOccludees=!1,this.enableFillLights=!0,this.oitPass=Ee.NONE,this.alignPixelEnabled=!1,this.decorations=!0,this.overlayStretch=1,this.viewshedEnabled=!1,this._camera=new me,this._inverseViewport=gt(),this._oldLighting=new se,this._newLighting=new se,this._fadedLighting=new se,this._lighting=this._newLighting,this.ssr=new vi,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.highlights=new Array,this.highlightOrderMap=new Map,this.highlightMixOrigin=gt(),this.highlightMixTexture=null,this.hudRenderStyle=zt.Occluded,this.hudOccludedFragmentOpacity=1,this.clouds=new xr,this.shadowHighlightsVisible=!1}get camera(){return this._camera}set camera(e){this._camera=e,this._inverseViewport[0]=1/e.fullViewport[2],this._inverseViewport[1]=1/e.fullViewport[3]}get inverseViewport(){return this._inverseViewport}get lighting(){return this._lighting}fadeLighting(){switch(this.clouds.fadeFactor){case 0:this._lighting=this._oldLighting;break;default:this._fadedLighting.lerpLighting(this._oldLighting,this._newLighting,this.clouds.fadeFactor),this._lighting=this._fadedLighting;break;case 1:this._lighting=this._newLighting,this._oldLighting.copyFrom(this._newLighting)}}updateLighting(e,t,r,i){this._oldLighting.copyFrom(this.lighting),this._newLighting.noonFactor=t,this._newLighting.globalFactor=r,this._newLighting.set(e),i===pi.FadeWithWeather&&this.clouds.requestFade(),this.fadeLighting()}get highlight(){return null==this.highlightLevel?null:this.highlights[this.highlightLevel]}}class vi{constructor(){this.fadeFactor=1,this.reprojectionMatrix=Ue()}}class xi{constructor(e,t){this.rctx=e,this.lastFrameCamera=new me,this.output=ce.Color,this.renderOccludedMask=yi,this.bind=new mi(t),this.bind.alignPixelEnabled=!0}}class _i extends xi{constructor(e,t,r){super(e,t),this.techniques=r,this.time=n(0)}}const yi=yt.Occlude|yt.OccludeAndTransparent|yt.OccludeAndTransparentStencil;let Ci=class extends me{constructor(){super(...arguments),this._projectionMatrix=Ue()}get projectionMatrix(){return this._projectionMatrix}};var wi;e([f()],Ci.prototype,"_projectionMatrix",void 0),e([f({readOnly:!0})],Ci.prototype,"projectionMatrix",null),Ci=e([v("esri.views.3d.webgl-engine.lib.CascadeCamera")],Ci),function(e){e[e.Highlight=0]="Highlight",e[e.ExcludeHighlight=1]="ExcludeHighlight"}(wi||(wi={}));class bi{constructor(){this.camera=new Ci,this.lightMat=Ue()}}class Si{constructor(){this.maxNumCascadesHighQuality=4,this.maxNumCascadesLowQuality=4,this.textureSizeModHighQuality=1.3,this.textureSizeModLowQuality=.9,this.splitSchemeLambda=0}}class Ti{constructor(e,t){this._fbos=e,this._viewingMode=t,this._enabled=!1,this._snapshots=new Array,this._textureHeight=0,this._numCascades=1,this.settings=new Si,this._projectionView=Ue(),this._projectionViewInverse=Ue(),this._modelViewLight=Ue(),this._cascadeDistances=[0,0,0,0,0],this._usedCascadeDistances=ve(),this._cascades=[new bi,new bi,new bi,new bi],this._lastOrigin=null,this._maxTextureWidth=Math.min(i("esri-mobile")?4096:16384,e.rctx.parameters.maxTextureSize)}dispose(){this.enabled=!1,this.disposeOffscreenBuffers()}get depthTexture(){return this._handle?.getTexture()}get _textureWidth(){return this._textureHeight*this._numCascades}get numCascades(){return this._numCascades}get cascadeDistances(){return Wt(this._usedCascadeDistances,this._cascadeDistances[0],this._numCascades>1?this._cascadeDistances[1]:1/0,this._numCascades>2?this._cascadeDistances[2]:1/0,this._numCascades>3?this._cascadeDistances[3]:1/0)}disposeOffscreenBuffers(){this._handle=a(this._handle),this._discardSnapshots()}set maxCascades(e){this.settings.maxNumCascadesHighQuality=He(Math.floor(e),1,4)}get maxCascades(){return this.settings.maxNumCascadesHighQuality}set enabled(e){this._enabled=e,e||this.disposeOffscreenBuffers()}get enabled(){return this._enabled}get ready(){return this._enabled&&null!=this.depthTexture}get cascades(){for(let e=0;e<this._numCascades;++e)ji[e]=this._cascades[e];return ji.length=this._numCascades,ji}start(e,t,r,i,o){jt(this.enabled);const{near:a,far:s}=function(e){let{near:t,far:r}=e;return t<2&&(t=2),r<2&&(r=2),t>=r&&(t=2,r=4),{near:t,far:r}}(r);this._computeCascadeDistances(a,s,i),this._textureHeight=this._computeTextureHeight(e,o,i),this._setupMatrices(e,t);const{viewMatrix:n,projectionMatrix:l}=e;for(let e=0;e<this._numCascades;++e)this._constructCascade(e,l,n,t);this._lastOrigin=null,this.clear()}finish(){jt(this.enabled),this._handle?.detachDepth()}getShadowMapMatrices(e){if(!this._lastOrigin||!F(e,this._lastOrigin)){this._lastOrigin=this._lastOrigin||L(),P(this._lastOrigin,e);for(let t=0;t<this._numCascades;++t){_(Li,this._cascades[t].lightMat,e);for(let e=0;e<16;++e)Hi[16*t+e]=Li[e]}}return Hi}moveSnapshot(e){jt(this.enabled),this._handle?.detachDepth(),this._snapshots[e]?.release(),this._snapshots[e]=this._handle,this._handle=null,this.clear()}copySnapshot(e){const t=this._handle?.getTexture()?.descriptor;if(!this.enabled||!t)return;this._snapshots[e]?.release();const{width:r,height:i}=t,o=e===wi.Highlight?"shadow highlight snapshot":"shadow no highlight snapshot";this._snapshots[e]=this._fbos.acquire(r,i,o,$.RGBA4);const a=this._fbos.rctx;this._bindFbo();const s=a.bindTexture(this._snapshots[e]?.getTexture(),Et.TEXTURE_UNIT_FOR_UPDATES);a.gl.copyTexSubImage2D(Dt.TEXTURE_2D,0,0,0,0,0,r,i),a.bindTexture(s,Et.TEXTURE_UNIT_FOR_UPDATES)}getSnapshot(e){return this.enabled?this._snapshots[e]?.getTexture():null}clear(){const e=this._fbos.rctx;this._ensureFbo(),this._bindFbo(),e.setClearColor(1,1,1,1),e.clear(Tt.COLOR|Tt.DEPTH)}_computeTextureHeight(e,t,r){const i=Math.min(window.devicePixelRatio,t)/e.pixelRatio,o=r?this.settings.textureSizeModHighQuality:this.settings.textureSizeModLowQuality,a=Ae(Math.floor(Math.max(e.fullWidth,e.fullHeight)*i*o)),s=Math.min(this._maxTextureWidth,this._numCascades*a);return je(s/this._numCascades)}_ensureFbo(){this._handle?.fbo?.width===this._textureWidth&&this._handle?.fbo.height===this._textureHeight||(this._handle?.release(),this._handle=this._fbos.acquire(this._textureWidth,this._textureHeight,"shadow map",$.RGBA4)),this._handle?.acquireDepth(ne.DEPTH16_BUFFER)}_discardSnapshot(e){this._snapshots[e]=a(this._snapshots[e])}_discardSnapshots(){for(let e=0;e<this._snapshots.length;++e)this._discardSnapshot(e);this._snapshots.length=0}_bindFbo(){this._fbos.rctx.bindFramebuffer(this._handle?.fbo)}_constructCascade(e,t,r,i){const o=this._cascades[e],a=-this._cascadeDistances[e],s=-this._cascadeDistances[e+1],n=(t[10]*a+t[14])/Math.abs(t[11]*a+t[15]),l=(t[10]*s+t[14])/Math.abs(t[11]*s+t[15]);jt(n<l);for(let e=0;e<8;++e){Wt(Oi,e%4==0||e%4==3?-1:1,e%4==0||e%4==1?-1:1,e<4?n:l,1);const t=Di[e];Ut(t,Oi,this._projectionViewInverse),t[0]/=t[3],t[1]/=t[3],t[2]/=t[3]}E(Ai,Di[0]),o.camera.viewMatrix=_(Ri,this._modelViewLight,Ai);for(let e=0;e<8;++e)A(Di[e],Di[e],o.camera.viewMatrix);let c=Di[0][2],h=Di[0][2];for(let e=1;e<8;++e)c=Math.min(c,Di[e][2]),h=Math.max(h,Di[e][2]);c-=200,h+=200,o.camera.near=-h,o.camera.far=-c,function(e,t,r,i,o){const a=1/Di[0][3],s=1/Di[4][3];jt(a<s);let n=a+Math.sqrt(a*s);const l=Math.sin(ze(e[2]*t[0]+e[6]*t[1]+e[10]*t[2]));n/=l,function(e,t,r,i,o,a,s,n){tt(Vi,0,0);for(let t=0;t<4;++t)rt(Vi,Vi,e[t]);it(Vi,Vi,.25),tt(zi,0,0);for(let t=4;t<8;++t)rt(zi,zi,e[t]);it(zi,zi,.25),ot(Ni[0],e[4],e[5],.5),ot(Ni[1],e[5],e[6],.5),ot(Ni[2],e[6],e[7],.5),ot(Ni[3],e[7],e[4],.5);let l=0,c=at(Ni[0],Vi);for(let e=1;e<4;++e){const t=at(Ni[e],Vi);t<c&&(c=t,l=e)}st(Wi,Ni[l],e[l+4]);const h=Wi[0];let d,u;Wi[0]=-Wi[1],Wi[1]=h,st(Ui,zi,Vi),nt(Ui,Wi)<0&&lt(Wi,Wi),ot(Wi,Wi,Ui,r),ct(Wi,Wi),d=u=nt(st(Gi,e[0],Vi),Wi);for(let t=1;t<8;++t){const r=nt(st(Gi,e[t],Vi),Wi);r<d?d=r:r>u&&(u=r)}ht(i,Vi),it(Gi,Wi,d-t),rt(i,i,Gi);let g=-1,p=1,f=0,m=0;for(let t=0;t<8;++t){st(qi,e[t],i),ct(qi,qi);const r=Wi[0]*qi[1]-Wi[1]*qi[0];r>0?r>g&&(g=r,f=t):r<p&&(p=r,m=t)}Ht(g>0,"leftArea"),Ht(p<0,"rightArea"),it(ki,Wi,d),rt(ki,ki,Vi),it(Bi,Wi,u),rt(Bi,Bi,Vi),Zi[0]=-Wi[1],Zi[1]=Wi[0];const v=Vt(i,e[m],Bi,rt(Gi,Bi,Zi),1,o),x=Vt(i,e[f],Bi,Gi,1,a),_=Vt(i,e[f],ki,rt(Gi,ki,Zi),1,s),y=Vt(i,e[m],ki,Gi,1,n);Ht(v,"rayRay"),Ht(x,"rayRay"),Ht(_,"rayRay"),Ht(y,"rayRay")}(Di,n,l,Pi,Ii,Mi,Fi,Ei),function(e,t,r,i,o){st($i,r,i),it($i,$i,.5),Ji[0]=$i[0],Ji[1]=$i[1],Ji[2]=0,Ji[3]=$i[1],Ji[4]=-$i[0],Ji[5]=0,Ji[6]=$i[0]*$i[0]+$i[1]*$i[1],Ji[7]=$i[0]*$i[1]-$i[1]*$i[0],Ji[8]=1,Ji[Qi(0,2)]=-nt(Yi(Ji,0),e),Ji[Qi(1,2)]=-nt(Yi(Ji,1),e);let a=nt(Yi(Ji,0),r)+Ji[Qi(0,2)],s=nt(Yi(Ji,1),r)+Ji[Qi(1,2)],n=nt(Yi(Ji,0),i)+Ji[Qi(0,2)],l=nt(Yi(Ji,1),i)+Ji[Qi(1,2)];a=-(a+n)/(s+l),Ji[Qi(0,0)]+=Ji[Qi(1,0)]*a,Ji[Qi(0,1)]+=Ji[Qi(1,1)]*a,Ji[Qi(0,2)]+=Ji[Qi(1,2)]*a,a=1/(nt(Yi(Ji,0),r)+Ji[Qi(0,2)]),s=1/(nt(Yi(Ji,1),r)+Ji[Qi(1,2)]),Ji[Qi(0,0)]*=a,Ji[Qi(0,1)]*=a,Ji[Qi(0,2)]*=a,Ji[Qi(1,0)]*=s,Ji[Qi(1,1)]*=s,Ji[Qi(1,2)]*=s,Ji[Qi(2,0)]=Ji[Qi(1,0)],Ji[Qi(2,1)]=Ji[Qi(1,1)],Ji[Qi(2,2)]=Ji[Qi(1,2)],Ji[Qi(1,2)]+=1,a=nt(Yi(Ji,1),t)+Ji[Qi(1,2)],s=nt(Yi(Ji,2),t)+Ji[Qi(2,2)],n=nt(Yi(Ji,1),r)+Ji[Qi(1,2)],l=nt(Yi(Ji,2),r)+Ji[Qi(2,2)],a=-.5*(a/s+n/l),Ji[Qi(1,0)]+=Ji[Qi(2,0)]*a,Ji[Qi(1,1)]+=Ji[Qi(2,1)]*a,Ji[Qi(1,2)]+=Ji[Qi(2,2)]*a,a=nt(Yi(Ji,1),t)+Ji[Qi(1,2)],s=nt(Yi(Ji,2),t)+Ji[Qi(2,2)],n=-s/a,Ji[Qi(1,0)]*=n,Ji[Qi(1,1)]*=n,Ji[Qi(1,2)]*=n,o[0]=Ji[0],o[1]=Ji[1],o[2]=0,o[3]=Ji[2],o[4]=Ji[3],o[5]=Ji[4],o[6]=0,o[7]=Ji[5],o[8]=0,o[9]=0,o[10]=1,o[11]=0,o[12]=Ji[6],o[13]=Ji[7],o[14]=0,o[15]=Ji[8]}(Pi,Ii,Fi,Ei,o.projectionMatrix),o.projectionMatrix[10]=2/(r-i),o.projectionMatrix[14]=-(r+i)/(r-i)}(r,i,c,h,o.camera),y(o.lightMat,o.camera.projectionMatrix,o.camera.viewMatrix);const d=this._textureHeight;o.camera.viewport=[e*d,0,d,d]}_setupMatrices(e,t){y(this._projectionView,e.projectionMatrix,e.viewMatrix),C(this._projectionViewInverse,this._projectionView);const r=this._viewingMode===Gt.Global?e.eye:j(Ai,0,0,1);w(this._modelViewLight,[0,0,0],[-t[0],-t[1],-t[2]],r)}_computeCascadeDistances(e,t,r){const i=r?this.settings.maxNumCascadesHighQuality:this.settings.maxNumCascadesLowQuality;this._numCascades=Math.min(1+Math.floor(Lt(t/e,4)),i);const o=(t-e)/this._numCascades,a=(t/e)**(1/this._numCascades);let s=e,n=e;for(let e=0;e<this._numCascades+1;++e)this._cascadeDistances[e]=Ve(s,n,this.settings.splitSchemeLambda),s*=a,n+=o}get test(){}}const Ri=Ue(),Oi=ve(),Di=[];for(let e=0;e<8;++e)Di.push(ve());const Pi=gt(),Ii=gt(),Mi=gt(),Fi=gt(),Ei=gt(),Ai=L(),ji=[],Li=Ue(),Hi=We.concat(We,We,We,We),Vi=gt(),zi=gt(),Ni=[gt(),gt(),gt(),gt()],Wi=gt(),Ui=gt(),Gi=gt(),qi=gt(),ki=gt(),Bi=gt(),Zi=gt();function Qi(e,t){return 3*t+e}const Xi=gt();function Yi(e,t){return tt(Xi,e[t],e[t+3]),Xi}const $i=gt(),Ji=Nt();class Ki extends Ie{constructor(e,t){super(e,t,new Me(zr,(()=>Promise.resolve().then((()=>zr)))))}initializePipeline(e){return e.hasAlpha?pt({blending:ft,colorWrite:mt}):pt({colorWrite:mt})}}class eo extends qt{constructor(){super(...arguments),this.hasAlpha=!1}}e([kt()],eo.prototype,"hasAlpha",void 0);class to extends Je{constructor(){super(...arguments),this.overlayIndex=tr.INNER,this.opacity=1}}const ro=Object.freeze(Object.defineProperty({__proto__:null,OverlayCompositingPassParameters:to,build:function(){const e=new Ke;return e.include(Xe),e.fragment.uniforms.add(new Oe("tex",(e=>e.texture))),e.fragment.uniforms.add(new oe("overlayIdx",(e=>e.overlayIndex))),e.fragment.uniforms.add(new Re("opacity",(e=>e.opacity))),e.fragment.main.add(_e`vec2 overlayUV = overlayIdx == 0 ? vec2(uv.x * 0.5, uv.y) : vec2(uv.x * 0.5 + 0.5, uv.y);
fragColor = texture(tex, overlayUV) * opacity;`),e}},Symbol.toStringTag,{value:"Module"}));class io extends Ie{constructor(e,t){super(e,t,new Me(ro,(()=>Promise.resolve().then((()=>ro)))))}}let oo=class extends et{constructor(e){super(e),this._overlays=null,this._renderTargets=null,this._overlayParameters=new to,this.hasHighlights=!1,this._hasWater=!1,this._renderers=new Map,this._sortedDrapeSourceRenderersDirty=!1,this._sortedRenderers=new l,this._passParameters=new Vr,this._materials=null,this._screenToWorldRatio=1,this._localOriginFactory=null,this.unloadedMemory=0,this.ignoresMemoryFactor=!1,this._camera=new me,this.events=new t,this.longitudeCyclical=null,this.produces=new Map([[Fe.DRAPED_MATERIAL,e=>e!==ce.Highlight||this.hasHighlights],[Fe.DRAPED_WATER,()=>this._hasWater]]),this._hasTargetWithoutRasterImage=!1,this._hasDrapedFeatureSource=!1,this._hasDrapedRasterSource=!1}initialize(){const e=this._view,t=e._stage,r=t.renderer.fboCache,{waterTextures:i,textures:o}=t.renderView;this._renderContext=new xi(this._rctx,new Ti(r,e.state.viewingMode)),this.addHandles([c((()=>i.updating),(()=>this.events.emit("content-changed")),d),c((()=>this.spatialReference),(e=>this._localOriginFactory=new N(e)),d),u((()=>e.allLayerViews),"after-changes",(()=>this._sortedDrapeSourceRenderersDirty=!0)),c((()=>function(e){let t=0;for(const r of e){const{name:e}=r;t+=e.length;const{color:i,fillOpacity:o,haloColor:a,haloOpacity:s}=r;t+=i.r+i.g+i.b+i.a+o,t+=a?a.r+a.g+a.b+a.a+s:0}const r=e.at(0);if(r){const{shadowOpacity:e,shadowDifference:i,shadowColor:o}=r;t+=e+i+o.r+o.g+o.b+o.a}return ci+++(t>=0?0:1)}(e.state.highlights)),(()=>this._sortedDrapeSourceRenderersDirty=!0),h),c((()=>e.state.highlights),(t=>{this._bindParameters.highlights=t,this._bindParameters.highlightOrderMap=e.state.highlightOrderMap,this._updateHighlights()}),h),e.resourceController.scheduler.registerTask(Zt.STAGE,this)]),this._materials=new ui(o,this._techniques,(()=>{this.notifyChange("rendersOccludedDraped"),this.events.emit("content-changed"),this.notifyChange("updating"),this.notifyChange("isEmpty")}),(()=>this.events.emit("content-changed")));const{_bindParameters:a,_camera:s}=this;s.near=1,s.far=1e4,s.relativeElevation=null,a.slot=Fe.DRAPED_MATERIAL,a.mainDepth=null,a.camera=s,a.oitPass=Ee.NONE,a.updateLighting([new le(V())],0,0,pi.Immediate)}destroy(){this._renderers.forEach((e=>e.destroy())),this._renderers.clear(),this._passParameters.texture=s(this._passParameters.texture),this.disposeOverlays()}get _bindParameters(){return this._renderContext.bind}get _rctx(){return this._stage.renderView.renderingContext}get _view(){return this.parent.view}get _stage(){return this.parent.view._stage}get spatialReference(){return this.parent.spatialReference}get _techniques(){return this._stage.renderView.techniques}get rctx(){return this._rctx}get materials(){return this._materials}get screenToWorldRatio(){return this._screenToWorldRatio}get localOriginFactory(){return this._localOriginFactory}get pluginContext(){return this._pluginContext}initializeRenderContext(e){this._pluginContext=e,this._techniques.precompile(io)}uninitializeRenderContext(){}acquireTechniques(){return[]}render(){}get updating(){return this._sortedDrapeSourceRenderersDirty||o(this._renderers,(e=>e.updating))}get hasOverlays(){return null!=this._overlays&&null!=this._renderTargets}getMaterialRenderer(e){for(const t of this._renderers.values()){const r=t.getMaterialRenderer(e);if(r)return r}return null}get layers(){return this._sortedDrapeSourceRenderersDirty&&this._updateSortedDrapeSourceRenderers(),this._sortedRenderers.map((e=>e.drapeSource.layer)).filter((e=>!!e))}_updateHighlights(){const e=this._view.state;this._renderers.forEach((t=>t.updateHighlights(e.highlightOrderMap)))}createDrapeSourceRenderer(e,t,r){const i=this._renderers.get(e);null!=i&&i.destroy();const o=new t({...r,rendererContext:this,drapeSource:e});return this._renderers.set(e,o),this._sortedDrapeSourceRenderersDirty=!0,"fullOpacity"in e&&this.addHandles(c((()=>e.fullOpacity),(()=>this.events.emit("content-changed"))),e),o}removeDrapeSourceRenderer(e){if(null==e)return;const t=this._renderers.get(e);null!=t&&(this._sortedDrapeSourceRenderersDirty=!0,this._renderers.delete(e),this.removeHandles(e),t.destroy())}computeValidity(){return this._renderTargets?.computeValidity()??0}releaseRenderTargets(){this._renderTargets?.dispose()}get overlays(){return this._overlays??[]}ensureDrapeTargets(e){this._hasTargetWithoutRasterImage=!!this._overlays&&g(e,(e=>e.drapeTargetType===G.WithoutRasterImage))}ensureDrapeSources(e){this._overlays?(this._hasDrapedFeatureSource=g(e,(e=>e.drapeSourceType===W.Features)),this._hasDrapedRasterSource=g(e,(e=>e.drapeSourceType===W.RasterImage))):this._hasDrapedFeatureSource=this._hasDrapedRasterSource=!1}get _needsColorWithoutRasterImage(){return this._hasDrapedRasterSource&&this._hasDrapedFeatureSource&&this._hasTargetWithoutRasterImage}ensureOverlays(e,t,r=this._bindParameters.overlayStretch){null==this._overlays&&(this._renderTargets=new gr(this._stage.renderer.fboCache),this._overlays=[new cr,new cr]),this.ensureDrapeTargets(e),this.ensureDrapeSources(t),this._bindParameters.overlayStretch=r}disposeOverlays(){this._overlays=null,this._renderTargets=s(this._renderTargets),this.events.emit("textures-disposed")}getTexture(e){if(null!=e)return e===or.ColorNoRasterImage&&!this._needsColorWithoutRasterImage&&this._hasDrapedFeatureSource?this._renderTargets?.getTexture(or.Color):this._renderTargets?.getTexture(e)}get running(){return this.updating}runTask(e){this._processDrapeSources(e,(()=>!0))}_processDrapeSources(e,t){let r=!1;for(const[i,o]of this._renderers){if(e.done)break;(i.destroyed||t(i))&&o.commitChanges(this._view.state.highlightOrderMap)&&(r=!0,e.madeProgress())}this._sortedDrapeSourceRenderersDirty&&(this._sortedDrapeSourceRenderersDirty=!1,r=!0,this._updateSortedDrapeSourceRenderers()),r&&(null!=this._overlays&&0===this._renderers.size&&this.disposeOverlays(),this.notifyChange("updating"),this.notifyChange("isEmpty"),this.events.emit("content-changed"),this.hasHighlights=o(this._renderers,(e=>e.hasHighlights)),this.notifyChange("rendersOccludedDraped"))}hasHighlightOptions(e){return o(this._renderers,(t=>t.hasHighlightOptions(e)))}processSyncDrapeSources(){this._processDrapeSources(Qt,(e=>e.updatePolicy===Bt.SYNC))}get isEmpty(){return!q.OVERLAY_DRAW_DEBUG_TEXTURE&&!o(this._renderers,(e=>!e.isEmpty))}get hasWater(){const e=o(this._renderers,(e=>e.hasWater));return e!==this._hasWater&&(this._hasWater=e,this.events.emit("has-water")),this._hasWater}get rendersOccludedDraped(){const e=this._renderContext.renderOccludedMask;this._renderContext.renderOccludedMask=lo,++this._techniques.precompiling;const t=this._sortedRenderers.some((({renderer:e})=>e.precompile(this._renderContext)));return--this._techniques.precompiling,this._renderContext.renderOccludedMask=e,t}renders(e){if(q.OVERLAY_DRAW_DEBUG_TEXTURE&&e!==or.Occluded&&e!==or.Highlight)return!0;++this._techniques.precompiling;const t=this._sortedRenderers.some((({renderer:e})=>e.precompile(this._renderContext)));return--this._techniques.precompiling,t}get mode(){return this.isEmpty?Mr.Disabled:this.hasWater&&this.renders(or.WaterNormal)?Mr.EnabledWithWater:this._renderTargets?.getTexture(or.Color)?Mr.Enabled:Mr.Disabled}updateAnimation(e){let t=!1;return this._renderers.forEach((r=>t=r.updateAnimation(e)||t)),t&&this.parent.requestRender(xt.BACKGROUND),t}updateDrapeSourceOrder(){this._sortedDrapeSourceRenderersDirty=!0}precompileShaders(e){if(this._renderTargets){this._bindParameters.alignPixelEnabled=e.alignPixelEnabled,++this._techniques.precompiling;for(const e of this._renderTargets.targets){if(e.content===or.ColorNoRasterImage&&!this._needsColorWithoutRasterImage)continue;const t=e.output;this._renderContext.output=t,this._bindParameters.slot=t===ce.Normal?Fe.DRAPED_WATER:Fe.DRAPED_MATERIAL,e.content===or.Occluded&&(this._renderContext.renderOccludedMask=lo),this._sortedRenderers.forAll((({drapeSource:t,renderer:r})=>{e.content===or.ColorNoRasterImage&&t.drapeSourceType===W.RasterImage||r.precompile(this._renderContext)})),this._renderContext.renderOccludedMask=yi}--this._techniques.precompiling}}drawOverlays(e){if(this._overlays&&this._renderTargets){for(const e of this._overlays)this.longitudeCyclical?e.setupGeometryViewsCyclical(this.longitudeCyclical):e.setupGeometryView();this._bindParameters.alignPixelEnabled=e.alignPixelEnabled;for(const e of this._renderTargets.targets){if(e.content===or.ColorNoRasterImage&&!this._needsColorWithoutRasterImage)continue;const t=this._drawTarget(tr.INNER,e),r=this._drawTarget(tr.OUTER,e);(t||r)&&e.fbo.generateMipMap()}}}_drawTarget(e,t){const r=this._overlays[e],i=r.canvasGeometries;if(0===i.numViews)return!1;const o=this._view.state.contentPixelRatio;this._screenToWorldRatio=o*r.mapUnitsPerPixel/this._bindParameters.overlayStretch;const a=t.output;if(this.isEmpty||a===ce.Normal&&!this.hasWater||!r.hasSomeSizedView())return!1;const{_rctx:s,_camera:n,_renderContext:l,_bindParameters:c}=this;if(n.pixelRatio=r.pixelRatio*o,l.output=a,c.screenToWorldRatio=this._screenToWorldRatio,c.screenToPCSRatio=this._screenToWorldRatio*this.parent.worldToPCSRatio,c.slot=a===ce.Normal?Fe.DRAPED_WATER:Fe.DRAPED_MATERIAL,t.content===or.Occluded&&(l.renderOccludedMask=lo),!this.renders(t.content))return l.renderOccludedMask=yi,!1;const{resolution:h}=r,d=e===tr.INNER?0:h;if(s.setViewport(d,0,h,h),this._bindTargetFBO(t),e===tr.INNER&&(s.setClearColor(0,0,0,0),s.clear(Tt.COLOR)),q.OVERLAY_DRAW_DEBUG_TEXTURE&&t.content!==or.Occluded&&t.content!==or.Highlight){this._techniques.precompile(Ki,co);const t=this._techniques.get(Ki,co);for(let o=0;o<i.numViews;o++)this._setViewParameters(i.extents[o],r),this._ensureDebugPatternResources(r.resolution,so[e]),s.bindTechnique(t,c,this._passParameters),s.screen.draw()}if(t.output===ce.Highlight){const{fboCache:r}=this._stage.renderer,i=this._resolution;this._bindTargetFBO(t),di(s,r,{width:i,height:i},c,(()=>this._renderAllGeometry(e,t)),d)}else this._renderAllGeometry(e,t);return s.bindFramebuffer(null),l.renderOccludedMask=yi,!0}_renderAllGeometry(e,t){const r=this._overlays[e],i=r.canvasGeometries;this._sortedRenderers.forAll((({drapeSource:o,renderer:a})=>{if(t.content===or.ColorNoRasterImage&&o.drapeSourceType===W.RasterImage)return;const{fullOpacity:s}=o,n=null!=s&&s<1&&t.output===ce.Color&&this._bindTemporaryFBO();for(let e=0;e<i.numViews;e++)this._setViewParameters(i.extents[e],r),a.render(this._renderContext);if(n){this._bindTargetFBO(t),this._overlayParameters.texture=n.getTexture(),this._overlayParameters.opacity=s,this._overlayParameters.overlayIndex=e;const r=this._techniques.get(io);this._rctx.bindTechnique(r,this._bindParameters,this._overlayParameters),this._rctx.screen.draw(),n.release()}}))}_bindTargetFBO(e){const t=this._resolution,r=2*t;e.fbo.bind(this._rctx,r,t)}_bindTemporaryFBO(){const e=this._resolution,t=2*e,r=this._stage.renderer.fboCache,i=r.acquire(t,e,"overlay tmp");return r.rctx.bindFramebuffer(i.fbo),r.rctx.clear(Tt.COLOR),i}get _resolution(){return this._overlays?.[tr.INNER].resolution??0}notifyContentChanged(){this.events.emit("content-changed")}intersect(e,t,r,i){this._sortedDrapeSourceRenderersDirty&&this._updateSortedDrapeSourceRenderers();let o=0;for(const{renderer:a}of this._sortedRenderers)o=a.intersect?.(e,t,r,i,o)??o}_updateSortedDrapeSourceRenderers(){if(this._sortedRenderers.clear(),0===this._renderers.size)return;const e=this._view.map.allLayers,t=e.length;this._renderers.forEach(((r,i)=>{const o=e.indexOf(i.layer),a=o>=0,s=i.renderGroup??(a?U.MapLayer:U.ViewLayer),n=t*s+(a?o:0);this._sortedRenderers.push(new ao(i,r,n))})),this._sortedRenderers.sort(((e,t)=>e.index-t.index))}_setViewParameters(e,t){const r=this._camera;r.viewport=[0,0,t.resolution,t.resolution],b(r.projectionMatrix,0,e[2]-e[0],0,e[3]-e[1],r.near,r.far),S(r.viewMatrix,[-e[0],-e[1],0])}_ensureDebugPatternResources(e,t){if(j(this._passParameters.color,t[0],t[1],t[2]),this._passParameters.texture)return;const r=new Uint8Array(e*e*4);let i=0;for(let t=0;t<e;t++)for(let o=0;o<e;o++){const a=Math.floor(o/10),s=Math.floor(t/10);a<2||s<2||10*a>e-20||10*s>e-20?(r[i++]=255,r[i++]=255,r[i++]=255,r[i++]=255):(r[i++]=255,r[i++]=255,r[i++]=255,r[i++]=1&a&&1&s?1&o^1&t?0:255:1&a^1&s?0:128)}const o=new Ft(e);o.samplingMode=St.NEAREST,this._passParameters.texture=new Et(this._rctx,o,r)}get test(){}};e([f()],oo.prototype,"hasHighlights",void 0),e([f()],oo.prototype,"_sortedDrapeSourceRenderersDirty",void 0),e([f({constructOnly:!0})],oo.prototype,"parent",void 0),e([f({readOnly:!0})],oo.prototype,"_techniques",null),e([f({type:Boolean,readOnly:!0})],oo.prototype,"updating",null),e([f()],oo.prototype,"isEmpty",null),e([f({readOnly:!0})],oo.prototype,"rendersOccludedDraped",null),oo=e([v("esri.views.3d.terrain.OverlayRenderer")],oo);class ao{constructor(e,t,r){this.drapeSource=e,this.renderer=t,this.index=r}}const so=[[1,.5,.5],[.5,.5,1]],no=-2,lo=yt.OccludeAndTransparent,co=new eo;co.hasAlpha=!0;class ho{constructor(e,t={}){this.geometry=e,this.screenToWorldRatio=1,this._transformation=Ue(),this._shaderTransformation=null,this._boundingSphere=null,this.id=p(),this.layerUid=t.layerUid,this.graphicUid=t.graphicUid,this.castShadow=t.castShadow??!1,t.objectShaderTransformation&&this.objectShaderTransformationChanged(t.objectShaderTransformation)}get transformation(){return this._transformation}set transformation(e){T(this._transformation,e),this._boundingSphere=null}get boundingInfo(){return this.geometry.boundingInfo}objectShaderTransformationChanged(e){null==e?this._shaderTransformation=null:(this._shaderTransformation??=Ue(),y(this._shaderTransformation,e,this.geometry.transformation)),this._boundingSphere=null}get boundingSphere(){return this.boundingInfo?(null==this._boundingSphere&&(this._boundingSphere??=Yt(),A($t(this._boundingSphere),this.boundingInfo.center,this.shaderTransformation),this._boundingSphere[3]=this.boundingInfo.radius*Jt(this.shaderTransformation)),this._boundingSphere):Xt}get material(){return this.geometry.material}get type(){return this.geometry.type}get shaderTransformation(){return this._shaderTransformation??this.transformation}get attributes(){return this.geometry.attributes}get highlight(){return this.geometry.highlights}foreachHighlightOptions(e){this.geometry.foreachHighlightOptions(e)}get hasHighlights(){return this.geometry.hasHighlights}get occludees(){return this.geometry.occludees}get visible(){return this.geometry.visible}set visible(e){this.geometry.visible=e}}export{mi as B,nr as C,Kt as D,pr as F,mr as G,ni as H,tr as O,oi as P,ho as R,wi as S,ir as T,pi as U,fi as V,Ir as W,er as a,sr as b,oo as c,no as d,Mr as e,Er as f,or as g,rr as h,ai as i,si as j,Pr as k,Or as l,Fr as m,jr as n,lo as o,ar as p,Ti as q,_i as r,yi as s,di as t,ui as u};
