// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(d){d.getFeatureTitle=function(b){const {attributes:e,sourceLayer:c}=b??{};var a=c&&"displayField"in c?c.displayField:null;a=a?e?.[a]:null;a=null!=a?JSON.stringify(a):null;b=b?.getObjectId()?.toString();return a||b||""};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});