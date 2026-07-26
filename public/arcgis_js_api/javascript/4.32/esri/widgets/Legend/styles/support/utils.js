// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../support/styleUtils"],function(d,e){d.getLegendElementTitle=function(a,b){if(!a.title||"string"===typeof a.title)return a.title;const c="color-ramp"===a.type||"opacity-ramp"===a.type;a=a.title;b=e.getTitle(b,a,c);return e.isRendererTitle(a,c)&&a.title?`${a.title} (${b})`:b};d.getRampStopLabel=function(a,b,c){switch(b){case "heatmap-ramp":return c[a.label]||a.label;case "stretch-ramp":return e.getStretchStopLabel(a,c);default:return a.label}};Object.defineProperty(d,Symbol.toStringTag,
{value:"Module"})});