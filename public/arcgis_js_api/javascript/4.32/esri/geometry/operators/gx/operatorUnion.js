// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../../chunks/SimpleGeometryCursor ../../../chunks/Geometry ../../../chunks/Point2D ../../../chunks/QuadraticBezier ../../../chunks/Envelope2D ../../../chunks/ProjectionTransformation ../../../chunks/Envelope".split(" "),function(a,e,h,k,l,m,f,n){const b=new f.OperatorUnion;a.execute=function(c,d,g){return b.execute(c,d,g,null)};a.executeMany=function(c,d){return b.executeMany(new e.SimpleGeometryCursor(c),d,null).next()};a.supportsCurves=function(){return b.supportsCurves()};Object.defineProperty(a,
Symbol.toStringTag,{value:"Module"})});