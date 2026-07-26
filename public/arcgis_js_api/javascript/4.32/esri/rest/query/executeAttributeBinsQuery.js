// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../utils","./operations/queryAttributeBins","../support/AttributeBinsFeatureSet","../support/AttributeBinsQuery"],function(b,c,d,e,f){b.executeAttributeBinsQuery=async function(a,g,h){({data:a}=await d.executeAttributeBinsQuery(c.parseUrl(a),f.from(g),h));return e.fromJSON(a)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});