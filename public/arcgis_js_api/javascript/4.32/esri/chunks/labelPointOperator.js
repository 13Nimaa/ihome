// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../geometry/operators/gx/operatorLabelPoint","../geometry/operators/support/apiConverter"],function(c,d,a){function e(b){return a.toPoint(d.execute(a.fromGeometry(b)),a.getSpatialReference(b))}function f(b){const h=b.map(a.fromGeometry),k=a.getSpatialReference(b);return d.executeMany(h).map(l=>a.toPoint(l,k))}const g=d.supportsCurves(),m=Object.freeze(Object.defineProperty({__proto__:null,execute:e,executeMany:f,supportsCurves:g},Symbol.toStringTag,{value:"Module"}));c.execute=
e;c.executeMany=f;c.labelPointOperator=m;c.supportsCurves=g});