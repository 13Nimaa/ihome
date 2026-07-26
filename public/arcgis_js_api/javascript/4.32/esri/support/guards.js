// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(b){function c(a){return"string"===typeof a||a instanceof String}b.isArray=function(a){return Array.isArray(a)};b.isBoolean=function(a){return"boolean"===typeof a};b.isDate=function(a){return a instanceof Date};b.isGraphic=function(a){return"esri.Graphic"===a?.declaredClass};b.isInteger=function(a){return"number"===typeof a&&isFinite(a)&&Math.floor(a)===a};b.isNumber=function(a){return"number"===typeof a};b.isQuery=function(a){return"esri.rest.support.Query"===a?.declaredClass};
b.isString=c;b.isStringOrNull=function(a){return null==a||c(a)};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});