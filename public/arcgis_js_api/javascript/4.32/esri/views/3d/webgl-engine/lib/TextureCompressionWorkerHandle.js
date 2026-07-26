// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../core/workers/WorkerHandle"],function(b,d){function c(a){return a instanceof HTMLImageElement||a instanceof HTMLCanvasElement}class e extends d.WorkerHandle{constructor(a){super("TextureCompressionWorker","compress",{compress:f=>[f.data]},a)}isCompressible(a){return c(a)}}b.TextureCompressionWorkerHandle=e;b.isCompressible=c;Object.defineProperty(b,Symbol.toStringTag,{value:"Module"})});