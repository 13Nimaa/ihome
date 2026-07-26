/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{b as r}from"./screenUtils.js";import{s as o,i as e}from"./vec2.js";import{i as s}from"./vec3.js";import{a as t}from"./vec3f64.js";import{c as n}from"./elevationInfoUtils.js";function c(r,s,t,n){t.projectToRenderScreen(r,m),t.projectToRenderScreen(s,f),o(n,f,m),e(n,n)}function i(r,o,e,c,i=t()){const m=s(a,r);return m[2]=n(c,m,o,e)||0,c.renderCoordsHelper.toRenderCoords(m,o,i),i}const a=t(),m=r(),f=r();export{c as r,i as v};
