// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("exports ../../request ../../geometry/Polygon ../../geometry/support/spatialReferenceUtils ../utils ./utils".split(" "),function(d,h,k,l,e,f){d.autoComplete=async function(a,b,m,c){const g=b[0].spatialReference;a=e.parseUrl(a);b={...a.query,f:"json",sr:l.srToRESTValue(g),polygons:JSON.stringify(f.encodeGeometries(b).geometries),polylines:JSON.stringify(f.encodeGeometries(m).geometries)};c=e.asValidOptions(b,c);return h(a.path+"/autoComplete",c).then(({data:n})=>(n.geometries||[]).map(({rings:p})=>
new k({spatialReference:g,rings:p})))};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});