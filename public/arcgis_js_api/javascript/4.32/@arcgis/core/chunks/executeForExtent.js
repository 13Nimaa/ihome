/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import t from"../geometry/Extent.js";import{p as a}from"./utils11.js";import{a as o}from"./query.js";import r from"../rest/support/Query.js";async function n(n,s,e){const m=a(n),i=await o(m,r.from(s),{...e}),u=i.data.extent;return!u||isNaN(u.xmin)||isNaN(u.ymin)||isNaN(u.xmax)||isNaN(u.ymax)?{count:i.data.count,extent:null}:{count:i.data.count,extent:t.fromJSON(u)}}export{n as e};
