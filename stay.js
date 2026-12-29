/* =====================================================================
   STAY ON (stay.js): keeps the screen lit, and fills it, while something is
   being watched, read or cooked from. Used by We're eating (eat.html), the fables
   book (fables.html) and an open recipe (recipes.html); hub.js loads it on the other pages for the
   "Full screen" and "Rest the screen" choices in Colour and settings.

   TWO DIFFERENT SCREEN SAVERS. Ours is Home's resting screen (index.html),
   which only ever shows on Home. The fridge has its own as well, under the
   fridge's Settings, Display. A page can only ask it to wait, and this is
   how it asks, trying the next way if one didn't work last time:
     1. the browser's Screen Wake Lock, if it has one
     2. a silent video, full size behind the page (a film is playing, so
        most screens stay on)
     3. the same video with its sound track on: a hum too low and faint to
        hear, because some screens only wait for a film that has sound
   A tiny soundless video didn't hold the family's fridge (Dad saw its own
   screen saver come on, 29 December 2026), so with no Wake Lock this goes
   straight to 3, and 2 is only for a browser that refuses sound.
   If the page is covered or frozen while it should be awake, that is
   counted, the next way is used from then on, and the page can say so.

   FULL SCREEN: a browser only allows it from a tap, and ends it when a new
   page opens. So it starts with the tap that starts the show or opens a
   fable, or, if "Every page" is chosen, with the first tap on each page.

     Stay.on(why)     call from a tap       Stay.off(why)
     Stay.when(why, test)   hold only while test() says so, asked again on
                      every tap and every 5 seconds, so the screen is free to
                      rest as soon as the page isn't in use
     Stay.quiet()     minutes since the last tap
     Stay.full()      call from a tap       Stay.unfull()
     Stay.report()    {how, covered} for today
   Kept on this screen: 'family-stay' {full:'show'|'all'|'off', way, day,
   covered}, and 'family-rest' (minutes before Home rests, 0 for never).
   To remove: delete this file, stay.mp4 and stay.webm, its name in EXTRAS
   in hub.js, and the lines marked STAY in eat.html, fables.html, recipes.html,
   hub.js and index.html. ES5 for the 2016 fridge. Nothing is sent anywhere.
   ===================================================================== */
