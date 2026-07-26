// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/arrayUtils","./gx/operatorLinesToPolygons","./support/apiConverter"],function(b,f,c,a){const g=c.supportsCurves();b.executeMany=function(d){const h=d.map(a.fromGeometry),e=a.getSpatialReference(d);return c.executeMany(h,a.fromSpatialReference(e)).map(k=>a.toPolygon(k,e)).filter(f.isSome)};b.supportsCurves=g;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});