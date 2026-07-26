// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(d){class b{constructor(a=Infinity,c=-Infinity){this.near=a;this.far=c}set(a,c){this.near=a;this.far=c}union(a){null!=a&&(this.near=Math.min(this.near,a.near),this.far=Math.max(this.far,a.far))}within(a){return this.near<=a&&a<=this.far}}b.zero=new b(0,0);d.DepthRange=b;Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});