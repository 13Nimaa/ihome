/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{v as t}from"./utils25.js";import{B as s,V as i}from"./VertexArrayObject.js";import{D as e,U as r,d as a}from"./enums.js";import{V as o}from"./VertexElementDescriptor.js";class n{constructor(a,n){this._rctx=a,this._attributes=[{name:"position",offset:0,type:e.SHORT,count:2}],this.layout={hash:t(this._attributes),attributes:this._attributes,stride:4},this._vertexBuffer=s.createVertex(a,r.STATIC_DRAW,new Uint16Array(n)),this._vao=new i(a,new Map([["a_position",0]]),new Map([["geometry",[new o("a_position",2,e.SHORT,0,4)]]]),new Map([["geometry",this._vertexBuffer]])),this._count=n.length/2}bind(){this._rctx.bindVAO(this._vao)}unbind(){this._rctx.bindVAO(null)}dispose(){this._vao.dispose()}draw(){this._rctx.bindVAO(this._vao),this._rctx.drawArrays(a.TRIANGLE_STRIP,0,this._count)}}export{n as V};
