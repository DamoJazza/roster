/* =====================================================================
   CHRISTMAS MORNING REVEAL (xmas.js)

   On the day the presents open (Christmas Day from 6am, set in the Family
   bank), the first time each kid signs in on Home (Who's here + their PIN):
     1. MERRY CHRISTMASSY: the words drop in letter by letter under a
        night sky, with snow, stars, a sleigh and Ted in a Santa hat.
     2. PICK A WRAPPER: a piñata or a stocking (or just one, see Settings).
     3. OPEN IT: whack the piñata until it bursts, or shake the stocking
        until it tips over.
     4. COINS: $1 coins fly out and pile up, counting, until the present's
        amount is all there.
     5. "Nice and Christmassy! Have a great day at Nana's", with fireworks.
   Only then is the present logged as opened, so a page closed halfway
   plays again next time. A present opened on the Family bank page on the
   day plays the same show. Home also gets gentle snow on the day.

   SECRET TEST: a grown-up signs in (Who's here > Dad or Mum + PIN) and
   taps "Secret Christmas test". It plays the whole show for any kid on any
   day. Nothing is opened or logged and the real morning is untouched.

   Settings (Family bank > Settings, grown-up PIN; defaults in
   wallet-data.js SDEF):
     xreveal  1 show on, 0 off (presents open the plain way)
     xwrap    'both', 'pinata' or 'stocking'
     xtaps    taps to burst the piñata (the stocking needs about half)
     xcoin    dollars per coin (1, 2 or 5)
     xspeed   'slow', 'normal' or 'fast' coins
     xsound   1 sounds on (follows the Home volume), 0 off
     xsnow    1 snow on Home on the day, 0 off
   Who has seen the greeting this year is kept on this screen only
   ('family-xmas'). Nothing leaves the screen.
   To remove: delete this file and its <script src="xmas.js"> lines (Home
   and Family bank), the "xtest" lines in Home's Who's here, and the
   X-REVEAL line in the Family bank's unwrap.
   ===================================================================== */
