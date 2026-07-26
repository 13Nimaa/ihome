// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../chunks/Point2D","./gx/operatorLocateBetween","./support/apiConverter"],function(a,e,c,b){const f=c.supportsCurves();a.executeMany=function(d,g,h){const k=d.map(b.fromGeometry),l=b.getSpatialReference(d);return c.executeMany(k,new e.Envelope1D(g,h)).map(m=>b.toGeometry(m,l))};a.supportsCurves=f;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});