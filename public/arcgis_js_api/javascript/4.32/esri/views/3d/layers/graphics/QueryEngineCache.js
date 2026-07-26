// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","../../../../core/has","../../../../core/memoryEstimations"],function(c,g,d){class e{constructor(a){this._cache=a.newCache("QueryEngine",null,-1)}clear(){this._cache.clear()}destroy(){this._cache.destroy()}get(a){return this._cache.get(a)?.items}put(a,b){this._cache.put(a,new f(b))}get test(){}}class f{constructor(a){this.items=a}get cachedMemory(){return this.items.reduce((a,b)=>a+b.usedMemory,d.baseArrayMemory+d.baseObjectMemory)}}c.QueryEngineCache=e;Object.defineProperty(c,Symbol.toStringTag,
{value:"Module"})});