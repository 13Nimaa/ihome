// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(a){class b{constructor(c,d,e,f,g,h){this.spatialReference=c;this.layer=d;this.resourceController=e;this._getFeatureStore=f;this.hasZ=g;this.hasM=h}get scheduler(){return this.resourceController.scheduler}get memoryController(){return this.resourceController.memoryController}get featureStore(){return this._getFeatureStore()}}a.QueryEngineContext=b;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});