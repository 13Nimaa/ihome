// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./support/builderUtils","./support/shapeUtils","../support/executorUtils"],function(e,l,k,f){e.execute=function({templatePart:m,shape:b,edits:g,relationships:n,mode:h}){if(f.isPolygon(b))for(let c=0;c<b.rings.length;c++){var d=b.rings[c],a=d.length;d=k.sameStartEndPoint(d)?a-1:a;if("digitizing"===h&&g.length>f.maxDigitizingDisplayEdits)break;for(a=0;a<d&&!("digitizing"===h&&g.length>f.maxDigitizingDisplayEdits);a++){const p=k.pointFromPolygonVertex(b,c,a);l.makeFeatureFromGroupPart({templatePart:m,
shape:p,edits:g,relationships:n,mode:h})}}};e.isAsync=!1;Object.defineProperty(e,Symbol.toStringTag,{value:"Module"})});