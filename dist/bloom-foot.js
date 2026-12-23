/* BLOOM – code personnalisé Webflow (foot). Généré par build.sh, ne pas modifier à la main. */

/* --- 10-portraits.js --- */
(function(){var d=document,w=d.querySelector("[data-picker]");if(!w)return;var ph=w.querySelector("[data-xphoto]");if(!ph)return;var s0=ph.src,done=false,RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;ph.removeAttribute("srcset");ph.removeAttribute("sizes");ph.style.transition="opacity .3s ease";function pre(){if(done)return;done=true;[].slice.call(w.querySelectorAll("[data-photo]")).forEach(function(c){new Image().src=c.getAttribute("data-photo")})}function sw(e){var c=e.target.closest&&e.target.closest("[data-chip]");if(!c||(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" "))return;pre();var u=c.getAttribute("data-photo")||s0;if(ph.src===u)return;ph.style.opacity=0;setTimeout(function(){ph.onload=ph.onerror=function(){ph.style.opacity=1};ph.src=u},RM?0:260)}w.addEventListener("click",sw);w.addEventListener("keydown",sw);w.addEventListener("pointerenter",pre,{once:true})})();
;

/* --- 20-noloader.js --- */
!function(){var d=document.documentElement;if(d.classList.contains('bl-l')||document.getElementById('bl-loader'))return;var n=0;function go(){var i;try{i=Webflow.require('ix3').getInstance()}catch(e){}if(i){i.emit('bloom-loaded')}else if(++n<60){setTimeout(go,100)}}if(document.readyState==='complete'){go()}else{addEventListener('load',go)}}();
;

