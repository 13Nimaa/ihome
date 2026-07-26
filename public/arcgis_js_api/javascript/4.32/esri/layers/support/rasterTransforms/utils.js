// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./GCSShiftTransform","./IdentityTransform","./PolynomialTransform"],function(c,d,e,f){const g={GCSShiftXform:d,IdentityXform:e,PolynomialXform:f};c.readTransform=function(b){if(!b?.type)return null;var a=g[b?.type];return a?(a=new a,a.read(b),a):null};Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});