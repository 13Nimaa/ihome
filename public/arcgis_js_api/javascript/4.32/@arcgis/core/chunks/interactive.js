/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{x as e,s as t}from"./componentsUtils.js";
/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.3 */function n(){const{disabled:e}=this;e||HTMLElement.prototype.click.call(this)}function i(e){e.target.disabled&&e.preventDefault()}const o=["mousedown","mouseup","click"];function c(e){e.target.disabled&&(e.stopImmediatePropagation(),e.preventDefault())}const a={capture:!0};function r(e){if(e.disabled)return e.el.setAttribute("aria-disabled","true"),e.el.contains(document.activeElement)&&document.activeElement.blur(),void function(e){e.el.click=n,function(e){e.addEventListener("pointerdown",i,a),o.forEach((t=>e.addEventListener(t,c,a)))}(e.el)}(e);(function(e){delete e.el.click,function(e){e.removeEventListener("pointerdown",i,a),o.forEach((t=>e.removeEventListener(t,c,a)))}(e.el)})(e),e.el.removeAttribute("aria-disabled")}const s=({children:n,disabled:i})=>e`<div class=${t("interaction-container")} .inert=${i}>${n}</div>`;export{r as m,s as p};
