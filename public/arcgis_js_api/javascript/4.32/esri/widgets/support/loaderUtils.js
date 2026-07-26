// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/handleUtils","../../core/has","../../core/reactiveUtils"],function(b,g,p,h){b.connectDelayedLoading=function({getLoading:k,setEffectiveLoading:n}){function c(){clearTimeout(d);d=void 0}function e(a){f=a?Date.now():void 0;n(a)}function l(a,m){if(0>=a)return e(m);d=setTimeout(()=>{c();e(m)},a)}let f=void 0,d=void 0;e(k());return g.handlesGroup([h.watch(k,a=>{c();a?l(500,!0):l(null!=f?1E3-(Date.now()-f):0,!1)},h.sync),g.makeHandle(c)])};b.minShownDuration=1E3;b.showDelay=
500;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});