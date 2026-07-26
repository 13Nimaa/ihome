// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../core/unitUtils","../geometry/operators/support/apiConverter"],function(d,g,e){function f(a,b={}){({unit:b}=b);let c=e.fromGeometry(a).calculateLength2D();c&&b&&(a=e.getSpatialReference(a),c=g.convertFromSpatialReferenceUnit(c,a,b));return c}const h=Object.freeze(Object.defineProperty({__proto__:null,execute:f,supportsCurves:!0},Symbol.toStringTag,{value:"Module"}));d.execute=f;d.lengthOperator=h;d.supportsCurves=!0});