// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(b){class c{constructor(){this._tileToFeatureData=new Map}add(a){this._tileToFeatureData.set(a.tile,a)}remove(a){this._tileToFeatureData.delete(a)}get(a){return this._tileToFeatureData.get(a)}}b.FeatureDataStore=c;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});