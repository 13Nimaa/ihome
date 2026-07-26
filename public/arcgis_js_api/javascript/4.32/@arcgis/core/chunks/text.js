/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{x as t,s as r}from"./componentsUtils.js";
/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.3 */function s({text:s,pattern:n}){if(!n||!s)return s;const e=s.split(n);return e.length>1&&(e[1]=t`<mark class=${r("text-match")}>${e[1]}</mark>`),e}export{s as c};
