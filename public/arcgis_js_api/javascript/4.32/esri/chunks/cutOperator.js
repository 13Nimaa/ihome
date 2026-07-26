// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../core/arrayUtils","../geometry/operators/gx/operatorCut","../geometry/operators/support/apiConverter"],function(b,h,c,a){function d(e,k){const f=a.getSpatialReference(e);return c.execute(a.fromGeometry(e),a.fromPolyline(k),a.fromSpatialReference(f)).map(l=>a.toGeometry(l,f)).filter(h.isSome)}const g=c.supportsCurves(),m=Object.freeze(Object.defineProperty({__proto__:null,execute:d,supportsCurves:g},Symbol.toStringTag,{value:"Module"}));b.cutOperator=m;b.execute=d;b.supportsCurves=
g});