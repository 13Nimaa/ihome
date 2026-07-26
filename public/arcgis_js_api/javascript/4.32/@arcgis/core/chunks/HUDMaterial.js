/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{c as e,g as t}from"./mathUtils.js";import{f as o}from"./mat3.js";import{c as i}from"./mat3f64.js";import{i as s}from"./mat4.js";import{c as a}from"./mat4f64.js";import{m as r,g as n,r as l}from"./vec2.js";import{c,f as d}from"./vec2f64.js";import{f as p,m as f,n as u,a as h,s as m,i as g,h as v,o as S,g as b,x as C,d as O}from"./vec3.js";import{a as x,f as A}from"./vec3f64.js";import{Z as P,f as T,d as z,c as y,b as E}from"./vec4f64.js";import{c as j}from"./aaBoundingRect.js";import{o as F}from"./BufferView.js";import{t as D,W as w,H as I,I as R,C as _,F as L,d as B,g as N,j as U,l as M,k as V,h as $,m as H,J as q,p as G,q as W,U as X,v as Y,L as Z,M as k,N as J,R as Q,X as K}from"./StencilUtils.js";import{d as ee}from"./debugFlags2.js";import{n as te,a as oe}from"./InterleavedLayout.js";import{S as ie,i as se,j as ae,o as re}from"./Matrix4BindUniform.js";import{A as ne,H as le,a as ce,b as de}from"./HUDVisibility.glsl.js";import{G as pe,a as fe}from"./GLTextureMaterial.js";import{M as ue,b as he,c as me,p as ge,v as ve,R as Se}from"./Material.js";import{V as be}from"./VertexAttribute.js";import{b as Ce,c as Oe,d as xe,w as Ae,e as Pe,f as Te,g as ze}from"./DefaultBufferWriter.js";import{s as ye}from"./unitUtils.js";import{g as Ee,I as je}from"./glsl.js";import{R as Fe}from"./RgbaFloatEncoding.glsl.js";import{S as De,c as we,b as Ie}from"./VerticalOffset.glsl.js";import{F as Re}from"./Float2PassUniform.js";import{F as _e}from"./Float4DrawUniform.js";import{S as Le}from"./ShaderBuilder.js";import{a as Be}from"./AlphaCutoff.js";import{d as Ne,m as Ue}from"./enums.js";import{m as Me,b as Ve,a as $e,d as He}from"./renderState.js";import{_ as qe}from"./tslib.es6.js";import{p as Ge}from"./ShaderTechniqueConfiguration.js";class We{constructor(){this.factor=new Xe,this.factorAlignment=new Xe}}class Xe{constructor(){this.scale=0,this.factor=0,this.minScaleFactor=0}}function Ye(e,t){const{vertex:o,fragment:i}=e;e.include(D,t),o.include(ne),o.main.add(Ee`vec4 posProjCenter;
if (dot(position, position) > 0.0) {
ProjectHUDAux projectAux;
vec4 posProj = projectPositionHUD(projectAux);
posProjCenter = alignToPixelCenter(posProj, viewport.zw);
forwardViewPosDepth(projectAux.posView);
vec3 vpos = projectAux.posModel;
if (rejectBySlice(vpos)) {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
} else {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
gl_Position = posProjCenter;
gl_PointSize = 1.0;`),i.main.add(Ee`fragColor = vec4(1);
if(discardByTerrainDepth()) {
fragColor.g = 0.5;
}`)}function Ze(e){return e.outlineColor[3]>0&&e.outlineSize>0}function ke(e){var t,o;return e.textureIsSignedDistanceField?(t=e.anchorPosition,o=e.distanceFieldBoundingBox,n(Je,t[0]*(o[2]-o[0])+o[0],t[1]*(o[3]-o[1])+o[1])):r(Je,e.anchorPosition),Je}const Je=c(),Qe=Object.freeze(Object.defineProperty({__proto__:null,build:function(e){const t=new Le,o=e.signedDistanceFieldEnabled;t.include(le,e),t.vertex.include(w,e);const{occlusionPass:i,output:s,oitPass:a}=e;if(i)return t.include(Ye,e),t;const{vertex:r,fragment:l}=t;t.include(De),t.include(I,e),t.include(R,e),t.include(ce),l.include(Fe),l.include(_),t.varyings.add("vcolor","vec4"),t.varyings.add("vtc","vec2"),t.varyings.add("vsize","vec2");const c=s===ie.Highlight,d=c&&e.occlusionTestEnabled;d&&t.varyings.add("voccluded","float"),r.uniforms.add(new L("viewport",(e=>e.camera.fullViewport)),new Re("screenOffset",((e,t)=>n(Je,2*e.screenOffset[0]*t.camera.pixelRatio,2*e.screenOffset[1]*t.camera.pixelRatio))),new Re("anchorPosition",(e=>ke(e))),new B("materialColor",(e=>e.color)),new N("materialRotation",(e=>e.rotation))),U(r),o&&(r.uniforms.add(new B("outlineColor",(e=>e.outlineColor))),l.uniforms.add(new B("outlineColor",(e=>Ze(e)?e.outlineColor:P)),new N("outlineSize",(e=>Ze(e)?e.outlineSize:0)))),e.horizonCullingEnabled&&r.uniforms.add(new _e("pointDistanceSphere",((e,t)=>{const o=t.camera.eye,i=e.origin;return T(i[0]-o[0],i[1]-o[1],i[2]-o[2],ye.radius)}))),e.pixelSnappingEnabled&&r.include(ne),e.hasScreenSizePerspective&&(we(r),Ie(r)),e.debugDrawLabelBorder&&t.varyings.add("debugBorderCoords","vec4"),t.attributes.add(be.UV0,"vec2"),t.attributes.add(be.COLOR,"vec4"),t.attributes.add(be.SIZE,"vec2"),t.attributes.add(be.ROTATION,"float"),t.attributes.add(be.FEATUREATTRIBUTE,"vec4"),r.code.add(e.horizonCullingEnabled?Ee`bool behindHorizon(vec3 posModel) {
vec3 camToEarthCenter = pointDistanceSphere.xyz - localOrigin;
vec3 camToPos = pointDistanceSphere.xyz + posModel;
float earthRadius = pointDistanceSphere.w;
float a = dot(camToPos, camToPos);
float b = dot(camToPos, camToEarthCenter);
float c = dot(camToEarthCenter, camToEarthCenter) - earthRadius * earthRadius;
return  b > 0.0 && b < a && b * b  > a * c;
}`:Ee`bool behindHorizon(vec3 posModel) { return false; }`),r.main.add(Ee`
      ProjectHUDAux projectAux;
      vec4 posProj = projectPositionHUD(projectAux);
      forwardObjectAndLayerIdColor();

      if (rejectBySlice(projectAux.posModel)) {
        // Project outside of clip plane
        gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
        return;
      }

      if (behindHorizon(projectAux.posModel)) {
        // Project outside of clip plane
        gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
        return;
      }

      vec2 inputSize;
      ${je(e.hasScreenSizePerspective,Ee`
          inputSize = screenSizePerspectiveScaleVec2(size, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
          vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,Ee`
          inputSize = size;
          vec2 screenOffsetScaled = screenOffset;`)}
      ${je(e.vvSize,Ee`inputSize *= vvScale(featureAttribute).xx;`)}

      vec2 combinedSize = inputSize * pixelRatio;
      vec4 quadOffset = vec4(0.0);

      ${je(e.occlusionTestEnabled,Ee`
      bool visible = testHUDVisibility(posProj);
      if (!visible) {
        vtc = vec2(0.0);
        ${je(e.debugDrawLabelBorder,"debugBorderCoords = vec4(0.5, 0.5, 1.5 / combinedSize);")}
        return;
      }`)}
      ${je(d,Ee`voccluded = visible ? 0.0 : 1.0;`)}
    `);const p=Ee`
      vec2 uv01 = floor(uv0);
      vec2 uv = uv0 - uv01;
      quadOffset.xy = (uv01 - anchorPosition) * 2.0 * combinedSize;

      ${je(e.hasRotation,Ee`
          float angle = radians(materialRotation + rotation);
          float cosAngle = cos(angle);
          float sinAngle = sin(angle);
          mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

          quadOffset.xy = rotate * quadOffset.xy;
        `)}

      quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,f=e.pixelSnappingEnabled?o?Ee`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:Ee`posProj += quadOffset;
if (inputSize.x == size.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:Ee`posProj += quadOffset;`;r.main.add(Ee`
    ${p}
    ${e.vvColor?"vcolor = interpolateVVColor(featureAttribute.y) * materialColor;":"vcolor = color / 255.0 * materialColor;"}

    ${je(s===ie.ObjectAndLayerIdColor,Ee`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < ${Ee.float(Be)};
    ${je(o,`alphaDiscard = alphaDiscard && outlineColor.a < ${Ee.float(Be)};`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${f}
      gl_Position = posProj;
    }

    vtc = uv;

    ${je(e.debugDrawLabelBorder,Ee`debugBorderCoords = vec4(uv01, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `),l.uniforms.add(new M("tex",(e=>e.texture))),e.occludedFragmentFade&&(l.uniforms.add(new V("depthMap",(e=>e.mainDepth))),l.uniforms.add(new $("occludedOpacity",(e=>e.hudOccludedFragmentOpacity))));const u=e.debugDrawLabelBorder?Ee`(isBorder > 0.0 ? 0.0 : ${Ee.float(Be)})`:Ee.float(Be),h=Ee`
    ${je(e.debugDrawLabelBorder,Ee`float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));`)}

    ${je(e.sampleSignedDistanceFieldTexelCenter,Ee`
      float txSize = float(textureSize(tex, 0).x);
      float texelSize = 1.0 / txSize;

      // Calculate how much we have to add/subtract to/from each texel to reach the size of an onscreen pixel
      vec2 scaleFactor = (vsize - txSize) * texelSize;
      vec2 samplePos = vtc + (vec2(1.0, -1.0) * texelSize) * scaleFactor;`,Ee`vec2 samplePos = vtc;`)}

    ${o?Ee`
      vec4 fillPixelColor = vcolor;

      // Get distance and map it into [-0.5, 0.5]
      float d = rgbaTofloat(texture(tex, samplePos)) - 0.5;

      // Distance in output units (i.e. pixels)
      float dist = d * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - dist, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(dist) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < ${u} ||
          fillPixelColor.a + outlinePixelColor.a < ${Ee.float(Be)}
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
          vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${je(!c,Ee`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < ${u}) {
          discard;
        }

        ${je(!c,Ee`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-dist/vsize.x*2.0, 0.0, 1.0), clamp(dist/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `:Ee`
          vec4 texColor = texture(tex, vtc, -0.5);
          if (texColor.a < ${u}) {
            discard;
          }
          ${je(!c,Ee`fragColor = texColor * premultiplyAlpha(vcolor);`)}
          `}

    ${je(e.occludedFragmentFade&&!c,Ee`
        float zSample = texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x;
        if (zSample < gl_FragCoord.z) {
          fragColor *= occludedOpacity;
        }
        `)}

    ${je(!c&&e.debugDrawLabelBorder,Ee`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`)}
  `;switch(s){case ie.Color:case ie.ColorEmission:t.outputs.add("fragColor","vec4",0),s===ie.ColorEmission&&t.outputs.add("fragEmission","vec4",1),a===q.ColorAlpha&&t.outputs.add("fragAlpha","float",s===ie.ColorEmission?2:1),l.main.add(Ee`
        ${h}
        ${je(a===q.FrontFace,Ee`fragColor.rgb /= fragColor.a;`)}
        ${je(s===ie.ColorEmission,Ee`fragEmission = vec4(0.0);`)}
        ${je(a===q.ColorAlpha,Ee`fragAlpha = fragColor.a;`)}`);break;case ie.ObjectAndLayerIdColor:l.main.add(Ee`
        ${h}
        outputObjectAndLayerIdColor();`);break;case ie.Highlight:t.include(H,e),l.main.add(Ee`
        ${h}
        outputHighlight(${je(d,Ee`voccluded == 1.0`,Ee`false`)});`)}return t},calculateAnchorPosition:ke},Symbol.toStringTag,{value:"Module"}));class Ke extends G{constructor(e,t){super(e,t,new W(Qe,(()=>Promise.resolve().then((()=>Qe))))),this.primitiveType=t.occlusionPass?Ne.POINTS:Ne.TRIANGLES}initializePipeline(e){const{oitPass:t,hasPolygonOffset:o,draped:i,output:s,depthTestEnabled:a,occlusionPass:r}=e,n=t===q.NONE,l=t===q.ColorAlpha,c=s===ie.Highlight,d=a&&!i&&!l&&!r&&!c;return Me({blending:se(s)?n?Ve:X(t):null,depthTest:a&&!i?{func:Ue.LEQUAL}:null,depthWrite:d?$e:null,drawBuffers:Y(t,s),colorWrite:He,polygonOffset:o?et:null})}}const et={factor:0,units:-4};class tt extends Z{constructor(e){super(),this.spherical=e,this.screenCenterOffsetUnitsEnabled=!1,this.occlusionTestEnabled=!0,this.signedDistanceFieldEnabled=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.vvSize=!1,this.vvColor=!1,this.hasVerticalOffset=!1,this.hasScreenSizePerspective=!1,this.hasRotation=!1,this.debugDrawLabelBorder=!1,this.hasPolygonOffset=!1,this.depthTestEnabled=!0,this.pixelSnappingEnabled=!0,this.draped=!1,this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.occlusionPass=!1,this.occludedFragmentFade=!1,this.objectAndLayerIdColorInstanced=!1,this.horizonCullingEnabled=!0,this.isFocused=!0,this.textureCoordinateType=k.None,this.emissionSource=J.None,this.discardInvisibleFragments=!0,this.hasVvInstancing=!1}}qe([Ge()],tt.prototype,"screenCenterOffsetUnitsEnabled",void 0),qe([Ge()],tt.prototype,"occlusionTestEnabled",void 0),qe([Ge()],tt.prototype,"signedDistanceFieldEnabled",void 0),qe([Ge()],tt.prototype,"sampleSignedDistanceFieldTexelCenter",void 0),qe([Ge()],tt.prototype,"vvSize",void 0),qe([Ge()],tt.prototype,"vvColor",void 0),qe([Ge()],tt.prototype,"hasVerticalOffset",void 0),qe([Ge()],tt.prototype,"hasScreenSizePerspective",void 0),qe([Ge()],tt.prototype,"hasRotation",void 0),qe([Ge()],tt.prototype,"debugDrawLabelBorder",void 0),qe([Ge()],tt.prototype,"hasPolygonOffset",void 0),qe([Ge()],tt.prototype,"depthTestEnabled",void 0),qe([Ge()],tt.prototype,"pixelSnappingEnabled",void 0),qe([Ge()],tt.prototype,"draped",void 0),qe([Ge()],tt.prototype,"terrainDepthTest",void 0),qe([Ge()],tt.prototype,"cullAboveTerrain",void 0),qe([Ge()],tt.prototype,"occlusionPass",void 0),qe([Ge()],tt.prototype,"occludedFragmentFade",void 0),qe([Ge()],tt.prototype,"objectAndLayerIdColorInstanced",void 0),qe([Ge()],tt.prototype,"horizonCullingEnabled",void 0),qe([Ge()],tt.prototype,"isFocused",void 0);class ot extends ue{constructor(e,t){super(e,Tt),this.produces=new Map([[Q.HUD_MATERIAL,e=>ae(e)&&!this.parameters.drawAsLabel],[Q.LABEL_MATERIAL,e=>ae(e)&&this.parameters.drawAsLabel],[Q.OCCLUSION_PIXELS,()=>this.parameters.occlusionTest],[Q.DRAPED_MATERIAL,e=>this.parameters.draped&&ae(e)]]),this._visible=!0,this._configuration=new tt(t)}getConfiguration(e,t){return this._configuration.output=e,this._configuration.hasSlicePlane=this.parameters.hasSlicePlane,this._configuration.hasVerticalOffset=!!this.parameters.verticalOffset,this._configuration.hasScreenSizePerspective=!!this.parameters.screenSizePerspective,this._configuration.screenCenterOffsetUnitsEnabled="screen"===this.parameters.centerOffsetUnits,this._configuration.hasPolygonOffset=this.parameters.polygonOffset,this._configuration.draped=this.parameters.draped,this._configuration.occlusionTestEnabled=this.parameters.occlusionTest,this._configuration.pixelSnappingEnabled=this.parameters.pixelSnappingEnabled,this._configuration.signedDistanceFieldEnabled=this.parameters.textureIsSignedDistanceField,this._configuration.sampleSignedDistanceFieldTexelCenter=this.parameters.sampleSignedDistanceFieldTexelCenter,this._configuration.hasRotation=this.parameters.hasRotation,this._configuration.vvSize=!!this.parameters.vvSize,this._configuration.vvColor=!!this.parameters.vvColor,this._configuration.occlusionPass=t.slot===Q.OCCLUSION_PIXELS,this._configuration.occludedFragmentFade=this.parameters.occludedFragmentFade,this._configuration.horizonCullingEnabled=this.parameters.horizonCullingEnabled,this._configuration.isFocused=this.parameters.isFocused,this._configuration.depthTestEnabled=this.parameters.depthEnabled||t.slot===Q.OCCLUSION_PIXELS,se(e)&&(this._configuration.debugDrawLabelBorder=!!ee.LABELS_SHOW_BORDER),this._configuration.oitPass=t.oitPass,this._configuration.terrainDepthTest=t.terrainDepthTest,this._configuration.cullAboveTerrain=t.cullAboveTerrain,this._configuration}intersect(e,t,i,a,r,n){const{options:{selectionMode:l,hud:c,excludeLabels:d},point:b,camera:C}=i,{parameters:O}=this;if(!l||!c||d&&O.isLabel||!e.visible||!b)return;const{scaleX:A,scaleY:P}=this._getScreenScale(e,C.pixelRatio);o(ht,t),e.attributes.has(be.FEATUREATTRIBUTE)&&function(e){const t=e[0],o=e[1],i=e[2],s=e[3],a=e[4],r=e[5],n=e[6],l=e[7],c=e[8],d=1/Math.sqrt(t*t+o*o+i*i),p=1/Math.sqrt(s*s+a*a+r*r),f=1/Math.sqrt(n*n+l*l+c*c);e[0]=t*d,e[1]=o*d,e[2]=i*d,e[3]=s*p,e[4]=a*p,e[5]=r*p,e[6]=n*f,e[7]=l*f,e[8]=c*f}(ht);const T=e.attributes.get(be.POSITION),z=e.attributes.get(be.SIZE),y=e.attributes.get(be.NORMAL),E=e.attributes.get(be.ROTATION),j=e.attributes.get(be.CENTEROFFSETANDDISTANCE);oe(T.size>=3);const F=ke(O),D="screen"===this.parameters.centerOffsetUnits;for(let e=0;e<T.data.length/T.size;e++){const o=e*T.size;p(nt,T.data[o],T.data[o+1],T.data[o+2]),f(nt,nt,t),f(nt,nt,C.viewMatrix);const a=e*j.size;if(p(vt,j.data[a],j.data[a+1],j.data[a+2]),!D&&(nt[0]+=vt[0],nt[1]+=vt[1],0!==vt[2])){const e=vt[2];u(vt,nt),h(nt,nt,m(vt,vt,e))}const r=e*y.size;if(p(lt,y.data[r],y.data[r+1],y.data[r+2]),st(lt,ht,C,Ct),this._applyVerticalOffsetTransformationView(nt,Ct,C,rt),C.applyProjection(nt,ct),ct[0]>-1){D&&(vt[0]||vt[1])&&(ct[0]+=vt[0]*C.pixelRatio,0!==vt[1]&&(ct[1]+=he(vt[1],rt.factorAlignment)*C.pixelRatio),C.unapplyProjection(ct,nt)),ct[0]+=this.parameters.screenOffset[0]*C.pixelRatio,ct[1]+=this.parameters.screenOffset[1]*C.pixelRatio,ct[0]=Math.floor(ct[0]),ct[1]=Math.floor(ct[1]);const t=e*z.size;At[0]=z.data[t],At[1]=z.data[t+1],me(At,rt.factor,At);const o=Ot*C.pixelRatio;let a=0;O.textureIsSignedDistanceField&&(a=Math.min(O.outlineSize,.5*At[0])*C.pixelRatio/2),At[0]*=A,At[1]*=P;const r=e*E.size,l=O.rotation+E.data[r];if(at(b,ct[0],ct[1],At,o,a,l,O,F)){const e=i.ray;if(f(pt,nt,s(gt,C.viewMatrix)),ct[0]=b[0],ct[1]=b[1],C.unprojectFromRenderScreen(ct,nt)){const t=x();g(t,e.direction);const o=1/v(t);m(t,t,o),n(S(e.origin,nt)*o,t,-1,!0,1,pt)}}}}}intersectDraped(e,t,o,i,s,a){const r=e.attributes.get(be.POSITION),n=e.attributes.get(be.SIZE),l=e.attributes.get(be.ROTATION),c=this.parameters,d=ke(c),{scaleX:p,scaleY:f}=this._getScreenScale(e,e.screenToWorldRatio),u=xt*e.screenToWorldRatio;for(let t=0;t<r.data.length/r.size;t++){const o=t*r.size,h=r.data[o],m=r.data[o+1],g=t*n.size;At[0]=n.data[g],At[1]=n.data[g+1];let v=0;c.textureIsSignedDistanceField&&(v=Math.min(c.outlineSize,.5*At[0])*e.screenToWorldRatio/2),At[0]*=p,At[1]*=f;const S=t*l.size,b=c.rotation+l.data[S];at(i,h,m,At,u,v,b,c,d)&&s(a.dist,a.normal,-1,!1)}}createBufferWriter(){return new Et}_updateScaleInfo(e,t,o){const i=this.parameters;null!=i.screenSizePerspective?ge(o,t,i.screenSizePerspective,e.factor):(e.factor.scale=1,e.factor.factor=0,e.factor.minScaleFactor=0),null!=i.screenSizePerspectiveAlignment?ge(o,t,i.screenSizePerspectiveAlignment,e.factorAlignment):(e.factorAlignment.factor=e.factor.factor,e.factorAlignment.scale=e.factor.scale,e.factorAlignment.minScaleFactor=e.factor.minScaleFactor)}applyShaderOffsetsView(e,t,o,i,s,a,r){const n=st(t,o,s,Ct);return this._applyVerticalGroundOffsetView(e,n,s,r),this._applyVerticalOffsetTransformationView(r,n,s,a),this._applyPolygonOffsetView(r,n,i[3],s,r),this._applyCenterOffsetView(r,i,r),r}applyShaderOffsetsNDC(e,t,o,i,s){return this._applyCenterOffsetNDC(e,t,o,i),null!=s&&g(s,i),this._applyPolygonOffsetNDC(i,t,o,i),i}_applyPolygonOffsetView(t,o,i,s,a){const r=s.aboveGround?1:-1;let n=Math.sign(i);0===n&&(n=r);const l=r*n;if(this.parameters.shaderPolygonOffset<=0)return g(a,t);const c=e(Math.abs(o.cosAngle),.01,1),d=1-Math.sqrt(1-c*c)/c/s.viewport[2];return m(a,t,l>0?d:1/d),a}_applyVerticalGroundOffsetView(e,t,o,i){const s=v(e),a=o.aboveGround?1:-1,r=o.computeRenderPixelSizeAtDist(s)*de,n=m(nt,t.normal,a*r);return b(i,e,n),i}_applyVerticalOffsetTransformationView(e,t,o,i){const s=this.parameters;if(!s.verticalOffset?.screenLength){if(s.screenSizePerspective||s.screenSizePerspectiveAlignment){const o=v(e);this._updateScaleInfo(i,o,t.cosAngle)}else i.factor.scale=1,i.factorAlignment.scale=1;return e}const a=v(e),r=s.screenSizePerspectiveAlignment??s.screenSizePerspective,n=ve(o,a,s.verticalOffset,t.cosAngle,r);return this._updateScaleInfo(i,a,t.cosAngle),m(t.normal,t.normal,n),b(e,e,t.normal)}_applyCenterOffsetView(e,t,o){const i="screen"!==this.parameters.centerOffsetUnits;return o!==e&&g(o,e),i&&(o[0]+=t[0],o[1]+=t[1],t[2]&&(u(lt,o),b(o,o,m(lt,lt,t[2])))),o}_applyCenterOffsetNDC(e,t,o,i){const s="screen"!==this.parameters.centerOffsetUnits;return i!==e&&g(i,e),s||(i[0]+=t[0]/o.fullWidth*2,i[1]+=t[1]/o.fullHeight*2),i}_applyPolygonOffsetNDC(e,t,o,i){const s=this.parameters.shaderPolygonOffset;if(e!==i&&g(i,e),s){const e=o.aboveGround?1:-1,a=e*Math.sign(t[3]);i[2]-=(a||e)*s}return i}set visible(e){this._visible=e}get visible(){const{color:e,outlineSize:t,outlineColor:o}=this.parameters,i=e[3]>=Be||t>=Be&&o[3]>=Be;return this._visible&&i}createGLMaterial(e){return new it(e)}calculateRelativeScreenBounds(e,t,o=j()){return function(e,t,o,i){i[0]=e.anchorPosition[0]*-t[0]+e.screenOffset[0]*o,i[1]=e.anchorPosition[1]*-t[1]+e.screenOffset[1]*o}(this.parameters,e,t,o),o[2]=o[0]+e[0],o[3]=o[1]+e[1],o}_getScreenScale(e,t){const o=e.attributes.get(be.FEATUREATTRIBUTE);if(null==o)return{scaleX:t,scaleY:t};const i=z(o.data,bt);return K(St,this.parameters,i),{scaleX:St[0]*t,scaleY:St[1]*t}}}class it extends pe{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){return this.updateTexture(this._material.parameters.textureId),this._material.setParameters(this.textureBindParameters),this.getTechnique(Ke,e)}}function st(e,t,i,s){return(function(e){return e instanceof Float32Array&&e.length>=16}(a=t)||function(e){return Array.isArray(e)&&e.length>=16}(a))&&(t=o(mt,t)),C(s.normal,e,t),f(s.normal,s.normal,i.viewInverseTransposeMatrix),s.cosAngle=O(dt,Pt),s;var a}function at(e,o,i,s,a,r,c,d,p){let f=o-a-s[0]*p[0],u=f+s[0]+2*a,h=i-a-s[1]*p[1],m=h+s[1]+2*a;const g=d.distanceFieldBoundingBox;return d.textureIsSignedDistanceField&&null!=g&&(f+=s[0]*g[0],h+=s[1]*g[1],u-=s[0]*(1-g[2]),m-=s[1]*(1-g[3]),f-=r,u+=r,h-=r,m+=r),n(ut,o,i),l(ft,e,ut,t(c)),ft[0]>f&&ft[0]<u&&ft[1]>h&&ft[1]<m}const rt=new We,nt=x(),lt=x(),ct=y(),dt=x(),pt=x(),ft=c(),ut=c(),ht=i(),mt=i(),gt=a(),vt=x(),St=x(),bt=y(),Ct={normal:dt,cosAngle:0},Ot=1,xt=2,At=[0,0],Pt=A(0,0,1);class Tt extends fe{constructor(){super(...arguments),this.renderOccluded=Se.Occlude,this.isDecoration=!1,this.color=E(1,1,1,1),this.polygonOffset=!1,this.anchorPosition=d(.5,.5),this.screenOffset=[0,0],this.shaderPolygonOffset=1e-5,this.textureIsSignedDistanceField=!1,this.sampleSignedDistanceFieldTexelCenter=!1,this.outlineColor=E(1,1,1,1),this.outlineSize=0,this.distanceFieldBoundingBox=y(),this.rotation=0,this.hasRotation=!1,this.vvSizeEnabled=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.vvSymbolAnchor=null,this.vvSymbolRotationMatrix=null,this.hasSlicePlane=!1,this.pixelSnappingEnabled=!0,this.occlusionTest=!0,this.occludedFragmentFade=!1,this.horizonCullingEnabled=!1,this.centerOffsetUnits="world",this.drawAsLabel=!1,this.depthEnabled=!0,this.isFocused=!0,this.focusEffect="none",this.draped=!1,this.isLabel=!1}}const zt=te().vec3f(be.POSITION).vec3f(be.NORMAL).vec2f(be.UV0).vec4u8(be.COLOR).vec2f(be.SIZE).f32(be.ROTATION).vec4f(be.CENTEROFFSETANDDISTANCE).vec4f(be.FEATUREATTRIBUTE),yt=zt.clone().vec4u8(be.OBJECTANDLAYERIDCOLOR);class Et{constructor(){this.vertexBufferLayout=re()?yt:zt}elementCount(e){return 6*e.get(be.POSITION).indices.length}write(e,t,o,i,s,a){Ce(o.get(be.POSITION),e,s.position,a,6),Oe(o.get(be.NORMAL),t,s.normal,a,6);const r=o.get(be.UV0)?.data;let n=0,l=0,c=1,d=1;r&&r.length>=4&&(n=r[0],l=r[1],c=r[2],d=r[3]),c=Math.min(1.99999,c+1),d=Math.min(1.99999,d+1);let p=o.get(be.POSITION).indices.length,f=a;const u=s.uv0;for(let e=0;e<p;++e)u.set(f,0,n),u.set(f,1,l),f++,u.set(f,0,c),u.set(f,1,l),f++,u.set(f,0,c),u.set(f,1,d),f++,u.set(f,0,c),u.set(f,1,d),f++,u.set(f,0,n),u.set(f,1,d),f++,u.set(f,0,n),u.set(f,1,l),f++;xe(o.get(be.COLOR),4,s.color,a,6);const{data:h,indices:m}=o.get(be.SIZE);p=m.length;const g=s.size;f=a;for(let e=0;e<p;++e){const t=h[2*m[e]],o=h[2*m[e]+1];for(let e=0;e<6;++e)g.set(f,0,t),g.set(f,1,o),f++}if(Ae(o.get(be.ROTATION),s.rotation,a,6),o.get(be.CENTEROFFSETANDDISTANCE)?Pe(o.get(be.CENTEROFFSETANDDISTANCE),s.centerOffsetAndDistance,a,6):Te(s.centerOffsetAndDistance,a,6*p),o.get(be.FEATUREATTRIBUTE)?Pe(o.get(be.FEATUREATTRIBUTE),s.featureAttribute,a,6):Te(s.featureAttribute,a,6*p),null!=i){const e=o.get(be.POSITION)?.indices;if(e){const t=e.length,o=s.getField(be.OBJECTANDLAYERIDCOLOR,F);ze(i,o,t,a,6)}}}}export{ot as H,We as S};
