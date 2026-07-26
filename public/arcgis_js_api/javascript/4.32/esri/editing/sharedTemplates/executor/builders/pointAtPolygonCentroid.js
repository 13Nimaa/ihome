// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./support/builderUtils","../support/executorUtils"],function(b,c,d){b.execute=function({templatePart:e,shape:a,edits:f,relationships:g,mode:h}){d.isPolygon(a)&&({centroid:a}=a,a&&c.makeFeatureFromGroupPart({templatePart:e,shape:a,edits:f,relationships:g,mode:h}))};b.isAsync=!1;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});