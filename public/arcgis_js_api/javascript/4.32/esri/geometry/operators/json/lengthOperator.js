// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/unitUtils","../support/jsonConverter"],function(d,f,e){d.execute=function(a,b={}){({unit:b}=b);let c=e.fromGeometryToGXGeometry(a).calculateLength2D();a=e.getSpatialReference(a);c&&b&&a&&(c=f.convertFromSpatialReferenceUnit(c,a,b));return c};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});