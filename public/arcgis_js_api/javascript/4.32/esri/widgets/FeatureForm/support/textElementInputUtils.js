// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(f){f.assembleStringFromParts=function(a,b){return b.reduce((c,d,e)=>c.concat(a.at(e),d),"").concat(a.at(-1))};f.splitStringIntoParts=function(a){var b=[...a.matchAll(/{[^{]+?}/g)];let c=0;const d=[],e=[];for(const g of b)b=g[0],d.push(a.slice(c,g.index)),e.push(b),c=g.index+b.length;d.push(a.slice(c));return{literals:d,templates:e}};Object.defineProperty(f,Symbol.toStringTag,{value:"Module"})});