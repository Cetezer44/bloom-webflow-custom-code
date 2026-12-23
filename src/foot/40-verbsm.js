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
