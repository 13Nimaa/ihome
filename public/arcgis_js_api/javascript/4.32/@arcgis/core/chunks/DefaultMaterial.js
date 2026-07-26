/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{e,f as t,i as o,n as a,a as r,h as i,s as n,d as s,x as l}from"./vec3.js";import{Z as c,g as d,a as m,f as u}from"./vec3f64.js";import{V as h}from"./ViewingMode.js";import{n as p}from"./InterleavedLayout.js";import{g as v,S as f,U as g,T as x,i as b,F as T,m as w,n as M,p as S,o as C}from"./Matrix4BindUniform.js";import{N as y,a as O,D as E,C as z}from"./NormalAttribute.glsl.js";import{Z as N,i as j,g as _,e as I,ac as L,H as G,l as P,S as A,m as F,I as D,M as R,_ as V,Q as B,p as H,q as U,h as W,b as q,k as Y,F as J,$ as Z,ad as X,C as k,c as $,d as K,t as Q,o as ee,J as te,r as oe,s as ae,u as re,v as ie,w as ne,x as se,y as le,K as ce,N as de,L as me,R as ue,P as he}from"./StencilUtils.js";import{o as pe}from"../core/lang.js";import{g as ve,I as fe}from"./glsl.js";import{I as ge,F as xe,C as be,d as Te,a as we,P as Me,b as Se,c as Ce,e as ye,f as Oe,g as Ee,h as ze}from"./SceneLighting.js";import{A as Ne,R as je,C as _e,D as Ie}from"./basicInterfaces.js";import{G as Le}from"./GLTextureMaterial.js";import{d as Ge,R as Pe,M as Ae,v as Fe}from"./Material.js";import{i as De,D as Re}from"./DefaultBufferWriter.js";import{V as Ve}from"./VertexAttribute.js";import{g as Be}from"./verticalOffsetUtils.js";import{c as He,f as Ue}from"./vec4f64.js";import{c as We,I as qe}from"./mat3f64.js";import{b as Ye,a as Je,T as Ze,c as Xe,P as ke,F as $e,V as Ke}from"./VertexColor.glsl.js";import{M as Qe,D as et}from"./Matrix3DrawUniform.js";import{b as tt}from"./mat3.js";import{I as ot}from"./mat4f64.js";import{M as at}from"./Matrix4PassUniform.js";import{a as rt,b as it}from"./doublePrecisionUtils.js";import{V as nt}from"./VerticalOffset.glsl.js";import{R as st,M as lt}from"./Matrix4sPassUniform.js";import{B as ct}from"./BindType.js";import{a as dt}from"./AlphaCutoff.js";import{O as mt,c as ut}from"./vec2f64.js";import{F as ht}from"./Float2PassUniform.js";import{_ as pt}from"./tslib.es6.js";import{c as vt}from"./mathUtils.js";import{g as ft}from"./maybe.js";import{watch as gt}from"../core/reactiveUtils.js";import{M as xt}from"../core/scheduling.js";import{property as bt}from"../core/accessorSupport/decorators/property.js";import"./Logger.js";import{subclass as Tt}from"../core/accessorSupport/decorators/subclass.js";import{g as wt}from"./vec2.js";import{InternalRenderCategory as Mt}from"../views/3d/webgl.js";import St from"../views/3d/webgl/RenderNode.js";import{S as Ct,B as yt}from"./ScreenSpacePass.glsl.js";import{S as Ot}from"./ShaderBuilder.js";import{m as Et,d as zt,c as Nt}from"./renderState.js";import{N as jt}from"./NoParameters.js";import{C as _t}from"./CameraSpace.glsl.js";import{T as It,c as Lt,h as Gt,l as Pt,p as At,m as Ft}from"./enums.js";import{a as Dt,T as Rt}from"./Texture.js";import{c as Vt}from"./colorUtils.js";import{s as Bt}from"./vec4.js";import{p as Ht}from"./ShaderTechniqueConfiguration.js";function Ut({normalTexture:t,metallicRoughnessTexture:o,metallicFactor:a,roughnessFactor:r,emissiveTexture:i,emissiveFactor:n,occlusionTexture:s}){return null==t&&null==o&&null==i&&(null==n||e(n,c))&&null==s&&(null==r||1===r)&&(null==a||1===a)}function Wt({normalTexture:t,metallicRoughnessTexture:o,metallicFactor:a,roughnessFactor:r,emissiveTexture:i,emissiveFactor:n,occlusionTexture:s}){return null==t&&null==o&&null==i&&(null==n||e(n,c))&&null==s&&(null==r||1===r)&&(null==a||1===a||0===a)}const qt=d(1,1,.5),Yt=d(0,.6,.2),Jt=d(0,1,.2);function Zt(e,t){const o=e.fragment;switch(o.code.add(ve`struct ShadingNormalParameters {
vec3 normalView;
vec3 viewDirection;
} shadingParams;`),t.doubleSidedMode){case Xt.None:o.code.add(ve`vec3 shadingNormal(ShadingNormalParameters params) {
return normalize(params.normalView);
}`);break;case Xt.View:o.code.add(ve`vec3 shadingNormal(ShadingNormalParameters params) {
return dot(params.normalView, params.viewDirection) > 0.0 ? normalize(-params.normalView) : normalize(params.normalView);
}`);break;case Xt.WindingOrder:o.code.add(ve`vec3 shadingNormal(ShadingNormalParameters params) {
return gl_FrontFacing ? normalize(params.normalView) : normalize(-params.normalView);
}`);break;default:pe(t.doubleSidedMode);case Xt.COUNT:}}var Xt;function kt(e,t){switch(t.normalType){case y.Attribute:case y.Compressed:e.include(O,t),e.varyings.add("vNormalWorld","vec3"),e.varyings.add("vNormalView","vec3"),e.vertex.uniforms.add(new Qe("transformNormalGlobalFromModel",(e=>e.transformNormalGlobalFromModel)),new v("transformNormalViewFromGlobal",(e=>e.transformNormalViewFromGlobal))),e.vertex.code.add(ve`void forwardNormal() {
vNormalWorld = transformNormalGlobalFromModel * normalModel();
vNormalView = transformNormalViewFromGlobal * vNormalWorld;
}`);break;case y.ScreenDerivative:e.vertex.code.add(ve`void forwardNormal() {}`);break;default:pe(t.normalType);case y.COUNT:}}!function(e){e[e.None=0]="None",e[e.View=1]="View",e[e.WindingOrder=2]="WindingOrder",e[e.COUNT=3]="COUNT"}(Xt||(Xt={}));class $t extends Je{constructor(){super(...arguments),this.transformNormalViewFromGlobal=We()}}class Kt extends Ye{constructor(){super(...arguments),this.transformNormalGlobalFromModel=We(),this.toMapSpace=He()}}function Qt(e){e.vertex.code.add(ve`vec4 offsetBackfacingClipPosition(vec4 posClip, vec3 posWorld, vec3 normalWorld, vec3 camPosWorld) {
vec3 camToVert = posWorld - camPosWorld;
bool isBackface = dot(camToVert, normalWorld) > 0.0;
if (isBackface) {
posClip.z += 0.0000003 * posClip.w;
}
return posClip;
}`)}const eo=We();function to(e,o){const a=o.hasModelTransformation,r=o.instancedDoublePrecision;a&&(e.vertex.uniforms.add(new at("model",(e=>e.modelTransformation??ot))),e.vertex.uniforms.add(new v("normalLocalOriginFromModel",(e=>(tt(eo,e.modelTransformation??ot),eo))))),o.instanced&&r&&(e.attributes.add(Ve.INSTANCEMODELORIGINHI,"vec3"),e.attributes.add(Ve.INSTANCEMODELORIGINLO,"vec3"),e.attributes.add(Ve.INSTANCEMODEL,"mat3"),e.attributes.add(Ve.INSTANCEMODELNORMAL,"mat3"));const i=e.vertex;r&&(i.include(et,o),i.uniforms.add(new N("viewOriginHi",(e=>rt(t(oo,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),oo))),new N("viewOriginLo",(e=>it(t(oo,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),oo))))),i.code.add(ve`
    vec3 getVertexInLocalOriginSpace() {
      return ${a?r?"(model * vec4(instanceModel * localPosition().xyz, 1.0)).xyz":"(model * localPosition()).xyz":r?"instanceModel * localPosition().xyz":"localPosition().xyz"};
    }

    vec3 subtractOrigin(vec3 _pos) {
      ${r?ve`
          // Negated inputs are intentionally the first two arguments. The other way around the obfuscation in dpAdd() stopped
          // working for macOS 14+ and iOS 17+.
          // Issue: https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/56280
          vec3 originDelta = dpAdd(-instanceModelOriginHi, -instanceModelOriginLo, viewOriginHi, viewOriginLo);
          return _pos - originDelta;`:"return vpos;"}
    }
    `),i.code.add(ve`
    vec3 dpNormal(vec4 _normal) {
      return normalize(${a?r?"normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz)":"normalLocalOriginFromModel * _normal.xyz":r?"instanceModelNormal * _normal.xyz":"_normal.xyz"});
    }
    `),o.output===f.Normal&&(j(i),i.code.add(ve`
    vec3 dpNormalView(vec4 _normal) {
      return normalize((viewNormal * ${a?r?"vec4(normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz), 1.0)":"vec4(normalLocalOriginFromModel * _normal.xyz, 1.0)":r?"vec4(instanceModelNormal * _normal.xyz, 1.0)":"_normal"}).xyz);
    }
    `)),o.hasVertexTangents&&i.code.add(ve`
    vec4 dpTransformVertexTangent(vec4 _tangent) {
      ${a?r?"return vec4(normalLocalOriginFromModel * (instanceModelNormal * _tangent.xyz), _tangent.w);":"return vec4(normalLocalOriginFromModel * _tangent.xyz, _tangent.w);":r?"return vec4(instanceModelNormal * _tangent.xyz, _tangent.w);":"return _tangent;"}
    }`)}const oo=m();function ao(e,t){t.hasSymbolColors?(e.include(E),e.attributes.add(Ve.SYMBOLCOLOR,"vec4"),e.varyings.add("colorMixMode","mediump float"),e.vertex.code.add(ve`int symbolColorMixMode;
vec4 getSymbolColor() {
return decodeSymbolColor(symbolColor, symbolColorMixMode) * 0.003921568627451;
}
void forwardColorMixMode() {
colorMixMode = float(symbolColorMixMode) + 0.5;
}`)):(e.fragment.uniforms.add(new ge("colorMixMode",(e=>Ge[e.colorMixMode]))),e.vertex.code.add(ve`vec4 getSymbolColor() { return vec4(1.0); }
void forwardColorMixMode() {}`))}function ro(e,t){switch(t.output){case f.Shadow:case f.ShadowHighlight:case f.ShadowExcludeHighlight:case f.ViewshedShadow:e.fragment.include(st),e.fragment.code.add(ve`float _calculateFragDepth(const in float depth) {
const float SLOPE_SCALE = 2.0;
const float BIAS = 20.0 * .000015259;
float m = max(abs(dFdx(depth)), abs(dFdy(depth)));
return depth + SLOPE_SCALE * m + BIAS;
}
void outputDepth(float _linearDepth) {
fragColor = floatToRgba4(_calculateFragDepth(_linearDepth));
}`)}}class io extends g{constructor(e,t){super(e,"float",ct.Draw,((o,a,r)=>o.setUniform1f(e,t(a,r))))}}function no(e,t){lo(e,t,new _("textureAlphaCutoff",(e=>e.textureAlphaCutoff)))}function so(e,t){lo(e,t,new io("textureAlphaCutoff",(e=>e.textureAlphaCutoff)))}function lo(e,t,o){const a=e.fragment,r=t.alphaDiscardMode,i=r===Ne.Blend;r!==Ne.Mask&&r!==Ne.MaskBlend||a.uniforms.add(o),a.code.add(ve`
    void discardOrAdjustAlpha(inout vec4 color) {
      ${r===Ne.Opaque?"color.a = 1.0;":`if (color.a < ${i?ve.float(dt):"textureAlphaCutoff"}) {\n              discard;\n             } ${fe(r===Ne.Mask,"else { color.a = 1.0; }")}`}
    }
  `)}function co(e,t){const{vertex:o,fragment:a}=e,r=t.hasColorTexture&&t.alphaDiscardMode!==Ne.Opaque,{output:i,normalType:n,hasColorTextureTransform:s}=t;switch(i){case f.Depth:I(o,t),e.include(Ze,t),e.fragment.include(A,t),e.include(L,t),r&&a.uniforms.add(new P("tex",(e=>e.texture))),o.main.add(ve`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),e.include(no,t),a.main.add(ve`
        discardBySlice(vpos);
        ${fe(r,ve`vec4 texColor = texture(tex, ${s?"colorUV":"vuv0"});
                discardOrAdjustAlpha(texColor);`)}`);break;case f.Shadow:case f.ShadowHighlight:case f.ShadowExcludeHighlight:case f.ViewshedShadow:case f.ObjectAndLayerIdColor:I(o,t),e.include(Ze,t),e.include(L,t),e.include(G,t),e.include(ro,t),e.fragment.include(A,t),e.include(D,t),Xe(e),e.varyings.add("depth","float"),r&&a.uniforms.add(new P("tex",(e=>e.texture))),o.main.add(ve`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPositionWithDepth(proj, view, vpos, nearFar, depth);
forwardTextureCoordinates();
forwardObjectAndLayerIdColor();`),e.include(no,t),a.main.add(ve`
        discardBySlice(vpos);
        ${fe(r,ve`vec4 texColor = texture(tex, ${s?"colorUV":"vuv0"});
                discardOrAdjustAlpha(texColor);`)}
        ${i===f.ObjectAndLayerIdColor?ve`outputObjectAndLayerIdColor();`:ve`outputDepth(depth);`}`);break;case f.Normal:{I(o,t),e.include(Ze,t),e.include(O,t),e.include(kt,t),e.include(L,t),e.include(G,t),r&&a.uniforms.add(new P("tex",(e=>e.texture))),n===y.ScreenDerivative&&e.varyings.add("vPositionView","vec3");const i=n===y.Attribute||n===y.Compressed;o.main.add(ve`
        vpos = getVertexInLocalOriginSpace();
        ${i?ve`vNormalWorld = dpNormalView(vvLocalNormal(normalModel()));`:ve`vPositionView = (view * vec4(vpos, 1.0)).xyz;`}
        vpos = subtractOrigin(vpos);
        vpos = addVerticalOffset(vpos, localOrigin);
        gl_Position = transformPosition(proj, view, vpos);
        forwardTextureCoordinates();`),e.fragment.include(A,t),e.include(no,t),a.main.add(ve`
        discardBySlice(vpos);
        ${fe(r,ve`vec4 texColor = texture(tex, ${s?"colorUV":"vuv0"});
                discardOrAdjustAlpha(texColor);`)}

        ${n===y.ScreenDerivative?ve`vec3 normal = screenDerivativeNormal(vPositionView);`:ve`vec3 normal = normalize(vNormalWorld);
                    if (gl_FrontFacing == false){
                      normal = -normal;
                    }`}
        fragColor = vec4(0.5 + 0.5 * normal, 1.0);`);break}case f.Highlight:I(o,t),e.include(Ze,t),e.include(L,t),e.include(G,t),r&&a.uniforms.add(new P("tex",(e=>e.texture))),o.main.add(ve`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),e.fragment.include(A,t),e.include(no,t),e.include(F,t),a.main.add(ve`
        discardBySlice(vpos);
        ${fe(r,ve`vec4 texColor = texture(tex, ${s?"colorUV":"vuv0"});
                discardOrAdjustAlpha(texColor);`)}
        calculateOcclusionAndOutputHighlight();`)}}function mo(e,t){const o=e.fragment;t.hasVertexTangents?(e.attributes.add(Ve.TANGENT,"vec4"),e.varyings.add("vTangent","vec4"),t.doubleSidedMode===Xt.WindingOrder?o.code.add(ve`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = gl_FrontFacing ? vTangent.w : -vTangent.w;
vec3 tangent = normalize(gl_FrontFacing ? vTangent.xyz : -vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`):o.code.add(ve`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = vTangent.w;
vec3 tangent = normalize(vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`)):o.code.add(ve`mat3 computeTangentSpace(vec3 normal, vec3 pos, vec2 st) {
vec3 Q1 = dFdx(pos);
vec3 Q2 = dFdy(pos);
vec2 stx = dFdx(st);
vec2 sty = dFdy(st);
float det = stx.t * sty.s - sty.t * stx.s;
vec3 T = stx.t * Q2 - sty.t * Q1;
T = T - normal * dot(normal, T);
T *= inversesqrt(max(dot(T,T), 1.e-10));
vec3 B = sign(det) * cross(normal, T);
return mat3(T, B, normal);
}`),t.textureCoordinateType!==R.None&&(e.include(V,t),o.uniforms.add(t.bindType===ct.Pass?new P("normalTexture",(e=>e.textureNormal)):new x("normalTexture",(e=>e.textureNormal))),t.hasNormalTextureTransform&&(o.uniforms.add(new ht("scale",(e=>e.scale??mt))),o.uniforms.add(new v("normalTextureTransformMatrix",(e=>e.normalTextureTransformMatrix??qe)))),o.code.add(ve`vec3 computeTextureNormal(mat3 tangentSpace, vec2 uv) {
vec3 rawNormal = textureLookup(normalTexture, uv).rgb * 2.0 - 1.0;`),t.hasNormalTextureTransform&&o.code.add(ve`mat3 normalTextureRotation = mat3(normalTextureTransformMatrix[0][0]/scale[0], normalTextureTransformMatrix[0][1]/scale[1], 0.0,
normalTextureTransformMatrix[1][0]/scale[0], normalTextureTransformMatrix[1][1]/scale[1], 0.0,
0.0, 0.0, 0.0 );
rawNormal.xy = (normalTextureRotation * vec3(rawNormal.x, rawNormal.y, 1.0)).xy;`),o.code.add(ve`return tangentSpace * rawNormal;
}`))}const uo=Object.freeze(Object.defineProperty({__proto__:null,build:function(){const e=new Ot,t=e.fragment;return e.include(Ct),t.include(B),t.uniforms.add(new P("depthMap",(e=>e.depthTexture)),new x("tex",(e=>e.colorTexture)),new xe("blurSize",(e=>e.blurSize)),new _("projScale",((e,t)=>{const o=t.camera.distance;return o>5e4?Math.max(0,e.projScale-(o-5e4)):e.projScale}))),t.code.add(ve`
    void blurFunction(vec2 uv, float r, float center_d, float sharpness, inout float wTotal, inout float bTotal) {
      float c = texture(tex, uv).r;
      float d = linearDepthFromTexture(depthMap, uv);

      float ddiff = d - center_d;

      float w = exp(-r * r * ${ve.float(.08)} - ddiff * ddiff * sharpness);
      wTotal += w;
      bTotal += w * c;
    }
  `),e.outputs.add("fragBlur","float"),t.main.add(ve`
    float b = 0.0;
    float w_total = 0.0;

    float center_d = linearDepthFromTexture(depthMap, uv);

    float sharpness = -0.05 * projScale / center_d;
    for (int r = -${ve.int(4)}; r <= ${ve.int(4)}; ++r) {
      float rf = float(r);
      vec2 uvOffset = uv + rf * blurSize;
      blurFunction(uvOffset, rf, center_d, sharpness, w_total, b);
    }
    fragBlur = b / w_total;`),e}},Symbol.toStringTag,{value:"Module"}));class ho extends H{constructor(e,t){super(e,t,new U(uo,(()=>Promise.resolve().then((()=>uo)))))}initializePipeline(){return Et({colorWrite:zt})}}class po extends jt{constructor(){super(...arguments),this.projScale=1}}class vo extends po{constructor(){super(...arguments),this.intensity=1}}class fo extends jt{}class go extends fo{constructor(){super(...arguments),this.blurSize=ut()}}function xo(e){return Math.max(10,20*e.computeScreenPixelSizeAtDist(Math.abs(4*e.relativeElevation)))}const bo=ut(),To=Object.freeze(Object.defineProperty({__proto__:null,build:function(){const e=new Ot,t=e.fragment;return e.include(Ct),e.include(_t),t.include(B),t.uniforms.add(new W("radius",(e=>xo(e.camera)))).code.add(ve`vec3 sphere[16] = vec3[16](
vec3(0.186937, 0.0, 0.0),
vec3(0.700542, 0.0, 0.0),
vec3(-0.864858, -0.481795, -0.111713),
vec3(-0.624773, 0.102853, -0.730153),
vec3(-0.387172, 0.260319, 0.007229),
vec3(-0.222367, -0.642631, -0.707697),
vec3(-0.01336, -0.014956, 0.169662),
vec3(0.122575, 0.1544, -0.456944),
vec3(-0.177141, 0.85997, -0.42346),
vec3(-0.131631, 0.814545, 0.524355),
vec3(-0.779469, 0.007991, 0.624833),
vec3(0.308092, 0.209288,0.35969),
vec3(0.359331, -0.184533, -0.377458),
vec3(0.192633, -0.482999, -0.065284),
vec3(0.233538, 0.293706, -0.055139),
vec3(0.417709, -0.386701, 0.442449)
);
float fallOffFunction(float vv, float vn, float bias) {
float f = max(radius * radius - vv, 0.0);
return f * f * f * max(vn - bias, 0.0);
}`),t.code.add(ve`float aoValueFromPositionsAndNormal(vec3 C, vec3 n_C, vec3 Q) {
vec3 v = Q - C;
float vv = dot(v, v);
float vn = dot(normalize(v), n_C);
return fallOffFunction(vv, vn, 0.1);
}`),t.uniforms.add(new P("normalMap",(e=>e.normalTexture)),new P("depthMap",(e=>e.depthTexture)),new _("projScale",(e=>e.projScale)),new P("rnm",(e=>e.noiseTexture)),new ht("rnmScale",((e,t)=>wt(bo,t.camera.fullWidth/e.noiseTexture.descriptor.width,t.camera.fullHeight/e.noiseTexture.descriptor.height))),new _("intensity",(e=>e.intensity)),new q("screenSize",(e=>wt(bo,e.camera.fullWidth,e.camera.fullHeight)))),e.outputs.add("fragOcclusion","float"),t.main.add(ve`
      float depth = depthFromTexture(depthMap, uv);

      // Early out if depth is out of range, such as in the sky
      if (depth >= 1.0 || depth <= 0.0) {
        fragOcclusion = 1.0;
        return;
      }

      // get the normal of current fragment
      vec4 norm4 = texture(normalMap, uv);
      if(norm4.a != 1.0) {
        fragOcclusion = 1.0;
        return;
      }
      vec3 norm = vec3(-1.0) + 2.0 * norm4.xyz;

      float currentPixelDepth = linearizeDepth(depth);
      vec3 currentPixelPos = reconstructPosition(gl_FragCoord.xy, currentPixelDepth);

      float sum = 0.0;
      vec3 tapPixelPos;

      vec3 fres = normalize(2.0 * texture(rnm, uv * rnmScale).xyz - 1.0);

      // note: the factor 2.0 should not be necessary, but makes ssao much nicer.
      // bug or deviation from CE somewhere else?
      float ps = projScale / (2.0 * currentPixelPos.z * zScale.x + zScale.y);

      for(int i = 0; i < ${ve.int(16)}; ++i) {
        vec2 unitOffset = reflect(sphere[i], fres).xy;
        vec2 offset = vec2(-unitOffset * radius * ps);

        // don't use current or very nearby samples
        if( abs(offset.x) < 2.0 || abs(offset.y) < 2.0){
          continue;
        }

        vec2 tc = vec2(gl_FragCoord.xy + offset);
        if (tc.x < 0.0 || tc.y < 0.0 || tc.x > screenSize.x || tc.y > screenSize.y) continue;
        vec2 tcTap = tc / screenSize;
        float occluderFragmentDepth = linearDepthFromTexture(depthMap, tcTap);

        tapPixelPos = reconstructPosition(tc, occluderFragmentDepth);

        sum += aoValueFromPositionsAndNormal(currentPixelPos, norm, tapPixelPos);
      }

      // output the result
      float A = max(1.0 - sum * intensity / float(${ve.int(16)}), 0.0);

      // Anti-tone map to reduce contrast and drag dark region farther: (x^0.2 + 1.2 * x^4) / 2.2
      A = (pow(A, 0.2) + 1.2 * A * A * A * A) / 2.2;

      fragOcclusion = A;`),e},getRadius:xo},Symbol.toStringTag,{value:"Module"}));class wo extends H{constructor(e,t){super(e,t,new U(To,(()=>Promise.resolve().then((()=>To)))))}initializePipeline(){return Et({colorWrite:zt})}}let Mo=class extends St{constructor(e){super(e),this.consumes={required:["normals"]},this.produces=Mt.SSAO,this.isEnabled=()=>!1,this._enableTime=xt(0),this._passParameters=new vo,this._drawParameters=new go}initialize(){const e=Uint8Array.from(atob("eXKEvZaUc66cjIKElE1jlJ6MjJ6Ufkl+jn2fcXp5jBx7c6KEflSGiXuXeW6OWs+tfqZ2Yot2Y7Zzfo2BhniEj3xoiXuXj4eGZpqEaHKDWjSMe7palFlzc3BziYOGlFVzg6Zzg7CUY5JrjFF7eYJ4jIKEcyyEonSXe7qUfqZ7j3xofqZ2c4R5lFZ5Y0WUbppoe1l2cIh2ezyUho+BcHN2cG6DbpqJhqp2e1GcezhrdldzjFGUcyxjc3aRjDyEc1h7Sl17c6aMjH92pb6Mjpd4dnqBjMOEhqZleIOBYzB7gYx+fnqGjJuEkWlwnCx7fGl+c4hjfGyRe5qMlNOMfnqGhIWHc6OMi4GDc6aMfqZuc6aMzqJzlKZ+lJ6Me3qRfoFue0WUhoR5UraEa6qMkXiPjMOMlJOGe7JrUqKMjK6MeYRzdod+Sl17boiPc6qEeYBlcIh2c1WEe7GDiWCDa0WMjEmMdod+Y0WcdntzhmN8WjyMjKJjiXtzgYxYaGd+a89zlEV7e2GJfnd+lF1rcK5zc4p5cHuBhL6EcXp5eYB7fnh8iX6HjIKEeaxuiYOGc66RfG2Ja5hzjlGMjEmMe9OEgXuPfHyGhPeEdl6JY02McGuMfnqGhFiMa3WJfnx2l4hwcG1uhmN8c0WMc39og1GBbrCEjE2EZY+JcIh2cIuGhIWHe0mEhIVrc09+gY5+eYBlnCyMhGCDl3drfmmMgX15aGd+gYx+fnuRfnhzY1SMsluJfnd+hm98WtNrcIuGh4SEj0qPdkqOjFF7jNNjdnqBgaqUjMt7boeBhnZ4jDR7c5pze4GGjEFrhLqMjHyMc0mUhKZze4WEa117kWlwbpqJjHZ2eX2Bc09zeId+e0V7WlF7jHJ2l72BfId8l3eBgXyBe897jGl7c66cgW+Xc76EjKNbgaSEjGx4fId8jFFjgZB8cG6DhlFziZhrcIh2fH6HgUqBgXiPY8dahGFzjEmMhEFre2dxhoBzc5SGfleGe6alc7aUeYBlhKqUdlp+cH5za4OEczxza0Gcc4J2jHZ5iXuXjH2Jh5yRjH2JcFx+hImBjH+MpddCl3dreZeJjIt8ZW18bm1zjoSEeIOBlF9oh3N7hlqBY4+UeYFwhLJjeYFwaGd+gUqBYxiEYot2fqZ2ondzhL6EYyiEY02Ea0VjgZB8doaGjHxoc66cjEGEiXuXiXWMiZhreHx8frGMe75rY02Ec5pzfnhzlEp4a3VzjM+EhFFza3mUY7Zza1V5e2iMfGyRcziEhDyEkXZ2Y4OBnCx7g5t2eyBjgV6EhEFrcIh2dod+c4Z+nJ5zjm15jEmUeYxijJp7nL6clIpjhoR5WrZraGd+fnuRa6pzlIiMg6ZzfHx5foh+eX1ufnB5eX1ufnB5aJt7UqKMjIh+e3aBfm5lbYSBhGFze6J4c39oc0mUc4Z+e0V7fKFVe0WEdoaGY02Ec4Z+Y02EZYWBfH6HgU1+gY5+hIWUgW+XjJ57ebWRhFVScHuBfJ6PhBx7WqJzlM+Ujpd4gHZziX6HjHmEgZN+lJt5boiPe2GJgX+GjIGJgHZzeaxufnB5hF2JtdN7jJ57hp57hK6ElFVzg6ZzbmiEbndzhIWHe3uJfoFue3qRhJd2j3xoc65zlE1jc3p8lE1jhniEgXJ7e657vZaUc3qBh52BhIF4aHKDa9drgY5+c52GWqZzbpqJe8tjnM+UhIeMfo2BfGl+hG1zSmmMjKJjZVaGgX15c1lze0mEp4OHa3mUhIWHhDyclJ6MeYOJkXiPc0VzhFiMlKaEboSJa5Jze41re3qRhn+HZYWBe0mEc4p5fnORbox5lEp4hGFjhGGEjJuEc1WEhLZjeHeGa7KlfHx2hLaMeX1ugY5+hIWHhKGPjMN7c1WEho1zhoBzZYx7fnhzlJt5exyUhFFziXtzfmmMa6qMYyiEiXxweV12kZSMeWqXSl17fnhzxmmMrVGEe1mcc4p5eHeGjK6MgY5+doaGa6pzlGV7g1qBh4KHkXiPeW6OaKqafqZ2eXZ5e1V7jGd7boSJc3BzhJd2e0mcYot2h1RoY8dahK6EQmWEWjx7e1l2lL6UgXyBdnR4eU9zc0VreX1umqaBhld7fo2Bc6KEc5Z+hDyEcIeBWtNrfHyGe5qMhMuMe5qMhEGEbVVupcNzg3aHhIF4boeBe0mEdlptc39ofFl5Y8uUlJOGiYt2UmGEcyxjjGx4jFF7a657ZYWBnElzhp57iXtrgZN+tfOEhIOBjE2HgU1+e8tjjKNbiWCDhE15gUqBgYN7fnqGc66ce9d7iYSBj0qPcG6DnGGcT3eGa6qMZY+JlIiMl4hwc3aRdnqBlGV7eHJ2hLZjfnuRhDyEeX6MSk17g6Z+c6aUjHmEhIF4gXyBc76EZW18fGl+fkl+jCxrhoVwhDyUhIqGlL2DlI6EhJd2tdN7eYORhEGMa2Faa6pzc3Bzc4R5lIRznM+UY9eMhDycc5Z+c4p5c4iGY117pb6MgXuPrbJafnx2eYOJeXZ5e657hDyEcziElKZjfoB5eHeGj4WRhGGEe6KGeX1utTStc76EhFGJnCyMa5hzfH6HnNeceYB7hmN8gYuMhIVrczSMgYF8h3N7c5pza5hzjJqEYIRdgYuMlL2DeYRzhGGEeX1uhLaEc4iGeZ1zdl6JhrVteX6Me2iMfm5lWqJzSpqEa6pzdnmchHx2c6OMhNdrhoR5g3aHczxzeW52gV6Ejm15frGMc0Vzc4Z+l3drfniJe+9rWq5rlF1rhGGEhoVwe9OEfoh+e7pac09+c3qBY0lrhDycdnp2lJ6MiYOGhGCDc3aRlL2DlJt5doaGdnp2gYF8gWeOjF2Uc4R5c5Z+jEmMe7KEc4mEeYJ4dmyBe0mcgXiPbqJ7eYB7fmGGiYSJjICGlF1reZ2PnElzbpqJfH6Hc39oe4WEc5eJhK6EhqyJc3qBgZB8c09+hEmEaHKDhFGJc5SGiXWMUpaEa89zc6OMnCyMiXtrho+Be5qMc7KEjJ57dmN+hKGPjICGbmiEe7prdod+hGCDdnmchBx7eX6MkXZ2hGGEa657hm98jFFjY5JreYOJgY2EjHZ2a295Y3FajJ6Mc1J+YzB7e4WBjF2Uc4R5eV12gYxzg1qBeId+c9OUc5pzjFFjgY5+hFiMlIaPhoR5lIpjjIKBlNdSe7KEeX2BfrGMhIqGc65zjE2UhK6EklZ+QmWEeziMWqZza3VzdnR4foh+gYF8n3iJiZhrnKp7gYF8eId+lJ6Me1lrcIuGjKJjhmN8c66MjFF7a6prjJ6UnJ5zezyUfruRWlF7nI5zfHyGe657h4SEe8tjhBx7jFFjc09+c39ojICMeZeJeXt+YzRzjHZ2c0WEcIeBeXZ5onSXkVR+gYJ+eYFwdldzgYF7eX2BjJ6UiXuXlE1jh4SEe1mchLJjc4Z+hqZ7eXZ5bm1zlL6Ue5p7iWeGhKqUY5pzjKJjcIeBe8t7gXyBYIRdlEp4a3mGnK6EfmmMZpqEfFl5gYxzjKZuhGFjhoKGhHx2fnx2eXuMe3aBiWeGvbKMe6KGa5hzYzB7gZOBlGV7hmN8hqZlYot2Y117a6pzc6KEfId8foB5rctrfneJfJ6PcHN2hFiMc5pzjH92c0VzgY2EcElzdmCBlFVzg1GBc65zY4OBboeBcHiBeYJ4ewxzfHx5lIRzlEmEnLKEbk1zfJ6PhmN8eYBljBiEnMOEiXxwezyUcIeBe76EdsKEeX2BdnR4jGWUrXWMjGd7fkl+j4WRlEGMa5Jzho+BhDyEfnqMeXt+g3aHlE1jczClhNN7ZW18eHx8hGFjZW18iXWMjKJjhH57gYuMcIuGWjyMe4ZtjJuExmmMj4WRdntzi4GDhFFzYIRdnGGcjJp7Y0F7e4WEkbCGiX57fnSHa657a6prhBCMe3Z+SmmMjH92eHJ2hK6EY1FzexhrvbKMnI5za4OEfnd+eXuMhImBe897hLaMjN+EfG+BeIOBhF1+eZeJi4GDkXZ2eXKEgZ6Ejpd4c2GHa1V5e5KUfqZuhCx7jKp7lLZrg11+hHx2hFWUoot2nI5zgbh5mo9zvZaUe3qRbqKMfqZ2kbCGhFiM"),(e=>e.charCodeAt(0))),t=new Dt;t.wrapMode=It.CLAMP_TO_EDGE,t.pixelFormat=Lt.RGB,t.wrapMode=It.REPEAT,t.hasMipmap=!0,t.width=32,t.height=32,this._passParameters.noiseTexture=new Rt(this.renderingContext,t,e),this.techniques.precompile(wo),this.techniques.precompile(ho),this.addHandles(gt((()=>this.isEnabled()),(()=>this._enableTime=xt(0))))}destroy(){this._passParameters.noiseTexture=ft(this._passParameters.noiseTexture)}render(e){const t=this.bindParameters,o=e.find((({name:e})=>"normals"===e)),a=o?.getTexture(),r=o?.getTexture(Gt),i=this.fboCache,n=t.camera,s=n.fullViewport[2],l=n.fullViewport[3],c=Math.round(s/2),d=Math.round(l/2),m=this.techniques.get(wo),u=this.techniques.get(ho);if(!m.compiled||!u.compiled)return this._enableTime=xt(performance.now()),this.requestRender(je.UPDATE),i.acquire(c,d,Mt.SSAO,be.RED);0===this._enableTime&&(this._enableTime=xt(performance.now()));const h=this.renderingContext,p=this.view.qualitySettings.fadeDuration,v=n.relativeElevation,f=vt((Te-v)/(Te-we),0,1),g=p>0?Math.min(p,performance.now()-this._enableTime)/p:1,x=g*f;this._passParameters.normalTexture=a,this._passParameters.depthTexture=r,this._passParameters.projScale=1/n.computeScreenPixelSizeAtDist(1),this._passParameters.intensity=4*So/xo(n)**6*x;const b=i.acquire(s,l,"ssao input",be.RG);h.bindFramebuffer(b.fbo),h.setViewport(0,0,s,l),h.bindTechnique(m,t,this._passParameters,this._drawParameters),h.screen.draw();const T=i.acquire(c,d,"ssao blur",be.RED);h.bindFramebuffer(T.fbo),this._drawParameters.colorTexture=b.getTexture(),wt(this._drawParameters.blurSize,0,2/l),h.bindTechnique(u,t,this._passParameters,this._drawParameters),h.setViewport(0,0,c,d),h.screen.draw(),b.release();const w=i.acquire(c,d,Mt.SSAO,be.RED);return h.bindFramebuffer(w.fbo),h.setViewport(0,0,s,l),h.setClearColor(1,1,1,0),h.clear(Pt.COLOR),this._drawParameters.colorTexture=T.getTexture(),wt(this._drawParameters.blurSize,2/s,0),h.bindTechnique(u,t,this._passParameters,this._drawParameters),h.setViewport(0,0,c,d),h.screen.draw(),h.setViewport4fv(n.fullViewport),T.release(),g<1&&this.requestRender(je.UPDATE),w}};pt([bt()],Mo.prototype,"consumes",void 0),pt([bt()],Mo.prototype,"produces",void 0),pt([bt({constructOnly:!0})],Mo.prototype,"isEnabled",void 0),Mo=pt([Tt("esri.views.3d.webgl-engine.effects.ssao.SSAO")],Mo);const So=.5;function Co(e,t){const o=e.fragment;t.receiveAmbientOcclusion?(o.uniforms.add(new Y("ssaoTex",(e=>e.ssao?.getTexture()))),o.constants.add("blurSizePixelsInverse","float",.5),o.code.add(ve`float evaluateAmbientOcclusionInverse() {
vec2 ssaoTextureSizeInverse = 1.0 / vec2(textureSize(ssaoTex, 0));
return texture(ssaoTex, gl_FragCoord.xy * blurSizePixelsInverse * ssaoTextureSizeInverse).r;
}
float evaluateAmbientOcclusion() {
return 1.0 - evaluateAmbientOcclusionInverse();
}`)):o.code.add(ve`float evaluateAmbientOcclusionInverse() { return 1.0; }
float evaluateAmbientOcclusion() { return 0.0; }`)}function yo(e,o){const a=e.fragment,r=void 0!==o.lightingSphericalHarmonicsOrder?o.lightingSphericalHarmonicsOrder:2;0===r?(a.uniforms.add(new N("lightingAmbientSH0",(({lighting:e})=>t(Oo,e.sh.r[0],e.sh.g[0],e.sh.b[0])))),a.code.add(ve`vec3 calculateAmbientIrradiance(vec3 normal, float ambientOcclusion) {
vec3 ambientLight = 0.282095 * lightingAmbientSH0;
return ambientLight * (1.0 - ambientOcclusion);
}`)):1===r?(a.uniforms.add(new J("lightingAmbientSH_R",(({lighting:e})=>Bt(Eo,e.sh.r[0],e.sh.r[1],e.sh.r[2],e.sh.r[3]))),new J("lightingAmbientSH_G",(({lighting:e})=>Bt(Eo,e.sh.g[0],e.sh.g[1],e.sh.g[2],e.sh.g[3]))),new J("lightingAmbientSH_B",(({lighting:e})=>Bt(Eo,e.sh.b[0],e.sh.b[1],e.sh.b[2],e.sh.b[3])))),a.code.add(ve`vec3 calculateAmbientIrradiance(vec3 normal, float ambientOcclusion) {
vec4 sh0 = vec4(
0.282095,
0.488603 * normal.x,
0.488603 * normal.z,
0.488603 * normal.y
);
vec3 ambientLight = vec3(
dot(lightingAmbientSH_R, sh0),
dot(lightingAmbientSH_G, sh0),
dot(lightingAmbientSH_B, sh0)
);
return ambientLight * (1.0 - ambientOcclusion);
}`)):2===r&&(a.uniforms.add(new N("lightingAmbientSH0",(({lighting:e})=>t(Oo,e.sh.r[0],e.sh.g[0],e.sh.b[0]))),new J("lightingAmbientSH_R1",(({lighting:e})=>Bt(Eo,e.sh.r[1],e.sh.r[2],e.sh.r[3],e.sh.r[4]))),new J("lightingAmbientSH_G1",(({lighting:e})=>Bt(Eo,e.sh.g[1],e.sh.g[2],e.sh.g[3],e.sh.g[4]))),new J("lightingAmbientSH_B1",(({lighting:e})=>Bt(Eo,e.sh.b[1],e.sh.b[2],e.sh.b[3],e.sh.b[4]))),new J("lightingAmbientSH_R2",(({lighting:e})=>Bt(Eo,e.sh.r[5],e.sh.r[6],e.sh.r[7],e.sh.r[8]))),new J("lightingAmbientSH_G2",(({lighting:e})=>Bt(Eo,e.sh.g[5],e.sh.g[6],e.sh.g[7],e.sh.g[8]))),new J("lightingAmbientSH_B2",(({lighting:e})=>Bt(Eo,e.sh.b[5],e.sh.b[6],e.sh.b[7],e.sh.b[8])))),a.code.add(ve`vec3 calculateAmbientIrradiance(vec3 normal, float ambientOcclusion) {
vec3 ambientLight = 0.282095 * lightingAmbientSH0;
vec4 sh1 = vec4(
0.488603 * normal.x,
0.488603 * normal.z,
0.488603 * normal.y,
1.092548 * normal.x * normal.y
);
vec4 sh2 = vec4(
1.092548 * normal.y * normal.z,
0.315392 * (3.0 * normal.z * normal.z - 1.0),
1.092548 * normal.x * normal.z,
0.546274 * (normal.x * normal.x - normal.y * normal.y)
);
ambientLight += vec3(
dot(lightingAmbientSH_R1, sh1),
dot(lightingAmbientSH_G1, sh1),
dot(lightingAmbientSH_B1, sh1)
);
ambientLight += vec3(
dot(lightingAmbientSH_R2, sh2),
dot(lightingAmbientSH_G2, sh2),
dot(lightingAmbientSH_B2, sh2)
);
return ambientLight * (1.0 - ambientOcclusion);
}`),o.pbrMode!==Me.Normal&&o.pbrMode!==Me.Schematic||a.code.add(ve`const vec3 skyTransmittance = vec3(0.9, 0.9, 1.0);
vec3 calculateAmbientRadiance(float ambientOcclusion)
{
vec3 ambientLight = 1.2 * (0.282095 * lightingAmbientSH0) - 0.2;
return ambientLight *= (1.0 - ambientOcclusion) * skyTransmittance;
}`))}const Oo=m(),Eo=He();function zo(e){e.constants.add("ambientBoostFactor","float",Se)}function No(e){e.uniforms.add(new W("lightingGlobalFactor",(e=>e.lighting.globalFactor)))}function jo(e,t){const o=e.fragment;switch(e.include(Co,t),t.pbrMode!==Me.Disabled&&e.include(Ce,t),e.include(yo,t),e.include(Z),o.code.add(ve`
    const float GAMMA_SRGB = ${ve.float(Vt)};
    const float INV_GAMMA_SRGB = 0.4761904;
    ${t.pbrMode===Me.Disabled?"":"const vec3 GROUND_REFLECTANCE = vec3(0.2);"}
  `),zo(o),No(o),ye(o),o.code.add(ve`
    float additionalDirectedAmbientLight(vec3 vPosWorld) {
      float vndl = dot(${t.spherical?ve`normalize(vPosWorld)`:ve`vec3(0.0, 0.0, 1.0)`}, mainLightDirection);
      return smoothstep(0.0, 1.0, clamp(vndl * 2.5, 0.0, 1.0));
    }
  `),Oe(o),o.code.add(ve`vec3 evaluateAdditionalLighting(float ambientOcclusion, vec3 vPosWorld) {
float additionalAmbientScale = additionalDirectedAmbientLight(vPosWorld);
return (1.0 - ambientOcclusion) * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor * mainLightIntensity;
}`),t.pbrMode){case Me.Disabled:case Me.WaterOnIntegratedMesh:case Me.Water:e.include(Ee),o.code.add(ve`vec3 evaluateSceneLighting(vec3 normalWorld, vec3 albedo, float shadow, float ssao, vec3 additionalLight) {
vec3 mainLighting = applyShading(normalWorld, shadow);
vec3 ambientLighting = calculateAmbientIrradiance(normalWorld, ssao);
vec3 albedoLinear = pow(albedo, vec3(GAMMA_SRGB));
vec3 totalLight = mainLighting + ambientLighting + additionalLight;
totalLight = min(totalLight, vec3(PI));
vec3 outColor = vec3((albedoLinear / PI) * totalLight);
return pow(outColor, vec3(INV_GAMMA_SRGB));
}`);break;case Me.Normal:case Me.Schematic:o.code.add(ve`const float fillLightIntensity = 0.25;
const float horizonLightDiffusion = 0.4;
const float additionalAmbientIrradianceFactor = 0.02;
vec3 evaluateSceneLightingPBR(vec3 normal, vec3 albedo, float shadow, float ssao, vec3 additionalLight, vec3 viewDir, vec3 normalGround, vec3 mrr, vec4 _emission, float additionalAmbientIrradiance)
{
vec3 viewDirection = -viewDir;
vec3 h = normalize(viewDirection + mainLightDirection);
PBRShadingInfo inputs;
inputs.NdotV = clamp(abs(dot(normal, viewDirection)), 0.001, 1.0);
inputs.NdotNG = clamp(dot(normal, normalGround), -1.0, 1.0);
vec3 reflectedView = normalize(reflect(viewDirection, normal));
inputs.RdotNG = clamp(dot(reflectedView, normalGround), -1.0, 1.0);
inputs.albedoLinear = pow(albedo, vec3(GAMMA_SRGB));
inputs.ssao = ssao;
inputs.metalness = mrr[0];
inputs.roughness = clamp(mrr[1] * mrr[1], 0.001, 0.99);`),o.code.add(ve`inputs.f0 = (0.16 * mrr[2] * mrr[2]) * (1.0 - inputs.metalness) + inputs.albedoLinear * inputs.metalness;
inputs.f90 = vec3(clamp(dot(inputs.f0, vec3(50.0 * 0.33)), 0.0, 1.0));
inputs.diffuseColor = inputs.albedoLinear * (vec3(1.0) - inputs.f0) * (1.0 - inputs.metalness);`),t.useFillLights?o.uniforms.add(new yt("hasFillLights",(e=>e.enableFillLights))):o.constants.add("hasFillLights","bool",!1),o.code.add(ve`vec3 ambientDir = vec3(5.0 * normalGround[1] - normalGround[0] * normalGround[2], - 5.0 * normalGround[0] - normalGround[2] * normalGround[1], normalGround[1] * normalGround[1] + normalGround[0] * normalGround[0]);
ambientDir = ambientDir != vec3(0.0) ? normalize(ambientDir) : normalize(vec3(5.0, -1.0, 0.0));
inputs.NdotAmbDir = hasFillLights ? abs(dot(normal, ambientDir)) : 1.0;
float NdotL = clamp(dot(normal, mainLightDirection), 0.001, 1.0);
vec3 mainLightIrradianceComponent = NdotL * (1.0 - shadow) * mainLightIntensity;
vec3 fillLightsIrradianceComponent = inputs.NdotAmbDir * mainLightIntensity * fillLightIntensity;
vec3 ambientLightIrradianceComponent = calculateAmbientIrradiance(normal, ssao) + additionalLight;
inputs.skyIrradianceToSurface = ambientLightIrradianceComponent + mainLightIrradianceComponent + fillLightsIrradianceComponent ;
inputs.groundIrradianceToSurface = GROUND_REFLECTANCE * ambientLightIrradianceComponent + mainLightIrradianceComponent + fillLightsIrradianceComponent ;`),o.uniforms.add(new W("lightingSpecularStrength",(e=>e.lighting.mainLight.specularStrength)),new W("lightingEnvironmentStrength",(e=>e.lighting.mainLight.environmentStrength))).code.add(ve`vec3 horizonRingDir = inputs.RdotNG * normalGround - reflectedView;
vec3 horizonRingH = normalize(viewDirection + horizonRingDir);
inputs.NdotH_Horizon = dot(normal, horizonRingH);
float NdotH = clamp(dot(normal, h), 0.0, 1.0);
vec3 mainLightRadianceComponent = lightingSpecularStrength * normalDistribution(NdotH, inputs.roughness) * mainLightIntensity * (1.0 - shadow);
vec3 horizonLightRadianceComponent = lightingEnvironmentStrength * normalDistribution(inputs.NdotH_Horizon, min(inputs.roughness + horizonLightDiffusion, 1.0)) * mainLightIntensity * fillLightIntensity;
vec3 ambientLightRadianceComponent = lightingEnvironmentStrength * calculateAmbientRadiance(ssao) + additionalLight;
float normalDirectionModifier = mix(1., min(mix(0.1, 2.0, (inputs.NdotNG + 1.) * 0.5), 1.0), clamp(inputs.roughness * 5.0, 0.0 , 1.0));
inputs.skyRadianceToSurface = (ambientLightRadianceComponent + horizonLightRadianceComponent) * normalDirectionModifier + mainLightRadianceComponent;
inputs.groundRadianceToSurface = 0.5 * GROUND_REFLECTANCE * (ambientLightRadianceComponent + horizonLightRadianceComponent) * normalDirectionModifier + mainLightRadianceComponent;
inputs.averageAmbientRadiance = ambientLightIrradianceComponent[1] * (1.0 + GROUND_REFLECTANCE[1]);`),o.code.add(ve`
        vec3 reflectedColorComponent = evaluateEnvironmentIllumination(inputs);
        vec3 additionalMaterialReflectanceComponent = inputs.albedoLinear * additionalAmbientIrradiance;
        vec3 emissionComponent = _emission.rgb == vec3(0.0) ? _emission.rgb : pow(_emission.rgb, vec3(GAMMA_SRGB));
        vec3 outColorLinear = reflectedColorComponent + additionalMaterialReflectanceComponent + emissionComponent;
        ${t.pbrMode!==Me.Schematic||t.hasColorTexture?ve`vec3 outColor = pow(blackLevelSoftCompression(outColorLinear, inputs), vec3(INV_GAMMA_SRGB));`:ve`vec3 outColor = pow(max(vec3(0.0), outColorLinear - 0.005 * inputs.averageAmbientRadiance), vec3(INV_GAMMA_SRGB));`}
        return outColor;
      }
    `);break;case Me.Simplified:case Me.TerrainWithWater:ye(o),Oe(o),o.code.add(ve`const float roughnessTerrain = 0.5;
const float specularityTerrain = 0.5;
const vec3 fresnelReflectionTerrain = vec3(0.04);
vec3 evaluatePBRSimplifiedLighting(vec3 n, vec3 c, float shadow, float ssao, vec3 al, vec3 vd, vec3 nup) {
vec3 viewDirection = -vd;
vec3 h = normalize(viewDirection + mainLightDirection);
float NdotL = clamp(dot(n, mainLightDirection), 0.001, 1.0);
float NdotV = clamp(abs(dot(n, viewDirection)), 0.001, 1.0);
float NdotH = clamp(dot(n, h), 0.0, 1.0);
float NdotNG = clamp(dot(n, nup), -1.0, 1.0);
vec3 albedoLinear = pow(c, vec3(GAMMA_SRGB));
float lightness = 0.3 * albedoLinear[0] + 0.5 * albedoLinear[1] + 0.2 * albedoLinear[2];
vec3 f0 = (0.85 * lightness + 0.15) * fresnelReflectionTerrain;
vec3 f90 =  vec3(clamp(dot(f0, vec3(50.0 * 0.33)), 0.0, 1.0));
vec3 mainLightIrradianceComponent = (1. - shadow) * NdotL * mainLightIntensity;
vec3 ambientLightIrradianceComponent = calculateAmbientIrradiance(n, ssao) + al;
vec3 ambientSky = ambientLightIrradianceComponent + mainLightIrradianceComponent;
vec3 indirectDiffuse = ((1.0 - NdotNG) * mainLightIrradianceComponent + (1.0 + NdotNG ) * ambientSky) * 0.5;
vec3 outDiffColor = albedoLinear * (1.0 - f0) * indirectDiffuse / PI;
vec3 mainLightRadianceComponent = normalDistribution(NdotH, roughnessTerrain) * mainLightIntensity;
vec2 dfg = prefilteredDFGAnalytical(roughnessTerrain, NdotV);
vec3 specularColor = f0 * dfg.x + f90 * dfg.y;
vec3 specularComponent = specularityTerrain * specularColor * mainLightRadianceComponent;
vec3 outColorLinear = outDiffColor + specularComponent;
vec3 outColor = pow(outColorLinear, vec3(INV_GAMMA_SRGB));
return outColor;
}`);break;default:pe(t.pbrMode);case Me.COUNT:}}class _o extends g{constructor(e,t,o){super(e,"mat4",ct.Draw,((o,a,r,i)=>o.setUniformMatrix4fv(e,t(a,r,i))),o)}}class Io extends jt{constructor(){super(...arguments),this.modelTransformation=ot}}class Lo extends Io{constructor(){super(...arguments),this.origin=m()}}function Go(e,t){t.receiveShadows&&(e.fragment.uniforms.add(new lt("shadowMapMatrix",((e,t)=>t.shadowMap.getShadowMapMatrices(e.origin)),4)),Ao(e))}function Po(e,t){t.receiveShadows&&(e.fragment.uniforms.add(new _o("shadowMapMatrix",((e,t)=>t.shadowMap.getShadowMapMatrices(e.origin)),4)),Ao(e))}function Ao(e){const t=e.fragment;t.include(st),t.uniforms.add(new Y("shadowMap",(e=>e.shadowMap.depthTexture)),new X("numCascades",(e=>e.shadowMap.numCascades)),new J("cascadeDistances",(e=>e.shadowMap.cascadeDistances))).code.add(ve`int chooseCascade(float depth, out mat4 mat) {
vec4 distance = cascadeDistances;
int i = depth < distance[1] ? 0 : depth < distance[2] ? 1 : depth < distance[3] ? 2 : 3;
mat = i == 0 ? shadowMapMatrix[0] : i == 1 ? shadowMapMatrix[1] : i == 2 ? shadowMapMatrix[2] : shadowMapMatrix[3];
return i;
}
vec3 lightSpacePosition(vec3 _vpos, mat4 mat) {
vec4 lv = mat * vec4(_vpos, 1.0);
lv.xy /= lv.w;
return 0.5 * lv.xyz + vec3(0.5);
}
vec2 cascadeCoordinates(int i, ivec2 textureSize, vec3 lvpos) {
float xScale = float(textureSize.y) / float(textureSize.x);
return vec2((float(i) + lvpos.x) * xScale, lvpos.y);
}
float readShadowMapDepth(ivec2 uv, sampler2D _depthTex) {
return rgba4ToFloat(texelFetch(_depthTex, uv, 0));
}
float posIsInShadow(ivec2 uv, vec3 lvpos, sampler2D _depthTex) {
return readShadowMapDepth(uv, _depthTex) < lvpos.z ? 1.0 : 0.0;
}
float filterShadow(vec2 uv, vec3 lvpos, ivec2 texSize, sampler2D _depthTex) {
vec2 st = fract(uv * vec2(texSize) + vec2(0.5));
ivec2 base = ivec2(uv * vec2(texSize) - vec2(0.5));
float s00 = posIsInShadow(ivec2(base.x, base.y), lvpos, _depthTex);
float s10 = posIsInShadow(ivec2(base.x + 1, base.y), lvpos, _depthTex);
float s11 = posIsInShadow(ivec2(base.x + 1, base.y + 1), lvpos, _depthTex);
float s01 = posIsInShadow(ivec2(base.x, base.y + 1), lvpos, _depthTex);
return mix(mix(s00, s10, st.x), mix(s01, s11, st.x), st.y);
}
float readShadowMap(const in vec3 _vpos, float _linearDepth) {
mat4 mat;
int i = chooseCascade(_linearDepth, mat);
if (i >= numCascades) { return 0.0; }
vec3 lvpos = lightSpacePosition(_vpos, mat);
if (lvpos.z >= 1.0 || lvpos.x < 0.0 || lvpos.x > 1.0 || lvpos.y < 0.0 || lvpos.y > 1.0) { return 0.0; }
ivec2 size = textureSize(shadowMap, 0);
vec2 uv = cascadeCoordinates(i, size, lvpos);
return filterShadow(uv, lvpos, size, shadowMap);
}`)}function Fo(e,t){t.hasColorTextureTransform?(e.varyings.add("colorUV","vec2"),e.vertex.uniforms.add(new v("colorTextureTransformMatrix",(e=>e.colorTextureTransformMatrix??qe))).code.add(ve`void forwardColorUV(){
colorUV = (colorTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(ve`void forwardColorUV(){}`)}function Do(e,t){t.hasNormalTextureTransform&&t.textureCoordinateType!==R.None?(e.varyings.add("normalUV","vec2"),e.vertex.uniforms.add(new v("normalTextureTransformMatrix",(e=>e.normalTextureTransformMatrix??qe))).code.add(ve`void forwardNormalUV(){
normalUV = (normalTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(ve`void forwardNormalUV(){}`)}function Ro(e,t){t.hasEmissionTextureTransform&&t.textureCoordinateType!==R.None?(e.varyings.add("emissiveUV","vec2"),e.vertex.uniforms.add(new v("emissiveTextureTransformMatrix",(e=>e.emissiveTextureTransformMatrix??qe))).code.add(ve`void forwardEmissiveUV(){
emissiveUV = (emissiveTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(ve`void forwardEmissiveUV(){}`)}function Vo(e,t){t.hasOcclusionTextureTransform&&t.textureCoordinateType!==R.None?(e.varyings.add("occlusionUV","vec2"),e.vertex.uniforms.add(new v("occlusionTextureTransformMatrix",(e=>e.occlusionTextureTransformMatrix??qe))).code.add(ve`void forwardOcclusionUV(){
occlusionUV = (occlusionTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(ve`void forwardOcclusionUV(){}`)}function Bo(e,t){t.hasMetallicRoughnessTextureTransform&&t.textureCoordinateType!==R.None?(e.varyings.add("metallicRoughnessUV","vec2"),e.vertex.uniforms.add(new v("metallicRoughnessTextureTransformMatrix",(e=>e.metallicRoughnessTextureTransformMatrix??qe))).code.add(ve`void forwardMetallicRoughnessUV(){
metallicRoughnessUV = (metallicRoughnessTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(ve`void forwardMetallicRoughnessUV(){}`)}function Ho(e){e.include(k),e.code.add(ve`
    vec3 mixExternalColor(vec3 internalColor, vec3 textureColor, vec3 externalColor, int mode) {
      // workaround for artifacts in macOS using Intel Iris Pro
      // see: https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/10475
      vec3 internalMixed = internalColor * textureColor;
      vec3 allMixed = internalMixed * externalColor;

      if (mode == ${ve.int(z.Multiply)}) {
        return allMixed;
      }
      if (mode == ${ve.int(z.Ignore)}) {
        return internalMixed;
      }
      if (mode == ${ve.int(z.Replace)}) {
        return externalColor;
      }

      // tint (or something invalid)
      float vIn = rgb2v(internalMixed);
      vec3 hsvTint = rgb2hsv(externalColor);
      vec3 hsvOut = vec3(hsvTint.x, hsvTint.y, vIn * hsvTint.z);
      return hsv2rgb(hsvOut);
    }

    float mixExternalOpacity(float internalOpacity, float textureOpacity, float externalOpacity, int mode) {
      // workaround for artifacts in macOS using Intel Iris Pro
      // see: https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/10475
      float internalMixed = internalOpacity * textureOpacity;
      float allMixed = internalMixed * externalOpacity;

      if (mode == ${ve.int(z.Ignore)}) {
        return internalMixed;
      }
      if (mode == ${ve.int(z.Replace)}) {
        return externalOpacity;
      }

      // multiply or tint (or something invalid)
      return allMixed;
    }
  `)}const Uo=Object.freeze(Object.defineProperty({__proto__:null,build:function(e){const t=new Ot,{vertex:o,fragment:a,varyings:r}=t,{output:i,normalType:n,offsetBackfaces:s,instancedColor:l,spherical:c,receiveShadows:d,snowCover:m,pbrMode:u,textureAlphaPremultiplied:h,instancedDoublePrecision:p,hasVertexColors:v,hasVertexTangents:f,hasColorTexture:g,hasNormalTexture:x,hasNormalTextureTransform:w,hasColorTextureTransform:M}=e;if(I(o,e),t.include(ke),r.add("vpos","vec3"),t.include(G,e),t.include(to,e),t.include(nt,e),t.include(Fo,e),!b(i))return t.include(co,e),t;t.include(Do,e),t.include(Ro,e),t.include(Vo,e),t.include(Bo,e),$(o,e),t.include(O,e),t.include(Ze,e);const S=n===y.Attribute||n===y.Compressed;return S&&s&&t.include(Qt),t.include(mo,e),t.include(kt,e),l&&t.attributes.add(Ve.INSTANCECOLOR,"vec4"),r.add("vPositionLocal","vec3"),t.include(L,e),t.include($e,e),t.include(ao,e),t.include(Ke,e),o.uniforms.add(new K("externalColor",(e=>e.externalColor))),r.add("vcolorExt","vec4"),t.include(Q,e),o.main.add(ve`
    forwardNormalizedVertexColor();
    vcolorExt = externalColor;
    ${fe(l,"vcolorExt *= instanceColor * 0.003921568627451;")}
    vcolorExt *= vvColor();
    vcolorExt *= getSymbolColor();
    forwardColorMixMode();

    vpos = getVertexInLocalOriginSpace();
    vPositionLocal = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    ${fe(S,"vNormalWorld = dpNormal(vvLocalNormal(normalModel()));")}
    vpos = addVerticalOffset(vpos, localOrigin);
    ${fe(f,"vTangent = dpTransformVertexTangent(tangent);")}
    gl_Position = transformPosition(proj, view, vpos);
    ${fe(S&&s,"gl_Position = offsetBackfacingClipPosition(gl_Position, vpos, vNormalWorld, cameraPosition);")}

    forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
    forwardLinearDepth();
    forwardTextureCoordinates();
    forwardColorUV();
    forwardNormalUV();
    forwardEmissiveUV();
    forwardOcclusionUV();
    forwardMetallicRoughnessUV();

    if (vcolorExt.a < ${ve.float(dt)}) {
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
    }
  `),t.include(jo,e),t.include(Co,e),t.include(no,e),t.include(p?Go:Po,e),t.fragment.include(A,e),t.include(ee,e),$(a,e),a.uniforms.add(o.uniforms.get("localOrigin"),new T("ambient",(e=>e.ambient)),new T("diffuse",(e=>e.diffuse)),new _("opacity",(e=>e.opacity)),new _("layerOpacity",(e=>e.layerOpacity))),g&&a.uniforms.add(new P("tex",(e=>e.texture))),t.include(ze,e),t.include(Ce,e),a.include(Ho),t.include(Zt,e),zo(a),No(a),Oe(a),a.main.add(ve`
    discardBySlice(vpos);
    discardByTerrainDepth();
    ${g?ve`
            vec4 texColor = texture(tex, ${M?"colorUV":"vuv0"});
            ${fe(h,"texColor.rgb /= texColor.a;")}
            discardOrAdjustAlpha(texColor);`:ve`vec4 texColor = vec4(1.0);`}
    shadingParams.viewDirection = normalize(vpos - cameraPosition);
    ${n===y.ScreenDerivative?ve`vec3 normal = screenDerivativeNormal(vPositionLocal);`:ve`shadingParams.normalView = vNormalWorld;
                vec3 normal = shadingNormal(shadingParams);`}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse() * getBakedOcclusion();

    vec3 posWorld = vpos + localOrigin;

      float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
      float shadow = ${d?"max(lightingGlobalFactor * (1.0 - additionalAmbientScale), readShadowMap(vpos, linearDepth))":fe(c,"lightingGlobalFactor * (1.0 - additionalAmbientScale)","0.0")};

    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(${fe(v,"vColor.rgb *")} matColor, texColor.rgb, vcolorExt.rgb, int(colorMixMode));
    float opacity_ = layerOpacity * mixExternalOpacity(${fe(v,"vColor.a * ")} opacity, texColor.a, vcolorExt.a, int(colorMixMode));
    ${x?`mat3 tangentSpace = computeTangentSpace(${f?"normal":"normal, vpos, vuv0"});\n            vec3 shadingNormal = computeTextureNormal(tangentSpace, ${w?"normalUV":"vuv0"});`:"vec3 shadingNormal = normal;"}
    vec3 normalGround = ${c?"normalize(posWorld);":"vec3(0.0, 0.0, 1.0);"}

    ${fe(m,ve`
          float snow = smoothstep(0.5, 0.55, dot(normal, normalGround));
          albedo = mix(albedo, vec3(1), snow);
          shadingNormal = mix(shadingNormal, normal, snow);
          ssao = mix(ssao, 1.0, snow);`)}

    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;

    ${u===Me.Normal||u===Me.Schematic?ve`
            float additionalAmbientIrradiance = additionalAmbientIrradianceFactor * mainLightIntensity[2];
            ${fe(m,ve`mrr = mix(mrr, vec3(0.0, 1.0, 0.04), snow);`)}
            vec4 emission = ${m?"mix(getEmissions(), vec4(0.0), snow)":"getEmissions()"};
            vec3 shadedColor = evaluateSceneLightingPBR(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, shadingParams.viewDirection, normalGround, mrr, emission, additionalAmbientIrradiance);`:ve`vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight);`}
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOID(finalColor, vpos);
  `),t}},Symbol.toStringTag,{value:"Module"}));class Wo extends $t{constructor(){super(...arguments),this.isSchematic=!1,this.usePBR=!1,this.mrrFactors=qt,this.hasVertexColors=!1,this.hasSymbolColors=!1,this.doubleSided=!1,this.doubleSidedType="normal",this.cullFace=_e.Back,this.isInstanced=!1,this.hasInstancedColor=!1,this.emissiveFactor=c,this.instancedDoublePrecision=!1,this.normalType=y.Attribute,this.receiveShadows=!0,this.receiveAmbientOcclusion=!0,this.castShadows=!0,this.ambient=d(.2,.2,.2),this.diffuse=d(.8,.8,.8),this.externalColor=Ue(1,1,1,1),this.colorMixMode="multiply",this.opacity=1,this.layerOpacity=1,this.origin=m(),this.hasSlicePlane=!1,this.offsetTransparentBackfaces=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.vvSymbolAnchor=null,this.vvSymbolRotationMatrix=null,this.modelTransformation=null,this.transparent=!1,this.writeDepth=!0,this.customDepthTest=Ie.Less,this.textureAlphaMode=Ne.Blend,this.textureAlphaCutoff=dt,this.textureAlphaPremultiplied=!1,this.renderOccluded=Pe.Occlude,this.isDecoration=!1}}class qo extends Kt{constructor(){super(...arguments),this.origin=m(),this.slicePlaneLocalOrigin=this.origin}}class Yo extends H{constructor(e,t,o=new U(Uo,(()=>Promise.resolve().then((()=>Uo))))){super(e,t,o),this.type="DefaultMaterialTechnique"}_makePipeline(e,t){const{oitPass:o,output:a,transparent:r,cullFace:i,customDepthTest:n,hasOccludees:s,enableOffset:l}=e,c=o===te.NONE,d=o===te.FrontFace;return Et({blending:b(a)&&r?oe(o):null,culling:(m=e,m.cullFace===_e.None&&(m.hasSlicePlane||m.transparent||m.doubleSidedMode)?null:Nt(i)),depthTest:{func:ae(o,(u=n,u===Ie.Lequal?Ft.LEQUAL:Ft.LESS))},depthWrite:re(e),drawBuffers:a===f.Depth?{buffers:[At.NONE]}:ie(o,a),colorWrite:zt,stencilWrite:s?ne:null,stencilTest:s?t?se:le:null,polygonOffset:c||d?null:ce(l)});var m,u}initializePipeline(e){return this._occludeePipelineState=this._makePipeline(e,!0),this._makePipeline(e,!1)}getPipeline(e){return e?this._occludeePipelineState:super.getPipeline()}}class Jo extends me{constructor(e,t){super(),this.spherical=e,this.doublePrecisionRequiresObfuscation=t,this.alphaDiscardMode=Ne.Opaque,this.doubleSidedMode=Xt.None,this.pbrMode=Me.Disabled,this.cullFace=_e.None,this.normalType=y.Attribute,this.customDepthTest=Ie.Less,this.emissionSource=de.None,this.hasVertexColors=!1,this.hasSymbolColors=!1,this.hasVerticalOffset=!1,this.hasColorTexture=!1,this.hasMetallicRoughnessTexture=!1,this.hasOcclusionTexture=!1,this.hasNormalTexture=!1,this.hasScreenSizePerspective=!1,this.hasVertexTangents=!1,this.hasOccludees=!1,this.hasModelTransformation=!1,this.offsetBackfaces=!1,this.vvSize=!1,this.vvColor=!1,this.receiveShadows=!1,this.receiveAmbientOcclusion=!1,this.textureAlphaPremultiplied=!1,this.instanced=!1,this.instancedColor=!1,this.writeDepth=!0,this.transparent=!1,this.enableOffset=!0,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.snowCover=!1,this.hasColorTextureTransform=!1,this.hasEmissionTextureTransform=!1,this.hasNormalTextureTransform=!1,this.hasOcclusionTextureTransform=!1,this.hasMetallicRoughnessTextureTransform=!1,this.occlusionPass=!1,this.hasVvInstancing=!0,this.useCustomDTRExponentForWater=!1,this.useFillLights=!0}get textureCoordinateType(){return this.hasColorTexture||this.hasMetallicRoughnessTexture||this.emissionSource===de.Texture||this.hasOcclusionTexture||this.hasNormalTexture?R.Default:R.None}get objectAndLayerIdColorInstanced(){return this.instanced}get discardInvisibleFragments(){return this.transparent}}pt([Ht({count:Ne.COUNT})],Jo.prototype,"alphaDiscardMode",void 0),pt([Ht({count:Xt.COUNT})],Jo.prototype,"doubleSidedMode",void 0),pt([Ht({count:Me.COUNT})],Jo.prototype,"pbrMode",void 0),pt([Ht({count:_e.COUNT})],Jo.prototype,"cullFace",void 0),pt([Ht({count:y.COUNT})],Jo.prototype,"normalType",void 0),pt([Ht({count:Ie.COUNT})],Jo.prototype,"customDepthTest",void 0),pt([Ht({count:de.COUNT})],Jo.prototype,"emissionSource",void 0),pt([Ht()],Jo.prototype,"hasVertexColors",void 0),pt([Ht()],Jo.prototype,"hasSymbolColors",void 0),pt([Ht()],Jo.prototype,"hasVerticalOffset",void 0),pt([Ht()],Jo.prototype,"hasColorTexture",void 0),pt([Ht()],Jo.prototype,"hasMetallicRoughnessTexture",void 0),pt([Ht()],Jo.prototype,"hasOcclusionTexture",void 0),pt([Ht()],Jo.prototype,"hasNormalTexture",void 0),pt([Ht()],Jo.prototype,"hasScreenSizePerspective",void 0),pt([Ht()],Jo.prototype,"hasVertexTangents",void 0),pt([Ht()],Jo.prototype,"hasOccludees",void 0),pt([Ht()],Jo.prototype,"hasModelTransformation",void 0),pt([Ht()],Jo.prototype,"offsetBackfaces",void 0),pt([Ht()],Jo.prototype,"vvSize",void 0),pt([Ht()],Jo.prototype,"vvColor",void 0),pt([Ht()],Jo.prototype,"receiveShadows",void 0),pt([Ht()],Jo.prototype,"receiveAmbientOcclusion",void 0),pt([Ht()],Jo.prototype,"textureAlphaPremultiplied",void 0),pt([Ht()],Jo.prototype,"instanced",void 0),pt([Ht()],Jo.prototype,"instancedColor",void 0),pt([Ht()],Jo.prototype,"writeDepth",void 0),pt([Ht()],Jo.prototype,"transparent",void 0),pt([Ht()],Jo.prototype,"enableOffset",void 0),pt([Ht()],Jo.prototype,"terrainDepthTest",void 0),pt([Ht()],Jo.prototype,"cullAboveTerrain",void 0),pt([Ht()],Jo.prototype,"snowCover",void 0),pt([Ht()],Jo.prototype,"hasColorTextureTransform",void 0),pt([Ht()],Jo.prototype,"hasEmissionTextureTransform",void 0),pt([Ht()],Jo.prototype,"hasNormalTextureTransform",void 0),pt([Ht()],Jo.prototype,"hasOcclusionTextureTransform",void 0),pt([Ht()],Jo.prototype,"hasMetallicRoughnessTextureTransform",void 0);const Zo=Object.freeze(Object.defineProperty({__proto__:null,build:function(e){const t=new Ot,{vertex:o,fragment:a,varyings:r}=t,{output:i,offsetBackfaces:n,instancedColor:s,pbrMode:l,snowCover:c,spherical:d}=e,m=l===Me.Normal||l===Me.Schematic;if(I(o,e),t.include(ke),r.add("vpos","vec3"),t.include(G,e),t.include(to,e),t.include(nt,e),t.include(Q,e),b(i)&&($(t.vertex,e),t.include(O,e),t.include(Ze,e),n&&t.include(Qt),s&&t.attributes.add(Ve.INSTANCECOLOR,"vec4"),r.add("vNormalWorld","vec3"),r.add("localvpos","vec3"),t.include(L,e),t.include($e,e),t.include(ao,e),t.include(Ke,e),o.uniforms.add(new K("externalColor",(e=>e.externalColor))),r.add("vcolorExt","vec4"),o.main.add(ve`
      forwardNormalizedVertexColor();
      vcolorExt = externalColor;
      ${fe(s,"vcolorExt *= instanceColor * 0.003921568627451;")}
      vcolorExt *= vvColor();
      vcolorExt *= getSymbolColor();
      forwardColorMixMode();

      bool alphaCut = vcolorExt.a < ${ve.float(dt)};
      vpos = getVertexInLocalOriginSpace();
      localvpos = vpos - view[3].xyz;
      vpos = subtractOrigin(vpos);
      vNormalWorld = dpNormal(vvLocalNormal(normalModel()));
      vpos = addVerticalOffset(vpos, localOrigin);
      vec4 basePosition = transformPosition(proj, view, vpos);

      forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
      forwardLinearDepth();
      forwardTextureCoordinates();

      gl_Position = alphaCut ? vec4(1e38, 1e38, 1e38, 1.0) :
      ${fe(n,"offsetBackfacingClipPosition(basePosition, vpos, vNormalWorld, cameraPosition);","basePosition;")}
    `)),b(i)){const{hasColorTexture:r,hasColorTextureTransform:i,receiveShadows:n}=e;t.include(jo,e),t.include(Co,e),t.include(no,e),t.include(e.instancedDoublePrecision?Go:Po,e),t.fragment.include(A,e),t.include(ee,e),$(t.fragment,e),ye(a),zo(a),No(a),a.uniforms.add(o.uniforms.get("localOrigin"),o.uniforms.get("view"),new T("ambient",(e=>e.ambient)),new T("diffuse",(e=>e.diffuse)),new _("opacity",(e=>e.opacity)),new _("layerOpacity",(e=>e.layerOpacity))),r&&a.uniforms.add(new P("tex",(e=>e.texture))),t.include(ze,e),t.include(Ce,e),a.include(Ho),Oe(a),a.main.add(ve`
      discardBySlice(vpos);
      discardByTerrainDepth();
      vec4 texColor = ${r?`texture(tex, ${i?"colorUV":"vuv0"})`:" vec4(1.0)"};
      ${fe(r,`${fe(e.textureAlphaPremultiplied,"texColor.rgb /= texColor.a;")}\n        discardOrAdjustAlpha(texColor);`)}
      vec3 viewDirection = normalize(vpos - cameraPosition);
      applyPBRFactors();
      float ssao = evaluateAmbientOcclusionInverse();
      ssao *= getBakedOcclusion();

      float additionalAmbientScale = additionalDirectedAmbientLight(vpos + localOrigin);
      vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
      float shadow = ${n?"max(lightingGlobalFactor * (1.0 - additionalAmbientScale), readShadowMap(vpos, linearDepth))":d?"lightingGlobalFactor * (1.0 - additionalAmbientScale)":"0.0"};
      vec3 matColor = max(ambient, diffuse);
      ${e.hasVertexColors?ve`vec3 albedo = mixExternalColor(vColor.rgb * matColor, texColor.rgb, vcolorExt.rgb, int(colorMixMode));
             float opacity_ = layerOpacity * mixExternalOpacity(vColor.a * opacity, texColor.a, vcolorExt.a, int(colorMixMode));`:ve`vec3 albedo = mixExternalColor(matColor, texColor.rgb, vcolorExt.rgb, int(colorMixMode));
             float opacity_ = layerOpacity * mixExternalOpacity(opacity, texColor.a, vcolorExt.a, int(colorMixMode));`}
      ${fe(c,"albedo = mix(albedo, vec3(1), 0.9);")}
      ${ve`vec3 shadingNormal = normalize(vNormalWorld);
             albedo *= 1.2;
             vec3 viewForward = vec3(view[0][2], view[1][2], view[2][2]);
             float alignmentLightView = clamp(dot(viewForward, -mainLightDirection), 0.0, 1.0);
             float transmittance = 1.0 - clamp(dot(viewForward, shadingNormal), 0.0, 1.0);
             float treeRadialFalloff = vColor.r;
             float backLightFactor = 0.5 * treeRadialFalloff * alignmentLightView * transmittance * (1.0 - shadow);
             additionalLight += backLightFactor * mainLightIntensity;`}
      ${fe(m,`vec3 normalGround = ${d?"normalize(vpos + localOrigin)":"vec3(0.0, 0.0, 1.0)"};`)}
      ${m?ve`float additionalAmbientIrradiance = additionalAmbientIrradianceFactor * mainLightIntensity[2];
                 ${fe(c,ve`mrr = vec3(0.0, 1.0, 0.04);`)}
            vec4 emission = ${c?"vec4(0.0)":"getEmissions()"};
            vec3 shadedColor = evaluateSceneLightingPBR(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, normalGround, mrr, emission, additionalAmbientIrradiance);`:ve`vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight);`}
      vec4 finalColor = vec4(shadedColor, opacity_);
      outputColorHighlightOID(finalColor, vpos);`)}return t.include(co,e),t}},Symbol.toStringTag,{value:"Module"}));class Xo extends Yo{constructor(e,t){super(e,t,new U(Zo,(()=>Promise.resolve().then((()=>Zo))))),this.type="RealisticTreeTechnique"}}class ko extends Ae{constructor(e,t){super(e,Ko),this.materialType="default",this.supportsEdges=!0,this.produces=new Map([[ue.OPAQUE_MATERIAL,e=>(w(e)||M(e))&&!this.parameters.transparent],[ue.TRANSPARENT_MATERIAL,e=>(w(e)||M(e))&&this.parameters.transparent&&this.parameters.writeDepth],[ue.TRANSPARENT_MATERIAL_WITHOUT_DEPTH,e=>(S(e)||M(e))&&this.parameters.transparent&&!this.parameters.writeDepth]]),this._vertexBufferLayout=function(e){const t=p().vec3f(Ve.POSITION);return e.normalType===y.Compressed?t.vec2i16(Ve.NORMALCOMPRESSED,{glNormalized:!0}):t.vec3f(Ve.NORMAL),e.hasVertexTangents&&t.vec4f(Ve.TANGENT),(e.textureId||e.normalTextureId||e.metallicRoughnessTextureId||e.emissiveTextureId||e.occlusionTextureId)&&t.vec2f(Ve.UV0),e.hasVertexColors&&t.vec4u8(Ve.COLOR),e.hasSymbolColors&&t.vec4u8(Ve.SYMBOLCOLOR),C()&&t.vec4u8(Ve.OBJECTANDLAYERIDCOLOR),t}(this.parameters),this._configuration=new Jo(t.spherical,t.doublePrecisionRequiresObfuscation)}isVisibleForOutput(e){return e!==f.Shadow&&e!==f.ShadowExcludeHighlight&&e!==f.ShadowHighlight||this.parameters.castShadows}get visible(){const e=this.parameters;if(e.layerOpacity<dt)return!1;const{hasInstancedColor:t,hasVertexColors:o,hasSymbolColors:a,vvColor:r}=e,i=t||r||a,n="replace"===e.colorMixMode,s=e.opacity>=dt;if(o&&i)return n||s;const l=e.externalColor&&e.externalColor[3]>=dt;return o?n?l:s:i?n||s:n?l:s}get hasEmissions(){return!!this.parameters.emissiveTextureId||!e(this.parameters.emissiveFactor,c)}getConfiguration(e,t){const o=this.parameters,{treeRendering:a,doubleSided:r,doubleSidedType:i}=o;return this._configuration.output=e,this._configuration.hasNormalTexture=!a&&!!o.normalTextureId,this._configuration.hasColorTexture=!!o.textureId,this._configuration.hasVertexTangents=!a&&o.hasVertexTangents,this._configuration.instanced=o.isInstanced,this._configuration.instancedDoublePrecision=o.instancedDoublePrecision,this._configuration.vvSize=!!o.vvSize,this._configuration.hasVerticalOffset=null!=o.verticalOffset,this._configuration.hasScreenSizePerspective=null!=o.screenSizePerspective,this._configuration.hasSlicePlane=o.hasSlicePlane,this._configuration.alphaDiscardMode=o.textureAlphaMode,this._configuration.normalType=a?y.Attribute:o.normalType,this._configuration.transparent=o.transparent,this._configuration.writeDepth=o.writeDepth,null!=o.customDepthTest&&(this._configuration.customDepthTest=o.customDepthTest),this._configuration.hasOccludees=t.hasOccludees,this._configuration.cullFace=o.hasSlicePlane?_e.None:o.cullFace,this._configuration.cullAboveTerrain=t.cullAboveTerrain,this._configuration.hasModelTransformation=!a&&null!=o.modelTransformation,this._configuration.hasVertexColors=o.hasVertexColors,this._configuration.hasSymbolColors=o.hasSymbolColors,this._configuration.doubleSidedMode=a?Xt.WindingOrder:r&&"normal"===i?Xt.View:r&&"winding-order"===i?Xt.WindingOrder:Xt.None,this._configuration.instancedColor=o.hasInstancedColor,b(e)?(this._configuration.terrainDepthTest=t.terrainDepthTest,this._configuration.receiveShadows=o.receiveShadows,this._configuration.receiveAmbientOcclusion=o.receiveAmbientOcclusion&&null!=t.ssao):(this._configuration.terrainDepthTest=!1,this._configuration.receiveShadows=this._configuration.receiveAmbientOcclusion=!1),this._configuration.vvColor=!!o.vvColor,this._configuration.textureAlphaPremultiplied=!!o.textureAlphaPremultiplied,this._configuration.pbrMode=o.usePBR?o.isSchematic?Me.Schematic:Me.Normal:Me.Disabled,this._configuration.hasMetallicRoughnessTexture=!a&&!!o.metallicRoughnessTextureId,this._configuration.emissionSource=a?de.None:null!=o.emissiveTextureId?de.Texture:o.usePBR?de.Value:de.None,this._configuration.hasOcclusionTexture=!a&&!!o.occlusionTextureId,this._configuration.offsetBackfaces=!(!o.transparent||!o.offsetTransparentBackfaces),this._configuration.oitPass=t.oitPass,this._configuration.enableOffset=t.camera.relativeElevation<he,this._configuration.snowCover=function(e){return null!=e.weather&&e.weatherVisible&&"snowy"===e.weather.type&&"enabled"===e.weather.snowCover}(t),this._configuration.hasColorTextureTransform=!!o.colorTextureTransformMatrix,this._configuration.hasNormalTextureTransform=!!o.normalTextureTransformMatrix,this._configuration.hasEmissionTextureTransform=!!o.emissiveTextureTransformMatrix,this._configuration.hasOcclusionTextureTransform=!!o.occlusionTextureTransformMatrix,this._configuration.hasMetallicRoughnessTextureTransform=!!o.metallicRoughnessTextureTransformMatrix,this._configuration}intersect(e,c,d,m,u,p){if(null!=this.parameters.verticalOffset){const e=d.camera;t(ra,c[12],c[13],c[14]);let p=null;switch(d.viewingMode){case h.Global:p=a(oa,ra);break;case h.Local:p=o(oa,ta)}let v=0;const f=r(ia,ra,e.eye),g=i(f),x=n(f,f,1/g);let b=null;this.parameters.screenSizePerspective&&(b=s(p,x)),v+=Fe(e,g,this.parameters.verticalOffset,b??0,this.parameters.screenSizePerspective),n(p,p,v),l(aa,p,d.transform.inverseRotation),m=r(Qo,m,aa),u=r(ea,u,aa)}De(e,d,m,u,Be(d.verticalOffset),p)}createGLMaterial(e){return new $o(e)}createBufferWriter(){return new Re(this._vertexBufferLayout)}}class $o extends Le{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){this._material.setParameters({receiveShadows:e.shadowMap.enabled});const o=this._material.parameters;this.updateTexture(o.textureId);const a=e.camera.viewInverseTransposeMatrix;return t(o.origin,a[3],a[7],a[11]),this._material.setParameters(this.textureBindParameters),this.getTechnique(o.treeRendering?Xo:Yo,e)}}class Ko extends Wo{constructor(){super(...arguments),this.treeRendering=!1,this.hasVertexTangents=!1}}const Qo=m(),ea=m(),ta=u(0,0,1),oa=m(),aa=m(),ra=m(),ia=m();export{mo as C,ko as D,jo as E,io as F,Ho as M,Zt as N,ro as O,Po as R,Mo as S,Kt as V,qt as a,qo as b,Wt as c,Co as d,Jt as e,zo as f,No as g,Xt as h,yo as i,Lo as j,kt as k,so as l,Go as m,$t as n,Yt as s,Ut as u};
