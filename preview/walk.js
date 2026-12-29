/* =====================================================================
   TED'S WALK ALARM (walk.js, loaded on every page by hub.js).

   If today's walk isn't ticked by the time a grown-up has set, the whole
   screen turns into a moving yellow board with the walker's name in giant
   letters. It works with no sound at all. If sound is allowed, a klaxon
   goes off three times, then the fridge calls the walker by name now and
   then ("Eggy! Stroll with Woggly Boy!").

   When it stops:
     - someone taps "I'm on it!" or "Ted's had his walk", or the walk is
       ticked anywhere: done for the day.
     - Snooze: comes back after the snooze.
     - Quiet for today: nothing more until tomorrow.
     - Nobody answers: the noise stops after the time limit (10 minutes to
       start with), but the board stays up until someone does, with one
       klaxon every half hour, until the evening cut-off (9pm).

   If the page was asleep, behind something else or closed at walk time,
   the alarm shows and sounds the moment the page is back, up to the
   cut-off.

   What a web page can't do: wake a dark screen, or open itself. So on every
   page this file also asks the screen to stay on until the walk is sorted,
   but only when Keep awake is on and it is inside its hours (Home has its
   own Keep awake block). And browsers hold back sound until someone has
   tapped the page once since it loaded: a small note says so when that is
   what the alarm is waiting for.

   Not on We're eating (the alarm waits until dinner is over), the TV pages
   or the family edition.

   Settings: under Edit, in the "Ted's walk alarm" box on Home (#walui).
   Kept on this screen only: 'family-walkalarm' (settings) and
   'family-walkalarm-run' (how today's alarm is going). Never in a backup.

   Who walks comes from Home's rotation when it is there, otherwise from
   calendar-data.js and wallet-data.js (the same rules, walk swaps too),
   which are fetched only when the alarm needs them.

   The board changes colour slowly and never flashes, so it is safe for
   anyone bothered by flashing lights (the web's limit is three flashes a
   second). The klaxon is built on a 520 Hz square wave: in alarm studies
   (Bruck and others, 2009) low square waves got through best, and their
   overtones land where small speakers are strongest.

   To remove: delete this file and its name in EXTRAS in hub.js, and the
   #walkalsec box in Home's Edit panel.
   ===================================================================== */
