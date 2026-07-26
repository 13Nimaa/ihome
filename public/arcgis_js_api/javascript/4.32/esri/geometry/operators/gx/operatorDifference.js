// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../chunks/SimpleGeometryCursor ../../../chunks/Geometry ../../../chunks/ProjectionTransformation ../../../chunks/Point2D ../../../chunks/QuadraticBezier ../../../chunks/Envelope2D ../../../chunks/Envelope".split(" "),function(b,f,h,g,k,l,m,n){const c=new g.OperatorDifference;b.execute=function(a,d,e){return c.execute(a,d,e,null)};b.executeMany=function(a,d,e){a=c.executeMany(new f.SimpleGeometryCursor(a),new f.SimpleGeometryCursor([d]),e,null);return Array.from(a)};b.supportsCurves=
function(){return c.supportsCurves()};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});