// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/Error","../CIMSymbol","../cim/CIMSymbolHelper"],function(b,c,d,e){b.convertToCIMSymbol=function(a){a=e.symbolToCIM(a);if(!a)throw new c("cimConversionUtils.convertToCIMSymbol","Unable to convert this symbol to CIM");return new d({data:a})};Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});