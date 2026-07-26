// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../chunks/vec32","./projectors"],function(k,m,l){k.projectVec3Array=function(f,c,d,g,n,h,b=1){c=l.getProjector(c,n);if(null==c)return!1;if(c===l.copy3){if(f===g&&d===h)return!0;b=d+b;for(let a=d,e=h;a<b;++a,++e)m.copy(g[e],f[a]);return!0}b=d+b;for(let a=d,e=h;a<b;++a,++e)c(f[a],0,g[e],0);return!0};Object.defineProperty(k,Symbol.toStringTag,{value:"Module"})});