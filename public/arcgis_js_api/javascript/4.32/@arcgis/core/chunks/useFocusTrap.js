/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{f as t}from"./componentsUtils.js";import{c as e,f as a}from"./focusTrapComponent.js";
/*! All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://github.com/Esri/calcite-design-system/blob/dev/LICENSE.md for details.
v3.0.3 */function r(t,{focusTrapOptions:e},a){return e?.extraContainers||a?[t,...o(e?.extraContainers),...o(a)]:t}function o(t=[]){return Array.isArray(t)?t:[t]}const n=o=>t(((t,n)=>{let s,i,c;const p=o.focusTrapOptions;n.onConnected((()=>{t[o.triggerProp]&&s&&d.activate()})),n.onUpdate((e=>{t.hasUpdated&&e.has("focusTrapDisabled")&&(t.focusTrapDisabled?d.deactivate():d.activate())})),n.onDisconnected((()=>d.deactivate()));const d={activate:()=>{const o=i||t.el;if(o.isConnected){if(!s){const n={...p,...t.focusTrapOptions};c||=r(o,t),s=e(c,a(o,n))}("function"==typeof t.focusTrapDisabledOverride?!t.focusTrapDisabledOverride():!t.focusTrapDisabled)&&s.activate()}},deactivate:()=>s?.deactivate(),overrideFocusTrapEl:t=>{if(s)throw new Error("Focus trap already created");i=t},setExtraContainers:e=>{const a=i||t.el;c=r(a,t,e)},updateContainerElements:()=>s?.updateContainerElements(c)};return d}));export{n as F};