(function(){
'use strict';
var KEY='family-xmas',doc=document,KIDS=['p3','p4','p5'];
var JOLT=['WHACK!','BONK!','THWACK!','POW!','KAPOW!','BOOF!','WALLOP!'];
var SHAKE=['Jingle!','Shake!','Rattle!','Clink clink!','Wiggle!'];

/* ------------------------------ HELPERS ------------------------------ */
function Wl(){return window.Wallet||null}
function S(){var w=Wl(),s=w?w.sets():{};function g(k,d){return s[k]===undefined?d:s[k]}
  return {on:g('xreveal',1),day:g('xday',25),hr:g('xhr',6),wrap:g('xwrap','both'),taps:g('xtaps',5),coin:g('xcoin',1),speed:g('xspeed','normal'),sound:g('xsound',1),snow:g('xsnow',1)}}
function nm(k){var w=Wl();return w?w.nm(k):'You'}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function lsg(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function lss(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function on(el,ev,fn){el.addEventListener(ev,fn,false)}
function mk(tag,cls,html,par){var e=doc.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;if(par)par.appendChild(e);return e}
function tf(el,v){el.style.webkitTransform=v;el.style.transform=v}
function tr(el,v){el.style.webkitTransition=v.replace(/transform/g,'-webkit-transform');el.style.transition=v}
var T=[];
function later(fn,ms){var t=setTimeout(fn,ms);T.push(t);return t}
function rnd(a,b){return a+Math.random()*(b-a)}
function ms(){return new Date().getTime()}
function restart(el,cls){el.className=el.className.replace(new RegExp('\\s*'+cls,'g'),'');var x=el.offsetWidth;el.className+=' '+cls}
function year(){return new Date().getFullYear()}
function seen(){var o=lsg();if(o.y!==year())o={y:year(),seen:{}};if(!o.seen)o.seen={};return o}
/* from the opening hour on the opening day until the end of Christmas Day */
function isDay(){var s=S(),d=new Date(),t=d.getDate();if(d.getMonth()!==11)return false;return (t===s.day&&d.getHours()>=s.hr)||(t>s.day&&t<=25)}
/* the kid's presents that can open now */
function openable(kid){var w=Wl(),st,i,g,a=[];if(!w)return a;st=w.state();
  for(i=0;i<st.gifts.length;i++){g=st.gifts[i];if(g.kid===kid&&!g.open&&!(w.giftLocked&&w.giftLocked(g)))a.push(g)}return a}

/* ------------------------------ SOUND ------------------------------ */
var AC=null;
function vol(){var v=70,s;if(!S().sound)return 0;try{s=localStorage.getItem('family-volume');if(s!==null&&s!==''&&!isNaN(+s))v=+s}catch(e){}v=Math.max(0,Math.min(100,v))/100;return v*v}
function ctx(){var A=window.AudioContext||window.webkitAudioContext;if(AC)return AC;if(!A)return null;try{AC=new A()}catch(e){AC=null}return AC}
function tone(f,dur,type,v,when,slide){
  var a=ctx(),lv=vol()*(v||0.3),o,g,t;if(!a||!lv)return;
  try{if(a.state==='suspended'&&a.resume)a.resume();t=a.currentTime+(when||0);o=a.createOscillator();g=a.createGain();o.type=type||'sine';
    o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(lv,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+0.02)}catch(e){}
}
var SND={
  clink:function(n){var f=1900+(n%5)*140;tone(f,0.12,'triangle',0.18);tone(f*1.5,0.09,'sine',0.1,0.02)},
  bonk:function(){tone(180,0.22,'square',0.25,0,70);tone(90,0.25,'sine',0.35)},
  shake:function(){var i;for(i=0;i<4;i++)tone(2400+i*300,0.05,'triangle',0.08,i*0.05)},
  burst:function(){var i;tone(120,0.5,'sawtooth',0.3,0,40);for(i=0;i<8;i++)tone(800+Math.random()*1600,0.12,'triangle',0.12,0.05+i*0.04)},
  bells:function(){var N=[659,659,659,0,659,659,659,0,659,784,523,587,659],i;for(i=0;i<N.length;i++)if(N[i]){tone(N[i],0.28,'triangle',0.22,i*0.16);tone(N[i]*2,0.2,'sine',0.06,i*0.16)}},
  ta:function(){var N=[523,659,784,1047,784,1047],i;for(i=0;i<N.length;i++)tone(N[i],i<5?0.14:0.6,'triangle',0.25,i*0.11)},
  pop:function(){tone(500,0.08,'sine',0.2,0,1200)}
};

/* ------------------------------ LOOK ------------------------------ */
var CSS=''
+'#xr{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;overflow:hidden;color:#ffffff;font-family:sans-serif;text-align:center;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;background:#0b1b33;background:-webkit-linear-gradient(top,#071226 0%,#123a63 55%,#1f5f45 100%);background:linear-gradient(to bottom,#071226 0%,#123a63 55%,#1f5f45 100%)}'
+'#xr *{box-sizing:border-box}'
+'#xr .xtest{position:absolute;left:10px;top:10px;z-index:999;background:#ffd54f;color:#1d2633;font-weight:900;font-size:18px;padding:6px 12px;border-radius:999px}'
+'#xr .xstar{position:absolute;width:6px;height:6px;border-radius:50%;background:#fffde7;box-shadow:0 0 8px #fff59d;-webkit-animation:xtw 2.2s ease-in-out infinite;animation:xtw 2.2s ease-in-out infinite}'
+'@-webkit-keyframes xtw{0%,100%{opacity:.25}50%{opacity:1}}@keyframes xtw{0%,100%{opacity:.25}50%{opacity:1}}'
+'.xflake{position:absolute;top:-30px;width:12px;height:12px;border-radius:50%;background:#ffffff;opacity:.85;-webkit-animation:xfall 11s linear infinite;animation:xfall 11s linear infinite}'
+'@-webkit-keyframes xfall{0%{-webkit-transform:translate(0,0)}50%{-webkit-transform:translate(30px,1050px)}100%{-webkit-transform:translate(-10px,2100px)}}'
+'@keyframes xfall{0%{transform:translate(0,0)}50%{transform:translate(30px,1050px)}100%{transform:translate(-10px,2100px)}}'
+'body.homing>#xr,body.resting>#xr,body.homing>#xsnow{visibility:visible!important}'
+'#xsnow{position:fixed;left:0;top:0;right:0;bottom:0;z-index:21;pointer-events:none;overflow:hidden}'
/* greeting */
+'#xr .xwords{position:absolute;left:0;right:0;top:16%}'
+'#xr .xline{white-space:nowrap;font-weight:900;line-height:1.05;letter-spacing:-.01em}'
+'#xr .xch{display:inline-block;opacity:0;-webkit-animation:xdrop .9s cubic-bezier(.2,1.6,.4,1) both;animation:xdrop .9s cubic-bezier(.2,1.6,.4,1) both;text-shadow:0 6px 0 rgba(0,0,0,.25),0 0 24px rgba(255,255,255,.25)}'
+'#xr .xch i{display:inline-block;font-style:normal;-webkit-animation:xwave 2.4s ease-in-out infinite;animation:xwave 2.4s ease-in-out infinite}'
+'@-webkit-keyframes xdrop{0%{opacity:0;-webkit-transform:translateY(-700px) rotate(-40deg) scale(.4)}60%{opacity:1}100%{opacity:1;-webkit-transform:translateY(0) rotate(0) scale(1)}}'
+'@keyframes xdrop{0%{opacity:0;transform:translateY(-700px) rotate(-40deg) scale(.4)}60%{opacity:1}100%{opacity:1;transform:translateY(0) rotate(0) scale(1)}}'
+'@-webkit-keyframes xwave{0%,100%{-webkit-transform:translateY(0) rotate(-3deg)}50%{-webkit-transform:translateY(-14px) rotate(3deg)}}'
+'@keyframes xwave{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-14px) rotate(3deg)}}'
+'#xr .xname{font-weight:900;opacity:0;-webkit-animation:xpop .7s ease-out both;animation:xpop .7s ease-out both;color:#ffd54f}'
+'@-webkit-keyframes xpop{0%{opacity:0;-webkit-transform:scale(.3)}60%{opacity:1;-webkit-transform:scale(1.15)}100%{opacity:1;-webkit-transform:scale(1)}}'
+'@keyframes xpop{0%{opacity:0;transform:scale(.3)}60%{opacity:1;transform:scale(1.15)}100%{opacity:1;transform:scale(1)}}'
+'#xr .xsleigh{position:absolute;top:6%;left:0;width:260px;-webkit-animation:xfly 7s linear both;animation:xfly 7s linear both}'
+'@-webkit-keyframes xfly{0%{-webkit-transform:translate(-300px,60px) rotate(-6deg)}100%{-webkit-transform:translate(1400px,-40px) rotate(-6deg)}}'
+'@keyframes xfly{0%{transform:translate(-300px,60px) rotate(-6deg)}100%{transform:translate(1400px,-40px) rotate(-6deg)}}'
+'#xr .xted{position:absolute;left:50%;bottom:0;width:300px;margin-left:-150px;-webkit-animation:xrise 1s 2.2s cubic-bezier(.2,1.4,.4,1) both;animation:xrise 1s 2.2s cubic-bezier(.2,1.4,.4,1) both}'
+'@-webkit-keyframes xrise{0%{-webkit-transform:translateY(320px)}100%{-webkit-transform:translateY(0)}}@keyframes xrise{0%{transform:translateY(320px)}100%{transform:translateY(0)}}'
+'#xr .xtap{position:absolute;left:0;right:0;font-weight:900;opacity:0;-webkit-animation:xpulse 1.4s ease-in-out infinite;animation:xpulse 1.4s ease-in-out infinite}'
+'@-webkit-keyframes xpulse{0%,100%{opacity:.35}50%{opacity:1}}@keyframes xpulse{0%,100%{opacity:.35}50%{opacity:1}}'
/* chooser */
+'#xr h2{margin:0 20px;font-weight:900;text-shadow:0 4px 0 rgba(0,0,0,.25)}'
+'#xr .xpick{display:inline-block;vertical-align:top;margin:18px 2%;width:42%;max-width:420px;border:5px solid #ffd54f;border-radius:30px;background:rgba(255,255,255,.1);padding:14px 10px 18px;color:#ffffff;font-weight:900;font-family:sans-serif;-webkit-animation:xpop .6s ease-out both;animation:xpop .6s ease-out both}'
+'#xr .xpick svg{max-width:100%;height:auto;display:block;margin:0 auto 6px}'
+'#xr .xsw{-webkit-transform-origin:50% 0;transform-origin:50% 0;-webkit-animation:xswing 2.6s ease-in-out infinite;animation:xswing 2.6s ease-in-out infinite}'
+'@-webkit-keyframes xswing{0%,100%{-webkit-transform:rotate(-9deg)}50%{-webkit-transform:rotate(9deg)}}@keyframes xswing{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}'
/* the thing to open */
+'#xr .xhang{position:absolute;left:50%;top:0;width:0;height:0;-webkit-transform-origin:0 0;transform-origin:0 0}'
+'#xr .xrope{position:absolute;left:-3px;top:0;width:6px;background:#d7b47a}'
+'#xr .xbody{position:absolute;-webkit-transform-origin:50% 0;transform-origin:50% 0}'
+'#xr .xbody.hit{-webkit-animation:xhit .45s ease-out;animation:xhit .45s ease-out}'
+'@-webkit-keyframes xhit{0%{-webkit-transform:rotate(0) scale(1)}20%{-webkit-transform:rotate(-24deg) scale(.92,1.08)}45%{-webkit-transform:rotate(18deg) scale(1.06,.94)}70%{-webkit-transform:rotate(-8deg)}100%{-webkit-transform:rotate(0) scale(1)}}'
+'@keyframes xhit{0%{transform:rotate(0) scale(1)}20%{transform:rotate(-24deg) scale(.92,1.08)}45%{transform:rotate(18deg) scale(1.06,.94)}70%{transform:rotate(-8deg)}100%{transform:rotate(0) scale(1)}}'
+'#xr .xbody.wig{-webkit-animation:xwig .5s ease-in-out;animation:xwig .5s ease-in-out}'
+'@-webkit-keyframes xwig{0%,100%{-webkit-transform:rotate(0)}15%{-webkit-transform:rotate(-14deg)}35%{-webkit-transform:rotate(12deg)}55%{-webkit-transform:rotate(-9deg)}75%{-webkit-transform:rotate(6deg)}}'
+'@keyframes xwig{0%,100%{transform:rotate(0)}15%{transform:rotate(-14deg)}35%{transform:rotate(12deg)}55%{transform:rotate(-9deg)}75%{transform:rotate(6deg)}}'
+'#xr .xcrack{opacity:0}'
+'#xr .xword{position:absolute;font-weight:900;color:#ffd54f;text-shadow:0 5px 0 #c62828,0 0 18px rgba(0,0,0,.4);-webkit-animation:xboom .8s ease-out both;animation:xboom .8s ease-out both;pointer-events:none;white-space:nowrap;z-index:50}'
+'@-webkit-keyframes xboom{0%{opacity:0;-webkit-transform:scale(.2) rotate(-20deg)}30%{opacity:1;-webkit-transform:scale(1.3) rotate(8deg)}100%{opacity:0;-webkit-transform:scale(1) translateY(-90px) rotate(-4deg)}}'
+'@keyframes xboom{0%{opacity:0;transform:scale(.2) rotate(-20deg)}30%{opacity:1;transform:scale(1.3) rotate(8deg)}100%{opacity:0;transform:scale(1) translateY(-90px) rotate(-4deg)}}'
+'#xr .xbit{position:absolute;width:16px;height:22px;border-radius:3px;pointer-events:none}'
+'#xr .xhint{position:absolute;left:0;right:0;font-weight:900;text-shadow:0 3px 0 rgba(0,0,0,.3)}'
/* coins */
+'#xr .xcx{position:absolute;left:0;top:0;pointer-events:none}'
+'#xr .xcy{position:absolute;left:0;top:0}'
+'#xr .xcoin{border-radius:50%;background:#f6c343;background:-webkit-radial-gradient(35% 30%,circle,#fff6c8 0%,#ffd54f 28%,#e8a317 70%,#b8780a 100%);background:radial-gradient(circle at 35% 30%,#fff6c8 0%,#ffd54f 28%,#e8a317 70%,#b8780a 100%);border:3px solid #a86d08;color:#8a5a00;font-weight:900;font-family:sans-serif;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;box-shadow:0 3px 0 #7a4f05,0 6px 10px rgba(0,0,0,.35)}'
+'#xr .xcoin.fly{-webkit-animation:xspin .35s linear infinite;animation:xspin .35s linear infinite}'
+'@-webkit-keyframes xspin{0%,100%{-webkit-transform:scaleX(1)}50%{-webkit-transform:scaleX(.12)}}@keyframes xspin{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.12)}}'
+'#xr .xcoin.land{-webkit-animation:xland .3s ease-out;animation:xland .3s ease-out}'
+'@-webkit-keyframes xland{0%{-webkit-transform:scale(1.2,.7)}60%{-webkit-transform:scale(.92,1.08)}100%{-webkit-transform:scale(1)}}@keyframes xland{0%{transform:scale(1.2,.7)}60%{transform:scale(.92,1.08)}100%{transform:scale(1)}}'
+'#xr .xcount{position:absolute;left:0;right:0;font-weight:900;color:#ffd54f;text-shadow:0 6px 0 #8a5a00,0 0 26px rgba(255,213,79,.6)}'
+'#xr .xcount.bump{-webkit-animation:xbump .18s ease-out;animation:xbump .18s ease-out}'
+'@-webkit-keyframes xbump{0%{-webkit-transform:scale(1.18)}100%{-webkit-transform:scale(1)}}@keyframes xbump{0%{transform:scale(1.18)}100%{transform:scale(1)}}'
+'#xr .xof{position:absolute;left:0;right:0;font-weight:800;opacity:.85}'
/* the end */
+'#xr .xend{position:absolute;left:4%;right:4%;z-index:500;padding:22px 18px 26px;border-radius:32px;background:rgba(7,18,38,.85);border:5px solid #ffd54f;-webkit-animation:xpop .7s ease-out both;animation:xpop .7s ease-out both}'
+'#xr .xend .xbig{font-weight:900;color:#ffd54f;line-height:1.05}'
+'#xr .xend .xnana{font-weight:900;margin-top:10px;opacity:0;-webkit-animation:xpop .7s .9s ease-out both;animation:xpop .7s .9s ease-out both}'
+'#xr .xend p{margin:12px 0 0;opacity:.9}'
+'#xr .xbtn{display:inline-block;margin:12px 8px 0;border:0;border-radius:999px;padding:18px 30px;font-weight:900;font-family:sans-serif;background:#ffd54f;color:#1d2633;box-shadow:0 6px 0 #b8860b}'
+'#xr .xspark{position:absolute;width:10px;height:10px;border-radius:50%;pointer-events:none;z-index:400;-webkit-transition:-webkit-transform 1.1s cubic-bezier(.1,.7,.3,1),opacity 1.1s ease-in;transition:transform 1.1s cubic-bezier(.1,.7,.3,1),opacity 1.1s ease-in}'
+'#xr .xconf{position:absolute;top:-30px;width:14px;height:20px;pointer-events:none;z-index:600;-webkit-animation:xcf 3s ease-in both;animation:xcf 3s ease-in both}'
+'@-webkit-keyframes xcf{0%{opacity:1;-webkit-transform:translateY(0) rotate(0)}100%{opacity:0;-webkit-transform:translateY(2100px) rotate(720deg)}}@keyframes xcf{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(2100px) rotate(720deg)}}'
+'#xr .xhalf{position:absolute;overflow:hidden;-webkit-transition:-webkit-transform 1.3s cubic-bezier(.4,-.4,.8,.6),opacity 1.3s;transition:transform 1.3s cubic-bezier(.4,-.4,.8,.6),opacity 1.3s}';

/* ----------------------------- DRAWINGS ----------------------------- */
var TED='<svg viewBox="0 0 230 210"><ellipse cx="60" cy="120" rx="26" ry="46" fill="#5d4037" transform="rotate(20 60 120)"/><ellipse cx="170" cy="120" rx="26" ry="46" fill="#5d4037" transform="rotate(-20 170 120)"/>'
+'<ellipse cx="115" cy="128" rx="62" ry="60" fill="#a1887f"/><ellipse cx="115" cy="160" rx="34" ry="26" fill="#d7ccc8"/>'
+'<circle cx="92" cy="118" r="8" fill="#1d2633"/><circle cx="138" cy="118" r="8" fill="#1d2633"/><circle cx="95" cy="115" r="2.5" fill="#fff"/><circle cx="141" cy="115" r="2.5" fill="#fff"/>'
+'<ellipse cx="115" cy="148" rx="13" ry="9" fill="#1d2633"/><path d="M103 166 Q115 176 127 166" stroke="#1d2633" stroke-width="4" fill="none"/><ellipse cx="115" cy="178" rx="9" ry="10" fill="#ef5350"/>'
+'<path d="M58 80 Q115 0 178 74 L190 50 Q120 -30 50 68 Z" fill="#c62828"/><path d="M62 82 Q115 30 172 78" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="192" cy="50" r="14" fill="#fff"/></svg>';
var SLEIGH='<svg viewBox="0 0 260 90"><g fill="#0b1b33" opacity=".9"><path d="M10 40 l22 -10 l6 6 l18 -4 l4 8 l-18 10 z"/><path d="M60 42 l20 -10 l6 6 l18 -4 l4 8 l-18 10 z"/><path d="M110 44 l20 -10 l6 6 l18 -4 l4 8 l-18 10 z"/>'
+'<path d="M160 30 h70 q14 0 14 18 v14 h-84 z"/><path d="M150 72 h100 q10 0 10 -8" stroke="#0b1b33" stroke-width="5" fill="none"/><circle cx="200" cy="22" r="10"/></g>'
+'<path d="M30 40 L170 46" stroke="#ffd54f" stroke-width="2"/><circle cx="18" cy="34" r="4" fill="#ef5350"/></svg>';
function pinata(sz){return '<svg viewBox="0 0 240 260" width="'+sz+'" height="'+Math.round(sz*260/240)+'">'
+'<g stroke="#5b2c00" stroke-width="3">'
+'<path d="M120 20 L140 90 L100 90 Z" fill="#e53935"/><path d="M220 110 L150 128 L150 92 Z" fill="#1e88e5"/><path d="M20 110 L90 92 L90 128 Z" fill="#43a047"/>'
+'<path d="M180 230 L138 168 L168 146 Z" fill="#8e24aa"/><path d="M60 230 L72 146 L102 168 Z" fill="#fb8c00"/>'
+'<circle cx="120" cy="125" r="52" fill="#ffd54f"/></g>'
+'<path d="M70 110 h100 M68 125 h104 M70 140 h100" stroke="#ec407a" stroke-width="7" stroke-dasharray="10 6"/>'
+'<g stroke-width="5" fill="none"><path d="M100 170 q-6 40 6 70" stroke="#e53935"/><path d="M120 178 q8 36 -4 70" stroke="#1e88e5"/><path d="M140 170 q10 40 0 70" stroke="#43a047"/></g>'
+'<g class="xcrack"><path d="M96 92 l14 18 l-8 12 l16 14 l-6 14" stroke="#3e2000" stroke-width="5" fill="none"/><path d="M150 100 l-12 16 l10 10 l-14 16" stroke="#3e2000" stroke-width="5" fill="none"/></g></svg>'}
function stocking(sz,name){return '<svg viewBox="0 0 220 300" width="'+sz+'" height="'+Math.round(sz*300/220)+'">'
+'<path d="M50 60 H150 V180 Q150 200 166 214 L196 238 Q214 256 196 276 Q176 296 150 280 L66 222 Q50 210 50 188 Z" fill="#c62828" stroke="#7f1010" stroke-width="4"/>'
+'<path d="M150 236 L180 258" stroke="#ffffff" stroke-width="14" stroke-linecap="round" opacity=".9"/>'
+'<path d="M58 120 h88 M58 150 h88" stroke="#2e7d32" stroke-width="10" stroke-dasharray="14 10"/>'
+'<rect x="36" y="14" width="128" height="52" rx="22" fill="#ffffff" stroke="#cfd8dc" stroke-width="4"/>'
+'<text x="100" y="50" font-family="sans-serif" font-size="28" font-weight="900" fill="#c62828" text-anchor="middle">'+esc(name||'')+'</text>'
+'<circle cx="164" cy="22" r="10" fill="#ffd54f"/></svg>'}

/* ----------------------------- THE SHOW ----------------------------- */
var R=null,O=null,Wd=0,Hd=0;
function stop(){var i;for(i=0;i<T.length;i++)clearTimeout(T[i]);T=[];if(R&&R.parentNode)R.parentNode.removeChild(R);R=null}
function clear(){var i;for(i=0;i<T.length;i++)clearTimeout(T[i]);T=[];R.innerHTML='';R.scrollTop=0;R.onclick=null;if(O&&O.test)mk('div','xtest','Secret test: nothing is opened',R);snowIn(R,10)}
function snowIn(par,n){var i,f;for(i=0;i<n;i++){f=mk('i','xflake','',par);f.style.left=(4+i*(92/n))+'%';f.style.webkitAnimationDelay=f.style.animationDelay=(-(i*1.1)).toFixed(1)+'s';
  f.style.webkitAnimationDuration=f.style.animationDuration=(9+(i%4)*1.4).toFixed(1)+'s';if(i%3===0)f.style.width=f.style.height='8px'}}
/* sizes are written for the fridge (1080 wide) and scale to this screen */
function F(px){return Math.max(14,Math.round(px*Math.min(Wd/1080,Hd/1700)))}
function fs(el,px){el.style.fontSize=F(px)+'px';return el}

/* 1. MERRY CHRISTMASSY */
function greet(){
  clear();var i,s,w,line,words=['Merry','Christmassy'],k=0,COL=['#ff5252','#ffd54f','#69f0ae','#ffffff','#40c4ff'],box,size=Math.min(F(160),Math.floor(Wd*0.94/(11*0.66))),t0=ms();
  for(i=0;i<26;i++){s=mk('i','xstar','',R);s.style.left=rnd(2,98)+'%';s.style.top=rnd(2,45)+'%';s.style.webkitAnimationDelay=s.style.animationDelay=rnd(0,2).toFixed(2)+'s'}
  mk('div','xsleigh',SLEIGH,R);
  box=mk('div','xwords','',R);
  for(w=0;w<words.length;w++){line=mk('div','xline','',box);line.style.fontSize=(w?size:Math.round(size*1.25))+'px';
    for(i=0;i<words[w].length;i++){s=mk('span','xch','<i>'+words[w].charAt(i)+'</i>',line);s.style.color=COL[k%COL.length];
      s.style.webkitAnimationDelay=s.style.animationDelay=(0.15+k*0.11).toFixed(2)+'s';s.firstChild.style.webkitAnimationDelay=s.firstChild.style.animationDelay=(k*0.12).toFixed(2)+'s';k++}}
  s=mk('div','xname',esc(O.name)+'!',box);s.style.fontSize=Math.round(size*0.9)+'px';s.style.webkitAnimationDelay=s.style.animationDelay=(0.3+k*0.11).toFixed(2)+'s';
  s=mk('div','xted',TED,R);s.style.width=s.style.height=F(320)+'px';s.style.marginLeft=(-F(320)/2)+'px';
  SND.bells();
  later(function(){var t=fs(mk('div','xtap',O.gifts.length?'Tap to see your present':'Tap to carry on',R),46);t.style.top=Math.round(Hd*0.58)+'px'},3600);
  var gone=false,go=function(){if(gone)return;gone=true;if(!O.gifts.length)return noGift();
    /* MARKS (marks.js): what shone, what's next and a line from a grown-up come before the present. Without them it goes straight on. */
    R.onclick=null;if(!(window.Marks&&Marks.show(O.kid,O.gifts,choose)))choose()};
  R.onclick=function(){if(ms()-t0<2500)return;go()};
  later(go,15000);
}
function noGift(){
  clear();var e=mk('div','xend','<div class="xbig">Merry Christmassy, '+esc(O.name)+'!</div><div class="xnana">Have a great day at Nana&#8217;s</div><button type="button" class="xbtn" data-x="done">Thanks!</button>',R);
  e.style.top='26%';sizeEnd(e);fireworks(5);R.onclick=function(ev){if(ev.target.getAttribute&&ev.target.getAttribute('data-x')==='done')finish()};
}

/* 2. PICK A WRAPPER */
function choose(){
  var w=O.force||S().wrap;
  if(w==='pinata')return openPinata();if(w==='stocking')return openStocking();
  clear();
  var h=mk('div','','',R),sz=Math.round(Wd*0.34);h.style.paddingTop=Math.round(Hd*0.14)+'px';
  h.innerHTML='<h2 style="font-size:'+F(76)+'px">Pick your present wrapper, '+esc(O.name)+'</h2>'
    +'<button type="button" class="xpick" data-x="pinata" style="font-size:'+F(54)+'px"><div class="xsw">'+pinata(sz)+'</div>Piñata</button>'
    +'<button type="button" class="xpick" data-x="stocking" style="font-size:'+F(54)+'px;-webkit-animation-delay:.15s;animation-delay:.15s"><div class="xsw" style="-webkit-animation-delay:-1.3s;animation-delay:-1.3s">'+stocking(Math.round(sz*0.8),O.name)+'</div>Stocking</button>';
  R.onclick=function(e){var t=e.target;while(t&&t!==R&&!(t.getAttribute&&t.getAttribute('data-x')))t=t.parentNode;if(!t||t===R)return;SND.pop();if(t.getAttribute('data-x')==='pinata')openPinata();else openStocking()};
}

/* 3. OPEN IT */
function hangUp(svg,w,h,ropeLen){
  var hang=mk('div','xhang xsw','',R),rope=mk('div','xrope','',hang),body=mk('div','xbody',svg,hang);
  rope.style.height=(ropeLen+6)+'px';body.style.top=ropeLen+'px';body.style.left=(-w/2)+'px';body.style.width=w+'px';body.style.height=h+'px';
  return {hang:hang,body:body};
}
function bits(x,y,n,cols){var i,b;for(i=0;i<n;i++){b=mk('i','xbit','',R);b.style.left=x+'px';b.style.top=y+'px';b.style.background=cols[i%cols.length];
  (function(b){var a=rnd(0,6.28),d=rnd(80,300);tr(b,'transform .9s cubic-bezier(.1,.7,.3,1),opacity .9s ease-in');later(function(){tf(b,'translate('+Math.round(Math.cos(a)*d)+'px,'+Math.round(Math.sin(a)*d+140)+'px) rotate('+Math.round(rnd(-400,400))+'deg)');b.style.opacity='0'},20);later(function(){if(b.parentNode)b.parentNode.removeChild(b)},1100)})(b)}}
function word(txt,x,y){var e=fs(mk('div','xword',txt,R),96),w=Math.round(Wd*0.6);e.style.left=Math.round(Math.max(0,Math.min(Wd-w,x-w/2)))+'px';e.style.width=w+'px';e.style.top=Math.round(y-F(60))+'px';later(function(){if(e.parentNode)e.parentNode.removeChild(e)},900)}
function hint(txt){var h=R.querySelector('.xhint');if(!h){h=fs(mk('div','xhint','',R),54);h.style.top=Math.round(Hd*0.66)+'px'}h.innerHTML=txt}
function openPinata(){
  clear();
  var sz=Math.round(Wd*0.5),h=Math.round(sz*260/240),rope=Math.round(Hd*0.12),P=hangUp(pinata(sz),sz,h,rope),need=Math.max(1,+S().taps||5),hits=0,crack=P.body.querySelector('.xcrack'),busy=false;
  hint('Tap the piñata to whack it!');
  R.onclick=function(){
    if(busy)return;hits++;restart(P.body,'hit');SND.bonk();
    word(JOLT[(hits-1)%JOLT.length],Wd/2+rnd(-sz*0.35,sz*0.35),rope+h*0.45+rnd(-40,40));bits(Wd/2,rope+h*0.5,7,['#e53935','#1e88e5','#43a047','#ffd54f','#ec407a']);
    if(crack)crack.setAttribute('opacity',Math.min(1,hits/need).toFixed(2)),crack.style.opacity=Math.min(1,hits/need).toFixed(2);
    if(hits<need){hint(need-hits===1?'One more whack!':(need-hits)+' more whacks!');return}
    busy=true;R.onclick=null;hint('');
    later(function(){burstPinata(P,sz,h,rope)},350);
  };
}
function burstPinata(P,sz,h,rope){
  SND.burst();var i,half,sides=[-1,1];P.hang.style.visibility='hidden';
  for(i=0;i<2;i++){half=mk('div','xhalf',pinata(sz),R);half.style.width=Math.round(sz/2)+'px';half.style.height=h+'px';half.style.top=rope+'px';half.style.left=Math.round(Wd/2-(i?0:sz/2))+'px';
    if(i)half.firstChild.style.marginLeft=(-Math.round(sz/2))+'px';
    (function(el,s){later(function(){tf(el,'translate('+Math.round(s*Wd*0.6)+'px,'+Math.round(Hd*0.9)+'px) rotate('+(s*120)+'deg)');el.style.opacity='0.2'},40)})(half,sides[i])}
  bits(Wd/2,rope+h/2,34,['#e53935','#1e88e5','#43a047','#ffd54f','#ec407a','#ffffff']);word('BOOM!',Wd/2,rope+h/2);
  later(function(){coins(Wd/2,rope+h*0.5)},250);
}
function openStocking(){
  clear();
  var sz=Math.round(Wd*0.36),h=Math.round(sz*300/220),rope=Math.round(Hd*0.08),P=hangUp(stocking(sz,O.name),sz,h,rope),need=Math.max(1,Math.ceil((+S().taps||5)/2)),n=0,busy=false;
  hint('Tap the stocking to give it a shake!');
  R.onclick=function(){
    if(busy)return;n++;restart(P.body,'wig');SND.shake();word(SHAKE[(n-1)%SHAKE.length],Wd/2+rnd(-sz*0.5,sz*0.5),rope+h*0.4);peek(rope+F(30));
    if(n<need){hint(need-n===1?'One more shake!':(need-n)+' more shakes!');return}
    busy=true;R.onclick=null;hint('');
    /* it tips upside down and pours */
    later(function(){P.hang.className='xhang';tr(P.body,'transform .7s cubic-bezier(.5,-.5,.5,1.5)');tf(P.body,'translate(0,'+Math.round(h*0.95)+'px) rotate(180deg)');SND.burst()},400);
    later(function(){coins(Wd/2,rope+h*1.4)},1150);
  };
}
function peek(y){var s=F(60),c=fs(mk('div','xcoin','$',R),26);c.style.position='absolute';c.style.width=c.style.height=s+'px';c.style.left=Math.round(Wd/2-s/2)+'px';c.style.top=y+'px';
  tr(c,'transform .25s ease-out,opacity .4s');later(function(){tf(c,'translateY(-'+F(70)+'px)')},20);later(function(){tf(c,'translateY(0)');c.style.opacity='0'},300);later(function(){if(c.parentNode)c.parentNode.removeChild(c)},700)}

/* 4. COINS: each one flies in an arc to its place on the pile */
function slots(n,C){
  var a=[],row=0,step=C*0.86,per=Math.max(4,Math.floor(Wd*0.9/step)),base=Hd-C*1.3,x0,i,k;
  while(a.length<n&&per>0){x0=Wd/2-(per-1)*step/2-C/2;for(i=0;i<per;i++)a.push({x:Math.round(x0+i*step+rnd(-4,4)),y:Math.round(base-row*C*0.48+rnd(-3,3)),r:row});row++;per--}
  /* fill from the bottom middle outwards so it grows like a heap */
  a.sort(function(p,q){return p.r-q.r||Math.abs(p.x-Wd/2)-Math.abs(q.x-Wd/2)});
  for(k=0;k<a.length;k++)a[k].i=k;return a;
}
function coins(sx,sy){
  var s=S(),each=Math.max(1,+s.coin||1),total=Math.round(O.amt/100),n=Math.ceil(total/each),C=Math.max(40,Math.round(Wd/12.5)),pl=slots(Math.min(n,170),C),
    sp=s.speed==='fast'?[180,45]:s.speed==='slow'?[340,150]:[260,90],got=0,landed=0,i=0,dly=sp[0],
    cnt=fs(mk('div','xcount','$0',R),190),of=fs(mk('div','xof','of $'+total+' game credit',R),40);
  cnt.style.top=Math.round(Hd*0.42)+'px';of.style.top=Math.round(Hd*0.42+F(220))+'px';
  if(n<=0)return later(end,600);
  function one(){
    if(i>=n)return;var k=i++,val=Math.min(each,total-k*each),p=pl[k<pl.length?k:Math.floor(rnd(pl.length*0.6,pl.length))],ox=mk('div','xcx','',R),oy=mk('div','xcy','',ox),c=mk('div','xcoin fly','$'+each,oy),d=Math.round(rnd(650,950));
    ox.style.zIndex=String(2+(p?p.i:0));c.style.width=c.style.height=C+'px';c.style.fontSize=Math.round(C*0.36)+'px';
    tf(ox,'translateX('+Math.round(sx-C/2)+'px)');tf(oy,'translateY('+Math.round(sy-C/2)+'px)');
    later(function(){
      tr(ox,'transform '+d+'ms linear');tr(oy,'transform '+d+'ms cubic-bezier(.35,-1.1,.75,.4)');
      tf(ox,'translateX('+p.x+'px)');tf(oy,'translateY('+p.y+'px)');
    },30);
    later(function(){
      c.className='xcoin land';SND.clink(landed++);got+=val;cnt.innerHTML='$'+got;restart(cnt,'bump');
      if(k>=pl.length){tr(ox,'opacity .5s');ox.style.opacity='0'}
      if(landed>=n)later(end,700);
    },d+40);
    dly=Math.max(sp[1],dly*0.93);later(one,dly);
  }
  one();
}

/* 5. THE END */
function fireworks(times){var j,COL=['#ffd54f','#ff5252','#69f0ae','#40c4ff','#ffffff','#ea80fc'];
  for(j=0;j<times;j++)(function(j){later(function(){var x=rnd(Wd*0.15,Wd*0.85),y=rnd(Hd*0.08,Hd*0.35),c=COL[j%COL.length],k,s,r=F(220);SND.pop();
    for(k=0;k<18;k++){s=mk('i','xspark','',R);s.style.left=Math.round(x)+'px';s.style.top=Math.round(y)+'px';s.style.background=c;s.style.boxShadow='0 0 10px '+c;
      (function(s,a){later(function(){tf(s,'translate('+Math.round(Math.cos(a)*r)+'px,'+Math.round(Math.sin(a)*r+40)+'px)');s.style.opacity='0'},30);later(function(){if(s.parentNode)s.parentNode.removeChild(s)},1300)})(s,k/18*6.283)}},j*420)})(j)}
function confetti(n){var C=['#ffd54f','#ffffff','#e53935','#43a047','#1e88e5','#ec407a'],i,c;
  for(i=0;i<n;i++){c=mk('i','xconf','',R);c.style.left=Math.floor(Math.random()*100)+'%';c.style.background=C[i%C.length];c.style.webkitAnimationDelay=c.style.animationDelay=(Math.random()*1.2).toFixed(2)+'s'}}
function sizeEnd(e){var x;if((x=e.querySelector('.xbig')))fs(x,96);if((x=e.querySelector('.xnana')))fs(x,64);if((x=e.querySelector('p')))fs(x,38);if((x=e.querySelector('.xbtn')))fs(x,44)}
function end(){
  var q=R.querySelectorAll('.xcount,.xof'),z;for(z=0;z<q.length;z++)q[z].style.display='none';
  SND.ta();confetti(50);fireworks(7);
  var total=Math.round(O.amt/100),notes=[],i,e;for(i=0;i<O.gifts.length;i++)if(O.gifts[i].note)notes.push(esc(O.gifts[i].note));
  e=mk('div','xend','<div class="xbig">Nice and Christmassy!</div><div class="xnana">Have a great day at Nana&#8217;s</div>'
    +'<p>$'+total+' of game credit is in your wallet'+(notes.length?': '+notes.join(', '):'')+'.</p><button type="button" class="xbtn" data-x="done">Lovely!</button>',R);
  e.style.top=Math.round(Hd*0.06)+'px';sizeEnd(e);
  if(!O.test&&O.log&&!O.logged){for(i=0;i<O.gifts.length;i++)O.log(O.gifts[i])}
  O.logged=1;
  R.onclick=function(ev){if(ev.target.getAttribute&&ev.target.getAttribute('data-x')==='done')finish()};
}
function finish(){var cb=O&&O.done;stop();O=null;if(cb)cb()}

/* start the show: o = {kid, name, gifts, test, force ('pinata' or 'stocking'), log(g), done()} */
function play(o){
  stop();O=o;O.amt=0;var i;for(i=0;i<o.gifts.length;i++)O.amt+=o.gifts[i].amt;
  if(!O.name)O.name=nm(o.kid);
  Wd=window.innerWidth||1080;Hd=window.innerHeight||1920;
  R=mk('div','','',doc.body);R.id='xr';
  ctx();greet();
}

/* ---------------------- HOOKS FOR HOME AND THE BANK ---------------------- */
/* Home calls this when someone signs in with their PIN */
function signIn(id){
  var s=S(),w=Wl(),sn,g;if(!s.on||!w||!isDay()||KIDS.indexOf(id)<0)return false;
  sn=seen();g=openable(id);
  if(!g.length&&sn.seen[id])return false;
  sn.seen[id]=1;lss(sn);
  play({kid:id,gifts:g,log:function(x){w.add({a:'unwrap',ref:x.id},[id])}});
  return true;
}
/* the Family bank page asks this before its own unwrap (after the kid's PIN) */
function bank(kid,log,done){var s=S();if(!s.on||!isDay())return false;var g=openable(kid);if(!g.length)return false;
  var sn=seen();sn.seen[kid]=1;lss(sn);play({kid:kid,gifts:g,log:log,done:done});return true}

/* SECRET TEST: pick a kid and a wrapper; plays everything, opens nothing */
function test(){
  stop();Wd=window.innerWidth||1080;Hd=window.innerHeight||1920;R=mk('div','','',doc.body);R.id='xr';O={test:1,gifts:[]};clear();
  var h='<div style="padding-top:'+Math.round(Hd*0.1)+'px"><h2 style="font-size:'+F(72)+'px">Secret Christmas test</h2><p style="font-size:'+F(36)+'px;opacity:.9;margin:10px 20px 20px">Plays the whole Christmas morning show. Nothing is opened or logged, and the real morning stays a surprise.</p>',i,k,j,amt,all=Wl()?Wl().state().gifts:[],b=' style="font-size:'+F(40)+'px"';
  for(i=0;i<KIDS.length;i++){k=KIDS[i];amt=0;for(j=0;j<all.length;j++)if(all[j].kid===k&&!all[j].open)amt+=all[j].amt;
    h+='<div style="margin:18px 0"><b style="font-size:'+F(52)+'px">'+esc(nm(k))+'</b> <span style="font-size:'+F(32)+'px;opacity:.85">'+(amt?'$'+Math.round(amt/100)+' wrapped':'no present, plays $20')+'</span><br>'
      +'<button type="button" class="xbtn"'+b+' data-k="'+k+'" data-a="'+(amt||2000)+'" data-f="">As set</button><button type="button" class="xbtn"'+b+' data-k="'+k+'" data-a="'+(amt||2000)+'" data-f="pinata">Piñata</button><button type="button" class="xbtn"'+b+' data-k="'+k+'" data-a="'+(amt||2000)+'" data-f="stocking">Stocking</button></div>'}
  h+='<button type="button" class="xbtn"'+b+' data-x="done">Close</button></div>';
  mk('div','',h,R);
  R.onclick=function(e){var t=e.target;while(t&&t!==R&&!(t.getAttribute&&(t.getAttribute('data-k')||t.getAttribute('data-x'))))t=t.parentNode;if(!t||t===R)return;
    if(t.getAttribute('data-x'))return finish();
    play({kid:t.getAttribute('data-k'),test:1,force:t.getAttribute('data-f')||'',gifts:[{id:'test',amt:+t.getAttribute('data-a'),note:''}],done:test})};
}

/* ------------------------ SNOW ON HOME ON THE DAY ------------------------ */
var snowEl=null;
function snowCheck(){
  var s=S(),want=isDay()&&s.snow&&s.on&&doc.getElementById('home');
  if(want&&!snowEl){snowEl=mk('div','','',doc.body);snowEl.id='xsnow';snowIn(snowEl,14)}
  else if(!want&&snowEl){if(snowEl.parentNode)snowEl.parentNode.removeChild(snowEl);snowEl=null}
}
function start(){var st=doc.createElement('style');st.appendChild(doc.createTextNode(CSS));(doc.head||doc.documentElement).appendChild(st);snowCheck();setInterval(snowCheck,60000)}
if(doc.readyState==='loading')on(doc,'DOMContentLoaded',start);else start();
window.Xmas={signIn:signIn,bank:bank,test:test,play:play,isDay:isDay};
})();
