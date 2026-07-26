// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./gx/operatorBoundary","./support/apiConverter"],function(c,d,a){const f=d.supportsCurves();c.execute=function(b){const e=a.getSpatialReference(b);return a.toGeometry(d.execute(a.fromGeometry(b)),e)};c.executeMany=function(b){const e=b.map(a.fromGeometry),g=a.getSpatialReference(b);return d.executeMany(e).map(h=>a.toGeometry(h,g))};c.supportsCurves=f;Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});