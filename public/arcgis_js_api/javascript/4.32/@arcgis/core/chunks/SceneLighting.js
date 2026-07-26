/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{Z as t,_ as e,l as n,$ as o}from"./StencilUtils.js";import{g as a,I as i}from"./glsl.js";import{T as r,F as s,h as c,U as l}from"./Matrix4BindUniform.js";import"../core/Error.js";import"./Logger.js";import"./basicInterfaces.js";import{B as h}from"./BindType.js";import{c as d,l as u}from"./mathUtils.js";import{f as g,i as f,y as m,s as p,g as v,l as b}from"./vec3.js";import{z as S,f as y,a as R}from"./vec3f64.js";var _,H,L;function N(e){e.uniforms.add(new t("mainLightDirection",(t=>t.lighting.mainLight.direction)))}function x(e){e.uniforms.add(new t("mainLightIntensity",(t=>t.lighting.mainLight.intensity)))}function F(t){N(t.fragment),x(t.fragment),t.fragment.code.add(a`vec3 applyShading(vec3 shadingNormalWorld, float shadow) {
float dotVal = clamp(dot(shadingNormalWorld, mainLightDirection), 0.0, 1.0);
return mainLightIntensity * ((1.0 - shadow) * dotVal);
}`)}function T(t,o){const l=o.pbrMode,d=t.fragment;if(l!==L.Schematic&&l!==L.Disabled&&l!==L.Normal)return void d.code.add(a`void applyPBRFactors() {}`);if(l===L.Disabled)return void d.code.add(a`void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);if(l===L.Schematic)return void d.code.add(a`vec3 mrr = vec3(0.0, 0.6, 0.2);
float occlusion = 1.0;
void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);const{hasMetallicRoughnessTexture:u,hasMetallicRoughnessTextureTransform:g,hasOcclusionTexture:f,hasOcclusionTextureTransform:m,bindType:p}=o;(u||f)&&t.include(e,o),d.code.add(a`vec3 mrr;
float occlusion;`),u&&d.uniforms.add(p===h.Pass?new n("texMetallicRoughness",(t=>t.textureMetallicRoughness)):new r("texMetallicRoughness",(t=>t.textureMetallicRoughness))),f&&d.uniforms.add(p===h.Pass?new n("texOcclusion",(t=>t.textureOcclusion)):new r("texOcclusion",(t=>t.textureOcclusion))),d.uniforms.add(p===h.Pass?new s("mrrFactors",(t=>t.mrrFactors)):new c("mrrFactors",(t=>t.mrrFactors))),d.code.add(a`
    ${i(u,a`void applyMetallicRoughness(vec2 uv) {
            vec3 metallicRoughness = textureLookup(texMetallicRoughness, uv).rgb;
            mrr[0] *= metallicRoughness.b;
            mrr[1] *= metallicRoughness.g;
          }`)}

    ${i(f,"void applyOcclusion(vec2 uv) { occlusion *= textureLookup(texOcclusion, uv).r; }")}

    float getBakedOcclusion() {
      return ${f?"occlusion":"1.0"};
    }

    void applyPBRFactors() {
      mrr = mrrFactors;
      occlusion = 1.0;

      ${i(u,`applyMetallicRoughness(${g?"metallicRoughnessUV":"vuv0"});`)}
      ${i(f,`applyOcclusion(${m?"occlusionUV":"vuv0"});`)}
    }
  `)}function M(t){const e=t.fragment.code;e.add(a`vec3 evaluateDiffuseIlluminationHemisphere(vec3 ambientGround, vec3 ambientSky, float NdotNG)
{
return ((1.0 - NdotNG) * ambientGround + (1.0 + NdotNG) * ambientSky) * 0.5;
}`),e.add(a`float integratedRadiance(float cosTheta2, float roughness)
{
return (cosTheta2 - 1.0) / (cosTheta2 * (1.0 - roughness * roughness) - 1.0);
}`),e.add(a`vec3 evaluateSpecularIlluminationHemisphere(vec3 ambientGround, vec3 ambientSky, float RdotNG, float roughness)
{
float cosTheta2 = 1.0 - RdotNG * RdotNG;
float intRadTheta = integratedRadiance(cosTheta2, roughness);
float ground = RdotNG < 0.0 ? 1.0 - intRadTheta : 1.0 + intRadTheta;
float sky = 2.0 - ground;
return (ground * ambientGround + sky * ambientSky) * 0.5;
}`)}function w(t,e){const n=t.fragment.code;t.include(o),e.pbrMode!==L.Normal&&e.pbrMode!==L.Schematic&&e.pbrMode!==L.Simplified&&e.pbrMode!==L.TerrainWithWater||(n.add(a`float normalDistribution(float NdotH, float roughness)
{
float a = NdotH * roughness;
float b = roughness / (1.0 - NdotH * NdotH + a * a);
return b * b * INV_PI;
}`),n.add(a`const vec4 c0 = vec4(-1.0, -0.0275, -0.572,  0.022);
const vec4 c1 = vec4( 1.0,  0.0425,  1.040, -0.040);
const vec2 c2 = vec2(-1.04, 1.04);
vec2 prefilteredDFGAnalytical(float roughness, float NdotV) {
vec4 r = roughness * c0 + c1;
float a004 = min(r.x * r.x, exp2(-9.28 * NdotV)) * r.x + r.y;
return c2 * a004 + r.zw;
}`)),e.pbrMode!==L.Normal&&e.pbrMode!==L.Schematic||(t.include(M),n.add(a`struct PBRShadingInfo
{
float NdotV;
float LdotH;
float NdotNG;
float RdotNG;
float NdotAmbDir;
float NdotH_Horizon;
vec3 skyRadianceToSurface;
vec3 groundRadianceToSurface;
vec3 skyIrradianceToSurface;
vec3 groundIrradianceToSurface;
float averageAmbientRadiance;
float ssao;
vec3 albedoLinear;
vec3 f0;
vec3 f90;
vec3 diffuseColor;
float metalness;
float roughness;
};`),n.add(a`vec3 evaluateEnvironmentIllumination(PBRShadingInfo inputs) {
vec3 indirectDiffuse = evaluateDiffuseIlluminationHemisphere(inputs.groundIrradianceToSurface, inputs.skyIrradianceToSurface, inputs.NdotNG);
vec3 indirectSpecular = evaluateSpecularIlluminationHemisphere(inputs.groundRadianceToSurface, inputs.skyRadianceToSurface, inputs.RdotNG, inputs.roughness);
vec3 diffuseComponent = inputs.diffuseColor * indirectDiffuse * INV_PI;
vec2 dfg = prefilteredDFGAnalytical(inputs.roughness, inputs.NdotV);
vec3 specularColor = inputs.f0 * dfg.x + inputs.f90 * dfg.y;
vec3 specularComponent = specularColor * indirectSpecular;
return (diffuseComponent + specularComponent);
}`),n.add(a`float gamutMapChanel(float x, vec2 p){
return (x < p.x) ? mix(0.0, p.y, x/p.x) : mix(p.y, 1.0, (x - p.x) / (1.0 - p.x) );
}`),n.add(a`vec3 blackLevelSoftCompression(vec3 inColor, PBRShadingInfo inputs){
vec3 outColor;
vec2 p = vec2(0.02 * (inputs.averageAmbientRadiance), 0.0075 * (inputs.averageAmbientRadiance));
outColor.x = gamutMapChanel(inColor.x, p) ;
outColor.y = gamutMapChanel(inColor.y, p) ;
outColor.z = gamutMapChanel(inColor.z, p) ;
return outColor;
}`))}function I(t,e){const n=t.fragment.code;t.include(o),n.add(a`
  struct PBRShadingWater
  {
      float NdotL;   // cos angle between normal and light direction
      float NdotV;   // cos angle between normal and view direction
      float NdotH;   // cos angle between normal and half vector
      float VdotH;   // cos angle between view direction and half vector
      float LdotH;   // cos angle between light direction and half vector
      float VdotN;   // cos angle between view direction and normal vector
  };

  float dtrExponent = ${e.useCustomDTRExponentForWater?"2.2":"2.0"};
  `),n.add(a`vec3 fresnelReflection(float angle, vec3 f0, float f90) {
return f0 + (f90 - f0) * pow(1.0 - angle, 5.0);
}`),n.add(a`float normalDistributionWater(float NdotH, float roughness)
{
float r2 = roughness * roughness;
float NdotH2 = NdotH * NdotH;
float denom = pow((NdotH2 * (r2 - 1.0) + 1.0), dtrExponent) * PI;
return r2 / denom;
}`),n.add(a`float geometricOcclusionKelemen(float LoH)
{
return 0.25 / (LoH * LoH);
}`),n.add(a`vec3 brdfSpecularWater(in PBRShadingWater props, float roughness, vec3 F0, float F0Max)
{
vec3  F = fresnelReflection(props.VdotH, F0, F0Max);
float dSun = normalDistributionWater(props.NdotH, roughness);
float V = geometricOcclusionKelemen(props.LdotH);
float diffusionSunHaze = mix(roughness + 0.045, roughness + 0.385, 1.0 - props.VdotH);
float strengthSunHaze  = 1.2;
float dSunHaze = normalDistributionWater(props.NdotH, diffusionSunHaze) * strengthSunHaze;
return ((dSun + dSunHaze) * V) * F;
}`)}!function(t){t[t.RED=0]="RED",t[t.RG=1]="RG",t[t.RGBA4=2]="RGBA4",t[t.RGBA=3]="RGBA",t[t.RGBA_MIPMAP=4]="RGBA_MIPMAP",t[t.R16F=5]="R16F",t[t.RGBA16F=6]="RGBA16F"}(_||(_={})),function(t){t[t.DEPTH_STENCIL_TEXTURE=0]="DEPTH_STENCIL_TEXTURE",t[t.DEPTH16_BUFFER=1]="DEPTH16_BUFFER"}(H||(H={})),function(t){t[t.Disabled=0]="Disabled",t[t.Normal=1]="Normal",t[t.Schematic=2]="Schematic",t[t.Water=3]="Water",t[t.WaterOnIntegratedMesh=4]="WaterOnIntegratedMesh",t[t.Simplified=5]="Simplified",t[t.TerrainWithWater=6]="TerrainWithWater",t[t.COUNT=7]="COUNT"}(L||(L={}));const P=3e5,C=5e5;class G extends l{constructor(t,e){super(t,"int",h.Pass,((n,o,a)=>n.setUniform1i(t,e(o,a))))}}class D extends l{constructor(t,e){super(t,"vec2",h.Draw,((n,o,a,i)=>n.setUniform2fv(t,e(o,a,i))))}}class B{constructor(t=S()){this.intensity=t}}class A{constructor(t=S(),e=y(.57735,.57735,.57735)){this.intensity=t,this.direction=e}}class O{constructor(t=S(),e=y(.57735,.57735,.57735),n=!0,o=1,a=1){this.intensity=t,this.direction=e,this.castShadows=n,this.specularStrength=o,this.environmentStrength=a}}class E{constructor(){this.r=[0],this.g=[0],this.b=[0]}}function W(t,e,n){(n=n||t).length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o]*e[o];return n}function V(t,e,n){(n=n||t).length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o]*e;return n}function k(t,e,n){(n=n||t).length=t.length;for(let o=0;o<t.length;o++)n[o]=t[o]+e[o];return n}function U(t){return(t+1)*(t+1)}function j(t,e,n){const o=t[0],a=t[1],i=t[2],r=n;return r.length=U(e),e>=0&&(r[0]=.28209479177),e>=1&&(r[1]=.4886025119*o,r[2]=.4886025119*i,r[3]=.4886025119*a),e>=2&&(r[4]=1.09254843059*o*a,r[5]=1.09254843059*a*i,r[6]=.31539156525*(3*i*i-1),r[7]=1.09254843059*o*i,r[8]=.54627421529*(o*o-a*a)),r}const z=[],$=[],K=[],X=[0],q=[0],Z=R(),J=[3.141593,2.094395,2.094395,2.094395,.785398,.785398,.785398,.785398,.785398];class Q{constructor(){this.color=R(),this.intensity=1}}class Y{constructor(){this.direction=R(),this.ambient=new Q,this.diffuse=new Q}}const tt=.4;class et{constructor(){this._shOrder=2,this._legacy=new Y,this.globalFactor=.5,this.noonFactor=.5,this._sphericalHarmonics=new E,this._mainLight=new O(R(),y(1,0,0),!1)}get legacy(){return this._legacy}get sh(){return this._sphericalHarmonics}get mainLight(){return this._mainLight}set(t){(function(t,e,n,o){!function(t,e){const n=U(t),o=e||{r:[],g:[],b:[]};o.r.length=o.g.length=o.b.length=n;for(let t=0;t<n;t++)o.r[t]=o.g[t]=o.b[t]=0}(e,o),g(n.intensity,0,0,0);let a=!1;const i=z,r=$,s=K;i.length=0,r.length=0,s.length=0;for(const e of t)e instanceof O&&!a?(f(n.direction,e.direction),f(n.intensity,e.intensity),n.specularStrength=e.specularStrength,n.environmentStrength=e.environmentStrength,n.castShadows=e.castShadows,a=!0):e instanceof O||e instanceof A?i.push(e):e instanceof B?r.push(e):e instanceof E&&s.push(e);(function(t,e){const n=(o=e.r.length,d(Math.floor(Math.sqrt(o)-1),0,2));var o;for(const o of t)m(Z,o.direction),j(Z,n,X),W(X,J),V(X,o.intensity[0],q),k(e.r,q),V(X,o.intensity[1],q),k(e.g,q),V(X,o.intensity[2],q),k(e.b,q)})(i,o),function(t,e){j(Z,0,X);for(const n of t)e.r[0]+=X[0]*J[0]*n.intensity[0]*4*Math.PI,e.g[0]+=X[0]*J[0]*n.intensity[1]*4*Math.PI,e.b[0]+=X[0]*J[0]*n.intensity[2]*4*Math.PI}(r,o);for(const t of s)k(o.r,t.r),k(o.g,t.g),k(o.b,t.b)})(t,this._shOrder,this._mainLight,this._sphericalHarmonics),f(this._legacy.direction,this._mainLight.direction);const e=1/Math.PI;this._legacy.ambient.color[0]=.282095*this._sphericalHarmonics.r[0]*e,this._legacy.ambient.color[1]=.282095*this._sphericalHarmonics.g[0]*e,this._legacy.ambient.color[2]=.282095*this._sphericalHarmonics.b[0]*e,p(this._legacy.diffuse.color,this._mainLight.intensity,e),f(nt,this._legacy.diffuse.color),p(nt,nt,.4*this.globalFactor),v(this._legacy.ambient.color,this._legacy.ambient.color,nt)}copyFrom(t){this._sphericalHarmonics.r=Array.from(t.sh.r),this._sphericalHarmonics.g=Array.from(t.sh.g),this._sphericalHarmonics.b=Array.from(t.sh.b),f(this._mainLight.direction,t.mainLight.direction),f(this._mainLight.intensity,t.mainLight.intensity),this._mainLight.castShadows=t.mainLight.castShadows,this._mainLight.specularStrength=t.mainLight.specularStrength,this._mainLight.environmentStrength=t.mainLight.environmentStrength,this.globalFactor=t.globalFactor,this.noonFactor=t.noonFactor}lerpLighting(t,e,n){if(b(this._mainLight.intensity,t.mainLight.intensity,e.mainLight.intensity,n),this._mainLight.environmentStrength=u(t.mainLight.environmentStrength,e.mainLight.environmentStrength,n),this._mainLight.specularStrength=u(t.mainLight.specularStrength,e.mainLight.specularStrength,n),f(this._mainLight.direction,e.mainLight.direction),this._mainLight.castShadows=e.mainLight.castShadows,this.globalFactor=u(t.globalFactor,e.globalFactor,n),this.noonFactor=u(t.noonFactor,e.noonFactor,n),t.sh.r.length===e.sh.r.length)for(let o=0;o<e.sh.r.length;o++)this._sphericalHarmonics.r[o]=u(t.sh.r[o],e.sh.r[o],n),this._sphericalHarmonics.g[o]=u(t.sh.g[o],e.sh.g[o],n),this._sphericalHarmonics.b[o]=u(t.sh.b[o],e.sh.b[o],n);else for(let t=0;t<e.sh.r.length;t++)this._sphericalHarmonics.r[t]=e.sh.r[t],this._sphericalHarmonics.g[t]=e.sh.g[t],this._sphericalHarmonics.b[t]=e.sh.b[t]}}const nt=R();export{B as A,_ as C,H as D,D as F,G as I,O as M,L as P,et as S,P as a,tt as b,w as c,C as d,N as e,x as f,F as g,T as h,I as i,A as j};
