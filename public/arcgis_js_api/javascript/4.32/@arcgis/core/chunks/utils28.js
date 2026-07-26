/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{a as t}from"./componentsUtils.js";
/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.3 */const e="calcite-list",n="calcite-list-item-group",s="calcite-list-item";function i(t){const e=t.parentElement?.closest(s);e&&(e.open=!0,i(e))}function c(t){const i=t.assignedElements({flatten:!0}),c=i.filter((t=>t?.matches(n))).map((t=>Array.from(t.querySelectorAll(s)))).flat(),l=i.filter((t=>t?.matches(s)));return{lists:i.filter((t=>t?.matches(e))),items:c.concat(l)}}function l(t){const e=t.assignedElements({flatten:!0}).filter((t=>t.matches(s)));e.forEach((t=>{t.setPosition=e.indexOf(t)+1,t.setSize=e.length}))}function a(e,n=!1){if(!t())return 0;const s=n?"ancestor::calcite-list-item | ancestor::calcite-list-item-group":"ancestor::calcite-list-item";return document.evaluate(s,e,null,XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE,null).snapshotLength}function o(t){return"CALCITE-LIST-ITEM"===t.tagName}export{i as a,e as c,o as d,c as f,l as h,s as i,n as o,a as p};
