// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./support/builderUtils","../support/executorUtils"],function(a,c,d){a.execute=function({templatePart:e,shape:b,edits:f,relationships:g,mode:h}){d.isPolygon(b)&&c.makeFeatureFromGroupPart({templatePart:e,shape:b.clone(),edits:f,relationships:g,mode:h})};a.isAsync=!1;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});