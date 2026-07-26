// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["require","exports","../../../chunks/pe"],function(h,b,e){function k(){return!!d&&e.isLoaded()}let d;b.execute=function(f,g,a,c){return d.execute(f,g,a,c,null)};b.isLoaded=k;b.load=async function(){if(!k()){const [f,g]=await Promise.all([new Promise((a,c)=>h(["../../../chunks/OperatorGeodeticDistance"],a,c)),(new Promise((a,c)=>h(["../../../chunks/ProjectionTransformation"],a,c))).then(a=>a.SpatialReference).then(({injectPe:a})=>a),e.load()]);d=new f.OperatorGeodeticDistance;g(e.pe)}};b.supportsCurves=
function(){return d.supportsCurves()};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});