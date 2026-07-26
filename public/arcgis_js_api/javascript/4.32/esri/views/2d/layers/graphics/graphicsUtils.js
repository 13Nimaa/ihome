// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../core/screenUtils","../../../../geometry/Polygon","../../engine/webgl/definitions"],function(c,e,k,f){c.getLineWidth=function(a){const d=e.px2pt(f.minTextLineWidth),b=e.px2pt(f.maxTextLineWidth);return Math.max(d,Math.min(a||b,b))};c.pixelBuffer=50;c.polygonFromExtent=function(a){if(!a)return null;const {xmin:d,ymin:b,xmax:g,ymax:h,spatialReference:l}=a;return new k({rings:[[[d,b],[d,h],[g,h],[g,b],[d,b]]],spatialReference:l})};c.roundPtToWholePixel=function(a){return e.px2pt(Math.round(e.pt2px(a)))};
Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});