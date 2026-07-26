// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../symbols/support/webStyleSymbolUtils"],function(c,d){c.fetchSymbolFromStyle=function(e,f,g,a,h,k){return d.fetchSymbolFromStyle(e,f,g,b=>(b=h(b,a))?{format:"cimRef"===a?"cim":"web",url:b}:void 0,{...k,acceptedFormats:"cimRef"===a?["cim"]:["web"]})};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});