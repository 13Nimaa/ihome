// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/arrayUtils","../../../core/unitUtils","../../../support/groundInstanceUtils"],function(b,c,g,h){function d(a){if(null==a)return null;if(h.isGround(a))return e(a);a=a.tileInfo;if(null==a)return null;const f=a.lods?.at(-1);return null==f?null:f.resolution*g.getMetersPerUnitForSR(a.spatialReference)}function e(a){if(null==a)return null;a=a.layers.items.map(k).filter(c.isSome);return c.min(a)??null}function k(a){return a&&"tileInfo"in a?d(a):null}b.getGroundMinDemResolution=
e;b.getQuerySourceMinDemResolution=d;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});