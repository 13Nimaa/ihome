// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports","./ProjectionTransformation"],function(b,a){class c extends a.OperatorSimpleRelation{getOperatorType(){return 4}execute(d,e,f,g){return!a.relate(d,e,f,4,g)}}b.OperatorIntersects=c});