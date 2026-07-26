// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./support/builderUtils","./support/shapeUtils","../support/executorUtils"],function(d,p,g,h){d.execute=function({templatePart:q,shape:e,edits:k,relationships:r,mode:l}){if(h.isPolygon(e)){var m=0,{rings:n}=e;for(let a=0;a<n.length;a++){var b=n[a];const f=b.length;var c=0===a?1:0;for(b=g.sameStartEndPoint(b)?f-1:f;c<b&&!("digitizing"===l&&k.length>h.maxDigitizingDisplayEdits);c++){const t=g.pointFromPolygonVertex(e,a,c);p.makeFeatureFromGroupPart({templatePart:q,shape:t,edits:k,
relationships:r,mode:l},`V${(m+c).toString()}`)}m+=f}}};d.isAsync=!1;Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});