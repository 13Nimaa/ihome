// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../chunks/datetime"],function(b,d){function e(a){return a instanceof d.Zone?a===c.instance:"unknown"===a?.toString().toLowerCase()}class c{}c.instance=new d.IANAZone("Etc/UTC");b.UnknownTimeZone=c;b.isUnknownTimeZone=e;b.substituteUnknownTimezone=function(a){return e(a)?c.instance:a};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});