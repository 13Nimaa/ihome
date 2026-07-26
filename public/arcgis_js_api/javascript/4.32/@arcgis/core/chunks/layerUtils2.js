/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
function e(e,n,s){if(!n||!e?.map)return;const{map:a}=e;a.layers.find((e=>e===n))||a.add(n,s)}function n(e,n){const s="subtype-sublayer"===n?.type?n.parent:n;return e.allLayerViews.find((e=>{const n=e.layer;return n===s||"sublayers"in n&&null!=n.sublayers&&n.sublayers.includes(s)}))}export{e as a,n as f};
