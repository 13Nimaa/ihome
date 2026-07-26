// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define("./chunks/tslib.es6 ./Graphic ./core/Clonable ./core/lang ./core/accessorSupport/decorators/property ./core/has ./core/Logger ./core/accessorSupport/decorators/subclass".split(" "),function(c,a,d,e,f,k,l,g){var b;a=b=class extends d.ClonableMixin(a){constructor(h){super(h);this.stackedAttributes=null}cloneShallow(){return new b({...super.cloneShallow(),stackedAttributes:this.stackedAttributes})}toJSON(){return{...super.toJSON(),stackedAttributes:e.clone(this.stackedAttributes)}}};c.__decorate([f.property()],
a.prototype,"stackedAttributes",void 0);return a=b=c.__decorate([g.subclass("esri.AttributeBinsGraphic")],a)});