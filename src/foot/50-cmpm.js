/* Tableau comparatif sous 992 px (23/12/2026) : un vrai tableau à trois colonnes, généré depuis le tableau du Designer
   (.h-cmp-scroll, masqué sous 992 px). Modifier les textes dans le Designer suffit, en FR comme en EN.
   La ligne des noms reste collée en haut de l'écran, et se place sous le menu quand celui-ci réapparaît. */
!function(){
var d=document,sc=d.querySelector('.h-cmp-scroll');if(!sc)return;
var R=sc.querySelectorAll('.h-cmp-main [class^=h-cmp-row]'),H=sc.querySelectorAll('.h-cmp-h'),B=sc.querySelectorAll('.h-cmp-bloom [class^=h-cmp-brow]'),bt=sc.querySelector('.h-cmp-btitle');
if(!R.length||B.length!=R.length||H.length<2||!bt)return;
function el(n,c,p,a){var e=d.createElement(n);if(c)e.className=c;for(var i in a||{})e.setAttribute(i,a[i]);if(p)p.appendChild(e);return e}
function cell(td,x){var v=el('div','h-cmpm-v',td);v.innerHTML='';[].forEach.call(x.querySelectorAll('img'),function(i){var g=i.cloneNode();g.removeAttribute('class');g.alt='';v.appendChild(g)});el('span','',v).textContent=x.textContent.trim()}
var t=el('table','h-cmpm'),h=el('tr','',el('thead','',t));
[H[0].firstElementChild,H[1].firstElementChild,bt].forEach(function(x,i){el('th',i==2?'is-b':'',h,{scope:'col'}).textContent=x.textContent.trim()});
[].forEach.call(R,function(r,i){var g=el('tbody','',t),a=el('tr','',g),b=el('tr','',g),c=r.querySelectorAll('.h-cmp-c');
el('th','',a,{scope:'rowgroup',colspan:2}).textContent=r.querySelector('.h-cmp-l').textContent.trim();
cell(el('td','is-b',a,{rowspan:2}),B[i]);
[0,1].forEach(function(j){cell(el('td',c[j].querySelector('.h-pill-no')?'is-n':c[j].querySelector('.h-pill-yes')?'is-y':'',b),c[j])})});
sc.parentNode.insertBefore(t,sc.nextSibling);
el('style','',d.head).textContent='.h-cmpm{display:none}@media(max-width:991px){.h-cmp-scroll{display:none}'
+'.h-cmpm{display:table;width:100%;margin-top:40px;table-layout:fixed;border-collapse:separate;border-spacing:0;color:#14103a;font-size:13px;line-height:1.3}'
+'.h-cmpm th,.h-cmpm td{padding:0 10px;text-align:left;vertical-align:top;font-weight:500;background:#eef1f6}'
+'.h-cmpm .is-b{background:#20539f;color:#fff}.h-cmpm thead .is-b{width:40%}'
+'.h-cmpm thead th{position:sticky;top:0;z-index:2;padding-top:14px;padding-bottom:14px;color:#555472;font-size:12px;border-bottom:1px solid rgba(20,16,58,.16);transition:top .35s cubic-bezier(.16,1,.3,1)}'
+'.h-page:has(.h-nav-wrap:not(.is-hidden)) .h-cmpm thead th{top:80px}'
+'.h-cmpm thead .is-b{color:#fff;font-size:17px;line-height:1.2;border-bottom-color:rgba(255,255,255,.35)}'
+'.h-cmpm thead th:first-child{border-top-left-radius:12px}.h-cmpm thead .is-b{border-top-right-radius:12px}'
+'.h-cmpm tbody th{padding-top:16px;font-size:14px;line-height:1.25}'
+'.h-cmpm tbody td{padding-top:10px;padding-bottom:16px;border-bottom:1px solid rgba(20,16,58,.12)}'
+'.h-cmpm tbody .is-b{vertical-align:bottom;padding-top:16px;border-bottom-color:rgba(255,255,255,.28)}'
+'.h-cmpm tbody:last-child td{border-bottom:0}.h-cmpm tbody:last-child tr:last-child td:first-child{border-bottom-left-radius:12px}.h-cmpm tbody:last-child .is-b{border-bottom-right-radius:12px}'
+'.h-cmpm-v{display:flex;flex-direction:column;align-items:flex-start;gap:6px}.h-cmpm-v img{display:block;width:12px;height:12px}.h-cmpm .is-b img{width:18px;height:18px}.h-cmpm .is-y img{filter:brightness(0)}'
+'.h-cmpm .is-n{color:#6b6885;font-weight:400}}'
+'@media(min-width:600px) and (max-width:991px){.h-cmpm{font-size:15px}.h-cmpm th,.h-cmpm td{padding-left:20px;padding-right:20px}.h-cmpm thead th{font-size:14px}.h-cmpm thead .is-b{font-size:20px;width:36%}.h-cmpm tbody th{font-size:17px}}'
}();
