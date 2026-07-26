// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./projectors"],function(k,l){k.projectBuffer=function(f,c,d,g,m,h,b=Math.floor(f.length/3)){c=l.getProjector(c,m);if(null==c)return!1;if(c===l.copy3){if(f===g&&d===h)return!0;b=d+3*b;for(let a=d,e=h;a<b;a++,e++)g[e]=f[a];return!0}b=d+3*b;for(let a=d,e=h;a<b;a+=3,e+=3)c(f,a,g,e);return!0};Object.defineProperty(k,Symbol.toStringTag,{value:"Module"})});