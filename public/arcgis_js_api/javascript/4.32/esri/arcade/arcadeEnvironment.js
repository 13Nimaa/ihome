// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./executionError"],function(b,c){b.toSymbolId=function(a){if("string"===typeof a)return a.toLowerCase();if("name"in a)return a.name.toLowerCase();if("string"!==typeof a.value)throw new c.ArcadeExecutionError(null,c.ExecutionErrorCodes.InvalidIdentifier,null);return a.value.toLowerCase()};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});