(function(){
'use strict';
var win=window,doc=document,CK='family-walkalarm',RK='family-walkalarm-run',ROSTER='family-roster-v2',AWK='family-awake';
var DEF={on:false,at:1050,until:1260,gap:25,cap:10,again:30,snooze:5,vol:100,klax:true,voice:true,show:true,muted:'',handled:''};
var AWAY=120000,CATCH=2,GUARD=800;      /* away this long (ms) counts as coming back; then calls for CATCH minutes; taps ignored for GUARD ms */
var AGAIN=[0,10,15,30,60];
var WORDS=['Walk','Escort','Lead','Stroll with','Saunter with','Wander with','Trek with','Ramble with'],THINGS=['Ted','the Piggle','Teddle','Teddle Doggle Woggle','Woggly Boy','Wogs','Woggle'];
var PAGE=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
var BASE=/\/heroes\//.test(location.pathname)?'../':'';
var ME=Math.random().toString(36).slice(2);

function $(id){return doc.getElementById(id)}
function now(){return new Date().getTime()}
function pad(n){return (n<10?'0':'')+n}
function key(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function up(el,attr,stop){while(el&&el!==stop&&el.getAttribute){if(el.getAttribute(attr)!==null)return el;el=el.parentNode}return null}
function on(el,ev,fn,cap){if(el)el.addEventListener(ev,fn,!!cap)}
function hm(m){var h=Math.floor(m/60),mm=m%60;return (h%12||12)+':'+pad(mm)+(h<12?'am':'pm')}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function App(){return win.FridgeHome||null}

/* ----------------------------- SETTINGS ----------------------------- */
function cfg(){
  var o=lsg(CK),c={},k;if(!o||typeof o!=='object')o={};
  for(k in DEF)c[k]=typeof o[k]===typeof DEF[k]?o[k]:DEF[k];
  /* 29 Dec 2026: 70% was the old starting volume. A screen still on it moves
     to the new one, once; any other volume someone picked stays */
  c.v=o.v===2?2:0;if(!c.v){if(c.vol===70)c.vol=DEF.vol;c.v=2}
  return c;
}
function keep(c){lss(CK,c)}
function end(c){return c.until>c.at?c.until:Math.min(1439,c.at+120)}   /* the evening cut-off, in minutes */

/* ------------------------------ THE WALK ------------------------------ */
var asked=false;
function fetchRules(){ /* pages without the rotation: get the shared rules, once */
  if(asked)return;asked=true;
  function add(f,next){var s=doc.createElement('script');s.src=BASE+f;s.onload=next||null;s.onerror=function(){asked=false};(doc.head||doc.documentElement).appendChild(s)}
  function bank(){if(!win.Wallet)add('wallet-data.js?v=5',function(){tick()})}
  if(win.Cal)bank();else add('calendar-data.js?v=2',bank);
}
function tickKey(n){var m=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return key(m)+'_walk_'+((n.getDay()+6)%7)}
function walk(){ /* today's walk: {id,name,color,done}, or null while it isn't known */
  var n=new Date(),A=App(),r,i,id='',p,ro;
  if(A&&A.rotDay){
    r=A.rotDay(n);for(i=0;i<r.duties.length;i++)if(r.duties[i].id==='walk')id=r.duties[i].who;
    if(!id)return null;p=A.person&&A.person(id);
    return {id:id,name:A.rotName?A.rotName(id):(p?p.name:''),color:p?p.color:'',done:!!A.S.ticks[tickKey(n)]};
  }
  if(PAGE==='index'&&$('home'))return null;           /* Home is still starting */
  ro=lsg(ROSTER);if(ro&&ro.ticks&&ro.ticks[tickKey(n)])return {id:'',name:'',color:'',done:true};
  if(!win.Wallet||!Wallet.walker||!win.Cal){fetchRules();return null}
  id=Wallet.walker(n);if(!id)return null;
  p=(ro&&ro.people&&ro.people[id])||Wallet.person(id);
  return {id:id,name:p.name,color:p.color,done:false};
}
function tickWalk(){
  var A=App(),k=tickKey(new Date()),r;
  if(A&&A.S){A.S.ticks[k]=1;A.changed();return}
  r=lsg(ROSTER);if(r&&r.people){if(!r.ticks||typeof r.ticks!=='object')r.ticks={};r.ticks[k]=1;lss(ROSTER,r)}
}
function lists(){
  var A=App(),L=A&&A.funLists?A.funLists('walk'):null,r;
  if(!L){r=lsg(ROSTER);r=r&&r.fun&&r.fun.walk;if(r)L={words:r.words||[],things:r.things||[]}}
  return {w:L&&L.words.length?L.words:WORDS,t:L&&L.things.length?L.things:THINGS};
}
var lastSaid='';
function line(nm){
  var L=lists(),s,i=0,W,T,lw,n;
  do{
    W=pick(L.w);T=pick(L.t);lw=W.charAt(0).toLowerCase()+W.slice(1);n=Math.floor(Math.random()*7);
    s=n===0?nm+'! '+W+' '+T+'!'
     :n===1?nm+', it\u2019s time to '+lw+' '+T+'!'
     :n===2?T.charAt(0).toUpperCase()+T.slice(1)+' is waiting for you, '+nm+'!'
     :n===3?'Calling '+nm+'! '+W+' '+T+', please!'
     :n===4?nm+', '+T+' needs a walk!'
     :n===5?W+' '+T+', '+nm+'! Off you go!'
     :'Paging '+nm+'! '+T.charAt(0).toUpperCase()+T.slice(1)+' is doing the waiting dance!';
  }while(s===lastSaid&&++i<5);
  lastSaid=s;return s;
}

/* ------------------------------- SOUND ------------------------------- */
var ac=null,born=0;
function ctx(){var A=win.AudioContext||win.webkitAudioContext;if(ac||!A)return ac;try{ac=new A();born=now()}catch(e){ac=null}return ac}
/* browsers hold sound back until the page has been tapped once */
function locked(){
  if(!ac)return false;
  if(ac.state)return ac.state!=='running';
  return ac.currentTime===0&&now()-born>2500;
}
function unlock(){
  if(!cfg().on&&!S.test&&!ac)return;var a=ctx(),b,s;if(!a)return;
  if(a.resume&&a.state!=='running')try{a.resume()}catch(e){}
  if(!unlock.done)try{b=a.createBuffer(1,1,22050);s=a.createBufferSource();s.buffer=b;s.connect(a.destination);if(s.start)s.start(0);else s.noteOn(0);unlock.done=1}catch(e){}
  setTimeout(note,400);
}
function tone(type,f1,f2,t,len,v,out){
  var o,g;
  try{o=ac.createOscillator();g=ac.createGain?ac.createGain():ac.createGainNode();try{o.type=type}catch(e){}
    o.frequency.setValueAtTime(f1,t);o.frequency.linearRampToValueAtTime(f2,t+len);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+0.03);g.gain.setValueAtTime(v,t+len-0.05);g.gain.linearRampToValueAtTime(0.0001,t+len);
    o.connect(g);g.connect(out);if(o.start)o.start(t);else o.noteOn(t);if(o.stop)o.stop(t+len+0.02);else o.noteOff(t+len+0.02)}catch(e){}
}
function out(){return win.Loud?Loud.alarm(ac,cfg().vol):ac.destination}
function lv(){var v=cfg().vol/100;return win.Loud?1:v*v}      /* Loud.alarm sets the volume itself */
function klaxon(){ /* "aa-OO-ga", three times, about 3 seconds */
  var t,v,i,o;if(!ctx())return 0;
  if(locked()){S.owe=1;if(ac.resume)try{ac.resume()}catch(e){}return 0}      /* owed: it goes off the moment sound is allowed */
  o=out();v=lv();t=ac.currentTime+0.05;
  for(i=0;i<3;i++){tone('square',520,780,t,0.32,0.4*v,o);tone('sawtooth',1040,1560,t,0.32,0.2*v,o);
    tone('square',780,700,t+0.32,0.5,0.4*v,o);tone('sawtooth',1560,1400,t+0.32,0.5,0.2*v,o);t+=1.05}
  return 3300;
}
function pips(){ /* two quick pips before the words, so ears are ready */
  var t,v,o;if(!ctx()||locked())return;o=out();v=lv();t=ac.currentTime+0.03;
  tone('square',1040,1040,t,0.12,0.35*v,o);tone('square',1560,1560,t+0.16,0.16,0.35*v,o);
}
function say(s,quiet){
  var c=cfg(),u,w=$('wkline');
  if(w){w.innerHTML=esc(s);w.className='';void w.offsetWidth;w.className='pop'}
  if(quiet)return;
  pips();
  if(c.voice&&win.speechSynthesis&&win.SpeechSynthesisUtterance)setTimeout(function(){
    if(!S.up)return;
    try{speechSynthesis.cancel();u=new SpeechSynthesisUtterance(s);u.lang='en-NZ';u.rate=0.95;u.pitch=1.15;u._loud=1;var v=c.vol/100;u.volume=Math.max(0.05,Math.min(1,v*v));speechSynthesis.speak(u);S.u=u}catch(e){}
  },420);
}
function hush(){try{if(win.speechSynthesis)speechSynthesis.cancel()}catch(e){}}

/* -------------------------------- LOOK -------------------------------- */
var TED='<svg viewBox="0 0 520 400" aria-hidden="true"><g class="wktail"><path d="M118 214 Q40 190 62 108" fill="none" stroke="#c8925a" stroke-width="46" stroke-linecap="round"/><path d="M116 206 Q58 186 72 120" fill="none" stroke="#e9c9a0" stroke-width="14" stroke-linecap="round"/></g>'
+'<g class="wkl1"><rect x="150" y="270" width="40" height="96" rx="20" fill="#b57f49"/><rect x="306" y="270" width="40" height="96" rx="20" fill="#b57f49"/></g>'
+'<g class="wkl2"><rect x="188" y="276" width="42" height="100" rx="21" fill="#c8925a"/><rect x="268" y="276" width="42" height="100" rx="21" fill="#c8925a"/></g>'
+'<ellipse cx="232" cy="230" rx="132" ry="86" fill="#c8925a"/><ellipse cx="238" cy="266" rx="86" ry="46" fill="#e9c9a0"/>'
+'<path d="M300 70 L312 8 L352 56 Z M388 56 L430 10 L438 74 Z" fill="#7a4a22"/><circle cx="368" cy="136" r="96" fill="#c8925a"/><ellipse cx="386" cy="172" rx="56" ry="42" fill="#e9c9a0"/>'
+'<circle cx="340" cy="122" r="12" fill="#2b1a0e"/><circle cx="414" cy="122" r="12" fill="#2b1a0e"/><circle cx="344" cy="118" r="4" fill="#ffffff"/><circle cx="418" cy="118" r="4" fill="#ffffff"/><ellipse cx="384" cy="154" rx="20" ry="14" fill="#2b1a0e"/>'
+'<path d="M358 182 Q384 204 410 182" fill="none" stroke="#2b1a0e" stroke-width="6" stroke-linecap="round"/><path d="M372 190 Q384 236 398 190 Z" fill="#ef5f7a"/>'
+'<path d="M292 208 Q360 252 440 200" fill="none" stroke="#d32f2f" stroke-width="16" stroke-linecap="round"/><path d="M360 230 Q300 300 420 320 T512 250" fill="none" stroke="#1e6fd9" stroke-width="9" stroke-linecap="round"/></svg>';
function css(){
  if($('wkcss'))return;var s=doc.createElement('style');s.id='wkcss';
  function kf(n,b){return '@-webkit-keyframes '+n+'{'+b.replace(/transform/g,'-webkit-transform')+'}@keyframes '+n+'{'+b+'}'}
  function an(v){return '-webkit-animation:'+v+';animation:'+v+';'}
  s.innerHTML='#walkal{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9800;overflow:hidden;background:#ffd21f;color:#1d2633;text-align:center;font-family:-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;font-size:20px;line-height:1.15;visibility:visible}'
  +'#walkal[hidden],#walchip[hidden]{display:none!important}'
  +'body.homing>#walkal,body.resting>#walkal,body.homing>#walchip,body.resting>#walchip{visibility:visible!important}'
  +'#walkal .wkbg{position:absolute;left:-300px;top:0;right:0;bottom:0;background:#ffd21f;background:-webkit-repeating-linear-gradient(135deg,#ffd21f 0,#ffd21f 90px,#ff9f1c 90px,#ff9f1c 180px);background:repeating-linear-gradient(135deg,#ffd21f 0,#ffd21f 90px,#ff9f1c 90px,#ff9f1c 180px)}'
  +'#walkal .wkin{position:absolute;left:0;top:0;right:0;bottom:0;padding:1em 1.2em;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-orient:vertical;-webkit-flex-direction:column;flex-direction:column;-webkit-box-pack:justify;-webkit-justify-content:space-between;justify-content:space-between}'
  +'#walkal .wktop{font-size:4.1em;font-weight:900;letter-spacing:.01em;line-height:1.05}#walkal .wktop small{display:block;font-size:.4em;font-weight:800;margin-top:.25em}'
  +'#walkal .wkname{color:#ffffff;border-radius:1.6em;border:.35em solid #ffffff;box-shadow:0 .5em 1.4em rgba(60,30,0,.35);padding:.3em .4em;overflow:hidden}'
  +'#walkal .wkname b{display:inline-block;white-space:nowrap;font-weight:900;line-height:1.08}'
  +'#walkal .wkted{height:14em;position:relative}#walkal .wkted svg{height:100%;width:auto;max-width:90%}'
  +'#wkline{background:rgba(255,255,255,.94);border-radius:1em;padding:.45em .7em;font-size:2.3em;font-weight:900;min-height:2.3em;color:#7a1140;margin:0 0 .3em;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center}'
  +'#walkal button{font-family:inherit;font-weight:900;border:0;cursor:pointer;line-height:1.1;margin:.3em;border-radius:.7em;box-shadow:0 .18em .5em rgba(60,30,0,.35)}'
  +'#walkal .wkgo{display:block;width:100%;margin:0 0 .25em;font-size:3.3em;padding:.5em .3em;background:#1b7a2f;color:#ffffff}'
  +'#walkal .wkdone{font-size:1.9em;padding:.6em 1em;background:#1d2633;color:#ffffff}'
  +'#walkal .wksm{font-size:1.35em;padding:.75em 1em;background:#ffffff;color:#3a4654}'
  +'#walkal .wksnd{font-size:1.2em;font-weight:800;margin:.3em 0 0;min-height:1.2em}#walkal .wksnd span{background:#1d2633;color:#ffd21f;border-radius:999px;padding:.35em 1em;display:inline-block}'
  +'#walkal.move .wkbg{'+an('wkslide 6s linear infinite')+'}#walkal.move .wkname{'+an('wkpulse 1.5s ease-in-out infinite')+'}#walkal.move .wktop{'+an('wksway 1.5s ease-in-out infinite')+'}'
  +'#walkal.move .wkted svg{'+an('wktrot 7s ease-in-out infinite')+'}#walkal.move .wktail{-webkit-transform-origin:118px 214px;transform-origin:118px 214px;'+an('wkwag .5s ease-in-out infinite alternate')+'}'
  +'#walkal.move .wkl1{'+an('wkleg .45s ease-in-out infinite alternate')+'}#walkal.move .wkl2{'+an('wkleg .45s ease-in-out infinite alternate-reverse')+'}'
  +'#wkline.pop{'+an('wkpop .45s ease-out')+'}'
  +kf('wkslide','from{transform:translateX(0)}to{transform:translateX(254.56px)}')   /* 180px stripes at 45 degrees repeat every 254.56px */
  +kf('wkpulse','0%,100%{transform:scale(1)}50%{transform:scale(.94)}')
  +kf('wksway','0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}')
  +kf('wktrot','0%,100%{transform:translateX(-18%)}50%{transform:translateX(18%)}')
  +kf('wkwag','from{transform:rotate(-14deg)}to{transform:rotate(16deg)}')
  +kf('wkleg','from{transform:translateX(-14px)}to{transform:translateX(14px)}')
  +kf('wkpop','from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}')
  +'#walchip{position:fixed;left:0;right:0;bottom:16px;z-index:9700;text-align:center;pointer-events:none}'
  +'#walchip button{pointer-events:auto;border:3px solid #1d2633;background:#ffd21f;color:#1d2633;border-radius:999px;padding:12px 24px;font:900 18px/1.2 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}'
  +'html.fit #walchip{bottom:110px}html.fit #walchip button{font-size:30px;padding:20px 38px}';
  (doc.head||doc.documentElement).appendChild(s);
}
/* everything on the board is sized from the space it has (works under the fridge's page zoom too) */
function size(){
  var b=$('walkal'),n,w,h,f,i;if(!b||b.hidden)return;w=b.offsetWidth;h=b.offsetHeight;if(!w||!h)return;
  f=Math.max(7,Math.min(w/44,h/62));b.style.fontSize=f.toFixed(2)+'px';
  n=b.querySelector('.wkname b');if(!n)return;
  f=Math.min(h*0.2,w*0.82/Math.max(2,n.textContent.length*0.56));
  for(i=0;i<8;i++){n.style.fontSize=Math.floor(f)+'px';if(n.offsetWidth<=w*0.84)break;f*=0.92}
}
function shade(c){return /^#[0-9a-fA-F]{6}$/.test(c||'')?c:'#c2185b'}
function draw(w,mode){
  var b=$('walkal'),c=cfg(),n=new Date(),late=n.getHours()*60+n.getMinutes()-c.at,h;
  css();
  if(!b){b=doc.createElement('div');b.id='walkal';b.setAttribute('role','alertdialog');b.setAttribute('aria-label','Ted\u2019s walk alarm');doc.body.appendChild(b);on(b,'click',press)}
  if(mode==='bye')h='<div class="wkbg"></div><div class="wkin"><div class="wktop">'+(S.ticked?'Good boy, Ted!':'Off you go!')+'</div><div class="wkname" style="background:#1b7a2f"><b>'+esc(w.name||'Ted')+'</b></div><div class="wkted">'+TED+'</div><p id="wkline">'+(S.ticked?'The walk is ticked.':'Tick the walk when you\u2019re back.')+'</p></div>';
  else h='<div class="wkbg"></div><div class="wkin"><div class="wktop">Walk time!<small>'+(S.test?'This is a test':!S.test&&late>=5?'Ted has been waiting since '+hm(c.at):'It\u2019s '+hm(c.at)+' and Ted is ready')+'</small></div>'
    +'<div class="wkname" style="background:'+shade(w.color)+'"><b>'+esc(w.name)+'</b></div>'
    +'<div class="wkted">'+TED+'</div><p id="wkline"></p>'
    +'<div><button type="button" class="wkgo" data-wa="on">I\u2019m on it!</button><button type="button" class="wkdone" data-wa="done">Ted\u2019s had his walk &#10003;</button><br>'
    +'<button type="button" class="wksm" data-wa="snooze">Snooze '+c.snooze+' min</button><button type="button" class="wksm" data-wa="quiet">Quiet for today</button><div class="wksnd"></div></div></div>';
  b.innerHTML=h;b.className=c.show?'move':'';b.hidden=false;size();
  setTimeout(size,60);
}

/* ------------------------------- RUNNING ------------------------------- */
var S={up:false,test:false,shownAt:0,nextAt:0,savedAt:0,who:null,bye:0,ticked:false,drawn:'',owe:0};
function run(){var r=lsg(RK);if(!r||r.d!==key(new Date()))r={d:key(new Date()),began:0,ringTo:0,snoozeTo:0,left:0,nudge:0,seen:0,beat:0,by:''};return r}
function keepRun(r){r.by=ME;r.beat=now();lss(RK,r);S.savedAt=now()}
function due(c,w){
  var n=new Date(),m=n.getHours()*60+n.getMinutes(),d=key(n);
  if(!c.on||c.muted===d||c.handled===d||m<c.at||m>=end(c))return false;
  if(!w)w=walk();
  return !!(w&&!w.done&&w.name);
}
/* never cut into a birthday present, the Christmas show or someone typing a PIN at the bank */
function shy(){return !!$('xr')||!!(win.Birthday&&Birthday.busy&&Birthday.busy())}
function show(w){
  var id=w.name+'|'+w.color+'|'+S.test;
  if(S.up&&S.drawn===id&&$('walkal')&&!$('walkal').hidden)return;
  var A=App();if(A&&A.restWake)A.restWake();
  S.up=true;S.who=w;S.drawn=id;S.shownAt=now();draw(w);
  if(doc.body.className.indexOf('walking')<0)doc.body.className+=' walking';
  say(line(w.name),true);
}
function hide(){
  if(!S.up)return;S.up=false;S.test=false;S.drawn='';S.owe=0;hush();
  var b=$('walkal');if(b){b.hidden=true;b.innerHTML=''}
  doc.body.className=doc.body.className.replace(/\s*\bwalking\b/,'');
}
function plan(r){ /* calls come a little faster after three minutes, never closer than 10 seconds */
  var g=cfg().gap;if(r&&now()-r.began>180000)g=Math.max(10,Math.round(g*0.75));
  S.nextAt=now()+Math.round(g*(0.85+Math.random()*0.3))*1000;
}
function ring(r){ /* the klaxon if it's on, then the first call straight after */
  S.nextAt=now()+(cfg().klax?klaxon():0)+200;if(r)r.nudge=now();
}
function tick(){
  if(!doc.body)return;
  var c=cfg(),t=now(),w,r,A=App(),vis=!doc.hidden,fresh=false;
  if(A&&!A.walkBusy)A.walkBusy=function(){return S.up};
  if(S.bye){if(t>=S.bye){S.bye=0;S.up=true;hide()}return}
  if(S.test){
    if(t>=S.testTo){hide();return}
    if(S.owe&&!locked()){S.owe=0;ring(null)}
    else if(t>=S.nextAt){say(line(S.who.name));plan(null)}
    sound();return;
  }
  note();
  w=S.up||c.on?walk():null;
  if(!due(c,w)){hide();return}
  if(shy())return;
  r=run();
  if(r.snoozeTo){if(t<r.snoozeTo){hide();return}r.ringTo=t+Math.max(60000,r.left);r.snoozeTo=0;r.seen=vis?t:0;fresh=true}
  /* another of our pages is in front and has it in hand */
  if(!vis&&r.by&&r.by!==ME&&t-r.beat<15000){hide();return}
  if(!r.began){r.began=t;r.ringTo=t+c.cap*60000;fresh=true}
  else if(vis&&t-r.seen>AWAY&&!fresh){r.ringTo=Math.max(r.ringTo,t+Math.min(c.cap,CATCH)*60000);fresh=true}   /* the page is back */
  if(vis)r.seen=t;
  show(w);
  if(fresh)ring(r);
  else if(S.owe&&!locked()){S.owe=0;ring(r);fresh=true}
  else if(t<r.ringTo){if(t>=S.nextAt){say(line(w.name));plan(r);r.nudge=t;fresh=true}}
  else if(c.again&&t-r.nudge>=c.again*60000){ring(r);S.extra=1;fresh=true}
  else if(t>=S.nextAt){say(line(w.name),!S.extra);S.extra=0;plan(r)}                        /* quiet board: only the words change */
  if(fresh||t-S.savedAt>5000)keepRun(r);
  sound();
}
/* on the board: say so when the browser is holding the sound back */
function sound(){
  var b=$('walkal'),e=b&&b.querySelector('.wksnd'),h='',c=cfg();if(!e)return;
  if((c.klax||c.voice)&&(ctx(),locked()))h='<span>Tap the yellow once to switch the sound on</span>';
  if(e.getAttribute('data-h')!==h){e.setAttribute('data-h',h);e.innerHTML=h}
}
function bye(w,ticked){S.ticked=ticked;hush();S.up=true;S.bye=now()+3500;draw(w,'bye')}
function press(e){
  var b=up(e.target,'data-wa',$('walkal')),a,c=cfg(),r,w=S.who||{name:''},t=now();
  if(S.bye){S.bye=1;tick();return}
  if(!b){ /* a tap on the yellow only wakes the sound up */
    unlock();setTimeout(tick,500);return;
  }
  if(t-S.shownAt<GUARD)return;                /* it popped up under someone's finger */
  a=b.getAttribute('data-wa');
  if(S.test){hide();paint();return}
  if(a==='on'||a==='done'){c.handled=key(new Date());keep(c);if(a==='done')tickWalk();bye(w,a==='done')}
  else if(a==='snooze'){r=run();r.left=Math.max(0,r.ringTo-t);r.snoozeTo=t+c.snooze*60000;keepRun(r);hide()}
  else if(a==='quiet'){c.muted=key(new Date());keep(c);hide()}
  paint();
}
function test(){
  var w=walk();S.test=true;ctx();unlock();S.who=w&&w.name?w:{name:'Ted\u2019s walker',color:'#c2185b'};
  S.testTo=now()+60000;S.up=false;show(S.who);setTimeout(function(){if(S.test)ring(null)},250);S.nextAt=now()+5000;
}

/* ------------ A NOTE BEFOREHAND: one tap needed for the sound ------------ */
function armed(c){var n=new Date(),d=key(n),w;if(!c.on||c.muted===d||c.handled===d||n.getHours()*60+n.getMinutes()>=end(c))return false;w=App()?walk():null;return !(w&&w.done)}
function note(){
  var c=cfg(),e=$('walchip'),want=false;
  if(armed(c)&&(c.klax||c.voice)&&!S.up){ctx();want=locked()&&now()-born>2500}
  if(!want){if(e)e.hidden=true;return}
  css();
  if(!e){e=doc.createElement('div');e.id='walchip';e.innerHTML='<button type="button"></button>';doc.body.appendChild(e)}
  var x='Tap once so Ted\u2019s '+hm(c.at)+' alarm can make a sound';if(e.firstChild.textContent!==x)e.firstChild.textContent=x;
  e.hidden=false;
}

/* --------- STAY AWAKE UNTIL THE WALK IS SORTED (pages other than Home) --------- */
var hold={lock:null,vid:null,ok:false};
function wantAwake(){
  var a=lsg(AWK),n=new Date(),m=n.getHours()*60+n.getMinutes(),f,t;if(PAGE==='index'&&$('home'))return false;
  if(!a||!a.on||doc.hidden||!armed(cfg()))return false;
  f=typeof a.from==='number'?a.from:390;t=typeof a.to==='number'?a.to:1290;
  return f<=t?m>=f&&m<t:(m>=f||m<t);
}
function stay(){
  if(!wantAwake()){if(hold.lock)try{hold.lock.release()}catch(e){}if(hold.vid)try{hold.vid.pause()}catch(e){}hold.lock=null;hold.ok=false;return}
  if(hold.ok)return;
  function vid(){
    var v=hold.vid,p;
    if(!v){v=doc.createElement('video');v.muted=true;v.loop=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');
      v.setAttribute('style','position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:1');
      v.innerHTML='<source src="'+BASE+'awake.webm" type="video/webm"><source src="'+BASE+'awake.mp4" type="video/mp4">';doc.body.appendChild(v);hold.vid=v}
    try{p=v.play();if(p&&p.then)p.then(function(){hold.ok=true},function(){hold.ok=false});else setTimeout(function(){hold.ok=!v.paused},1200)}catch(e){}
  }
  if(navigator.wakeLock&&navigator.wakeLock.request){
    try{navigator.wakeLock.request('screen').then(function(l){hold.lock=l;hold.ok=true;if(l.addEventListener)l.addEventListener('release',function(){if(hold.lock===l){hold.lock=null;hold.ok=false}},false)},vid);return}catch(e){}
  }
  vid();
}

/* ------------------- SETTINGS BOX (Home, Edit: #walui) ------------------- */
function lim(v,a,b){return Math.max(a,Math.min(b,v))}
function change(a){
  var c=cfg(),i,d=key(new Date());
  if(a==='on')c.on=!c.on;
  if(a==='at-')c.at=(c.at+1425)%1440;if(a==='at+')c.at=(c.at+15)%1440;
  if(a==='un-')c.until=lim(c.until-30,30,1410);if(a==='un+')c.until=lim(c.until+30,30,1410);
  if(a==='gap-')c.gap=lim(c.gap-5,10,120);if(a==='gap+')c.gap=lim(c.gap+5,10,120);
  if(a==='cap-')c.cap=lim(c.cap-1,1,20);if(a==='cap+')c.cap=lim(c.cap+1,1,20);
  if(a==='sn-')c.snooze=lim(c.snooze-1,1,30);if(a==='sn+')c.snooze=lim(c.snooze+1,1,30);
  if(a==='vol-')c.vol=lim(c.vol-10,10,100);if(a==='vol+')c.vol=lim(c.vol+10,10,100);
  if(a==='ag-'||a==='ag+'){i=AGAIN.indexOf(c.again);if(i<0)i=3;c.again=AGAIN[lim(i+(a==='ag+'?1:-1),0,AGAIN.length-1)]}
  if(a==='klax')c.klax=!c.klax;if(a==='voice')c.voice=!c.voice;if(a==='show')c.show=!c.show;
  if(a==='mute')c.muted=c.muted===d?'':d;
  if(a==='redo')c.handled='';
  keep(c);
  if(a==='vol-'||a==='vol+'){ctx();unlock();setTimeout(pips,60)}
  if(a==='test')test();
  if(a==='on'&&c.on)unlock();
  paint();
}
var was='';
function paint(){
  var el=$('walui'),p=$('panel'),c,aw,h,ck,f,t,cov;if(!el||(p&&p.hidden))return;
  c=cfg();aw=lsg(AWK)||{};
  function row(l,k,v){return '<div class="awh"><span>'+l+'</span><button type="button" class="btn" data-wu="'+k+'-" aria-label="Less">&#8722;</button><b>'+v+'</b><button type="button" class="btn" data-wu="'+k+'+" aria-label="More">+</button></div>'}
  function sw(l,k,o){return '<button type="button" class="btn'+(o?' on':'')+'" data-wu="'+k+'">'+l+': '+(o?'on':'off')+'</button>'}
  function chk(ok,y,n){return '<p class="hint'+(ok?'':' wwarn')+'">'+(ok?'&#10003; '+y:'&#9888; '+n)+'</p>'}
  h='<button type="button" class="btn aw'+(c.on?' on':'')+'" data-wu="on">Walk alarm: '+(c.on?'on':'off')+'</button><button type="button" class="btn" data-wu="test">Test it now (1 minute)</button>'
   +'<div>'+row('Starts at','at',hm(c.at))+row('Gives up at','un',hm(end(c)))+row('Alarm volume','vol',c.vol+'%')+row('Calls every','gap',c.gap+' seconds')+row('Noise stops after','cap',c.cap+' minute'+(c.cap>1?'s':''))
   +row('Then a klaxon every','ag',c.again?c.again+' minutes':'never')+row('Snooze','sn',c.snooze+' minute'+(c.snooze>1?'s':''))+'</div>'
   +'<div>'+sw('Klaxon','klax',c.klax)+sw('Say it out loud','voice',c.voice)+sw('Moving picture','show',c.show)
   +'<button type="button" class="btn'+(c.muted===key(new Date())?' on':'')+'" data-wu="mute">'+(c.muted===key(new Date())?'Quiet today: on (tap to undo)':'Quiet for today')+'</button>'
   +(c.on&&c.handled===key(new Date())?'<button type="button" class="btn" data-wu="redo">Answered today (tap to set it again)</button>':'')+'</div>';
  if(c.on){
    f=typeof aw.from==='number'?aw.from:390;t=typeof aw.to==='number'?aw.to:1290;cov=f<=t?c.at>=f&&c.at<t:(c.at>=f||c.at<t);
    ck=chk(aw.on&&cov,'Keep awake covers '+hm(c.at)+'.',!aw.on?'Keep awake is off, so the screen may be dark at '+hm(c.at)+'. A page can\u2019t light it up again. Switch it on above.':'Keep awake doesn\u2019t cover '+hm(c.at)+'. Change its hours above.');
    if(c.klax||c.voice){ctx();ck+=chk(ac&&!locked(),'The browser is letting this page make a sound.',ac?'The browser is holding the sound back until someone taps this page. Any tap does it, and it\u2019s needed again each time the page loads.':'This browser won\u2019t let the page make alarm sounds. The board still shows.')}
    else ck+=chk(false,'','Klaxon and voice are both off, so the alarm is only a picture.');
    if(c.vol<50)ck+=chk(false,'','The alarm volume is low.');
    h+=ck;
  }
  h+='<p class="hint">One of our fridge pages has to be open and in front at walk time. If it wasn\u2019t, the alarm shows as soon as the page is back, until '+hm(end(c))+'. The fridge\u2019s own volume sits on top of this one, usually in its Settings, under Sound.'+(win.speechSynthesis?'':' This browser can\u2019t talk, so it pips and shows the words.')+'</p>';
  if(h!==was||!el.firstChild){was=h;el.innerHTML=h}
}

/* -------------------------------- START -------------------------------- */
function start(){
  if(!doc.body||doc.body.getAttribute('data-nowalk')!==null)return;
  var i,ev=['touchstart','touchend','mousedown','click','keydown'];
  for(i=0;i<ev.length;i++)on(doc,ev[i],function(){if(!ac||ac.state!=='running'||!unlock.done)unlock()},true);
  on(doc,'click',function(){setTimeout(stay,50)},true);
  on($('walui'),'click',function(e){var b=up(e.target,'data-wu',$('walui'));if(b)change(b.getAttribute('data-wu'))});
  function back(){if(!doc.hidden){hold.ok=hold.ok&&!!hold.lock;tick();stay()}}
  on(doc,'visibilitychange',back);on(win,'pageshow',back);on(win,'focus',back);
  on(win,'resize',function(){size()});
  on(win,'storage',function(e){if(e&&(e.key===CK||e.key===ROSTER))tick()});
  setInterval(function(){tick();if($('walui'))paint()},1000);
  setInterval(stay,60000);
  setTimeout(function(){tick();stay()},600);
}
win.WalkAlarm={test:test,tick:tick,cfg:cfg,isUp:function(){return S.up}};
if(doc.readyState==='loading')on(doc,'DOMContentLoaded',start);else start();
})();