(function(){
'use strict';
if(window.Stay)return;
var doc=document,root=doc.documentElement,K='family-stay',BASE=/\/(heroes|family)\//.test(location.pathname)?'../':'';
var WAYS=['lock','film','film with sound'];
function now(){return new Date().getTime()}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function get(){var o;try{o=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}if(!o||typeof o!=='object')o={};if(!/^(show|all|off)$/.test(o.full))o.full='show';if(typeof o.way!=='number')o.way=0;if(o.day!==today()){o.day=today();o.covered=0}return o}
function put(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}

/* ------------------------------ KEEP AWAKE ------------------------------ */
var want={},lock=null,vid=null,how='',tapped=0,hidAt=0,beat=0,since=0,tests={},tries=0,used=now();
function any(){for(var k in want)if(want.hasOwnProperty(k))return true;return false}
function canLock(){return !!(navigator.wakeLock&&navigator.wakeLock.request)}
function film(loud){
  var p;
  if(!vid){
    vid=doc.createElement('video');vid.loop=true;vid.setAttribute('loop','');vid.setAttribute('playsinline','');vid.setAttribute('webkit-playsinline','');vid.setAttribute('aria-hidden','true');vid.setAttribute('tabindex','-1');
    vid.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;opacity:.02;pointer-events:none';
    vid.innerHTML='<source src="'+BASE+'stay.mp4" type="video/mp4"><source src="'+BASE+'stay.webm" type="video/webm">';
    doc.body.appendChild(vid);
  }
  vid.muted=!loud;if(loud){vid.removeAttribute('muted');vid.volume=0.4}else vid.setAttribute('muted','');
  function ok(){if(!any()){try{vid.pause()}catch(e){}return}how=WAYS[loud?2:1]}
  function no(){how='';if(loud&&any())film(false)}
  try{p=vid.play();if(p&&p.then)p.then(ok,no);else setTimeout(function(){if(!vid.paused)ok();else no()},1200)}catch(e){no()}
}
function hold(){
  var w=get().way;
  try{if(window.tizen&&tizen.power&&tizen.power.request)tizen.power.request('SCREEN','SCREEN_NORMAL')}catch(e){}
  if(canLock()&&w<1){
    try{navigator.wakeLock.request('screen').then(function(l){if(!any()){try{l.release()}catch(e){}return}lock=l;how=WAYS[0];if(l.addEventListener)l.addEventListener('release',function(){if(lock===l){lock=null;how=''}},false)},function(){film(true)});return}catch(e){}
  }
  film(true);
}
function check(){ /* every 5 s: still held? was the page covered? */
  var n=now(),gap=n-beat;beat=n;weigh();if(!any())return;
  if(!doc.hidden&&gap>25000&&!hidAt)covered();
  if(doc.hidden)return;
  if(how===WAYS[0]&&!lock)how='';
  if(how&&how!==WAYS[0]&&vid&&vid.paused)how='';
  if(!how)hold();
}
function weigh(){ /* the Stay.when tests */
  for(var k in tests)if(tests.hasOwnProperty(k)){if(tests[k]()){if(!want[k])Stay.on(k)}else if(want[k])Stay.off(k)}
}
function covered(at){ /* a tap just before means they left on purpose */
  var o=get(),t=at||beat;if(t-since<20000||(!at&&now()-tapped<8000))return;
  o.covered=(o.covered||0)+1;o.way=Math.min(WAYS.length-1,Math.max(o.way,WAYS.indexOf(how))+1);put(o);how='';
}
doc.addEventListener('visibilitychange',function(){
  if(!any())return;
  if(doc.hidden)hidAt=now();
  else{if(hidAt&&hidAt-tapped>8000)covered(hidAt);hidAt=0;beat=now();lock=null;how='';hold()}
},false);
function tap(){tapped=used=now()}
doc.addEventListener('touchstart',tap,true);doc.addEventListener('mousedown',tap,true);doc.addEventListener('keydown',tap,true);
/* a page that opened without a tap may only have been allowed the film without sound: the next tap asks again */
doc.addEventListener('click',function(){weigh();if(any()&&how===WAYS[1]&&tries<3){tries++;film(true)}},false);
setInterval(check,5000);

/* ------------------------------ FULL SCREEN ------------------------------ */
var ask=root.requestFullscreen||root.webkitRequestFullscreen||root.webkitRequestFullScreen||root.msRequestFullscreen;
function isFull(){return !!(doc.fullscreenElement||doc.webkitFullscreenElement||doc.webkitCurrentFullScreenElement||doc.webkitIsFullScreen||doc.msFullscreenElement)}
function full(){var p;if(!ask||get().full==='off'||isFull())return;try{p=ask.call(root);if(p&&p.then)p.then(null,function(){})}catch(e){}}
function unfull(){var x=doc.exitFullscreen||doc.webkitExitFullscreen||doc.webkitCancelFullScreen||doc.msExitFullscreen,p;if(x&&isFull()){try{p=x.call(doc);if(p&&p.then)p.then(null,function(){})}catch(e){}}}
/* "Every page": the first tap on each page fills the screen. Not for a tap that opens another page, or in a box you type in. */
function first(e){
  var b=e.target;if(get().full!=='all'||isFull()){return}
  while(b&&b.nodeType===1){if(/^(A|INPUT|TEXTAREA|SELECT)$/.test(b.tagName))return;b=b.parentNode}
  full();
}
doc.addEventListener('click',first,false);

window.Stay={
  on:function(k){want[k||'x']=1;beat=now();since=now();if(!how)hold()},
  off:function(k){
    delete want[k||'x'];if(any())return;how='';
    if(lock){try{lock.release()}catch(e){}lock=null}if(vid){try{vid.pause()}catch(e2){}}
    try{if(window.tizen&&tizen.power&&tizen.power.release)tizen.power.release('SCREEN')}catch(e3){}
  },
  when:function(k,test){tests[k]=test;weigh()},weigh:weigh,
  quiet:function(){return (now()-used)/60000},
  report:function(){var o=get();return {how:how,covered:o.covered||0}},
  canFull:!!ask,full:full,unfull:unfull,isFull:isFull,
  mode:function(){return get().full},setMode:function(m){var o=get();o.full=m;put(o);if(m==='off')unfull()},
  rest:function(){var v=NaN;try{v=parseFloat(localStorage.getItem('family-rest'))}catch(e){}return v>=0?v:3},
  setRest:function(v){try{localStorage.setItem('family-rest',String(v))}catch(e){}}
};
})();
