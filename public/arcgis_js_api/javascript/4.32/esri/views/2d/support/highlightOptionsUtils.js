// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/Collection","../../support/HighlightOptions"],function(d,e,f){d.getDefaultHighlightOptions=function(a){if(!a.highlights)return null;const b=a.highlights.findIndex(c=>"default"===c.name);return-1===b?null:a.highlights.items[b]};d.setDefaultHighlightOptions=function(a,b){if(!a.highlights){if(!b)return;a.highlights=new e([new f])}const c=a.highlights.findIndex(g=>"default"===g.name);b?a.highlights.items[c].assignFrom(b):(a.highlights.removeAt(c),0===a.highlights.length&&
(a.highlights=null))};Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})});