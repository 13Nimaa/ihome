// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(b){function c(a){return null!=a&&"object"===typeof a&&d in a}function e(a){return null!=a&&"object"===typeof a&&f in a}const d=Symbol("ImageElementInstance"),f=Symbol("VideoElementInstance");b.ImageElementSymbol=d;b.VideoElementSymbol=f;b.isImageElement=c;b.isMediaElement=function(a){return c(a)||e(a)};b.isVideoElement=e;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});