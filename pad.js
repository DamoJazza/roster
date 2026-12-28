/* =====================================================================
   PAD: game controllers, a TV keyboard and arrow keys, for Couch mode.
   Shared by every page (pad.js). Remove its script line to take it away.

   - Asleep on the fridge. It wakes on a screen that has opened Couch mode
     (tv.html sets 'family-couch' on that screen), or the moment a game
     controller is plugged in and a button pressed.
   - D-pad, left stick or arrow keys move a big yellow ring to the nearest
     button that way. A or Enter presses it. B, Esc or Backspace goes back.
     Start (or the Home key) goes to the Couch screen. LB and RB scroll.
   - Games can listen: Pad.on(fn) gets {pad, btn, src}. Return true to keep
     the ring still. Pad.only(n) lets just one controller steer (Great
     Minds turns). Pad.keyPads(true) turns Q W E R and U I O P into two
     keyboard "controllers" for buzzer games.
   - Settings (adjustable from Couch mode) are kept in 'family-pad-set'.
   - TV HOME: pages opened from the TV's own home screen (telly.html) get
     arrows and Enter too, open bigger, and go back there. See that part
     near the end. It lasts only while that browser tab is open.
   ===================================================================== */
(function(){
var doc=document,win=window,SK='family-pad-set',CK='family-couch';
var SDEF={rep:400,rate:140,dead:5,ring:1,kb:1};
function lsg(k,d){try{var o=JSON.parse(localStorage.getItem(k)||'null');return o===null?d:o}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function sets(){var o=lsg(SK,{})||{},r={},k;for(k in SDEF)r[k]=typeof o[k]===typeof SDEF[k]?o[k]:SDEF[k];return r}
var S=sets();
function setSet(k,v){var o=lsg(SK,{})||{};o[k]=v;lss(SK,o);S=sets();css()}
function couch(){try{return localStorage.getItem(CK)==='1'}catch(e){return false}}
function setCouch(b){try{if(b)localStorage.setItem(CK,'1');else localStorage.removeItem(CK)}catch(e){}}
function now(){return new Date().getTime()}

var L=[],onlyPad=null,kp=false,seen=false,state={},cur=null;
var BTN=['a','b','x','y','lb','rb','select','start','up','down','left','right'];
var MAP={0:'a',1:'b',2:'x',3:'y',4:'lb',5:'rb',8:'select',9:'start',12:'up',13:'down',14:'left',15:'right'};
function isDir(b){return b==='up'||b==='down'||b==='left'||b==='right'}
function telly(){try{return sessionStorage.getItem('family-telly')||''}catch(e){return ''}}
var PG=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index',UP=/\/heroes\//.test(location.pathname)?'../':'';
function active(){return seen||couch()||!!telly()}

/* ------------------------------ STYLES ------------------------------ */
function css(){
  var st=doc.getElementById('padcss'),w=6*S.ring;
  if(!st){st=doc.createElement('style');st.id='padcss';(doc.head||doc.documentElement).appendChild(st)}
  st.innerHTML='html.padnav .padf{outline:'+w+'px solid #ffd400!important;outline-offset:3px!important;box-shadow:0 0 0 '+(w+8)+'px rgba(255,212,0,.35)!important;position:relative;z-index:5}'+
    'html.padnav .padf:focus{outline:'+w+'px solid #ffd400!important}';
}
function ringOn(){if(!/\bpadnav\b/.test(doc.documentElement.className))doc.documentElement.className+=' padnav'}
function ringOff(){doc.documentElement.className=doc.documentElement.className.replace(/\s*\bpadnav\b/g,'')}

/* ------------------------ WHAT CAN BE PRESSED ------------------------ */
var MODAL='#trpin,#fpin,#gift,#pinbox,#lock,#pick,#wn,dialog,[role=dialog],[aria-modal=true],.modal';
function shown(el){
  if(!el||!el.getClientRects||!el.getClientRects().length)return false;
  var s=win.getComputedStyle?win.getComputedStyle(el):null;if(s&&(s.visibility==='hidden'||s.display==='none'))return false;
  var r=el.getBoundingClientRect();return r.width>2&&r.height>2;
}
function inTp(el){while(el&&el!==doc.body){if(el.id==='tp')return true;el=el.parentNode}return false}
function scope(){var m=doc.querySelectorAll(MODAL),i,top=null;for(i=0;i<m.length;i++)if(!m[i].hidden&&shown(m[i]))top=m[i];return top||doc}
function items(){
  var all=scope().querySelectorAll('a[href],button,input,select,textarea,[data-pad]'),out=[],i,el,t;
  for(i=0;i<all.length;i++){el=all[i];if(el.disabled||inTp(el))continue;t=(el.getAttribute('type')||'').toLowerCase();if(t==='hidden')continue;if(shown(el))out.push(el)}
  return out;
}
function rectOf(el){var r=el.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,x:(r.left+r.right)/2,y:(r.top+r.bottom)/2}}
function gap(a1,a2,b1,b2){return a2<b1?b1-a2:b2<a1?a1-b2:0}

function focusEl(el){
  if(!el)return;if(cur&&cur!==el)cur.className=String(cur.className).replace(/\s*\bpadf\b/g,'');
  cur=el;if(!/\bpadf\b/.test(el.className))el.className+=' padf';
  try{el.focus()}catch(e){}
  var r=el.getBoundingClientRect(),h=win.innerHeight||doc.documentElement.clientHeight;
  if(r.top<80||r.bottom>h-100)win.scrollBy(0,(r.top+r.bottom)/2-h/2);
  ringOn();
}
function first(){
  var a=items(),i,best=null,bs=1e9,r,s,h=win.innerHeight||800;
  for(i=0;i<a.length;i++){r=rectOf(a[i]);if(r.b<0||r.t>h)continue;s=r.t*3+r.l;if(s<bs){bs=s;best=a[i]}}
  if(!best&&a.length)best=a[0];focusEl(best);
}
function current(){var a=items(),i;for(i=0;i<a.length;i++)if(a[i]===cur)return cur;var f=doc.activeElement;for(i=0;i<a.length;i++)if(a[i]===f)return f;return null}
function move(dir){
  var c=current(),a,i,r,q,p,o,sc,best=null,bs=1e9;
  if(!c){first();return}
  a=items();r=rectOf(c);
  for(i=0;i<a.length;i++){if(a[i]===c)continue;q=rectOf(a[i]);
    if(dir==='right'){if(q.x<=r.x+4)continue;p=Math.max(0,q.l-r.r);o=gap(r.t,r.b,q.t,q.b)}
    else if(dir==='left'){if(q.x>=r.x-4)continue;p=Math.max(0,r.l-q.r);o=gap(r.t,r.b,q.t,q.b)}
    else if(dir==='down'){if(q.y<=r.y+4)continue;p=Math.max(0,q.t-r.b);o=gap(r.l,r.r,q.l,q.r)}
    else{if(q.y>=r.y-4)continue;p=Math.max(0,r.t-q.b);o=gap(r.l,r.r,q.l,q.r)}
    sc=p+o*4+(dir==='up'||dir==='down'?Math.abs(q.x-r.x):Math.abs(q.y-r.y))*.1;
    if(sc<bs){bs=sc;best=a[i]}}
  if(best)focusEl(best);
  else if(dir==='down')win.scrollBy(0,300);else if(dir==='up')win.scrollBy(0,-300);
}
function press(){
  var c=current();if(!c){first();return}
  var t=c.tagName,ty=(c.getAttribute('type')||'text').toLowerCase(),r=rectOf(c);
  if(t==='TEXTAREA'||t==='SELECT'||(t==='INPUT'&&ty!=='button'&&ty!=='submit'&&ty!=='checkbox'&&ty!=='radio')){try{c.focus()}catch(e){}return}
  c.click();
  /* the page may redraw: keep the ring near where it was */
  setTimeout(function(){if(current())return;var a=items(),i,q,d,best=null,bs=1e9;for(i=0;i<a.length;i++){q=rectOf(a[i]);d=Math.abs(q.x-r.x)+Math.abs(q.y-r.y);if(d<bs){bs=d;best=a[i]}}if(best)focusEl(best)},80);
}
var BACKW=/^\s*(cancel|close|back|done|not now|no thanks)\b/i;
function back(){
  var sc=scope(),a=items(),i,txt;
  for(i=0;i<a.length;i++)if(a[i].getAttribute('data-back')!==null||a[i].getAttribute('data-wback')!==null){a[i].click();return}
  for(i=0;i<a.length;i++){txt=a[i].textContent||'';if(BACKW.test(txt)){a[i].click();return}}
  if(sc!==doc)return;
  if(couch()||telly()){home();return}
  for(i=0;i<a.length;i++){txt=a[i].textContent||'';if(/^\s*home\s*$/i.test(txt)){a[i].click();return}}
}
function home(){
  var t=telly();
  if(t){if(PG!=='telly')location.href=UP+(t==='couch'&&PG!=='tv'?'tv.html':'telly.html');return}
  if(!couch())return;if(/tv\.html/.test(location.pathname))return;location.href=UP+'tv.html'}

/* ------------------------------ EVENTS ------------------------------ */
function wake(){
  /* lets the rest screens and idle timers know someone is here */
  try{var e=doc.createEvent('Event');e.initEvent('keydown',true,true);e.padWake=1;doc.dispatchEvent(e)}catch(x){}
}
function fire(pad,btn,src){
  var ev={pad:pad,btn:btn,src:src},i;wake();
  for(i=L.length-1;i>=0;i--){try{if(L[i](ev)===true)return}catch(x){}}
  if(src==='kp')return; /* keyboard buzzers only ever buzz: they never move or press */
  if(src==='pad'&&onlyPad!==null&&pad!==onlyPad)return;
  if(isDir(btn)){move(btn);return}
  if(btn==='a'){press();return}
  if(btn==='b'){back();return}
  if(btn==='start'){home();return}
  if(btn==='lb')win.scrollBy(0,-Math.round((win.innerHeight||800)*.6));
  if(btn==='rb')win.scrollBy(0,Math.round((win.innerHeight||800)*.6));
}

/* ----------------------------- CONTROLLERS --------------------------- */
function raw(){var g=null;try{g=navigator.getGamepads?navigator.getGamepads():navigator.webkitGetGamepads?navigator.webkitGetGamepads():null}catch(e){}var out=[],i;if(g)for(i=0;i<g.length;i++)if(g[i]&&g[i].connected!==false&&g[i].buttons)out.push(g[i]);return out}
function poll(){
  var g=raw(),i,j,p,st,held,t=now(),d=S.dead/10,ax,b,nm;
  for(i=0;i<g.length;i++){p=g[i];st=state[p.index]||(state[p.index]={});held={};
    for(j=0;j<p.buttons.length;j++){b=p.buttons[j];if(MAP[j]&&(typeof b==='object'?(b.pressed||b.value>.5):b>.5))held[MAP[j]]=1}
    ax=p.axes||[];if(ax[0]<-d)held.left=1;if(ax[0]>d)held.right=1;if(ax[1]<-d)held.up=1;if(ax[1]>d)held.down=1;
    for(j=0;j<BTN.length;j++){nm=BTN[j];
      if(held[nm]){if(!st[nm]){st[nm]=t+S.rep;seen=true;fire(i,nm,'pad')}else if(isDir(nm)&&t>=st[nm]){st[nm]=t+S.rate;fire(i,nm,'pad')}}
      else st[nm]=0}}
  return g.length;
}
var hasApi=!!(navigator.getGamepads||navigator.webkitGetGamepads);
function loop(){var n=0;try{n=poll()}catch(e){}setTimeout(loop,n?30:800)}
if(hasApi){
  win.addEventListener('gamepadconnected',function(){seen=true},false);
  setTimeout(loop,300);
}

/* ------------------------------ KEYBOARD ----------------------------- */
var KP={q:[0,'a'],w:[0,'b'],e:[0,'x'],r:[0,'y'],u:[1,'a'],i:[1,'b'],o:[1,'x'],p:[1,'y']};
var KC={13:'Enter',27:'Escape',8:'Backspace',36:'Home',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'};
function keyOf(e){var k=e.key;if(k&&k.length===1)return k.toLowerCase();if(k)return k;k=KC[e.keyCode];if(k)return k;return e.keyCode>=65&&e.keyCode<=90?String.fromCharCode(e.keyCode).toLowerCase():''}
win.addEventListener('keydown',function(e){
  if(e.padWake||!active()||e.ctrlKey||e.altKey||e.metaKey)return;
  var k=keyOf(e),a=doc.activeElement,tag=a&&a.tagName,ty=a&&(a.getAttribute('type')||'text').toLowerCase(),
      typing=tag==='TEXTAREA'||(tag==='INPUT'&&ty!=='button'&&ty!=='submit'&&ty!=='checkbox'&&ty!=='radio'),
      dir={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Up:'up',Down:'down',Left:'left',Right:'right'}[k];
  function stop(){e.preventDefault();if(e.stopPropagation)e.stopPropagation()}
  if(kp&&S.kb&&!typing&&KP[k]){stop();fire(KP[k][0],KP[k][1],'kp');return}
  if(dir){if(typing&&(dir==='left'||dir==='right'))return;stop();if(typing&&a.blur)a.blur();fire(-1,dir,'key');return}
  if(k==='Enter'){if(typing||tag==='SELECT')return;stop();fire(-1,'a','key');return} /* Enter presses like A, so the ring stays put when the page redraws */
  if(k==='Escape'){stop();if(typing&&a.blur){a.blur();return}fire(-1,'b','key');return}
  if(k==='Backspace'&&!typing){stop();fire(-1,'b','key');return}
  if(k==='Home'&&!typing){stop();fire(-1,'start','key')}
},true);
/* a touch or a mouse puts the ring away */
function calm(){ringOff()}
doc.addEventListener('mousedown',calm,true);doc.addEventListener('touchstart',calm,true);

/* ------------------------------ TV HOME ------------------------------
   Only for pages opened from the TV's home screen (telly.html), in that
   browser tab, on a wide screen that the browser fills. The fridge, phones
   and an ordinary browser window never see any of this. It
     - opens our pages bigger, so they read from the couch (the size is a
       setting on the TV home screen; Couch mode and Get moving already have
       their own big layouts),
     - adds a "Back to the TV" button at the bottom left, and
     - goes back to the TV home screen when the fridge's Home rests.
   To remove: delete this part. */
(function(){
  if(!telly()||PG==='telly')return;
  var b=null;
  if(PG==='tv')try{sessionStorage.setItem('family-telly','couch')}catch(e){}
  function big(){return win.innerWidth>=1100&&win.innerWidth>win.innerHeight*1.4&&win.innerHeight>=screen.height*.9}
  function fitTv(){
    var z=1;try{z=+sessionStorage.getItem('family-telly-zoom')||1}catch(e){}
    /* never so big that a page has less than 1200 across to lay itself out in */
    z=Math.max(1,Math.min(z*win.innerWidth/1920,win.innerWidth/1200));
    if(PG!=='tv'&&PG!=='move')doc.documentElement.style.zoom=big()&&z>1.02?z.toFixed(3):'';
    if(!b){b=doc.createElement('button');b.type='button';b.id='tellyb';b.innerHTML='&#8962; Back to the TV';
      b.setAttribute('style','position:fixed;'+(PG==='tv'?'left:50%;transform:translateX(-50%);':'left:16px;')+'bottom:14px;visibility:visible;z-index:8000;border:2px solid rgba(255,255,255,.6);background:rgba(10,16,40,.82);color:#fff;border-radius:999px;padding:10px 20px;font-family:inherit;font-weight:700;font-size:18px;line-height:1.2;cursor:pointer');
      b.addEventListener('click',function(){location.href=UP+'telly.html'},false);doc.body.appendChild(b)}
    b.style.display=big()&&PG!=='move'?'':'none';
  }
  if(doc.body)fitTv();else doc.addEventListener('DOMContentLoaded',fitTv,false);
  win.addEventListener('resize',fitTv,false);
  if(PG==='index')setInterval(function(){var r=doc.getElementById('rest');if(big()&&r&&!r.hidden)location.href='telly.html'},10000);
})();

css();
if(couch()||telly())setTimeout(function(){if(!current())first();ringOff()},400);

window.Pad={
  wake:function(){seen=true}, /* a page that wants arrow keys without Couch mode (Get moving on a wide screen) */
  on:function(f){L.push(f);return f},off:function(f){for(var i=L.length-1;i>=0;i--)if(L[i]===f)L.splice(i,1)},
  only:function(n){onlyPad=(n===null||n===undefined)?null:n},
  keyPads:function(b){kp=!!b},keyOn:function(){return kp&&!!S.kb},
  count:function(){return raw().length},
  list:function(){var g=raw(),out=[],i;for(i=0;i<g.length;i++)out.push({n:i+1,id:String(g[i].id||'Controller').replace(/\s*\(.*$/,'')});return out},
  api:hasApi,active:active,couch:couch,setCouch:setCouch,sets:sets,setSet:setSet,SDEF:SDEF,
  focus:focusEl,first:first,move:move
};
})();
