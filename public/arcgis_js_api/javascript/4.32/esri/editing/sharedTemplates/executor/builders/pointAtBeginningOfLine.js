// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./support/builderUtils","./support/offsetUtils","../support/executorUtils"],function(c,b,d,h){c.execute=function({templatePart:e,shape:f,edits:k,relationships:l,mode:m}){if(h.isPolyline(f)){var {builderConfig:a}=e,n=b.readOffsetDistance(a),g=b.readIsProportional(a),p=b.readVertexBeforeOffset(a);a=b.readDistance(a,g);d.vertexOffsetFromStartOrEndOfLine({templatePart:e,edits:k,relationships:l,shape:f,distance:a,isProportional:g,offsetDistance:n,vertexBeforeOffset:p,vertexPlacement:d.VertexEndPlacement.AtBeginning,
mode:m})}};c.isAsync=!1;Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});