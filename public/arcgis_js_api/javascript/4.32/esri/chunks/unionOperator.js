// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../geometry/operators/gx/operatorUnion","../geometry/operators/support/apiConverter"],function(c,d,a){function f(b,e){const g=a.getSpatialReference(b);return a.toGeometry(d.execute(a.fromGeometry(b),a.fromGeometry(e),a.fromSpatialReference(g)),g)}function h(b){const e=b.map(a.fromGeometry);b=a.getSpatialReference(b);return a.toGeometry(d.executeMany(e,a.fromSpatialReference(b)),b)}const k=d.supportsCurves(),l=Object.freeze(Object.defineProperty({__proto__:null,execute:f,executeMany:h,
supportsCurves:k},Symbol.toStringTag,{value:"Module"}));c.execute=f;c.executeMany=h;c.supportsCurves=k;c.unionOperator=l});