// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("../../../chunks/tslib.es6 ../../../chunks/componentsUtils ../../../chunks/_rollupPluginBabelHelpers ../../../core/arrayUtils ../../../core/events ../../../core/maybe ../../../core/reactiveUtils ../../../core/accessorSupport/decorators/property ../../../core/has ../../../core/Logger ../../../core/accessorSupport/decorators/subclass ../../Widget ./GridViewModel ../../support/globalCss ../../support/widgetUtils ../../support/decorators/messageBundle ../../support/jsxFactory".split(" "),function(t,
x,A,Hb,fa,Xa,T,u,Jf,Kf,cd,dd,ed,fd,Lf,gd,U){function hd(c){return c.replace(/-[a-z]/gu,a=>a[1].toUpperCase())}function V(c,a="24.6.4"){Object.defineProperty(c,"version",{get(){return a}});if(c.experimental){const d="string"===typeof c.experimental?c.experimental:`${hd(c.is.split("-").slice(1).join("-"))}Component`;if(!window.Vaadin.featureFlags[d]&&!L[d]){L[d]=new Set;L[d].add(c);Object.defineProperty(window.Vaadin.featureFlags,d,{get(){return 0===L[d].size},set(e){e&&0<L[d].size&&(L[d].forEach(f=>
{customElements.define(f.is,f)}),L[d].clear())}});return}if(L[d]){L[d].add(c);return}}const b=customElements.get(c.is);if(b){const d=b.version;d&&c.version&&d===c.version?console.warn(`The component ${c.is} has been loaded twice`):console.error(`Tried to define ${c.is} version ${c.version} when version ${b.version} is already in use. Something will probably break.`)}else customElements.define(c.is,c)}function Ib(c){return c&&Object.prototype.hasOwnProperty.call(c,"__themes")}function id(c=[]){return[c].flat(Infinity).filter(a=>
{if(a instanceof x.n)return!0;console.warn("An item in styles is not of type CSSResult. Use `unsafeCSS` or `css`.");return!1})}function Jb(c,a){return(c||"").split(" ").some(b=>(new RegExp(`^${b.split("*").join(".*")}$`,"u")).test(a))}function Kb(c){return c.map(a=>a.cssText).join("\n")}function jd(c){if(c.shadowRoot){var a=c.constructor;c instanceof x.r?([...c.shadowRoot.querySelectorAll("style")].forEach(b=>b.remove()),x.S$1(c.shadowRoot,a.elementStyles)):c.shadowRoot.getElementById("vaadin-themable-mixin-style").textContent=
a.prototype._template.content.getElementById("vaadin-themable-mixin-style").textContent}}function kd(c){Ya.forEach(a=>{const b=a.deref();b instanceof c?jd(b):b||Ya.delete(a)})}function Lb(c){c.prototype instanceof x.r?c.elementStyles=c.finalizeStyles(c.styles):c.prototype._template.content.getElementById("vaadin-themable-mixin-style").textContent=Kb(c.getStylesForThis());Za.forEach(a=>{a=customElements.get(a);a!==c&&a.prototype instanceof c&&Lb(a)})}function ld(c,a){return(c=c.__themes)&&a?c.some(b=>
b.styles.some(d=>a.some(e=>e.cssText===d.cssText))):!1}function O(c,a,b={}){a=id(a);window.Vaadin&&window.Vaadin.styleModules?window.Vaadin.styleModules.registerStyles(c,a,b):Mb.push({themeFor:c,styles:a,include:b.include,moduleId:b.moduleId});c&&Za.forEach(d=>{if(Jb(c,d)&&Ib(customElements.get(d))){const e=customElements.get(d);ld(e,a)?console.warn(`Registering styles that already exist for ${d}`):window.Vaadin&&window.Vaadin.suppressPostFinalizeStylesWarning||console.warn(`The custom element definition for "${d}" `+
'was finalized before a style module was registered. Ideally, import component specific style modules before importing the corresponding custom element. This warning can be suppressed by setting "window.Vaadin.suppressPostFinalizeStylesWarning \x3d true".');Lb(e);kd(e)}})}function $a(){return window.Vaadin&&window.Vaadin.styleModules?window.Vaadin.styleModules.getAllThemes():Mb}function md(c=""){let a=0;c.startsWith("lumo-")||c.startsWith("material-")?a=1:c.startsWith("vaadin-")&&(a=2);return a}function Nb(c){const a=
[];c.include&&[].concat(c.include).forEach(b=>{const d=$a().find(e=>e.moduleId===b);d?a.push(...Nb(d),...d.styles):console.warn(`Included moduleId ${b} not found in style registry`)},c.styles);return a}function nd(c){const a=`${c}-default-theme`,b=$a().filter(d=>d.moduleId!==a&&Jb(d.themeFor,c)).map(d=>({...d,styles:[...Nb(d),...d.styles],includePriority:md(d.moduleId)})).sort((d,e)=>e.includePriority-d.includePriority);return 0<b.length?b:$a().filter(d=>d.moduleId===a)}function ra(c,a){if(c&&od.test(c)||
"//"===c)return c;if(void 0===Da){Da=!1;try{const b=new URL("b","http://a");b.pathname="c%20d";Da="http://a/c%20d"===b.href}catch(b){}}a||=document.baseURI||window.location.href;if(Da)try{return(new URL(c,a)).href}catch(b){return c}G||(G=document.implementation.createHTMLDocument("temp"),G.base=G.createElement("base"),G.head.appendChild(G.base),G.anchor=G.createElement("a"),G.body.appendChild(G.anchor));G.base.href=a;G.anchor.href=c;return G.anchor.href||c}function ab(c,a){return c.replace(pd,function(b,
d,e,f){return d+"'"+ra(e.replace(/["']/g,""),a)+"'"+f})}function bb(c){return c.substring(0,c.lastIndexOf("/")+1)}function Ob(c){c=ab((c.body?c.body:c).textContent,c.baseURI);const a=document.createElement("style");a.textContent=c;return a}function qd(c){c=c.trim().split(/\s+/);const a=[];for(let g=0;g<c.length;g++){var b=a,d=b.push,e;var f=c[g];if(e=ha.import(f)){if(void 0===e._styles){f=[];f.push(...Pb(e));const h=e.querySelector("template");h&&f.push(...Qb(h,e.assetpath));e._styles=f}e=e._styles}else console.warn("Could not find style data in module named",
f),e=[];d.call(b,...e)}return a}function Qb(c,a){if(!c._styles){const b=[],d=c.content.querySelectorAll("style");for(let e=0;e<d.length;e++){let f=d[e],g=f.getAttribute("include");g&&b.push(...qd(g).filter(function(h,k,l){return l.indexOf(h)===k}));a&&(f.textContent=ab(f.textContent,a));b.push(f)}c._styles=b}return c._styles}function rd(c){return(c=ha.import(c))?Pb(c):[]}function Pb(c){const a=[];c=c.querySelectorAll("link[rel\x3dimport][type~\x3dcss]");for(let d=0;d<c.length;d++){var b=c[d];if(b.import){const e=
b.import;if((b=b.hasAttribute("shady-unscoped"))&&!e._unscopedStyle){const f=Ob(e);f.setAttribute("shady-unscoped","");e._unscopedStyle=f}else e._style||(e._style=Ob(e));a.push(b?e._unscopedStyle:e._style)}}return a}function W(c){let a=c.indexOf(".");return-1===a?c:c.slice(0,a)}function sa(c){if(Array.isArray(c)){let a=[];for(let b=0;b<c.length;b++){let d=c[b].toString().split(".");for(let e=0;e<d.length;e++)a.push(d[e])}return a.join(".")}return c}function Rb(c){return Array.isArray(c)?sa(c).split("."):
c.toString().split(".")}function D(c,a,b){a=Rb(a);for(let d=0;d<a.length;d++){if(!c)return;c=c[a[d]]}b&&(b.path=a.join("."));return c}function Sb(c,a,b){let d=Rb(a),e=d[d.length-1];if(1<d.length){for(a=0;a<d.length-1;a++)if(c=c[d[a]],!c)return;c[e]=b}else c[a]=b;return d.join(".")}function Tb(c){return Ea[c]||(Ea[c]=0>c.indexOf("-")?c:c.replace(sd,a=>a[1].toUpperCase()))}function Fa(c){return Ea[c]||(Ea[c]=c.replace(td,"-$1").toLowerCase())}function Ub(c,a){let b=a.parentInfo&&Ub(c,a.parentInfo);
if(b)for(let d=b.firstChild,e=0;d;d=d.nextSibling){if(a.parentIndex===e++)return d}else return c}function ud(c,a,b){c=c._methodHost||c;return function(d){if(c[b])c[b](d,d.detail);else console.warn("listener method `"+b+"` not defined")}}function cb(c,a,b){let d=c[a];if(!d)d=c[a]={};else if(!c.hasOwnProperty(a)&&(d=c[a]=Object.create(c[a]),b))for(let e in d)for(c=d[e],a=d[e]=Array(c.length),b=0;b<c.length;b++)a[b]=c[b];return d}function ta(c,a,b,d,e,f){if(a){let h=!1;const k=ua++;for(let l in b){var g=
e?W(l):l;if(g=a[g])for(let m=0,n=g.length,p;m<n&&(p=g[m]);m++)p.info&&p.info.lastRun===k||e&&!db(l,p.trigger)||(p.info&&(p.info.lastRun=k),p.fn(c,l,b,d,p.info,e,f),h=!0)}return h}return!1}function db(c,a){if(a){let b=a.name;return b==c||!(!a.structured||0!==b.indexOf(c+"."))||!(!a.wildcard||0!==c.indexOf(b+"."))}return!0}function Vb(c,a,b,d,e){a="string"===typeof e.method?c[e.method]:e.method;b=e.property;a?a.call(c,c.__data[b],d[b]):e.dynamicFn||console.warn("observer method `"+e.method+"` not defined")}
function Wb(c,a,b,d){b={value:b,queueProperty:!0};d&&(b.path=d);X(c).dispatchEvent(new CustomEvent(a,{detail:b}))}function vd(c,a,b,d,e,f){f=(d=(f?W(a):a)!=a?a:null)?D(c,d):c.__data[a];d&&void 0===f&&(f=b[a]);Wb(c,e.eventName,f,d)}function wd(c,a,b,d,e){b=c.__data[a];Ga&&(b=Ga(b,e.attrName,"attribute",c));c._propertyToAttribute(a,e.attrName,b)}function xd(c){let a=c.constructor.__orderedComputedDeps;if(!a){a=new Map;const d=c[v.COMPUTE];let {counts:e,ready:f,total:g}=yd(c);for(var b;b=f.shift();)a.set(b,
a.size),(b=d[b])&&b.forEach(h=>{h=h.info.methodInfo;--g;0===--e[h]&&f.push(h)});0!==g&&console.warn(`Computed graph for ${c.localName} incomplete; circular?`);c.constructor.__orderedComputedDeps=a}return a}function yd(c){const a=c.__computeInfo,b={};c=c[v.COMPUTE];const d=[];let e=0;for(let f in a){const g=a[f];e+=b[f]=g.args.filter(h=>!h.literal).length+(g.dynamicFn?1:0)}for(let f in c)a[f]||d.push(f);return{counts:b,ready:d,total:e}}function Xb(c,a,b,d,e){a=eb(c,a,b,d,e);if(a===va)return!1;e=e.methodInfo;
if(c.__dataHasAccessor&&c.__dataHasAccessor[e])return c._setPendingProperty(e,a,!0);c[e]=a;return!1}function fb(c,a,b,d,e,f,g){b.bindings=b.bindings||[];d={kind:d,target:e,parts:f,literal:g,isCompound:1!==f.length};b.bindings.push(d);if(d.target&&"attribute"!=d.kind&&"text"!=d.kind&&!d.isCompound&&"{"===d.parts[0].mode){let {event:n,negate:p}=d.parts[0];d.listenerEvent=n||Fa(e)+"-changed";d.listenerNegate=p}b=a.nodeInfoList.length;for(g=0;g<d.parts.length;g++){var h=d.parts[g];h.compoundIndex=g;e=
c;f=a;var k=d,l=h,m=b;if(!l.literal)if("attribute"===k.kind&&"-"===k.target[0])console.warn("Cannot set attribute "+k.target+' because "-" is not a valid attribute starting character');else for(h=l.dependencies,k={index:m,binding:k,part:l,evaluator:e},l=0;l<h.length;l++)m=h[l],"string"==typeof m&&(m=Yb(m),m.wildcard=!0),e._addTemplatePropertyEffect(f,m.rootProperty,{fn:zd,info:k,trigger:m})}}function zd(c,a,b,d,e,f,g){g=g[e.index];var h=e.binding;let k=e.part;f&&k.source&&a.length>k.source.length&&
"property"==h.kind&&!h.isCompound&&g.__isPropertyEffectsClient&&g.__dataHasAccessor&&g.__dataHasAccessor[h.target]?(b=b[a],a=h.target+a.slice(k.source.length),g._setPendingPropertyOrPath(a,b,!1,!0)&&c._enqueueClient(g)):(a=e.evaluator._evaluateBinding(c,k,a,b,d,f),a!==va&&(h.isCompound&&(b=g.__dataCompoundStorage[h.target],b[k.compoundIndex]=a,a=b.join("")),"attribute"===h.kind||"textContent"!==h.target&&("value"!==h.target||"input"!==g.localName&&"textarea"!==g.localName)||(a=void 0==a?"":a),Ga&&
(a=Ga(a,h.target,h.kind,g)),"attribute"==h.kind?c._valueToNodeAttribute(g,a,h.target):(h=h.target,g.__isPropertyEffectsClient&&g.__dataHasAccessor&&g.__dataHasAccessor[h]?g[v.READ_ONLY]&&g[v.READ_ONLY][h]||g._setPendingProperty(h,a)&&c._enqueueClient(g):c._setUnmanagedPropertyToNode(g,h,a))))}function Ad(c,a,b){if(b.listenerEvent){let d=b.parts[0];c.addEventListener(b.listenerEvent,function(e){var f=b.target,g=d.source,h=d.negate;let k=e.detail,l=k&&k.path;l?(g+=l.slice(f.length),e=k&&k.value):e=
e.currentTarget[f];a[v.READ_ONLY]&&a[v.READ_ONLY][g]||!a._setPendingPropertyOrPath(g,h?!e:e,!0,!!l)||k&&k.queueProperty||a._invalidateProperties()})}}function Zb(c,a,b,d,e,f){f=a.static||f&&("object"!==typeof f||f[a.methodName]);e={methodName:a.methodName,args:a.args,methodInfo:e,dynamicFn:f};for(let g=0,h;g<a.args.length&&(h=a.args[g]);g++)h.literal||c._addPropertyEffect(h.rootProperty,b,{fn:d,info:e,trigger:h});f&&c._addPropertyEffect(a.methodName,b,{fn:d,info:e});return e}function eb(c,a,b,d,e){d=
c._methodHost||c;let f=d[e.methodName];if(f)return c=c._marshalArgs(e.args,a,b),c===va?va:f.apply(d,c);e.dynamicFn||console.warn("method `"+e.methodName+"` not defined")}function $b(c){let a="";for(let b=0;b<c.length;b++)a+=c[b].literal||"";return a}function gb(c){var a=c.match(/([^\s]+?)\(([\s\S]*)\)/);return a?(c={methodName:a[1],static:!0,args:Bd},a[2].trim()?(a=a[2].replace(/\\,/g,"\x26comma;").split(","),Cd(a,c)):c):null}function Cd(c,a){a.args=c.map(function(b){b=Yb(b);b.literal||(a.static=
!1);return b},this);return a}function Yb(c){c=c.trim().replace(/&comma;/g,",").replace(/\\(.)/g,"$1");let a={name:c,value:"",literal:!1},b=c[0];"-"===b&&(b=c[1]);"0"<=b&&"9">=b&&(b="#");switch(b){case "'":case '"':a.value=c.slice(1,-1);a.literal=!0;break;case "#":a.value=Number(c),a.literal=!0}a.literal||(a.rootProperty=W(c),a.structured=0<=c.indexOf("."),a.structured&&(a.wildcard=".*"==c.slice(-2),a.wildcard&&(a.name=c.slice(0,-2))));return a}function ac(c,a,b){c=D(c,b);void 0===c&&(c=a[b]);return c}
function bc(c,a,b,d){d={indexSplices:d};hb&&!c._overrideLegacyUndefined&&(a.splices=d);c.notifyPath(b+".splices",d);c.notifyPath(b+".length",a.length);hb&&!c._overrideLegacyUndefined&&(d.indexSplices=[])}function wa(c,a,b,d,e,f){bc(c,a,b,[{index:d,addedCount:e,removed:f,object:a,type:"splice"}])}function Dd(c){return c[0].toUpperCase()+c.substring(1)}function Ed(){ib=!1;const c=ia.length;for(let a=0;a<c;a++){const b=ia[a];if(b)try{b()}catch(d){setTimeout(()=>{throw d;})}}ia.splice(0,c);cc+=c}function Fd(){const c=
!!ja.size;ja.forEach(a=>{try{a.flush()}catch(b){setTimeout(()=>{throw b;})}});return c}function jb(c,a,b=c.getAttribute("dir")){a?c.setAttribute("dir",a):null!=b&&c.removeAttribute("dir")}function kb(c,a){return c.split(".").reduce((b,d)=>b?b[d]:void 0,a)}function dc(c){window.Vaadin&&window.Vaadin.templateRendererCallback?window.Vaadin.templateRendererCallback(c):c.querySelector("template")&&console.warn(`WARNING: <template> inside <${c.localName}> is no longer supported. Import @vaadin/polymer-legacy-adapter/template-renderer.js to enable compatibility.`)}
function ec(c,a){return a?a.closest(c)||ec(c,a.getRootNode().host):null}function lb(c){return c?new Set(c.split(" ")):new Set}function Ha(c){return c?[...c].join(" "):""}function Ia(c,a,b){const d=lb(c.getAttribute(a));d.add(b);c.setAttribute(a,Ha(d))}function mb(c,a,b){const d=lb(c.getAttribute(a));d.delete(b);0===d.size?c.removeAttribute(a):c.setAttribute(a,Ha(d))}function ka(c){return c.__cells||Array.from(c.querySelectorAll('[part~\x3d"cell"]:not([part~\x3d"details-cell"])'))}function E(c,a){[...c.children].forEach(a)}
function la(c,a){ka(c).forEach(a);c.__detailsCell&&a(c.__detailsCell)}function fc(c,a,b){let d=1;c.forEach(e=>{0===d%10&&(d+=1);e._order=b+d*a;d+=1})}function Ja(c,a,b){switch(typeof b){case "boolean":c.toggleAttribute(a,b);break;case "string":c.setAttribute(a,b);break;default:c.removeAttribute(a)}}function P(c,a,b){a||""===a?Ia(c,"part",b):mb(c,"part",b)}function Q(c,a,b){c.forEach(d=>{P(d,b,a)})}function ma(c,a){const b=ka(c);Object.entries(a).forEach(([d,e])=>{Ja(c,d,e);d=`${d}-row`;P(c,e,d);Q(b,
`${d}-cell`,e)})}function gc(c,a){const b=ka(c);Object.entries(a).forEach(([d,e])=>{var f=c.getAttribute(d);Ja(c,d,e);f&&(f=`${d}-${f}-row`,P(c,!1,f),Q(b,`${f}-cell`,!1));e&&(d=`${d}-${e}-row`,P(c,e,d),Q(b,`${d}-cell`,e))})}function Y(c,a,b,d,e){Ja(c,a,b);e&&P(c,!1,e);P(c,b,d||`${a}-cell`)}function Gd(){return hc(function(){return!0})}function Hd(){return Ka&&0<Object.keys(Ka).map(c=>Ka[c]).filter(c=>c.productionMode).length?!0:!1}function hc(c,a){if("function"===typeof c){var b=Id.exec(c.toString());
if(b)try{c=new Function(b[1])}catch(d){console.log("vaadin-development-mode-detector: uncommentAndRun() failed",d)}return c(a)}}function Jd(){}function La(c){if(null===c.offsetParent&&0===c.clientWidth&&0===c.clientHeight)return!0;{const a=c.style;"hidden"===a.visibility||"none"===a.display?c=!0:(c=window.getComputedStyle(c),c="hidden"===c.visibility||"none"===c.display?!0:!1)}return c}function na(c,a){return c.split(".").reduce((b,d)=>b[d],a)}function ic(c,a,b){if(0===b.length)return!1;let d=!0;
c.forEach(({path:e})=>{if(e&&-1!==e.indexOf(".")){var f=e.replace(/\.[^.]*$/u,"");void 0===na(f,b[0])&&(console.warn(`Path "${e}" used for ${a} does not exist in all of the items, ${a} is disabled.`),d=!1)}});return d}function Ma(c){return 0<=[void 0,null].indexOf(c)?"":isNaN(c)?c.toString():c}function jc(c,a){c=Ma(c);a=Ma(a);return c<a?-1:c>a?1:0}function Kd(c,a){return c.sort((b,d)=>a.map(e=>"asc"===e.direction?jc(na(e.path,b),na(e.path,d)):"desc"===e.direction?jc(na(e.path,d),na(e.path,b)):0).reduce((e,
f)=>0!==e?e:f,0))}function Ld(c,a){return c.filter(b=>a.every(d=>{const e=Ma(na(d.path,b));d=Ma(d.value).toString().toLowerCase();return e.toString().toLowerCase().includes(d)}))}function Z(c){var a=c.type;return-1<nb.indexOf(a)?"mousemove"===a?(a=void 0===c.buttons?1:c.buttons,c instanceof window.MouseEvent&&!Md&&(a=Nd[c.which]||0),!!(a&1)):0===(void 0===c.button?0:c.button):!1}function Od(c){if("click"===c.type){if(0===c.detail)return!0;var a=R(c);if(!a.nodeType||a.nodeType!==Node.ELEMENT_NODE)return!0;
a=a.getBoundingClientRect();const b=c.pageX;c=c.pageY;return!(b>=a.left&&b<=a.right&&c>=a.top&&c<=a.bottom)}return!1}function kc(c,a,b){c.movefn=a;c.upfn=b;document.addEventListener("mousemove",a);document.addEventListener("mouseup",b)}function oa(c){document.removeEventListener("mousemove",c.movefn);document.removeEventListener("mouseup",c.upfn);c.movefn=null;c.upfn=null}function R(c){const a=lc(c);return 0<a.length?a[0]:c.target}function Pd(c){const a=c.type;var b=c.currentTarget.__polymerGestures;
if(b&&(b=b[a])){if(!c.__polymerGesturesHandled&&(c.__polymerGesturesHandled={},a.startsWith("touch"))){var d=c.changedTouches[0];"touchstart"===a&&1===c.touches.length&&(M.touch.id=d.identifier);if(M.touch.id!==d.identifier)return;if(!mc&&("touchstart"===a||"touchmove"===a)){d=c.changedTouches[0];var e=c.type;if("touchstart"===e)M.touch.x=d.clientX,M.touch.y=d.clientY,M.touch.scrollDecided=!1;else if("touchmove"===e&&!M.touch.scrollDecided){M.touch.scrollDecided=!0;e="auto";var f=lc(c);for(let h=
0,k;h<f.length;h++)if(k=f[h],k.__polymerGesturesTouchAction){e=k.__polymerGesturesTouchAction;break}f=!1;var g=Math.abs(M.touch.x-d.clientX);d=Math.abs(M.touch.y-d.clientY);c.cancelable&&("none"===e?f=!0:"pan-x"===e?f=d>g:"pan-y"===e&&(f=g>d));f?c.preventDefault():Na("track")}}}d=c.__polymerGesturesHandled;if(!d.skip){for(let h=0,k;h<aa.length;h++)k=aa[h],b[k.name]&&!d[k.name]&&k.flow&&-1<k.flow.start.indexOf(c.type)&&k.reset&&k.reset();for(let h=0,k;h<aa.length;h++)k=aa[h],b[k.name]&&!d[k.name]&&
(d[k.name]=!0,k[a](c))}}}function xa(c,a,b){if(ob[a]){const g=ob[a],h=g.deps,k=g.name;let l=c.__polymerGestures;l||(c.__polymerGestures=l={});for(let m=0,n,p;m<h.length;m++)if(n=h[m],!(Qd&&-1<nb.indexOf(n))||"click"===n){(p=l[n])||(l[n]=p={_count:0});if(0===p._count){var d=c,e=d.addEventListener,f=n;nb.indexOf(n);e.call(d,f,Pd,void 0)}p[k]=(p[k]||0)+1;p._count=(p._count||0)+1}c.addEventListener(a,b);g.touchAction&&Rd(c,g.touchAction);return!0}return!1}function pb(c){aa.push(c);c.emits.forEach(a=>
{ob[a]=c})}function Rd(c,a){mc&&c instanceof HTMLElement&&I.run(()=>{c.style.touchAction=a});c.__polymerGesturesTouchAction=a}function qb(c,a,b){a=new Event(a,{bubbles:!0,cancelable:!0,composed:!0});a.detail=b;c.dispatchEvent(a);a.defaultPrevented&&(c=b.preventer||b.sourceEvent)&&c.preventDefault&&c.preventDefault()}function Na(c){a:{for(let a=0,b;a<aa.length;a++){b=aa[a];for(let d=0,e;d<b.emits.length;d++)if(e=b.emits[d],e===c){c=b;break a}}c=null}c.info&&(c.info.prevent=!0)}function ya(c,a,b,d){a&&
qb(a,c,{x:b.clientX,y:b.clientY,sourceEvent:b,preventer:d,prevent(e){return Na(e)}})}function nc(c,a,b){if(c.prevent)return!1;if(c.started)return!0;b=Math.abs(c.y-b);return 5<=Math.abs(c.x-a)||5<=b}function rb(c,a,b){if(a){var d=c.moves[c.moves.length-2],e=c.moves[c.moves.length-1],f=e.x-c.x,g=e.y-c.y,h=0;if(d){var k=e.x-d.x;h=e.y-d.y}qb(a,"track",{state:c.state,x:b.clientX,y:b.clientY,dx:f,dy:g,ddx:k,ddy:h,sourceEvent:b,hover(){var l=b.clientX,m=b.clientY;let n=document.elementFromPoint(l,m),p=n;
for(;p&&p.shadowRoot&&!window.ShadyDOM;){const q=p;p=p.shadowRoot.elementFromPoint(l,m);if(q===p)break;p&&(n=p)}return n}})}}function oc(c,a,b){const d=Math.abs(a.clientX-c.x),e=Math.abs(a.clientY-c.y),f=R(b||a);!f||Sd[f.localName]&&f.hasAttribute("disabled")||!(isNaN(d)||isNaN(e)||25>=d&&25>=e||Od(a))||c.prevent||qb(f,"tap",{x:a.clientX,y:a.clientY,sourceEvent:a,preventer:b})}function Oa(c,a,b=0){for(const d of c.subCaches){const e=d.parentCacheIndex;if(a<=e)break;else if(a<=e+d.flatSize)return Oa(d,
a-e-1,b+1);a-=d.flatSize}return{cache:c,item:c.items[a],index:a,page:Math.floor(a/c.pageSize),level:b}}function pc({getItemId:c},a,b,d=0,e=0){for(var f=0;f<a.items.length;f++){const g=a.items[f];if(g&&c(g)===c(b))return{cache:a,level:d,item:g,index:f,page:Math.floor(f/a.pageSize),subCache:a.getSubCache(f),flatIndex:e+a.getFlatIndex(f)}}for(const g of a.subCaches)if(f=e+a.getFlatIndex(g.parentCacheIndex),f=pc({getItemId:c},g,b,d+1,f+1))return f}function qc(c,[a,...b],d=0){Infinity===a&&(a=c.size-1);
const e=c.getFlatIndex(a);return(c=c.getSubCache(a))&&0<c.flatSize&&b.length?qc(c,b,d+e+1):d+e}function rc(c,a){if(!c||!a||c.length!==a.length)return!1;for(let b=0,d=c.length;b<d;b++)if(c[b]instanceof Array&&a[b]instanceof Array){if(!rc(c[b],a[b]))return!1}else if(c[b]!==a[b])return!1;return!0}function Pa(c){return c instanceof HTMLTableRowElement}function Qa(c){return c instanceof HTMLTableCellElement}function ba(c){return c.matches('[part~\x3d"details-cell"]')}function Td(c,a={}){const b=a.mode||
"polite";a=void 0===a.timeout?150:a.timeout;"alert"===b?(H.removeAttribute("aria-live"),H.removeAttribute("role"),Ra=w.debounce(Ra,J,()=>{H.setAttribute("role","alert")})):(Ra&&Ra.cancel(),H.removeAttribute("role"),H.setAttribute("aria-live",b));H.textContent="";setTimeout(()=>{H.textContent=c},a)}function sb(c){tb.has(c)||tb.set(c,new WeakMap);return tb.get(c)}function sc(c,a){if(c&&a){var b=sb(a);b.has(c)||(a=lb(c.getAttribute(a)),b.set(c,new Set(a)))}}function ub(c,a,b={newId:null,oldId:null,fromUser:!1}){if(c&&
a){var {newId:d,oldId:e,fromUser:f}=b;b=sb(a);var g=b.get(c);!f&&g?(e&&g.delete(e),d&&g.add(d)):(f&&(g?d||b.delete(c):sc(c,a),c&&c.removeAttribute(a)),mb(c,a,e),(b=d?d:Ha(g))&&Ia(c,a,b))}}function tc(c,a){const {scrollLeft:b}=c;return"rtl"!==a?b:c.scrollWidth-c.clientWidth+b}let uc;(uc=window).Vaadin||(uc.Vaadin={});let vc;(vc=window.Vaadin).featureFlags||(vc.featureFlags={});const L={};class Ud extends HTMLElement{static get is(){return"vaadin-lumo-styles"}}V(Ud);const Vd=c=>class extends c{static get properties(){return{_theme:{type:String,
readOnly:!0}}}static get observedAttributes(){return[...super.observedAttributes,"theme"]}attributeChangedCallback(a,b,d){super.attributeChangedCallback(a,b,d);"theme"===a&&this._set_theme(d)}},Mb=[],Ya=new Set,Za=new Set,vb=c=>class extends Vd(c){constructor(){super();Ya.add(new WeakRef(this))}static finalize(){super.finalize();this.is&&Za.add(this.is);if(!this.elementStyles){var a=this.prototype._template;if(a&&!Ib(this)){var b=this.getStylesForThis(),d=document.createElement("style");d.id="vaadin-themable-mixin-style";
d.textContent=Kb(b);a.content.appendChild(d)}}}static finalizeStyles(a){const b=this.getStylesForThis();return a?[...[a].flat(Infinity),...b]:b}static getStylesForThis(){const a=c.__themes||[];var b=Object.getPrototypeOf(this.prototype);b=(b?b.constructor.__themes:[])||[];this.__themes=[...a,...b,...nd(this.is)];const d=this.__themes.flatMap(e=>e.styles);return d.filter((e,f)=>f===d.lastIndexOf(e))}},Wd=(c,...a)=>{const b=document.createElement("style");b.id=c;b.textContent=a.map(d=>d.toString()).join("\n").replace(":host",
"html");document.head.insertAdjacentElement("afterbegin",b)},pa=(c,...a)=>{Wd(`lumo-${c}`,a)},Xd=x.i`
  :host {
    /* Base (background) */
    --lumo-base-color: #fff;

    /* Tint */
    --lumo-tint-5pct: hsla(0, 0%, 100%, 0.3);
    --lumo-tint-10pct: hsla(0, 0%, 100%, 0.37);
    --lumo-tint-20pct: hsla(0, 0%, 100%, 0.44);
    --lumo-tint-30pct: hsla(0, 0%, 100%, 0.5);
    --lumo-tint-40pct: hsla(0, 0%, 100%, 0.57);
    --lumo-tint-50pct: hsla(0, 0%, 100%, 0.64);
    --lumo-tint-60pct: hsla(0, 0%, 100%, 0.7);
    --lumo-tint-70pct: hsla(0, 0%, 100%, 0.77);
    --lumo-tint-80pct: hsla(0, 0%, 100%, 0.84);
    --lumo-tint-90pct: hsla(0, 0%, 100%, 0.9);
    --lumo-tint: #fff;

    /* Shade */
    --lumo-shade-5pct: hsla(214, 61%, 25%, 0.05);
    --lumo-shade-10pct: hsla(214, 57%, 24%, 0.1);
    --lumo-shade-20pct: hsla(214, 53%, 23%, 0.16);
    --lumo-shade-30pct: hsla(214, 50%, 22%, 0.26);
    --lumo-shade-40pct: hsla(214, 47%, 21%, 0.38);
    --lumo-shade-50pct: hsla(214, 45%, 20%, 0.52);
    --lumo-shade-60pct: hsla(214, 43%, 19%, 0.6);
    --lumo-shade-70pct: hsla(214, 42%, 18%, 0.69);
    --lumo-shade-80pct: hsla(214, 41%, 17%, 0.83);
    --lumo-shade-90pct: hsla(214, 40%, 16%, 0.94);
    --lumo-shade: hsl(214, 35%, 15%);

    /* Contrast */
    --lumo-contrast-5pct: var(--lumo-shade-5pct);
    --lumo-contrast-10pct: var(--lumo-shade-10pct);
    --lumo-contrast-20pct: var(--lumo-shade-20pct);
    --lumo-contrast-30pct: var(--lumo-shade-30pct);
    --lumo-contrast-40pct: var(--lumo-shade-40pct);
    --lumo-contrast-50pct: var(--lumo-shade-50pct);
    --lumo-contrast-60pct: var(--lumo-shade-60pct);
    --lumo-contrast-70pct: var(--lumo-shade-70pct);
    --lumo-contrast-80pct: var(--lumo-shade-80pct);
    --lumo-contrast-90pct: var(--lumo-shade-90pct);
    --lumo-contrast: var(--lumo-shade);

    /* Text */
    --lumo-header-text-color: var(--lumo-contrast);
    --lumo-body-text-color: var(--lumo-contrast-90pct);
    --lumo-secondary-text-color: var(--lumo-contrast-70pct);
    --lumo-tertiary-text-color: var(--lumo-contrast-50pct);
    --lumo-disabled-text-color: var(--lumo-contrast-30pct);

    /* Primary */
    --lumo-primary-color: hsl(214, 100%, 48%);
    --lumo-primary-color-50pct: hsla(214, 100%, 49%, 0.76);
    --lumo-primary-color-10pct: hsla(214, 100%, 60%, 0.13);
    --lumo-primary-text-color: hsl(214, 100%, 43%);
    --lumo-primary-contrast-color: #fff;

    /* Error */
    --lumo-error-color: hsl(3, 85%, 48%);
    --lumo-error-color-50pct: hsla(3, 85%, 49%, 0.5);
    --lumo-error-color-10pct: hsla(3, 85%, 49%, 0.1);
    --lumo-error-text-color: hsl(3, 89%, 42%);
    --lumo-error-contrast-color: #fff;

    /* Success */
    --lumo-success-color: hsl(145, 72%, 30%);
    --lumo-success-color-50pct: hsla(145, 72%, 31%, 0.5);
    --lumo-success-color-10pct: hsla(145, 72%, 31%, 0.1);
    --lumo-success-text-color: hsl(145, 85%, 25%);
    --lumo-success-contrast-color: #fff;

    /* Warning */
    --lumo-warning-color: hsl(48, 100%, 50%);
    --lumo-warning-color-10pct: hsla(48, 100%, 50%, 0.25);
    --lumo-warning-text-color: hsl(32, 100%, 30%);
    --lumo-warning-contrast-color: var(--lumo-shade-90pct);
  }

  /* forced-colors mode adjustments */
  @media (forced-colors: active) {
    html {
      --lumo-disabled-text-color: GrayText;
    }
  }
`;pa("color-props",Xd);const Yd=x.i`
  [theme~='dark'] {
    /* Base (background) */
    --lumo-base-color: hsl(214, 35%, 21%);

    /* Tint */
    --lumo-tint-5pct: hsla(214, 65%, 85%, 0.06);
    --lumo-tint-10pct: hsla(214, 60%, 80%, 0.14);
    --lumo-tint-20pct: hsla(214, 64%, 82%, 0.23);
    --lumo-tint-30pct: hsla(214, 69%, 84%, 0.32);
    --lumo-tint-40pct: hsla(214, 73%, 86%, 0.41);
    --lumo-tint-50pct: hsla(214, 78%, 88%, 0.5);
    --lumo-tint-60pct: hsla(214, 82%, 90%, 0.58);
    --lumo-tint-70pct: hsla(214, 87%, 92%, 0.69);
    --lumo-tint-80pct: hsla(214, 91%, 94%, 0.8);
    --lumo-tint-90pct: hsla(214, 96%, 96%, 0.9);
    --lumo-tint: hsl(214, 100%, 98%);

    /* Shade */
    --lumo-shade-5pct: hsla(214, 0%, 0%, 0.07);
    --lumo-shade-10pct: hsla(214, 4%, 2%, 0.15);
    --lumo-shade-20pct: hsla(214, 8%, 4%, 0.23);
    --lumo-shade-30pct: hsla(214, 12%, 6%, 0.32);
    --lumo-shade-40pct: hsla(214, 16%, 8%, 0.41);
    --lumo-shade-50pct: hsla(214, 20%, 10%, 0.5);
    --lumo-shade-60pct: hsla(214, 24%, 12%, 0.6);
    --lumo-shade-70pct: hsla(214, 28%, 13%, 0.7);
    --lumo-shade-80pct: hsla(214, 32%, 13%, 0.8);
    --lumo-shade-90pct: hsla(214, 33%, 13%, 0.9);
    --lumo-shade: hsl(214, 33%, 13%);

    /* Contrast */
    --lumo-contrast-5pct: var(--lumo-tint-5pct);
    --lumo-contrast-10pct: var(--lumo-tint-10pct);
    --lumo-contrast-20pct: var(--lumo-tint-20pct);
    --lumo-contrast-30pct: var(--lumo-tint-30pct);
    --lumo-contrast-40pct: var(--lumo-tint-40pct);
    --lumo-contrast-50pct: var(--lumo-tint-50pct);
    --lumo-contrast-60pct: var(--lumo-tint-60pct);
    --lumo-contrast-70pct: var(--lumo-tint-70pct);
    --lumo-contrast-80pct: var(--lumo-tint-80pct);
    --lumo-contrast-90pct: var(--lumo-tint-90pct);
    --lumo-contrast: var(--lumo-tint);

    /* Text */
    --lumo-header-text-color: var(--lumo-contrast);
    --lumo-body-text-color: var(--lumo-contrast-90pct);
    --lumo-secondary-text-color: var(--lumo-contrast-70pct);
    --lumo-tertiary-text-color: var(--lumo-contrast-50pct);
    --lumo-disabled-text-color: var(--lumo-contrast-30pct);

    /* Primary */
    --lumo-primary-color: hsl(214, 90%, 48%);
    --lumo-primary-color-50pct: hsla(214, 90%, 70%, 0.69);
    --lumo-primary-color-10pct: hsla(214, 90%, 55%, 0.13);
    --lumo-primary-text-color: hsl(214, 90%, 77%);
    --lumo-primary-contrast-color: #fff;

    /* Error */
    --lumo-error-color: hsl(3, 79%, 49%);
    --lumo-error-color-50pct: hsla(3, 75%, 62%, 0.5);
    --lumo-error-color-10pct: hsla(3, 75%, 62%, 0.14);
    --lumo-error-text-color: hsl(3, 100%, 80%);

    /* Success */
    --lumo-success-color: hsl(145, 72%, 30%);
    --lumo-success-color-50pct: hsla(145, 92%, 51%, 0.5);
    --lumo-success-color-10pct: hsla(145, 92%, 51%, 0.1);
    --lumo-success-text-color: hsl(145, 85%, 46%);

    /* Warning */
    --lumo-warning-color: hsl(43, 100%, 48%);
    --lumo-warning-color-10pct: hsla(40, 100%, 50%, 0.2);
    --lumo-warning-text-color: hsl(45, 100%, 60%);
    --lumo-warning-contrast-color: var(--lumo-shade-90pct);
  }

  html {
    color: var(--lumo-body-text-color);
    background-color: var(--lumo-base-color);
    color-scheme: light;
  }

  [theme~='dark'] {
    color: var(--lumo-body-text-color);
    background-color: var(--lumo-base-color);
    color-scheme: dark;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: var(--lumo-header-text-color);
  }

  a:where(:any-link) {
    color: var(--lumo-primary-text-color);
  }

  a:not(:any-link) {
    color: var(--lumo-disabled-text-color);
  }

  blockquote {
    color: var(--lumo-secondary-text-color);
  }

  code,
  pre {
    background-color: var(--lumo-contrast-10pct);
    border-radius: var(--lumo-border-radius-m);
  }
  pre code {
    background: transparent;
  }
`;O("",Yd,{moduleId:"lumo-color"});const Zd=x.i`
  @font-face {
    font-family: 'lumo-icons';
    src: url(data:application/font-woff;charset=utf-8;base64,d09GRgABAAAAABHAAAsAAAAAI6AAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABHU1VCAAABCAAAADsAAABUIIslek9TLzIAAAFEAAAAQwAAAFZAIUuNY21hcAAAAYgAAAD+AAADymne8hxnbHlmAAACiAAAC+gAABioIzlOlWhlYWQAAA5wAAAAMAAAADZa/6SsaGhlYQAADqAAAAAdAAAAJAbpA4BobXR4AAAOwAAAABAAAAC0q+AAAGxvY2EAAA7QAAAAXAAAAFyF7o1GbWF4cAAADywAAAAfAAAAIAFMAXBuYW1lAAAPTAAAATEAAAIuUUJZCHBvc3QAABCAAAABPQAAAgfdkltveJxjYGRgYOBiMGCwY2BycfMJYeDLSSzJY5BiYGGAAJA8MpsxJzM9kYEDxgPKsYBpDiBmg4gCACY7BUgAeJxjYGS+xDiBgZWBgamKaQ8DA0MPhGZ8wGDIyAQUZWBlZsAKAtJcUxgcXjG+0mEO+p/FEMUcxDANKMwIkgMABvgMMAB4nO3SV26EMABF0UsZpjG9d6Y3FpgF5StLYxMTP16WEUvHV1gGIQzQAJKgDFKIfojQ+A6rUb2e0KnXU77qPanWq/LzCXOkOVyn9RyHvWl4YkaTFu1wX5ecHn0GDBkxZsKUGXMWLFmxZsOWHXsOFBw5cebClRt3Hjx58dZ7RRn/I9cUF39Xpb691acRG2piOtUqNZ1P1TCdeJUZatNQW4baNtSO6U+ouoaam96u6hlq31AHhjo01JGhjg11YqhTQ50Z6txQF4a6NNSVoa4NdWOoW0PdGereUA+GWhjq0VBPhno21IuhXg31Zqh3Q30Y6tNQX4b6NtTSKH8BOIRpQQAAeJy1WH1sW9UVv+fG9vPz+7Bf/N6zHcd2/J04jbP6s0lap4kDpB9JWzUUCqxNgaHxpTI6hNhUNLVr17HSISb2D2iAJrWb6FTWahNQdQxRvmHamAR0qibE1E18CG3QaVNFvJ17n+3YIf1AiMQ679x77j3v3HPPPed3H7ER/OsYpw8TmQRIiuQJ8RZK+WjO1B3xaCzla21orY10a+OQ6aHTHtP0zB31mBs1GZ6RNU2uXc7oPL+xdRS9R9X1oK4fVfijdsBqvqF6vd1eLzPrYrYZ57WteF7bPDIc5+ZcJnta+S9i2Vfhs4MaMwZNQmO0Vv7gF/MZcNsCcJp4sJFSwYyAmRuFCmTBDRBUkwGqnlViyjmVBpLqaXhNpt0J5V1JOqMkuqn8WkMHvZX+iOlImiqkBiFVYDrCqINulmkwKb8ry2fkZBBn7FcTlk4ZdfpRZ9MOesLSAakKt0N3g4p2jAL8eIEOOqom/U0lgQRXUl8LtXM7HFkojUIpF0ErVBhcZC1vtyjtpsqr83a8RVcSH+ool8LgcIMjNohmVCACuDs506BdO6WIQeXjUsh1XKZGRNpp9piv3+Givoh00OU6KEV81HUHTLtN093Q+YGlE3wLHWRtMNy9XWqdLm2HKbaNsGzhu+41eswFOjE6WKSk2/1Wpt+qHeM6phbohmVmj3GvpdcVkiy9zbXfzHVqKuDB0IR2P6ZpF+D7dy6YC/9svGmBE5hKB9+X2+hh4iYRMkhGyTqyFc9APmeGQHf043tWQKHkizmwaY5AroTNVJzJDc2SFzUu92kOLsdmKu77vByb8/IjtxmhkMFISRBFISO4XMLJlj4XgGuRXtaHw2FLyHifdSOpisIhJjgkiPBAyJh7lfXTkhEadwk1mUngrOC6MazX7mASeEAPV1FyjEumBOaEDu4DP/ogRDKkiLEV1woVyMeLLKJCEM+FwdCwL4XLcRgdbfkhbzS8BNvXDKzNQiAWgOzagTXF1Eyq+Ci6/TPm/JrNY/59p1epKN4jQFGe0fx+LTMwNVCrAU2VSqnaKYzIiGmWe2Rvp9KDJhncrjLaFce8VCUbyQ1kB9lNfkJ+To6R58mfyd/Ip9ABXohDHqqwEW7A2Mij1ehntLu+h8xMtocjUJcYwoLdtYafv/1Vjy8vjLaLtBfOt3/B931Rexa24e5zstgnyqvZHs69zuhq3vFgRpQVJyN7FuE++RLSeW4xMi+t6Zeo5sIK6S5dlGVRD2hWnGoB3j7OV3lesvNLic8tOnLRSRfRdOna63VJp/1WbYs5dFZjy1AqpGICQEWKmNI+CZNoVTJ7pNop+IZkRrBHgnEmqr3TrEsfw1Gi8LqE+S1aV0SNNwXVVVvuUoU3ld6TLwmditIpvKTU50zSzWwO1h0rL8awnulwTXMYrGDT4aQ1fb4GPkyv5vMEh5Vec6yw0AMXnfcx1l/rfVZaKLDi0W4j/HfeyGZuHOf1IUGW1udizU2leXY0OmLpVDpVKJfKpZzPRKHgEBzpXAUKWYipoIeBdl3JfLZVBizEqWun1i4ZGFiyduq3DebayXsmJ+95gBG4+Urm1a2SdpKV57lP2wZyZqI+FAlfUtO+NCmgdWhMOS1gDY+jHWnBhwjBQLMEXxmLbx6t9JXTWDLtsSxgisfErqvQMbbBoywZmeyLeWe8OWNydFDxzMx4lMGRtX0xN3YFJkeW+O0bascGNwwObtjCCOzrzAVWjSwN2K9cpyn9o5cZOXMmkAuM85EbNHnJyHhfLLCnPhxJYw9eoIMkyC3l+4ZuY5ig7lW2oYUynDgg+Xrk+++Xe3zSgRYetnyuy+KbfjiB+GAAtZ8HHXmtijZfFFgrujhmOs2qkXvuSV6WqA1WLYqhPHOfsa26rklKFqbAGL2dOIlGurB6LWFVFd/KoBBaYTFYVBs93hZRFlrG5Ex4NVFIJguJVvqnBW2kNNvFGx90YUcSEvyZSMDeZjc0xYlEYy8+hHcWx9YrZOaPPyCGepP5Q34aXnGBr8d1QhSf4yjtiebZqNJfEYl4SY6dDRb8WSguLZW9ZQtBpoW4hX0QMyB2KmsYcOh8HMQxBn288oZ6BXV0GOq/ClKsC6T8g9X3OFKZNkJrYkOx2lEk+KNDy953+wGHXuGGzhGZ+uLK8FVrQkbtKBv+9EztU2sgTCNpvXMdJjqJ4tkdw+x00dPKkZ1QR254x7GQoFmvfakSnL3gCc5nREly2mN2pyTLMacMipNT7YInGU7JzlN2p9N+yinXTirOKEvPUafSWMNDmCf9pIQYaG19DSxKGqvAQ+xg60iabEm5MheUU2n+HxO4TDDbjnw6xxK8QzfhbHXq8pWVqanKysun9s6ztdt7sivGqruqYyuyPS6Hw9XehGt6q+l0dT0jvaFMZjiTuTHo7+vdtHJTb58/2ML+IxHt9/n9vv5owiWKrrbWD+sakKxhKoYzxF5f7y9INxki42QNuYrVFDPfvqxyY83xWNMV+ZxPSMWb62W+wPSCJwkDDl1WZOGW84nAEo4A7HjB/uWmOdayRFnKjazi668u/ajJlUd87aPk048Crlu4j1Oh9gxdL3Z1inNPIt2xvKNlsU4hn54Z5Y6YbTDu9hHOvkcFAb35fU6hNovKOrtQmcvbNV9/Ntfv5xf4atDWOOTX6CSHZ08xujhPs51+f9zvf1YLIGoPPKvxVh0TSLAXzzUBFiXs7GJVB7vH5/PAXznd4+vx4a95h3qI/oYIpIdMkA1kC7kVLS3GhWI5bwj1fIaVKG/Ei5gXWOjhtcJbzFthaMQrwIcIRj0ppvO6yV95icu9j/YPDNySWp7w+kOr95R1RfGpfVlDVhS/2geJ5Umv2mn0rkxBvzvgdisndJXaVF1X5z5jdHGe2n/QnYo8+b2uaMivhowgjYcLnVqnrEpQezsieyVZ6ooETbdJO6ip+cORLpes6BL82/qg8VHbo45B/vch/YQeJX28QvEANR3sQhxh+TcMCEd4l8BKF7uID7KM05tRYlIHHXY63YIi2fXQyj5XSBbcMeewKLpttkJ2Syz33YJfDdJdSYkqHbYb3VHRJgTV8c0TAy67YHeK7htwOKWax5co7Do8Pfh1tKdx1g5j9o6TZeQyMo27FuW3vbYsbY/Op3AG06DMKionRlpgHzCEeMmLU5opRrCyS670RzppZeW5p/iT3jL3lB4O63QS6dzzh8SAtOqwGJK3bv+lGJTWbr++471wsVKMRJCEK5H+cLg/Qp+IDsdqs7HhKD7hMXyyrD/Li8RjRqimHhI7HP2vSDZn9brplySb0L9dgpURSwmSiBFhilrwB8OA9gZ29NkRO/669parW9e7XZDxwvgRu+SE7zgl+xG5p/HtRqJ3cdwSZwsbwTA1WT3jEdyPN0sWxvDGy+xovIzHosnwc9LePf9tywun0fMkWaFYZbB4oovRq8VyKYUBkMVXqVhBHSylQ0wanvla3+rQ1XbR8ZzstYOo2Mf7vjk8ftcGDWxdSdXx0cAVveHg1TZFtEOn8ntBBFs11V++vuLUQ5qz+U6d/oUjpGIdNjOQhJXNqn5YCS1Yy5PofLGEs6Js2yOKe2yyOLxtaGjbt7cNIURCEDdWfaQ6lurtRYbePCuItv1iUNxvE4Vdw2zQ0LZhdv2fxjHp5uAmdlBpopHXoJGU8e6BRc0yi+PztkaHTRRrW1m2hcfFLlEUzzD+DGczjEVCg9jEQZhFcdAL2DjD+DPiSWQzjM2I89g5RXdxfECS+CIWy1hTGmFs6EIbkv/pbtkfU3aPrZ+4c2Lizn07qufym/L5TTdtyuU2/We3HPeDsjtb3bGPSSfW31aX3LQpX/d9sL7fWYpRJPBbCJavYjrFjj0rT2GWCZjf6Ytffr8beXl/HYeyGwJiIK8FLDHbfo65xGz7YCSRqCQSkbbHI5eUU5X4sjj+zrU9aHnRlEnrd7YGptd0x2Jf/RbH9PAiovadckSnEsJ661OgPFuH9B4O6e202vIN0h9xHXSJh1wRP5Vqv1uI6Wn9Gxmrwzqrii1gqhEscJanuAlGas+s2/uzvetgS72NpHZ6aHbZstmh/wPq1seEeJxjYGRgYADi31ySEvH8Nl8ZuJlfAEUYalQ3NCLo/6+ZpzLdAnI5GJhAogAiBgraeJxjYGRgYA76nwUkXzAAAfNUBkYGVKALAFb4A3EAAAB4nGNgYGBgfjG0MAAMzihlAAAAAABOAJoA6AEKASwBTgFwAZoBxAHuAhoCnALoBJoEvATWBPIFDgUqBXoF0AX+BkQGlga4BwgHagfiCGoIpAi8CVAJmAoQCiwKVgqQCtYLGAtOC4gL6AwuDFR4nGNgZGBg0GVMYRBlAAEmIOYCQgaG/2A+AwAYygG+AHicbZE9TsMwGIbf9A/RSggEYmHxAgtq+jN2ZGj3Dt3T1GlTOXHkuBW9AyfgEByCgTNwCA7BW/NJlVBtyd/jx+8XKwmAa3whwnFE6Ib1OBq44O6Pm6Qb4Rb5QbiNHh6FO/RD4S6eMRHu4RaaT4halzR3eBVu4Apvwk36d+EW+UO4jXt8Cnfov4W7WOBHuIen6MXsCtvPU1vWc73emcSdxIkW2tW5LdUoHp7kTJfaJV6v1PKg6v167H2mMmcLNbWl18ZYVTm71amPN95Xk8EgEx+ntoDBDgUs+siRspaoMef7rukNEriziXNuwS7Hmoe9wggxv+e55IzJMqQTeNYV00scuNbY8+YxrUfGfcaMZb/CNPQe04bT0lThbEuT0sfYhK6K/23Amf3Lx+H24hcj4GScAAAAeJxtjuduwzAMhH2NnTqOk+6993TfSZFY24giGZTVon36eiRFf5SAiO/A05HBWtBXEvxfGdYwQIgIQ6wjxggJxkgxwRQb2MQWtrGDXexhHwc4xBGOcYJTnOEcF7jEFa5xg1vc4R4PeMQTnvGCV2R4C1Khy9xkkkxNnPRC03s97pHLvKgTYXJNmbKfZom9o8POEffsq0Qw28+ltcPe2uHS2rGvRjPBmSwE1+GMtI6l0GSU4JEsSM4XgudpQx9sTRf3K9rAyUr0962UryKprZwPpM0jyda5uP2qrVBjxSLPCmGUplixrdpBSKqsI2oO4gF9Udq8TJVOzDSpcEHGR4vSeJdaVsSkMl26OqoKa6jttQ0rLb6a5l3YjO2QqV01YXLlNy2XDR0JlkXojbJTb/5GDX3V+kPviIPgB9AUks0AAAA=)
      format('woff');
    font-weight: normal;
    font-style: normal;
  }

  html {
    --lumo-icons-align-center: '\\ea01';
    --lumo-icons-align-left: '\\ea02';
    --lumo-icons-align-right: '\\ea03';
    --lumo-icons-angle-down: '\\ea04';
    --lumo-icons-angle-left: '\\ea05';
    --lumo-icons-angle-right: '\\ea06';
    --lumo-icons-angle-up: '\\ea07';
    --lumo-icons-arrow-down: '\\ea08';
    --lumo-icons-arrow-left: '\\ea09';
    --lumo-icons-arrow-right: '\\ea0a';
    --lumo-icons-arrow-up: '\\ea0b';
    --lumo-icons-bar-chart: '\\ea0c';
    --lumo-icons-bell: '\\ea0d';
    --lumo-icons-calendar: '\\ea0e';
    --lumo-icons-checkmark: '\\ea0f';
    --lumo-icons-chevron-down: '\\ea10';
    --lumo-icons-chevron-left: '\\ea11';
    --lumo-icons-chevron-right: '\\ea12';
    --lumo-icons-chevron-up: '\\ea13';
    --lumo-icons-clock: '\\ea14';
    --lumo-icons-cog: '\\ea15';
    --lumo-icons-cross: '\\ea16';
    --lumo-icons-download: '\\ea17';
    --lumo-icons-drag-handle: '\\ea18';
    --lumo-icons-dropdown: '\\ea19';
    --lumo-icons-edit: '\\ea1a';
    --lumo-icons-error: '\\ea1b';
    --lumo-icons-eye: '\\ea1c';
    --lumo-icons-eye-disabled: '\\ea1d';
    --lumo-icons-menu: '\\ea1e';
    --lumo-icons-minus: '\\ea1f';
    --lumo-icons-ordered-list: '\\ea20';
    --lumo-icons-phone: '\\ea21';
    --lumo-icons-photo: '\\ea22';
    --lumo-icons-play: '\\ea23';
    --lumo-icons-plus: '\\ea24';
    --lumo-icons-redo: '\\ea25';
    --lumo-icons-reload: '\\ea26';
    --lumo-icons-resize-handle: '\\ea27';
    --lumo-icons-search: '\\ea28';
    --lumo-icons-undo: '\\ea29';
    --lumo-icons-unordered-list: '\\ea2a';
    --lumo-icons-upload: '\\ea2b';
    --lumo-icons-user: '\\ea2c';
  }
`;pa("font-icons",Zd);const $d=x.i`
  :host {
    --lumo-size-xs: 1.625rem;
    --lumo-size-s: 1.875rem;
    --lumo-size-m: 2.25rem;
    --lumo-size-l: 2.75rem;
    --lumo-size-xl: 3.5rem;

    /* Icons */
    --lumo-icon-size-s: 1.25em;
    --lumo-icon-size-m: 1.5em;
    --lumo-icon-size-l: 2.25em;
    /* For backwards compatibility */
    --lumo-icon-size: var(--lumo-icon-size-m);
  }
`;pa("sizing-props",$d);const ae=x.i`
  :host {
    /* Square */
    --lumo-space-xs: 0.25rem;
    --lumo-space-s: 0.5rem;
    --lumo-space-m: 1rem;
    --lumo-space-l: 1.5rem;
    --lumo-space-xl: 2.5rem;

    /* Wide */
    --lumo-space-wide-xs: calc(var(--lumo-space-xs) / 2) var(--lumo-space-xs);
    --lumo-space-wide-s: calc(var(--lumo-space-s) / 2) var(--lumo-space-s);
    --lumo-space-wide-m: calc(var(--lumo-space-m) / 2) var(--lumo-space-m);
    --lumo-space-wide-l: calc(var(--lumo-space-l) / 2) var(--lumo-space-l);
    --lumo-space-wide-xl: calc(var(--lumo-space-xl) / 2) var(--lumo-space-xl);

    /* Tall */
    --lumo-space-tall-xs: var(--lumo-space-xs) calc(var(--lumo-space-xs) / 2);
    --lumo-space-tall-s: var(--lumo-space-s) calc(var(--lumo-space-s) / 2);
    --lumo-space-tall-m: var(--lumo-space-m) calc(var(--lumo-space-m) / 2);
    --lumo-space-tall-l: var(--lumo-space-l) calc(var(--lumo-space-l) / 2);
    --lumo-space-tall-xl: var(--lumo-space-xl) calc(var(--lumo-space-xl) / 2);
  }
`;pa("spacing-props",ae);const be=x.i`
  :host {
    /* Border radius */
    --lumo-border-radius-s: 0.25em; /* Checkbox, badge, date-picker year indicator, etc */
    --lumo-border-radius-m: var(--lumo-border-radius, 0.25em); /* Button, text field, menu overlay, etc */
    --lumo-border-radius-l: 0.5em; /* Dialog, notification, etc */

    /* Shadow */
    --lumo-box-shadow-xs: 0 1px 4px -1px var(--lumo-shade-50pct);
    --lumo-box-shadow-s: 0 2px 4px -1px var(--lumo-shade-20pct), 0 3px 12px -1px var(--lumo-shade-30pct);
    --lumo-box-shadow-m: 0 2px 6px -1px var(--lumo-shade-20pct), 0 8px 24px -4px var(--lumo-shade-40pct);
    --lumo-box-shadow-l: 0 3px 18px -2px var(--lumo-shade-20pct), 0 12px 48px -6px var(--lumo-shade-40pct);
    --lumo-box-shadow-xl: 0 4px 24px -3px var(--lumo-shade-20pct), 0 18px 64px -8px var(--lumo-shade-40pct);

    /* Clickable element cursor */
    --lumo-clickable-cursor: default;
  }
`;x.i`
  html {
    /* Button */
    --vaadin-button-background: var(--lumo-contrast-5pct);
    --vaadin-button-border: none;
    --vaadin-button-border-radius: var(--lumo-border-radius-m);
    --vaadin-button-font-size: var(--lumo-font-size-m);
    --vaadin-button-font-weight: 500;
    --vaadin-button-height: var(--lumo-size-m);
    --vaadin-button-margin: var(--lumo-space-xs) 0;
    --vaadin-button-min-width: calc(var(--vaadin-button-height) * 2);
    --vaadin-button-padding: 0 calc(var(--vaadin-button-height) / 3 + var(--lumo-border-radius-m) / 2);
    --vaadin-button-text-color: var(--lumo-primary-text-color);
    --vaadin-button-primary-background: var(--lumo-primary-color);
    --vaadin-button-primary-border: none;
    --vaadin-button-primary-font-weight: 600;
    --vaadin-button-primary-text-color: var(--lumo-primary-contrast-color);
    --vaadin-button-tertiary-background: transparent !important;
    --vaadin-button-tertiary-text-color: var(--lumo-primary-text-color);
    --vaadin-button-tertiary-font-weight: 500;
    --vaadin-button-tertiary-padding: 0 calc(var(--vaadin-button-height) / 6);
    /* Checkbox */
    --vaadin-checkbox-background: var(--lumo-contrast-20pct);
    --vaadin-checkbox-background-hover: var(--lumo-contrast-30pct);
    --vaadin-checkbox-border-radius: var(--lumo-border-radius-s);
    --vaadin-checkbox-checkmark-char: var(--lumo-icons-checkmark);
    --vaadin-checkbox-checkmark-char-indeterminate: '';
    --vaadin-checkbox-checkmark-color: var(--lumo-primary-contrast-color);
    --vaadin-checkbox-checkmark-size: calc(var(--vaadin-checkbox-size) + 2px);
    --vaadin-checkbox-label-color: var(--lumo-body-text-color);
    --vaadin-checkbox-label-font-size: var(--lumo-font-size-m);
    --vaadin-checkbox-label-padding: var(--lumo-space-xs) var(--lumo-space-s) var(--lumo-space-xs) var(--lumo-space-xs);
    --vaadin-checkbox-size: calc(var(--lumo-size-m) / 2);
    --vaadin-checkbox-disabled-checkmark-color: var(--lumo-contrast-30pct);
    --vaadin-checkbox-disabled-background: var(--lumo-contrast-10pct);
    /* Radio button */
    --vaadin-radio-button-background: var(--lumo-contrast-20pct);
    --vaadin-radio-button-background-hover: var(--lumo-contrast-30pct);
    --vaadin-radio-button-dot-color: var(--lumo-primary-contrast-color);
    --vaadin-radio-button-dot-size: 3px;
    --vaadin-radio-button-label-color: var(--lumo-body-text-color);
    --vaadin-radio-button-label-font-size: var(--lumo-font-size-m);
    --vaadin-radio-button-label-padding: var(--lumo-space-xs) var(--lumo-space-s) var(--lumo-space-xs)
      var(--lumo-space-xs);
    --vaadin-radio-button-size: calc(var(--lumo-size-m) / 2);
    --vaadin-radio-button-disabled-background: var(--lumo-contrast-10pct);
    --vaadin-radio-button-disabled-dot-color: var(--lumo-contrast-30pct);
    --vaadin-selection-color: var(--lumo-primary-color);
    --vaadin-selection-color-text: var(--lumo-primary-text-color);
    --vaadin-input-field-border-radius: var(--lumo-border-radius-m);
    --vaadin-focus-ring-color: var(--lumo-primary-color-50pct);
    --vaadin-focus-ring-width: 2px;
    /* Label */
    --vaadin-input-field-label-color: var(--lumo-secondary-text-color);
    --vaadin-input-field-focused-label-color: var(--lumo-primary-text-color);
    --vaadin-input-field-hovered-label-color: var(--lumo-body-text-color);
    --vaadin-input-field-label-font-size: var(--lumo-font-size-s);
    --vaadin-input-field-label-font-weight: 500;
    /* Helper */
    --vaadin-input-field-helper-color: var(--lumo-secondary-text-color);
    --vaadin-input-field-helper-font-size: var(--lumo-font-size-xs);
    --vaadin-input-field-helper-font-weight: 400;
    --vaadin-input-field-helper-spacing: 0.4em;
    /* Error message */
    --vaadin-input-field-error-color: var(--lumo-error-text-color);
    --vaadin-input-field-error-font-size: var(--lumo-font-size-xs);
    --vaadin-input-field-error-font-weight: 400;
    /* Input field */
    --vaadin-input-field-background: var(--lumo-contrast-10pct);
    --vaadin-input-field-icon-color: var(--lumo-contrast-60pct);
    --vaadin-input-field-icon-size: var(--lumo-icon-size-m);
    --vaadin-input-field-invalid-background: var(--lumo-error-color-10pct);
    --vaadin-input-field-invalid-hover-highlight: var(--lumo-error-color-50pct);
    --vaadin-input-field-disabled-background: var(--lumo-contrast-5pct);
    --vaadin-input-field-disabled-value-color: var(--lumo-disabled-text-color);
    --vaadin-input-field-height: var(--lumo-size-m);
    --vaadin-input-field-hover-highlight: var(--lumo-contrast-50pct);
    --vaadin-input-field-placeholder-color: var(--lumo-secondary-text-color);
    --vaadin-input-field-readonly-border: 1px dashed var(--lumo-contrast-30pct);
    --vaadin-input-field-value-color: var(--lumo-body-text-color);
    --vaadin-input-field-value-font-size: var(--lumo-font-size-m);
    --vaadin-input-field-value-font-weight: 500;
  }
`;pa("style-props",be);const ce=x.i`
  :host {
    /* prettier-ignore */
    --lumo-font-family: -apple-system, BlinkMacSystemFont, 'Roboto', 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';

    /* Font sizes */
    --lumo-font-size-xxs: 0.75rem;
    --lumo-font-size-xs: 0.8125rem;
    --lumo-font-size-s: 0.875rem;
    --lumo-font-size-m: 1rem;
    --lumo-font-size-l: 1.125rem;
    --lumo-font-size-xl: 1.375rem;
    --lumo-font-size-xxl: 1.75rem;
    --lumo-font-size-xxxl: 2.5rem;

    /* Line heights */
    --lumo-line-height-xs: 1.25;
    --lumo-line-height-s: 1.375;
    --lumo-line-height-m: 1.625;
  }
`,de=x.i`
  body,
  :host {
    font-family: var(--lumo-font-family);
    font-size: var(--lumo-font-size-m);
    line-height: var(--lumo-line-height-m);
    -webkit-text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  small,
  [theme~='font-size-s'] {
    font-size: var(--lumo-font-size-s);
    line-height: var(--lumo-line-height-s);
  }

  [theme~='font-size-xs'] {
    font-size: var(--lumo-font-size-xs);
    line-height: var(--lumo-line-height-xs);
  }

  :where(h1, h2, h3, h4, h5, h6) {
    font-weight: 600;
    line-height: var(--lumo-line-height-xs);
    margin-block: 0;
  }

  :where(h1) {
    font-size: var(--lumo-font-size-xxxl);
  }

  :where(h2) {
    font-size: var(--lumo-font-size-xxl);
  }

  :where(h3) {
    font-size: var(--lumo-font-size-xl);
  }

  :where(h4) {
    font-size: var(--lumo-font-size-l);
  }

  :where(h5) {
    font-size: var(--lumo-font-size-m);
  }

  :where(h6) {
    font-size: var(--lumo-font-size-xs);
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  p,
  blockquote {
    margin-top: 0.5em;
    margin-bottom: 0.75em;
  }

  a {
    text-decoration: none;
  }

  a:where(:any-link):hover {
    text-decoration: underline;
  }

  hr {
    display: block;
    align-self: stretch;
    height: 1px;
    border: 0;
    padding: 0;
    margin: var(--lumo-space-s) calc(var(--lumo-border-radius-m) / 2);
    background-color: var(--lumo-contrast-10pct);
  }

  blockquote {
    border-left: 2px solid var(--lumo-contrast-30pct);
  }

  b,
  strong {
    font-weight: 600;
  }

  /* RTL specific styles */
  blockquote[dir='rtl'] {
    border-left: none;
    border-right: 2px solid var(--lumo-contrast-30pct);
  }
`;O("",de,{moduleId:"lumo-typography"});pa("typography-props",ce);O("vaadin-grid",x.i`
    :host {
      font-family: var(--lumo-font-family);
      font-size: var(--lumo-font-size-m);
      line-height: var(--lumo-line-height-s);
      color: var(--lumo-body-text-color);
      background-color: var(--lumo-base-color);
      box-sizing: border-box;
      -webkit-text-size-adjust: 100%;
      -webkit-tap-highlight-color: transparent;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      --_focus-ring-color: var(--vaadin-focus-ring-color, var(--lumo-primary-color-50pct));
      --_focus-ring-width: var(--vaadin-focus-ring-width, 2px);
      /* For internal use only */
      --_lumo-grid-border-color: var(--lumo-contrast-20pct);
      --_lumo-grid-secondary-border-color: var(--lumo-contrast-10pct);
      --_lumo-grid-border-width: 1px;
      --_lumo-grid-selected-row-color: var(--lumo-primary-color-10pct);
    }

    /* No (outer) border */

    :host(:not([theme~='no-border'])) {
      border: var(--_lumo-grid-border-width) solid var(--_lumo-grid-border-color);
    }

    :host([disabled]) {
      opacity: 0.7;
    }

    /* Cell styles */

    [part~='cell'] {
      min-height: var(--lumo-size-m);
      background-color: var(--vaadin-grid-cell-background, var(--lumo-base-color));
      cursor: default;
      --_cell-padding: var(--vaadin-grid-cell-padding, var(--_cell-default-padding));
      --_cell-default-padding: var(--lumo-space-xs) var(--lumo-space-m);
    }

    [part~='cell'] ::slotted(vaadin-grid-cell-content) {
      cursor: inherit;
      padding: var(--_cell-padding);
    }

    /* Apply row borders by default and introduce the "no-row-borders" variant */
    :host(:not([theme~='no-row-borders'])) [part~='cell']:not([part~='details-cell']) {
      border-top: var(--_lumo-grid-border-width) solid var(--_lumo-grid-secondary-border-color);
    }

    /* Hide first body row top border */
    :host(:not([theme~='no-row-borders'])) [part~='first-row'] [part~='cell']:not([part~='details-cell']) {
      border-top: 0;
      min-height: calc(var(--lumo-size-m) - var(--_lumo-grid-border-width));
    }

    /* Focus-ring */

    [part~='row'] {
      position: relative;
    }

    [part~='row']:focus,
    [part~='focused-cell']:focus {
      outline: none;
    }

    :host([navigating]) [part~='row']:focus::before,
    :host([navigating]) [part~='focused-cell']:focus::before {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      box-shadow: inset 0 0 0 var(--_focus-ring-width) var(--_focus-ring-color);
    }

    :host([navigating]) [part~='row']:focus::before {
      transform: translateX(calc(-1 * var(--_grid-horizontal-scroll-position)));
      z-index: 3;
    }

    /* Empty state */
    [part~='empty-state'] {
      padding: var(--lumo-space-m);
      color: var(--lumo-secondary-text-color);
    }

    /* Drag and Drop styles */
    :host([dragover])::after {
      content: '';
      position: absolute;
      z-index: 100;
      inset: 0;
      pointer-events: none;
      box-shadow: inset 0 0 0 var(--_focus-ring-width) var(--_focus-ring-color);
    }

    [part~='row'][dragover] {
      z-index: 100 !important;
    }

    [part~='row'][dragover] [part~='cell'] {
      overflow: visible;
    }

    [part~='row'][dragover] [part~='cell']::after {
      content: '';
      position: absolute;
      inset: 0;
      height: calc(var(--_lumo-grid-border-width) + 2px);
      pointer-events: none;
      background: var(--lumo-primary-color-50pct);
    }

    [part~='row'][dragover] [part~='cell'][last-frozen]::after {
      right: -1px;
    }

    :host([theme~='no-row-borders']) [dragover] [part~='cell']::after {
      height: 2px;
    }

    [part~='row'][dragover='below'] [part~='cell']::after {
      top: 100%;
      bottom: auto;
      margin-top: -1px;
    }

    :host([all-rows-visible]) [part~='last-row'][dragover='below'] [part~='cell']::after {
      height: 1px;
    }

    [part~='row'][dragover='above'] [part~='cell']::after {
      top: auto;
      bottom: 100%;
      margin-bottom: -1px;
    }

    [part~='row'][details-opened][dragover='below'] [part~='cell']:not([part~='details-cell'])::after,
    [part~='row'][details-opened][dragover='above'] [part~='details-cell']::after {
      display: none;
    }

    [part~='row'][dragover][dragover='on-top'] [part~='cell']::after {
      height: 100%;
      opacity: 0.5;
    }

    [part~='row'][dragstart] [part~='cell'] {
      border: none !important;
      box-shadow: none !important;
    }

    [part~='row'][dragstart] [part~='cell'][last-column] {
      border-radius: 0 var(--lumo-border-radius-s) var(--lumo-border-radius-s) 0;
    }

    [part~='row'][dragstart] [part~='cell'][first-column] {
      border-radius: var(--lumo-border-radius-s) 0 0 var(--lumo-border-radius-s);
    }

    #scroller [part~='row'][dragstart]:not([dragstart=''])::after {
      display: block;
      position: absolute;
      left: var(--_grid-drag-start-x);
      top: var(--_grid-drag-start-y);
      z-index: 100;
      content: attr(dragstart);
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      padding: calc(var(--lumo-space-xs) * 0.8);
      color: var(--lumo-error-contrast-color);
      background-color: var(--lumo-error-color);
      border-radius: var(--lumo-border-radius-m);
      font-family: var(--lumo-font-family);
      font-size: var(--lumo-font-size-xxs);
      line-height: 1;
      font-weight: 500;
      text-transform: initial;
      letter-spacing: initial;
      min-width: calc(var(--lumo-size-s) * 0.7);
      text-align: center;
    }

    /* Headers and footers */

    [part~='header-cell'],
    [part~='footer-cell'],
    [part~='reorder-ghost'] {
      font-size: var(--lumo-font-size-s);
      font-weight: 500;
    }

    [part~='footer-cell'] {
      font-weight: 400;
    }

    [part~='row']:only-child [part~='header-cell'] {
      min-height: var(--lumo-size-xl);
    }

    /* Header borders */

    /* Hide first header row top border */
    :host(:not([theme~='no-row-borders'])) [part~='row']:first-child [part~='header-cell'] {
      border-top: 0;
    }

    /* Hide header row top border if previous row is hidden */
    [part~='row'][hidden] + [part~='row'] [part~='header-cell'] {
      border-top: 0;
    }

    [part~='row']:last-child [part~='header-cell'] {
      border-bottom: var(--_lumo-grid-border-width) solid transparent;
    }

    :host(:not([theme~='no-row-borders'])) [part~='row']:last-child [part~='header-cell'] {
      border-bottom-color: var(--_lumo-grid-secondary-border-color);
    }

    /* Overflow uses a stronger border color */
    :host([overflow~='top']) [part~='row']:last-child [part~='header-cell'] {
      border-bottom-color: var(--_lumo-grid-border-color);
    }

    /* Footer borders */

    [part~='row']:first-child [part~='footer-cell'] {
      border-top: var(--_lumo-grid-border-width) solid transparent;
    }

    :host(:not([theme~='no-row-borders'])) [part~='row']:first-child [part~='footer-cell'] {
      border-top-color: var(--_lumo-grid-secondary-border-color);
    }

    /* Overflow uses a stronger border color */
    :host([overflow~='bottom']) [part~='row']:first-child [part~='footer-cell'] {
      border-top-color: var(--_lumo-grid-border-color);
    }

    /* Column reordering */

    :host([reordering]) [part~='cell'] {
      background: linear-gradient(var(--lumo-shade-20pct), var(--lumo-shade-20pct)) var(--lumo-base-color);
    }

    :host([reordering]) [part~='cell'][reorder-status='allowed'] {
      background: var(--lumo-base-color);
    }

    :host([reordering]) [part~='cell'][reorder-status='dragging'] {
      background: linear-gradient(var(--lumo-contrast-5pct), var(--lumo-contrast-5pct)) var(--lumo-base-color);
    }

    [part~='reorder-ghost'] {
      opacity: 0.85;
      box-shadow: var(--lumo-box-shadow-s);
      /* TODO Use the same styles as for the cell element (reorder-ghost copies styles from the cell element) */
      padding: var(--lumo-space-s) var(--lumo-space-m) !important;
    }

    /* Column resizing */

    [part='resize-handle'] {
      --_resize-handle-width: 3px;
      width: var(--_resize-handle-width);
      background-color: var(--lumo-primary-color-50pct);
      opacity: 0;
      transition: opacity 0.2s;
    }

    [part='resize-handle']::before {
      transform: translateX(calc(-50% + var(--_resize-handle-width) / 2));
      width: var(--lumo-size-s);
    }

    :host(:not([reordering])) *:not([column-resizing]) [part~='cell']:hover [part='resize-handle'],
    [part='resize-handle']:active {
      opacity: 1;
      transition-delay: 0.15s;
    }

    /* Column borders */

    :host([theme~='column-borders']) [part~='cell']:not([last-column]):not([part~='details-cell']) {
      border-right: var(--_lumo-grid-border-width) solid var(--_lumo-grid-secondary-border-color);
    }

    /* Frozen columns */

    [last-frozen] {
      border-right: var(--_lumo-grid-border-width) solid transparent;
      overflow: hidden;
    }

    :host([overflow~='start']) [part~='cell'][last-frozen]:not([part~='details-cell']) {
      border-right-color: var(--_lumo-grid-border-color);
    }

    [first-frozen-to-end] {
      border-left: var(--_lumo-grid-border-width) solid transparent;
    }

    :host([overflow~='end']) [part~='cell'][first-frozen-to-end]:not([part~='details-cell']) {
      border-left-color: var(--_lumo-grid-border-color);
    }

    /* Row stripes */

    :host([theme~='row-stripes']) [part~='even-row'] [part~='body-cell'],
    :host([theme~='row-stripes']) [part~='even-row'] [part~='details-cell'] {
      background-image: linear-gradient(var(--lumo-contrast-5pct), var(--lumo-contrast-5pct));
      background-repeat: repeat-x;
    }

    /* Selected row */

    /* Raise the selected rows above unselected rows (so that box-shadow can cover unselected rows) */
    :host(:not([reordering])) [part~='row'][selected] {
      z-index: 1;
    }

    :host(:not([reordering])) [part~='row'][selected] [part~='body-cell']:not([part~='details-cell']) {
      background-image: linear-gradient(var(--_lumo-grid-selected-row-color), var(--_lumo-grid-selected-row-color));
      background-repeat: repeat;
    }

    /* Cover the border of an unselected row */
    :host(:not([theme~='no-row-borders'])) [part~='row'][selected] [part~='cell']:not([part~='details-cell']) {
      box-shadow: 0 var(--_lumo-grid-border-width) 0 0 var(--_lumo-grid-selected-row-color);
    }

    /* Compact */

    :host([theme~='compact']) [part~='row']:only-child [part~='header-cell'] {
      min-height: var(--lumo-size-m);
    }

    :host([theme~='compact']) [part~='cell'] {
      min-height: var(--lumo-size-s);
      --_cell-default-padding: var(--lumo-space-xs) var(--lumo-space-s);
    }

    :host([theme~='compact']) [part~='first-row'] [part~='cell']:not([part~='details-cell']) {
      min-height: calc(var(--lumo-size-s) - var(--_lumo-grid-border-width));
    }

    :host([theme~='compact']) [part~='empty-state'] {
      padding: var(--lumo-space-s);
    }

    /* Wrap cell contents */

    :host([theme~='wrap-cell-content']) [part~='cell'] ::slotted(vaadin-grid-cell-content) {
      white-space: normal;
    }

    /* RTL specific styles */

    :host([dir='rtl']) [part~='row'][dragstart] [part~='cell'][last-column] {
      border-radius: var(--lumo-border-radius-s) 0 0 var(--lumo-border-radius-s);
    }

    :host([dir='rtl']) [part~='row'][dragstart] [part~='cell'][first-column] {
      border-radius: 0 var(--lumo-border-radius-s) var(--lumo-border-radius-s) 0;
    }

    :host([dir='rtl'][theme~='column-borders']) [part~='cell']:not([last-column]):not([part~='details-cell']) {
      border-right: none;
      border-left: var(--_lumo-grid-border-width) solid var(--_lumo-grid-secondary-border-color);
    }

    :host([dir='rtl']) [last-frozen] {
      border-right: none;
      border-left: var(--_lumo-grid-border-width) solid transparent;
    }

    :host([dir='rtl']) [first-frozen-to-end] {
      border-left: none;
      border-right: var(--_lumo-grid-border-width) solid transparent;
    }

    :host([dir='rtl'][overflow~='start']) [part~='cell'][last-frozen]:not([part~='details-cell']) {
      border-left-color: var(--_lumo-grid-border-color);
    }

    :host([dir='rtl'][overflow~='end']) [part~='cell'][first-frozen-to-end]:not([part~='details-cell']) {
      border-right-color: var(--_lumo-grid-border-color);
    }
  `,{moduleId:"lumo-grid"});window.JSCompiler_renameProperty=function(c,a){return c};let pd=/(url\()([^)]*)(\))/g,od=/(^\/[^\/])|(^#)|(^[\w-\d]*:)/,Da,G;const ee=!window.ShadyDOM||!window.ShadyDOM.inUse;!(window.ShadyCSS&&!window.ShadyCSS.nativeCss);const fe=ee&&"adoptedStyleSheets"in Document.prototype&&"replaceSync"in CSSStyleSheet.prototype&&(()=>{try{const c=new CSSStyleSheet;c.replaceSync("");const a=document.createElement("div");a.attachShadow({mode:"open"});a.shadowRoot.adoptedStyleSheets=
[c];return a.shadowRoot.adoptedStyleSheets[0]===c}catch(c){return!1}})();let ge=window.Polymer&&window.Polymer.rootPath||bb(document.baseURI||window.location.href),Ga=window.Polymer&&window.Polymer.sanitizeDOMValue||void 0;window.Polymer&&window.Polymer.setPassiveTouchGestures||!1;let wb=window.Polymer&&window.Polymer.strictTemplatePolicy||!1,he=window.Polymer&&window.Polymer.allowTemplateFromDomModule||!1,ie=window.Polymer&&window.Polymer.legacyOptimizations||!1,je=window.Polymer&&window.Polymer.legacyWarnings||
!1,ke=window.Polymer&&window.Polymer.syncInitialRender||!1,hb=window.Polymer&&window.Polymer.legacyUndefined||!1,le=window.Polymer&&window.Polymer.orderedComputed||!1,wc=window.Polymer&&window.Polymer.removeNestedTemplates||!1,me=window.Polymer&&window.Polymer.fastDomIf||!1;window.Polymer&&window.Polymer.suppressTemplateNotifications||!1;window.Polymer&&window.Polymer.legacyNoObservedAttributes||!1;let ne=window.Polymer&&window.Polymer.useAdoptedStyleSheetsWithBuiltCSS||!1,oe=0;const z=function(c){let a=
c.__mixinApplications;a||(a=new WeakMap,c.__mixinApplications=a);let b=oe++;return function(d){let e=d.__mixinSet;if(e&&e[b])return d;let f=a,g=f.get(d);g||(g=c(d),f.set(d,g),d=Object.create(g.__mixinSet||e||null),d[b]=!0,g.__mixinSet=d);return g}};let za={},Sa={};class ha extends HTMLElement{static get observedAttributes(){return["id"]}static import(c,a){return c?(c=za[c]||Sa[c.toLowerCase()])&&a?c.querySelector(a):c:null}attributeChangedCallback(c,a,b,d){a!==b&&this.register()}get assetpath(){if(!this.__assetpath){var c=
window.HTMLImports&&HTMLImports.importForElement?HTMLImports.importForElement(this)||document:this.ownerDocument;c=ra(this.getAttribute("assetpath")||"",c.baseURI);this.__assetpath=bb(c)}return this.__assetpath}register(c){if(c=c||this.id){if(wb&&void 0!==(za[c]||Sa[c.toLowerCase()]))throw za[c]=Sa[c.toLowerCase()]=null,Error(`strictTemplatePolicy: dom-module ${c} re-registered`);this.id=c;za[c]=Sa[c.toLowerCase()]=this;this.querySelector("style")&&console.warn("dom-module %s has style outside template",
this.id)}}}ha.prototype.modules=za;customElements.define("dom-module",ha);const X=window.ShadyDOM&&window.ShadyDOM.noPatch&&window.ShadyDOM.wrap?window.ShadyDOM.wrap:window.ShadyDOM?c=>ShadyDOM.patch(c):c=>c,Ea={},sd=/-[a-z]/g,td=/([A-Z])/g;let pe=0,xc=0,qa=[],qe=0,xb=!1,yc=document.createTextNode("");(new window.MutationObserver(function(){xb=!1;const c=qa.length;for(let a=0;a<c;a++){let b=qa[a];if(b)try{b()}catch(d){setTimeout(()=>{throw d;})}}qa.splice(0,c);xc+=c})).observe(yc,{characterData:!0});
const re={run(c){xb||(xb=!0,yc.textContent=qe++);qa.push(c);return pe++},cancel(c){const a=c-xc;if(0<=a){if(!qa[a])throw Error("invalid async handle: "+c);qa[a]=null}}},zc=z(c=>{class a extends c{static createProperties(b){const d=this.prototype;for(let e in b)e in d||d._createPropertyAccessor(e)}static attributeNameForProperty(b){return b.toLowerCase()}static typeForProperty(b){}_createPropertyAccessor(b,d){this._addPropertyToAttributeMap(b);this.hasOwnProperty("__dataHasAccessor")||(this.__dataHasAccessor=
Object.assign({},this.__dataHasAccessor));this.__dataHasAccessor[b]||(this.__dataHasAccessor[b]=!0,this._definePropertyAccessor(b,d))}_addPropertyToAttributeMap(b){this.hasOwnProperty("__dataAttributes")||(this.__dataAttributes=Object.assign({},this.__dataAttributes));let d=this.__dataAttributes[b];d||(d=this.constructor.attributeNameForProperty(b),this.__dataAttributes[d]=b);return d}_definePropertyAccessor(b,d){Object.defineProperty(this,b,{get(){return this.__data[b]},set:d?function(){}:function(e){this._setPendingProperty(b,
e,!0)&&this._invalidateProperties()}})}constructor(){super();this.__dataInvalid=this.__dataReady=this.__dataEnabled=!1;this.__data={};this.__dataInstanceProps=this.__dataOld=this.__dataPending=null;this.__dataCounter=0;this.__serializing=!1;this._initializeProperties()}ready(){this.__dataReady=!0;this._flushProperties()}_initializeProperties(){for(let b in this.__dataHasAccessor)this.hasOwnProperty(b)&&(this.__dataInstanceProps=this.__dataInstanceProps||{},this.__dataInstanceProps[b]=this[b],delete this[b])}_initializeInstanceProperties(b){Object.assign(this,
b)}_setProperty(b,d){this._setPendingProperty(b,d)&&this._invalidateProperties()}_getProperty(b){return this.__data[b]}_setPendingProperty(b,d,e){e=this.__data[b];let f=this._shouldPropertyChange(b,d,e);f&&(this.__dataPending||(this.__dataPending={},this.__dataOld={}),!this.__dataOld||b in this.__dataOld||(this.__dataOld[b]=e),this.__data[b]=d,this.__dataPending[b]=d);return f}_isPropertyPending(b){return!(!this.__dataPending||!this.__dataPending.hasOwnProperty(b))}_invalidateProperties(){!this.__dataInvalid&&
this.__dataReady&&(this.__dataInvalid=!0,re.run(()=>{this.__dataInvalid&&(this.__dataInvalid=!1,this._flushProperties())}))}_enableProperties(){this.__dataEnabled||(this.__dataEnabled=!0,this.__dataInstanceProps&&(this._initializeInstanceProperties(this.__dataInstanceProps),this.__dataInstanceProps=null),this.ready())}_flushProperties(){this.__dataCounter++;const b=this.__data,d=this.__dataPending,e=this.__dataOld;this._shouldPropertiesChange(b,d,e)&&(this.__dataOld=this.__dataPending=null,this._propertiesChanged(b,
d,e));this.__dataCounter--}_shouldPropertiesChange(b,d,e){return!!d}_propertiesChanged(b,d,e){}_shouldPropertyChange(b,d,e){return e!==d&&(e===e||d===d)}attributeChangedCallback(b,d,e,f){d!==e&&this._attributeToProperty(b,e);super.attributeChangedCallback&&super.attributeChangedCallback(b,d,e,f)}_attributeToProperty(b,d,e){if(!this.__serializing){const f=this.__dataAttributes;b=f&&f[b]||b;this[b]=this._deserializeValue(d,e||this.constructor.typeForProperty(b))}}_propertyToAttribute(b,d,e){this.__serializing=
!0;e=3>arguments.length?this[b]:e;this._valueToNodeAttribute(this,e,d||this.constructor.attributeNameForProperty(b));this.__serializing=!1}_valueToNodeAttribute(b,d,e){d=this._serializeValue(d);if("class"===e||"name"===e||"slot"===e)b=X(b);void 0===d?b.removeAttribute(e):b.setAttribute(e,""===d&&window.trustedTypes?window.trustedTypes.emptyScript:d)}_serializeValue(b){switch(typeof b){case "boolean":return b?"":void 0;default:return null!=b?b.toString():void 0}}_deserializeValue(b,d){switch(d){case Boolean:return null!==
b;case Number:return Number(b);default:return b}}}return a}),Ac={};let Ta=HTMLElement.prototype;for(;Ta;){let c=Object.getOwnPropertyNames(Ta);for(let a=0;a<c.length;a++)Ac[c[a]]=!0;Ta=Object.getPrototypeOf(Ta)}const se=(()=>window.trustedTypes?c=>trustedTypes.isHTML(c)||trustedTypes.isScript(c)||trustedTypes.isScriptURL(c):()=>!1)(),te=z(c=>{c=zc(c);class a extends c{static createPropertiesForAttributes(){let b=this.observedAttributes;for(let d=0;d<b.length;d++)this.prototype._createPropertyAccessor(Tb(b[d]))}static attributeNameForProperty(b){return Fa(b)}_initializeProperties(){this.__dataProto&&
(this._initializeProtoProperties(this.__dataProto),this.__dataProto=null);super._initializeProperties()}_initializeProtoProperties(b){for(let d in b)this._setProperty(d,b[d])}_ensureAttribute(b,d){this.hasAttribute(b)||this._valueToNodeAttribute(this,d,b)}_serializeValue(b){switch(typeof b){case "object":if(b instanceof Date)return b.toString();if(b){if(se(b))return b;try{return JSON.stringify(b)}catch(d){return""}}default:return super._serializeValue(b)}}_deserializeValue(b,d){let e;switch(d){case Object:try{e=
JSON.parse(b)}catch(f){e=b}break;case Array:try{e=JSON.parse(b)}catch(f){e=null,console.warn(`Polymer::Attributes: couldn't decode Array as JSON: ${b}`)}break;case Date:e=isNaN(b)?String(b):Number(b);e=new Date(e);break;default:e=super._deserializeValue(b,d)}return e}_definePropertyAccessor(b,d){if(!Ac[b]){let e=this[b];void 0!==e&&(this.__data?this._setPendingProperty(b,e):(this.__dataProto?this.hasOwnProperty("__dataProto")||(this.__dataProto=Object.create(this.__dataProto)):this.__dataProto={},
this.__dataProto[b]=e))}super._definePropertyAccessor(b,d)}_hasAccessor(b){return this.__dataHasAccessor&&this.__dataHasAccessor[b]}_isPropertyPending(b){return!!(this.__dataPending&&b in this.__dataPending)}}return a}),ue={"dom-if":!0,"dom-repeat":!0};let Bc=!1,Cc=!1;const ve=(()=>{const c=window.trustedTypes&&window.trustedTypes.createPolicy("polymer-template-event-attribute-policy",{createScript:a=>a});return(a,b,d)=>{b=b.getAttribute(d);c&&d.startsWith("on-")?a.setAttribute(d,c.createScript(b,
d)):a.setAttribute(d,b)}})(),we=z(c=>{class a extends c{static _parseTemplate(b,d){if(!b._templateInfo){let e=b._templateInfo={};e.nodeInfoList=[];e.nestedTemplate=!!d;e.stripWhiteSpace=d&&d.stripWhiteSpace||b.hasAttribute&&b.hasAttribute("strip-whitespace");this._parseTemplateContent(b,e,{parent:null})}return b._templateInfo}static _parseTemplateContent(b,d,e){return this._parseTemplateNode(b.content,d,e)}static _parseTemplateNode(b,d,e){let f=!1;"template"!=b.localName||b.hasAttribute("preserve-content")?
"slot"===b.localName&&(d.hasInsertionPoint=!0):f=this._parseTemplateNestedTemplate(b,d,e)||f;if(!Bc){Bc=!0;const g=document.createElement("textarea");g.placeholder="a";Cc=g.placeholder===g.textContent}Cc&&"textarea"===b.localName&&b.placeholder&&b.placeholder===b.textContent&&(b.textContent=null);b.firstChild&&this._parseTemplateChildNodes(b,d,e);b.hasAttributes&&b.hasAttributes()&&(f=this._parseTemplateNodeAttributes(b,d,e)||f);return f||e.noted}static _parseTemplateChildNodes(b,d,e){if("script"!==
b.localName&&"style"!==b.localName)for(let h=b.firstChild,k=0,l;h;h=l){if("template"==h.localName){var f=h,g=f.getAttribute("is");if(g&&ue[g]){let m=f;m.removeAttribute("is");f=m.ownerDocument.createElement(g);m.parentNode.replaceChild(f,m);for(f.appendChild(m);m.attributes.length;)({name:g}=m.attributes[0]),ve(f,m,g),m.removeAttribute(g)}h=f}l=h.nextSibling;if(h.nodeType===Node.TEXT_NODE){for(f=l;f&&f.nodeType===Node.TEXT_NODE;)h.textContent+=f.textContent,l=f.nextSibling,b.removeChild(f),f=l;if(d.stripWhiteSpace&&
!h.textContent.trim()){b.removeChild(h);continue}}f={parentIndex:k,parentInfo:e};this._parseTemplateNode(h,d,f)&&(f.infoIndex=d.nodeInfoList.push(f)-1);h.parentNode&&k++}}static _parseTemplateNestedTemplate(b,d,e){d=this._parseTemplate(b,d);(d.content=b.content.ownerDocument.createDocumentFragment()).appendChild(b.content);e.templateInfo=d;return!0}static _parseTemplateNodeAttributes(b,d,e){let f=!1,g=Array.from(b.attributes);for(let h=g.length-1,k;k=g[h];h--)f=this._parseTemplateNodeAttribute(b,
d,e,k.name,k.value)||f;return f}static _parseTemplateNodeAttribute(b,d,e,f,g){return"on-"===f.slice(0,3)?(b.removeAttribute(f),e.events=e.events||[],e.events.push({name:f.slice(3),value:g}),!0):"id"===f?(e.id=g,!0):!1}static _contentForTemplate(b){let d=b._templateInfo;return d&&d.content||b.content}_stampTemplate(b,d){b&&!b.content&&window.HTMLTemplateElement&&HTMLTemplateElement.decorate&&HTMLTemplateElement.decorate(b);d=d||this.constructor._parseTemplate(b);let e=d.nodeInfoList;b=document.importNode(d.content||
b.content,!0);b.__noInsertionPoint=!d.hasInsertionPoint;let f=b.nodeList=Array(e.length);b.$={};for(let k=0,l=e.length,m;k<l&&(m=e[k]);k++){let n=f[k]=Ub(b,m);m.id&&(b.$[m.id]=n);var g=n,h=d;m.templateInfo&&(g._templateInfo=m.templateInfo,g._parentTemplateInfo=h);g=n;h=m;if(h.events&&h.events.length)for(let p=0,q=h.events,y;p<q.length&&(y=q[p]);p++)this._addMethodEventListenerToNode(g,y.name,y.value,this)}return b}_addMethodEventListenerToNode(b,d,e,f){e=ud(f||b,d,e);this._addEventListenerToNode(b,
d,e);return e}_addEventListenerToNode(b,d,e){b.addEventListener(d,e)}_removeEventListenerFromNode(b,d,e){b.removeEventListener(d,e)}}return a});let ua=0;const va=[],v={COMPUTE:"__computeEffects",REFLECT:"__reflectEffects",NOTIFY:"__notifyEffects",PROPAGATE:"__propagateEffects",OBSERVE:"__observeEffects",READ_ONLY:"__readOnly"},xe=/[A-Z]/,Dc=(c,a,b,d,e)=>{var f=e?W(c):c;if(a=a[f])for(f=0;f<a.length;f++){var g=a[f];if(g.info.lastRun!==ua&&(!e||db(c,g.trigger))){g.info.lastRun=ua;g=g.info;var h=b,k=
d;let l=0,m=h.length-1,n=-1;for(;l<=m;){const p=l+m>>1,q=k.get(h[p].methodInfo)-k.get(g.methodInfo);if(0>q)l=p+1;else if(0<q)m=p-1;else{n=p;break}}0>n&&(n=m+1);h.splice(n,0,g)}}},Bd=[],Ec=RegExp("(\\[\\[|{{)\\s*(?:(!)\\s*)?((?:[a-zA-Z_$][\\w.:$\\-*]*)\\s*(?:\\(\\s*(?:(?:(?:((?:[a-zA-Z_$][\\w.:$\\-*]*)|(?:[-+]?[0-9]*\\.?[0-9]+(?:[eE][-+]?[0-9]+)?)|(?:(?:'(?:[^'\\\\]|\\\\.)*')|(?:\"(?:[^\"\\\\]|\\\\.)*\")))\\s*)(?:,\\s*(?:((?:[a-zA-Z_$][\\w.:$\\-*]*)|(?:[-+]?[0-9]*\\.?[0-9]+(?:[eE][-+]?[0-9]+)?)|(?:(?:'(?:[^'\\\\]|\\\\.)*')|(?:\"(?:[^\"\\\\]|\\\\.)*\")))\\s*))*)?)\\)\\s*)?)(?:]]|}})",
"g"),ye=z(c=>{const a=we(te(c));class b extends a{constructor(){super();this.__isPropertyEffectsClient=!0;this.__dataClientsReady;this.__dataPendingClients;this.__dataToNotify;this.__dataLinkedPaths;this.__dataHasPaths;this.__dataCompoundStorage;this.__dataHost;this.__dataTemp;this.__dataClientsInitialized;this.__data;this.__dataPending;this.__dataOld;this.__computeEffects;this.__computeInfo;this.__reflectEffects;this.__notifyEffects;this.__propagateEffects;this.__observeEffects;this.__readOnly;this.__templateInfo;
this._overrideLegacyUndefined}get PROPERTY_EFFECT_TYPES(){return v}_initializeProperties(){super._initializeProperties();this._registerHost();this.__dataClientsReady=!1;this.__dataLinkedPaths=this.__dataToNotify=this.__dataPendingClients=null;this.__dataHasPaths=!1;this.__dataCompoundStorage=this.__dataCompoundStorage||null;this.__dataHost=this.__dataHost||null;this.__dataTemp={};this.__dataClientsInitialized=!1}_registerHost(){if(Aa.length){let d=Aa[Aa.length-1];d._enqueueClient(this);this.__dataHost=
d}}_initializeProtoProperties(d){this.__data=Object.create(d);this.__dataPending=Object.create(d);this.__dataOld={}}_initializeInstanceProperties(d){let e=this[v.READ_ONLY];for(let f in d)e&&e[f]||(this.__dataPending=this.__dataPending||{},this.__dataOld=this.__dataOld||{},this.__data[f]=this.__dataPending[f]=d[f])}_addPropertyEffect(d,e,f){this._createPropertyAccessor(d,e==v.READ_ONLY);let g=cb(this,e,!0)[d];g||=this[e][d]=[];g.push(f)}_removePropertyEffect(d,e,f){d=cb(this,e,!0)[d];f=d.indexOf(f);
0<=f&&d.splice(f,1)}_hasPropertyEffect(d,e){e=this[e];return!(!e||!e[d])}_hasReadOnlyEffect(d){return this._hasPropertyEffect(d,v.READ_ONLY)}_hasNotifyEffect(d){return this._hasPropertyEffect(d,v.NOTIFY)}_hasReflectEffect(d){return this._hasPropertyEffect(d,v.REFLECT)}_hasComputedEffect(d){return this._hasPropertyEffect(d,v.COMPUTE)}_setPendingPropertyOrPath(d,e,f,g){if(g||W(Array.isArray(d)?d[0]:d)!==d){if(!g&&(g=D(this,d),d=Sb(this,d,e),!d||!super._shouldPropertyChange(d,e,g)))return!1;this.__dataHasPaths=
!0;if(this._setPendingProperty(d,e,f)){if(f=this.__dataLinkedPaths)for(let h in f)g=f[h],0===d.indexOf(h+".")?(g+=d.slice(h.length),this._setPendingPropertyOrPath(g,e,!0,!0)):0===d.indexOf(g+".")&&(g=h+d.slice(g.length),this._setPendingPropertyOrPath(g,e,!0,!0));return!0}}else{if(this.__dataHasAccessor&&this.__dataHasAccessor[d])return this._setPendingProperty(d,e,f);this[d]=e}return!1}_setUnmanagedPropertyToNode(d,e,f){if(f!==d[e]||"object"==typeof f)"className"===e&&(d=X(d)),d[e]=f}_setPendingProperty(d,
e,f){let g=this.__dataHasPaths&&0<=d.indexOf(".");if(this._shouldPropertyChange(d,e,(g?this.__dataTemp:this.__data)[d])){this.__dataPending||(this.__dataPending={},this.__dataOld={});d in this.__dataOld||(this.__dataOld[d]=this.__data[d]);g?this.__dataTemp[d]=e:this.__data[d]=e;this.__dataPending[d]=e;if(g||this[v.NOTIFY]&&this[v.NOTIFY][d])this.__dataToNotify=this.__dataToNotify||{},this.__dataToNotify[d]=f;return!0}return!1}_setProperty(d,e){this._setPendingProperty(d,e,!0)&&this._invalidateProperties()}_invalidateProperties(){this.__dataReady&&
this._flushProperties()}_enqueueClient(d){this.__dataPendingClients=this.__dataPendingClients||[];d!==this&&this.__dataPendingClients.push(d)}_flushClients(){this.__dataClientsReady?this.__enableOrFlushClients():(this.__dataClientsReady=!0,this._readyClients(),this.__dataReady=!0)}__enableOrFlushClients(){let d=this.__dataPendingClients;if(d){this.__dataPendingClients=null;for(let e=0;e<d.length;e++){let f=d[e];f.__dataEnabled?f.__dataPending&&f._flushProperties():f._enableProperties()}}}_readyClients(){this.__enableOrFlushClients()}setProperties(d,
e){for(let f in d)!e&&this[v.READ_ONLY]&&this[v.READ_ONLY][f]||this._setPendingPropertyOrPath(f,d[f],!0);this._invalidateProperties()}ready(){this._flushProperties();this.__dataClientsReady||this._flushClients();this.__dataPending&&this._flushProperties()}_propertiesChanged(d,e,f){d=this.__dataHasPaths;this.__dataHasPaths=!1;var g;if(g=this[v.COMPUTE])if(le){ua++;var h=xd(this),k=[];for(var l in e)Dc(l,g,k,h,d);for(;l=k.shift();)Xb(this,"",e,f,l)&&Dc(l.methodInfo,g,k,h,d);Object.assign(f,this.__dataOld);
Object.assign(e,this.__dataPending);this.__dataPending=null}else for(h=e;ta(this,g,h,f,d);)Object.assign(f,this.__dataOld),Object.assign(e,this.__dataPending),h=this.__dataPending,this.__dataPending=null;g=this.__dataToNotify;this.__dataToNotify=null;this._propagatePropertyChanges(e,f,d);this._flushClients();ta(this,this[v.REFLECT],e,f,d);ta(this,this[v.OBSERVE],e,f,d);if(g){h=this[v.NOTIFY];let B;k=ua++;for(let K in g)if(g[K]){if(l=h){var m=h;l=k;var n=K,p=e,q=f,y=d;let Ua=!1,yb=y?W(n):n;if(m=m[yb])for(let ca=
0,da=m.length,F;ca<da&&(F=m[ca]);ca++)F.info&&F.info.lastRun===l||y&&!db(n,F.trigger)||(F.info&&(F.info.lastRun=l),F.fn(this,n,p,q,F.info,y,void 0),Ua=!0);l=Ua}if(l)B=!0;else{if(l=d)l=K,n=e,p=W(l),p!==l?(p=Fa(p)+"-changed",Wb(this,p,n[l],l),l=!0):l=!1;l&&(B=!0)}}let C;B&&(C=this.__dataHost)&&C._invalidateProperties&&C._invalidateProperties()}1==this.__dataCounter&&(this.__dataTemp={})}_propagatePropertyChanges(d,e,f){this[v.PROPAGATE]&&ta(this,this[v.PROPAGATE],d,e,f);this.__templateInfo&&this._runEffectsForTemplate(this.__templateInfo,
d,e,f)}_runEffectsForTemplate(d,e,f,g){const h=(k,l)=>{ta(this,d.propertyEffects,k,f,l,d.nodeList);for(let m=d.firstChild;m;m=m.nextSibling)this._runEffectsForTemplate(m,k,f,l)};d.runEffects?d.runEffects(h,e,g):h(e,g)}linkPaths(d,e){d=sa(d);e=sa(e);this.__dataLinkedPaths=this.__dataLinkedPaths||{};this.__dataLinkedPaths[d]=e}unlinkPaths(d){d=sa(d);this.__dataLinkedPaths&&delete this.__dataLinkedPaths[d]}notifySplices(d,e){let f={path:""};d=D(this,d,f);bc(this,d,f.path,e)}get(d,e){return D(e||this,
d)}set(d,e,f){f?Sb(f,d,e):this[v.READ_ONLY]&&this[v.READ_ONLY][d]||this._setPendingPropertyOrPath(d,e,!0)&&this._invalidateProperties()}push(d,...e){let f={path:""};d=D(this,d,f);let g=d.length,h=d.push(...e);e.length&&wa(this,d,f.path,g,e.length,[]);return h}pop(d){let e={path:""};d=D(this,d,e);let f=!!d.length,g=d.pop();f&&wa(this,d,e.path,d.length,0,[g]);return g}splice(d,e,f,...g){let h={path:""},k=D(this,d,h);0>e?e=k.length-Math.floor(-e):e&&=Math.floor(e);let l;l=2===arguments.length?k.splice(e):
k.splice(e,f,...g);(g.length||l.length)&&wa(this,k,h.path,e,g.length,l);return l}shift(d){let e={path:""};d=D(this,d,e);let f=!!d.length,g=d.shift();f&&wa(this,d,e.path,0,0,[g]);return g}unshift(d,...e){let f={path:""};d=D(this,d,f);let g=d.unshift(...e);e.length&&wa(this,d,f.path,0,e.length,[]);return g}notifyPath(d,e){if(1==arguments.length){var f={path:""};e=D(this,d,f);f=f.path}else f=Array.isArray(d)?sa(d):d;this._setPendingPropertyOrPath(f,e,!0,!0)&&this._invalidateProperties()}_createReadOnlyProperty(d,
e){this._addPropertyEffect(d,v.READ_ONLY);e&&(this["_set"+Dd(d)]=function(f){this._setProperty(d,f)})}_createPropertyObserver(d,e,f){let g={property:d,method:e,dynamicFn:!!f};this._addPropertyEffect(d,v.OBSERVE,{fn:Vb,info:g,trigger:{name:d}});f&&this._addPropertyEffect(e,v.OBSERVE,{fn:Vb,info:g,trigger:{name:e}})}_createMethodObserver(d,e){let f=gb(d);if(!f)throw Error("Malformed observer expression '"+d+"'");Zb(this,f,v.OBSERVE,eb,null,e)}_createNotifyingProperty(d){this._addPropertyEffect(d,v.NOTIFY,
{fn:vd,info:{eventName:Fa(d)+"-changed",property:d}})}_createReflectedProperty(d){let e=this.constructor.attributeNameForProperty(d);"-"===e[0]?console.warn("Property "+d+" cannot be reflected to attribute "+e+' because "-" is not a valid starting attribute name. Use a lowercase first letter for the property instead.'):this._addPropertyEffect(d,v.REFLECT,{fn:wd,info:{attrName:e}})}_createComputedProperty(d,e,f){let g=gb(e);if(!g)throw Error("Malformed computed expression '"+e+"'");e=Zb(this,g,v.COMPUTE,
Xb,d,f);cb(this,"__computeInfo")[d]=e}_marshalArgs(d,e,f){const g=this.__data,h=[];for(let k=0,l=d.length;k<l;k++){let {name:m,structured:n,wildcard:p,value:q,literal:y}=d[k];if(!y)if(p){const B=0===e.indexOf(m+"."),C=ac(g,f,B?e:m);q={path:B?e:m,value:C,base:B?D(g,m):C}}else q=n?ac(g,f,m):g[m];if(hb&&!this._overrideLegacyUndefined&&void 0===q&&1<d.length)return va;h[k]=q}return h}static addPropertyEffect(d,e,f){this.prototype._addPropertyEffect(d,e,f)}static createPropertyObserver(d,e,f){this.prototype._createPropertyObserver(d,
e,f)}static createMethodObserver(d,e){this.prototype._createMethodObserver(d,e)}static createNotifyingProperty(d){this.prototype._createNotifyingProperty(d)}static createReadOnlyProperty(d,e){this.prototype._createReadOnlyProperty(d,e)}static createReflectedProperty(d){this.prototype._createReflectedProperty(d)}static createComputedProperty(d,e,f){this.prototype._createComputedProperty(d,e,f)}static bindTemplate(d){return this.prototype._bindTemplate(d)}_bindTemplate(d,e){let f=this.constructor._parseTemplate(d),
g=this.__preBoundTemplateInfo==f;if(!g)for(let h in f.propertyEffects)this._createPropertyAccessor(h);e?(f=Object.create(f),f.wasPreBound=g,this.__templateInfo?(d=d._parentTemplateInfo||this.__templateInfo,e=d.lastChild,f.parent=d,d.lastChild=f,(f.previousSibling=e)?e.nextSibling=f:d.firstChild=f):this.__templateInfo=f):this.__preBoundTemplateInfo=f;return f}static _addTemplatePropertyEffect(d,e,f){(d.hostProps=d.hostProps||{})[e]=!0;d=d.propertyEffects=d.propertyEffects||{};(d[e]=d[e]||[]).push(f)}_stampTemplate(d,
e){e=e||this._bindTemplate(d,!0);Aa.push(this);d=super._stampTemplate(d,e);Aa.pop();e.nodeList=d.nodeList;if(!e.wasPreBound){var f=e.childNodes=[];for(var g=d.firstChild;g;g=g.nextSibling)f.push(g)}d.templateInfo=e;let {nodeList:h,nodeInfoList:k}=e;if(k.length)for(let m=0;m<k.length;m++){let n=h[m],p=k[m].bindings;if(p)for(let q=0;q<p.length;q++){let y=p[q];f=n;g=y;if(g.isCompound){let B=f.__dataCompoundStorage||(f.__dataCompoundStorage={});var l=g.parts;let C=Array(l.length);for(let K=0;K<l.length;K++)C[K]=
l[K].literal;l=g.target;B[l]=C;g.literal&&"property"==g.kind&&("className"===l&&(f=X(f)),f[l]=g.literal)}Ad(n,this,y)}n.__dataHost=this}this.__dataClientsReady&&(this._runEffectsForTemplate(e,this.__data,null,!1),this._flushClients());return d}_removeBoundDom(d){d=d.templateInfo;const {previousSibling:e,nextSibling:f,parent:g}=d;e?e.nextSibling=f:g&&(g.firstChild=f);f?f.previousSibling=e:g&&(g.lastChild=e);d.nextSibling=d.previousSibling=null;d=d.childNodes;for(let h=0;h<d.length;h++){let k=d[h];
X(X(k).parentNode).removeChild(k)}}static _parseTemplateNode(d,e,f){let g=a._parseTemplateNode.call(this,d,e,f);if(d.nodeType===Node.TEXT_NODE){let h=this._parseBindings(d.textContent,e);h&&(d.textContent=$b(h)||" ",fb(this,e,f,"text","textContent",h),g=!0)}return g}static _parseTemplateNodeAttribute(d,e,f,g,h){let k=this._parseBindings(h,e);if(k){h=g;let l="property";xe.test(g)?l="attribute":"$"==g[g.length-1]&&(g=g.slice(0,-1),l="attribute");let m=$b(k);m&&"attribute"==l&&("class"==g&&d.hasAttribute("class")&&
(m+=" "+d.getAttribute(g)),d.setAttribute(g,m));"attribute"==l&&"disable-upgrade$"==h&&d.setAttribute(g,"");"input"===d.localName&&"value"===h&&d.setAttribute(h,"");d.removeAttribute(h);"property"===l&&(g=Tb(g));fb(this,e,f,l,g,k,m);return!0}return a._parseTemplateNodeAttribute.call(this,d,e,f,g,h)}static _parseTemplateNestedTemplate(d,e,f){let g=a._parseTemplateNestedTemplate.call(this,d,e,f);const h=d.parentNode,k=f.templateInfo,l="dom-if"===h.localName,m="dom-repeat"===h.localName;wc&&(l||m)&&
(h.removeChild(d),f=f.parentInfo,f.templateInfo=k,f.noted=!0,g=!1);d=k.hostProps;if(me&&l)d&&(e.hostProps=Object.assign(e.hostProps||{},d),wc||(f.parentInfo.noted=!0));else for(let n in d)fb(this,e,f,"property","_host_"+n,[{mode:"{",source:n,dependencies:[n],hostProp:!0}]);return g}static _parseBindings(d,e){let f=[];for(var g=0,h;null!==(h=Ec.exec(d));){h.index>g&&f.push({literal:d.slice(g,h.index)});g=h[1][0];let m=!!h[2];h=h[3].trim();let n=!1,p="";var k=-1;"{"==g&&0<(k=h.indexOf("::"))&&(p=h.substring(k+
2),h=h.substring(0,k),n=!0);k=gb(h);let q=[];if(k){let {args:y,methodName:B}=k;for(var l=0;l<y.length;l++){let C=y[l];C.literal||q.push(C)}if((l=e.dynamicFns)&&l[B]||k.static)q.push(B),k.dynamicFn=!0}else q.push(h);f.push({source:h,mode:g,negate:m,customEvent:n,signature:k,dependencies:q,event:p});g=Ec.lastIndex}g&&g<d.length&&(d=d.substring(g))&&f.push({literal:d});return f.length?f:null}static _evaluateBinding(d,e,f,g,h,k){d=e.signature?eb(d,f,g,h,e.signature):f!=e.source?D(d,e.source):k&&0<=f.indexOf(".")?
D(d,f):d.__data[f];e.negate&&(d=!d);return d}}return b}),Aa=[],ze=z(c=>{function a(e){e=Object.getPrototypeOf(e);return e.prototype instanceof d?e:null}function b(e){if(!e.hasOwnProperty("__ownProperties")){var f=null;if(e.hasOwnProperty("properties")){var g=e.properties;if(g){f=g;g={};for(let h in f){const k=f[h];g[h]="function"===typeof k?{type:k}:k}f=g}}e.__ownProperties=f}return e.__ownProperties}c=zc(c);class d extends c{static get observedAttributes(){if(!this.hasOwnProperty("__observedAttributes")){const e=
this._properties;this.__observedAttributes=e?Object.keys(e).map(f=>this.prototype._addPropertyToAttributeMap(f)):[]}return this.__observedAttributes}static finalize(){if(!this.hasOwnProperty("__finalized")){const e=a(this);e&&e.finalize();this.__finalized=!0;this._finalizeClass()}}static _finalizeClass(){const e=b(this);e&&this.createProperties(e)}static get _properties(){if(!this.hasOwnProperty("__properties")){const e=a(this);this.__properties=Object.assign({},e&&e._properties,b(this))}return this.__properties}static typeForProperty(e){return(e=
this._properties[e])&&e.type}_initializeProperties(){this.constructor.finalize();super._initializeProperties()}connectedCallback(){super.connectedCallback&&super.connectedCallback();this._enableProperties()}disconnectedCallback(){super.disconnectedCallback&&super.disconnectedCallback()}}return d}),Fc=window.ShadyCSS&&window.ShadyCSS.cssBuild,Ae=z(c=>{function a(e,f,g,h){if(!Fc){const p=f.content.querySelectorAll("style"),q=Qb(f);var k=rd(g),l=f.content.firstElementChild;for(var m=0;m<k.length;m++){var n=
k[m];n.textContent=e._processStyleText(n.textContent,h);f.content.insertBefore(n,l)}k=0;for(l=0;l<q.length;l++)m=q[l],n=p[k],n!==m?(m=m.cloneNode(!0),n.parentNode.insertBefore(m,n)):k++,m.textContent=e._processStyleText(m.textContent,h)}window.ShadyCSS&&window.ShadyCSS.prepareTemplate(f,g);if(ne&&Fc&&fe&&(f=f.content.querySelectorAll("style"))){let p="";Array.from(f).forEach(q=>{p+=q.textContent;q.parentNode.removeChild(q)});e._styleSheet=new CSSStyleSheet;e._styleSheet.replaceSync(p)}}const b=ze(ye(c));
class d extends b{static get polymerElementVersion(){return"3.5.2"}static _finalizeClass(){b._finalizeClass.call(this);var e;this.hasOwnProperty("__ownObservers")||(this.__ownObservers=this.hasOwnProperty("observers")?this.observers:null);(e=this.__ownObservers)&&this.createObservers(e,this._properties);this._prepareTemplate()}static _prepareTemplate(){let e=this.template;e&&("string"===typeof e?(console.error("template getter must return HTMLTemplateElement"),e=null):ie||(e=e.cloneNode(!0)));this.prototype._template=
e}static createProperties(e){for(let l in e){var f=this.prototype,g=l,h=e[l],k=e;h.computed&&(h.readOnly=!0);h.computed&&(f._hasReadOnlyEffect(g)?console.warn(`Cannot redefine computed property '${g}'.`):f._createComputedProperty(g,h.computed,k));h.readOnly&&!f._hasReadOnlyEffect(g)?f._createReadOnlyProperty(g,!h.computed):!1===h.readOnly&&f._hasReadOnlyEffect(g)&&console.warn(`Cannot make readOnly property '${g}' non-readOnly.`);h.reflectToAttribute&&!f._hasReflectEffect(g)?f._createReflectedProperty(g):
!1===h.reflectToAttribute&&f._hasReflectEffect(g)&&console.warn(`Cannot make reflected property '${g}' non-reflected.`);h.notify&&!f._hasNotifyEffect(g)?f._createNotifyingProperty(g):!1===h.notify&&f._hasNotifyEffect(g)&&console.warn(`Cannot make notify property '${g}' non-notify.`);h.observer&&f._createPropertyObserver(g,h.observer,k[h.observer]);f._addPropertyToAttributeMap(g)}}static createObservers(e,f){const g=this.prototype;for(let h=0;h<e.length;h++)g._createMethodObserver(e[h],f)}static get template(){if(!this.hasOwnProperty("_template")){var e=
this.prototype.hasOwnProperty("_template")?this.prototype._template:void 0;"function"===typeof e&&(e=e());if(void 0===e){if(e=this.hasOwnProperty("is")){e=this.is;let f=null;if(e&&(!wb||he)&&(f=ha.import(e,"template"),wb&&!f))throw Error(`strictTemplatePolicy: expecting dom-module or null template for ${e}`);e=f}e=e||Object.getPrototypeOf(this.prototype).constructor.template}this._template=e}return this._template}static set template(e){this._template=e}static get importPath(){if(!this.hasOwnProperty("_importPath")){var e=
this.importMeta;this._importPath=e?bb(e.url):(e=ha.import(this.is))&&e.assetpath||Object.getPrototypeOf(this.prototype).constructor.importPath}return this._importPath}constructor(){super();this._template;this._importPath;this.rootPath;this.importPath;this.root;this.$}_initializeProperties(){this.constructor.finalize();this.constructor._finalizeTemplate(this.localName);super._initializeProperties();this.rootPath=ge;this.importPath=this.constructor.importPath;var e=this.constructor;if(!e.hasOwnProperty("__propertyDefaults")){e.__propertyDefaults=
null;var f=e._properties;for(let g in f){let h=f[g];"value"in h&&(e.__propertyDefaults=e.__propertyDefaults||{},e.__propertyDefaults[g]=h)}}if(e=e.__propertyDefaults)for(let g in e)f=e[g],this._canApplyPropertyDefault(g)&&(f="function"==typeof f.value?f.value.call(this):f.value,this._hasAccessor(g)?this._setPendingProperty(g,f,!0):this[g]=f)}_canApplyPropertyDefault(e){return!this.hasOwnProperty(e)}static _processStyleText(e,f){return ab(e,f)}static _finalizeTemplate(e){const f=this.prototype._template;
if(f&&!f.__polymerFinalized){f.__polymerFinalized=!0;var g=this.importPath;g=g?ra(g):"";a(this,f,e,g);this.prototype._bindTemplate(f)}}connectedCallback(){window.ShadyCSS&&this._template&&window.ShadyCSS.styleElement(this);super.connectedCallback()}ready(){this._template&&(this.root=this._stampTemplate(this._template),this.$=this.root.$);super.ready()}_readyClients(){this._template&&(this.root=this._attachDom(this.root));super._readyClients()}_attachDom(e){const f=X(this);if(f.attachShadow)return e?
(f.shadowRoot||(f.attachShadow({mode:"open",shadyUpgradeFragment:e}),f.shadowRoot.appendChild(e),this.constructor._styleSheet&&(f.shadowRoot.adoptedStyleSheets=[this.constructor._styleSheet])),ke&&window.ShadyDOM&&window.ShadyDOM.flushInitial(f.shadowRoot),f.shadowRoot):null;throw Error("ShadowDOM not available. PolymerElement can create dom as children instead of in ShadowDOM by setting `this.root \x3d this;` before `ready`.");}updateStyles(e){window.ShadyCSS&&window.ShadyCSS.styleSubtree(this,e)}resolveUrl(e,
f){!f&&this.importPath&&(f=ra(this.importPath));return ra(e,f)}static _parseTemplateContent(e,f,g){f.dynamicFns=f.dynamicFns||this._properties;return b._parseTemplateContent.call(this,e,f,g)}static _addTemplatePropertyEffect(e,f,g){!je||f in this._properties||g.info.part.signature&&g.info.part.signature.static||g.info.part.hostProp||e.nestedTemplate||console.warn(`Property '${f}' used in template but not declared in 'properties'; `+"attribute will not be observed.");return b._addTemplatePropertyEffect.call(this,
e,f,g)}}return d}),Gc=window.trustedTypes&&trustedTypes.createPolicy("polymer-html-literal",{createHTML:c=>c}),zb=function(c,...a){Be(c,a);const b=document.createElement("template");a=a.reduce((d,e,f)=>{if(e instanceof HTMLTemplateElement)e=e.innerHTML;else throw Error(`non-template value passed to Polymer's html function: ${e}`);return d+e+c[f+1]},c[0]);Gc&&(a=Gc.createHTML(a));b.innerHTML=a;return b},Be=(c,a)=>{if(!Array.isArray(c)||!Array.isArray(c.raw)||a.length!==c.length-1)throw new TypeError("Invalid call to the html template tag");
},Ba=Ae(HTMLElement);let Hc=0,cc=0;const ia=[];let ib=!1;const S={after(c){return{run(a){return window.setTimeout(a,c)},cancel(a){window.clearTimeout(a)}}},run(c,a){return window.setTimeout(c,a)},cancel(c){window.clearTimeout(c)}},J={run(c){return window.requestAnimationFrame(c)},cancel(c){window.cancelAnimationFrame(c)}},Ic={run(c){return window.requestIdleCallback?window.requestIdleCallback(c):window.setTimeout(c,16)},cancel(c){window.cancelIdleCallback?window.cancelIdleCallback(c):window.clearTimeout(c)}},
I={run(c){ib||(ib=!0,queueMicrotask(()=>Ed()));ia.push(c);c=Hc;Hc+=1;return c},cancel(c){const a=c-cc;if(0<=a){if(!ia[a])throw Error(`invalid async handle: ${c}`);ia[a]=null}}},ja=new Set;class w{static debounce(c,a,b){c instanceof w?c._cancelAsync():c=new w;c.setConfig(a,b);return c}constructor(){this._timer=this._callback=this._asyncModule=null}setConfig(c,a){this._asyncModule=c;this._callback=a;this._timer=this._asyncModule.run(()=>{this._timer=null;ja.delete(this);this._callback()})}cancel(){this.isActive()&&
(this._cancelAsync(),ja.delete(this))}_cancelAsync(){this.isActive()&&(this._asyncModule.cancel(this._timer),this._timer=null)}flush(){this.isActive()&&(this.cancel(),this._callback())}isActive(){return null!=this._timer}}const Ca=()=>{let c;do c=Fd();while(c)},N=[];(new MutationObserver(function(){const c=document.documentElement.getAttribute("dir");N.forEach(a=>{jb(a,c)})})).observe(document.documentElement,{attributes:!0,attributeFilter:["dir"]});const Ab=c=>class extends c{static get properties(){return{dir:{type:String,
value:"",reflectToAttribute:!0,converter:{fromAttribute:a=>a?a:"",toAttribute:a=>""===a?null:a}}}}get __isRTL(){return"rtl"===this.getAttribute("dir")}connectedCallback(){super.connectedCallback();if(!this.hasAttribute("dir")||this.__restoreSubscription)this.__subscribe(),jb(this,document.documentElement.getAttribute("dir"),null)}attributeChangedCallback(a,b,d){super.attributeChangedCallback(a,b,d);if("dir"===a){a=document.documentElement.getAttribute("dir");var e=d===a&&-1===N.indexOf(this),f=!d&&
b&&-1===N.indexOf(this);b=d!==a&&b===a;e||f?(this.__subscribe(),jb(this,a,d)):b&&this.__unsubscribe()}}disconnectedCallback(){super.disconnectedCallback();this.__restoreSubscription=N.includes(this);this.__unsubscribe()}_valueToNodeAttribute(a,b,d){("dir"!==d||""!==b||a.hasAttribute("dir"))&&super._valueToNodeAttribute(a,b,d)}_attributeToProperty(a,b,d){"dir"!==a||b?super._attributeToProperty(a,b,d):this.dir=""}__subscribe(){N.includes(this)||N.push(this)}__unsubscribe(){N.includes(this)&&N.splice(N.indexOf(this),
1)}};class ea{constructor(c,a){this.__host=c;this.__callback=a;this.__currentSlots=[];this.__onMutation=this.__onMutation.bind(this);this.__observer=new MutationObserver(this.__onMutation);this.__observer.observe(c,{childList:!0});this.__initialCallDebouncer=w.debounce(this.__initialCallDebouncer,I,()=>this.__onMutation())}disconnect(){this.__observer.disconnect();this.__initialCallDebouncer.cancel();this.__toggleSlotChangeListeners(!1)}flush(){this.__onMutation()}__toggleSlotChangeListeners(c){this.__currentSlots.forEach(a=>
{c?a.addEventListener("slotchange",this.__onMutation):a.removeEventListener("slotchange",this.__onMutation)})}__onMutation(){const c=!this.__currentColumns;this.__currentColumns||(this.__currentColumns=[]);const a=ea.getColumns(this.__host),b=a.filter(f=>!this.__currentColumns.includes(f)),d=this.__currentColumns.filter(f=>!a.includes(f)),e=this.__currentColumns.some((f,g)=>f!==a[g]);this.__currentColumns=a;this.__toggleSlotChangeListeners(!1);this.__currentSlots=[...this.__host.children].filter(f=>
f instanceof HTMLSlotElement);this.__toggleSlotChangeListeners(!0);(c||b.length||d.length||e)&&this.__callback(b,d)}static __isColumnElement(c){return c.nodeType===Node.ELEMENT_NODE&&/\bcolumn\b/u.test(c.localName)}static getColumns(c){const a=[],b=c._isColumnElement||ea.__isColumnElement;[...c.children].forEach(d=>{b(d)?a.push(d):d instanceof HTMLSlotElement&&[...d.assignedElements({flatten:!0})].filter(e=>b(e)).forEach(e=>a.push(e))});return a}}const Jc=c=>class extends c{static get properties(){return{resizable:{type:Boolean,
sync:!0,value(){if("vaadin-grid-column-group"!==this.localName){var a=this.parentNode;return a&&"vaadin-grid-column-group"===a.localName?a.resizable||!1:!1}}},frozen:{type:Boolean,value:!1,sync:!0},frozenToEnd:{type:Boolean,value:!1,sync:!0},rowHeader:{type:Boolean,value:!1,sync:!0},hidden:{type:Boolean,value:!1,sync:!0},header:{type:String,sync:!0},textAlign:{type:String,sync:!0},headerPartName:{type:String,sync:!0},footerPartName:{type:String,sync:!0},_lastFrozen:{type:Boolean,value:!1,sync:!0},
_bodyContentHidden:{type:Boolean,value:!1,sync:!0},_firstFrozenToEnd:{type:Boolean,value:!1,sync:!0},_order:{type:Number,sync:!0},_reorderStatus:{type:Boolean,sync:!0},_emptyCells:Array,_headerCell:Object,_footerCell:Object,_grid:Object,__initialized:{type:Boolean,value:!0},headerRenderer:{type:Function,sync:!0},_headerRenderer:{type:Function,computed:"_computeHeaderRenderer(headerRenderer, header, __initialized)",sync:!0},footerRenderer:{type:Function,sync:!0},_footerRenderer:{type:Function,computed:"_computeFooterRenderer(footerRenderer, __initialized)",
sync:!0},__gridColumnElement:{type:Boolean,value:!0}}}static get observers(){return"_widthChanged(width, _headerCell, _footerCell, _cells);_frozenChanged(frozen, _headerCell, _footerCell, _cells);_frozenToEndChanged(frozenToEnd, _headerCell, _footerCell, _cells);_flexGrowChanged(flexGrow, _headerCell, _footerCell, _cells);_textAlignChanged(textAlign, _cells, _headerCell, _footerCell);_orderChanged(_order, _headerCell, _footerCell, _cells);_lastFrozenChanged(_lastFrozen);_firstFrozenToEndChanged(_firstFrozenToEnd);_onRendererOrBindingChanged(_renderer, _cells, _bodyContentHidden, path);_onHeaderRendererOrBindingChanged(_headerRenderer, _headerCell, path, header);_onFooterRendererOrBindingChanged(_footerRenderer, _footerCell);_resizableChanged(resizable, _headerCell);_reorderStatusChanged(_reorderStatus, _headerCell, _footerCell, _cells);_hiddenChanged(hidden, _headerCell, _footerCell, _cells);_rowHeaderChanged(rowHeader, _cells);__headerFooterPartNameChanged(_headerCell, _footerCell, headerPartName, footerPartName)".split(";")}get _grid(){this._gridValue||
(this._gridValue=this._findHostGrid());return this._gridValue}get _allCells(){return[].concat(this._cells||[]).concat(this._emptyCells||[]).concat(this._headerCell).concat(this._footerCell).filter(a=>a)}connectedCallback(){super.connectedCallback();requestAnimationFrame(()=>{this._grid&&this._allCells.forEach(a=>{a._content.parentNode||this._grid.appendChild(a._content)})})}disconnectedCallback(){super.disconnectedCallback();requestAnimationFrame(()=>{this._grid||this._allCells.forEach(a=>{a._content.parentNode&&
a._content.parentNode.removeChild(a._content)})});this._gridValue=void 0}ready(){super.ready();dc(this)}_findHostGrid(){let a=this;for(;a&&!/^vaadin.*grid(-pro)?$/u.test(a.localName);)a=a.assignedSlot?a.assignedSlot.parentNode:a.parentNode;return a||void 0}_renderHeaderAndFooter(){this._renderHeaderCellContent(this._headerRenderer,this._headerCell);this._renderFooterCellContent(this._footerRenderer,this._footerCell)}_flexGrowChanged(a){this.parentElement&&this.parentElement._columnPropChanged&&this.parentElement._columnPropChanged("flexGrow");
this._allCells.forEach(b=>{b.style.flexGrow=a})}_orderChanged(a){this._allCells.forEach(b=>{b.style.order=a})}_widthChanged(a){this.parentElement&&this.parentElement._columnPropChanged&&this.parentElement._columnPropChanged("width");this._allCells.forEach(b=>{b.style.width=a})}_frozenChanged(a){this.parentElement&&this.parentElement._columnPropChanged&&this.parentElement._columnPropChanged("frozen",a);this._allCells.forEach(b=>{Y(b,"frozen",a)});this._grid&&this._grid._frozenCellsChanged&&this._grid._frozenCellsChanged()}_frozenToEndChanged(a){this.parentElement&&
this.parentElement._columnPropChanged&&this.parentElement._columnPropChanged("frozenToEnd",a);this._allCells.forEach(b=>{this._grid&&b.parentElement===this._grid.$.sizer||Y(b,"frozen-to-end",a)});this._grid&&this._grid._frozenCellsChanged&&this._grid._frozenCellsChanged()}_lastFrozenChanged(a){this._allCells.forEach(b=>{Y(b,"last-frozen",a)});this.parentElement&&this.parentElement._columnPropChanged&&(this.parentElement._lastFrozen=a)}_firstFrozenToEndChanged(a){this._allCells.forEach(b=>{this._grid&&
b.parentElement===this._grid.$.sizer||Y(b,"first-frozen-to-end",a)});this.parentElement&&this.parentElement._columnPropChanged&&(this.parentElement._firstFrozenToEnd=a)}_rowHeaderChanged(a,b){b&&b.forEach(d=>{d.setAttribute("role",a?"rowheader":"gridcell")})}_generateHeader(a){return a.substr(a.lastIndexOf(".")+1).replace(/([A-Z])/gu,"-$1").toLowerCase().replace(/-/gu," ").replace(/^./u,b=>b.toUpperCase())}_reorderStatusChanged(a){const b=this.__previousReorderStatus,d=b?`reorder-${b}-cell`:"",e=
`reorder-${a}-cell`;this._allCells.forEach(f=>{Y(f,"reorder-status",a,e,d)});this.__previousReorderStatus=a}_resizableChanged(a,b){void 0!==a&&void 0!==b&&b&&[b].concat(this._emptyCells).forEach(d=>{if(d){var e=d.querySelector('[part~\x3d"resize-handle"]');e&&d.removeChild(e);a&&(e=document.createElement("div"),e.setAttribute("part","resize-handle"),d.appendChild(e))}})}_textAlignChanged(a){if(void 0!==a&&void 0!==this._grid)if(-1===["start","end","center"].indexOf(a))console.warn('textAlign can only be set as "start", "end" or "center"');
else{var b;"ltr"===getComputedStyle(this._grid).direction?"start"===a?b="left":"end"===a&&(b="right"):"start"===a?b="right":"end"===a&&(b="left");this._allCells.forEach(d=>{d._content.style.textAlign=a;getComputedStyle(d._content).textAlign!==a&&(d._content.style.textAlign=b)})}}_hiddenChanged(a){this.parentElement&&this.parentElement._columnPropChanged&&this.parentElement._columnPropChanged("hidden",a);!!a!==!!this._previousHidden&&this._grid&&(!0===a&&this._allCells.forEach(b=>{b._content.parentNode&&
b._content.parentNode.removeChild(b._content)}),this._grid._debouncerHiddenChanged=w.debounce(this._grid._debouncerHiddenChanged,J,()=>{this._grid&&this._grid._renderColumnTree&&this._grid._renderColumnTree(this._grid._columnTree)}),this._grid._debounceUpdateFrozenColumn&&this._grid._debounceUpdateFrozenColumn(),this._grid._resetKeyboardNavigation&&this._grid._resetKeyboardNavigation());this._previousHidden=a}_runRenderer(a,b,d){const e=d&&d.item&&!b.parentElement.hidden;if(e||a===this._headerRenderer||
a===this._footerRenderer)b=[b._content,this],e&&b.push(d),a.apply(this,b)}__renderCellsContent(a,b){!this.hidden&&this._grid&&b.forEach(d=>{if(d.parentElement){var e=this._grid.__getRowModel(d.parentElement);a&&(d._renderer!==a&&this._clearCellContent(d),d._renderer=a,this._runRenderer(a,d,e))}})}_clearCellContent(a){a._content.innerHTML="";delete a._content._$litPart$}_renderHeaderCellContent(a,b){b&&a&&(this.__renderCellsContent(a,[b]),this._grid&&b.parentElement&&this._grid.__debounceUpdateHeaderFooterRowVisibility(b.parentElement))}_onHeaderRendererOrBindingChanged(a,
b,...d){this._renderHeaderCellContent(a,b)}__headerFooterPartNameChanged(a,b,d,e){[{cell:a,partName:d},{cell:b,partName:e}].forEach(({cell:f,partName:g})=>{f&&(f.part.remove(...(f.__customParts||[])),f.__customParts=g?g.trim().split(" "):[],f.part.add(...f.__customParts))})}_renderBodyCellsContent(a,b){b&&a&&this.__renderCellsContent(a,b)}_onRendererOrBindingChanged(a,b,...d){this._renderBodyCellsContent(a,b)}_renderFooterCellContent(a,b){b&&a&&(this.__renderCellsContent(a,[b]),this._grid&&b.parentElement&&
this._grid.__debounceUpdateHeaderFooterRowVisibility(b.parentElement))}_onFooterRendererOrBindingChanged(a,b){this._renderFooterCellContent(a,b)}__setTextContent(a,b){a.textContent!==b&&(a.textContent=b)}__textHeaderRenderer(){this.__setTextContent(this._headerCell._content,this.header)}_defaultHeaderRenderer(){this.path&&this.__setTextContent(this._headerCell._content,this._generateHeader(this.path))}_defaultRenderer(a,b,{item:d}){this.path&&this.__setTextContent(a,kb(this.path,d))}_defaultFooterRenderer(){}_computeHeaderRenderer(a,
b){return a?a:void 0!==b&&null!==b?this.__textHeaderRenderer:this._defaultHeaderRenderer}_computeRenderer(a){return a?a:this._defaultRenderer}_computeFooterRenderer(a){return a?a:this._defaultFooterRenderer}},Ce=c=>class extends Jc(Ab(c)){static get properties(){return{width:{type:String,value:"100px",sync:!0},flexGrow:{type:Number,value:1,sync:!0},renderer:{type:Function,sync:!0},_renderer:{type:Function,computed:"_computeRenderer(renderer, __initialized)",sync:!0},path:{type:String,sync:!0},autoWidth:{type:Boolean,
value:!1},_focusButtonMode:{type:Boolean,value:!1},_cells:{type:Array,sync:!0}}}};class Kc extends Ce(Ba){static get is(){return"vaadin-grid-column"}}V(Kc);const Bb=z(c=>"function"===typeof c.prototype.addController?c:class extends c{constructor(){super();this.__controllers=new Set}connectedCallback(){super.connectedCallback();this.__controllers.forEach(a=>{a.hostConnected&&a.hostConnected()})}disconnectedCallback(){super.disconnectedCallback();this.__controllers.forEach(a=>{a.hostDisconnected&&a.hostDisconnected()})}addController(a){this.__controllers.add(a);
void 0!==this.$&&this.isConnected&&a.hostConnected&&a.hostConnected()}removeController(a){this.__controllers.delete(a)}}),Id=/\/\*[\*!]\s+vaadin-dev-mode:start([\s\S]*)vaadin-dev-mode:end\s+\*\*\//i,Ka=window.Vaadin&&window.Vaadin.Flow&&window.Vaadin.Flow.clients;window.Vaadin=window.Vaadin||{};const Lc=function(c,a){if(window.Vaadin.developmentMode)return hc(c,a)};if(void 0===window.Vaadin.developmentMode){var De=window.Vaadin;try{var Mc=localStorage.getItem("vaadin.developmentmode.force")?!0:0<=
["localhost","127.0.0.1"].indexOf(window.location.hostname)?Ka?!Hd():!Gd():!1}catch(c){Mc=!1}De.developmentMode=Mc}window.Vaadin||(window.Vaadin={});window.Vaadin.registrations||(window.Vaadin.registrations=[]);window.Vaadin.developmentModeCallback||(window.Vaadin.developmentModeCallback={});window.Vaadin.developmentModeCallback["vaadin-usage-statistics"]=function(){"function"===typeof Lc&&Lc(Jd)};let Cb;const Nc=new Set,Oc=c=>class extends Ab(c){static finalize(){super.finalize();const {is:a}=this;
a&&!Nc.has(a)&&(window.Vaadin.registrations.push(this),Nc.add(a),window.Vaadin.developmentModeCallback&&(Cb=w.debounce(Cb,Ic,()=>{window.Vaadin.developmentModeCallback["vaadin-usage-statistics"]()}),ja.add(Cb)))}constructor(){super();null===document.doctype&&console.warn('Vaadin components require the "standards mode" declaration. Please add \x3c!DOCTYPE html\x3e to the HTML document.')}};let Va=!1;window.addEventListener("keydown",()=>{Va=!0},{capture:!0});window.addEventListener("mousedown",()=>
{Va=!1},{capture:!0});const Db=z(c=>class extends c{static get properties(){return{disabled:{type:Boolean,value:!1,observer:"_disabledChanged",reflectToAttribute:!0,sync:!0}}}_disabledChanged(a){this._setAriaDisabled(a)}_setAriaDisabled(a){a?this.setAttribute("aria-disabled","true"):this.removeAttribute("aria-disabled")}click(){this.disabled||super.click()}}),Pc=c=>class extends Db(c){static get properties(){return{tabindex:{type:Number,reflectToAttribute:!0,observer:"_tabindexChanged"},_lastTabIndex:{type:Number}}}_disabledChanged(a,
b){super._disabledChanged(a,b);a?(void 0!==this.tabindex&&(this._lastTabIndex=this.tabindex),this.tabindex=-1):b&&(this.tabindex=this._lastTabIndex)}_tabindexChanged(a){this.disabled&&-1!==a&&(this._lastTabIndex=a,this.tabindex=-1)}},Qc=/Android/u.test(navigator.userAgent),Rc=/Chrome/u.test(navigator.userAgent)&&/Google Inc/u.test(navigator.vendor),Ee=/Firefox/u.test(navigator.userAgent),Fe=/^iPad/u.test(navigator.platform)||/^Mac/u.test(navigator.platform)&&1<navigator.maxTouchPoints,Sc=/^iPhone/u.test(navigator.platform)||
Fe,Eb=/^((?!chrome|android).)*safari/iu.test(navigator.userAgent);try{document.createEvent("TouchEvent");var Tc=!0}catch(c){Tc=!1}const Uc=Tc,Ge=window.ShadowRoot&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype;class Vc{constructor(c,a){this.slot=c;this.callback=a;this._storedNodes=[];this._scheduled=this._connected=!1;this._boundSchedule=()=>{this._schedule()};this.connect();this._schedule()}connect(){this.slot.addEventListener("slotchange",this._boundSchedule);this._connected=
!0}disconnect(){this.slot.removeEventListener("slotchange",this._boundSchedule);this._connected=!1}_schedule(){this._scheduled||(this._scheduled=!0,queueMicrotask(()=>{this.flush()}))}flush(){this._connected&&(this._scheduled=!1,this._processNodes())}_processNodes(){const c=this.slot.assignedNodes({flatten:!0});let a=[];const b=[],d=[];c.length&&(a=c.filter(e=>!this._storedNodes.includes(e)));this._storedNodes.length&&this._storedNodes.forEach((e,f)=>{const g=c.indexOf(e);-1===g?b.push(e):g!==f&&
d.push(e)});(a.length||b.length||d.length)&&this.callback({addedNodes:a,currentNodes:c,movedNodes:d,removedNodes:b});this._storedNodes=c}}let He=0;class Fb extends EventTarget{static generateId(c,a="default"){return`${a}-${c.localName}-${He++}`}constructor(c,a,b,d={}){super();const {initializer:e,multiple:f,observe:g,useUniqueId:h,uniqueIdPrefix:k}=d;this.host=c;this.slotName=a;this.tagName=b;this.observe="boolean"===typeof g?g:!0;this.multiple="boolean"===typeof f?f:!1;this.slotInitializer=e;f&&
(this.nodes=[]);h&&(this.defaultId=this.constructor.generateId(c,k||a))}hostConnected(){this.initialized||(this.multiple?this.initMultiple():this.initSingle(),this.observe&&this.observeSlot(),this.initialized=!0)}initSingle(){let c=this.getSlotChild();c?(this.node=c,this.initAddedNode(c)):(c=this.attachDefaultNode(),this.initNode(c))}initMultiple(){var c=this.getSlotChildren();if(0===c.length){if(c=this.attachDefaultNode())this.nodes=[c],this.initNode(c)}else this.nodes=c,c.forEach(a=>{this.initAddedNode(a)})}attachDefaultNode(){const {host:c,
slotName:a,tagName:b}=this;let d=this.defaultNode;!d&&b&&(d=document.createElement(b),d instanceof Element&&(""!==a&&d.setAttribute("slot",a),this.defaultNode=d));d&&(this.node=d,c.appendChild(d));return d}getSlotChildren(){const {slotName:c}=this;return Array.from(this.host.childNodes).filter(a=>a.nodeType===Node.ELEMENT_NODE&&a.slot===c||a.nodeType===Node.TEXT_NODE&&a.textContent.trim()&&""===c)}getSlotChild(){return this.getSlotChildren()[0]}initNode(c){const {slotInitializer:a}=this;a&&a(c,this.host)}initCustomNode(c){}teardownNode(c){}initAddedNode(c){c!==
this.defaultNode&&(this.initCustomNode(c),this.initNode(c))}observeSlot(){var {slotName:c}=this;c=this.host.shadowRoot.querySelector(""===c?"slot:not([name])":`slot[name=${c}]`);this.__slotObserver=new Vc(c,({addedNodes:a,removedNodes:b})=>{const d=this.multiple?this.nodes:[this.node];a=a.filter(e=>!(e.nodeType===Node.TEXT_NODE&&""===e.textContent.trim())&&!d.includes(e));b.length&&(this.nodes=d.filter(e=>!b.includes(e)),b.forEach(e=>{this.teardownNode(e)}));a&&0<a.length&&(this.multiple?(this.defaultNode&&
this.defaultNode.remove(),this.nodes=[...d,...a].filter(e=>e!==this.defaultNode),a.forEach(e=>{this.initAddedNode(e)})):(this.node&&this.node.remove(),this.node=a[0],this.initAddedNode(this.node)))})}}class Wc extends Fb{constructor(c){super(c,"tooltip");this.setTarget(c)}initCustomNode(c){c.target=this.target;void 0!==this.ariaTarget&&(c.ariaTarget=this.ariaTarget);void 0!==this.context&&(c.context=this.context);void 0!==this.manual&&(c.manual=this.manual);void 0!==this.opened&&(c.opened=this.opened);
void 0!==this.position&&(c._position=this.position);void 0!==this.shouldShow&&(c.shouldShow=this.shouldShow);this.__notifyChange()}teardownNode(){this.__notifyChange()}setAriaTarget(c){this.ariaTarget=c;const a=this.node;a&&(a.ariaTarget=c)}setContext(c){this.context=c;const a=this.node;a&&(a.context=c)}setManual(c){this.manual=c;const a=this.node;a&&(a.manual=c)}setOpened(c){this.opened=c;const a=this.node;a&&(a.opened=c)}setPosition(c){this.position=c;const a=this.node;a&&(a._position=c)}setShouldShow(c){this.shouldShow=
c;const a=this.node;a&&(a.shouldShow=c)}setTarget(c){this.target=c;const a=this.node;a&&(a.target=c)}__notifyChange(){this.dispatchEvent(new CustomEvent("tooltip-changed",{detail:{node:this.node}}))}}const Xc=navigator.userAgent.match(/iP(?:hone|ad;(?: U;)? CPU) OS (\d+)/u),Ie=Xc&&8<=Xc[1];class Yc{constructor({createElements:c,updateElement:a,scrollTarget:b,scrollContainer:d,elementsContainer:e,reorderElements:f}){this.isAttached=!0;this._vidxOffset=0;this.createElements=c;this.updateElement=a;this.scrollTarget=
b;this.scrollContainer=d;this.elementsContainer=e||d;this.reorderElements=f;this._maxPages=1.3;this.__placeholderHeight=200;this.__elementHeightQueue=Array(10);this.timeouts={SCROLL_REORDER:500,IGNORE_WHEEL:500,FIX_INVALID_ITEM_POSITIONING:100};this.__resizeObserver=new ResizeObserver(()=>this._resizeHandler());"visible"===getComputedStyle(this.scrollTarget).overflow&&(this.scrollTarget.style.overflow="auto");"static"===getComputedStyle(this.scrollContainer).position&&(this.scrollContainer.style.position=
"relative");this.__resizeObserver.observe(this.scrollTarget);this.scrollTarget.addEventListener("scroll",()=>this._scrollHandler());this._scrollLineHeight=this._getScrollLineHeight();this.scrollTarget.addEventListener("wheel",g=>this.__onWheel(g));this.scrollTarget.addEventListener("virtualizer-element-focused",g=>this.__onElementFocused(g));this.elementsContainer.addEventListener("focusin",()=>{this.scrollTarget.dispatchEvent(new CustomEvent("virtualizer-element-focused",{detail:{element:this.__getFocusedElement()}}))});
this.reorderElements&&(this.scrollTarget.addEventListener("mousedown",()=>{this.__mouseDown=!0}),this.scrollTarget.addEventListener("mouseup",()=>{this.__mouseDown=!1;this.__pendingReorder&&this.__reorderElements()}))}get scrollOffset(){return 0}get adjustedFirstVisibleIndex(){return this.firstVisibleIndex+this._vidxOffset}get adjustedLastVisibleIndex(){return this.lastVisibleIndex+this._vidxOffset}get _maxVirtualIndexOffset(){return this.size-this._virtualCount}__hasPlaceholders(){return this.__getVisibleElements().some(c=>
c.__virtualizerPlaceholder)}scrollToIndex(c){if("number"===typeof c&&!isNaN(c)&&0!==this.size&&this.scrollTarget.offsetHeight){delete this.__pendingScrollToIndex;3>=this._physicalCount&&this.flush();c=this._clamp(c,0,this.size-1);var a=this.__getVisibleElements().length,b=Math.floor(c/this.size*this._virtualCount);this._virtualCount-b<a?(b=this._virtualCount-(this.size-c),this._vidxOffset=this._maxVirtualIndexOffset):b<a?1E3>c?(b=c,this._vidxOffset=0):(b=1E3,this._vidxOffset=c-b):this._vidxOffset=
c-b;this.__skipNextVirtualIndexAdjust=!0;super.scrollToIndex(b);this.adjustedFirstVisibleIndex!==c&&this._scrollTop<this._maxScrollTop&&!this.grid&&(this._scrollTop-=this.__getIndexScrollOffset(c)||0);this._scrollHandler();this.__hasPlaceholders()&&(this.__pendingScrollToIndex=c)}}flush(){0!==this.scrollTarget.offsetHeight&&(this._resizeHandler(),Ca(),this._scrollHandler(),this.__fixInvalidItemPositioningDebouncer&&this.__fixInvalidItemPositioningDebouncer.flush(),this.__scrollReorderDebouncer&&this.__scrollReorderDebouncer.flush(),
this.__debouncerWheelAnimationFrame&&this.__debouncerWheelAnimationFrame.flush())}update(c=0,a=this.size-1){const b=[];this.__getVisibleElements().forEach(d=>{d.__virtualIndex>=c&&d.__virtualIndex<=a&&(this.__updateElement(d,d.__virtualIndex,!0),b.push(d))});this.__afterElementsUpdated(b)}_updateMetrics(c){Ca();let a=0,b=0;const d=this._physicalAverageCount,e=this._physicalAverage;this._iterateItems((f,g)=>{b+=this._physicalSizes[f];this._physicalSizes[f]=Math.ceil(this.__getBorderBoxHeight(this._physicalItems[f]));
a+=this._physicalSizes[f];this._physicalAverageCount+=this._physicalSizes[f]?1:0},c);this._physicalSize=this._physicalSize+a-b;this._physicalAverageCount!==d&&(this._physicalAverage=Math.round((e*d+a)/this._physicalAverageCount))}__getBorderBoxHeight(c){var a=getComputedStyle(c);c=parseFloat(a.height)||0;if("border-box"===a.boxSizing)return c;const b=parseFloat(a.paddingBottom)||0,d=parseFloat(a.paddingTop)||0,e=parseFloat(a.borderBottomWidth)||0;a=parseFloat(a.borderTopWidth)||0;return c+b+d+e+a}__updateElement(c,
a,b){c.__virtualizerPlaceholder&&(c.style.paddingTop="",c.style.opacity="",c.__virtualizerPlaceholder=!1);this.__preventElementUpdates||c.__lastUpdatedIndex===a&&!b||(this.updateElement(c,a),c.__lastUpdatedIndex=a)}__afterElementsUpdated(c){c.forEach(a=>{const b=a.offsetHeight;0===b?(a.style.paddingTop=`${this.__placeholderHeight}px`,a.style.opacity="0",a.__virtualizerPlaceholder=!0,this.__placeholderClearDebouncer=w.debounce(this.__placeholderClearDebouncer,J,()=>this._resizeHandler())):(this.__elementHeightQueue.push(b),
this.__elementHeightQueue.shift(),a=this.__elementHeightQueue.filter(d=>void 0!==d),this.__placeholderHeight=Math.round(a.reduce((d,e)=>d+e,0)/a.length))});void 0===this.__pendingScrollToIndex||this.__hasPlaceholders()||this.scrollToIndex(this.__pendingScrollToIndex)}__getIndexScrollOffset(c){const a=this.__getVisibleElements().find(b=>b.__virtualIndex===c);return a?this.scrollTarget.getBoundingClientRect().top-a.getBoundingClientRect().top:void 0}get size(){return this.__size}set size(c){if(c!==
this.size){this.__fixInvalidItemPositioningDebouncer&&this.__fixInvalidItemPositioningDebouncer.cancel();this._debouncers&&this._debouncers._increasePoolIfNeeded&&this._debouncers._increasePoolIfNeeded.cancel();this.__preventElementUpdates=!0;if(0<c){var a=this.adjustedFirstVisibleIndex;var b=this.__getIndexScrollOffset(a)}this.__size=c;this._itemsChanged({path:"items"});Ca();0<c&&(a=Math.min(a,c-1),this.scrollToIndex(a),c=this.__getIndexScrollOffset(a),void 0!==b&&void 0!==c&&(this._scrollTop+=b-
c));this.__preventElementUpdates=!1;this._isVisible||this._assignModels();this.elementsContainer.children.length||requestAnimationFrame(()=>this._resizeHandler());this._resizeHandler();Ca();this._debounce("_update",this._update,I)}}get _scrollTop(){return this.scrollTarget.scrollTop}set _scrollTop(c){this.scrollTarget.scrollTop=c}get items(){return{length:Math.min(this.size,1E5)}}get offsetHeight(){return this.scrollTarget.offsetHeight}get $(){return{items:this.scrollContainer}}updateViewportBoundaries(){const c=
window.getComputedStyle(this.scrollTarget);this._scrollerPaddingTop=this.scrollTarget===this?0:parseInt(c["padding-top"],10);this._isRTL="rtl"===c.direction;this._viewportWidth=this.elementsContainer.offsetWidth;this._viewportHeight=this.scrollTarget.offsetHeight;this._scrollPageHeight=this._viewportHeight-this._scrollLineHeight;this.grid&&this._updateGridMetrics()}setAttribute(){}_createPool(c){c=this.createElements(c);const a=document.createDocumentFragment();c.forEach(b=>{b.style.position="absolute";
a.appendChild(b);this.__resizeObserver.observe(b)});this.elementsContainer.appendChild(a);return c}_assignModels(c){const a=[];this._iterateItems((b,d)=>{b=this._physicalItems[b];b.hidden=d>=this.size;b.hidden?delete b.__lastUpdatedIndex:(b.__virtualIndex=d+(this._vidxOffset||0),this.__updateElement(b,b.__virtualIndex),a.push(b))},c);this.__afterElementsUpdated(a)}_isClientFull(){setTimeout(()=>{this.__clientFull=!0});return this.__clientFull||super._isClientFull()}translate3d(c,a,b,d){d.style.transform=
`translateY(${a})`}toggleScrollListener(){}__getFocusedElement(c=this.__getVisibleElements()){return c.find(a=>a.contains(this.elementsContainer.getRootNode().activeElement)||a.contains(this.scrollTarget.getRootNode().activeElement))}__nextFocusableSiblingMissing(c,a){return a.indexOf(c)===a.length-1&&this.size>c.__virtualIndex+1}__previousFocusableSiblingMissing(c,a){return 0===a.indexOf(c)&&0<c.__virtualIndex}__onElementFocused(c){if(this.reorderElements&&(c=c.detail.element)){var a=this.__getVisibleElements();
(this.__previousFocusableSiblingMissing(c,a)||this.__nextFocusableSiblingMissing(c,a))&&this.flush();a=this.__getVisibleElements();this.__nextFocusableSiblingMissing(c,a)?(this._scrollTop+=Math.ceil(c.getBoundingClientRect().bottom)-Math.floor(this.scrollTarget.getBoundingClientRect().bottom-1),this.flush()):this.__previousFocusableSiblingMissing(c,a)&&(this._scrollTop-=Math.ceil(this.scrollTarget.getBoundingClientRect().top+1)-Math.floor(c.getBoundingClientRect().top),this.flush())}}_scrollHandler(){if(0!==
this.scrollTarget.offsetHeight){this._adjustVirtualIndexOffset(this._scrollTop-(this.__previousScrollTop||0));var c=this.scrollTarget.scrollTop-this._scrollPosition;super._scrollHandler();if(0!==this._physicalCount){const a=0<=c,b=this._getReusables(!a);b.indexes.length&&(this._physicalTop=b.physicalTop,a?(this._virtualStart-=b.indexes.length,this._physicalStart-=b.indexes.length):(this._virtualStart+=b.indexes.length,this._physicalStart+=b.indexes.length),this._resizeHandler())}c&&(this.__fixInvalidItemPositioningDebouncer=
w.debounce(this.__fixInvalidItemPositioningDebouncer,S.after(this.timeouts.FIX_INVALID_ITEM_POSITIONING),()=>this.__fixInvalidItemPositioning()));this.reorderElements&&(this.__scrollReorderDebouncer=w.debounce(this.__scrollReorderDebouncer,S.after(this.timeouts.SCROLL_REORDER),()=>this.__reorderElements()));this.__previousScrollTop=this._scrollTop;0===this._scrollTop&&0!==this.firstVisibleIndex&&0<Math.abs(c)&&this.scrollToIndex(0)}}__fixInvalidItemPositioning(){if(this.scrollTarget.isConnected){var c=
this._physicalBottom<this._scrollBottom,a=0===this.adjustedFirstVisibleIndex,b=this.adjustedLastVisibleIndex===this.size-1;if(this._physicalTop>this._scrollTop&&!a||c&&!b)a=this._ratio,this._ratio=0,this._scrollPosition=this._scrollTop+(c?-1:1),this._scrollHandler(),this._ratio=a}}__onWheel(c){if(!c.ctrlKey&&!this._hasScrolledAncestor(c.target,c.deltaX,c.deltaY)){var a=c.deltaY;c.deltaMode===WheelEvent.DOM_DELTA_LINE?a*=this._scrollLineHeight:c.deltaMode===WheelEvent.DOM_DELTA_PAGE&&(a*=this._scrollPageHeight);
this._deltaYAcc||(this._deltaYAcc=0);if(this._wheelAnimationFrame)this._deltaYAcc+=a,c.preventDefault();else{a+=this._deltaYAcc;this._deltaYAcc=0;this._wheelAnimationFrame=!0;this.__debouncerWheelAnimationFrame=w.debounce(this.__debouncerWheelAnimationFrame,J,()=>{this._wheelAnimationFrame=!1});var b=Math.abs(c.deltaX)+Math.abs(a);this._canScroll(this.scrollTarget,c.deltaX,a)?(c.preventDefault(),this.scrollTarget.scrollTop+=a,this.scrollTarget.scrollLeft+=c.deltaX,this._ignoreNewWheel=this._hasResidualMomentum=
!0,this._debouncerIgnoreNewWheel=w.debounce(this._debouncerIgnoreNewWheel,S.after(this.timeouts.IGNORE_WHEEL),()=>{this._ignoreNewWheel=!1})):this._hasResidualMomentum&&b<=this._previousMomentum||this._ignoreNewWheel?c.preventDefault():b>this._previousMomentum&&(this._hasResidualMomentum=!1);this._previousMomentum=b}}}_hasScrolledAncestor(c,a,b){if(c===this.scrollTarget||c===this.scrollTarget.getRootNode().host)return!1;if(this._canScroll(c,a,b)&&-1!==["auto","scroll"].indexOf(getComputedStyle(c).overflow))return!0;
if(c!==this&&c.parentElement)return this._hasScrolledAncestor(c.parentElement,a,b)}_canScroll(c,a,b){return 0<b&&c.scrollTop<c.scrollHeight-c.offsetHeight||0>b&&0<c.scrollTop||0<a&&c.scrollLeft<c.scrollWidth-c.offsetWidth||0>a&&0<c.scrollLeft}_increasePoolIfNeeded(c){2<this._physicalCount&&c?super._increasePoolIfNeeded(Math.max(c,Math.min(100,Math.ceil(this._optPhysicalSize/this._physicalAverage)-this._physicalCount))):super._increasePoolIfNeeded(c)}get _optPhysicalSize(){const c=super._optPhysicalSize;
return 0>=c||this.__hasPlaceholders()?c:c+this.__getItemHeightBuffer()}__getItemHeightBuffer(){if(0===this._physicalCount)return 0;const c=Math.ceil(this._viewportHeight*(this._maxPages-1)/2),a=Math.max(...this._physicalSizes);return a>Math.min(...this._physicalSizes)?Math.max(0,a-c):0}_getScrollLineHeight(){const c=document.createElement("div");c.style.fontSize="initial";c.style.display="none";document.body.appendChild(c);const a=window.getComputedStyle(c).fontSize;document.body.removeChild(c);return a?
window.parseInt(a):void 0}__getVisibleElements(){return Array.from(this.elementsContainer.children).filter(c=>!c.hidden)}__reorderElements(){if(this.__mouseDown)this.__pendingReorder=!0;else{this.__pendingReorder=!1;var c=this._virtualStart+(this._vidxOffset||0),a=this.__getVisibleElements(),b=this.__getFocusedElement(a)||a[0];if(b){c=b.__virtualIndex-c;b=a.indexOf(b)-c;if(0<b)for(c=0;c<b;c++)this.elementsContainer.appendChild(a[c]);else if(0>b)for(b=a.length+b;b<a.length;b++)this.elementsContainer.insertBefore(a[b],
a[0]);if(Eb){const {transform:d}=this.scrollTarget.style;this.scrollTarget.style.transform="translateZ(0)";setTimeout(()=>{this.scrollTarget.style.transform=d})}}}}_adjustVirtualIndexOffset(c){const a=this._maxVirtualIndexOffset;this._virtualCount>=this.size?this._vidxOffset=0:this.__skipNextVirtualIndexAdjust?this.__skipNextVirtualIndexAdjust=!1:1E4<Math.abs(c)?this._vidxOffset=Math.round(this._scrollTop/(this.scrollTarget.scrollHeight-this.scrollTarget.clientHeight)*a):(c=this._vidxOffset,0===this._scrollTop?
(this._vidxOffset=0,c!==this._vidxOffset&&super.scrollToIndex(0)):1E3>this.firstVisibleIndex&&0<this._vidxOffset&&(this._vidxOffset-=Math.min(this._vidxOffset,100),super.scrollToIndex(this.firstVisibleIndex+(c-this._vidxOffset))),this._scrollTop>=this._maxScrollTop&&0<this._maxScrollTop?(this._vidxOffset=a,c!==this._vidxOffset&&super.scrollToIndex(this._virtualCount-1)):this.firstVisibleIndex>this._virtualCount-1E3&&this._vidxOffset<a&&(this._vidxOffset+=Math.min(a-this._vidxOffset,100),super.scrollToIndex(this.firstVisibleIndex-
(this._vidxOffset-c))))}}Object.setPrototypeOf(Yc.prototype,{_ratio:.5,_scrollerPaddingTop:0,_scrollPosition:0,_physicalSize:0,_physicalAverage:0,_physicalAverageCount:0,_physicalTop:0,_virtualCount:0,_estScrollHeight:0,_scrollHeight:0,_viewportHeight:0,_viewportWidth:0,_physicalItems:null,_physicalSizes:null,_firstVisibleIndexVal:null,_lastVisibleIndexVal:null,_maxPages:2,_templateCost:0,get _physicalBottom(){return this._physicalTop+this._physicalSize},get _scrollBottom(){return this._scrollPosition+
this._viewportHeight},get _virtualEnd(){return this._virtualStart+this._physicalCount-1},get _hiddenContentSize(){return this._physicalSize-this._viewportHeight},get _maxScrollTop(){return this._estScrollHeight-this._viewportHeight+this._scrollOffset},get _maxVirtualStart(){return Math.max(0,this._virtualCount-this._physicalCount)},get _virtualStart(){return this._virtualStartVal||0},set _virtualStart(c){this._virtualStartVal=c=this._clamp(c,0,this._maxVirtualStart)},get _physicalStart(){return this._physicalStartVal||
0},set _physicalStart(c){c%=this._physicalCount;0>c&&(c=this._physicalCount+c);this._physicalStartVal=c},get _physicalEnd(){return(this._physicalStart+this._physicalCount-1)%this._physicalCount},get _physicalCount(){return this._physicalCountVal||0},set _physicalCount(c){this._physicalCountVal=c},get _optPhysicalSize(){return 0===this._viewportHeight?Infinity:this._viewportHeight*this._maxPages},get _isVisible(){return!(!this.offsetWidth&&!this.offsetHeight)},get firstVisibleIndex(){let c=this._firstVisibleIndexVal;
if(null==c){let a=this._physicalTop+this._scrollOffset;this._firstVisibleIndexVal=c=this._iterateItems((b,d)=>{a+=this._getPhysicalSizeIncrement(b);if(a>this._scrollPosition)return d})||0}return c},get lastVisibleIndex(){let c=this._lastVisibleIndexVal;if(null==c){let a=this._physicalTop+this._scrollOffset;this._iterateItems((b,d)=>{a<this._scrollBottom&&(c=d);a+=this._getPhysicalSizeIncrement(b)});this._lastVisibleIndexVal=c}return c},get _scrollOffset(){return this._scrollerPaddingTop+this.scrollOffset},
_scrollHandler(){var c=Math.max(0,Math.min(this._maxScrollTop,this._scrollTop));let a=c-this._scrollPosition;var b=0<=a;this._scrollPosition=c;this._lastVisibleIndexVal=this._firstVisibleIndexVal=null;Math.abs(a)>this._physicalSize&&0<this._physicalSize?(a-=this._scrollOffset,b=Math.round(a/this._physicalAverage),this._virtualStart+=b,this._physicalStart+=b,this._physicalTop=Math.min(Math.floor(this._virtualStart)*this._physicalAverage,this._scrollPosition),this._update()):0<this._physicalCount&&
(c=this._getReusables(b),b?(this._physicalTop=c.physicalTop,this._virtualStart+=c.indexes.length,this._physicalStart+=c.indexes.length):(this._virtualStart-=c.indexes.length,this._physicalStart-=c.indexes.length),this._update(c.indexes,b?null:c.indexes),this._debounce("_increasePoolIfNeeded",this._increasePoolIfNeeded.bind(this,0),I))},_getReusables(c){let a;let b;const d=[],e=this._hiddenContentSize*this._ratio,f=this._virtualStart,g=this._virtualEnd,h=this._physicalCount;let k=this._physicalTop+
this._scrollOffset;var l=this._physicalBottom+this._scrollOffset;const m=this._scrollPosition,n=this._scrollBottom;c?(a=this._physicalStart,l=m-k):(a=this._physicalEnd,l-=n);for(;;){b=this._getPhysicalSizeIncrement(a);l-=b;if(d.length>=h||l<=e)break;if(c){if(g+d.length+1>=this._virtualCount)break;if(k+b>=m-this._scrollOffset)break;d.push(a);k+=b;a=(a+1)%h}else{if(0>=f-d.length)break;if(k+this._physicalSize-b<=n)break;d.push(a);k-=b;a=0===a?h-1:a-1}}return{indexes:d,physicalTop:k-this._scrollOffset}},
_update(c,a){if(!(c&&0===c.length||0===this._physicalCount)){this._assignModels(c);this._updateMetrics(c);if(a)for(;a.length;)c=a.pop(),this._physicalTop-=this._getPhysicalSizeIncrement(c);this._positionItems();this._updateScrollerSize()}},_isClientFull(){return 0!==this._scrollBottom&&this._physicalBottom-1>=this._scrollBottom&&this._physicalTop<=this._scrollPosition},_increasePoolIfNeeded(c){c=this._clamp(this._physicalCount+c,3,this._virtualCount-this._virtualStart)-this._physicalCount;var a=Math.round(.5*
this._physicalCount);if(!(0>c)){if(0<c){a=window.performance.now();[].push.apply(this._physicalItems,this._createPool(c));for(let b=0;b<c;b++)this._physicalSizes.push(0);this._physicalCount+=c;this._physicalStart>this._physicalEnd&&this._isIndexRendered(this._focusedVirtualIndex)&&this._getPhysicalIndex(this._focusedVirtualIndex)<this._physicalEnd&&(this._physicalStart+=c);this._update();this._templateCost=(window.performance.now()-a)/c;a=Math.round(.5*this._physicalCount)}this._virtualEnd>=this._virtualCount-
1||0===a||(this._isClientFull()?this._physicalSize<this._optPhysicalSize&&this._debounce("_increasePoolIfNeeded",this._increasePoolIfNeeded.bind(this,this._clamp(Math.round(50/this._templateCost),1,a)),Ic):this._debounce("_increasePoolIfNeeded",this._increasePoolIfNeeded.bind(this,a),I))}},_render(){if(this.isAttached&&this._isVisible)if(0!==this._physicalCount){const c=this._getReusables(!0);this._physicalTop=c.physicalTop;this._virtualStart+=c.indexes.length;this._physicalStart+=c.indexes.length;
this._update(c.indexes);this._update();this._increasePoolIfNeeded(0)}else 0<this._virtualCount&&(this.updateViewportBoundaries(),this._increasePoolIfNeeded(3))},_itemsChanged(c){"items"===c.path&&(this._physicalTop=this._virtualStart=0,this._virtualCount=this.items?this.items.length:0,this._physicalIndexForKey={},this._lastVisibleIndexVal=this._firstVisibleIndexVal=null,this._physicalItems||(this._physicalItems=[]),this._physicalSizes||(this._physicalSizes=[]),this._physicalStart=0,this._scrollTop>
this._scrollOffset&&this._resetScrollPosition(0),this._debounce("_render",this._render,J))},_iterateItems(c,a){let b,d,e,f;if(2===arguments.length&&a)for(f=0;f<a.length;f++){if(b=a[f],d=this._computeVidx(b),null!=(e=c.call(this,b,d)))return e}else{b=this._physicalStart;for(d=this._virtualStart;b<this._physicalCount;b++,d++)if(null!=(e=c.call(this,b,d)))return e;for(b=0;b<this._physicalStart;b++,d++)if(null!=(e=c.call(this,b,d)))return e}},_computeVidx(c){return c>=this._physicalStart?this._virtualStart+
(c-this._physicalStart):this._virtualStart+(this._physicalCount-this._physicalStart)+c},_positionItems(){this._adjustScrollPosition();let c=this._physicalTop;this._iterateItems(a=>{this.translate3d(0,`${c}px`,0,this._physicalItems[a]);c+=this._physicalSizes[a]})},_getPhysicalSizeIncrement(c){return this._physicalSizes[c]},_adjustScrollPosition(){const c=0===this._virtualStart?this._physicalTop:Math.min(this._scrollPosition+this._physicalTop,0);if(0!==c){this._physicalTop-=c;const a=this._scrollPosition;
!Ie&&0<a&&this._resetScrollPosition(a-c)}},_resetScrollPosition(c){this.scrollTarget&&0<=c&&(this._scrollPosition=this._scrollTop=c)},_updateScrollerSize(c){const a=this._physicalBottom+Math.max(this._virtualCount-this._physicalCount-this._virtualStart,0)*this._physicalAverage;this._estScrollHeight=a;if(c||0===this._scrollHeight||this._scrollPosition>=a-this._physicalSize||Math.abs(a-this._scrollHeight)>=this._viewportHeight)this.$.items.style.height=`${a}px`,this._scrollHeight=a},scrollToIndex(c){if(!("number"!==
typeof c||0>c||c>this.items.length-1)&&(Ca(),0!==this._physicalCount)){c=this._clamp(c,0,this._virtualCount-1);if(!this._isIndexRendered(c)||c>=this._maxVirtualStart)this._virtualStart=c-1;this._assignModels();this._updateMetrics();this._physicalTop=this._virtualStart*this._physicalAverage;for(var a=this._physicalStart,b=this._virtualStart,d=0,e=this._hiddenContentSize;b<c&&d<=e;)d+=this._getPhysicalSizeIncrement(a),a=(a+1)%this._physicalCount,b+=1;this._updateScrollerSize(!0);this._positionItems();
this._resetScrollPosition(this._physicalTop+this._scrollOffset+d);this._increasePoolIfNeeded(0);this._lastVisibleIndexVal=this._firstVisibleIndexVal=null}},_resetAverage(){this._physicalAverageCount=this._physicalAverage=0},_resizeHandler(){this._debounce("_render",()=>{this._lastVisibleIndexVal=this._firstVisibleIndexVal=null;this._isVisible?(this.updateViewportBoundaries(),this.toggleScrollListener(!0),this._resetAverage(),this._render()):this.toggleScrollListener(!1)},J)},_isIndexRendered(c){return c>=
this._virtualStart&&c<=this._virtualEnd},_getPhysicalIndex(c){return(this._physicalStart+(c-this._virtualStart))%this._physicalCount},_clamp(c,a,b){return Math.min(b,Math.max(a,c))},_debounce(c,a,b){this._debouncers||(this._debouncers={});this._debouncers[c]=w.debounce(this._debouncers[c],b,a.bind(this));ja.add(this._debouncers[c])}});class Je{constructor(c){this.__adapter=new Yc(c)}get firstVisibleIndex(){return this.__adapter.adjustedFirstVisibleIndex}get lastVisibleIndex(){return this.__adapter.adjustedLastVisibleIndex}get size(){return this.__adapter.size}set size(c){this.__adapter.size=
c}scrollToIndex(c){this.__adapter.scrollToIndex(c)}update(c=0,a=this.size-1){this.__adapter.update(c,a)}flush(){this.__adapter.flush()}}const Ke=c=>class extends c{static get properties(){return{accessibleName:{type:String}}}static get observers(){return["_a11yUpdateGridSize(size, _columnTree)"]}_a11yGetHeaderRowCount(a){return a.filter(b=>b.some(d=>d.headerRenderer||d.path&&null!==d.header||d.header)).length}_a11yGetFooterRowCount(a){return a.filter(b=>b.some(d=>d.headerRenderer)).length}_a11yUpdateGridSize(a,
b){if(void 0!==a&&void 0!==b){var d=b[b.length-1];this.$.table.setAttribute("aria-rowcount",a+this._a11yGetHeaderRowCount(b)+this._a11yGetFooterRowCount(b));this.$.table.setAttribute("aria-colcount",d&&d.length||0);this._a11yUpdateHeaderRows();this._a11yUpdateFooterRows()}}_a11yUpdateHeaderRows(){E(this.$.header,(a,b)=>{a.setAttribute("aria-rowindex",b+1)})}_a11yUpdateFooterRows(){E(this.$.footer,(a,b)=>{a.setAttribute("aria-rowindex",this._a11yGetHeaderRowCount(this._columnTree)+this.size+b+1)})}_a11yUpdateRowRowindex(a,
b){a.setAttribute("aria-rowindex",b+this._a11yGetHeaderRowCount(this._columnTree)+1)}_a11yUpdateRowSelected(a,b){a.setAttribute("aria-selected",!!b);la(a,d=>{d.setAttribute("aria-selected",!!b)})}_a11yUpdateRowExpanded(a){this.__isRowExpandable(a)?a.setAttribute("aria-expanded","false"):this.__isRowCollapsible(a)?a.setAttribute("aria-expanded","true"):a.removeAttribute("aria-expanded")}_a11yUpdateRowLevel(a,b){0<b||this.__isRowCollapsible(a)||this.__isRowExpandable(a)?a.setAttribute("aria-level",
b+1):a.removeAttribute("aria-level")}_a11ySetRowDetailsCell(a,b){la(a,d=>{d!==b&&d.setAttribute("aria-controls",b.id)})}_a11yUpdateCellColspan(a,b){a.setAttribute("aria-colspan",Number(b))}_a11yUpdateSorters(){Array.from(this.querySelectorAll("vaadin-grid-sorter")).forEach(a=>{let b=a.parentNode;for(;b&&"vaadin-grid-cell-content"!==b.localName;)b=b.parentNode;b&&b.assignedSlot&&b.assignedSlot.parentNode.setAttribute("aria-sort",{asc:"ascending",desc:"descending"}[String(a.direction)]||"none")})}},
Le=c=>class extends c{static get properties(){return{activeItem:{type:Object,notify:!0,value:null,sync:!0}}}ready(){super.ready();this.$.scroller.addEventListener("click",this._onClick.bind(this));this.addEventListener("cell-activate",this._activateItem.bind(this));this.addEventListener("row-activate",this._activateItem.bind(this))}_activateItem(a){if(a=(a=a.detail.model)?a.item:null)this.activeItem=this._itemsEqual(this.activeItem,a)?null:a}_shouldPreventCellActivationOnClick(a){const {cell:b}=this._getGridEventLocation(a);
return a.defaultPrevented||!b||b.getAttribute("part").includes("details-cell")||b===this.$.emptystatecell||b._content.contains(this.getRootNode().activeElement)||this._isFocusable(a.target)||a.target instanceof HTMLLabelElement}_onClick(a){this._shouldPreventCellActivationOnClick(a)||({cell:a}=this._getGridEventLocation(a),a&&this.dispatchEvent(new CustomEvent("cell-activate",{detail:{model:this.__getRowModel(a.parentElement)}})))}_isFocusable(a){var b;if(b=a.offsetParent&&!a.part.contains("body-cell"))b=
a.matches('[tabindex\x3d"-1"]')?!1:a.matches("input, select, textarea, button, object")?a.matches(":not([disabled])"):a.matches("a[href], area[href], iframe, [tabindex], [contentEditable]");return b&&"hidden"!==getComputedStyle(a).visibility}},Me=c=>(a,b)=>{let d=c?[...c]:[];a.filters&&ic(a.filters,"filtering",d)&&(d=Ld(d,a.filters));Array.isArray(a.sortOrders)&&a.sortOrders.length&&ic(a.sortOrders,"sorting",d)&&(d=Kd(d,a.sortOrders));var e=Math.min(d.length,a.pageSize);a=a.page*e;e=d.slice(a,a+e);
b(e,d.length)},Ne=c=>class extends c{static get properties(){return{items:{type:Array,sync:!0}}}static get observers(){return["__dataProviderOrItemsChanged(dataProvider, items, isAttached, items.*)"]}__setArrayDataProvider(a){const b=Me(this.items);b.__items=a;this._arrayDataProvider=b;this.size=a.length;this.dataProvider=b}_onDataProviderPageReceived(){super._onDataProviderPageReceived();this._arrayDataProvider&&(this.size=this._flatSize)}__dataProviderOrItemsChanged(a,b,d){d&&(this._arrayDataProvider?
a!==this._arrayDataProvider?this.items=this._arrayDataProvider=void 0:b?this._arrayDataProvider.__items===b?this.clearCache():this.__setArrayDataProvider(b):(this.dataProvider=this._arrayDataProvider=void 0,this.size=0,this.clearCache()):b&&this.__setArrayDataProvider(b))}},mc="string"===typeof document.head.style.touchAction,nb=["mousedown","mousemove","mouseup","click"],Nd=[0,1,4,2];try{var Zc=1===(new MouseEvent("test",{buttons:1})).buttons}catch(c){Zc=!1}const Md=Zc;(function(){try{const c=Object.defineProperty({},
"passive",{get(){}});window.addEventListener("test",null,c);window.removeEventListener("test",null,c)}catch(c){}})();const Qd=navigator.userAgent.match(/iP(?:[oa]d|hone)|Android/u),Sd={button:!0,command:!0,fieldset:!0,input:!0,keygen:!0,optgroup:!0,option:!0,select:!0,textarea:!0},M={mouse:{target:null,mouseIgnoreJob:null},touch:{x:0,y:0,id:-1,scrollDecided:!1}},lc=window.ShadyDOM&&window.ShadyDOM.noPatch?window.ShadyDOM.composedPath:c=>c.composedPath&&c.composedPath()||[],ob={},aa=[];pb({name:"downup",
deps:["mousedown","touchstart","touchend"],flow:{start:["mousedown","touchstart"],end:["mouseup","touchend"]},emits:["down","up"],info:{movefn:null,upfn:null},reset(){oa(this.info)},mousedown(c){if(Z(c)){var a=R(c),b=this;kc(this.info,d=>{Z(d)||(ya("up",a,d),oa(b.info))},d=>{Z(d)&&ya("up",a,d);oa(b.info)});ya("down",a,c)}},touchstart(c){ya("down",R(c),c.changedTouches[0],c)},touchend(c){ya("up",R(c),c.changedTouches[0],c)}});pb({name:"track",touchAction:"none",deps:["mousedown","touchstart","touchmove",
"touchend"],flow:{start:["mousedown","touchstart"],end:["mouseup","touchend"]},emits:["track"],info:{x:0,y:0,state:"start",started:!1,moves:[],addMove(c){2<this.moves.length&&this.moves.shift();this.moves.push(c)},movefn:null,upfn:null,prevent:!1},reset(){this.info.state="start";this.info.started=!1;this.info.moves=[];this.info.x=0;this.info.y=0;this.info.prevent=!1;oa(this.info)},mousedown(c){if(Z(c)){var a=R(c),b=this,d=e=>{const f=e.clientX,g=e.clientY;nc(b.info,f,g)&&(b.info.state=b.info.started?
"mouseup"===e.type?"end":"track":"start","start"===b.info.state&&Na("tap"),b.info.addMove({x:f,y:g}),Z(e)||(b.info.state="end",oa(b.info)),a&&rb(b.info,a,e),b.info.started=!0)};kc(this.info,d,e=>{b.info.started&&d(e);oa(b.info)});this.info.x=c.clientX;this.info.y=c.clientY}},touchstart(c){c=c.changedTouches[0];this.info.x=c.clientX;this.info.y=c.clientY},touchmove(c){const a=R(c);c=c.changedTouches[0];const b=c.clientX,d=c.clientY;nc(this.info,b,d)&&("start"===this.info.state&&Na("tap"),this.info.addMove({x:b,
y:d}),rb(this.info,a,c),this.info.state="track",this.info.started=!0)},touchend(c){const a=R(c);c=c.changedTouches[0];this.info.started&&(this.info.state="end",this.info.addMove({x:c.clientX,y:c.clientY}),rb(this.info,a,c))}});pb({name:"tap",deps:["mousedown","click","touchstart","touchend"],flow:{start:["mousedown","touchstart"],end:["click","touchend"]},emits:["tap"],info:{x:NaN,y:NaN,prevent:!1},reset(){this.info.x=NaN;this.info.y=NaN;this.info.prevent=!1},mousedown(c){Z(c)&&(this.info.x=c.clientX,
this.info.y=c.clientY)},click(c){Z(c)&&oc(this.info,c)},touchstart(c){c=c.changedTouches[0];this.info.x=c.clientX;this.info.y=c.clientY},touchend(c){oc(this.info,c.changedTouches[0],c)}});const Oe=c=>class extends c{static get properties(){return{columnReorderingAllowed:{type:Boolean,value:!1},_orderBaseScope:{type:Number,value:1E7}}}static get observers(){return["_updateOrders(_columnTree)"]}ready(){super.ready();xa(this,"track",this._onTrackEvent);this._reorderGhost=this.shadowRoot.querySelector('[part\x3d"reorder-ghost"]');
this.addEventListener("touchstart",this._onTouchStart.bind(this));this.addEventListener("touchmove",this._onTouchMove.bind(this));this.addEventListener("touchend",this._onTouchEnd.bind(this));this.addEventListener("contextmenu",this._onContextMenu.bind(this))}_onContextMenu(a){this.hasAttribute("reordering")&&(a.preventDefault(),Uc||this._onTrackEnd())}_onTouchStart(a){this._startTouchReorderTimeout=setTimeout(()=>{this._onTrackStart({detail:{x:a.touches[0].clientX,y:a.touches[0].clientY}})},100)}_onTouchMove(a){this._draggedColumn&&
a.preventDefault();clearTimeout(this._startTouchReorderTimeout)}_onTouchEnd(){clearTimeout(this._startTouchReorderTimeout);this._onTrackEnd()}_onTrackEvent(a){if("start"===a.detail.state){var b=a.composedPath();(b=b[b.indexOf(this.$.header)-2])&&b._content&&!b._content.contains(this.getRootNode().activeElement)&&!this.$.scroller.hasAttribute("column-resizing")&&(this._touchDevice||this._onTrackStart(a))}else"track"===a.detail.state?this._onTrack(a):"end"===a.detail.state&&this._onTrackEnd(a)}_onTrackStart(a){if(this.columnReorderingAllowed){var b=
a.composedPath&&a.composedPath();if((!b||!b.some(d=>d.hasAttribute&&d.hasAttribute("draggable")))&&(b=this._cellFromPoint(a.detail.x,a.detail.y))&&b.getAttribute("part").includes("header-cell")){this.toggleAttribute("reordering",!0);for(this._draggedColumn=b._column;1===this._draggedColumn.parentElement.childElementCount;)this._draggedColumn=this._draggedColumn.parentElement;this._setSiblingsReorderStatus(this._draggedColumn,"allowed");this._draggedColumn._reorderStatus="dragging";this._updateGhost(b);
this._reorderGhost.style.visibility="visible";this._updateGhostPosition(a.detail.x,this._touchDevice?a.detail.y-50:a.detail.y);this._autoScroller()}}}_onTrack(a){if(this._draggedColumn){var b=this._cellFromPoint(a.detail.x,a.detail.y);if(b){var d=this._getTargetColumn(b,this._draggedColumn);if(this._isSwapAllowed(this._draggedColumn,d)&&this._isSwappableByPosition(d,a.detail.x)){b=this._columnTree.findIndex(h=>h.includes(d));b=this._getColumnsInOrder(b);var e=b.indexOf(this._draggedColumn);const f=
b.indexOf(d),g=e<f?1:-1;for(;e!==f;e+=g)this._swapColumnOrders(this._draggedColumn,b[e+g])}this._updateGhostPosition(a.detail.x,this._touchDevice?a.detail.y-50:a.detail.y);this._lastDragClientX=a.detail.x}}}_onTrackEnd(){this._draggedColumn&&(this.toggleAttribute("reordering",!1),this._draggedColumn._reorderStatus="",this._setSiblingsReorderStatus(this._draggedColumn,""),this._lastDragClientX=this._draggedColumn=null,this._reorderGhost.style.visibility="hidden",this.dispatchEvent(new CustomEvent("column-reorder",
{detail:{columns:this._getColumnsInOrder()}})))}_getColumnsInOrder(a=this._columnTree.length-1){return this._columnTree[a].filter(b=>!b.hidden).sort((b,d)=>b._order-d._order)}_cellFromPoint(a=0,b=0){this._draggedColumn||this.$.scroller.toggleAttribute("no-content-pointer-events",!0);a=this.shadowRoot.elementFromPoint(a,b);this.$.scroller.toggleAttribute("no-content-pointer-events",!1);return this._getCellFromElement(a)}_getCellFromElement(a){if(a){if(a._column)return a;const {parentElement:b}=a;if(b&&
b._focusButton===a)return b}return null}_updateGhostPosition(a,b){const d=this._reorderGhost.getBoundingClientRect();a-=d.width/2;b-=d.height/2;const e=parseInt(this._reorderGhost._left||0),f=parseInt(this._reorderGhost._top||0);this._reorderGhost._left=e-(d.left-a);this._reorderGhost._top=f-(d.top-b);this._reorderGhost.style.transform=`translate(${this._reorderGhost._left}px, ${this._reorderGhost._top}px)`}_updateGhost(a){const b=this._reorderGhost;b.textContent=a._content.innerText;const d=window.getComputedStyle(a);
"boxSizing display width height background alignItems padding border flex-direction overflow".split(" ").forEach(e=>{b.style[e]=d[e]});return b}_updateOrders(a){void 0!==a&&(a[0].forEach(b=>{b._order=0}),fc(a[0],this._orderBaseScope,0))}_setSiblingsReorderStatus(a,b){E(a.parentNode,d=>{/column/u.test(d.localName)&&this._isSwapAllowed(d,a)&&(d._reorderStatus=b)})}_autoScroller(){if(this._lastDragClientX){const a=this._lastDragClientX-this.getBoundingClientRect().right+50,b=this.getBoundingClientRect().left-
this._lastDragClientX+50;0<a?this.$.table.scrollLeft+=a/10:0<b&&(this.$.table.scrollLeft-=b/10)}this._draggedColumn&&setTimeout(()=>this._autoScroller(),10)}_isSwapAllowed(a,b){if(a&&b){const d=a.parentElement===b.parentElement,e=a.frozen&&b.frozen||a.frozenToEnd&&b.frozenToEnd||!a.frozen&&!a.frozenToEnd&&!b.frozen&&!b.frozenToEnd;return a!==b&&d&&e}}_isSwappableByPosition(a,b){var d=Array.from(this.$.header.querySelectorAll('tr:not([hidden]) [part~\x3d"cell"]')).find(f=>a.contains(f._column));const e=
this.$.header.querySelector("tr:not([hidden]) [reorder-status\x3ddragging]").getBoundingClientRect();d=d.getBoundingClientRect();return d.left>e.left?b>d.right-e.width:b<d.left+e.width}_swapColumnOrders(a,b){[a._order,b._order]=[b._order,a._order];this._debounceUpdateFrozenColumn();this._updateFirstAndLastColumn()}_getTargetColumn(a,b){if(a&&b){let d=a._column;for(;d.parentElement!==b.parentElement&&d!==this;)d=d.parentElement;return d.parentElement===b.parentElement?d:a._column}}},Pe=c=>class extends c{ready(){super.ready();
const a=this.$.scroller;xa(a,"track",this._onHeaderTrack.bind(this));a.addEventListener("touchmove",b=>a.hasAttribute("column-resizing")&&b.preventDefault());a.addEventListener("contextmenu",b=>"resize-handle"===b.target.getAttribute("part")&&b.preventDefault());a.addEventListener("mousedown",b=>"resize-handle"===b.target.getAttribute("part")&&b.preventDefault())}_onHeaderTrack(a){var b=a.target;if("resize-handle"===b.getAttribute("part")){let h=b.parentElement._column;for(this.$.scroller.toggleAttribute("column-resizing",
!0);"vaadin-grid-column-group"===h.localName;)h=h._childColumns.slice(0).sort((l,m)=>l._order-m._order).filter(l=>!l.hidden).pop();b=this.__isRTL;var d=a.detail.x,e=Array.from(this.$.header.querySelectorAll('[part~\x3d"row"]:last-child [part~\x3d"cell"]'));const k=e.find(l=>l._column===h);if(k.offsetWidth){var f=getComputedStyle(k._content);f=10+parseInt(f.paddingLeft)+parseInt(f.paddingRight)+parseInt(f.borderLeftWidth)+parseInt(f.borderRightWidth)+parseInt(f.marginLeft)+parseInt(f.marginRight);
var g=k.offsetWidth;const l=k.getBoundingClientRect();g=k.hasAttribute("frozen-to-end")?g+(b?d-l.right:l.left-d):g+(b?l.left-d:d-l.right);h.width=`${Math.max(f,g)}px`;h.flexGrow=0}e.sort((l,m)=>l._column._order-m._column._order).forEach((l,m,n)=>{m<n.indexOf(k)&&(l._column.width=`${l.offsetWidth}px`,l._column.flexGrow=0)});(e=this._frozenToEndCells[0])&&this.$.table.scrollWidth>this.$.table.offsetWidth&&(e=e.getBoundingClientRect(),d-=b?e.right:e.left,b&&0>=d||!b&&0<=d)&&(this.$.table.scrollLeft+=
d);"end"===a.detail.state&&(this.$.scroller.toggleAttribute("column-resizing",!1),this.dispatchEvent(new CustomEvent("column-resize",{detail:{resizedColumn:h}})));this._resizeHandler()}}};class $c{constructor(c,a,b,d,e){A._defineProperty(this,"context",void 0);A._defineProperty(this,"pageSize",void 0);A._defineProperty(this,"items",[]);A._defineProperty(this,"pendingRequests",{});A._defineProperty(this,"__subCacheByIndex",{});A._defineProperty(this,"__size",0);A._defineProperty(this,"__flatSize",
0);this.context=c;this.pageSize=a;this.size=b;this.parentCache=d;this.parentCacheIndex=e;this.__flatSize=b||0}get parentItem(){return this.parentCache&&this.parentCache.items[this.parentCacheIndex]}get subCaches(){return Object.values(this.__subCacheByIndex)}get isLoading(){return 0<Object.keys(this.pendingRequests).length?!0:this.subCaches.some(c=>c.isLoading)}get flatSize(){return this.__flatSize}get effectiveSize(){console.warn("\x3cvaadin-grid\x3e The `effectiveSize` property of ItemCache is deprecated and will be removed in Vaadin 25.");
return this.flatSize}get size(){return this.__size}set size(c){if(this.__size!==c){this.__size=c;if(void 0!==this.context.placeholder){this.items.length=c||0;for(let a=0;a<c;a++){let b,d;(b=this.items)[d=a]||(b[d]=this.context.placeholder)}}Object.keys(this.pendingRequests).forEach(a=>{parseInt(a)*this.pageSize>=this.size&&delete this.pendingRequests[a]})}}recalculateFlatSize(){this.__flatSize=!this.parentItem||this.context.isExpanded(this.parentItem)?this.size+this.subCaches.reduce((c,a)=>{a.recalculateFlatSize();
return c+a.flatSize},0):0}setPage(c,a){const b=c*this.pageSize;a.forEach((d,e)=>{e=b+e;if(void 0===this.size||e<this.size)this.items[e]=d})}getSubCache(c){return this.__subCacheByIndex[c]}removeSubCache(c){delete this.__subCacheByIndex[c]}removeSubCaches(){this.__subCacheByIndex={}}createSubCache(c){const a=new $c(this.context,this.pageSize,0,this,c);return this.__subCacheByIndex[c]=a}getFlatIndex(c){const a=Math.max(0,Math.min(this.size-1,c));return this.subCaches.reduce((b,d)=>a>d.parentCacheIndex?
b+d.flatSize:b,a)}getItemForIndex(c){console.warn("\x3cvaadin-grid\x3e The `getItemForIndex` method of ItemCache is deprecated and will be removed in Vaadin 25.");({item:c}=Oa(this,c));return c}getCacheAndIndex(c){console.warn("\x3cvaadin-grid\x3e The `getCacheAndIndex` method of ItemCache is deprecated and will be removed in Vaadin 25.");const {cache:a,index:b}=Oa(this,c);return{cache:a,scaledIndex:b}}updateSize(){console.warn("\x3cvaadin-grid\x3e The `updateSize` method of ItemCache is deprecated and will be removed in Vaadin 25.");
this.recalculateFlatSize()}ensureSubCacheForScaledIndex(c){console.warn("\x3cvaadin-grid\x3e The `ensureSubCacheForScaledIndex` method of ItemCache is deprecated and will be removed in Vaadin 25.");this.getSubCache(c)||(c=this.createSubCache(c),this.context.__controller.__loadCachePage(c,0))}get grid(){console.warn("\x3cvaadin-grid\x3e The `grid` property of ItemCache is deprecated and will be removed in Vaadin 25.");return this.context.__controller.host}get itemCaches(){console.warn("\x3cvaadin-grid\x3e The `itemCaches` property of ItemCache is deprecated and will be removed in Vaadin 25.");
return this.__subCacheByIndex}}class Qe extends EventTarget{constructor(c,{size:a,pageSize:b,isExpanded:d,getItemId:e,isPlaceholder:f,placeholder:g,dataProvider:h,dataProviderParams:k}){super();A._defineProperty(this,"host",void 0);A._defineProperty(this,"dataProvider",void 0);A._defineProperty(this,"dataProviderParams",void 0);A._defineProperty(this,"pageSize",void 0);A._defineProperty(this,"isExpanded",void 0);A._defineProperty(this,"getItemId",void 0);A._defineProperty(this,"rootCache",void 0);
A._defineProperty(this,"placeholder",void 0);A._defineProperty(this,"isPlaceholder",void 0);this.host=c;this.pageSize=b;this.getItemId=e;this.isExpanded=d;this.placeholder=g;this.isPlaceholder=f;this.dataProvider=h;this.dataProviderParams=k;this.rootCache=this.__createRootCache(a)}get flatSize(){return this.rootCache.flatSize}get __cacheContext(){return{isExpanded:this.isExpanded,placeholder:this.placeholder,__controller:this}}isLoading(){return this.rootCache.isLoading}setPageSize(c){this.pageSize=
c;this.clearCache()}setDataProvider(c){this.dataProvider=c;this.clearCache()}recalculateFlatSize(){this.rootCache.recalculateFlatSize()}clearCache(){this.rootCache=this.__createRootCache(this.rootCache.size)}getFlatIndexContext(c){return Oa(this.rootCache,c)}getItemContext(c){return pc({getItemId:this.getItemId},this.rootCache,c)}getFlatIndexByPath(c){return qc(this.rootCache,c)}ensureFlatIndexLoaded(c){const {cache:a,page:b,item:d}=this.getFlatIndexContext(c);this.__isItemLoaded(d)||this.__loadCachePage(a,
b)}ensureFlatIndexHierarchy(c){const {cache:a,item:b,index:d}=this.getFlatIndexContext(c);this.__isItemLoaded(b)&&this.isExpanded(b)&&!a.getSubCache(d)&&(c=a.createSubCache(d),this.__loadCachePage(c,0))}loadFirstPage(){this.__loadCachePage(this.rootCache,0)}__createRootCache(c){return new $c(this.__cacheContext,this.pageSize,c)}__loadCachePage(c,a){if(this.dataProvider&&!c.pendingRequests[a]){var b={page:a,pageSize:this.pageSize,parentItem:c.parentItem};this.dataProviderParams&&(b={...b,...this.dataProviderParams()});
var d=(e,f)=>{c.pendingRequests[a]===d&&(void 0!==f?c.size=f:b.parentItem&&(c.size=e.length),c.setPage(a,e),this.recalculateFlatSize(),this.dispatchEvent(new CustomEvent("page-received")),delete c.pendingRequests[a],this.dispatchEvent(new CustomEvent("page-loaded")))};c.pendingRequests[a]=d;this.dispatchEvent(new CustomEvent("page-requested"));this.dataProvider(b,d)}}__isItemLoaded(c){return this.isPlaceholder?!this.isPlaceholder(c):this.placeholder?c!==this.placeholder:!!c}}const Re=c=>class extends c{static get properties(){return{size:{type:Number,
notify:!0,sync:!0},_flatSize:{type:Number,sync:!0},pageSize:{type:Number,value:50,observer:"_pageSizeChanged",sync:!0},dataProvider:{type:Object,notify:!0,observer:"_dataProviderChanged",sync:!0},loading:{type:Boolean,notify:!0,readOnly:!0,reflectToAttribute:!0},_hasData:{type:Boolean,value:!1,sync:!0},itemHasChildrenPath:{type:String,value:"children",observer:"__itemHasChildrenPathChanged",sync:!0},itemIdPath:{type:String,value:null,sync:!0},expandedItems:{type:Object,notify:!0,value:()=>[],sync:!0},
__expandedKeys:{type:Object,computed:"__computeExpandedKeys(itemIdPath, expandedItems)"}}}static get observers(){return["_sizeChanged(size)","_expandedItemsChanged(expandedItems)"]}constructor(){super();this._dataProviderController=new Qe(this,{size:this.size||0,pageSize:this.pageSize,getItemId:this.getItemId.bind(this),isExpanded:this._isExpanded.bind(this),dataProvider:this.dataProvider?this.dataProvider.bind(this):null,dataProviderParams:()=>({sortOrders:this._mapSorters(),filters:this._mapFilters()})});
this._dataProviderController.addEventListener("page-requested",this._onDataProviderPageRequested.bind(this));this._dataProviderController.addEventListener("page-received",this._onDataProviderPageReceived.bind(this));this._dataProviderController.addEventListener("page-loaded",this._onDataProviderPageLoaded.bind(this))}get _cache(){console.warn("\x3cvaadin-grid\x3e The `_cache` property is deprecated and will be removed in Vaadin 25.");return this._dataProviderController.rootCache}get _effectiveSize(){console.warn("\x3cvaadin-grid\x3e The `_effectiveSize` property is deprecated and will be removed in Vaadin 25.");
return this._flatSize}_sizeChanged(a){this._dataProviderController.rootCache.size=a;this._dataProviderController.recalculateFlatSize();this._flatSize=this._dataProviderController.flatSize}__itemHasChildrenPathChanged(a,b){(b||"children"!==a)&&this.requestContentUpdate()}_getItem(a,b){b.index=a;const {item:d}=this._dataProviderController.getFlatIndexContext(a);d?(this.__updateLoading(b,!1),this._updateItem(b,d),this._isExpanded(d)&&this._dataProviderController.ensureFlatIndexHierarchy(a)):(this.__updateLoading(b,
!0),this._dataProviderController.ensureFlatIndexLoaded(a))}__updateLoading(a,b){const d=ka(a);Ja(a,"loading",b);Q(d,"loading-row-cell",b);b&&(this._generateCellClassNames(a),this._generateCellPartNames(a))}getItemId(a){return this.itemIdPath?kb(this.itemIdPath,a):a}_isExpanded(a){return this.__expandedKeys&&this.__expandedKeys.has(this.getItemId(a))}_expandedItemsChanged(){this._dataProviderController.recalculateFlatSize();this._flatSize=this._dataProviderController.flatSize;this.__updateVisibleRows()}__computeExpandedKeys(a,
b){a=b||[];const d=new Set;a.forEach(e=>{d.add(this.getItemId(e))});return d}expandItem(a){this._isExpanded(a)||(this.expandedItems=[...this.expandedItems,a])}collapseItem(a){this._isExpanded(a)&&(this.expandedItems=this.expandedItems.filter(b=>!this._itemsEqual(b,a)))}_getIndexLevel(a=0){({level:a}=this._dataProviderController.getFlatIndexContext(a));return a}_loadPage(a,b){console.warn("\x3cvaadin-grid\x3e The `_loadPage` method is deprecated and will be removed in Vaadin 25.");this._dataProviderController.__loadCachePage(b,
a)}_onDataProviderPageRequested(){this._setLoading(!0)}_onDataProviderPageReceived(){this._flatSize!==this._dataProviderController.flatSize&&(this._shouldUpdateAllRenderedRowsAfterPageLoad=!0,this._flatSize=this._dataProviderController.flatSize);this._getRenderedRows().forEach(a=>{this._dataProviderController.ensureFlatIndexHierarchy(a.index)});this._hasData=!0}_onDataProviderPageLoaded(){this._debouncerApplyCachedData=w.debounce(this._debouncerApplyCachedData,S.after(0),()=>{this._setLoading(!1);
const a=this._shouldUpdateAllRenderedRowsAfterPageLoad;this._shouldUpdateAllRenderedRowsAfterPageLoad=!1;this._getRenderedRows().forEach(b=>{const {item:d}=this._dataProviderController.getFlatIndexContext(b.index);(d||a)&&this._getItem(b.index,b)});this.__scrollToPendingIndexes();this.__dispatchPendingBodyCellFocus()});this._dataProviderController.isLoading()||this._debouncerApplyCachedData.flush()}__debounceClearCache(){this.__clearCacheDebouncer=w.debounce(this.__clearCacheDebouncer,I,()=>this.clearCache())}clearCache(){this._dataProviderController.clearCache();
this._dataProviderController.rootCache.size=this.size||0;this._dataProviderController.recalculateFlatSize();this._hasData=!1;this.__updateVisibleRows();this.__virtualizer&&this.__virtualizer.size||this._dataProviderController.loadFirstPage()}_pageSizeChanged(a,b){this._dataProviderController.setPageSize(a);void 0!==b&&a!==b&&this.clearCache()}_checkSize(){void 0===this.size&&0===this._flatSize&&console.warn("The \x3cvaadin-grid\x3e needs the total number of items in order to display rows, which you can specify either by setting the `size` property, or by providing it to the second argument of the `dataProvider` function `callback` call.")}_dataProviderChanged(a,
b){this._dataProviderController.setDataProvider(a?a.bind(this):null);void 0!==b&&this.clearCache();this._ensureFirstPageLoaded();this._debouncerCheckSize=w.debounce(this._debouncerCheckSize,S.after(2E3),this._checkSize.bind(this))}_ensureFirstPageLoaded(){this._hasData||this._dataProviderController.loadFirstPage()}_itemsEqual(a,b){return this.getItemId(a)===this.getItemId(b)}_getItemIndexInArray(a,b){let d=-1;b.forEach((e,f)=>{this._itemsEqual(e,a)&&(d=f)});return d}scrollToIndex(...a){let b;for(;b!==
(b=this._dataProviderController.getFlatIndexByPath(a));)this._scrollToFlatIndex(b);if(this._dataProviderController.isLoading()||!this.clientHeight)this.__pendingScrollToIndexes=a}__scrollToPendingIndexes(){if(this.__pendingScrollToIndexes&&this.$.items.children.length){const a=this.__pendingScrollToIndexes;delete this.__pendingScrollToIndexes;this.scrollToIndex(...a)}}},Se=!("draggable"in document.createElement("div")),Te=c=>class extends c{static get properties(){return{dropMode:{type:String,sync:!0},
rowsDraggable:{type:Boolean,sync:!0},dragFilter:{type:Function,sync:!0},dropFilter:{type:Function,sync:!0},__dndAutoScrollThreshold:{value:50},__draggedItems:{value:()=>[]}}}static get observers(){return["_dragDropAccessChanged(rowsDraggable, dropMode, dragFilter, dropFilter, loading)"]}constructor(){super();this.__onDocumentDragStart=this.__onDocumentDragStart.bind(this)}ready(){super.ready();this.$.table.addEventListener("dragstart",this._onDragStart.bind(this));this.$.table.addEventListener("dragend",
this._onDragEnd.bind(this));this.$.table.addEventListener("dragover",this._onDragOver.bind(this));this.$.table.addEventListener("dragleave",this._onDragLeave.bind(this));this.$.table.addEventListener("drop",this._onDrop.bind(this));this.$.table.addEventListener("dragenter",a=>{this.dropMode&&(a.preventDefault(),a.stopPropagation())})}connectedCallback(){super.connectedCallback();document.addEventListener("dragstart",this.__onDocumentDragStart,{capture:!0})}disconnectedCallback(){super.disconnectedCallback();
document.removeEventListener("dragstart",this.__onDocumentDragStart,{capture:!0})}_onDragStart(a){if(this.rowsDraggable){let e=a.target;"vaadin-grid-cell-content"===e.localName&&(e=e.assignedSlot.parentNode.parentNode);if(e.parentNode===this.$.items){a.stopPropagation();this.toggleAttribute("dragging-rows",!0);if(this._safari){const f=e.style.transform;e.style.top=/translateY\((.*)\)/u.exec(f)[1];e.style.transform="none";requestAnimationFrame(()=>{e.style.top="";e.style.transform=f})}var b=e.getBoundingClientRect();
Se?a.dataTransfer.setDragImage(e):a.dataTransfer.setDragImage(e,a.clientX-b.left,a.clientY-b.top);var d=[e];this._isSelected(e._item)&&(d=this.__getViewportRows().filter(f=>this._isSelected(f._item)).filter(f=>!this.dragFilter||this.dragFilter(this.__getRowModel(f))));this.__draggedItems=d.map(f=>f._item);a.dataTransfer.setData("text",this.__formatDefaultTransferData(d));ma(e,{dragstart:1<d.length?`${d.length}`:""});this.style.setProperty("--_grid-drag-start-x",`${a.clientX-b.left+20}px`);this.style.setProperty("--_grid-drag-start-y",
`${a.clientY-b.top+10}px`);requestAnimationFrame(()=>{ma(e,{dragstart:!1});this.style.setProperty("--_grid-drag-start-x","");this.style.setProperty("--_grid-drag-start-y","");this.requestContentUpdate()});b=new CustomEvent("grid-dragstart",{detail:{draggedItems:[...this.__draggedItems],setDragData:(f,g)=>a.dataTransfer.setData(f,g),setDraggedItemsCount:f=>e.setAttribute("dragstart",f)}});b.originalEvent=a;this.dispatchEvent(b)}}}_onDragEnd(a){this.toggleAttribute("dragging-rows",!1);a.stopPropagation();
const b=new CustomEvent("grid-dragend");b.originalEvent=a;this.dispatchEvent(b);this.__draggedItems=[];this.requestContentUpdate()}_onDragLeave(a){this.dropMode&&(a.stopPropagation(),this._clearDragStyles())}_onDragOver(a){if(this.dropMode)if(this._dragOverItem=this._dropLocation=void 0,this.__dndAutoScroll(a.clientY))this._clearDragStyles();else{var b=a.composedPath().find(d=>"tr"===d.localName);if(this._flatSize&&"on-grid"!==this.dropMode)if(b&&b.parentNode===this.$.items){const d=b.getBoundingClientRect();
this._dropLocation="on-top";"between"===this.dropMode?this._dropLocation=a.clientY-d.top<d.bottom-a.clientY?"above":"below":"on-top-or-between"===this.dropMode&&(a.clientY-d.top<d.height/3?this._dropLocation="above":a.clientY-d.top>d.height/3*2&&(this._dropLocation="below"))}else{if(b||"between"!==this.dropMode&&"on-top-or-between"!==this.dropMode)return;b=Array.from(this.$.items.children).filter(d=>!d.hidden).pop();this._dropLocation="below"}else this._dropLocation="empty";b&&b.hasAttribute("drop-disabled")?
this._dropLocation=void 0:(a.stopPropagation(),a.preventDefault(),"empty"===this._dropLocation?this.toggleAttribute("dragover",!0):b?(this._dragOverItem=b._item,b.getAttribute("dragover")!==this._dropLocation&&gc(b,{dragover:this._dropLocation})):this._clearDragStyles())}}__onDocumentDragStart(a){if(a.target.contains(this)){const b=[a.target,this.$.items,this.$.scroller],d=b.map(e=>e.style.cssText);2E4<this.$.table.scrollHeight&&(this.$.scroller.style.display="none");Rc&&(a.target.style.willChange=
"transform");Eb&&(this.$.items.style.flexShrink=1);requestAnimationFrame(()=>{b.forEach((e,f)=>{e.style.cssText=d[f]})})}}__dndAutoScroll(a){if(this.__dndAutoScrolling)return!0;var b=this.$.header.getBoundingClientRect().bottom,d=this.$.footer.getBoundingClientRect().top;b=b-a+this.__dndAutoScrollThreshold;d=a-d+this.__dndAutoScrollThreshold;a=0;0<d?a=2*d:0<b&&(a=2*-b);if(a&&(b=this.$.table.scrollTop,this.$.table.scrollTop+=a,b!==this.$.table.scrollTop))return this.__dndAutoScrolling=!0,setTimeout(()=>
{this.__dndAutoScrolling=!1},20),!0}__getViewportRows(){const a=this.$.header.getBoundingClientRect().bottom,b=this.$.footer.getBoundingClientRect().top;return Array.from(this.$.items.children).filter(d=>{d=d.getBoundingClientRect();return d.bottom>a&&d.top<b})}_clearDragStyles(){this.removeAttribute("dragover");E(this.$.items,a=>{gc(a,{dragover:null})})}__updateDragSourceParts(a,b){ma(a,{"drag-source":this.__draggedItems.includes(b.item)})}_onDrop(a){if(this.dropMode){a.stopPropagation();a.preventDefault();
var b=a.dataTransfer.types&&Array.from(a.dataTransfer.types).map(d=>({type:d,data:a.dataTransfer.getData(d)}));this._clearDragStyles();b=new CustomEvent("grid-drop",{bubbles:a.bubbles,cancelable:a.cancelable,detail:{dropTargetItem:this._dragOverItem,dropLocation:this._dropLocation,dragData:b}});b.originalEvent=a;this.dispatchEvent(b)}}__formatDefaultTransferData(a){return a.map(b=>Array.from(b.children).filter(d=>!d.hidden&&-1===d.getAttribute("part").indexOf("details-cell")).sort((d,e)=>d._column._order>
e._column._order?1:-1).map(d=>d._content.textContent.trim()).filter(d=>d).join("\t")).join("\n")}_dragDropAccessChanged(){this.filterDragAndDrop()}filterDragAndDrop(){E(this.$.items,a=>{a.hidden||this._filterDragAndDrop(a,this.__getRowModel(a))})}_filterDragAndDrop(a,b){const d=this.loading||a.hasAttribute("loading"),e=!this.rowsDraggable||d||this.dragFilter&&!this.dragFilter(b);b=!this.dropMode||d||this.dropFilter&&!this.dropFilter(b);la(a,f=>{e?f._content.removeAttribute("draggable"):f._content.setAttribute("draggable",
!0)});ma(a,{"drag-disabled":!!e,"drop-disabled":!!b})}},Ue=c=>class extends c{static get properties(){return{_columnTree:Object}}ready(){super.ready();this._addNodeObserver()}_hasColumnGroups(a){return a.some(b=>"vaadin-grid-column-group"===b.localName)}_getChildColumns(a){return ea.getColumns(a)}_flattenColumnGroups(a){return a.map(b=>"vaadin-grid-column-group"===b.localName?this._getChildColumns(b):[b]).reduce((b,d)=>b.concat(d),[])}_getColumnTree(){var a=ea.getColumns(this);const b=[a];for(;this._hasColumnGroups(a);)a=
this._flattenColumnGroups(a),b.push(a);return b}_debounceUpdateColumnTree(){this.__updateColumnTreeDebouncer=w.debounce(this.__updateColumnTreeDebouncer,I,()=>this._updateColumnTree())}_updateColumnTree(){const a=this._getColumnTree();rc(a,this._columnTree)||(a.forEach(b=>{b.forEach(d=>{d.performUpdate&&d.performUpdate()})}),this._columnTree=a)}_addNodeObserver(){this._observer=new ea(this,(a,b)=>{const d=b.flatMap(e=>e._allCells);a=e=>d.filter(f=>f&&f._content.contains(e)).length;this.__removeSorters(this._sorters.filter(a));
this.__removeFilters(this._filters.filter(a));this._debounceUpdateColumnTree();this._debouncerCheckImports=w.debounce(this._debouncerCheckImports,S.after(2E3),this._checkImports.bind(this));this._ensureFirstPageLoaded()})}_checkImports(){"vaadin-grid-column-group vaadin-grid-filter vaadin-grid-filter-column vaadin-grid-tree-toggle vaadin-grid-selection-column vaadin-grid-sort-column vaadin-grid-sorter".split(" ").forEach(a=>{this.querySelector(a)&&!customElements.get(a)&&console.warn(`Make sure you have imported the required module for <${a}> element.`)})}_updateFirstAndLastColumn(){Array.from(this.shadowRoot.querySelectorAll("tr")).forEach(a=>
this._updateFirstAndLastColumnForRow(a))}_updateFirstAndLastColumnForRow(a){Array.from(a.querySelectorAll('[part~\x3d"cell"]:not([part~\x3d"details-cell"])')).sort((b,d)=>b._column._order-d._column._order).forEach((b,d,e)=>{Y(b,"first-column",0===d);Y(b,"last-column",d===e.length-1)})}_isColumnElement(a){return a.nodeType===Node.ELEMENT_NODE&&/\bcolumn\b/u.test(a.localName)}},Ve=c=>class extends c{getEventContext(a){const b={},{cell:d}=this._getGridEventLocation(a);if(!d)return b;b.section=["body",
"header","footer","details"].find(e=>-1<d.getAttribute("part").indexOf(e));d._column&&(b.column=d._column);"body"!==b.section&&"details"!==b.section||Object.assign(b,this.__getRowModel(d.parentElement));return b}},We=c=>class extends c{static get properties(){return{_filters:{type:Array,value:()=>[]}}}constructor(){super();this._filterChanged=this._filterChanged.bind(this);this.addEventListener("filter-changed",this._filterChanged)}_filterChanged(a){a.stopPropagation();this.__addFilter(a.target);
this.__applyFilters()}__removeFilters(a){0!==a.length&&(this._filters=this._filters.filter(b=>0>a.indexOf(b)),this.__applyFilters())}__addFilter(a){-1===this._filters.indexOf(a)&&this._filters.push(a)}__applyFilters(){this.dataProvider&&this.isAttached&&this.clearCache()}_mapFilters(){return this._filters.map(a=>({path:a.path,value:a.value}))}},Xe=c=>class extends c{static get properties(){return{_headerFocusable:{type:Object,observer:"_focusableChanged",sync:!0},_itemsFocusable:{type:Object,observer:"_focusableChanged",
sync:!0},_footerFocusable:{type:Object,observer:"_focusableChanged",sync:!0},_navigatingIsHidden:Boolean,_focusedItemIndex:{type:Number,value:0},_focusedColumnOrder:Number,_focusedCell:{type:Object,observer:"_focusedCellChanged",sync:!0},interacting:{type:Boolean,value:!1,reflectToAttribute:!0,readOnly:!0,observer:"_interactingChanged"}}}get __rowFocusMode(){return[this._headerFocusable,this._itemsFocusable,this._footerFocusable].some(Pa)}set __rowFocusMode(a){["_itemsFocusable","_footerFocusable",
"_headerFocusable"].forEach(b=>{var d=this[b];if(a){const e=d&&d.parentElement;Qa(d)?this[b]=e:Qa(e)&&(this[b]=e.parentElement)}else!a&&Pa(d)&&(d=d.firstElementChild,this[b]=d._focusButton||d)})}get _visibleItemsCount(){return this._lastVisibleIndex-this._firstVisibleIndex-1}ready(){super.ready();this._ios||this._android||(this.addEventListener("keydown",this._onKeyDown),this.addEventListener("keyup",this._onKeyUp),this.addEventListener("focusin",this._onFocusIn),this.addEventListener("focusout",
this._onFocusOut),this.$.table.addEventListener("focusin",this._onContentFocusIn.bind(this)),this.addEventListener("mousedown",()=>{this.toggleAttribute("navigating",!1);this._isMousedown=!0;this._focusedColumnOrder=void 0}),this.addEventListener("mouseup",()=>{this._isMousedown=!1}))}_focusableChanged(a,b){b&&b.setAttribute("tabindex","-1");a&&this._updateGridSectionFocusTarget(a)}_focusedCellChanged(a,b){b&&mb(b,"part","focused-cell");a&&Ia(a,"part","focused-cell")}_interactingChanged(){this._updateGridSectionFocusTarget(this._headerFocusable);
this._updateGridSectionFocusTarget(this._itemsFocusable);this._updateGridSectionFocusTarget(this._footerFocusable)}__updateItemsFocusable(){if(this._itemsFocusable){var a=this.shadowRoot.activeElement===this._itemsFocusable;this._getRenderedRows().forEach(b=>{if(b.index===this._focusedItemIndex)if(this.__rowFocusMode)this._itemsFocusable=b;else{var d=this._itemsFocusable.parentElement;let e=this._itemsFocusable;d&&(Qa(d)&&(e=d,d=d.parentElement),d=[...d.children].indexOf(e),this._itemsFocusable=this.__getFocusable(b,
b.children[d]))}});a&&this._itemsFocusable.focus()}}_onKeyDown(a){const b=a.key;let d;switch(b){case "ArrowUp":case "ArrowDown":case "ArrowLeft":case "ArrowRight":case "PageUp":case "PageDown":case "Home":case "End":d="Navigation";break;case "Enter":case "Escape":case "F2":d="Interaction";break;case "Tab":d="Tab";break;case " ":d="Space"}this._detectInteracting(a);this.interacting&&"Interaction"!==d&&(d=void 0);if(d)this[`_on${d}KeyDown`](a,b)}__ensureFlatIndexInViewport(a){[...this.$.items.children].find(b=>
b.index===a)?this.__scrollIntoViewport(a):this._scrollToFlatIndex(a)}__isRowExpandable(a){if(this.itemHasChildrenPath)return a=a._item,!(!a||!kb(this.itemHasChildrenPath,a)||this._isExpanded(a))}__isRowCollapsible(a){return this._isExpanded(a._item)}_onNavigationKeyDown(a,b){a.preventDefault();const d=this.__isRTL,e=a.composedPath().find(Pa),f=a.composedPath().find(Qa);let g=0;var h=0;switch(b){case "ArrowRight":g=d?-1:1;break;case "ArrowLeft":g=d?1:-1;break;case "Home":this.__rowFocusMode?h=-Infinity:
a.ctrlKey?h=-Infinity:g=-Infinity;break;case "End":this.__rowFocusMode?h=Infinity:a.ctrlKey?h=Infinity:g=Infinity;break;case "ArrowDown":h=1;break;case "ArrowUp":h=-1;break;case "PageDown":this.$.items.contains(e)&&(h=this.__getIndexInGroup(e,this._focusedItemIndex),this._scrollToFlatIndex(h));h=this._visibleItemsCount;break;case "PageUp":h=-this._visibleItemsCount}if((!this.__rowFocusMode||e)&&(this.__rowFocusMode||f)){a=d?"ArrowRight":"ArrowLeft";if(b===(d?"ArrowLeft":"ArrowRight")){if(this.__rowFocusMode){if(this.__isRowExpandable(e)){this.expandItem(e._item);
return}this.__rowFocusMode=!1;this._onCellNavigation(e.firstElementChild,0,0);return}}else if(b===a)if(this.__rowFocusMode){if(this.__isRowCollapsible(e)){this.collapseItem(e._item);return}}else if(b=[...e.children].sort((k,l)=>k._order-l._order),f===b[0]||ba(f)){this.__rowFocusMode=!0;this._onRowNavigation(e,0);return}this.__rowFocusMode?this._onRowNavigation(e,h):this._onCellNavigation(f,g,h)}}_onRowNavigation(a,b){({dstRow:a}=this.__navigateRows(b,a));a&&a.focus()}__getIndexInGroup(a,b){const d=
a.parentNode;return d===this.$.items?void 0!==b?b:a.index:[...d.children].indexOf(a)}__navigateRows(a,b,d){const e=this.__getIndexInGroup(b,this._focusedItemIndex),f=b.parentNode;var g=(f===this.$.items?this._flatSize:f.children.length)-1;let h=Math.max(0,Math.min(e+a,g));if(f!==this.$.items){if(h>e)for(;h<g&&f.children[h].hidden;)h+=1;else if(h<e)for(;0<h&&f.children[h].hidden;)--h;this.toggleAttribute("navigating",!0);return{dstRow:f.children[h]}}g=!1;d&&(d=ba(d),f===this.$.items&&(b=b._item,{item:g}=
this._dataProviderController.getFlatIndexContext(h),g=d?0===a:1===a&&this._isDetailsOpened(b)||-1===a&&h!==e&&this._isDetailsOpened(g),g!==d&&(1===a&&g||-1===a&&!g)&&(h=e)));this.__ensureFlatIndexInViewport(h);this._focusedItemIndex=h;this.toggleAttribute("navigating",!0);return{dstRow:[...f.children].find(k=>!k.hidden&&k.index===h),dstIsRowDetails:g}}_onCellNavigation(a,b,d){var e=a.parentNode;const {dstRow:f,dstIsRowDetails:g}=this.__navigateRows(d,e,a);if(f){var h=[...e.children].indexOf(a);this.$.items.contains(a)&&
(h=[...this.$.sizer.children].findIndex(m=>m._column===a._column));var k=ba(a),l=e.parentNode;e=this.__getIndexInGroup(e,this._focusedItemIndex);void 0===this._focusedColumnOrder&&(this._focusedColumnOrder=k?0:this._getColumns(l,e).filter(m=>!m.hidden)[h]._order);if(g)[...f.children].find(ba).focus();else{h=this.__getIndexInGroup(f,this._focusedItemIndex);l=this._getColumns(l,h).filter(n=>!n.hidden);h=l.map(n=>n._order).sort((n,p)=>n-p);const m=h.length-1;e=h.indexOf(h.slice(0).sort((n,p)=>Math.abs(n-
this._focusedColumnOrder)-Math.abs(p-this._focusedColumnOrder))[0]);b=0===d&&k?e:Math.max(0,Math.min(e+b,m));b!==e&&(this._focusedColumnOrder=void 0);b=l.reduce((n,p,q)=>{n[p._order]=q;return n},{})[h[b]];if(this.$.items.contains(a)){const n=this.$.sizer.children[b];this._lazyColumns&&(this.__isColumnInViewport(n._column)||n.scrollIntoView(),this.__updateColumnsBodyContentHidden(),this.__updateHorizontalScrollPosition());b=[...f.children].find(p=>p._column===n._column)}else b=f.children[b];this._scrollHorizontallyToCell(b);
b.focus()}}}_onInteractionKeyDown(a,b){var d=a.composedPath()[0];d="input"===d.localName&&!/^(button|checkbox|color|file|image|radio|range|reset|submit)$/iu.test(d.type);switch(b){case "Enter":var e=this.interacting?!d:!0;break;case "Escape":e=!1;break;case "F2":e=!this.interacting}({cell:d}=this._getGridEventLocation(a));if(this.interacting!==e&&null!==d)if(e){if(e=d._content.querySelector("[focus-target]")||[...d._content.querySelectorAll("*")].find(f=>this._isFocusable(f)))a.preventDefault(),e.focus(),
this._setInteracting(!0),this.toggleAttribute("navigating",!1)}else a.preventDefault(),this._focusedColumnOrder=void 0,d.focus(),this._setInteracting(!1),this.toggleAttribute("navigating",!0);"Escape"===b&&this._hideTooltip(!0)}_predictFocusStepTarget(a,b){var d=[this.$.table,this._headerFocusable,this.__emptyState?this.$.emptystatecell:this._itemsFocusable,this._footerFocusable,this.$.focusexit];a=d.indexOf(a);for(a+=b;0<=a&&a<=d.length-1;){let e=d[a];e&&!this.__rowFocusMode&&(e=d[a].parentNode);
if(!e||e.hidden)a+=b;else break}(d=d[a])&&!this.__isHorizontallyInViewport(d)&&(b=this._getColumnsInOrder().find(e=>this.__isColumnInViewport(e)))&&(d===this._headerFocusable?d=b._headerCell:d===this._itemsFocusable?(d=d._column._cells.indexOf(d),d=b._cells[d]):d===this._footerFocusable&&(d=b._footerCell));return d}_onTabKeyDown(a){let b=this._predictFocusStepTarget(a.composedPath()[0],a.shiftKey?-1:1);b&&(a.stopPropagation(),b===this._itemsFocusable&&(this.__ensureFlatIndexInViewport(this._focusedItemIndex),
this.__updateItemsFocusable(),b=this._itemsFocusable),b.focus(),b!==this.$.table&&b!==this.$.focusexit&&a.preventDefault(),this.toggleAttribute("navigating",!0))}_onSpaceKeyDown(a){a.preventDefault();a=a.composedPath()[0];const b=Pa(a);!b&&a._content&&a._content.firstElementChild||this.dispatchEvent(new CustomEvent(b?"row-activate":"cell-activate",{detail:{model:this.__getRowModel(b?a:a.parentElement)}}))}_onKeyUp(a){if(/^( |SpaceBar)$/u.test(a.key)&&!this.interacting){a.preventDefault();var b=a.composedPath()[0];
if(b._content&&b._content.firstElementChild){const d=this.hasAttribute("navigating");b._content.firstElementChild.dispatchEvent(new MouseEvent("click",{shiftKey:a.shiftKey,bubbles:!0,composed:!0,cancelable:!0}));this.toggleAttribute("navigating",d)}}}_onFocusIn(a){this._isMousedown||this.toggleAttribute("navigating",!0);const b=a.composedPath()[0];b===this.$.table||b===this.$.focusexit?(this._isMousedown||this._predictFocusStepTarget(b,b===this.$.table?1:-1).focus(),this._setInteracting(!1)):this._detectInteracting(a)}_onFocusOut(a){this.toggleAttribute("navigating",
!1);this._detectInteracting(a);this._hideTooltip();this._focusedCell=null}_onContentFocusIn(a){const {section:b,cell:d,row:e}=this._getGridEventLocation(a);if(d||this.__rowFocusMode)if(this._detectInteracting(a),b&&(d||e))if(this._activeRowGroup=b,b===this.$.header?this._headerFocusable=this.__getFocusable(e,d):b===this.$.items?(this._itemsFocusable=this.__getFocusable(e,d),this._focusedItemIndex=e.index):b===this.$.footer&&(this._footerFocusable=this.__getFocusable(e,d)),d){const f=this.getEventContext(a);
(this.__pendingBodyCellFocus=this.loading&&"body"===f.section)||d===this.$.emptystatecell||d.dispatchEvent(new CustomEvent("cell-focus",{bubbles:!0,composed:!0,detail:{context:f}}));this._focusedCell=d._focusButton||d;Va&&a.target===d&&this._showTooltip(a)}else this._focusedCell=null}__dispatchPendingBodyCellFocus(){this.__pendingBodyCellFocus&&this.shadowRoot.activeElement===this._itemsFocusable&&this._itemsFocusable.dispatchEvent(new Event("focusin",{bubbles:!0,composed:!0}))}__getFocusable(a,b){return this.__rowFocusMode?
a:b._focusButton||b}_detectInteracting(a){a=a.composedPath().some(b=>"slot"===b.localName&&this.shadowRoot.contains(b));this._setInteracting(a);this.__updateHorizontalScrollPosition()}_updateGridSectionFocusTarget(a){if(a){var b=this._getGridSectionFromFocusTarget(a);a.tabIndex=this.interacting&&b===this._activeRowGroup?-1:0}}_preventScrollerRotatingCellFocus(){this._activeRowGroup===this.$.items&&(this.__preventScrollerRotatingCellFocusDebouncer=w.debounce(this.__preventScrollerRotatingCellFocusDebouncer,
J,()=>{const a=this._activeRowGroup===this.$.items;this._getRenderedRows().some(b=>b.index===this._focusedItemIndex)?(this.__updateItemsFocusable(),a&&!this.__rowFocusMode&&(this._focusedCell=this._itemsFocusable),this._navigatingIsHidden&&(this.toggleAttribute("navigating",!0),this._navigatingIsHidden=!1)):a&&(this._focusedCell=null,this.hasAttribute("navigating")&&(this._navigatingIsHidden=!0,this.toggleAttribute("navigating",!1)))}))}_getColumns(a,b){let d=this._columnTree.length-1;a===this.$.header?
d=b:a===this.$.footer&&(d=this._columnTree.length-1-b);return this._columnTree[d]}__isValidFocusable(a){return this.$.table.contains(a)&&a.offsetHeight}_resetKeyboardNavigation(){!this.$&&this.performUpdate&&this.performUpdate();["header","footer"].forEach(a=>{if(!this.__isValidFocusable(this[`_${a}Focusable`])){const b=[...this.$[a].children].find(e=>e.offsetHeight),d=b?[...b.children].find(e=>!e.hidden):null;b&&d&&(this[`_${a}Focusable`]=this.__getFocusable(b,d))}});if(!this.__isValidFocusable(this._itemsFocusable)&&
this.$.items.firstElementChild){const a=this.__getFirstVisibleItem(),b=a?[...a.children].find(d=>!d.hidden):null;b&&a&&(this._focusedColumnOrder=void 0,this._itemsFocusable=this.__getFocusable(a,b))}else this.__updateItemsFocusable()}_scrollHorizontallyToCell(a){if(!(a.hasAttribute("frozen")||a.hasAttribute("frozen-to-end")||ba(a))){var b=a.getBoundingClientRect(),d=a.parentNode,e=Array.from(d.children).indexOf(a),f=this.$.table.getBoundingClientRect();a=f.left;f=f.right;for(var g=e-1;0<=g;g--){const h=
d.children[g];if(!h.hasAttribute("hidden")&&!ba(h)&&(h.hasAttribute("frozen")||h.hasAttribute("frozen-to-end"))){a=h.getBoundingClientRect().right;break}}for(e+=1;e<d.children.length;e++)if(g=d.children[e],!g.hasAttribute("hidden")&&!ba(g)&&(g.hasAttribute("frozen")||g.hasAttribute("frozen-to-end"))){f=g.getBoundingClientRect().left;break}b.left<a&&(this.$.table.scrollLeft+=Math.round(b.left-a));b.right>f&&(this.$.table.scrollLeft+=Math.round(b.right-f))}}_getGridEventLocation(a){a=a.__composedPath||
a.composedPath();const b=a.indexOf(this.$.table);return{section:1<=b?a[b-1]:null,row:2<=b?a[b-2]:null,cell:3<=b?a[b-3]:null}}_getGridSectionFromFocusTarget(a){return a===this._headerFocusable?this.$.header:a===this._itemsFocusable?this.$.items:a===this._footerFocusable?this.$.footer:null}},Ye=c=>class extends c{static get properties(){return{detailsOpenedItems:{type:Array,value:()=>[],sync:!0},rowDetailsRenderer:{type:Function,sync:!0},_detailsCells:{type:Array}}}static get observers(){return["_detailsOpenedItemsChanged(detailsOpenedItems, rowDetailsRenderer)",
"_rowDetailsRendererChanged(rowDetailsRenderer)"]}ready(){super.ready();this._detailsCellResizeObserver=new ResizeObserver(a=>{a.forEach(({target:b})=>{this._updateDetailsCellHeight(b.parentElement)});this.__virtualizer.__adapter._resizeHandler()})}_rowDetailsRendererChanged(a){a&&this._columnTree&&E(this.$.items,b=>{if(!b.querySelector("[part~\x3ddetails-cell]")){this._updateRow(b,this._columnTree[this._columnTree.length-1]);const d=this._isDetailsOpened(b._item);this._toggleDetailsCell(b,d)}})}_detailsOpenedItemsChanged(a,
b){E(this.$.items,d=>{d.hasAttribute("details-opened")?this._updateItem(d,d._item):b&&this._isDetailsOpened(d._item)&&this._updateItem(d,d._item)})}_configureDetailsCell(a){a.setAttribute("part","cell details-cell");a.toggleAttribute("frozen",!0);this._detailsCellResizeObserver.observe(a)}_toggleDetailsCell(a,b){if(a=a.querySelector('[part~\x3d"details-cell"]'))a.hidden=!b,!a.hidden&&this.rowDetailsRenderer&&(a._renderer=this.rowDetailsRenderer)}_updateDetailsCellHeight(a){const b=a.querySelector('[part~\x3d"details-cell"]');
b&&(this.__updateDetailsRowPadding(a,b),requestAnimationFrame(()=>this.__updateDetailsRowPadding(a,b)))}__updateDetailsRowPadding(a,b){b.hidden?a.style.removeProperty("padding-bottom"):a.style.setProperty("padding-bottom",`${b.offsetHeight}px`)}_updateDetailsCellHeights(){E(this.$.items,a=>{this._updateDetailsCellHeight(a)})}_isDetailsOpened(a){return this.detailsOpenedItems&&-1!==this._getItemIndexInArray(a,this.detailsOpenedItems)}openItemDetails(a){this._isDetailsOpened(a)||(this.detailsOpenedItems=
[...this.detailsOpenedItems,a])}closeItemDetails(a){this._isDetailsOpened(a)&&(this.detailsOpenedItems=this.detailsOpenedItems.filter(b=>!this._itemsEqual(b,a)))}},H=document.createElement("div");H.style.position="fixed";H.style.clip="rect(0px, 0px, 0px, 0px)";H.setAttribute("aria-live","polite");document.body.appendChild(H);let Ra;const Ze=z(c=>class extends c{ready(){super.ready();this.addEventListener("keydown",a=>{this._onKeyDown(a)});this.addEventListener("keyup",a=>{this._onKeyUp(a)})}_onKeyDown(a){switch(a.key){case "Enter":this._onEnter(a);
break;case "Escape":this._onEscape(a)}}_onKeyUp(a){}_onEnter(a){}_onEscape(a){}}),$e=c=>class extends Db(Ze(c)){get _activeKeys(){return[" "]}ready(){super.ready();xa(this,"down",a=>{this._shouldSetActive(a)&&this._setActive(!0)});xa(this,"up",()=>{this._setActive(!1)})}disconnectedCallback(){super.disconnectedCallback();this._setActive(!1)}_shouldSetActive(a){return!this.disabled}_onKeyDown(a){super._onKeyDown(a);this._shouldSetActive(a)&&this._activeKeys.includes(a.key)&&(this._setActive(!0),document.addEventListener("keyup",
b=>{this._activeKeys.includes(b.key)&&this._setActive(!1)},{once:!0}))}_setActive(a){this.toggleAttribute("active",a)}},af=z(c=>class extends c{get _keyboardActive(){return Va}ready(){this.addEventListener("focusin",a=>{this._shouldSetFocus(a)&&this._setFocused(!0)});this.addEventListener("focusout",a=>{this._shouldRemoveFocus(a)&&this._setFocused(!1)});super.ready()}disconnectedCallback(){super.disconnectedCallback();this.hasAttribute("focused")&&this._setFocused(!1)}_setFocused(a){this.toggleAttribute("focused",
a);this.toggleAttribute("focus-ring",a&&this._keyboardActive)}_shouldSetFocus(a){return!0}_shouldRemoveFocus(a){return!0}}),bf=z(c=>class extends af(Pc(c)){static get properties(){return{autofocus:{type:Boolean},focusElement:{type:Object,readOnly:!0,observer:"_focusElementChanged"},_lastTabIndex:{value:0}}}constructor(){super();this._boundOnBlur=this._onBlur.bind(this);this._boundOnFocus=this._onFocus.bind(this)}ready(){super.ready();this.autofocus&&!this.disabled&&requestAnimationFrame(()=>{this.focus();
this.setAttribute("focus-ring","")})}focus(){this.focusElement&&!this.disabled&&this.focusElement.focus()}blur(){this.focusElement&&this.focusElement.blur()}click(){this.focusElement&&!this.disabled&&this.focusElement.click()}_focusElementChanged(a,b){a?(a.disabled=this.disabled,this._addFocusListeners(a),this.__forwardTabIndex(this.tabindex)):b&&this._removeFocusListeners(b)}_addFocusListeners(a){a.addEventListener("blur",this._boundOnBlur);a.addEventListener("focus",this._boundOnFocus)}_removeFocusListeners(a){a.removeEventListener("blur",
this._boundOnBlur);a.removeEventListener("focus",this._boundOnFocus)}_onFocus(a){a.stopPropagation();this.dispatchEvent(new Event("focus"))}_onBlur(a){a.stopPropagation();this.dispatchEvent(new Event("blur"))}_shouldSetFocus(a){return a.target===this.focusElement}_shouldRemoveFocus(a){return a.target===this.focusElement}_disabledChanged(a,b){super._disabledChanged(a,b);this.focusElement&&(this.focusElement.disabled=a);a&&this.blur()}_tabindexChanged(a){this.__forwardTabIndex(a)}__forwardTabIndex(a){void 0!==
a&&this.focusElement&&(this.focusElement.tabIndex=a,-1!==a&&(this.tabindex=void 0));this.disabled&&a&&(-1!==a&&(this._lastTabIndex=a),this.tabindex=void 0)}}),tb=new Map;class cf{constructor(c){this.host=c;this.__required=!1}setTarget(c){this.__target=c;this.__setAriaRequiredAttribute(this.__required);this.__setLabelIdToAriaAttribute(this.__labelId,this.__labelId);null!=this.__labelIdFromUser&&this.__setLabelIdToAriaAttribute(this.__labelIdFromUser,this.__labelIdFromUser,!0);this.__setErrorIdToAriaAttribute(this.__errorId);
this.__setHelperIdToAriaAttribute(this.__helperId);this.setAriaLabel(this.__label)}setRequired(c){this.__setAriaRequiredAttribute(c);this.__required=c}setAriaLabel(c){this.__setAriaLabelToAttribute(c);this.__label=c}setLabelId(c,a=!1){this.__setLabelIdToAriaAttribute(c,a?this.__labelIdFromUser:this.__labelId,a);a?this.__labelIdFromUser=c:this.__labelId=c}setErrorId(c){this.__setErrorIdToAriaAttribute(c,this.__errorId);this.__errorId=c}setHelperId(c){this.__setHelperIdToAriaAttribute(c,this.__helperId);
this.__helperId=c}__setAriaLabelToAttribute(c){if(this.__target)if(c){var a=this.__target;sc(a,"aria-labelledby");a&&a.removeAttribute("aria-labelledby");this.__target.setAttribute("aria-label",c)}else if(this.__label){if(c=this.__target){a=sb("aria-labelledby");var b=a.get(c);b&&0!==b.size?Ia(c,"aria-labelledby",Ha(b)):c.removeAttribute("aria-labelledby");a.delete(c)}this.__target.removeAttribute("aria-label")}}__setLabelIdToAriaAttribute(c,a,b){ub(this.__target,"aria-labelledby",{newId:c,oldId:a,
fromUser:b})}__setErrorIdToAriaAttribute(c,a){ub(this.__target,"aria-describedby",{newId:c,oldId:a,fromUser:!1})}__setHelperIdToAriaAttribute(c,a){ub(this.__target,"aria-describedby",{newId:c,oldId:a,fromUser:!1})}__setAriaRequiredAttribute(c){this.__target&&(["input","textarea"].includes(this.__target.localName)||(c?this.__target.setAttribute("aria-required","true"):this.__target.removeAttribute("aria-required")))}}const Wa=new ResizeObserver(c=>{setTimeout(()=>{c.forEach(a=>{a.target.resizables?
a.target.resizables.forEach(b=>{b._onResize(a.contentRect)}):a.target._onResize(a.contentRect)})})}),df=z(c=>class extends c{get _observeParent(){return!1}connectedCallback(){super.connectedCallback();Wa.observe(this);if(this._observeParent){const a=this.parentNode instanceof ShadowRoot?this.parentNode.host:this.parentNode;a.resizables||(a.resizables=new Set,Wa.observe(a));a.resizables.add(this);this.__parent=a}}disconnectedCallback(){super.disconnectedCallback();Wa.unobserve(this);const a=this.__parent;
if(this._observeParent&&a){const b=a.resizables;b&&(b.delete(this),0===b.size&&Wa.unobserve(a));this.__parent=null}}_onResize(a){}}),ef=c=>class extends df(c){static get properties(){return{columnRendering:{type:String,value:"eager",sync:!0},_frozenCells:{type:Array,value:()=>[]},_frozenToEndCells:{type:Array,value:()=>[]}}}static get observers(){return["__columnRenderingChanged(_columnTree, columnRendering)"]}get _scrollLeft(){return this.$.table.scrollLeft}get _scrollTop(){return this.$.table.scrollTop}set _scrollTop(a){this.$.table.scrollTop=
a}get _lazyColumns(){return"lazy"===this.columnRendering}ready(){super.ready();this.scrollTarget=this.$.table;this.$.items.addEventListener("focusin",a=>{var b=a.composedPath();if(b=b[b.indexOf(this.$.items)-1])this._isMousedown||this.__scrollIntoViewport(b.index),this.$.table.contains(a.relatedTarget)||this.$.table.dispatchEvent(new CustomEvent("virtualizer-element-focused",{detail:{element:b}}))});this.$.table.addEventListener("scroll",()=>this._afterScroll())}_onResize(){this._updateOverflow();
this.__updateHorizontalScrollPosition();if(this._firefox){const a=!La(this);a&&!1===this.__previousVisible&&(this._scrollTop=this.__memorizedScrollTop||0);this.__previousVisible=a}}_scrollToFlatIndex(a){a=Math.min(this._flatSize-1,Math.max(0,a));this.__virtualizer.scrollToIndex(a);this.__scrollIntoViewport(a)}__scrollIntoViewport(a){var b=[...this.$.items.children].find(d=>d.index===a);if(b){b=b.getBoundingClientRect();const d=this.$.footer.getBoundingClientRect().top,e=this.$.header.getBoundingClientRect().bottom;
b.bottom>d?this.$.table.scrollTop+=b.bottom-d:b.top<e&&(this.$.table.scrollTop-=e-b.top)}}_scheduleScrolling(){this._scrollingFrame||(this._scrollingFrame=requestAnimationFrame(()=>this.$.scroller.toggleAttribute("scrolling",!0)));this._debounceScrolling=w.debounce(this._debounceScrolling,S.after(500),()=>{cancelAnimationFrame(this._scrollingFrame);delete this._scrollingFrame;this.$.scroller.toggleAttribute("scrolling",!1)})}_afterScroll(){this.__updateHorizontalScrollPosition();this.hasAttribute("reordering")||
this._scheduleScrolling();this.hasAttribute("navigating")||this._hideTooltip(!0);this._updateOverflow();this._debounceColumnContentVisibility=w.debounce(this._debounceColumnContentVisibility,S.after(100),()=>{this._lazyColumns&&this.__cachedScrollLeft!==this._scrollLeft&&(this.__cachedScrollLeft=this._scrollLeft,this.__updateColumnsBodyContentHidden())});this._firefox&&!La(this)&&!1!==this.__previousVisible&&(this.__memorizedScrollTop=this._scrollTop)}__updateColumnsBodyContentHidden(){if(this._columnTree&&
this._areSizerCellsAssigned()){var a=this._getColumnsInOrder(),b=!1;a.forEach(e=>{const f=this._lazyColumns&&!this.__isColumnInViewport(e);e._bodyContentHidden!==f&&(b=!0,e._cells.forEach(g=>{if(g!==e._sizerCell)if(f)g.remove();else if(g.__parentRow){const h=[...g.__parentRow.children].find(k=>a.indexOf(k._column)>a.indexOf(e));g.__parentRow.insertBefore(g,h)}}));e._bodyContentHidden=f});b&&this._frozenCellsChanged();if(this._lazyColumns){var d=[...a].reverse().find(f=>f.frozen);d=this.__getColumnEnd(d);
const e=a.find(f=>!f.frozen&&!f._bodyContentHidden);this.__lazyColumnsStart=this.__getColumnStart(e)-d;this.$.items.style.setProperty("--_grid-lazy-columns-start",`${this.__lazyColumnsStart}px`);this._resetKeyboardNavigation()}}}__getColumnEnd(a){return a?a._sizerCell.offsetLeft+(this.__isRTL?0:a._sizerCell.offsetWidth):this.__isRTL?this.$.table.clientWidth:0}__getColumnStart(a){return a?a._sizerCell.offsetLeft+(this.__isRTL?a._sizerCell.offsetWidth:0):this.__isRTL?this.$.table.clientWidth:0}__isColumnInViewport(a){return a.frozen||
a.frozenToEnd?!0:this.__isHorizontallyInViewport(a._sizerCell)}__isHorizontallyInViewport(a){return a.offsetLeft+a.offsetWidth>=this._scrollLeft&&a.offsetLeft<=this._scrollLeft+this.clientWidth}__columnRenderingChanged(a,b){"eager"===b?this.$.scroller.removeAttribute("column-rendering"):this.$.scroller.setAttribute("column-rendering",b);this.__updateColumnsBodyContentHidden()}_updateOverflow(){this._debounceOverflow=w.debounce(this._debounceOverflow,J,()=>{this.__doUpdateOverflow()})}__doUpdateOverflow(){var a=
"";const b=this.$.table;b.scrollTop<b.scrollHeight-b.clientHeight&&(a+=" bottom");0<b.scrollTop&&(a+=" top");const d=tc(b,this.getAttribute("dir"));0<d&&(a+=" start");d<b.scrollWidth-b.clientWidth&&(a+=" end");this.__isRTL&&(a=a.replace(/start|end/giu,e=>"start"===e?"end":"start"));b.scrollLeft<b.scrollWidth-b.clientWidth&&(a+=" right");0<b.scrollLeft&&(a+=" left");a=a.trim();0<a.length&&this.getAttribute("overflow")!==a?this.setAttribute("overflow",a):0===a.length&&this.hasAttribute("overflow")&&
this.removeAttribute("overflow")}_frozenCellsChanged(){this._debouncerCacheElements=w.debounce(this._debouncerCacheElements,I,()=>{Array.from(this.shadowRoot.querySelectorAll('[part~\x3d"cell"]')).forEach(a=>{a.style.transform=""});this._frozenCells=Array.prototype.slice.call(this.$.table.querySelectorAll("[frozen]"));this._frozenToEndCells=Array.prototype.slice.call(this.$.table.querySelectorAll("[frozen-to-end]"));this.__updateHorizontalScrollPosition()});this._debounceUpdateFrozenColumn()}_debounceUpdateFrozenColumn(){this.__debounceUpdateFrozenColumn=
w.debounce(this.__debounceUpdateFrozenColumn,I,()=>this._updateFrozenColumn())}_updateFrozenColumn(){if(this._columnTree){var a=this._columnTree[this._columnTree.length-1].slice(0);a.sort((e,f)=>e._order-f._order);var b,d;for(let e=0;e<a.length;e++){const f=a[e];f._lastFrozen=!1;f._firstFrozenToEnd=!1;void 0===d&&f.frozenToEnd&&!f.hidden&&(d=e);f.frozen&&!f.hidden&&(b=e)}void 0!==b&&(a[b]._lastFrozen=!0);void 0!==d&&(a[d]._firstFrozenToEnd=!0);this.__updateColumnsBodyContentHidden()}}__updateHorizontalScrollPosition(){if(this._columnTree){var a=
this.$.table.scrollWidth,b=this.$.table.clientWidth,d=Math.max(0,this.$.table.scrollLeft),e=tc(this.$.table,this.getAttribute("dir")),f=`translate(${-d}px, 0)`;this.$.header.style.transform=f;this.$.footer.style.transform=f;this.$.items.style.transform=f;f=this.__isRTL?e+b-a:d;var g=`translate(${f}px, 0)`;this._frozenCells.forEach(l=>{l.style.transform=g});a=this.__isRTL?e:d+b-a;var h=`translate(${a}px, 0)`,k=h;this._lazyColumns&&this._areSizerCellsAssigned()&&(d=this._getColumnsInOrder(),b=[...d].reverse().find(l=>
!l.frozenToEnd&&!l._bodyContentHidden),b=this.__getColumnEnd(b),d=d.find(l=>l.frozenToEnd),d=this.__getColumnStart(d),k=`translate(${a+(d-b)+this.__lazyColumnsStart}px, 0)`);this._frozenToEndCells.forEach(l=>{this.$.items.contains(l)?l.style.transform=k:l.style.transform=h});this.hasAttribute("navigating")&&this.__rowFocusMode&&this.$.table.style.setProperty("--_grid-horizontal-scroll-position",`${-f}px`)}}_areSizerCellsAssigned(){return this._getColumnsInOrder().every(a=>a._sizerCell)}},ff=c=>class extends c{static get properties(){return{selectedItems:{type:Object,
notify:!0,value:()=>[],sync:!0},isItemSelectable:{type:Function,notify:!0},__selectedKeys:{type:Object,computed:"__computeSelectedKeys(itemIdPath, selectedItems)"}}}static get observers(){return["__selectedItemsChanged(itemIdPath, selectedItems, isItemSelectable)"]}_isSelected(a){return this.__selectedKeys.has(this.getItemId(a))}__isItemSelectable(a){return this.isItemSelectable&&a?this.isItemSelectable(a):!0}selectItem(a){this._isSelected(a)||(this.selectedItems=[...this.selectedItems,a])}deselectItem(a){this._isSelected(a)&&
(this.selectedItems=this.selectedItems.filter(b=>!this._itemsEqual(b,a)))}__selectedItemsChanged(){this.requestContentUpdate()}__computeSelectedKeys(a,b){a=b||[];const d=new Set;a.forEach(e=>{d.add(this.getItemId(e))});return d}};let ad="prepend";const gf=c=>class extends c{static get properties(){return{multiSort:{type:Boolean,value:!1},multiSortPriority:{type:String,value:()=>ad},multiSortOnShiftClick:{type:Boolean,value:!1},_sorters:{type:Array,value:()=>[]},_previousSorters:{type:Array,value:()=>
[]}}}static setDefaultMultiSortPriority(a){ad=["append","prepend"].includes(a)?a:"prepend"}ready(){super.ready();this.addEventListener("sorter-changed",this._onSorterChanged)}_onSorterChanged(a){const b=a.target;a.stopPropagation();b._grid=this;this.__updateSorter(b,a.detail.shiftClick,a.detail.fromSorterClick);this.__applySorters()}__removeSorters(a){0!==a.length&&(this._sorters=this._sorters.filter(b=>!a.includes(b)),this.__applySorters())}__updateSortOrders(){this._sorters.forEach(b=>{b._order=
null});const a=this._getActiveSorters();1<a.length&&a.forEach((b,d)=>{b._order=d})}__updateSorter(a,b,d){if(a.direction||this._sorters.includes(a)){a._order=null;var e=this._sorters.filter(f=>f!==a);if(this.multiSort&&(!this.multiSortOnShiftClick||!d)||this.multiSortOnShiftClick&&b)this._sorters="append"===this.multiSortPriority?[...e,a]:[a,...e];else if(a.direction||this.multiSortOnShiftClick)this._sorters=a.direction?[a]:[],e.forEach(f=>{f._order=null;f.direction=null})}}__applySorters(){this.__updateSortOrders();
this.dataProvider&&this.isAttached&&JSON.stringify(this._previousSorters)!==JSON.stringify(this._mapSorters())&&this.__debounceClearCache();this._a11yUpdateSorters();this._previousSorters=this._mapSorters()}_getActiveSorters(){return this._sorters.filter(a=>a.direction&&a.isConnected)}_mapSorters(){return this._getActiveSorters().map(a=>({path:a.path,direction:a.direction}))}},hf=c=>class extends c{static get properties(){return{cellClassNameGenerator:{type:Function,sync:!0},cellPartNameGenerator:{type:Function,
sync:!0}}}static get observers(){return["__cellClassNameGeneratorChanged(cellClassNameGenerator)","__cellPartNameGeneratorChanged(cellPartNameGenerator)"]}__cellClassNameGeneratorChanged(){this.generateCellClassNames()}__cellPartNameGeneratorChanged(){this.generateCellPartNames()}generateCellClassNames(){E(this.$.items,a=>{a.hidden||this._generateCellClassNames(a,this.__getRowModel(a))})}generateCellPartNames(){E(this.$.items,a=>{a.hidden||this._generateCellPartNames(a,this.__getRowModel(a))})}_generateCellClassNames(a,
b){la(a,d=>{d.__generatedClasses&&d.__generatedClasses.forEach(e=>d.classList.remove(e));if(this.cellClassNameGenerator&&!a.hasAttribute("loading")){const e=this.cellClassNameGenerator(d._column,b);d.__generatedClasses=e&&e.split(" ").filter(f=>0<f.length);d.__generatedClasses&&d.__generatedClasses.forEach(f=>d.classList.add(f))}})}_generateCellPartNames(a,b){la(a,d=>{d.__generatedParts&&d.__generatedParts.forEach(e=>{P(d,null,e)});if(this.cellPartNameGenerator&&!a.hasAttribute("loading")){const e=
this.cellPartNameGenerator(d._column,b);d.__generatedParts=e&&e.split(" ").filter(f=>0<f.length);d.__generatedParts&&d.__generatedParts.forEach(f=>{P(d,!0,f)})}})}},jf=c=>class extends Ne(Re(Ue(Le(ef(ff(gf(Ye(Xe(Ke(We(Oe(Pe(Ve(Te(hf(Pc(c))))))))))))))))){static get observers(){return["_columnTreeChanged(_columnTree)","_flatSizeChanged(_flatSize, __virtualizer, _hasData, _columnTree)"]}static get properties(){return{_safari:{type:Boolean,value:Eb},_ios:{type:Boolean,value:Sc},_firefox:{type:Boolean,
value:Ee},_android:{type:Boolean,value:Qc},_touchDevice:{type:Boolean,value:Uc},allRowsVisible:{type:Boolean,value:!1,reflectToAttribute:!0},__pendingRecalculateColumnWidths:{type:Boolean,value:!0},isAttached:{value:!1},__gridElement:{type:Boolean,value:!0},__hasEmptyStateContent:{type:Boolean,value:!1},__emptyState:{type:Boolean,computed:"__computeEmptyState(_flatSize, __hasEmptyStateContent)"}}}constructor(){super();this.addEventListener("animationend",this._onAnimationEnd)}get _firstVisibleIndex(){const a=
this.__getFirstVisibleItem();return a?a.index:void 0}get _lastVisibleIndex(){const a=this.__getLastVisibleItem();return a?a.index:void 0}connectedCallback(){super.connectedCallback();this.isAttached=!0;this.recalculateColumnWidths()}disconnectedCallback(){super.disconnectedCallback();this.isAttached=!1;this._hideTooltip(!0)}__getFirstVisibleItem(){return this._getRenderedRows().find(a=>this._isInViewport(a))}__getLastVisibleItem(){return this._getRenderedRows().reverse().find(a=>this._isInViewport(a))}_isInViewport(a){const b=
this.$.table.getBoundingClientRect();a=a.getBoundingClientRect();const d=this.$.header.getBoundingClientRect().height,e=this.$.footer.getBoundingClientRect().height;return a.bottom>b.top+d&&a.top<b.bottom-e}_getRenderedRows(){return Array.from(this.$.items.children).filter(a=>!a.hidden).sort((a,b)=>a.index-b.index)}_getRowContainingNode(a){if(a=ec("vaadin-grid-cell-content",a))return a.assignedSlot.parentElement.parentElement}_isItemAssignedToRow(a,b){b=this.__getRowModel(b);return this.getItemId(a)===
this.getItemId(b.item)}ready(){super.ready();this.__virtualizer=new Je({createElements:this._createScrollerRows.bind(this),updateElement:this._updateScrollerItem.bind(this),scrollContainer:this.$.items,scrollTarget:this.$.table,reorderElements:!0});(new ResizeObserver(()=>setTimeout(()=>{this.__updateColumnsBodyContentHidden();this.__tryToRecalculateColumnWidthsIfPending()}))).observe(this.$.table);const a=new ResizeObserver(()=>setTimeout(()=>{this.__updateMinHeight()}));a.observe(this.$.header);
a.observe(this.$.items);a.observe(this.$.footer);dc(this);this._tooltipController=new Wc(this);this.addController(this._tooltipController);this._tooltipController.setManual(!0);this.__emptyStateContentObserver=new Vc(this.$.emptystateslot,({currentNodes:b})=>{this.$.emptystatecell._content=b[0];this.__hasEmptyStateContent=!!this.$.emptystatecell._content})}__getBodyCellCoordinates(a){if(this.$.items.contains(a)&&"td"===a.localName)return{item:a.parentElement._item,column:a._column}}__focusBodyCell({item:a,
column:b}){var d=this._getRenderedRows().find(e=>e._item===a);(d=d&&[...d.children].find(e=>e._column===b))&&d.focus()}_focusFirstVisibleRow(){const a=this.__getFirstVisibleItem();this.__rowFocusMode=!0;a.focus()}_flatSizeChanged(a,b,d,e){if(b&&d&&e){d=this.shadowRoot.activeElement;e=this.__getBodyCellCoordinates(d);const f=b.size||0;b.size=a;b.update(f-1,f-1);a<f&&b.update(a-1,a-1);e&&d.parentElement.hidden&&this.__focusBodyCell(e);this._resetKeyboardNavigation()}}__getIntrinsicWidth(a){this.__intrinsicWidthCache.has(a)||
this.__calculateAndCacheIntrinsicWidths([a]);return this.__intrinsicWidthCache.get(a)}__getDistributedWidth(a,b){if(null==a||a===this)return 0;var d=Math.max(this.__getIntrinsicWidth(a),this.__getDistributedWidth((a.assignedSlot||a).parentElement,a));if(!b)return d;a=a._visibleChildColumns.map(e=>this.__getIntrinsicWidth(e)).reduce((e,f)=>e+f,0);d=Math.max(0,d-a);d*=this.__getIntrinsicWidth(b)/a;return this.__getIntrinsicWidth(b)+d}_recalculateColumnWidths(a){this.__virtualizer.flush();[...this.$.header.children,
...this.$.footer.children].forEach(e=>{e.__debounceUpdateHeaderFooterRowVisibility&&e.__debounceUpdateHeaderFooterRowVisibility.flush()});this._debouncerHiddenChanged&&this._debouncerHiddenChanged.flush();this.__debounceUpdateFrozenColumn&&this.__debounceUpdateFrozenColumn.flush();this.__intrinsicWidthCache=new Map;const b=this._firstVisibleIndex,d=this._lastVisibleIndex;this.__viewportRowsCache=this._getRenderedRows().filter(e=>e.index>=b&&e.index<=d);this.__calculateAndCacheIntrinsicWidths(a);a.forEach(e=>
{e.width=`${this.__getDistributedWidth(e)}px`})}__setVisibleCellContentAutoWidth(a,b){a._allCells.filter(d=>this.$.items.contains(d)?this.__viewportRowsCache.includes(d.parentElement):!0).forEach(d=>{d.__measuringAutoWidth=b;d.__measuringAutoWidth?(d.__originalWidth=d.style.width,d.style.width="auto",d.style.position="absolute"):(d.style.width=d.__originalWidth,delete d.__originalWidth,d.style.position="")});b?this.$.scroller.setAttribute("measuring-auto-width",""):this.$.scroller.removeAttribute("measuring-auto-width")}__getAutoWidthCellsMaxWidth(a){return a._allCells.reduce((b,
d)=>d.__measuringAutoWidth?Math.max(b,d.offsetWidth+1):b,0)}__calculateAndCacheIntrinsicWidths(a){a.forEach(b=>this.__setVisibleCellContentAutoWidth(b,!0));a.forEach(b=>{const d=this.__getAutoWidthCellsMaxWidth(b);this.__intrinsicWidthCache.set(b,d)});a.forEach(b=>this.__setVisibleCellContentAutoWidth(b,!1))}recalculateColumnWidths(){if(this._columnTree)if(La(this)||this._dataProviderController.isLoading())this.__pendingRecalculateColumnWidths=!0;else{var a=this._getColumns().filter(d=>!d.hidden&&
d.autoWidth),b=a.filter(d=>!customElements.get(d.localName));b.length?Promise.all(b.map(d=>customElements.whenDefined(d.localName))).then(()=>{this._recalculateColumnWidths(a)}):this._recalculateColumnWidths(a)}}__tryToRecalculateColumnWidthsIfPending(){!this.__pendingRecalculateColumnWidths||La(this)||this._dataProviderController.isLoading()||[...this.$.items.children].some(a=>void 0===a.index)||![...this.$.items.children].some(a=>0<a.clientHeight)||(this.__pendingRecalculateColumnWidths=!1,this.recalculateColumnWidths())}_onDataProviderPageLoaded(){super._onDataProviderPageLoaded();
this.__tryToRecalculateColumnWidthsIfPending()}_createScrollerRows(a){const b=[];for(let d=0;d<a;d++){const e=document.createElement("tr");e.setAttribute("part","row body-row");e.setAttribute("role","row");e.setAttribute("tabindex","-1");this._columnTree&&this._updateRow(e,this._columnTree[this._columnTree.length-1],"body",!1,!0);b.push(e)}this._columnTree&&this._columnTree[this._columnTree.length-1].forEach(d=>{d.isConnected&&d._cells&&(d._cells=[...d._cells])});this.__afterCreateScrollerRowsDebouncer=
w.debounce(this.__afterCreateScrollerRowsDebouncer,J,()=>{this._afterScroll();this.__tryToRecalculateColumnWidthsIfPending()});return b}_createCell(a,b){const d=`vaadin-grid-cell-content-${this._contentIndex=this._contentIndex+1||0}`,e=document.createElement("vaadin-grid-cell-content");e.setAttribute("slot",d);const f=document.createElement(a);f.id=d.replace("-content-","-");f.setAttribute("role","td"===a?"gridcell":"columnheader");Qc||Sc||(f.addEventListener("mouseenter",g=>{this.$.scroller.hasAttribute("scrolling")||
this._showTooltip(g)}),f.addEventListener("mouseleave",()=>{this._hideTooltip()}),f.addEventListener("mousedown",()=>{this._hideTooltip(!0)}));a=document.createElement("slot");a.setAttribute("name",d);b&&b._focusButtonMode?(b=document.createElement("div"),b.setAttribute("role","button"),b.setAttribute("tabindex","-1"),f.appendChild(b),f._focusButton=b,f.focus=function(g){f._focusButton.focus(g)},b.appendChild(a)):(f.setAttribute("tabindex","-1"),f.appendChild(a));f._content=e;e.addEventListener("mousedown",
()=>{if(Rc){const g=h=>{const k=e.contains(this.getRootNode().activeElement);h=h.composedPath().includes(e);!k&&h&&f.focus({preventScroll:!0});document.removeEventListener("mouseup",g,!0)};document.addEventListener("mouseup",g,!0)}else setTimeout(()=>{e.contains(this.getRootNode().activeElement)||f.focus({preventScroll:!0})})});return f}_updateRow(a,b,d="body",e=!1,f=!1){const g=document.createDocumentFragment();la(a,h=>{h._vacant=!0});a.innerHTML="";"body"===d&&(a.__cells=[],a.__detailsCell=null);
b.filter(h=>!h.hidden).forEach((h,k,l)=>{let m;if("body"===d){h._cells||(h._cells=[]);m=h._cells.find(p=>p._vacant);m||(m=this._createCell("td",h),h._onCellKeyDown&&m.addEventListener("keydown",h._onCellKeyDown.bind(h)),h._cells.push(m));m.setAttribute("part","cell body-cell");m.__parentRow=a;a.__cells.push(m);const n=a===this.$.sizer;h._bodyContentHidden&&!n||a.appendChild(m);n&&(h._sizerCell=m);k===l.length-1&&this.rowDetailsRenderer&&(this._detailsCells||(this._detailsCells=[]),k=this._detailsCells.find(p=>
p._vacant)||this._createCell("td"),-1===this._detailsCells.indexOf(k)&&this._detailsCells.push(k),k._content.parentElement||g.appendChild(k._content),this._configureDetailsCell(k),a.appendChild(k),a.__detailsCell=k,this._a11ySetRowDetailsCell(a,k),k._vacant=!1);f||(h._cells=[...h._cells])}else k="header"===d?"th":"td",e||"vaadin-grid-column-group"===h.localName?(m=h[`_${d}Cell`],m||(m=this._createCell(k),h._onCellKeyDown&&m.addEventListener("keydown",h._onCellKeyDown.bind(h))),m._column=h,a.appendChild(m),
h[`_${d}Cell`]=m):(h._emptyCells||(h._emptyCells=[]),m=h._emptyCells.find(n=>n._vacant)||this._createCell(k),m._column=h,a.appendChild(m),-1===h._emptyCells.indexOf(m)&&h._emptyCells.push(m)),m.part.add("cell",`${d}-cell`);m._content.parentElement||g.appendChild(m._content);m._vacant=!1;m._column=h});"body"!==d&&this.__debounceUpdateHeaderFooterRowVisibility(a);this.appendChild(g);this._frozenCellsChanged();this._updateFirstAndLastColumnForRow(a)}__debounceUpdateHeaderFooterRowVisibility(a){a.__debounceUpdateHeaderFooterRowVisibility=
w.debounce(a.__debounceUpdateHeaderFooterRowVisibility,I,()=>this.__updateHeaderFooterRowVisibility(a))}__updateHeaderFooterRowVisibility(a){if(a){var b=Array.from(a.children).filter(d=>{const e=d._column;if(e._emptyCells&&-1<e._emptyCells.indexOf(d))return!1;if(a.parentElement===this.$.header){if(e.headerRenderer)return!0;if(null===e.header)return!1;if(e.path||void 0!==e.header)return!0}else if(e.footerRenderer)return!0;return!1});a.hidden!==!b.length&&(a.hidden=!b.length);this._resetKeyboardNavigation()}}_updateScrollerItem(a,
b){this._preventScrollerRotatingCellFocus(a,b);this._columnTree&&(this._updateRowOrderParts(a,b),this._a11yUpdateRowRowindex(a,b),this._getItem(b,a))}_columnTreeChanged(a){this._renderColumnTree(a);this.recalculateColumnWidths();this.__updateColumnsBodyContentHidden()}_updateRowOrderParts(a,b=a.index){ma(a,{first:0===b,last:b===this._flatSize-1,odd:0!==b%2,even:0===b%2})}_updateRowStateParts(a,{item:b,expanded:d,selected:e,detailsOpened:f}){ma(a,{expanded:d,collapsed:this.__isRowExpandable(a),selected:e,
nonselectable:!1===this.__isItemSelectable(b),"details-opened":f})}__computeEmptyState(a,b){return 0===a&&b}_renderColumnTree(a){for(E(this.$.items,d=>{this._updateRow(d,a[a.length-1],"body",!1,!0);const e=this.__getRowModel(d);this._updateRowOrderParts(d);this._updateRowStateParts(d,e);this._filterDragAndDrop(d,e)});this.$.header.children.length<a.length;){var b=document.createElement("tr");b.setAttribute("part","row");b.setAttribute("role","row");b.setAttribute("tabindex","-1");this.$.header.appendChild(b);
b=document.createElement("tr");b.setAttribute("part","row");b.setAttribute("role","row");b.setAttribute("tabindex","-1");this.$.footer.appendChild(b)}for(;this.$.header.children.length>a.length;)this.$.header.removeChild(this.$.header.firstElementChild),this.$.footer.removeChild(this.$.footer.firstElementChild);E(this.$.header,(d,e,f)=>{this._updateRow(d,a[e],"header",e===a.length-1);d=ka(d);Q(d,"first-header-row-cell",0===e);Q(d,"last-header-row-cell",e===f.length-1)});E(this.$.footer,(d,e,f)=>{this._updateRow(d,
a[a.length-1-e],"footer",0===e);d=ka(d);Q(d,"first-footer-row-cell",0===e);Q(d,"last-footer-row-cell",e===f.length-1)});this._updateRow(this.$.sizer,a[a.length-1]);this._resizeHandler();this._frozenCellsChanged();this._updateFirstAndLastColumn();this._resetKeyboardNavigation();this._a11yUpdateHeaderRows();this._a11yUpdateFooterRows();this.generateCellClassNames();this.generateCellPartNames();this.__updateHeaderAndFooter()}_updateItem(a,b){a._item=b;const d=this.__getRowModel(a);this._toggleDetailsCell(a,
d.detailsOpened);this._a11yUpdateRowLevel(a,d.level);this._a11yUpdateRowSelected(a,d.selected);this._updateRowStateParts(a,d);this._generateCellClassNames(a,d);this._generateCellPartNames(a,d);this._filterDragAndDrop(a,d);this.__updateDragSourceParts(a,d);E(a,e=>{if((!e._column||e._column.isConnected)&&e._renderer){const f=e._column||this;e._renderer.call(f,e._content,f,d)}});this._updateDetailsCellHeight(a);this._a11yUpdateRowExpanded(a,d.expanded)}_resizeHandler(){this._updateDetailsCellHeights();
this.__updateHorizontalScrollPosition()}_onAnimationEnd(a){0===a.animationName.indexOf("vaadin-grid-appear")&&(a.stopPropagation(),this.__tryToRecalculateColumnWidthsIfPending(),this._resetKeyboardNavigation(),requestAnimationFrame(()=>{this.__scrollToPendingIndexes()}))}__getRowModel(a){return{index:a.index,item:a._item,level:this._getIndexLevel(a.index),expanded:this._isExpanded(a._item),selected:this._isSelected(a._item),detailsOpened:!!this.rowDetailsRenderer&&this._isDetailsOpened(a._item)}}_showTooltip(a){const b=
this._tooltipController.node;if(b&&b.isConnected){const d=a.target;this.__isCellFullyVisible(d)&&(this._tooltipController.setTarget(d),this._tooltipController.setContext(this.getEventContext(a)),b._stateController.open({focus:"focusin"===a.type,hover:"mouseenter"===a.type}))}}__isCellFullyVisible(a){if(a.hasAttribute("frozen")||a.hasAttribute("frozen-to-end"))return!0;let {left:b,right:d}=this.getBoundingClientRect();var e=[...a.parentNode.children].find(f=>f.hasAttribute("last-frozen"));e&&(e=e.getBoundingClientRect(),
b=this.__isRTL?b:e.right,d=this.__isRTL?e.left:d);if(e=[...a.parentNode.children].find(f=>f.hasAttribute("first-frozen-to-end")))e=e.getBoundingClientRect(),b=this.__isRTL?e.right:b,d=this.__isRTL?d:e.left;a=a.getBoundingClientRect();return a.left>=b&&a.right<=d}_hideTooltip(a){const b=this._tooltipController&&this._tooltipController.node;b&&b._stateController.close(a)}requestContentUpdate(){this.__updateHeaderAndFooter();this.__updateVisibleRows()}__updateHeaderAndFooter(){(this._columnTree||[]).forEach(a=>
{a.forEach(b=>{b._renderHeaderAndFooter&&b._renderHeaderAndFooter()})})}__updateVisibleRows(a,b){this.__virtualizer&&this.__virtualizer.update(a,b)}__updateMinHeight(){const a=this.$.header.clientHeight+36+this.$.footer.clientHeight+(this.$.table.offsetHeight-this.$.table.clientHeight);!this.__minHeightStyleSheet&&Ge&&(this.__minHeightStyleSheet=new CSSStyleSheet,this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,this.__minHeightStyleSheet]);this.__minHeightStyleSheet?this.__minHeightStyleSheet.replaceSync(`:host { --_grid-min-height: ${a}px; }`):
this.style.setProperty("--_grid-min-height",`${a}px`)}},kf=x.i`
  @keyframes vaadin-grid-appear {
    to {
      opacity: 1;
    }
  }

  :host {
    display: flex;
    flex-direction: column;
    animation: 1ms vaadin-grid-appear;
    height: 400px;
    min-height: var(--_grid-min-height, 0);
    flex: 1 1 auto;
    align-self: stretch;
    position: relative;
  }

  :host([hidden]) {
    display: none !important;
  }

  :host([disabled]) {
    pointer-events: none;
  }

  #scroller {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    transform: translateY(0);
    width: auto;
    height: auto;
    position: absolute;
    inset: 0;
  }

  :host([all-rows-visible]) {
    height: auto;
    align-self: flex-start;
    min-height: auto;
    flex-grow: 0;
    width: 100%;
  }

  :host([all-rows-visible]) #scroller {
    width: 100%;
    height: 100%;
    position: relative;
  }

  :host([all-rows-visible]) #items {
    min-height: 1px;
  }

  #table {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    overflow: auto;
    position: relative;
    outline: none;
    /* Workaround for a Desktop Safari bug: new stacking context here prevents the scrollbar from getting hidden */
    z-index: 0;
  }

  #header,
  #footer {
    display: block;
    position: -webkit-sticky;
    position: sticky;
    left: 0;
    overflow: visible;
    width: 100%;
    z-index: 1;
  }

  #header {
    top: 0;
  }

  th {
    text-align: inherit;
  }

  /* Safari doesn't work with "inherit" */
  [safari] th {
    text-align: initial;
  }

  #footer {
    bottom: 0;
  }

  #items {
    flex-grow: 1;
    flex-shrink: 0;
    display: block;
    position: -webkit-sticky;
    position: sticky;
    width: 100%;
    left: 0;
    overflow: visible;
  }

  [part~='row'] {
    display: flex;
    width: 100%;
    box-sizing: border-box;
    margin: 0;
  }

  [part~='row'][loading] [part~='body-cell'] ::slotted(vaadin-grid-cell-content) {
    visibility: hidden;
  }

  [column-rendering='lazy'] [part~='body-cell']:not([frozen]):not([frozen-to-end]) {
    transform: translateX(var(--_grid-lazy-columns-start));
  }

  #items [part~='row'] {
    position: absolute;
  }

  #items [part~='row']:empty {
    height: 100%;
  }

  [part~='cell']:not([part~='details-cell']) {
    flex-shrink: 0;
    flex-grow: 1;
    box-sizing: border-box;
    display: flex;
    width: 100%;
    position: relative;
    align-items: center;
    padding: 0;
    white-space: nowrap;
  }

  [part~='cell'] {
    outline: none;
  }

  [part~='cell'] > [tabindex] {
    display: flex;
    align-items: inherit;
    outline: none;
    position: absolute;
    inset: 0;
  }

  /* Switch the focusButtonMode wrapping element to "position: static" temporarily
     when measuring real width of the cells in the auto-width columns. */
  [measuring-auto-width] [part~='cell'] > [tabindex] {
    position: static;
  }

  [part~='details-cell'] {
    position: absolute;
    bottom: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 0;
  }

  [part~='cell'] ::slotted(vaadin-grid-cell-content) {
    display: block;
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  [hidden] {
    display: none !important;
  }

  [frozen],
  [frozen-to-end] {
    z-index: 2;
    will-change: transform;
  }

  [no-scrollbars][safari] #table,
  [no-scrollbars][firefox] #table {
    overflow: hidden;
  }

  /* Empty state */

  #scroller:not([empty-state]) #emptystatebody,
  #scroller[empty-state] #items {
    display: none;
  }

  #emptystatebody {
    display: flex;
    position: sticky;
    inset: 0;
    flex: 1;
    overflow: hidden;
  }

  #emptystaterow {
    display: flex;
    flex: 1;
  }

  #emptystatecell {
    display: block;
    flex: 1;
    overflow: auto;
  }

  /* Reordering styles */
  :host([reordering]) [part~='cell'] ::slotted(vaadin-grid-cell-content),
  :host([reordering]) [part~='resize-handle'],
  #scroller[no-content-pointer-events] [part~='cell'] ::slotted(vaadin-grid-cell-content) {
    pointer-events: none;
  }

  [part~='reorder-ghost'] {
    visibility: hidden;
    position: fixed;
    pointer-events: none;
    opacity: 0.5;

    /* Prevent overflowing the grid in Firefox */
    top: 0;
    left: 0;
  }

  :host([reordering]) {
    -moz-user-select: none;
    -webkit-user-select: none;
    user-select: none;
  }

  /* Resizing styles */
  [part~='resize-handle'] {
    position: absolute;
    top: 0;
    right: 0;
    height: 100%;
    cursor: col-resize;
    z-index: 1;
  }

  [part~='resize-handle']::before {
    position: absolute;
    content: '';
    height: 100%;
    width: 35px;
    transform: translateX(-50%);
  }

  [last-column] [part~='resize-handle']::before,
  [last-frozen] [part~='resize-handle']::before {
    width: 18px;
    transform: none;
    right: 0;
  }

  [frozen-to-end] [part~='resize-handle'] {
    left: 0;
    right: auto;
  }

  [frozen-to-end] [part~='resize-handle']::before {
    left: 0;
    right: auto;
  }

  [first-frozen-to-end] [part~='resize-handle']::before {
    width: 18px;
    transform: none;
  }

  [first-frozen-to-end] {
    margin-inline-start: auto;
  }

  /* Hide resize handle if scrolled to end */
  :host(:not([overflow~='end'])) [first-frozen-to-end] [part~='resize-handle'] {
    display: none;
  }

  #scroller[column-resizing] {
    -ms-user-select: none;
    -moz-user-select: none;
    -webkit-user-select: none;
    user-select: none;
  }

  /* Sizer styles */
  #sizer {
    display: flex;
    position: absolute;
    visibility: hidden;
  }

  #sizer [part~='details-cell'] {
    display: none !important;
  }

  #sizer [part~='cell'][hidden] {
    display: none !important;
  }

  #sizer [part~='cell'] {
    display: block;
    flex-shrink: 0;
    line-height: 0;
    height: 0 !important;
    min-height: 0 !important;
    max-height: 0 !important;
    padding: 0 !important;
    border: none !important;
  }

  #sizer [part~='cell']::before {
    content: '-';
  }

  #sizer [part~='cell'] ::slotted(vaadin-grid-cell-content) {
    display: none !important;
  }

  /* RTL specific styles */

  :host([dir='rtl']) #items,
  :host([dir='rtl']) #header,
  :host([dir='rtl']) #footer {
    left: auto;
  }

  :host([dir='rtl']) [part~='reorder-ghost'] {
    left: auto;
    right: 0;
  }

  :host([dir='rtl']) [part~='resize-handle'] {
    left: 0;
    right: auto;
  }

  :host([dir='rtl']) [part~='resize-handle']::before {
    transform: translateX(50%);
  }

  :host([dir='rtl']) [last-column] [part~='resize-handle']::before,
  :host([dir='rtl']) [last-frozen] [part~='resize-handle']::before {
    left: 0;
    right: auto;
  }

  :host([dir='rtl']) [frozen-to-end] [part~='resize-handle'] {
    right: 0;
    left: auto;
  }

  :host([dir='rtl']) [frozen-to-end] [part~='resize-handle']::before {
    right: 0;
    left: auto;
  }

  @media (forced-colors: active) {
    [part~='selected-row'] [part~='first-column-cell']::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      border: 2px solid;
    }

    [part~='focused-cell']::before {
      outline: 2px solid !important;
      outline-offset: -1px;
    }
  }
`;O("vaadin-grid",kf,{moduleId:"vaadin-grid-styles"});let lf=class extends jf(Oc(vb(Bb(Ba)))){static get template(){return zb`
      <div
        id="scroller"
        safari$="[[_safari]]"
        ios$="[[_ios]]"
        loading$="[[loading]]"
        column-reordering-allowed$="[[columnReorderingAllowed]]"
        empty-state$="[[__emptyState]]"
      >
        <table id="table" role="treegrid" aria-multiselectable="true" tabindex="0" aria-label$="[[accessibleName]]">
          <caption id="sizer" part="row"></caption>
          <thead id="header" role="rowgroup"></thead>
          <tbody id="items" role="rowgroup"></tbody>
          <tbody id="emptystatebody">
            <tr id="emptystaterow">
              <td part="empty-state" id="emptystatecell" tabindex="0">
                <slot name="empty-state" id="emptystateslot"></slot>
              </td>
            </tr>
          </tbody>
          <tfoot id="footer" role="rowgroup"></tfoot>
        </table>

        <div part="reorder-ghost"></div>
      </div>

      <slot name="tooltip"></slot>

      <div id="focusexit" tabindex="0"></div>
    `}static get is(){return"vaadin-grid"}};V(lf);const mf=c=>class extends Jc(c){static get properties(){return{_childColumns:{value(){return this._getChildColumns(this)}},flexGrow:{type:Number,readOnly:!0,sync:!0},width:{type:String,readOnly:!0},_visibleChildColumns:Array,_colSpan:Number,_rootColumns:Array}}static get observers(){return"_groupFrozenChanged(frozen, _rootColumns);_groupFrozenToEndChanged(frozenToEnd, _rootColumns);_groupHiddenChanged(hidden);_colSpanChanged(_colSpan, _headerCell, _footerCell);_groupOrderChanged(_order, _rootColumns);_groupReorderStatusChanged(_reorderStatus, _rootColumns);_groupResizableChanged(resizable, _rootColumns)".split(";")}connectedCallback(){super.connectedCallback();
this._addNodeObserver();this._updateFlexAndWidth()}disconnectedCallback(){super.disconnectedCallback();this._observer&&this._observer.disconnect()}_columnPropChanged(a,b){"hidden"===a&&(this._preventHiddenSynchronization=!0,this._updateVisibleChildColumns(this._childColumns),this._preventHiddenSynchronization=!1);/flexGrow|width|hidden|_childColumns/u.test(a)&&this._updateFlexAndWidth();"frozen"!==a||this.frozen||(this.frozen=b);"lastFrozen"!==a||this._lastFrozen||(this._lastFrozen=b);"frozenToEnd"!==
a||this.frozenToEnd||(this.frozenToEnd=b);"firstFrozenToEnd"!==a||this._firstFrozenToEnd||(this._firstFrozenToEnd=b)}_groupOrderChanged(a,b){if(b){const d=b.slice(0);a?(b=10**(/(0+)$/u.exec(a).pop().length-(~~(Math.log(b.length)/Math.LN10)+1)),d[0]&&d[0]._order&&d.sort((e,f)=>e._order-f._order),fc(d,b,a)):d.forEach(e=>{e._order=0})}}_groupReorderStatusChanged(a,b){void 0!==a&&void 0!==b&&b.forEach(d=>{d._reorderStatus=a})}_groupResizableChanged(a,b){void 0!==a&&void 0!==b&&b.forEach(d=>{d.resizable=
a})}_updateVisibleChildColumns(a){this._visibleChildColumns=Array.prototype.filter.call(a,b=>!b.hidden);this._colSpan=this._visibleChildColumns.length;this._updateAutoHidden()}_updateFlexAndWidth(){if(this._visibleChildColumns){if(0<this._visibleChildColumns.length){const a=this._visibleChildColumns.reduce((b,d)=>b+=` + ${(d.width||"0px").replace("calc","")}`,"").substring(3);this._setWidth(`calc(${a})`)}else this._setWidth("0px");this._setFlexGrow(Array.prototype.reduce.call(this._visibleChildColumns,
(a,b)=>a+b.flexGrow,0))}}__scheduleAutoFreezeWarning(a,b){if(this._grid){const d=b.replace(/([A-Z])/gu,"-$1").toLowerCase(),e=a[0][b]||a[0].hasAttribute(d);a.every(f=>(f[b]||f.hasAttribute(d))===e)||(this._grid.__autoFreezeWarningDebouncer=w.debounce(this._grid.__autoFreezeWarningDebouncer,J,()=>{console.warn(`WARNING: Joining ${b} and non-${b} Grid columns inside the same column group! `+"This will automatically freeze all the joined columns to avoid rendering issues. "+`If this was intentional, consider marking each joined column explicitly as ${b}. `+
`Otherwise, exclude the ${b} columns from the joined group.`)}))}}_groupFrozenChanged(a,b){void 0!==b&&void 0!==a&&!1!==a&&(this.__scheduleAutoFreezeWarning(b,"frozen"),Array.from(b).forEach(d=>{d.frozen=a}))}_groupFrozenToEndChanged(a,b){void 0!==b&&void 0!==a&&!1!==a&&(this.__scheduleAutoFreezeWarning(b,"frozenToEnd"),Array.from(b).forEach(d=>{d.frozenToEnd=a}))}_groupHiddenChanged(a){(a||this.__groupHiddenInitialized)&&this._synchronizeHidden();this.__groupHiddenInitialized=!0}_updateAutoHidden(){const a=
this._autoHidden;this._autoHidden=0===(this._visibleChildColumns||[]).length;if(a||this._autoHidden)this.hidden=this._autoHidden}_synchronizeHidden(){this._childColumns&&!this._preventHiddenSynchronization&&this._childColumns.forEach(a=>{a.hidden=this.hidden})}_colSpanChanged(a,b,d){b&&(b.setAttribute("colspan",a),this._grid&&this._grid._a11yUpdateCellColspan(b,a));d&&(d.setAttribute("colspan",a),this._grid&&this._grid._a11yUpdateCellColspan(d,a))}_getChildColumns(a){return ea.getColumns(a)}_addNodeObserver(){this._observer=
new ea(this,()=>{this._preventHiddenSynchronization=!0;this._childColumns=this._rootColumns=this._getChildColumns(this);this._updateVisibleChildColumns(this._childColumns);this._preventHiddenSynchronization=!1;this._grid&&this._grid._debounceUpdateColumnTree&&this._grid._debounceUpdateColumnTree()});this._observer.flush()}_isColumnElement(a){return a.nodeType===Node.ELEMENT_NODE&&/\bcolumn\b/u.test(a.localName)}};class nf extends mf(Ba){static get is(){return"vaadin-grid-column-group"}}V(nf);O("vaadin-checkbox",
x.i`
    :host {
      color: var(--vaadin-checkbox-label-color, var(--lumo-body-text-color));
      font-size: var(--vaadin-checkbox-label-font-size, var(--lumo-font-size-m));
      font-family: var(--lumo-font-family);
      line-height: var(--lumo-line-height-s);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      -webkit-tap-highlight-color: transparent;
      -webkit-user-select: none;
      -moz-user-select: none;
      user-select: none;
      cursor: default;
      outline: none;
      --_checkbox-size: var(--vaadin-checkbox-size, calc(var(--lumo-size-m) / 2));
      --_focus-ring-color: var(--vaadin-focus-ring-color, var(--lumo-primary-color-50pct));
      --_focus-ring-width: var(--vaadin-focus-ring-width, 2px);
      --_selection-color: var(--vaadin-selection-color, var(--lumo-primary-color));
      --_invalid-background: var(--vaadin-input-field-invalid-background, var(--lumo-error-color-10pct));
      --_disabled-checkmark-color: var(--vaadin-checkbox-disabled-checkmark-color, var(--lumo-contrast-30pct));
    }

    [part='label'] {
      display: flex;
      position: relative;
      max-width: max-content;
    }

    :host([has-label]) ::slotted(label) {
      padding: var(
        --vaadin-checkbox-label-padding,
        var(--lumo-space-xs) var(--lumo-space-s) var(--lumo-space-xs) var(--lumo-space-xs)
      );
    }

    :host([dir='rtl'][has-label]) ::slotted(label) {
      padding: var(--lumo-space-xs) var(--lumo-space-xs) var(--lumo-space-xs) var(--lumo-space-s);
    }

    :host([has-label][required]) ::slotted(label) {
      padding-inline-end: var(--lumo-space-m);
    }

    [part='checkbox'] {
      width: var(--_checkbox-size);
      height: var(--_checkbox-size);
      margin: var(--lumo-space-xs);
      position: relative;
      border-radius: var(--vaadin-checkbox-border-radius, var(--lumo-border-radius-s));
      background: var(--vaadin-checkbox-background, var(--lumo-contrast-20pct));
      transition:
        transform 0.2s cubic-bezier(0.12, 0.32, 0.54, 2),
        background-color 0.15s;
      cursor: var(--lumo-clickable-cursor);
      /* Default field border color */
      --_input-border-color: var(--vaadin-input-field-border-color, var(--lumo-contrast-50pct));
    }

    :host([indeterminate]),
    :host([checked]) {
      --vaadin-input-field-border-color: transparent;
    }

    :host([indeterminate]) [part='checkbox'],
    :host([checked]) [part='checkbox'] {
      background-color: var(--_selection-color);
    }

    /* Checkmark */
    [part='checkbox']::after {
      pointer-events: none;
      font-family: 'lumo-icons';
      content: var(--vaadin-checkbox-checkmark-char, var(--lumo-icons-checkmark));
      color: var(--vaadin-checkbox-checkmark-color, var(--lumo-primary-contrast-color));
      font-size: var(--vaadin-checkbox-checkmark-size, calc(var(--_checkbox-size) + 2px));
      line-height: 1;
      position: absolute;
      top: -1px;
      left: -1px;
      contain: content;
      opacity: 0;
    }

    :host([checked]) [part='checkbox']::after {
      opacity: 1;
    }

    :host([readonly]:not([checked]):not([indeterminate])) {
      color: var(--lumo-secondary-text-color);
    }

    :host([readonly]:not([checked]):not([indeterminate])) [part='checkbox'] {
      background: transparent;
      box-shadow: none;
    }

    :host([readonly]:not([checked]):not([indeterminate])) [part='checkbox']::after {
      content: '';
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      top: 0;
      left: 0;
      opacity: 1;
      border: var(--vaadin-input-field-readonly-border, 1px dashed var(--lumo-contrast-50pct));
    }

    /* Indeterminate checkmark */
    :host([indeterminate]) [part='checkbox']::after {
      content: var(--vaadin-checkbox-checkmark-char-indeterminate, '');
      opacity: 1;
      top: 45%;
      height: 10%;
      left: 22%;
      right: 22%;
      width: auto;
      border: 0;
      background-color: var(--lumo-primary-contrast-color);
    }

    /* Focus ring */
    :host([focus-ring]) [part='checkbox'] {
      box-shadow:
        0 0 0 1px var(--lumo-base-color),
        0 0 0 calc(var(--_focus-ring-width) + 1px) var(--_focus-ring-color),
        inset 0 0 0 var(--_input-border-width, 0) var(--_input-border-color);
    }

    :host([focus-ring][readonly]:not([checked]):not([indeterminate])) [part='checkbox'] {
      box-shadow:
        0 0 0 1px var(--lumo-base-color),
        0 0 0 calc(var(--_focus-ring-width) + 1px) var(--_focus-ring-color);
    }

    /* Disabled */
    :host([disabled]) {
      pointer-events: none;
      --vaadin-input-field-border-color: var(--lumo-contrast-20pct);
    }

    :host([disabled]) ::slotted(label) {
      color: inherit;
    }

    :host([disabled]) [part='checkbox'] {
      background-color: var(--vaadin-checkbox-disabled-background, var(--lumo-contrast-10pct));
    }

    :host([disabled]) [part='checkbox']::after {
      color: var(--_disabled-checkmark-color);
    }

    :host([disabled]) [part='label'],
    :host([disabled]) [part='helper-text'] {
      color: var(--lumo-disabled-text-color);
      -webkit-text-fill-color: var(--lumo-disabled-text-color);
    }

    :host([indeterminate][disabled]) [part='checkbox']::after {
      background-color: var(--_disabled-checkmark-color);
    }

    :host([readonly][checked]:not([disabled])) [part='checkbox'],
    :host([readonly][indeterminate]:not([disabled])) [part='checkbox'] {
      background-color: var(--vaadin-checkbox-readonly-checked-background, var(--lumo-contrast-70pct));
    }

    /* Used for activation "halo" */
    [part='checkbox']::before {
      pointer-events: none;
      color: transparent;
      width: 100%;
      height: 100%;
      line-height: var(--_checkbox-size);
      border-radius: inherit;
      background-color: inherit;
      transform: scale(1.4);
      opacity: 0;
      transition:
        transform 0.1s,
        opacity 0.8s;
    }

    /* Hover */
    :host(:not([checked]):not([indeterminate]):not([disabled]):not([readonly]):not([invalid]):hover) [part='checkbox'] {
      background: var(--vaadin-checkbox-background-hover, var(--lumo-contrast-30pct));
    }

    /* Disable hover for touch devices */
    @media (pointer: coarse) {
      /* prettier-ignore */
      :host(:not([checked]):not([indeterminate]):not([disabled]):not([readonly]):not([invalid]):hover) [part='checkbox'] {
        background: var(--vaadin-checkbox-background, var(--lumo-contrast-20pct));
      }
    }

    /* Active */
    :host([active]) [part='checkbox'] {
      transform: scale(0.9);
      transition-duration: 0.05s;
    }

    :host([active][checked]) [part='checkbox'] {
      transform: scale(1.1);
    }

    :host([active]:not([checked])) [part='checkbox']::before {
      transition-duration: 0.01s, 0.01s;
      transform: scale(0);
      opacity: 0.4;
    }

    /* Required */
    :host([required]) [part='required-indicator'] {
      position: absolute;
      top: var(--lumo-space-xs);
      right: var(--lumo-space-xs);
    }

    :host([required][dir='rtl']) [part='required-indicator'] {
      right: auto;
      left: var(--lumo-space-xs);
    }

    :host([required]) [part='required-indicator']::after {
      content: var(--lumo-required-field-indicator, '\\2022');
      transition: opacity 0.2s;
      color: var(--lumo-required-field-indicator-color, var(--lumo-primary-text-color));
      width: 1em;
      text-align: center;
    }

    :host(:not([has-label])) [part='required-indicator'] {
      display: none;
    }

    /* Invalid */
    :host([invalid]) {
      --vaadin-input-field-border-color: var(--lumo-error-color);
    }

    :host([invalid]) [part='checkbox'] {
      background: var(--_invalid-background);
      background-image: linear-gradient(var(--_invalid-background) 0%, var(--_invalid-background) 100%);
    }

    :host([invalid]:hover) [part='checkbox'] {
      background-image: linear-gradient(var(--_invalid-background) 0%, var(--_invalid-background) 100%),
        linear-gradient(var(--_invalid-background) 0%, var(--_invalid-background) 100%);
    }

    :host([invalid][focus-ring]) {
      --_focus-ring-color: var(--lumo-error-color-50pct);
    }

    :host([invalid]) [part='required-indicator']::after {
      color: var(--lumo-required-field-indicator-color, var(--lumo-error-text-color));
    }

    /* Error message */
    [part='error-message'] {
      font-size: var(--vaadin-input-field-error-font-size, var(--lumo-font-size-xs));
      line-height: var(--lumo-line-height-xs);
      font-weight: var(--vaadin-input-field-error-font-weight, 400);
      color: var(--vaadin-input-field-error-color, var(--lumo-error-text-color));
      will-change: max-height;
      transition: 0.4s max-height;
      max-height: 5em;
      padding-inline-start: var(--lumo-space-xs);
    }

    :host([has-error-message]) [part='error-message']::after,
    :host([has-helper]) [part='helper-text']::after {
      content: '';
      display: block;
      height: 0.4em;
    }

    :host(:not([invalid])) [part='error-message'] {
      max-height: 0;
      overflow: hidden;
    }

    /* Helper */
    [part='helper-text'] {
      display: block;
      color: var(--vaadin-input-field-helper-color, var(--lumo-secondary-text-color));
      font-size: var(--vaadin-input-field-helper-font-size, var(--lumo-font-size-xs));
      line-height: var(--lumo-line-height-xs);
      font-weight: var(--vaadin-input-field-helper-font-weight, 400);
      margin-left: calc(var(--lumo-border-radius-m) / 4);
      transition: color 0.2s;
      padding-inline-start: var(--lumo-space-xs);
    }

    :host(:hover:not([readonly])) [part='helper-text'] {
      color: var(--lumo-body-text-color);
    }

    :host([has-error-message]) ::slotted(label),
    :host([has-helper]) ::slotted(label) {
      padding-bottom: 0;
    }
  `,{moduleId:"lumo-checkbox"});const of=z(c=>class extends c{static get properties(){return{stateTarget:{type:Object,observer:"_stateTargetChanged"}}}static get delegateAttrs(){return[]}static get delegateProps(){return[]}ready(){super.ready();this._createDelegateAttrsObserver();this._createDelegatePropsObserver()}_stateTargetChanged(a){a&&(this._ensureAttrsDelegated(),this._ensurePropsDelegated())}_createDelegateAttrsObserver(){this._createMethodObserver(`_delegateAttrsChanged(${this.constructor.delegateAttrs.join(", ")})`)}_createDelegatePropsObserver(){this._createMethodObserver(`_delegatePropsChanged(${this.constructor.delegateProps.join(", ")})`)}_ensureAttrsDelegated(){this.constructor.delegateAttrs.forEach(a=>
{this._delegateAttribute(a,this[a])})}_ensurePropsDelegated(){this.constructor.delegateProps.forEach(a=>{this._delegateProperty(a,this[a])})}_delegateAttrsChanged(...a){this.constructor.delegateAttrs.forEach((b,d)=>{this._delegateAttribute(b,a[d])})}_delegatePropsChanged(...a){this.constructor.delegateProps.forEach((b,d)=>{this._delegateProperty(b,a[d])})}_delegateAttribute(a,b){this.stateTarget&&("invalid"===a&&this._delegateAttribute("aria-invalid",b?"true":!1),"boolean"===typeof b?this.stateTarget.toggleAttribute(a,
b):b?this.stateTarget.setAttribute(a,b):this.stateTarget.removeAttribute(a))}_delegateProperty(a,b){this.stateTarget&&(this.stateTarget[a]=b)}}),pf=z(c=>class extends c{static get properties(){return{inputElement:{type:Object,readOnly:!0,observer:"_inputElementChanged"},type:{type:String,readOnly:!0},value:{type:String,value:"",observer:"_valueChanged",notify:!0,sync:!0},_hasInputValue:{type:Boolean,value:!1,observer:"_hasInputValueChanged"}}}constructor(){super();this._boundOnInput=this.__onInput.bind(this);
this._boundOnChange=this._onChange.bind(this)}get _hasValue(){return null!=this.value&&""!==this.value}get _inputElementValueProperty(){return"value"}get _inputElementValue(){return this.inputElement?this.inputElement[this._inputElementValueProperty]:void 0}set _inputElementValue(a){this.inputElement&&(this.inputElement[this._inputElementValueProperty]=a);this._hasInputValue=a&&0<a.length}clear(){this._hasInputValue=!1;this._inputElementValue=this.value=""}_addInputListeners(a){a.addEventListener("input",
this._boundOnInput);a.addEventListener("change",this._boundOnChange)}_removeInputListeners(a){a.removeEventListener("input",this._boundOnInput);a.removeEventListener("change",this._boundOnChange)}_forwardInputValue(a){this.inputElement&&(this._inputElementValue=null!=a?a:"")}_inputElementChanged(a,b){a?this._addInputListeners(a):b&&this._removeInputListeners(b)}_hasInputValueChanged(a,b){(a||b)&&this.dispatchEvent(new CustomEvent("has-input-value-changed"))}__onInput(a){this._setHasInputValue(a);
this._onInput(a)}_onInput(a){const b=a.composedPath()[0];this.__userInput=a.isTrusted;this.value=b.value;this.__userInput=!1}_onChange(a){}_toggleHasValue(a){this.toggleAttribute("has-value",a)}_valueChanged(a,b){this._toggleHasValue(this._hasValue);if(""!==a||void 0!==b)this.__userInput||this._forwardInputValue(a)}_setHasInputValue(a){this._hasInputValue=0<a.composedPath()[0].value.length}}),qf=z(c=>class extends of(Db(pf(c))){static get properties(){return{checked:{type:Boolean,value:!1,notify:!0,
reflectToAttribute:!0,sync:!0}}}static get delegateProps(){return[...super.delegateProps,"checked"]}_onChange(a){this._toggleChecked(a.target.checked)}_toggleChecked(a){this.checked=a}});class Gb extends Fb{constructor(c,a,b,d={}){super(c,a,b,{...d,useUniqueId:!0})}initCustomNode(c){this.__updateNodeId(c);this.__notifyChange(c)}teardownNode(c){(c=this.getSlotChild())&&c!==this.defaultNode?this.__notifyChange(c):(this.restoreDefaultNode(),this.updateDefaultNode(this.node))}attachDefaultNode(){const c=
super.attachDefaultNode();c&&this.__updateNodeId(c);return c}restoreDefaultNode(){}updateDefaultNode(c){this.__notifyChange(c)}observeNode(c){this.__nodeObserver&&this.__nodeObserver.disconnect();this.__nodeObserver=new MutationObserver(a=>{a.forEach(b=>{const d=b.target,e=d===this.node;"attributes"===b.type?e&&this.__updateNodeId(d):(e||d.parentElement===this.node)&&this.__notifyChange(this.node)})});this.__nodeObserver.observe(c,{attributes:!0,attributeFilter:["id"],childList:!0,subtree:!0,characterData:!0})}__hasContent(c){return c?
c.nodeType===Node.ELEMENT_NODE&&(customElements.get(c.localName)||0<c.children.length)||c.textContent&&""!==c.textContent.trim():!1}__notifyChange(c){this.dispatchEvent(new CustomEvent("slot-content-changed",{detail:{hasContent:this.__hasContent(c),node:c}}))}__updateNodeId(c){const a=!this.nodes||c===this.nodes[0];c.nodeType!==Node.ELEMENT_NODE||this.multiple&&!a||c.id||(c.id=this.defaultId)}}class rf extends Gb{constructor(c){super(c,"error-message","div")}setErrorMessage(c){this.errorMessage=c;
this.updateDefaultNode(this.node)}setInvalid(c){this.invalid=c;this.updateDefaultNode(this.node)}initAddedNode(c){c!==this.defaultNode&&this.initCustomNode(c)}initNode(c){this.updateDefaultNode(c)}initCustomNode(c){c.textContent&&!this.errorMessage&&(this.errorMessage=c.textContent.trim());super.initCustomNode(c)}restoreDefaultNode(){this.attachDefaultNode()}updateDefaultNode(c){const {errorMessage:a,invalid:b}=this,d=!(!b||!a||""===a.trim());c&&(c.textContent=d?a:"",c.hidden=!d,d&&Td(a,{mode:"assertive"}));
super.updateDefaultNode(c)}}class sf extends Gb{constructor(c){super(c,"helper",null)}setHelperText(c){this.helperText=c;this.getSlotChild()||this.restoreDefaultNode();this.node===this.defaultNode&&this.updateDefaultNode(this.node)}restoreDefaultNode(){var {helperText:c}=this;c&&""!==c.trim()&&(this.tagName="div",c=this.attachDefaultNode(),this.observeNode(c))}updateDefaultNode(c){c&&(c.textContent=this.helperText);super.updateDefaultNode(c)}initCustomNode(c){super.initCustomNode(c);this.observeNode(c)}}
class tf extends Gb{constructor(c){super(c,"label","label")}setLabel(c){this.label=c;this.getSlotChild()||this.restoreDefaultNode();this.node===this.defaultNode&&this.updateDefaultNode(this.node)}restoreDefaultNode(){var {label:c}=this;c&&""!==c.trim()&&(c=this.attachDefaultNode(),this.observeNode(c))}updateDefaultNode(c){c&&(c.textContent=this.label);super.updateDefaultNode(c)}initCustomNode(c){super.initCustomNode(c);this.observeNode(c)}}const uf=z(c=>class extends Bb(c){static get properties(){return{label:{type:String,
observer:"_labelChanged"}}}constructor(){super();this._labelController=new tf(this);this._labelController.addEventListener("slot-content-changed",a=>{this.toggleAttribute("has-label",a.detail.hasContent)})}get _labelId(){const a=this._labelNode;return a&&a.id}get _labelNode(){return this._labelController.node}ready(){super.ready();this.addController(this._labelController)}_labelChanged(a){this._labelController.setLabel(a)}}),vf=z(c=>class extends c{static get properties(){return{invalid:{type:Boolean,
reflectToAttribute:!0,notify:!0,value:!1},manualValidation:{type:Boolean,value:!1},required:{type:Boolean,reflectToAttribute:!0}}}validate(){const a=this.checkValidity();this._setInvalid(!a);this.dispatchEvent(new CustomEvent("validated",{detail:{valid:a}}));return a}checkValidity(){return!this.required||!!this.value}_setInvalid(a){this._shouldSetInvalid(a)&&(this.invalid=a)}_shouldSetInvalid(a){return!0}_requestValidation(){this.manualValidation||this.validate()}}),wf=c=>class extends vf(uf(Bb(c))){static get properties(){return{ariaTarget:{type:Object,
observer:"_ariaTargetChanged"},errorMessage:{type:String,observer:"_errorMessageChanged"},helperText:{type:String,observer:"_helperTextChanged"},accessibleName:{type:String,observer:"_accessibleNameChanged"},accessibleNameRef:{type:String,observer:"_accessibleNameRefChanged"}}}static get observers(){return["_invalidChanged(invalid)","_requiredChanged(required)"]}constructor(){super();this._fieldAriaController=new cf(this);this._helperController=new sf(this);this._errorController=new rf(this);this._errorController.addEventListener("slot-content-changed",
a=>{this.toggleAttribute("has-error-message",a.detail.hasContent)});this._labelController.addEventListener("slot-content-changed",a=>{const {hasContent:b,node:d}=a.detail;this.__labelChanged(b,d)});this._helperController.addEventListener("slot-content-changed",a=>{const {hasContent:b,node:d}=a.detail;this.toggleAttribute("has-helper",b);this.__helperChanged(b,d)})}get _errorNode(){return this._errorController.node}get _helperNode(){return this._helperController.node}ready(){super.ready();this.addController(this._fieldAriaController);
this.addController(this._helperController);this.addController(this._errorController)}__helperChanged(a,b){a?this._fieldAriaController.setHelperId(b.id):this._fieldAriaController.setHelperId(null)}_accessibleNameChanged(a){this._fieldAriaController.setAriaLabel(a)}_accessibleNameRefChanged(a){this._fieldAriaController.setLabelId(a,!0)}__labelChanged(a,b){a?this._fieldAriaController.setLabelId(b.id):this._fieldAriaController.setLabelId(null)}_errorMessageChanged(a){this._errorController.setErrorMessage(a)}_helperTextChanged(a){this._helperController.setHelperText(a)}_ariaTargetChanged(a){a&&
this._fieldAriaController.setTarget(a)}_requiredChanged(a){this._fieldAriaController.setRequired(a)}_invalidChanged(a){this._errorController.setInvalid(a);setTimeout(()=>{if(a){const b=this._errorNode;this._fieldAriaController.setErrorId(b&&b.id)}else this._fieldAriaController.setErrorId(null)})}};class xf extends Fb{constructor(c,a,b={}){({uniqueIdPrefix:b}=b);super(c,"input","input",{initializer:(d,e)=>{e.value&&(d.value=e.value);e.type&&d.setAttribute("type",e.type);d.id=this.defaultId;"function"===
typeof a&&a(d)},useUniqueId:!0,uniqueIdPrefix:b})}}class yf{constructor(c,a){this.input=c;this.__preventDuplicateLabelClick=this.__preventDuplicateLabelClick.bind(this);a.addEventListener("slot-content-changed",b=>{this.__initLabel(b.detail.node)});this.__initLabel(a.node)}__initLabel(c){c&&(c.addEventListener("click",this.__preventDuplicateLabelClick),this.input&&c.setAttribute("for",this.input.id))}__preventDuplicateLabelClick(){const c=a=>{a.stopImmediatePropagation();this.input.removeEventListener("click",
c)};this.input.addEventListener("click",c)}}const zf=c=>class extends wf(qf(bf($e(c)))){static get properties(){return{indeterminate:{type:Boolean,notify:!0,value:!1,reflectToAttribute:!0},name:{type:String,value:""},readonly:{type:Boolean,value:!1,reflectToAttribute:!0},tabindex:{type:Number,value:0,reflectToAttribute:!0}}}static get observers(){return["__readonlyChanged(readonly, inputElement)"]}static get delegateProps(){return[...super.delegateProps,"indeterminate"]}static get delegateAttrs(){return[...super.delegateAttrs,
"name","invalid","required"]}constructor(){super();this._setType("checkbox");this._boundOnInputClick=this._onInputClick.bind(this);this.value="on"}ready(){super.ready();this.addController(new xf(this,a=>{this._setInputElement(a);this._setFocusElement(a);this.ariaTarget=this.stateTarget=a}));this.addController(new yf(this.inputElement,this._labelController));this._createMethodObserver("_checkedChanged(checked)")}_shouldSetActive(a){return this.readonly||"a"===a.target.localName||a.target===this._helperNode||
a.target===this._errorNode?!1:super._shouldSetActive(a)}_addInputListeners(a){super._addInputListeners(a);a.addEventListener("click",this._boundOnInputClick)}_removeInputListeners(a){super._removeInputListeners(a);a.removeEventListener("click",this._boundOnInputClick)}_onInputClick(a){this.readonly&&a.preventDefault()}__readonlyChanged(a,b){b&&(a?b.setAttribute("aria-readonly","true"):b.removeAttribute("aria-readonly"))}_toggleChecked(a){this.indeterminate&&(this.indeterminate=!1);super._toggleChecked(a)}checkValidity(){return!this.required||
!!this.checked}_setFocused(a){super._setFocused(a);!a&&document.hasFocus()&&this._requestValidation()}_checkedChanged(a){(a||this.__oldChecked)&&this._requestValidation();this.__oldChecked=a}_requiredChanged(a){super._requiredChanged(a);!1===a&&this._requestValidation()}_onRequiredIndicatorClick(){this._labelNode.click()}},Af=x.i`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none !important;
  }

  :host([disabled]) {
    -webkit-tap-highlight-color: transparent;
  }

  .vaadin-checkbox-container {
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: baseline;
  }

  [part='checkbox'],
  ::slotted(input),
  [part='label'] {
    grid-row: 1;
  }

  [part='checkbox'],
  ::slotted(input) {
    grid-column: 1;
  }

  [part='helper-text'],
  [part='error-message'] {
    grid-column: 2;
  }

  :host(:not([has-helper])) [part='helper-text'],
  :host(:not([has-error-message])) [part='error-message'] {
    display: none;
  }

  [part='checkbox'] {
    width: var(--vaadin-checkbox-size, 1em);
    height: var(--vaadin-checkbox-size, 1em);
    --_input-border-width: var(--vaadin-input-field-border-width, 0);
    --_input-border-color: var(--vaadin-input-field-border-color, transparent);
    box-shadow: inset 0 0 0 var(--_input-border-width, 0) var(--_input-border-color);
  }

  [part='checkbox']::before {
    display: block;
    content: '\\202F';
    line-height: var(--vaadin-checkbox-size, 1em);
    contain: paint;
  }

  /* visually hidden */
  ::slotted(input) {
    opacity: 0;
    cursor: inherit;
    margin: 0;
    align-self: stretch;
    -webkit-appearance: none;
    width: initial;
    height: initial;
  }

  @media (forced-colors: active) {
    [part='checkbox'] {
      outline: 1px solid;
      outline-offset: -1px;
    }

    :host([disabled]) [part='checkbox'],
    :host([disabled]) [part='checkbox']::after {
      outline-color: GrayText;
    }

    :host(:is([checked], [indeterminate])) [part='checkbox']::after {
      outline: 1px solid;
      outline-offset: -1px;
      border-radius: inherit;
    }

    :host([focused]) [part='checkbox'],
    :host([focused]) [part='checkbox']::after {
      outline-width: 2px;
    }
  }
`;O("vaadin-checkbox",Af,{moduleId:"vaadin-checkbox-styles"});class Bf extends zf(Oc(vb(Ba))){static get is(){return"vaadin-checkbox"}static get template(){return zb`
      <div class="vaadin-checkbox-container">
        <div part="checkbox" aria-hidden="true"></div>
        <slot name="input"></slot>
        <div part="label">
          <slot name="label"></slot>
          <div part="required-indicator" on-click="_onRequiredIndicatorClick"></div>
        </div>
        <div part="helper-text">
          <slot name="helper"></slot>
        </div>
        <div part="error-message">
          <slot name="error-message"></slot>
        </div>
      </div>
      <slot name="tooltip"></slot>
    `}ready(){super.ready();this._tooltipController=new Wc(this);this._tooltipController.setAriaTarget(this.inputElement);this.addController(this._tooltipController)}}V(Bf);const Cf=c=>class extends c{static get properties(){return{width:{type:String,value:"58px",sync:!0},autoWidth:{type:Boolean,value:!0},flexGrow:{type:Number,value:0,sync:!0},selectAll:{type:Boolean,value:!1,notify:!0,sync:!0},autoSelect:{type:Boolean,value:!1,sync:!0},dragSelect:{type:Boolean,value:!1,sync:!0},_indeterminate:{type:Boolean,
sync:!0},_selectAllHidden:Boolean}}static get observers(){return["_onHeaderRendererOrBindingChanged(_headerRenderer, _headerCell, path, header, selectAll, _indeterminate, _selectAllHidden)"]}constructor(){super();this.__onCellTrack=this.__onCellTrack.bind(this);this.__onCellClick=this.__onCellClick.bind(this);this.__onCellMouseDown=this.__onCellMouseDown.bind(this);this.__onActiveItemChanged=this.__onActiveItemChanged.bind(this);this.__onSelectRowCheckboxChange=this.__onSelectRowCheckboxChange.bind(this);
this.__onSelectAllCheckboxChange=this.__onSelectAllCheckboxChange.bind(this)}connectedCallback(){super.connectedCallback();this._grid&&this._grid.addEventListener("active-item-changed",this.__onActiveItemChanged)}disconnectedCallback(){super.disconnectedCallback();this._grid&&this._grid.removeEventListener("active-item-changed",this.__onActiveItemChanged)}_defaultHeaderRenderer(a,b){b=a.firstElementChild;b||(b=document.createElement("vaadin-checkbox"),b.setAttribute("aria-label","Select All"),b.classList.add("vaadin-grid-select-all-checkbox"),
b.addEventListener("change",this.__onSelectAllCheckboxChange),a.appendChild(b));a=this.__isChecked(this.selectAll,this._indeterminate);b.checked=a;b.hidden=this._selectAllHidden;b.indeterminate=this._indeterminate}_defaultRenderer(a,b,{item:d,selected:e}){b=a.firstElementChild;b||(b=document.createElement("vaadin-checkbox"),b.setAttribute("aria-label","Select Row"),b.addEventListener("change",this.__onSelectRowCheckboxChange),a.appendChild(b),xa(a,"track",this.__onCellTrack),a.addEventListener("mousedown",
this.__onCellMouseDown),a.addEventListener("click",this.__onCellClick));b.__item=d;b.checked=e;a=this._grid.__isItemSelectable(d);b.readonly=!a;b.hidden=!a&&!e}__onSelectAllCheckboxChange(a){this._indeterminate||a.currentTarget.checked?this._selectAll():this._deselectAll()}__onSelectRowCheckboxChange(a){this.__toggleItem(a.currentTarget.__item,a.currentTarget.checked)}__onCellTrack(a){if(this.dragSelect)if(this.__dragCurrentY=a.detail.y,this.__dragDy=a.detail.dy,"start"===a.detail.state){const b=
this._grid._getRenderedRows().find(d=>d.contains(a.currentTarget.assignedSlot));this.__selectOnDrag=!this._grid._isSelected(b._item);this.__dragStartIndex=b.index;this.__dragStartItem=b._item;this.__dragAutoScroller()}else"end"===a.detail.state&&(this.__dragStartItem&&this.__toggleItem(this.__dragStartItem,this.__selectOnDrag),setTimeout(()=>{this.__dragStartIndex=void 0}))}__onCellMouseDown(a){this.dragSelect&&a.preventDefault()}__onCellClick(a){void 0!==this.__dragStartIndex&&a.preventDefault()}_onCellKeyDown(a){const b=
a.composedPath()[0];32===a.keyCode&&(b===this._headerCell?this.selectAll?this._deselectAll():this._selectAll():this._cells.includes(b)&&!this.autoSelect&&this.__toggleItem(b._content.firstElementChild.__item))}__onActiveItemChanged(a){a=a.detail.value;if(this.autoSelect){const b=a||this.__previousActiveItem;b&&this.__toggleItem(b)}this.__previousActiveItem=a}__dragAutoScroller(){if(void 0!==this.__dragStartIndex){var a=this._grid._getRenderedRows(),b=a.find(e=>{e=e.getBoundingClientRect();return this.__dragCurrentY>=
e.top&&this.__dragCurrentY<=e.bottom}),d=b?b.index:void 0;b=this.__getScrollableArea();this.__dragCurrentY<b.top?d=this._grid._firstVisibleIndex:this.__dragCurrentY>b.bottom&&(d=this._grid._lastVisibleIndex);void 0!==d&&a.forEach(e=>{if(d>this.__dragStartIndex&&e.index>=this.__dragStartIndex&&e.index<=d||d<this.__dragStartIndex&&e.index<=this.__dragStartIndex&&e.index>=d)this.__toggleItem(e._item,this.__selectOnDrag),this.__dragStartItem=void 0});a=.15*b.height;0>this.__dragDy&&this.__dragCurrentY<
b.top+a&&(this._grid.$.table.scrollTop-=10*Math.min(1,(b.top+a-this.__dragCurrentY)/a));0<this.__dragDy&&this.__dragCurrentY>b.bottom-a&&(this._grid.$.table.scrollTop+=10*Math.min(1,(this.__dragCurrentY-(b.bottom-a))/a));setTimeout(()=>this.__dragAutoScroller(),10)}}__getScrollableArea(){const a=this._grid.$.table.getBoundingClientRect(),b=this._grid.$.header.getBoundingClientRect(),d=this._grid.$.footer.getBoundingClientRect();return{top:a.top+b.height,bottom:a.bottom-d.height,left:a.left,right:a.right,
height:a.height-b.height-d.height,width:a.width}}_selectAll(){}_deselectAll(){}_selectItem(a){}_deselectItem(a){}__toggleItem(a,b=!this._grid._isSelected(a)){b!==this._grid._isSelected(a)&&(b?this._selectItem(a):this._deselectItem(a))}__isChecked(a,b){return b||a}},Df=c=>class extends Cf(c){static get properties(){return{__previousActiveItem:Object}}static get observers(){return["__onSelectAllChanged(selectAll)"]}constructor(){super();this.__boundUpdateSelectAllVisibility=this.__updateSelectAllVisibility.bind(this);
this.__boundOnSelectedItemsChanged=this.__onSelectedItemsChanged.bind(this)}disconnectedCallback(){this._grid.removeEventListener("data-provider-changed",this.__boundUpdateSelectAllVisibility);this._grid.removeEventListener("is-item-selectable-changed",this.__boundUpdateSelectAllVisibility);this._grid.removeEventListener("filter-changed",this.__boundOnSelectedItemsChanged);this._grid.removeEventListener("selected-items-changed",this.__boundOnSelectedItemsChanged);super.disconnectedCallback()}connectedCallback(){super.connectedCallback();
this._grid&&(this._grid.addEventListener("data-provider-changed",this.__boundUpdateSelectAllVisibility),this._grid.addEventListener("is-item-selectable-changed",this.__boundUpdateSelectAllVisibility),this._grid.addEventListener("filter-changed",this.__boundOnSelectedItemsChanged),this._grid.addEventListener("selected-items-changed",this.__boundOnSelectedItemsChanged),this.__updateSelectAllVisibility())}__onSelectAllChanged(a){void 0!==a&&this._grid&&(this.__selectAllInitialized?this._selectAllChangeLock||
(a&&this.__hasArrayDataProvider()?this.__withFilteredItemsArray(b=>{this._grid.selectedItems=b}):this._grid.selectedItems=[]):this.__selectAllInitialized=!0)}_selectAll(){this.selectAll=!0}_deselectAll(){this.selectAll=!1}_selectItem(a){this._grid.__isItemSelectable(a)&&this._grid.selectItem(a)}_deselectItem(a){this._grid.__isItemSelectable(a)&&this._grid.deselectItem(a)}__hasArrayDataProvider(){return Array.isArray(this._grid.items)&&!!this._grid.dataProvider}__onSelectedItemsChanged(){this._selectAllChangeLock=
!0;this.__hasArrayDataProvider()&&this.__withFilteredItemsArray(a=>{this._grid.selectedItems.length?a.every(b=>this._grid._isSelected(b))?(this.selectAll=!0,this._indeterminate=!1):(this.selectAll=!1,this._indeterminate=!0):this._indeterminate=this.selectAll=!1});this._selectAllChangeLock=!1}__updateSelectAllVisibility(){this._selectAllHidden=!Array.isArray(this._grid.items)||!!this._grid.isItemSelectable}__withFilteredItemsArray(a){const b={page:0,pageSize:Infinity,sortOrders:[],filters:this._grid._mapFilters()};
this._grid.dataProvider(b,d=>a(d))}};class Ef extends Df(Kc){static get is(){return"vaadin-grid-selection-column"}}V(Ef);O("vaadin-grid-sorter",x.i`
    :host {
      justify-content: flex-start;
      align-items: baseline;
      -webkit-user-select: none;
      -moz-user-select: none;
      user-select: none;
      cursor: var(--lumo-clickable-cursor);
    }

    [part='content'] {
      display: inline-block;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    [part='indicators'] {
      margin-left: var(--lumo-space-s);
    }

    [part='indicators']::before {
      transform: scale(0.8);
    }

    :host(:not([direction]):not(:hover)) [part='indicators'] {
      color: var(--lumo-tertiary-text-color);
    }

    :host([direction]) {
      color: var(--vaadin-selection-color-text, var(--lumo-primary-text-color));
    }

    [part='order'] {
      font-size: var(--lumo-font-size-xxs);
      line-height: 1;
    }

    /* RTL specific styles */

    :host([dir='rtl']) [part='indicators'] {
      margin-right: var(--lumo-space-s);
      margin-left: 0;
    }
  `,{moduleId:"lumo-grid-sorter"});const bd=document.createElement("template");bd.innerHTML="\n  \x3cstyle\x3e\n    @font-face {\n      font-family: 'vaadin-grid-sorter-icons';\n      src: url(data:application/font-woff;charset\x3dutf-8;base64,d09GRgABAAAAAAQwAA0AAAAABuwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABGRlRNAAAEFAAAABkAAAAcfep+mUdERUYAAAP4AAAAHAAAAB4AJwAOT1MvMgAAAZgAAAA/AAAAYA8TBPpjbWFwAAAB7AAAAFUAAAFeF1fZ4mdhc3AAAAPwAAAACAAAAAgAAAAQZ2x5ZgAAAlgAAABcAAAAnMvguMloZWFkAAABMAAAAC8AAAA2C5Ap72hoZWEAAAFgAAAAHQAAACQGbQPHaG10eAAAAdgAAAAUAAAAHAoAAABsb2NhAAACRAAAABIAAAASAIwAYG1heHAAAAGAAAAAFgAAACAACwAKbmFtZQAAArQAAAECAAACZxWCgKhwb3N0AAADuAAAADUAAABZCrApUXicY2BkYGAA4rDECVrx/DZfGbhZGEDgyqNPOxH0/wNMq5kPALkcDEwgUQBWRA0dAHicY2BkYGA+8P8AAwMLAwgwrWZgZEAFbABY4QM8AAAAeJxjYGRgYOAAQiYGEICQSAAAAi8AFgAAeJxjYGY6yziBgZWBgWkm0xkGBoZ+CM34msGYkZMBFTAKoAkwODAwvmRiPvD/AIMDMxCD1CDJKjAwAgBktQsXAHicY2GAAMZQCM0EwqshbAALxAEKeJxjYGBgZoBgGQZGBhCIAPIYwXwWBhsgzcXAwcAEhIwMCi+Z/v/9/x+sSuElA4T9/4k4K1gHFwMMMILMY2QDYmaoABOQYGJABUA7WBiGNwAAJd4NIQAAAAAAAAAACAAIABAAGAAmAEAATgAAeJyNjLENgDAMBP9tIURJwQCMQccSZgk2i5fIYBDAidJjycXr7x5EPwE2wY8si7jmyBNXGo/bNBerxJNrpxhbO3/fEFpx8ZICpV+ghxJ74fAMe+h7Ox14AbrsHB14nK2QQWrDMBRER4mTkhQK3ZRQKOgCNk7oGQqhhEIX2WSlWEI1BAlkJ5CDdNsj5Ey9Rncdi38ES+jzNJo/HwTgATcoDEthhY3wBHc4CE+pfwsX5F/hGe7Vo/AcK/UhvMSz+mGXKhZU6pww8ISz3oWn1BvhgnwTnuEJf8Jz1OpFeIlX9YULDLdFi4ASHolkSR0iuYdjLak1vAequBhj21D61Nqyi6l3qWybGPjySbPHGScGJl6dP58MYcQRI0bts7mjebBqrFENH7t3qWtj0OuqHnXcW7b0HOTZFnKryRGW2hFX1m0O2vEM3opNMfTau+CS6Z3Vx6veNnEXY6jwDxhsc2gAAHicY2BiwA84GBgYmRiYGJkZmBlZGFkZ2djScyoLMgzZS/MyDQwMwLSrpYEBlIbxjQDrzgsuAAAAAAEAAf//AA94nGNgZGBg4AFiMSBmYmAEQnYgZgHzGAAD6wA2eJxjYGBgZACCKyoz1cD0o087YTQATOcIewAAAA\x3d\x3d) format('woff');\n      font-weight: normal;\n      font-style: normal;\n    }\n  \x3c/style\x3e\n";
document.head.appendChild(bd.content);O("vaadin-grid-sorter",x.i`
    :host {
      display: inline-flex;
      cursor: pointer;
      max-width: 100%;
    }

    [part='content'] {
      flex: 1 1 auto;
    }

    [part='indicators'] {
      position: relative;
      align-self: center;
      flex: none;
    }

    [part='order'] {
      display: inline;
      vertical-align: super;
    }

    [part='indicators']::before {
      font-family: 'vaadin-grid-sorter-icons';
      display: inline-block;
    }

    :host(:not([direction])) [part='indicators']::before {
      content: '\\e901';
    }

    :host([direction='asc']) [part='indicators']::before {
      content: '\\e900';
    }

    :host([direction='desc']) [part='indicators']::before {
      content: '\\e902';
    }
  `,{moduleId:"vaadin-grid-sorter-styles"});const Ff=c=>class extends c{static get properties(){return{path:String,direction:{type:String,reflectToAttribute:!0,notify:!0,value:null,sync:!0},_order:{type:Number,value:null,sync:!0}}}static get observers(){return["_pathOrDirectionChanged(path, direction)"]}ready(){super.ready();this.addEventListener("click",this._onClick.bind(this))}connectedCallback(){super.connectedCallback();this._grid?this._grid.__applySorters():this.__dispatchSorterChangedEvenIfPossible()}disconnectedCallback(){super.disconnectedCallback();
!this.parentNode&&this._grid?this._grid.__removeSorters([this]):this._grid&&this._grid.__applySorters()}_pathOrDirectionChanged(){this.__dispatchSorterChangedEvenIfPossible()}__dispatchSorterChangedEvenIfPossible(){void 0!==this.path&&void 0!==this.direction&&this.isConnected&&(this.dispatchEvent(new CustomEvent("sorter-changed",{detail:{shiftClick:!!this._shiftClick,fromSorterClick:!!this._fromSorterClick},bubbles:!0,composed:!0})),this._shiftClick=this._fromSorterClick=!1)}_getDisplayOrder(a){return null===
a?"":a+1}_onClick(a){if(!a.defaultPrevented){var b=this.getRootNode().activeElement;this!==b&&this.contains(b)||(a.preventDefault(),this._shiftClick=a.shiftKey,this._fromSorterClick=!0,this.direction="asc"===this.direction?"desc":"desc"===this.direction?null:"asc")}}};class Gf extends Ff(vb(Ab(Ba))){static get template(){return zb`
      <div part="content">
        <slot></slot>
      </div>
      <div part="indicators">
        <span part="order">[[_getDisplayOrder(_order)]]</span>
      </div>
    `}static get is(){return"vaadin-grid-sorter"}}V(Gf);var Hf=["Enter"," "];let r=class extends dd{constructor(c,a){super(c,a);this._columnElements=[];this.messages=this.itemIdPath=this._temporaryHighlightId=this._grid=null;this.selectionColumnEnabled=!0;this.viewModel=new ed;this._onSelectedItemsChange=this._onSelectedItemsChange.bind(this)}initialize(){this.addHandles([this.columns.on("before-changes",()=>this.renderNow()),this.columns.on("change",()=>this.onColumnChange()),T.on(()=>this.highlightIds,
"before-add",({target:c})=>{!this.multipleSelectionEnabled&&c.length&&c.removeAll()}),this.rowHighlightIds.on("change",()=>this.generateCellPartNames()),T.watch(()=>this.effectiveSize,()=>this._updateGridSize()),T.watch(()=>this.viewModel.editing,()=>{this.generateCellPartNames();this.requestContentUpdate()}),T.watch(()=>this.store?.state,(c,a)=>{"ready"!==c||"loaded"!==a&&"error"!==a||this.refreshPageCache()}),T.on(()=>this._table,"scroll",()=>this.viewModel.closeColumnMenus()),T.on(()=>this._table,
"scrollend",()=>{this.paginationEnabled||(this.pageIndex=this.getVirtualPageIndex())}),T.watch(()=>this.multipleSelectionEnabled,c=>{!c&&1<this.highlightIds.length&&this.highlightIds.removeAll()})])}destroy(){this.resetColumns();this.columns.destroyed||this.columns.destroy()}resetColumns(){this.columns.drain(c=>!c.destroyed&&c.destroy())}get _editInfos(){return this.viewModel.editableColumns.map(c=>c.editInfo).filter(Hb.isSome)}get _columnRendering(){return this.columnPerformanceModeEnabled?"lazy":
"eager"}get _selectedItems(){const {highlightIds:c,store:a}=this;return c.toArray().map(b=>a?.getItemByObjectId(b)??{objectId:b})}get _table(){return this._grid?.$?.table}get cellPartNameGenerator(){return this.viewModel.cellPartNameGenerator}set cellPartNameGenerator(c){this.viewModel.cellPartNameGenerator=c}get columns(){return this.viewModel.columns}set columns(c){this.viewModel.columns=c}get columnPerformanceModeEnabled(){return this.viewModel.columnPerformanceModeEnabled}set columnPerformanceModeEnabled(c){this.viewModel.columnPerformanceModeEnabled=
c}get columnReorderingEnabled(){return this.viewModel.columnReorderingEnabled}set columnReorderingEnabled(c){this.viewModel.columnReorderingEnabled=c}get pageIndex(){return this.viewModel.pageIndex}set pageIndex(c){this.viewModel.pageIndex=c}get dataProvider(){return this.viewModel.dataProvider}set dataProvider(c){this.viewModel.dataProvider=c}get effectiveSize(){return this.viewModel.effectiveSize}get hasInvalidColumnConfiguration(){return this.viewModel.hasInvalidColumnConfiguration}get highlightIds(){return this.viewModel.highlightIds}set highlightIds(c){this.viewModel.highlightIds=
c}get temporaryHighlightId(){return this._temporaryHighlightId}get isEditingActive(){return!!this._editInfos.length}get isReady(){return!!this._grid}get label(){return this.messages?.widgetLabel??""}set label(c){this._overrideIfSome("label",c)}get multipleSelectionEnabled(){return this.viewModel.multipleSelectionEnabled}set multipleSelectionEnabled(c){this.viewModel.multipleSelectionEnabled=c}get multiSortEnabled(){return this.viewModel.multiSortEnabled}set multiSortEnabled(c){this.viewModel.multiSortEnabled=
c}get pageSize(){return this.viewModel.pageSize}set pageSize(c){this.viewModel.pageSize=c}get paginationEnabled(){return this.viewModel.paginationEnabled}set paginationEnabled(c){this.viewModel.paginationEnabled=c}get rowDetailsRenderer(){return this.viewModel.rowDetailsRenderer}set rowDetailsRenderer(c){this.viewModel.rowDetailsRenderer=c}get rowHighlightIds(){return this.viewModel.rowHighlightIds}set rowHighlightIds(c){this.viewModel.rowHighlightIds=c}get size(){return this.viewModel.size}get sortOrders(){return this._grid?._sorters?
this._grid._sorters.filter(c=>!!c&&c.path).map(({direction:c,path:a})=>({direction:c,path:a})):[]}get store(){return this.viewModel.store}set store(c){this.viewModel.store=c}addSorter(c){this._grid?.__updateSorter(c,!1,!1);this.notifyChange("sortOrders")}getColumnProps(c,a){const {id:b}=this,{autoWidth:d,direction:e,fieldName:f,flexGrow:g,frozen:h,frozenToEnd:k,hidden:l,label:m,resizable:n,textAlign:p,width:q}=c,{renderFunction:y,footerRenderFunction:B,headerRenderFunction:C}=c,K=B?(da,F)=>B({root:da,
column:F}):void 0,Ua=C?(da,F)=>C({root:da,column:F}):void 0,yb=y?(da,F,If)=>y({root:da,column:F,rowData:If}):void 0;let ca="";c.direction&&(ca+=" direction");c.invalid&&(ca+=" invalid");return{footerRenderer:K,headerRenderer:Ua,renderer:yb,autoWidth:d,direction:e,flexGrow:g,frozen:h,frozenToEnd:k,headerPartName:ca,key:`${b}_${f}_${a}`,resizable:n,bind:this,"data-fieldName":f,header:m,hidden:this.hasInvalidColumnConfiguration||l,path:f,"text-align":p,width:"number"===typeof q?`${q}px`:q,afterCreate:this._afterColumnCreate,
afterRemoved:this._afterColumnRemoved}}clearSelection(){this._clearSelection();this.scheduleRender()}clearSort(){let c=!1;this._grid&&(this._grid._sorters?.length&&(this._grid._sorters.forEach(a=>{a._order=null;a.direction=null}),c=!0),this.columns.length&&this.columns.some(a=>!!a.direction)&&(this.columns.forEach(a=>a.direction=null),c=!0),c&&(this.notifyChange("sortOrders"),this.scheduleRender()))}findColumn(c){return this.viewModel.findColumn(c)}generateCellPartNames(){this._grid?.generateCellPartNames()}getFirstVisibleRowIndex(){return this._grid?._firstVisibleIndex||
0}getVirtualPageIndex(){return Math.floor(this.getFirstVisibleRowIndex()/this.pageSize)}getLastVisibleRowIndex(){return this._grid?._lastVisibleIndex||0}getVisibleItemsCount(){return this._grid?._visibleItemsCount||0}getRowContainingNode(c){try{return this._grid?._getRowContainingNode(c)}catch{return null}}getSlotElementByName(c){return this._grid?.shadowRoot?.querySelector(`slot[name='${c}']`)??null}hasSorter(c){return this._grid?._sorters?.includes(c)||!1}hideColumn(c){this.viewModel.hideColumn(c)}recalculateColumnWidths(){this._grid?.recalculateColumnWidths()}async reset(){this._clearSelection();
await this.store?.reset();this.scrollToTop()}refreshPageCache(){this._grid?.clearCache();this._temporaryHighlightId=null}requestContentUpdate(){this._grid?.requestContentUpdate();this._temporaryHighlightId=null}selectRows(c){const {itemIdPath:a}=this;c=(c?.filter(b=>!this.highlightIds.includes(b[a]))).map(b=>b[a]);c.length&&(this.multipleSelectionEnabled||(this.highlightIds.removeAll(),c.splice(1)),this.highlightIds.addMany(c))}deselectRows(c){const {itemIdPath:a}=this;c=c?.map(b=>b[a])||[];c.length&&
this.highlightIds.removeMany(c)}showColumn(c){this.viewModel.showColumn(c)}sort({path:c,direction:a}){this.viewModel.sortColumn(c,a);this.notifyChange("sortOrders")}scrollToIndex(c){this._grid?.isConnected&&this._grid?.scrollToIndex(c);this._temporaryHighlightId=null}scrollToTop(){this.scrollToIndex(0)}scrollToBottom(){this.scrollToIndex(Infinity)}scrollLeft(c){const {_table:a}=this;a&&(a.scrollLeft=c)}toggleColumnVisibility(c){this.viewModel.toggleColumnVisibility(c)}onColumnChange(){this._columnElements.forEach(c=>
{this._applyRenderersToColumnElement(c)});this.requestContentUpdate()}render(){return U.tsx("div",{bind:this,class:this.classes("esri-grid",fd.globalCss.widget)},U.tsx("div",{bind:this,class:"esri-grid__content"},this._renderGrid()))}_renderGrid(){return U.tsx("vaadin-grid",{afterCreate:this._afterGridCreate,afterUpdate:this._afterGridUpdate,bind:this,cellPartNameGenerator:this.cellPartNameGenerator,class:"esri-grid__grid",columnRendering:this._columnRendering,columnReorderingAllowed:this.columnReorderingEnabled,
dataProvider:this.dataProvider,id:`${this.id}_grid`,itemIdPath:this.itemIdPath,multiSort:this.multiSortEnabled,pageSize:this.pageSize,ref:"grid",rowDetailsRenderer:this.rowDetailsRenderer,selectedItems:this._selectedItems,size:this.effectiveSize},this._renderAllColumns())}_renderAllColumns(){return"disabled"!==this.viewModel.state&&this.columns.length?[this._renderSelectionColumn(),this._renderColumns()]:null}_renderSelectionColumn(){return U.tsx("vaadin-grid-selection-column",{_selectAllHidden:!0,
autoWidth:!1,bind:this,dragSelect:!0,frozen:!0,hidden:this.hasInvalidColumnConfiguration||!this.selectionColumnEnabled,selectAll:!1,sortable:!1,textAlign:"center"})}_renderColumns(){return Array.from(this.columns,(c,a)=>"columns"in c?this._renderGroupColumn(c,a):U.tsx("vaadin-grid-column",{...this.getColumnProps(c,a)})).filter(Hb.isSome)}_renderGroupColumn(c,a){const b=this.getColumnProps(c,a);if(b.hidden||!c.columns)return null;c=c.columns.filter(({hidden:d})=>!d);return c.length?U.tsx("vaadin-grid-column-group",
{...b},c.map(d=>U.tsx("vaadin-grid-column",{...this.getColumnProps(d,a)}))):null}_afterGridCreate(c){const a=this._grid=c;a.setAttribute("theme","compact column-borders");customElements.whenDefined("vaadin-grid").then(()=>{this._appendStyles();this._addGridEventListeners()});a.__updateSorter=(b,d,e)=>{const f=a._sorters,g=!f.includes(b);if(b.direction||!g){b._order=null;var {multiSort:h,multiSortOnShiftClick:k,multiSortPriority:l}=a,m=f.filter(n=>n!==b);if(h&&(!k||!e)||k&&d)null!=b._initialOrder?
(g?f[b._initialOrder]=b:f.splice(b._initialOrder,0,b),b._initialOrder=null):a._sorters="append"===l?[...m,b]:[b,...m];else if(b.direction||k)a._sorters=b.direction?[b]:[],m.forEach(n=>{n._order=null;n.direction=null})}};a.__removeSorters=b=>{if(0!==b.length){var d=new Set(b.filter(e=>!e.direction));a._sorters=a._sorters.filter(e=>!d.has(e));a.__applySorters()}}}_appendStyles(){const c=this._grid?.shadowRoot,a=document.createElement("style");c&&(a.textContent='\n      #items [part~\x3d"row"][editing],\n      #items [part~\x3d"row"][editing][selected] {\n        z-index: 2;\n      }\n\n      #items [part~\x3d"editing"],\n      #items [part~\x3d"editing"][selected] {\n        z-index: 3;\n      }\n\n      [frozen], [frozen-to-end] {\n        z-index: 4;\n      }\n\n      [last-frozen] {\n        overflow: visible;\n      }\n\n      [part~\x3d\'cell\'] ::slotted(vaadin-grid-cell-content) {\n        align-items: center;\n        box-sizing: border-box !important;\n        height: 100%;\n        line-height: 2em;\n        min-height: 40px;\n      }\n\n      #items [part~\x3d"text-wrap"] {\n        text-wrap: wrap;\n      }\n    ',
c.appendChild(a))}_afterGridUpdate(c){this._grid||(this._grid=c)}_afterColumnCreate(c){this._columnElements.push(c)}_afterColumnRemoved(c){c=this._columnElements.indexOf(c,0);-1<c&&this._columnElements.splice(c,1)}_updateGridSize(){this._grid&&(this._grid.size=this.effectiveSize,this.scheduleRender())}_addGridEventListeners(){const c=this._grid;Xa.assertIsSome(c);this.addHandles([fa.on(c,["click","dblclick","keydown","pointerover","pointerout"],a=>this._onGridInteraction(a)),fa.on(c,["pointerover",
"pointerout","cell-focus"],a=>this._onTransientGridInteraction(a)),fa.on(c,"selected-items-changed",this._onSelectedItemsChange),fa.on(c,"sorter-changed",()=>this.notifyChange("sortOrders")),fa.on(c,"column-resize",a=>{a=a.detail.resizedColumn;const b=a.getAttribute("data-fieldName");this.findColumn(b)?.set({width:a.width})}),fa.on(c,"column-reorder",()=>this._onColumnOrderChange())])}_onGridInteraction(c){var a=this._grid;Xa.assertIsSome(a);if(("pointerover"===c.type||"pointerout"===c.type)&&c.relatedTarget!==
a){const {target:h,relatedTarget:k}=c;if(!this._isGridCellContentNode(h)||!this._isGridCellContentNode(k))return}let b=null;try{b=a.getEventContext(c)}catch(h){}if(b){var {column:d,index:e,item:f,section:g}=b;g&&("header"===g&&"keydown"===c.type&&d?.path&&Hf.includes(c.key)&&this.findColumn(d.path)?.sort(),a=`cell-${c.type}`,this.emit(a,{type:a,context:b,index:e,item:f,native:c,path:d?.path??void 0}))}}_onTransientGridInteraction(c){if("pointerout"===c.type)this._temporaryHighlightId=null;else{var a=
this._grid;if(a)try{const {item:b}=a.getEventContext(c);this._temporaryHighlightId=b?.objectId}catch{this._temporaryHighlightId=null}}}_isGridCellContentNode(c){return!!(c&&c instanceof HTMLElement&&"vaadin-grid-cell-content"===c.localName)}_onColumnOrderChange(){const c=this._grid;Xa.assertIsSome(c);const a=c._getColumnsInOrder(0),b=[],d=(this.viewModel.groupColumns.length?c._getColumnsInOrder(1):a).map(e=>e.getAttribute("data-fieldName"));a?.forEach(e=>{e=e.getAttribute("data-fieldName");if(null!=
e){const f=this.findColumn(e);b.push(e);f&&"columns"in f&&f.columns?.length&&f.columns.sort((g,h)=>d.indexOf(g.fieldName)>d.indexOf(h.fieldName)?1:-1)}});this.columns.sort((e,f)=>b.indexOf(e.fieldName)>b.indexOf(f.fieldName)?1:-1);this.notifyChange("sortOrders");this.emit("column-reorder",{type:"column-reorder"})}_clearSelection(){this.highlightIds.removeAll();this._temporaryHighlightId=null}_onSelectedItemsChange(c){const {highlightIds:a,itemIdPath:b}=this,d=c.detail.value.map(e=>e[b]);c=d.filter(e=>
!a.includes(e));if(!this.multipleSelectionEnabled&&c.length&&a.length)a.removeAll(),a.add(c[0]);else{const e=a.filter(f=>!d.includes(f));a.removeMany(e);a.addMany(c)}}_applyRenderersToColumnElement(c){var a=c?.path;if(a=null!=a?this.findColumn(a):void 0)try{const {renderFunction:b,footerRenderFunction:d,headerRenderFunction:e}=a;b&&"renderer"in c&&(c.renderer=(f,g,h)=>b({root:f,column:g,rowData:h}));d&&(c.footerRenderer=(f,g)=>d({root:f,column:g}));e&&(c.headerRenderer=(f,g)=>e({root:f,column:g}))}catch(b){}}};
t.__decorate([u.property()],r.prototype,"_editInfos",null);t.__decorate([u.property()],r.prototype,"_columnElements",void 0);t.__decorate([u.property()],r.prototype,"_columnRendering",null);t.__decorate([u.property()],r.prototype,"_selectedItems",null);t.__decorate([u.property()],r.prototype,"_grid",void 0);t.__decorate([u.property()],r.prototype,"_table",null);t.__decorate([u.property()],r.prototype,"_temporaryHighlightId",void 0);t.__decorate([u.property()],r.prototype,"cellPartNameGenerator",null);
t.__decorate([u.property()],r.prototype,"columns",null);t.__decorate([u.property()],r.prototype,"columnPerformanceModeEnabled",null);t.__decorate([u.property()],r.prototype,"columnReorderingEnabled",null);t.__decorate([u.property()],r.prototype,"pageIndex",null);t.__decorate([u.property()],r.prototype,"dataProvider",null);t.__decorate([u.property()],r.prototype,"effectiveSize",null);t.__decorate([u.property()],r.prototype,"hasInvalidColumnConfiguration",null);t.__decorate([u.property()],r.prototype,
"highlightIds",null);t.__decorate([u.property()],r.prototype,"temporaryHighlightId",null);t.__decorate([u.property()],r.prototype,"isEditingActive",null);t.__decorate([u.property()],r.prototype,"isReady",null);t.__decorate([u.property()],r.prototype,"itemIdPath",void 0);t.__decorate([u.property()],r.prototype,"label",null);t.__decorate([u.property(),gd.messageBundle("esri/widgets/FeatureTable/t9n/FeatureTable")],r.prototype,"messages",void 0);t.__decorate([u.property()],r.prototype,"multipleSelectionEnabled",
null);t.__decorate([u.property()],r.prototype,"multiSortEnabled",null);t.__decorate([u.property()],r.prototype,"pageSize",null);t.__decorate([u.property()],r.prototype,"paginationEnabled",null);t.__decorate([u.property()],r.prototype,"rowDetailsRenderer",null);t.__decorate([u.property()],r.prototype,"rowHighlightIds",null);t.__decorate([u.property()],r.prototype,"selectionColumnEnabled",void 0);t.__decorate([u.property()],r.prototype,"size",null);t.__decorate([u.property({readOnly:!0})],r.prototype,
"sortOrders",null);t.__decorate([u.property()],r.prototype,"store",null);t.__decorate([u.property()],r.prototype,"viewModel",void 0);return r=t.__decorate([cd.subclass("esri.widgets.FeatureTable.Grid.Grid")],r)});