// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(c){class d{constructor(a,b){this._renderCommands=a;this._pipelineStateCommands=b}append(a){this.appendRenderCommands(a._renderCommands);this.appendPipelineStateCommands(a._pipelineStateCommands)}appendRenderCommands(a){this._renderCommands.append(a)}appendPipelineStateCommand(a){this._pipelineStateCommands.push(a)}appendPipelineStateCommands(a){const {_pipelineStateCommands:b}=this;for(const e of a)b.push(e)}execute(){for(const a of this._pipelineStateCommands)a();this._renderCommands.dispatch()}}
c.PipelineCommand=d;Object.defineProperty(c,Symbol.toStringTag,{value:"Module"})});