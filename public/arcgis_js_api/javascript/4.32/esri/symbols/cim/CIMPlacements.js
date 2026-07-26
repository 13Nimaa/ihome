// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(c){class d{constructor(){this.setIdentity()}getAngle(){if(null==this.rz||0===this.rz&&1!==this.rzCos&&0!==this.rzSin)this.rz=Math.atan2(this.rzSin,this.rzCos);return this.rz}setIdentity(){this.tz=this.ty=this.tx=0;this.s=1;this.rz=this.ry=this.rx=0;this.rzCos=1;this.rzSin=0}setTranslate(a,b){this.tx=a;this.ty=b}setTranslateZ(a){this.tz=a}setRotateCS(a,b){this.rz=void 0;this.rzCos=a;this.rzSin=b}setRotate(a){this.rz=a;this.rzSin=this.rzCos=void 0}setRotateY(a){this.ry=a}setScale(a){this.s=
a}setMeasure(a){this.m=a}}c.Placement=d;Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});