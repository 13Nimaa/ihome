/*
All material copyright ESRI, All Rights Reserved, unless otherwise specified.
See https://js.arcgis.com/4.32/esri/copyright.txt for details.
*/
import{r as t,g as n}from"./mathUtils.js";import{g as r}from"./mat4.js";import{g as s,s as a,m as o}from"./quat.js";import{c as u}from"./quatf64.js";import{i as f,c,n as i,u as e}from"./vec3.js";import{U as m,d as p,e as j}from"./vec3f64.js";function g(t=w){return[t[0],t[1],t[2],t[3]]}function d(t,n,r=g()){return f(r,t),r[3]=n,r}function h(t,n,r){return c(r,t,n),i(r,r),r[3]=-e(t,n),r}function q(n,a=g()){const o=r(y,n);return k(a,t(s(a,o))),a}function v(n,r,u=g()){return a(y,n,x(n)),a(z,r,x(r)),o(y,z,y),k(u,t(s(u,y)))}function U(t,n,r,s=g()){return d(m,t,A),d(p,n,B),d(j,r,C),v(A,B,A),v(A,C,s),s}function b(t){return t}function l(t){return t[3]}function x(t){return n(t[3])}function k(t,n){return t[3]=n,t}const w=[0,0,1,0],y=u(),z=u();g();const A=g(),B=g(),C=g();export{b as a,l as b,x as c,g as d,q as e,d as f,U as g,h,w as u};
