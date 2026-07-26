/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.3 */
const t=["date","datetime-local","month","number","range","time","week"],e=["email","password","search","tel","text","url"],n=["email","password","search","tel","text","textarea","url"];function a(t,e,n,a){const r=n.toLowerCase(),s=t[n];a&&null!=s?e.setAttribute(r,`${s}`):e.removeAttribute(r)}function r(r,s,o){o.type="textarea"===r?"text":r;const i=t.includes(r),l=s;a(l,o,"min",i),a(l,o,"max",i),a(l,o,"step",i);const c=n.includes(r),m=s;a(m,o,"minLength",c),a(m,o,"maxLength",c),a(m,o,"pattern",e.includes(r))}export{r as m};
