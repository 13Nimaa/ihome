// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["require","exports","../../../chunks/pe"],function(h,b,d){function k(){return!!c&&d.isLoaded()}let c;b.execute=function(e,f,a){return c.execute(e,f,a,null)};b.isLoaded=k;b.load=async function(){if(!k()){const [e,f]=await Promise.all([new Promise((a,g)=>h(["../../../chunks/OperatorGeodeticLength"],a,g)),(new Promise((a,g)=>h(["../../../chunks/ProjectionTransformation"],a,g))).then(a=>a.SpatialReference).then(({injectPe:a})=>a),d.load()]);c=new e.OperatorGeodeticLength;f(d.pe)}};b.supportsCurves=
function(){return c.supportsCurves()};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});