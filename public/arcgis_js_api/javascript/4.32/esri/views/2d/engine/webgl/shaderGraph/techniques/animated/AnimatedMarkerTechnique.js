// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../enums","../TechniqueType","./AnimatedMarkerShader","./AnimatedTechnique"],function(a,b,c,d,e){class f extends e.AnimatedTechnique{constructor(){super(...arguments);this.type=c.TechniqueType.AnimatedMarker;this.symbologyPlane=b.FeatureSymbologyDrawOrder.MARKER;this.shaders={geometry:new d.AnimatedMarkerShader}}}a.AnimatedMarkerTechnique=f;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});