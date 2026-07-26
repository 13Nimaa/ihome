/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{S as e}from"./SimpleGeometryCursor.js";import{OperatorGeodeticDensifyCursor as r}from"./OperatorGeodeticDensifyByLength.js";import{n as t}from"./Point2D.js";class n{getOperatorType(){return 10317}supportsCurves(){return!0}accelerateGeometry(e,r,t){return!1}canAccelerateGeometry(e){return!1}executeMany(e,t,n,o,s,u){return new r(e,t,4,n,o,s,u)}execute(r,n,o,s,u,a){const c=new e([r]),p=this.executeMany(c,n,o,s,u,a).next();return p||t("null output"),p}}export{n as O};
