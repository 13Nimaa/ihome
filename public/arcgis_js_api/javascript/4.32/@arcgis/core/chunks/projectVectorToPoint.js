/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{a as e}from"./vec3f64.js";import{initializeProjection as r}from"../geometry/projection.js";import{p as o}from"./projectVectorToVector.js";function t(e,r,t){return!!o(e,r,n,t.spatialReference)&&(t.x=n[0],t.y=n[1],t.z=n[2],!0)}async function a(e,o,a,n){return await r(o,a.spatialReference,null,n),t(e,o,a)}const n=e();export{a,t as p};
