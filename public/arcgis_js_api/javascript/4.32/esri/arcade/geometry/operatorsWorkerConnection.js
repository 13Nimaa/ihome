// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../core/workers/workers"],function(b,h){function k(){return c??=h.open("arcadeGeometryOperatorsWorker").then(a=>{d=a;e=!0;c=void 0})}async function f(a,g){if(e)return d.apply("invokeGeometryOp",[a,g]);await k();return f(a,g)}let c,e=!1,d;b.invokeRemoteGeometryOp=f;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});