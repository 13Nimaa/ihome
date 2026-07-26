// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../core/SetUtils","../../support/forms/formUtils"],function(c,f,g){c.attributesAreEquivalent=function(a,b){a=null==a?{}:a;b=null==b?{}:b;const d=new Set(Object.keys(a));f.addMany(d,Object.keys(b));for(const e of d)if(!g.valuesAreEquivalent(a[e],b[e]))return!1;return!0};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});