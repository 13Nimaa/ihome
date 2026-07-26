// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/typedArrayUtil"],function(c,d){c.compactFloatArray=function(a){return Array.isArray(a)?a.length<d.nativeArrayMaxSize?a:new Float32Array(a):a.length<d.nativeArrayMaxSize?Array.from(a):a};c.floatArrayFrom=function(a){return(Array.isArray(a)?a.length:a.byteLength/8)<=d.nativeArrayMaxSize?Array.from(a):new Float32Array(a)};c.floatSubArray=function(a,b,e){return Array.isArray(a)?a.slice(b,b+e):a.subarray(b,b+e)};c.newFloatArray=function(a,b=!1){return a<=d.nativeArrayMaxSize?
b?Array(a).fill(0):Array(a):new Float32Array(a)};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});