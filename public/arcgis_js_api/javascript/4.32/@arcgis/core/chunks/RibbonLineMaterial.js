/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import"../core/lang.js";import{c as e,m as t,o as i}from"./mat4.js";import{I as r,c as s}from"./mat4f64.js";import{l as a,m as o,o as n,f as l,g as c,e as d,i as p,a as h,d as m,s as f,h as u}from"./vec3.js";import{f as v,a as g}from"./vec3f64.js";import{g as S,b as T}from"./sphere.js";import{m as _}from"./mathUtils2.js";import{O as y}from"./basicInterfaces.js";import{e as b,C as O,M as A,R}from"./Material.js";import{a6 as L,O as C,L as E,M as x,N as D,g as P,a7 as I,H as w,c as j,h as N,j as z,l as F,d as U,$ as W,I as M,t as V,e as B,b as k,F as J,S as H,o as G,C as $,p as Y,q as Z,J as X,r as q,s as Q,u as K,v as ee,w as te,x as ie,y as re,Y as se,z as ae,A as oe,B as ne,D as le,E as ce,R as de,a as pe,V as he}from"./StencilUtils.js";import{a as me,i as fe,n as ue}from"./InterleavedLayout.js";import{a as ve,V as ge}from"./VertexAttribute.js";import{b as Se,f as Te,g as _e}from"./sdfPrimitives.js";import ye from"../core/Evented.js";import be from"../core/Handles.js";import{d as Oe}from"./maybe.js";import{P as Ae}from"../core/scheduling.js";import{O as Re}from"./Octree.js";import{L as Le}from"./Logger.js";import{c as Ce}from"./mathUtils.js";import{g as Ee}from"./screenUtils.js";import{m as xe}from"./vec2.js";import{Z as De,c as Pe,O as Ie}from"./vec4f64.js";import{e as we}from"./frustum.js";import{c as je,d as Ne,f as ze,i as Fe}from"./lineSegment.js";import{c as Ue,l as We,z as Me,g as Ve}from"./plane.js";import{F as Be,M as ke,S as Je,i as He,f as Ge,b as $e,l as Ye,e as Ze,o as Xe}from"./Matrix4BindUniform.js";import{_ as qe}from"./tslib.es6.js";import{p as Qe}from"./ShaderTechniqueConfiguration.js";import{g as Ke,I as et}from"./glsl.js";import{R as tt}from"./RgbaFloatEncoding.glsl.js";import{p as it}from"./floatRGBA.js";import{g as rt}from"../core/Accessor.js";import{c as st,T as at,d as ot,p as nt}from"./enums.js";import{a as lt,T as ct}from"./Texture.js";import{s as dt}from"./vec4.js";import{S as pt}from"./ShaderBuilder.js";import{a as ht}from"./AlphaCutoff.js";import{m as mt,d as ft,p as ut}from"./renderState.js";class vt extends b{get geometries(){return this._geometries}get transformation(){return this._transformation??r}set transformation(t){this._transformation=e(this._transformation??s(),t),this._invalidateBoundingVolume(),this._emit("transformationChanged",this)}get shaderTransformation(){return this._shaderTransformation}set shaderTransformation(t){this._shaderTransformation=t?e(this._shaderTransformation??s(),t):null,this._invalidateBoundingVolume(),this._emit("shaderTransformationChanged",this)}get effectiveTransformation(){return this.shaderTransformation??this.transformation}constructor(e={}){super(),this.type=O.Object,this._shaderTransformation=null,this._parentLayer=null,this._visible=!0,this.castShadow=e.castShadow??!0,this.usesVerticalDistanceToGround=e.usesVerticalDistanceToGround??!1,this.graphicUid=e.graphicUid,this.layerUid=e.layerUid,e.isElevationSource&&(this.lastValidElevationBB=new gt),this._geometries=e.geometries?Array.from(e.geometries):new Array}dispose(){this._geometries.length=0}get parentLayer(){return this._parentLayer}set parentLayer(e){me(null==this._parentLayer||null==e,"Object3D can only be added to a single Layer"),this._parentLayer=e}addGeometry(e){e.visible=this._visible,this._geometries.push(e),this._emit("geometryAdded",{object:this,geometry:e}),this._invalidateBoundingVolume()}removeGeometry(e){const t=this._geometries.splice(e,1)[0];t&&(this._emit("geometryRemoved",{object:this,geometry:t}),this._invalidateBoundingVolume())}removeAllGeometries(){for(;this._geometries.length>0;)this.removeGeometry(0)}geometryVertexAttributeUpdated(e,t,i=!1){this._emit("attributesChanged",{object:this,geometry:e,attribute:t,sync:i}),ve(t)&&this._invalidateBoundingVolume()}get visible(){return this._visible}set visible(e){if(this._visible!==e){this._visible=e;for(const e of this._geometries)e.visible=this._visible;this._emit("visibilityChanged",this)}}maskOccludee(){const e=new L;for(const t of this._geometries)t.occludees=Se(t.occludees,e);return this._emit("occlusionChanged",this),e}removeOcclude(e){for(const t of this._geometries)t.occludees=Te(t.occludees,e);this._emit("occlusionChanged",this)}highlight(e){const t=new C(e);for(const e of this._geometries)e.addHighlight(t);return this._emit("highlightChanged",this),t}removeHighlight(e){for(const t of this._geometries)t.removeHighlight(e);this._emit("highlightChanged",this)}removeStateID(e){e.channel===y.Highlight?this.removeHighlight(e):this.removeOcclude(e)}getCombinedStaticTransformation(e,i){return t(i,this.transformation,e.transformation)}getCombinedShaderTransformation(e,i=s()){return t(i,this.effectiveTransformation,e.transformation)}get boundingVolumeWorldSpace(){return this._bvWorldSpace||(this._bvWorldSpace=this._bvWorldSpace||new St,this._validateBoundingVolume(this._bvWorldSpace,At.WorldSpace)),this._bvWorldSpace}get boundingVolumeObjectSpace(){return this._bvObjectSpace||(this._bvObjectSpace=this._bvObjectSpace||new St,this._validateBoundingVolume(this._bvObjectSpace,At.ObjectSpace)),this._bvObjectSpace}_validateBoundingVolume(e,t){const i=t===At.ObjectSpace;for(const t of this._geometries){const r=t.boundingInfo;r&&Tt(r,e,i?t.transformation:this.getCombinedShaderTransformation(t))}a(S(e.bounds),e.min,e.max,.5);for(const t of this._geometries){const r=t.boundingInfo;if(null==r)continue;const s=i?t.transformation:this.getCombinedShaderTransformation(t),a=_(s);o(Ot,r.center,s);const l=n(Ot,S(e.bounds)),c=r.radius*a;e.bounds[3]=Math.max(e.bounds[3],l+c)}}_invalidateBoundingVolume(){const e=this._bvWorldSpace?.bounds;this._bvObjectSpace=this._bvWorldSpace=void 0,this._parentLayer&&e&&this._parentLayer.notifyObjectBBChanged(this,e)}_emit(e,t){this._parentLayer&&this._parentLayer.events.emit(e,t)}get test(){}}class gt{constructor(){this.min=v(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),this.max=v(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE)}isEmpty(){return this.max[0]<this.min[0]&&this.max[1]<this.min[1]&&this.max[2]<this.min[2]}}class St extends gt{constructor(){super(...arguments),this.bounds=T()}}function Tt(e,t,r){const s=e.bbMin,a=e.bbMax;if(i(r)){const e=l(_t,r[12],r[13],r[14]);c(yt,s,e),c(bt,a,e);for(let e=0;e<3;++e)t.min[e]=Math.min(t.min[e],yt[e]),t.max[e]=Math.max(t.max[e],bt[e])}else if(o(yt,s,r),d(s,a))for(let e=0;e<3;++e)t.min[e]=Math.min(t.min[e],yt[e]),t.max[e]=Math.max(t.max[e],yt[e]);else{o(bt,a,r);for(let e=0;e<3;++e)t.min[e]=Math.min(t.min[e],yt[e],bt[e]),t.max[e]=Math.max(t.max[e],yt[e],bt[e]);for(let e=0;e<3;++e){p(yt,s),p(bt,a),yt[e]=a[e],bt[e]=s[e],o(yt,yt,r),o(bt,bt,r);for(let e=0;e<3;++e)t.min[e]=Math.min(t.min[e],yt[e],bt[e]),t.max[e]=Math.max(t.max[e],yt[e],bt[e])}}}const _t=g(),yt=g(),bt=g(),Ot=g();var At,Rt;!function(e){e[e.WorldSpace=0]="WorldSpace",e[e.ObjectSpace=1]="ObjectSpace"}(At||(At={})),function(e){e[e.ASYNC=0]="ASYNC",e[e.SYNC=1]="SYNC"}(Rt||(Rt={}));const Lt=["layerObjectAdded","layerObjectRemoved","layerObjectsAdded","layerObjectsRemoved","transformationChanged","shaderTransformationChanged","visibilityChanged","occlusionChanged","highlightChanged","geometryAdded","geometryRemoved","attributesChanged"];class Ct extends b{constructor(e,t,i=""){super(),this.stage=e,this.apiLayerUid=i,this.type=O.Layer,this.events=new ye,this.visible=!0,this.sliceable=!1,this._objectsAdded=new Ae,this._handles=new be,this._objects=new Ae,this._pickable=!0,this.visible=t?.visible??!0,this._pickable=t?.pickable??!0,this.updatePolicy=t?.updatePolicy??Rt.ASYNC,this._disableOctree=t?.disableOctree??!1,e.add(this);for(const t of Lt)this._handles.add(this.events.on(t,(i=>e.handleEvent(t,i))))}destroy(){this._handles.size&&(this._handles.destroy(),this.stage.remove(this),this.invalidateSpatialQueryAccelerator())}get objects(){return this._objects}set pickable(e){this._pickable=e}get pickable(){return this._pickable&&this.visible}add(e){this._objects.push(e),e.parentLayer=this,this.events.emit("layerObjectAdded",{layer:this,object:e}),null!=this._octree&&this._objectsAdded.push(e)}remove(e){this._objects.removeUnordered(e)&&(e.parentLayer=null,this.events.emit("layerObjectRemoved",{layer:this,object:e}),null!=this._octree&&(this._objectsAdded.removeUnordered(e)||this._octree.remove([e])))}addMany(e){this._objects.pushArray(e);for(const t of e)t.parentLayer=this;this.events.emit("layerObjectsAdded",{layer:this,objects:e}),null!=this._octree&&this._objectsAdded.pushArray(e)}removeMany(e){const t=new Array;if(this._objects.removeUnorderedMany(e,e.length,t),0!==t.length){for(const e of t)e.parentLayer=null;if(this.events.emit("layerObjectsRemoved",{layer:this,objects:t}),null!=this._octree){for(let e=0;e<t.length;)this._objectsAdded.removeUnordered(t[e])?(t[e]=t[t.length-1],t.length-=1):++e;this._octree.remove(t)}}}sync(){this.updatePolicy!==Rt.SYNC&&this.stage.syncLayer(this.id)}notifyObjectBBChanged(e,t){null==this._octree||this._objectsAdded.includes(e)||this._octree.update(e,t)}getSpatialQueryAccelerator(){return null==this._octree&&this._objects.length>50&&!this._disableOctree?(this._octree=new Re((e=>e.boundingVolumeWorldSpace.bounds)),this._octree.add(this._objects.data,this._objects.length)):null!=this._octree&&this._objectsAdded.length>0&&(this._octree.add(this._objectsAdded.data,this._objectsAdded.length),this._objectsAdded.clear()),this._octree}invalidateSpatialQueryAccelerator(){this._octree=Oe(this._octree),this._objectsAdded.clear()}}function Et(e){return null!=e&&e.type===O.Layer}var xt,Dt;!function(e){e[e.Draped=0]="Draped",e[e.Screen=1]="Screen",e[e.World=2]="World",e[e.COUNT=3]="COUNT"}(xt||(xt={})),function(e){e[e.Center=0]="Center",e[e.Tip=1]="Tip",e[e.COUNT=2]="COUNT"}(Dt||(Dt={}));class Pt extends E{constructor(){super(...arguments),this.space=xt.Screen,this.anchor=Dt.Center,this.occluder=!1,this.writeDepth=!1,this.hideOnShortSegments=!1,this.hasCap=!1,this.hasTip=!1,this.vvSize=!1,this.vvColor=!1,this.vvOpacity=!1,this.hasOccludees=!1,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.textureCoordinateType=x.None,this.emissionSource=D.None,this.discardInvisibleFragments=!0,this.occlusionPass=!1,this.hasVvInstancing=!0,this.hasSliceTranslatedView=!0,this.objectAndLayerIdColorInstanced=!1}get draped(){return this.space===xt.Draped}}function It(e,t){const i=e.vertex;i.uniforms.add(new P("intrinsicWidth",(e=>e.width))),t.vvSize?(e.attributes.add(ge.SIZEFEATUREATTRIBUTE,"float"),i.uniforms.add(new Be("vvSizeMinSize",(e=>e.vvSize.minSize)),new Be("vvSizeMaxSize",(e=>e.vvSize.maxSize)),new Be("vvSizeOffset",(e=>e.vvSize.offset)),new Be("vvSizeFactor",(e=>e.vvSize.factor))),i.code.add(Ke`float getSize() {
return intrinsicWidth * clamp(vvSizeOffset + sizeFeatureAttribute * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize).x;
}`)):(e.attributes.add(ge.SIZE,"float"),i.code.add(Ke`float getSize(){
return intrinsicWidth * size;
}`)),t.vvOpacity?(e.attributes.add(ge.OPACITYFEATUREATTRIBUTE,"float"),i.constants.add("vvOpacityNumber","int",8),i.uniforms.add(new I("vvOpacityValues",(e=>e.vvOpacity.values),8),new I("vvOpacityOpacities",(e=>e.vvOpacity.opacityValues),8)),i.code.add(Ke`float interpolateOpacity( float value ){
if (value <= vvOpacityValues[0]) {
return vvOpacityOpacities[0];
}
for (int i = 1; i < vvOpacityNumber; ++i) {
if (vvOpacityValues[i] >= value) {
float f = (value - vvOpacityValues[i-1]) / (vvOpacityValues[i] - vvOpacityValues[i-1]);
return mix(vvOpacityOpacities[i-1], vvOpacityOpacities[i], f);
}
}
return vvOpacityOpacities[vvOpacityNumber - 1];
}
vec4 applyOpacity( vec4 color ){
return vec4(color.xyz, interpolateOpacity(opacityFeatureAttribute));
}`)):i.code.add(Ke`vec4 applyOpacity( vec4 color ){
return color;
}`),t.vvColor?(e.include(w,t),e.attributes.add(ge.COLORFEATUREATTRIBUTE,"float"),i.code.add(Ke`vec4 getColor(){
return applyOpacity(interpolateVVColor(colorFeatureAttribute));
}`)):(e.attributes.add(ge.COLOR,"vec4"),i.code.add(Ke`vec4 getColor(){
return applyOpacity(color);
}`))}qe([Qe({count:xt.COUNT})],Pt.prototype,"space",void 0),qe([Qe({count:Dt.COUNT})],Pt.prototype,"anchor",void 0),qe([Qe()],Pt.prototype,"occluder",void 0),qe([Qe()],Pt.prototype,"writeDepth",void 0),qe([Qe()],Pt.prototype,"hideOnShortSegments",void 0),qe([Qe()],Pt.prototype,"hasCap",void 0),qe([Qe()],Pt.prototype,"hasTip",void 0),qe([Qe()],Pt.prototype,"vvSize",void 0),qe([Qe()],Pt.prototype,"vvColor",void 0),qe([Qe()],Pt.prototype,"vvOpacity",void 0),qe([Qe()],Pt.prototype,"hasOccludees",void 0),qe([Qe()],Pt.prototype,"terrainDepthTest",void 0),qe([Qe()],Pt.prototype,"cullAboveTerrain",void 0);class wt{constructor(e,t,i){this._createTexture=e,this._parametersKey=t,this._repository=new Map,this._orphanCache=i.newCache(`procedural-texture-repository:${rt()}`,(e=>e.dispose()))}destroy(){for(const{texture:e}of this._repository.values())e.dispose();this._repository.clear(),this._orphanCache.destroy()}swap(e,t=null){const i=this._acquire(e);return this.release(t),i}release(e){if(null==e)return;const t=this._parametersKey(e),i=this._repository.get(t);if(i&&(i.refCount--,0===i.refCount)){this._repository.delete(t);const{texture:e}=i;this._orphanCache.put(t,e)}}_acquire(e){if(null==e)return null;const t=this._parametersKey(e),i=this._repository.get(t);if(i)return i.refCount++,i.texture;const r=this._orphanCache.pop(t)??this._createTexture(e),s=new jt(r);return this._repository.set(t,s),r}}class jt{constructor(e){this.texture=e,this.refCount=1}}function Nt(e,t){return new wt((t=>{const{encodedData:i,textureSize:r}=function(e){const t=zt(e),i=1/e.pixelRatio,r=Ft(e),s=Ut(e),a=(Math.floor(.5*(s-1))+.5)*i,o=[];let n=1;for(const e of t){for(let t=0;t<e;t++){const r=n*(Math.min(t,e-1-t)+.5)*i/a*.5+.5;o.push(r)}n=-n}const l=Math.round(t[0]/2),c=[...o.slice(l),...o.slice(0,l)],d=new Uint8Array(4*r);let p=0;for(const e of c)it(e,d,p),p+=4;return{encodedData:d,textureSize:r}}(t),s=new lt;return s.internalFormat=st.RGBA,s.width=r,s.height=1,s.wrapMode=at.REPEAT,new ct(e,s,i)}),(e=>`${e.pattern.join(",")}-r${e.pixelRatio}`),t)}function zt(e){return e.pattern.map((t=>Math.round(t*e.pixelRatio)))}function Ft(e){if(null==e)return 1;const t=zt(e);return Math.floor(t.reduce(((e,t)=>e+t)))}function Ut(e){return zt(e).reduce(((e,t)=>Math.max(e,t)))}const Wt=Pe();function Mt(e,t){if(!t.stippleEnabled)return void e.fragment.code.add(Ke`float getStippleAlpha() { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);const i=!(t.draped&&t.stipplePreferContinuous),{vertex:r,fragment:s}=e;s.include(tt),t.draped||(j(r,t),r.uniforms.add(new N("worldToScreenPerDistanceRatio",(({camera:e})=>1/e.perScreenPixelRatio))).code.add(Ke`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),e.varyings.add("vStippleDistance","float"),e.varyings.add("vStippleDistanceLimits","vec2"),e.varyings.add("vStipplePatternStretch","float"),r.code.add(Ke`
    float discretizeWorldToScreenRatio(float worldToScreenRatio) {
      float step = ${Ke.float(Bt)};

      float discreteWorldToScreenRatio = log(worldToScreenRatio);
      discreteWorldToScreenRatio = ceil(discreteWorldToScreenRatio / step) * step;
      discreteWorldToScreenRatio = exp(discreteWorldToScreenRatio);
      return discreteWorldToScreenRatio;
    }
  `),r.code.add(Ke`vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {`),r.code.add(Ke`
    if (segmentLengthPseudoScreen >= ${i?"patternLength":"1e4"}) {
  `),z(r),r.code.add(Ke`float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
float segmentLengthScreenRounded = flooredRepetitions * patternLength;
float stretch = repetitions / flooredRepetitions;
vStipplePatternStretch = max(0.75, stretch);
return vec2(0.0, segmentLengthScreenRounded);
}
return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
}`),s.uniforms.add(new F("stipplePatternTexture",(e=>e.stippleTexture)),new P("stipplePatternSDFNormalizer",(e=>{return(t=e.stipplePattern)?(Math.floor(.5*(Ut(t)-1))+.5)/t.pixelRatio:1;var t})),new P("stipplePatternPixelSizeInv",(e=>1/Vt(e)))),t.stippleOffColorEnabled&&s.uniforms.add(new U("stippleOffColor",(e=>{return null==(t=e.stippleOffColor)?De:4===t.length?t:dt(Wt,t[0],t[1],t[2],1);var t}))),s.code.add(Ke`float getStippleSDF(out bool isClamped) {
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
}`),s.code.add(Ke`
    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${et(!t.stippleOffColorEnabled,"if (stippleAlpha < threshold) { discard; }")}
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${t.stippleOffColorEnabled?"mix(color, stippleOffColor, stippleAlpha)":"vec4(color.rgb, color.a * stippleAlpha)"};
    }
  `)}function Vt(e){const t=e.stipplePattern;return t?Ft(e.stipplePattern)/t.pixelRatio:1}const Bt=.4,kt=64,Jt=32,Ht=10,Gt=.25;function $t(e,t){const i=_e(e,64,32,6.4),r=new lt;return r.internalFormat=st.RGBA,r.width=64,r.height=64,r.wrapMode=at.CLAMP_TO_EDGE,new ct(t,r,i)}function Yt(e,t){const i=e.vertex;z(i),null==i.uniforms.get("markerScale")&&i.constants.add("markerScale","float",1),i.constants.add("markerSizePerLineWidth","float",10).code.add(Ke`float getLineWidth() {
return max(getSize(), 1.0) * pixelRatio;
}
float getScreenMarkerSize() {
return markerSizePerLineWidth * markerScale * getLineWidth();
}`),t.space===xt.World&&(i.constants.add("maxSegmentLengthFraction","float",.45),i.uniforms.add(new N("perRenderPixelRatio",(e=>e.camera.perRenderPixelRatio))),i.code.add(Ke`bool areWorldMarkersHidden(vec4 pos, vec4 other) {
vec3 midPoint = mix(pos.xyz, other.xyz, 0.5);
float distanceToCamera = length(midPoint);
float screenToWorldRatio = perRenderPixelRatio * distanceToCamera * 0.5;
float worldMarkerSize = getScreenMarkerSize() * screenToWorldRatio;
float segmentLen = length(pos.xyz - other.xyz);
return worldMarkerSize > maxSegmentLengthFraction * segmentLen;
}
float getWorldMarkerSize(vec4 pos) {
float distanceToCamera = length(pos.xyz);
float screenToWorldRatio = perRenderPixelRatio * distanceToCamera * 0.5;
return getScreenMarkerSize() * screenToWorldRatio;
}`))}var Zt;!function(e){e[e.BUTT=0]="BUTT",e[e.SQUARE=1]="SQUARE",e[e.ROUND=2]="ROUND",e[e.COUNT=3]="COUNT"}(Zt||(Zt={}));class Xt extends E{constructor(){super(...arguments),this.capType=Zt.BUTT,this.hasPolygonOffset=!1,this.writeDepth=!1,this.draped=!1,this.stippleEnabled=!1,this.stippleOffColorEnabled=!1,this.stipplePreferContinuous=!0,this.roundJoins=!1,this.applyMarkerOffset=!1,this.vvSize=!1,this.vvColor=!1,this.vvOpacity=!1,this.falloffEnabled=!1,this.innerColorEnabled=!1,this.hasOccludees=!1,this.occluder=!1,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.wireframe=!1,this.discardInvisibleFragments=!1,this.objectAndLayerIdColorInstanced=!1,this.textureCoordinateType=x.None,this.emissionSource=D.None,this.occlusionPass=!1,this.hasVvInstancing=!0,this.hasSliceTranslatedView=!0}}qe([Qe({count:Zt.COUNT})],Xt.prototype,"capType",void 0),qe([Qe()],Xt.prototype,"hasPolygonOffset",void 0),qe([Qe()],Xt.prototype,"writeDepth",void 0),qe([Qe()],Xt.prototype,"draped",void 0),qe([Qe()],Xt.prototype,"stippleEnabled",void 0),qe([Qe()],Xt.prototype,"stippleOffColorEnabled",void 0),qe([Qe()],Xt.prototype,"stipplePreferContinuous",void 0),qe([Qe()],Xt.prototype,"roundJoins",void 0),qe([Qe()],Xt.prototype,"applyMarkerOffset",void 0),qe([Qe()],Xt.prototype,"vvSize",void 0),qe([Qe()],Xt.prototype,"vvColor",void 0),qe([Qe()],Xt.prototype,"vvOpacity",void 0),qe([Qe()],Xt.prototype,"falloffEnabled",void 0),qe([Qe()],Xt.prototype,"innerColorEnabled",void 0),qe([Qe()],Xt.prototype,"hasOccludees",void 0),qe([Qe()],Xt.prototype,"occluder",void 0),qe([Qe()],Xt.prototype,"terrainDepthTest",void 0),qe([Qe()],Xt.prototype,"cullAboveTerrain",void 0),qe([Qe()],Xt.prototype,"wireframe",void 0),qe([Qe()],Xt.prototype,"discardInvisibleFragments",void 0),qe([Qe()],Xt.prototype,"objectAndLayerIdColorInstanced",void 0);const qt=Object.freeze(Object.defineProperty({__proto__:null,build:function(e){const t=new pt,{attributes:i,varyings:r,vertex:s,fragment:a}=t,{applyMarkerOffset:o,draped:n,output:l,capType:c,stippleEnabled:d,falloffEnabled:p,roundJoins:h,wireframe:m,innerColorEnabled:f}=e;t.include(W),t.include(It,e),t.include(Mt,e),t.include(M,e),t.include(V,e);const u=o&&!n;u&&(s.uniforms.add(new P("markerScale",(e=>e.markerScale))),t.include(Yt,{space:xt.World})),B(s,e),s.uniforms.add(new ke("inverseProjectionMatrix",(e=>e.camera.inverseProjectionMatrix)),new k("nearFar",(e=>e.camera.nearFar)),new P("miterLimit",(e=>"miter"!==e.join?0:e.miterLimit)),new J("viewport",(e=>e.camera.fullViewport))),s.constants.add("LARGE_HALF_FLOAT","float",65500),i.add(ge.POSITION,"vec3"),i.add(ge.PREVPOSITION,"vec3"),i.add(ge.NEXTPOSITION,"vec3"),i.add(ge.SUBDIVISIONFACTOR,"float"),i.add(ge.UV0,"vec2"),r.add("vColor","vec4"),r.add("vpos","vec3"),r.add("vLineDistance","float"),r.add("vLineWidth","float");const v=d;v&&r.add("vLineSizeInv","float");const g=c===Zt.ROUND,S=d&&g,T=p||S;T&&r.add("vLineDistanceNorm","float"),g&&(r.add("vSegmentSDF","float"),r.add("vReverseSegmentSDF","float")),s.code.add(Ke`vec2 perpendicular(vec2 v) {
return vec2(v.y, -v.x);
}
float interp(float ncp, vec4 a, vec4 b) {
return (-ncp - a.z) / (b.z - a.z);
}
vec2 rotate(vec2 v, float a) {
float s = sin(a);
float c = cos(a);
mat2 m = mat2(c, -s, s, c);
return m * v;
}`),s.code.add(Ke`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
return posNdc;
}`),s.code.add(Ke`void clipAndTransform(inout vec4 pos, inout vec4 prev, inout vec4 next, in bool isStartVertex) {
float vnp = nearFar[0] * 0.99;
if(pos.z > -nearFar[0]) {
if (!isStartVertex) {
if(prev.z < -nearFar[0]) {
pos = mix(prev, pos, interp(vnp, prev, pos));
next = pos;
} else {
pos = vec4(0.0, 0.0, 0.0, 1.0);
}
} else {
if(next.z < -nearFar[0]) {
pos = mix(pos, next, interp(vnp, pos, next));
prev = pos;
} else {
pos = vec4(0.0, 0.0, 0.0, 1.0);
}
}
} else {
if (prev.z > -nearFar[0]) {
prev = mix(pos, prev, interp(vnp, pos, prev));
}
if (next.z > -nearFar[0]) {
next = mix(next, pos, interp(vnp, next, pos));
}
}
forwardViewPosDepth(pos.xyz);
pos = projectAndScale(pos);
next = projectAndScale(next);
prev = projectAndScale(prev);
}`),z(s),s.constants.add("aaWidth","float",d?0:1).main.add(Ke`
    // unpack values from uv0.y
    bool isStartVertex = abs(abs(uv0.y)-3.0) == 1.0;

    float coverage = 1.0;

    // Check for special value of uv0.y which is used by the Renderer when graphics
    // are removed before the VBO is recompacted. If this is the case, then we just
    // project outside of clip space.
    if (uv0.y == 0.0) {
      // Project out of clip space
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
    }
    else {
      bool isJoin = abs(uv0.y) < 3.0;
      float lineSize = getSize();

      if (lineSize < 1.0) {
        coverage = lineSize; // convert sub-pixel coverage to alpha
        lineSize = 1.0;
      }
      lineSize += aaWidth;

      float lineWidth = lineSize * pixelRatio;
      vLineWidth = lineWidth;
      ${v?Ke`vLineSizeInv = 1.0 / lineSize;`:""}

      vec4 pos  = view * vec4(position, 1.0);
      vec4 prev = view * vec4(prevPosition, 1.0);
      vec4 next = view * vec4(nextPosition, 1.0);
  `),u&&s.main.add(Ke`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos, other);
if(!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos) * 0.5;
}`),s.main.add(Ke`clipAndTransform(pos, prev, next, isStartVertex);
vec2 left = (pos.xy - prev.xy);
vec2 right = (next.xy - pos.xy);
float leftLen = length(left);
float rightLen = length(right);`),(d||g)&&s.main.add(Ke`
      float isEndVertex = float(!isStartVertex);
      vec2 segmentOrigin = mix(pos.xy, prev.xy, isEndVertex);
      vec2 segment = mix(right, left, isEndVertex);
      ${g?Ke`vec2 segmentEnd = mix(next.xy, pos.xy, isEndVertex);`:""}
    `),s.main.add(Ke`left = (leftLen > 0.001) ? left/leftLen : vec2(0.0, 0.0);
right = (rightLen > 0.001) ? right/rightLen : vec2(0.0, 0.0);
vec2 capDisplacementDir = vec2(0, 0);
vec2 joinDisplacementDir = vec2(0, 0);
float displacementLen = lineWidth;
if (isJoin) {
bool isOutside = (left.x * right.y - left.y * right.x) * uv0.y > 0.0;
joinDisplacementDir = normalize(left + right);
joinDisplacementDir = perpendicular(joinDisplacementDir);
if (leftLen > 0.001 && rightLen > 0.001) {
float nDotSeg = dot(joinDisplacementDir, left);
displacementLen /= length(nDotSeg * left - joinDisplacementDir);
if (!isOutside) {
displacementLen = min(displacementLen, min(leftLen, rightLen)/abs(nDotSeg));
}
}
if (isOutside && (displacementLen > miterLimit * lineWidth)) {`),h?s.main.add(Ke`
        vec2 startDir = leftLen < 0.001 ? right : left;
        startDir = perpendicular(startDir);

        vec2 endDir = rightLen < 0.001 ? left : right;
        endDir = perpendicular(endDir);

        float factor = ${d?Ke`min(1.0, subdivisionFactor * ${Ke.float(1.5)})`:Ke`subdivisionFactor`};

        float rotationAngle = acos(clamp(dot(startDir, endDir), -1.0, 1.0));
        joinDisplacementDir = rotate(startDir, -sign(uv0.y) * factor * rotationAngle);
      `):s.main.add(Ke`if (leftLen < 0.001) {
joinDisplacementDir = right;
}
else if (rightLen < 0.001) {
joinDisplacementDir = left;
}
else {
joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? right : left;
}
joinDisplacementDir = perpendicular(joinDisplacementDir);`);const _=c!==Zt.BUTT;return s.main.add(Ke`
        displacementLen = lineWidth;
      }
    } else {
      // CAP handling ---------------------------------------------------
      joinDisplacementDir = isStartVertex ? right : left;
      joinDisplacementDir = perpendicular(joinDisplacementDir);

      ${_?Ke`capDisplacementDir = isStartVertex ? -right : left;`:""}
    }
  `),s.main.add(Ke`
    // Displacement (in pixels) caused by join/or cap
    vec2 dpos = joinDisplacementDir * sign(uv0.y) * displacementLen + capDisplacementDir * displacementLen;
    float lineDistNorm = sign(uv0.y) * pos.w;

    vLineDistance =  lineWidth * lineDistNorm;
    ${T?Ke`vLineDistanceNorm = lineDistNorm;`:""}

    pos.xy += dpos;
  `),g&&s.main.add(Ke`vec2 segmentDir = normalize(segment);
vSegmentSDF = (isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin, segmentDir) * pos.w) ;
vReverseSegmentSDF = (isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd, -segmentDir) * pos.w);`),d&&(n?s.uniforms.add(new N("worldToScreenRatio",(e=>1/e.screenToPCSRatio))):s.main.add(Ke`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float worldToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),s.main.add(Ke`float segmentLengthScreenDouble = length(segment);
float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
float discreteWorldToScreenRatio = discretizeWorldToScreenRatio(worldToScreenRatio);
float segmentLengthRender = length(mix(nextPosition - position, position - prevPosition, isEndVertex));
vStipplePatternStretch = worldToScreenRatio / discreteWorldToScreenRatio;`),n?s.main.add(Ke`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteWorldToScreenRatio / worldToScreenRatio;
float startPseudoScreen = uv0.x * discreteWorldToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):s.main.add(Ke`float startPseudoScreen = mix(uv0.x, uv0.x - segmentLengthRender, isEndVertex) * discreteWorldToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteWorldToScreenRatio;`),s.uniforms.add(new P("stipplePatternPixelSize",(e=>Vt(e)))),s.main.add(Ke`float patternLength = lineSize * stipplePatternPixelSize;
vStippleDistanceLimits = computeStippleDistanceLimits(startPseudoScreen, segmentLengthPseudoScreen, segmentLengthScreen, patternLength);
vStippleDistance = mix(vStippleDistanceLimits.x, vStippleDistanceLimits.y, isEndVertex);
if (segmentLengthScreenDouble >= 0.001) {
vec2 stippleDisplacement = pos.xy - segmentOrigin;
float stippleDisplacementFactor = dot(segment, stippleDisplacement) / (segmentLengthScreenDouble * segmentLengthScreenDouble);
vStippleDistance += (stippleDisplacementFactor - isEndVertex) * (vStippleDistanceLimits.y - vStippleDistanceLimits.x);
}
vStippleDistanceLimits *= pos.w;
vStippleDistance *= pos.w;
vStippleDistanceLimits = isJoin ?
vStippleDistanceLimits :
isStartVertex ?
vec2(-1e34, vStippleDistanceLimits.y) :
vec2(vStippleDistanceLimits.x, 1e34);`)),s.main.add(Ke`
      // Convert back into NDC
      pos.xy = (pos.xy / viewport.zw) * pos.w;

      vColor = getColor();
      vColor.a *= coverage;

      ${m&&!n?"pos.z -= 0.001 * pos.w;":""}

      // transform final position to camera space for slicing
      vpos = (inverseProjectionMatrix * pos).xyz;
      gl_Position = pos;
      forwardObjectAndLayerIdColor();
    }`),t.fragment.include(H,e),t.include(G,e),a.include($),a.main.add(Ke`discardBySlice(vpos);
discardByTerrainDepth();`),m?a.main.add(Ke`vec4 finalColor = vec4(1.0, 0.0, 1.0, 1.0);`):(g&&a.main.add(Ke`
        float sdf = min(vSegmentSDF, vReverseSegmentSDF);
        vec2 fragmentPosition = vec2(
          min(sdf, 0.0),
          vLineDistance
        ) * gl_FragCoord.w;

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - vLineWidth) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < ${Ke.float(ht)}) {
          discard;
        }
      `),S?a.main.add(Ke`
      vec2 stipplePosition = vec2(
        min(getStippleSDF() * 2.0 - 1.0, 0.0),
        vLineDistanceNorm * gl_FragCoord.w
      );
      float stippleRadius = length(stipplePosition * vLineWidth);
      float stippleCapSDF = (stippleRadius - vLineWidth) * 0.5; // Divide by 2 to transform from double pixel scale
      float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
      float stippleAlpha = step(${Ke.float(ht)}, stippleCoverage);
      `):a.main.add(Ke`float stippleAlpha = getStippleAlpha();`),l!==Je.ObjectAndLayerIdColor&&a.main.add(Ke`discardByStippleAlpha(stippleAlpha, ${Ke.float(ht)});`),a.uniforms.add(new U("intrinsicColor",(e=>e.color))),a.main.add(Ke`vec4 color = intrinsicColor * vColor;`),f&&(a.uniforms.add(new U("innerColor",(e=>e.innerColor??e.color)),new P("innerWidth",((e,t)=>e.innerWidth*t.camera.pixelRatio))),a.main.add(Ke`float distToInner = abs(vLineDistance * gl_FragCoord.w) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`)),a.main.add(Ke`vec4 finalColor = blendStipple(color, stippleAlpha);`),p&&(a.uniforms.add(new P("falloff",(e=>e.falloff))),a.main.add(Ke`finalColor.a *= pow(max(0.0, 1.0 - abs(vLineDistanceNorm * gl_FragCoord.w)), falloff);`)),d||a.main.add(Ke`float featherStartDistance = max(vLineWidth - 2.0, 0.0);
float value = abs(vLineDistance) * gl_FragCoord.w;
float feather = (value - featherStartDistance) / (vLineWidth - featherStartDistance);
finalColor.a *= 1.0 - clamp(feather, 0.0, 1.0);`)),a.main.add(Ke`outputColorHighlightOID(finalColor, vpos);`),t},ribbonlineNumRoundJoinSubdivisions:1},Symbol.toStringTag,{value:"Module"}));class Qt extends Y{constructor(e,t){super(e,t,new Z(qt,(()=>Promise.resolve().then((()=>qt)))),ei),this.primitiveType=t.wireframe?ot.LINES:ot.TRIANGLE_STRIP}_makePipelineState(e,t){const{oitPass:i,output:r,hasOccludees:s,hasPolygonOffset:a}=e,o=i===X.NONE,n=i===X.FrontFace;return mt({blending:He(r)?q(i):null,depthTest:{func:Q(i)},depthWrite:K(e),drawBuffers:r===Je.Depth?{buffers:[nt.NONE]}:ee(i,r),colorWrite:ft,stencilWrite:s?te:null,stencilTest:s?t?ie:re:null,polygonOffset:o||n?a?Kt:null:se})}initializePipeline(e){if(e.occluder){const t=e.hasPolygonOffset?Kt:null;this._occluderPipelineTransparent=mt({blending:ut,polygonOffset:t,depthTest:ae,depthWrite:null,colorWrite:ft,stencilWrite:null,stencilTest:oe,drawBuffers:e.output===Je.Depth?{buffers:[nt.NONE]}:null}),this._occluderPipelineOpaque=mt({blending:ut,polygonOffset:t,depthTest:ae,depthWrite:null,colorWrite:ft,stencilWrite:ne,stencilTest:le,drawBuffers:e.output===Je.Depth?{buffers:[nt.NONE]}:null}),this._occluderPipelineMaskWrite=mt({blending:null,polygonOffset:t,depthTest:ce,depthWrite:null,colorWrite:null,stencilWrite:te,stencilTest:ie,drawBuffers:e.output===Je.Depth?{buffers:[nt.NONE]}:null})}return this._occludeePipeline=this._makePipelineState(e,!0),this._makePipelineState(e,!1)}getPipeline(e,t){if(e)return this._occludeePipeline;switch(t){case de.TRANSPARENT_OCCLUDER_MATERIAL:return this._occluderPipelineTransparent??super.getPipeline();case de.OCCLUDER_MATERIAL:return this._occluderPipelineOpaque??super.getPipeline();default:return this._occluderPipelineMaskWrite??super.getPipeline()}}}const Kt={factor:0,units:-4},ei=new Map([[ge.POSITION,0],[ge.PREVPOSITION,1],[ge.NEXTPOSITION,2],[ge.SUBDIVISIONFACTOR,3],[ge.UV0,4],[ge.COLOR,5],[ge.COLORFEATUREATTRIBUTE,5],[ge.SIZE,6],[ge.SIZEFEATUREATTRIBUTE,6],[ge.OPACITYFEATUREATTRIBUTE,7],[ge.OBJECTANDLAYERIDCOLOR,8]]);var ti;!function(e){e[e.LEFT_JOIN_START=-2]="LEFT_JOIN_START",e[e.LEFT_JOIN_END=-1]="LEFT_JOIN_END",e[e.LEFT_CAP_START=-4]="LEFT_CAP_START",e[e.LEFT_CAP_END=-5]="LEFT_CAP_END",e[e.RIGHT_JOIN_START=2]="RIGHT_JOIN_START",e[e.RIGHT_JOIN_END=1]="RIGHT_JOIN_END",e[e.RIGHT_CAP_START=4]="RIGHT_CAP_START",e[e.RIGHT_CAP_END=5]="RIGHT_CAP_END"}(ti||(ti={}));class ii extends A{constructor(e){super(e,si),this._configuration=new Xt,this.vertexAttributeLocations=ei,this.produces=new Map([[de.OPAQUE_MATERIAL,e=>Ge(e)||He(e)&&this.parameters.renderOccluded===R.OccludeAndTransparentStencil],[de.OPAQUE_MATERIAL_WITHOUT_NORMALS,e=>$e(e)],[de.OCCLUDER_MATERIAL,e=>Ye(e)&&this.parameters.renderOccluded===R.OccludeAndTransparentStencil],[de.TRANSPARENT_OCCLUDER_MATERIAL,e=>Ye(e)&&this.parameters.renderOccluded===R.OccludeAndTransparentStencil],[de.TRANSPARENT_MATERIAL,e=>He(e)&&this.parameters.writeDepth&&this.parameters.renderOccluded!==R.OccludeAndTransparentStencil],[de.TRANSPARENT_MATERIAL_WITHOUT_DEPTH,e=>He(e)&&!this.parameters.writeDepth&&this.parameters.renderOccluded!==R.OccludeAndTransparentStencil],[de.DRAPED_MATERIAL,e=>Ze(e)]])}getConfiguration(e,t){this._configuration.output=e,this._configuration.oitPass=t.oitPass,this._configuration.draped=t.slot===de.DRAPED_MATERIAL;const i=null!=this.parameters.stipplePattern&&e!==Je.Highlight;var r;return this._configuration.stippleEnabled=i,this._configuration.stippleOffColorEnabled=i&&null!=this.parameters.stippleOffColor,this._configuration.stipplePreferContinuous=i&&this.parameters.stipplePreferContinuous,this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.roundJoins="round"===this.parameters.join,this._configuration.capType=this.parameters.cap,this._configuration.applyMarkerOffset=null!=this.parameters.markerParameters&&(r=this.parameters.markerParameters).anchor===Dt.Tip&&r.hideOnShortSegments&&"begin-end"===r.placement&&r.worldSpace,this._configuration.hasPolygonOffset=this.parameters.hasPolygonOffset,this._configuration.writeDepth=this.parameters.writeDepth,this._configuration.vvSize=!!this.parameters.vvSize,this._configuration.vvColor=!!this.parameters.vvColor,this._configuration.vvOpacity=!!this.parameters.vvOpacity,this._configuration.innerColorEnabled=this.parameters.innerWidth>0&&null!=this.parameters.innerColor,this._configuration.falloffEnabled=this.parameters.falloff>0,this._configuration.hasOccludees=t.hasOccludees,this._configuration.occluder=this.parameters.renderOccluded===R.OccludeAndTransparentStencil,this._configuration.terrainDepthTest=t.terrainDepthTest&&He(e),this._configuration.cullAboveTerrain=t.cullAboveTerrain,this._configuration.wireframe=this.parameters.wireframe,this._configuration}get visible(){return this.parameters.color[3]>=ht||null!=this.parameters.stipplePattern&&(this.parameters.stippleOffColor?.[3]??0)>ht}intersectDraped({attributes:e,screenToWorldRatio:t},i,r,s,a,o){if(!r.options.selectionMode)return;const n=e.get(ge.SIZE);let l=this.parameters.width;if(this.parameters.vvSize){const t=e.get(ge.SIZEFEATUREATTRIBUTE).data[0];l*=Ce(this.parameters.vvSize.offset[0]+t*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else n&&(l*=n.data[0]);const c=s[0],d=s[1],p=(l/2+4)*t;let h=Number.MAX_VALUE,m=0;const f=e.get(ge.POSITION).data,u=ni(this.parameters,e)?f.length-2:f.length-5;for(let e=0;e<u;e+=3){const t=f[e],i=f[e+1],r=(e+3)%f.length,s=c-t,a=d-i,o=f[r]-t,n=f[r+1]-i,l=Ce((o*s+n*a)/(o*o+n*n),0,1),p=o*l-s,u=n*l-a,v=p*p+u*u;v<h&&(h=v,m=e/3)}h<p*p&&a(o.dist,o.normal,m,!1)}intersect(e,t,i,r,s,a){if(!i.options.selectionMode||!e.visible)return;if(!fe(t))return void Le.getLogger("esri.views.3d.webgl-engine.materials.RibbonLineMaterial").error("intersection assumes a translation-only matrix");const o=e.attributes,d=o.get(ge.POSITION).data;let v=this.parameters.width;if(this.parameters.vvSize){const e=o.get(ge.SIZEFEATUREATTRIBUTE).data[0];v*=Ce(this.parameters.vvSize.offset[0]+e*this.parameters.vvSize.factor[0],this.parameters.vvSize.minSize[0],this.parameters.vvSize.maxSize[0])}else o.has(ge.SIZE)&&(v*=o.get(ge.SIZE).data[0]);const g=i.camera,S=hi;xe(S,i.point);const T=v*g.pixelRatio/2+4*g.pixelRatio;l(bi[0],S[0]-T,S[1]+T,0),l(bi[1],S[0]+T,S[1]+T,0),l(bi[2],S[0]+T,S[1]-T,0),l(bi[3],S[0]-T,S[1]-T,0);for(let e=0;e<4;e++)if(!g.unprojectFromRenderScreen(bi[e],Oi[e]))return;We(g.eye,Oi[0],Oi[1],Ai),We(g.eye,Oi[1],Oi[2],Ri),We(g.eye,Oi[2],Oi[3],Li),We(g.eye,Oi[3],Oi[0],Ci);let _=Number.MAX_VALUE,y=0;const b=ni(this.parameters,o)?d.length-2:d.length-5;for(let e=0;e<b;e+=3){li[0]=d[e]+t[12],li[1]=d[e+1]+t[13],li[2]=d[e+2]+t[14];const i=(e+3)%d.length;if(ci[0]=d[i]+t[12],ci[1]=d[i+1]+t[13],ci[2]=d[i+2]+t[14],Me(Ai,li)<0&&Me(Ai,ci)<0||Me(Ri,li)<0&&Me(Ri,ci)<0||Me(Li,li)<0&&Me(Li,ci)<0||Me(Ci,li)<0&&Me(Ci,ci)<0)continue;if(g.projectToRenderScreen(li,mi),g.projectToRenderScreen(ci,fi),mi[2]<0&&fi[2]>0){h(di,li,ci);const e=g.frustum,t=-Me(e[we.NEAR],li)/m(di,Ve(e[we.NEAR]));f(di,di,t),c(li,li,di),g.projectToRenderScreen(li,mi)}else if(mi[2]>0&&fi[2]<0){h(di,ci,li);const e=g.frustum,t=-Me(e[we.NEAR],ci)/m(di,Ve(e[we.NEAR]));f(di,di,t),c(ci,ci,di),g.projectToRenderScreen(ci,fi)}else if(mi[2]<0&&fi[2]<0)continue;mi[2]=0,fi[2]=0;const r=Ne(ze(mi,fi,gi),S);r<_&&(_=r,p(ui,li),p(vi,ci),y=e/3)}const O=i.rayBegin,A=i.rayEnd;if(_<T*T){let e=Number.MAX_VALUE;if(Fe(ze(ui,vi,gi),ze(O,A,Si),pi)){h(pi,pi,O);const t=u(pi);f(pi,pi,1/t),e=t/n(O,A)}a(e,pi,y,!1)}}get _layout(){const e=ue().vec3f(ge.POSITION).vec3f(ge.PREVPOSITION).vec3f(ge.NEXTPOSITION).f32(ge.SUBDIVISIONFACTOR).vec2f(ge.UV0);return this.parameters.vvSize?e.f32(ge.SIZEFEATUREATTRIBUTE):e.f32(ge.SIZE),this.parameters.vvColor?e.f32(ge.COLORFEATUREATTRIBUTE):e.vec4f(ge.COLOR),this.parameters.vvOpacity&&e.f32(ge.OPACITYFEATUREATTRIBUTE),Xe()&&e.vec4u8(ge.OBJECTANDLAYERIDCOLOR),e}createBufferWriter(){return new ai(this._layout,this.parameters)}createGLMaterial(e){return new ri(e)}validateParameters(e){"miter"!==e.join&&(e.miterLimit=0),null!=e.markerParameters&&(e.markerScale=e.markerParameters.width/e.width)}}class ri extends pe{constructor(){super(...arguments),this._stipplePattern=null}dispose(){super.dispose(),this._stippleTextures.release(this._stipplePattern),this._stipplePattern=null}beginSlot(e){const t=this._material.parameters.stipplePattern;return this._stipplePattern!==t&&(this._material.setParameters({stippleTexture:this._stippleTextures.swap(t,this._stipplePattern)}),this._stipplePattern=t),this.getTechnique(Qt,e)}}class si extends he{constructor(){super(...arguments),this.width=0,this.color=Ie,this.join="miter",this.cap=Zt.BUTT,this.miterLimit=5,this.writeDepth=!0,this.hasPolygonOffset=!1,this.stippleTexture=null,this.stipplePreferContinuous=!0,this.markerParameters=null,this.markerScale=1,this.hasSlicePlane=!1,this.vvFastUpdate=!1,this.isClosed=!1,this.falloff=0,this.innerWidth=0,this.wireframe=!1}get transparent(){return this.color[3]<1||null!=this.stipplePattern&&(this.stippleOffColor?.[3]??0)<1}}class ai{constructor(e,t){this.vertexBufferLayout=e,this._parameters=t,this.numJoinSubdivisions=0;const i=t.stipplePattern?1:0;switch(this._parameters.join){case"miter":case"bevel":this.numJoinSubdivisions=i;break;case"round":this.numJoinSubdivisions=1+i}}_isClosed(e){return ni(this._parameters,e)}allocate(e){return this.vertexBufferLayout.createBuffer(e)}elementCount(e){const t=e.get(ge.POSITION).indices.length/2+1,i=this._isClosed(e);let r=i?2:4;return r+=((i?t:t-1)-(i?0:1))*(2*this.numJoinSubdivisions+4),r+=2,this._parameters.wireframe&&(r=2+4*(r-2)),r}write(e,t,i,r,s,a){const c=Ti,d=_i,h=yi,m=i.get(ge.POSITION),f=m.indices,u=m.data.length/3,v=i.get(ge.DISTANCETOSTART)?.data;f&&f.length!==2*(u-1)&&console.warn("RibbonLineMaterial does not support indices");const g=i.get(ge.SIZEFEATUREATTRIBUTE)?.data[0]??i.get(ge.SIZE)?.data[0]??1;let S=[1,1,1,1],T=0;const _=this.vertexBufferLayout.fields.has(ge.COLORFEATUREATTRIBUTE);_?T=i.get(ge.COLORFEATUREATTRIBUTE).data[0]:i.has(ge.COLOR)&&(S=i.get(ge.COLOR).data);const y=this.vertexBufferLayout.fields.has(ge.OPACITYFEATUREATTRIBUTE),b=y?i.get(ge.OPACITYFEATUREATTRIBUTE).data[0]:0,O=new Float32Array(s.buffer),A=Xe()?new Uint8Array(s.buffer):null,R=this.vertexBufferLayout.stride/4;let L=a*R;const C=L;let E=0;const x=v?(e,t,i)=>E=v[i]:(e,t,i)=>E+=n(e,t),D=(e,t,i,s,a,o,n)=>{if(O[L++]=t[0],O[L++]=t[1],O[L++]=t[2],O[L++]=e[0],O[L++]=e[1],O[L++]=e[2],O[L++]=i[0],O[L++]=i[1],O[L++]=i[2],O[L++]=s,O[L++]=n,O[L++]=a,O[L++]=g,_)O[L++]=T;else{const e=Math.min(4*o,S.length-4);O[L++]=S[e],O[L++]=S[e+1],O[L++]=S[e+2],O[L++]=S[e+3]}y&&(O[L++]=b),Xe()&&(r&&(A[4*L]=r[0],A[4*L+1]=r[1],A[4*L+2]=r[2],A[4*L+3]=r[3]),L++)};L+=R,l(d,m.data[0],m.data[1],m.data[2]),e&&o(d,d,e);const P=this._isClosed(i);if(P){const t=m.data.length-3;l(c,m.data[t],m.data[t+1],m.data[t+2]),e&&o(c,c,e)}else l(h,m.data[3],m.data[4],m.data[5]),e&&o(h,h,e),D(d,d,h,1,ti.LEFT_CAP_START,0,0),D(d,d,h,1,ti.RIGHT_CAP_START,0,0),p(c,d),p(d,h);const I=P?0:1,w=P?u:u-1;for(let t=I;t<w;t++){const i=(t+1)%u*3;l(h,m.data[i],m.data[i+1],m.data[i+2]),e&&o(h,h,e),x(c,d,t),D(c,d,h,0,ti.LEFT_JOIN_END,t,E),D(c,d,h,0,ti.RIGHT_JOIN_END,t,E);const r=this.numJoinSubdivisions;for(let e=0;e<r;++e){const i=(e+1)/(r+1);D(c,d,h,i,ti.LEFT_JOIN_END,t,E),D(c,d,h,i,ti.RIGHT_JOIN_END,t,E)}D(c,d,h,1,ti.LEFT_JOIN_START,t,E),D(c,d,h,1,ti.RIGHT_JOIN_START,t,E),p(c,d),p(d,h)}P?(l(h,m.data[3],m.data[4],m.data[5]),e&&o(h,h,e),E=x(c,d,w),D(c,d,h,0,ti.LEFT_JOIN_END,I,E),D(c,d,h,0,ti.RIGHT_JOIN_END,I,E)):(E=x(c,d,w),D(c,d,d,0,ti.LEFT_CAP_END,w,E),D(c,d,d,0,ti.RIGHT_CAP_END,w,E)),oi(O,C+R,O,C,R),L=oi(O,L-R,O,L,R),this._parameters.wireframe&&this._addWireframeVertices(s,C,L,R)}_addWireframeVertices(e,t,i,r){const s=new Float32Array(e.buffer,i*Float32Array.BYTES_PER_ELEMENT),a=new Float32Array(e.buffer,t*Float32Array.BYTES_PER_ELEMENT,i-t);let o=0;const n=e=>o=oi(a,e,s,o,r);for(let e=0;e<a.length-1;e+=2*r)n(e),n(e+2*r),n(e+1*r),n(e+2*r),n(e+1*r),n(e+3*r)}}function oi(e,t,i,r,s){for(let a=0;a<s;a++)i[r++]=e[t++];return r}function ni(e,t){return!!e.isClosed&&t.get(ge.POSITION).indices.length>2}const li=g(),ci=g(),di=g(),pi=g(),hi=g(),mi=Ee(),fi=Ee(),ui=g(),vi=g(),gi=je(),Si=je(),Ti=g(),_i=g(),yi=g(),bi=[Ee(),Ee(),Ee(),Ee()],Oi=[g(),g(),g(),g()],Ai=Ue(),Ri=Ue(),Li=Ue(),Ci=Ue();export{Zt as C,xt as L,Yt as M,vt as O,wt as P,ii as R,Rt as U,Ct as W,It as a,Dt as b,Jt as c,Gt as d,Pt as e,Ht as f,$t as g,Nt as h,Et as i,kt as m};
