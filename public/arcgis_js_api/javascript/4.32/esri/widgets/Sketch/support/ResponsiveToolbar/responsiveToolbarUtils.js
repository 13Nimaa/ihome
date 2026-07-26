// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(a){function c(b,d){return b.vnodeSelector===d?[b]:b.children?.flatMap(e=>c(e,d))??[]}a.Icons={splitButton:{horizontal:"chevron-down",vertical:"ellipsis"},overflow:"ellipsis"};a.WellKnownSizes={groupSeparator:1,action:{s:32,m:48,l:64},splitButtonPart:{horizontal:{s:16,m:16,l:24},vertical:{s:16,m:24,l:40}}};a.findMatchingChildren=c;Object.defineProperty(a,Symbol.toStringTag,{value:"Module"})});