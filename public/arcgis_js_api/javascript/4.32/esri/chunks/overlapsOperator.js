// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./OperatorOverlaps","../geometry/operators/support/apiConverter"],function(c,d,a){function g(b){const e=a.getSpatialReference(b);return f.accelerateGeometry(a.fromGeometry(b),a.fromSpatialReference(e),1)}function h(b,e){return f.execute(a.fromGeometry(b),a.fromGeometry(e),a.fromSpatialReference(b.spatialReference),null)}const f=new d.OperatorOverlaps;d=f.supportsCurves();const k=Object.freeze(Object.defineProperty({__proto__:null,accelerateGeometry:g,execute:h,supportsCurves:d},
Symbol.toStringTag,{value:"Module"}));c.accelerateGeometry=g;c.execute=h;c.overlapsOperator=k;c.supportsCurves=d});