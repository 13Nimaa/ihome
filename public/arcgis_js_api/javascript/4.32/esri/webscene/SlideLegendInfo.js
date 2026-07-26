// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["../chunks/tslib.es6","../core/JSONSupport","../core/accessorSupport/decorators/property","../core/accessorSupport/decorators/subclass"],function(c,a,d,e){var b;a=b=class extends a{constructor(f){super(f);this.visible=!1}clone(){return new b({visible:this.visible})}cloneConstructProperties(){return{visible:this.visible}}};c.__decorate([d.property({type:Boolean,json:{default:!1,write:!0}})],a.prototype,"visible",void 0);return a=b=c.__decorate([e.subclass("esri.webscene.SlideLegendInfo")],
a)});