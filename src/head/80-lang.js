/* BLOOM langue : l'adresse de la page dans l'autre langue se lit dans l'attribut data-traduction du bloc .h-page (ex. /en/case-studies). Remplace la table du code de tete, gardee en secours. */
(function(){var L=location,d=document,old=window.BLOOM_ALT,ext=/\.html$/.test(L.pathname)?".html":"";
function n(x){x=(x||"").trim().replace(/^https?:\/\/[^\/]+/,"").replace(/[?#].*$/,"").replace(/\.html$/,"").replace(/\/index$/,"/").replace(/(.)\/$/,"$1");return x?(x.charAt(0)==="/"?x:"/"+x):""}
function u(x){return x==="/"?L.origin+"/":L.origin+x+ext}
function alt(){var e=d.querySelector("[data-traduction]");return e?n(e.getAttribute("data-traduction")):""}
try{Object.defineProperty(window,"BLOOM_ALT",{configurable:true,get:function(){var v=alt();return v?u(v):old},set:function(v){old=v}})}catch(e){}
d.addEventListener("DOMContentLoaded",function(){var v=alt();if(!v)return;
var here=n(L.pathname)||"/",en=d.documentElement.lang==="en",fr=en?v:here,e=en?here:v;
[].slice.call(d.querySelectorAll('link[rel="alternate"][hreflang]')).forEach(function(l){l.remove()});
[["fr",fr],["en",e],["x-default",fr]].forEach(function(a){var l=d.createElement("link");l.rel="alternate";l.hreflang=a[0];l.href=u(a[1]);d.head.appendChild(l)});
[].slice.call(d.querySelectorAll("[data-lang-alt]")).forEach(function(a){a.setAttribute("href",u(v))})})})();