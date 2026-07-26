// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../layers/support/arcgisLayerUrl","./FeatureService"],function(f,h,k){const g=(b,c)=>{for(const a of b)if("feature"===a.type||"subtype-group"===a.type){if(a.url){b=h.parse(a.url).url.path;var d=c.get(b);d?d.layers.push(a):(d=new k({url:b}),c.set(b,{featureService:d,layers:[a]}))}}else"group"===a.type&&g(a.layers.filter(e=>"feature"===e.type||"subtype-group"===e.type||"group"===e.type),c)};f.createFeatureServices=function(b){const c=new Map;g(b,c);return c};Object.defineProperty(f,
Symbol.toStringTag,{value:"Module"})});