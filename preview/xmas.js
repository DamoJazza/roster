/* =====================================================================
   CHRISTMAS CRACKERS (xmas.js): a surprise that only shows on the day
   the presents open (Christmas Day from 6am, as set in the Family bank).

   On that day Home gets gentle snow and a red "Christmas crackers"
   button. Tap it for Ted in a Santa hat and one cracker per kid. Each
   kid pulls theirs (three taps: Pull, Pull harder, BANG) and gets a
   paper crown colour, a joke and a cracker job for the day. A pulled
   cracker can be opened again to read it out. Nothing shows before then.

   Settings (Family bank > Settings, grown-up PIN):
     xcrack  1 crackers on, 0 off
     xday / xhr  the day and hour the presents open (crackers follow them)
   Testing: add ?xmas to the page address to see it on any day.
   Pulled crackers are kept on this screen only ('family-xmas'),
   one set per year. Nothing leaves the screen.
   To remove: delete this file and its <script src="xmas.js"> line.
   ===================================================================== */
(function(){
'use strict';
var KEY='family-xmas',doc=document,TEST=/[?&]xmas\b/.test(location.search);
var KIDS=['p3','p4','p5'];
var CROWNS=[['gold','#f2c230'],['red','#e53935'],['green','#43a047'],['blue','#1e88e5'],['purple','#8e24aa'],['silver','#b0bec5']];
var JOKES=[
  ['What do you call a dog in a Santa hat?','Santa Paws!'],
  ['What did the elephant say on Christmas morning?','Merry Christmassy, elephanty!'],
  ['What do snowmen eat for breakfast?','Frosted flakes.'],
  ['What did one Christmas tree say to the other?','Lighten up!'],
  ['Why are Christmas trees bad at knitting?','They keep dropping their needles.'],
  ['What do elves learn at school?','The elf-abet.'],
  ['How does a sheep say Merry Christmas?','Fleece Navidad!'],
  ['What is a dog&#8217;s favourite carol?','Bark the herald angels sing.'],
  ['What do you call a cat at the beach on Christmas Day?','Sandy Claws.'],
  ['Why did the turkey join the band?','It had the drumsticks.'],
  ['What does Ted say on Christmas morning?','Merry Woofmas!'],
  ['Why was the pōhutukawa so happy?','It was red-dy for Christmas.'],
  ['What do you get if you cross a pavlova with a kiwi?','A pudding that can&#8217;t fly.'],
  ['Why did Rudolph get a good school report?','He went down in history.']
];
var JOBS=[
  'Give Ted a Christmas belly rub.',
  'Say &#8220;Merry Christmassy&#8221; in your best Santa voice.',
  'Wear your paper crown until lunch.',
  'Do your best reindeer dance for ten seconds.',
  'Give a hug to whoever makes breakfast.',
  'Sing one line of a carol, Ted style (woofs only).',
  'Tell everyone your favourite thing about this year.',
  'Do one kind job today without being asked.'
];

function W(){return window.Wallet||null}
function S(){var w=W(),s=w?w.sets():{};return {on:s.xcrack===undefined?1:s.xcrack,day:s.xday||25,hr:s.xhr===undefined?6:s.xhr}}
function nm(k){var w=W();return w?w.nm(k):k}
function col(k){var w=W();return w?w.person(k).color:'#c62828'}
function esc(s){return String(s==null?'':s).replace(/&(?!#?\w+;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function lsg(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function lss(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function on(el,ev,fn){el.addEventListener(ev,fn,false)}
/* is today the day? from the opening hour on the opening day until the end of Christmas Day */
function isDay(){
  var s=S(),d=new Date(),m=d.getMonth(),t=d.getDate();
  if(TEST)return true;
  if(!s.on||m!==11)return false;
  return (t===s.day&&d.getHours()>=s.hr)||(t>s.day&&t<=25);
}
function year(){return new Date().getFullYear()}
function pulls(){var o=lsg();if(o.y!==year())o={y:year(),k:{}};if(!o.k)o.k={};return o}

/* ------------------------------ LOOK ------------------------------ */
var CSS='#xsnow{position:fixed;left:0;top:0;right:0;bottom:0;z-index:21;pointer-events:none;overflow:hidden}'
+'#xsnow i{position:absolute;top:-30px;width:14px;height:14px;border-radius:50%;background:#ffffff;opacity:.85;box-shadow:0 0 6px rgba(150,170,200,.8);-webkit-animation:xfall 11s linear infinite;animation:xfall 11s linear infinite}'
+'@-webkit-keyframes xfall{0%{-webkit-transform:translate(0,0)}50%{-webkit-transform:translate(30px,1000px)}100%{-webkit-transform:translate(-10px,2050px)}}'
+'@keyframes xfall{0%{transform:translate(0,0)}50%{transform:translate(30px,1000px)}100%{transform:translate(-10px,2050px)}}'
+'#xbtn{position:fixed;left:18px;bottom:22px;z-index:22;background:#c62828;color:#ffffff;border:4px solid #ffd54f;border-radius:999px;padding:16px 26px;font:900 26px/1 sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.35);-webkit-animation:xbob 2.4s ease-in-out infinite;animation:xbob 2.4s ease-in-out infinite;-webkit-tap-highlight-color:transparent}'
+'@-webkit-keyframes xbob{0%,100%{-webkit-transform:translateY(0) rotate(-2deg)}50%{-webkit-transform:translateY(-8px) rotate(2deg)}}'
+'@keyframes xbob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}'
+'#xov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:26;background:#123524;background:-webkit-linear-gradient(top,#0f2d4a 0%,#1b5e20 100%);background:linear-gradient(to bottom,#0f2d4a 0%,#1b5e20 100%);color:#ffffff;text-align:center;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:24px 18px 40px;font-family:sans-serif}'
+'#xov h1{font-size:56px;margin:6px 0 4px;color:#ffd54f;text-shadow:0 3px 12px rgba(0,0,0,.5)}'
+'#xov .xsub{font-size:24px;margin:0 0 14px;opacity:.9}'
+'#xov .xted{width:230px;height:200px;margin:0 auto}'
+'#xov .xrow{margin:10px auto;max-width:900px;background:rgba(255,255,255,.1);border-radius:22px;padding:16px;text-align:center}'
+'#xov .xname{font-size:30px;font-weight:900;margin-bottom:8px}'
+'.xcr{position:relative;display:inline-block;width:420px;height:110px;border:0;background:none;padding:0;-webkit-tap-highlight-color:transparent}'
+'.xcr .xm{position:absolute;left:120px;width:180px;top:10px;height:90px;border-radius:14px;border:4px solid #ffd54f}'
+'.xcr .xl,.xcr .xr{position:absolute;top:24px;width:120px;height:62px;border-radius:10px;border:4px solid #ffd54f;-webkit-transition:-webkit-transform .5s ease-out,opacity .5s;transition:transform .5s ease-out,opacity .5s}'
+'.xcr .xl{left:4px}.xcr .xr{right:4px}'
+'.xcr .xw{position:absolute;left:0;right:0;top:36px;font-size:30px;font-weight:900;color:#ffffff;text-shadow:0 2px 6px rgba(0,0,0,.6)}'
+'.xcr.p1 .xl{-webkit-transform:translateX(-10px) rotate(-4deg);transform:translateX(-10px) rotate(-4deg)}.xcr.p1 .xr{-webkit-transform:translateX(10px) rotate(4deg);transform:translateX(10px) rotate(4deg)}'
+'.xcr.p2 .xl{-webkit-transform:translateX(-24px) rotate(-8deg);transform:translateX(-24px) rotate(-8deg)}.xcr.p2 .xr{-webkit-transform:translateX(24px) rotate(8deg);transform:translateX(24px) rotate(8deg)}'
+'.xcr.p2{-webkit-animation:xshake .25s linear infinite;animation:xshake .25s linear infinite}'
+'@-webkit-keyframes xshake{0%,100%{-webkit-transform:translateX(0)}50%{-webkit-transform:translateX(4px)}}'
+'@keyframes xshake{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}'
+'.xbang{display:inline-block;font-size:70px;font-weight:900;color:#ffd54f;-webkit-animation:xpop .6s ease-out both;animation:xpop .6s ease-out both}'
+'@-webkit-keyframes xpop{0%{opacity:0;-webkit-transform:scale(.3)}60%{opacity:1;-webkit-transform:scale(1.25)}100%{opacity:1;-webkit-transform:scale(1)}}'
+'@keyframes xpop{0%{opacity:0;transform:scale(.3)}60%{opacity:1;transform:scale(1.25)}100%{opacity:1;transform:scale(1)}}'
+'.xcard{background:#fffdf5;color:#1d2633;border-radius:18px;padding:16px 18px;margin:10px auto 0;max-width:760px;text-align:left;font-size:24px;line-height:1.35;-webkit-animation:xpop .5s ease-out both;animation:xpop .5s ease-out both}'
+'.xcard b{font-weight:900}.xcard .xa{margin-top:8px;color:#c62828;font-weight:900}'
+'.xcrown{display:inline-block;width:60px;height:34px;vertical-align:middle;margin-right:10px}'
+'.xbtn2{display:inline-block;margin:6px;border:0;border-radius:999px;padding:14px 26px;font:900 24px/1 sans-serif;background:#ffd54f;color:#1d2633}'
+'.xcf{position:fixed;top:-20px;width:14px;height:20px;z-index:27;pointer-events:none;-webkit-animation:xcff 2.8s ease-in both;animation:xcff 2.8s ease-in both}'
+'@-webkit-keyframes xcff{0%{opacity:1;-webkit-transform:translateY(0) rotate(0)}100%{opacity:0;-webkit-transform:translateY(1500px) rotate(540deg)}}'
+'@keyframes xcff{0%{opacity:1;transform:translateY(0) rotate(0)}100%{opacity:0;transform:translateY(1500px) rotate(540deg)}}';

/* Ted in a Santa hat (a drawing) */
var TED='<svg class="xted" viewBox="0 0 230 200"><ellipse cx="60" cy="110" rx="26" ry="46" fill="#5d4037" transform="rotate(20 60 110)"/>'
+'<ellipse cx="170" cy="110" rx="26" ry="46" fill="#5d4037" transform="rotate(-20 170 110)"/>'
+'<ellipse cx="115" cy="118" rx="62" ry="60" fill="#a1887f"/><ellipse cx="115" cy="150" rx="34" ry="26" fill="#d7ccc8"/>'
+'<circle cx="92" cy="108" r="8" fill="#1d2633"/><circle cx="138" cy="108" r="8" fill="#1d2633"/><circle cx="95" cy="105" r="2.5" fill="#ffffff"/><circle cx="141" cy="105" r="2.5" fill="#ffffff"/>'
+'<ellipse cx="115" cy="138" rx="13" ry="9" fill="#1d2633"/><path d="M103 156 Q115 166 127 156" stroke="#1d2633" stroke-width="4" fill="none"/>'
+'<path d="M58 70 Q115 -10 178 64 L190 40 Q120 -40 50 58 Z" fill="#c62828"/><path d="M62 72 Q115 20 172 68" stroke="#ffffff" stroke-width="16" fill="none" stroke-linecap="round"/>'
+'<circle cx="192" cy="40" r="14" fill="#ffffff"/></svg>';

function crown(c){return '<svg class="xcrown" viewBox="0 0 60 34"><path d="M2 32 L6 6 L18 20 L30 2 L42 20 L54 6 L58 32 Z" fill="'+c+'" stroke="#1d2633" stroke-width="2"/></svg>'}

/* --------------------------- THE CRACKERS --------------------------- */
var ov=null,taps={};
function cracker(k,state){
  var c=esc(col(k)),w=state===1?'Pull harder!':state===2?'One more!':'Pull!';
  return '<button type="button" class="xcr'+(state?' p'+state:'')+'" data-xk="'+k+'"><span class="xl" style="background:'+c+'"></span><span class="xr" style="background:'+c+'"></span><span class="xm" style="background:'+c+'"></span><span class="xw">'+w+'</span></button>';
}
function result(k,r){
  var cr=CROWNS[r.c%CROWNS.length],j=JOKES[r.j%JOKES.length];
  return '<div class="xcard">'+crown(cr[1])+'<b>A '+cr[0]+' paper crown for '+esc(nm(k))+'!</b>'
    +'<div style="margin-top:10px">'+j[0]+'</div>'
    +(r.seen?'<div class="xa">'+j[1]+'</div>':'<button type="button" class="xbtn2" data-xa="'+k+'">Tell me!</button>')
    +'<div style="margin-top:10px"><b>Your cracker job:</b> '+JOBS[r.o%JOBS.length]+'</div></div>';
}
function paint(){
  var P=pulls(),h='<h1>Merry Christmassy!</h1><div class="xsub">Ted brought crackers. Everyone pull your own.</div>'+TED,i,k,r;
  for(i=0;i<KIDS.length;i++){k=KIDS[i];r=P.k[k];
    h+='<div class="xrow"><div class="xname" style="color:'+esc(col(k))+';text-shadow:0 0 1px #ffffff">'+esc(nm(k))+'</div>'
      +(r?result(k,r):cracker(k,taps[k]||0))+'</div>'}
  h+='<button type="button" class="xbtn2" data-xclose="1" style="margin-top:18px">Back to the fridge</button>';
  ov.innerHTML=h;
}
/* pick a joke, crown and job that no other kid has this year */
function pickFor(k,P){
  var used={j:{},c:{},o:{}},x,i,pick=function(n,u){var a=[],q;for(q=0;q<n;q++)if(!u[q])a.push(q);if(!a.length)for(q=0;q<n;q++)a.push(q);return a[Math.floor(Math.random()*a.length)]};
  for(x in P.k)if(P.k.hasOwnProperty(x)){used.j[P.k[x].j]=1;used.c[P.k[x].c]=1;used.o[P.k[x].o]=1}
  return {j:pick(JOKES.length,used.j),c:pick(CROWNS.length,used.c),o:pick(JOBS.length,used.o),t:new Date().getTime()};
}
function confetti(){
  var C=['#ffd54f','#ffffff','#e53935','#43a047','#1e88e5'],i,c;
  for(i=0;i<40;i++){c=doc.createElement('i');c.className='xcf';c.style.left=Math.floor(Math.random()*100)+'%';c.style.background=C[i%C.length];
    c.style.webkitAnimationDelay=c.style.animationDelay=(Math.random()*0.8).toFixed(2)+'s';doc.body.appendChild(c);
    (function(el){setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},4000)})(c)}
}
function tap(e){
  var t=e.target,k;
  while(t&&t!==ov&&!(t.getAttribute&&(t.getAttribute('data-xk')||t.getAttribute('data-xa')||t.getAttribute('data-xclose'))))t=t.parentNode;
  if(!t||t===ov)return;
  if(t.getAttribute('data-xclose'))return close();
  if((k=t.getAttribute('data-xa'))){var P=pulls();if(P.k[k]){P.k[k].seen=1;lss(P)}return paint()}
  k=t.getAttribute('data-xk');if(!k)return;
  taps[k]=(taps[k]||0)+1;
  if(taps[k]<3)return paint();
  /* BANG */
  var Q=pulls();if(!Q.k[k]){Q.k[k]=pickFor(k,Q);lss(Q)}
  taps[k]=0;t.parentNode.innerHTML='<div class="xname" style="color:'+esc(col(k))+'">'+esc(nm(k))+'</div><span class="xbang">BANG!</span>';
  confetti();setTimeout(paint,900);
}
function open(){
  if(ov)return;ov=doc.createElement('div');ov.id='xov';doc.body.appendChild(ov);on(ov,'click',tap);paint();
}
function close(){if(ov&&ov.parentNode)ov.parentNode.removeChild(ov);ov=null;taps={}}

/* ------------------------- SNOW AND BUTTON ------------------------- */
var shown=false,snow=null,btn=null;
function show(){
  if(shown)return;shown=true;
  snow=doc.createElement('div');snow.id='xsnow';
  var i,f;for(i=0;i<14;i++){f=doc.createElement('i');f.style.left=(3+i*7)+'%';f.style.webkitAnimationDelay=f.style.animationDelay=(-(i*0.79)).toFixed(2)+'s';
    f.style.webkitAnimationDuration=f.style.animationDuration=(9+(i%5)*1.3).toFixed(1)+'s';if(i%3===0){f.style.width=f.style.height='9px'}snow.appendChild(f)}
  doc.body.appendChild(snow);
  btn=doc.createElement('button');btn.type='button';btn.id='xbtn';btn.innerHTML='Christmas crackers';doc.body.appendChild(btn);
  on(btn,'click',function(e){if(e.stopPropagation)e.stopPropagation();open()});
}
function hide(){if(!shown)return;shown=false;close();if(snow&&snow.parentNode)snow.parentNode.removeChild(snow);if(btn&&btn.parentNode)btn.parentNode.removeChild(btn)}
function check(){if(isDay())show();else hide()}
function start(){
  var st=doc.createElement('style');st.appendChild(doc.createTextNode(CSS));(doc.head||doc.documentElement).appendChild(st);
  check();setInterval(check,60000);
}
if(doc.readyState==='loading')on(doc,'DOMContentLoaded',start);else start();
window.Xmas={open:open,isDay:isDay};
})();
