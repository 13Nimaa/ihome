// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../OptimizedFeature"],function(c,d){c.optimizedFeatureQueryEngineAdapter={getObjectId(a){return a.objectId},getAttributes(a){return a.attributes},getAttribute(a,b){return a.attributes[b]},cloneWithGeometry(a,b){return new d.OptimizedFeature(b,a.attributes,null,a.objectId)},getGeometry(a){return a.geometry},getCentroid(a,b){return a.ensureCentroid(b)}};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});