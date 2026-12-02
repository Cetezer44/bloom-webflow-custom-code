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
