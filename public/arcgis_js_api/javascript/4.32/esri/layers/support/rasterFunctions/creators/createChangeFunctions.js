// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../changeDetectionUtils","./utils"],function(b,e,f){b.computeChange=function(a){const {raster:c,raster2:d,outputPixelType:g}=a,h=e.changeMethodMap.toJSON(a.method);a=a.keepMethod&&e.keepMethodMap.toJSON(a.keepMethod);return f.createRasterFunction("ComputeChange",{method:h,keepMethod:a,raster:c,raster2:d},g)};b.threshold=function(a){const {raster:c,outputPixelType:d}=a;return f.createRasterFunction("Threshold",{thresholdType:1,raster:c},d)};Object.defineProperty(b,Symbol.toStringTag,
{value:"Module"})});