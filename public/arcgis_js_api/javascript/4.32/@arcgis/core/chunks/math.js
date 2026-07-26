/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.3 */
const t=(t,n,r)=>Math.max(n,Math.min(t,r)),n=new RegExp(/(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/),r=t=>{const r=(""+t).match(n);return r&&0!==parseInt(r[1])?Math.max(0,(r[1]?r[1].length:0)-(r[2]?+r[2]:0)):0};function e(t){return r(t)>0&&t>0?parseFloat(`0.${t.toString().split(".")[1]}`):t}function a(t,n,r,e,a){return(t-n)*(a-e)/(r-n)+e}function o(t,n,r){return t<r?-1:t>n-r?1:0}export{o as g,e as i,t as m,a as o,r as s};
