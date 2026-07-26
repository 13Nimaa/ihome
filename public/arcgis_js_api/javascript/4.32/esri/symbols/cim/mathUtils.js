// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(b){b.rotate=function(c,a=0){if(0===a)return c;const d=Math.cos(a);a=Math.sin(a);const [e,f]=c;return[e*d+f*-a,e*a+f*d]};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});