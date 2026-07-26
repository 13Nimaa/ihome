// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../../../geometry/support/Indices"],function(a,d){a.inputAttributesToAttributesMap=function(e){const b=new Map;for(const [f,c]of e)b.set(f,{...c,indices:d.compactIndices(c.indices)});return b};Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});