// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../gx/operatorUnion","../support/jsonConverter"],function(d,f,b){d.execute=function(a,e){a=b.fromGeometry(a);const c=a.getSpatialReference();return b.toGeometry(f.execute(a.getGeometry(),b.fromGeometryToGXGeometry(e),c),c)};d.executeMany=function(a){const [e,c]=b.fromGeometries(a);return b.toGeometry(f.executeMany(e,c),c)};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});