// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../core/Error"],function(b,d){function c(a){if(a&&"object"===typeof a&&"type"in a&&"mesh"===a.type)throw new d("Mesh geometries are not supported for this operation");}b.assertNotMesh=c;b.assertNotMeshes=function(a){a.forEach(c)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});