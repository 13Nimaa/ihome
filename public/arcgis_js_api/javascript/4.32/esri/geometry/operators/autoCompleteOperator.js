// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/arrayUtils","./gx/operatorAutoComplete","./support/apiConverter"],function(b,f,c,a){const g=c.supportsCurves();b.execute=function(d,h){const e=a.getSpatialReference(d);return c.execute(d.map(a.fromPolygon),h.map(a.fromPolyline),a.fromSpatialReference(e)).map(k=>a.toPolygon(k,e)).filter(f.isSome)};b.supportsCurves=g;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});