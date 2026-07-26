/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{B as s}from"./BindType.js";import{U as r}from"./Matrix4BindUniform.js";class t extends r{constructor(r,t){super(r,"mat4",s.Pass,((s,o,a)=>s.setUniformMatrix4fv(r,t(o,a))))}}export{t as M};
