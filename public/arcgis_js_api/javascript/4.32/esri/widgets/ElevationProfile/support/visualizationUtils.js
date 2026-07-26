// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../geometry/Polyline"],function(e,h){e.createLineGeometry=function(a,k){a=a.samples??[];const f=a.length-1,g=[];let b=[];for(let c=0;c<=f;c++){const {x:l,y:m,z:d}=a[c];null!=d&&b.push([l,m,d]);c!==f&&null!=d||!b.length||(g.push(b),b=[])}return new h({paths:g,hasZ:!0,spatialReference:k})};Object.defineProperty(e,Symbol.toStringTag,{value:"Module"})});