/* --- 30-mnav.js --- */
!function(){var d=document,n=d.querySelector('.h-nav');if(!n)return;var k=n.querySelector('.h-nav-links'),l=n.querySelector('.h-lang');if(!k)return;var en=d.documentElement.lang=='en',b=d.createElement('button'),f=d.createElement('div'),s=d.createElement('span'),o=0;b.className='h-burger';b.type='button';b.innerHTML='<i></i><i></i>';b.setAttribute('aria-controls','h-mnav');k.id='h-mnav';n.insertBefore(b,k);if(l){f.className='h-mfoot';s.textContent=en?'Language':'Langue';l.parentNode.insertBefore(f,l);f.appendChild(s);f.appendChild(l)}function t(v){o=v?1:0;n.classList.toggle('is-open',!!o);n.style.height=o?n.scrollHeight+'px':'';b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',en?(o?'Close menu':'Open menu'):(o?'Fermer le menu':'Ouvrir le menu'));d.documentElement.style.overflow=o?'hidden':''}[].forEach.call(k.children,function(a,i){a.style.setProperty('--i',i);a.addEventListener('click',function(){t(0)})});b.addEventListener('click',function(){t(!o)});d.addEventListener('keydown',function(e){if(e.key=='Escape'&&o){t(0);b.focus()}});d.addEventListener('click',function(e){if(o&&!n.contains(e.target))t(0)});matchMedia('(max-width:991px)').addEventListener('change',function(){t(0)});t(0)}();
;

/* --- 40-verbsm.js --- */
/* Section « La plateforme » sous 992 px (23/12/2026).
   L'écran reste fixe et le scroll fait passer les quatre étapes ; la fleur s'ouvre en même temps (le code de tête du site suit
   le scroll dès que .h-pin est plus haut que .h-pin-sticky). Plus de défilement automatique.
   Écran trop bas (< 500 px : téléphone couché) : pas d'épinglage, on change d'étape avec les flèches ou en glissant.
   Réglage : STEP = longueur de scroll par étape, en % de la hauteur d'écran. */
!function(){
var d=document,pin=d.querySelector('[data-pin]');if(!pin)return;
var st=pin.firstElementChild,sc=pin.querySelector('.h-screen'),S=[].slice.call(pin.querySelectorAll('[data-step]'));if(!st||!sc||!S.length)return;
var STEP=65,TOP=16,N=S.length,m=matchMedia('(max-width:991px)'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,
G=[].slice.call(pin.querySelectorAll('[data-pin-seg]')),pn=pin.querySelector('[data-panel]'),pc=pin.querySelector('[data-pin-count]'),
C=['#269cae','#20539f','#382872','#f29161'],T=['#fff','#fff','#fff','#14103a'],k=-1,on=false,B=[],x0=0,y0=0,lw=0;

function css(u){return '.h-pin.is-mpin{height:calc(100'+u+' + '+N*STEP+u+')!important;margin-top:48px}.h-pin.is-mpin .h-pin-sticky{position:sticky!important;top:'+TOP+'px!important}.h-pin.is-mpin .h-screen{height:calc(100'+u+' - '+2*TOP+'px)}'}
var s=d.createElement('style');
s.textContent='@media(max-width:991px){'+css('vh')+'@supports(height:1svh){'+css('svh')+'}'
+'.h-pin.is-mpin .h-panel{flex:0 0 auto;height:50%;min-height:330px}.h-pin.is-mpin .h-illus{flex:1 1 0;min-height:0}'
+'.h-pin.is-mpin .h-panel-count{top:28px}.h-pin.is-mpin .h-step{top:68px}.h-pin.is-mpin .h-step-text{margin-top:14px}'
+'.h-varr button[disabled]{opacity:.3;cursor:default}}'
+'@media(max-width:767px){.h-pin.is-mpin .h-step-title{font-size:min(9.2vw,46px)}.h-pin.is-mpin .h-step-text{font-size:18px;line-height:1.35}.h-pin.is-mpin .h-progress{bottom:28px}.h-pin.is-mpin .h-varr{bottom:20px}}';
d.head.appendChild(s);

function show(i){if(i===k)return;k=i;
S.forEach(function(e,j){e.style.opacity=j===k?1:0;e.style.transform=j===k?'none':'translate3d(0,'+(j<k?-14:14)+'px,0)'});
if(pn){pn.style.backgroundColor=C[k];pn.style.color=T[k]}
G.forEach(function(e,j){e.style.width=j===k?'40px':'10px';e.style.opacity=j===k?1:.45});
if(pc)pc.textContent='0'+(k+1)+' / 0'+N;
B.forEach(function(b,j){b.disabled=j?k===N-1:k===0})}

function course(){return pin.offsetHeight-st.offsetHeight}
function upd(){if(!on)return;var t=course();if(t<40)return;
show(Math.floor(Math.max(0,Math.min(.9999,(TOP-pin.getBoundingClientRect().top)/t))*N))}
function go(i){if(!m.matches)return;i=Math.max(0,Math.min(N-1,i));
if(!on)return show(i);
scrollTo({top:pin.getBoundingClientRect().top+scrollY-TOP+course()*(i+.4)/N,behavior:RM?'auto':'smooth'})}

/* hauteur de l'écran barres du navigateur affichées, mesurée une fois par largeur : elle ne bouge pas pendant le scroll */
function hmin(){var p=d.createElement('div');p.style.cssText='position:absolute;visibility:hidden;width:0;height:100vh;height:100svh';d.body.appendChild(p);var h=p.offsetHeight;p.remove();return h}
function mode(){if(innerWidth===lw)return;lw=innerWidth;var w=m.matches&&hmin()>=500;
if(w!==on){on=w;pin.classList.toggle('is-mpin',on);if(window.ScrollTrigger&&ScrollTrigger.refresh)ScrollTrigger.refresh()}
if(!m.matches){k=-1;return}
if(on)upd();else show(Math.max(0,k))}

if(pn){var en=d.documentElement.lang==='en',a=d.createElement('div');a.className='h-varr';
[-1,1].forEach(function(r){var b=d.createElement('button');b.type='button';
b.setAttribute('aria-label',r<0?(en?'Previous step':'Étape précédente'):(en?'Next step':'Étape suivante'));
b.innerHTML='<svg viewBox="0 0 14 14"><path d="'+(r<0?'M9 2 4 7l5 5':'M5 2l5 5-5 5')+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
b.addEventListener('click',function(e){e.stopPropagation();go(k+r)});a.appendChild(b);B.push(b)});pn.appendChild(a)}
sc.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
sc.addEventListener('touchend',function(e){if(e.target.closest('.h-varr'))return;var x=e.changedTouches[0].clientX-x0,y=e.changedTouches[0].clientY-y0;if(Math.abs(x)>40&&Math.abs(x)>2*Math.abs(y))go(k+(x<0?1:-1))},{passive:true});
addEventListener('scroll',upd,{passive:true});addEventListener('resize',function(){mode();upd()});mode()}();

;

/* --- 50-cmpm.js --- */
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

;

/* --- 60-contactx.js --- */
!function(){var d=document,busy=0;function go(){var a=d.createElement("a");a.setAttribute("data-contact-open","general");a.hidden=true;d.body.appendChild(a);a.click();a.remove()}
function load(){if(busy)return;busy=1;var en=d.documentElement.lang==="en";fetch(en?"/en/home":"/",{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(h){var x=new DOMParser().parseFromString(h,"text/html"),m=x.getElementById("bl-contact");if(!m)throw 0;
var p=d.createElement("div");p.setAttribute("data-picker","");p.hidden=true;[].forEach.call(x.querySelectorAll("[data-picker] [data-chip],[data-picker] [data-xphoto]"),function(c){p.appendChild(d.importNode(c,true))});d.body.appendChild(p);
var s=m.previousElementSibling;if(s&&s.tagName==="STYLE")d.head.appendChild(d.importNode(s,true));d.body.appendChild(d.importNode(m,true));
[].some.call(x.scripts,function(o){if(o.textContent.indexOf("getElementById('bl-contact')")<0)return false;var n=d.createElement("script");n.textContent=o.textContent;d.body.appendChild(n);return true});
go()}).catch(function(){location.href=(en?"/en/home":"/")+"#contact"}).then(function(){busy=0})}
addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('.h-foot a[href$="#contact"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||d.getElementById("bl-contact")&&!d.querySelector("[data-picker][hidden]"))return;e.preventDefault();e.stopPropagation();if(d.getElementById("bl-contact"))go();else load()},true)}();
;

/* --- 70-bodybg.js --- */
!function(){var d=document,P=d.querySelector('.h-page');if(!P||!window.MutationObserver)return;var h=d.documentElement,b=d.body,s=d.createElement('style');s.textContent='html,body{transition:background-color .8s cubic-bezier(.4,0,.2,1)}@media(prefers-reduced-motion:reduce){html,body{transition:none}}';d.head.appendChild(s);function up(){var c=P.style.backgroundColor||getComputedStyle(P).backgroundColor;if(!c||/rgba\(0, 0, 0, 0\)|transparent/.test(c))return;h.style.backgroundColor=c;b.style.backgroundColor=c}new MutationObserver(up).observe(P,{attributes:true,attributeFilter:['style']});addEventListener('load',up);up()}();
;

/* --- 80-cookies.js --- */
/* BLOOM : bandeau cookies + Google Analytics 4 après consentement (02/12/2026).
   - Bandeau en bas à gauche (ordinateur) / pleine largeur (mobile), FR ou EN selon <html lang>.
   - « Refuser » et « Accepter » ont le même poids. Choix gardé 6 mois (localStorage bloom-consent).
   - GA4 (G-VNF8GRSE1T) n'est chargé qu'après « Accepter », et seulement sur bloomgroup.ai (pas sur la préprod webflow.io).
   - Tout lien [data-cookies] ou href="#cookies" rouvre le bandeau (lien « Gérer les cookies » du pied de page). */
!function(){
var d=document,w=window,GA='G-VNF8GRSE1T',KEY='bloom-consent',TTL=182*864e5,
    PROD=/(^|\.)bloomgroup\.ai$/.test(location.hostname),
    en=(d.documentElement.lang||'').slice(0,2)==='en',
    L=en?{h:'Your privacy',p:'We use Google Analytics to measure and improve how the site is used. These cookies are only set with your consent. You can change your mind at any time via “Manage cookies” at the bottom of the page.',l:'Learn more about cookies',u:'/en/cookies',no:'Decline',yes:'Accept',a:'Cookie consent'}
        :{h:'Votre vie privée',p:'Nous utilisons Google Analytics pour mesurer l’audience du site et l’améliorer. Ces cookies ne sont déposés qu’avec votre accord. Vous pouvez changer d’avis à tout moment via « Gérer les cookies », en bas de page.',l:'En savoir plus sur les cookies',u:'/cookies',no:'Refuser',yes:'Accepter',a:'Consentement aux cookies'},
    box,loaded=0;
function get(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.t&&Date.now()-v.t<TTL)return v.c}catch(e){}return null}
function set(c){try{localStorage.setItem(KEY,JSON.stringify({c:c,t:Date.now()}))}catch(e){}}
function ga(){if(loaded||!PROD)return;loaded=1;w.dataLayer=w.dataLayer||[];w.gtag=function(){w.dataLayer.push(arguments)};w.gtag('js',new Date());w.gtag('config',GA);var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;d.head.appendChild(s)}
function wipe(){d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n))['',location.hostname,'.'+location.hostname.replace(/^www\./,'')].forEach(function(dm){d.cookie=n+'=; Max-Age=0; path=/'+(dm?'; domain='+dm:'')})})}
function css(){var s=d.createElement('style');s.textContent='.bl-ck{position:fixed;left:24px;bottom:24px;z-index:2147483000;width:420px;max-width:calc(100vw - 32px);box-sizing:border-box;padding:22px 24px;border-radius:16px;background:#fff;color:#14103a;border:1px solid rgba(20,16,58,.08);box-shadow:0 16px 40px rgba(20,16,58,.18);font:inherit;font-size:14px;line-height:1.45;opacity:0;transform:translateY(12px);transition:opacity .35s ease,transform .35s ease}.bl-ck.is-on{opacity:1;transform:none}.bl-ck h2{margin:0 0 10px;font-size:18px;line-height:1.3;font-weight:500;color:#14103a}.bl-ck p{margin:0 0 10px;color:rgba(20,16,58,.78)}.bl-ck a{color:#14103a;font-weight:500;text-decoration:underline}.bl-ck-b{display:flex;gap:10px;margin-top:18px}.bl-ck button{flex:1;margin:0;padding:12px 18px;border-radius:10px;border:1px solid #14103a;font:inherit;font-size:15px;font-weight:500;cursor:pointer;background:#fff;color:#14103a}.bl-ck button.is-yes{background:#14103a;color:#fff}.bl-ck button:focus-visible{outline:2px solid #f29161;outline-offset:2px}@media(max-width:767px){.bl-ck{left:16px;right:16px;bottom:16px;width:auto;max-width:none}}@media(prefers-reduced-motion:reduce){.bl-ck{transition:none}}';d.head.appendChild(s)}
function close(){if(!box)return;var b=box;box=null;b.classList.remove('is-on');setTimeout(function(){b.remove()},350)}
function choose(c){var was=get();set(c);close();if(c==='granted')ga();else if(was==='granted'||loaded){wipe();location.reload()}}
function open(){if(box)return;box=d.createElement('div');box.className='bl-ck';box.setAttribute('role','dialog');box.setAttribute('aria-label',L.a);
 box.innerHTML='<h2>'+L.h+'</h2><p>'+L.p+'</p><a href="'+L.u+'">'+L.l+'</a><div class="bl-ck-b"><button type="button" class="is-no">'+L.no+'</button><button type="button" class="is-yes">'+L.yes+'</button></div>';
 box.querySelector('.is-no').onclick=function(){choose('denied')};box.querySelector('.is-yes').onclick=function(){choose('granted')};
 d.body.appendChild(box);requestAnimationFrame(function(){requestAnimationFrame(function(){box&&box.classList.add('is-on')})})}
css();
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-cookies],a[href$="#cookies"]');if(!a)return;e.preventDefault();e.stopPropagation();open()},true);
var c=get();if(c==='granted')ga();else if(c!=='denied'){var t0=Date.now(),iv=setInterval(function(){if(!d.documentElement.classList.contains('bl-l')||Date.now()-t0>8000){clearInterval(iv);setTimeout(open,600)}},200)}
w.bloomCookies={open:open};
}();

;
