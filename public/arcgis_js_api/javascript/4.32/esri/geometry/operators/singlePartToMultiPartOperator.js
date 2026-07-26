// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/arrayUtils","./gx/operatorSinglePartToMultiPart","./support/apiConverter"],function(a,e,c,b){const f=c.supportsCurves();a.executeMany=function(d){const g=d.map(b.fromGeometry),h=b.getSpatialReference(d);return c.executeMany(g).map(k=>b.toGeometry(k,h)).filter(e.isSome)};a.supportsCurves=f;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});