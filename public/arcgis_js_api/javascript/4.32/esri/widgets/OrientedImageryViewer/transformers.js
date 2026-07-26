// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(function(){return{point:a=>"point"===a.type?a:"polygon"===a.type||"polyline"===a.type?a.extent?.center??null:null,polygon:a=>"polygon"===a.type?a:null,polyline:a=>"polyline"===a.type?a:null}});