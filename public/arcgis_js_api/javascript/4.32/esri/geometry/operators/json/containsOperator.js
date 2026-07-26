// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../chunks/ProjectionTransformation","../support/jsonConverter"],function(b,d,c){const e=new d.OperatorContains;b.execute=function(a,f){a=c.fromGeometry(a);return e.execute(a.getGeometry(),c.fromGeometryToGXGeometry(f),a.getSpatialReference(),null)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});