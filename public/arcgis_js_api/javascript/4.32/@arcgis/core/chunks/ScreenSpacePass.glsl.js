/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{B as o}from"./BindType.js";import{U as s}from"./Matrix4BindUniform.js";import{g as t}from"./glsl.js";import{V as i}from"./VertexAttribute.js";class r extends s{constructor(s,t){super(s,"bool",o.Bind,((o,i)=>o.setUniform1b(s,t(i))))}}function e(o,s=!0){o.attributes.add(i.POSITION,"vec2"),s&&o.varyings.add("uv","vec2"),o.vertex.main.add(t`
      gl_Position = vec4(position, 0.0, 1.0);
      ${s?t`uv = position * 0.5 + vec2(0.5);`:""}
  `)}export{r as B,e as S};
