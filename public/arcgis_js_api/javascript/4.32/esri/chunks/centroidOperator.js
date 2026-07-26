// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./Centroid-DZi-eb9F","../geometry/operators/support/apiConverter"],function(b,h,c){function e(a){const d=f.execute(c.fromGeometry(a),null);return c.toPoint(d,c.getSpatialReference(a))}class k{getOperatorType(){return 10205}accelerateGeometry(a,d,m){return!1}canAccelerateGeometry(a){return!1}supportsCurves(){return!0}execute(a,d){return h.calculateCentroid2D(a)}}const f=new k,g=f.supportsCurves(),l=Object.freeze(Object.defineProperty({__proto__:null,execute:e,supportsCurves:g},Symbol.toStringTag,
{value:"Module"}));b.centroidOperator=l;b.execute=e;b.supportsCurves=g});