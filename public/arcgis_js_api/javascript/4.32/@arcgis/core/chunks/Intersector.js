/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{i as s,I as t,G as r}from"./intersectorUtils.js";class e extends r{constructor(s,t,r,e,i){super(s,t),this.layerUid=s,this.graphicUid=t,this.triangleNr=r,this.baseBoundingSphere=e,this.numLodLevels=i}}function i(r){return s(r)&&r.intersector===t.LOD&&!!r.target}export{e as L,i};
