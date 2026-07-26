// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/Collection","../../support/HighlightDefaults","../../support/HighlightOptions"],function(c,d,a,b){c.makeDefaultHighlightOptions=function(){return new (d.ofType(b))([new b({name:a.defaultHighlightName}),new b({name:a.temporaryHighlightName,color:a.temporaryHighlightColor})])};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});