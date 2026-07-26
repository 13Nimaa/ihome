// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(b){b.isFromElement=function(a,c){return a.layer&&"globalIdField"in a.layer&&a.layer.globalIdField&&c.fromNetworkElement?a.attributes[a.layer.globalIdField]===c.fromNetworkElement.globalId:!1};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});