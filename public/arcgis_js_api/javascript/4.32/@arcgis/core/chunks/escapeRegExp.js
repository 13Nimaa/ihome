/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{S as r,a as t}from"./debounce.js";var e=Array.isArray,n=r?r.prototype:void 0,a=n?n.toString:void 0;function o(r){if("string"==typeof r)return r;if(e(r))return function(r,t){for(var e=-1,n=null==r?0:r.length,a=Array(n);++e<n;)a[e]=t(r[e],e,r);return a}(r,o)+"";if(t(r))return a?a.call(r):"";var n=r+"";return"0"==n&&1/r==-1/0?"-0":n}var i=/[\\^$.*+?()[\]{}|]/g,u=RegExp(i.source);function f(r){var t;return(r=null==(t=r)?"":o(t))&&u.test(r)?r.replace(i,"\\$&"):r}export{f as e,e as i};
