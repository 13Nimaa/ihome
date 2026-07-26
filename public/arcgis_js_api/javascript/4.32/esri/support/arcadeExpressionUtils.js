// All material copyright Esri, All Rights Reserved, unless otherwise specified.
// See https://js.arcgis.com/4.32/esri/copyright.txt for details.
//>>built
define(["exports"],function(b){const c=/^(\$feature\[(?:"(?<doubleQuoted>[^"]+)"|'(?<singleQuoted>[^']+)')\]|\$feature\.(?<dotNotation>[a-zA-Z_][a-zA-Z0-9_]*))$/i,d=/^hash\(\$feature\['((\\'|[^'])+)'\]\) \* 8\.381e-8$/;b.getFieldNameFromSimpleExpression=function(a){if(a&&(a=a.match(c),a?.groups))return a.groups.doubleQuoted??a.groups.singleQuoted??a.groups.dotNotation};b.matchRandomRotationExpression=function(a){return a.match(d)?.[1]?.replace(/\\'/g,"'")??null};Object.defineProperty(b,Symbol.toStringTag,
{value:"Module"})});