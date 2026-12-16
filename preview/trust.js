/* =====================================================================
   TRUST (trust.js): the PIN pad and the SUPERVISED SESSION, for any page.

   1. PIN PAD: Trust.askPin(ids, title, done, opt) asks one of the people
      in ids for their PIN, on buttons with dots only (no box to type in,
      so nothing ever shows a PIN). The PINs are the same as Who's here:
      Dad's is the roster Edit PIN, Mum's is 1111 until she changes it,
      kids choose their own. Too many wrong tries pauses that person's pad.
      PINs are never saved, shown or logged by this file.
   2. SUPERVISED SESSION, for gatherings: a grown-up starts it with their
      own PIN and picks how long. While it runs, a banner shows who is
      supervising and when it ends, and everyday steps that a page marks
      as everyday (opt.everyday) can be confirmed with a tap, or with a
      short code shown on the banner, instead of a personal PIN. The grown-
      up being there is the security. The PARTY CODE is meant to be easy
      and a bit silly (1234 to start with, changed when a session starts
      or under the Family bank's Settings). It only works while a session
      armed by a grown-up's real PIN is running, and is dead the moment it
      ends. Money steps never pass opt.everyday, so they always need a
      real PIN. It ends by itself at the set time, or when anyone taps End
      (ending only makes things stricter). Pages log what was done "during Dad's session".
   Settings (Trust.sets / Trust.setSet): tries, wait, mins, code (on/off), party.
   Hooks a page can set: Trust.hooks.lock(id), .start(s), .end(s).
   Keys: 'family-trust-lock', 'family-trust-session', 'family-trust-set'.
   Styles are added by this file, so a page needs only the script line.
   To remove: delete this file and its script lines. Self-contained ES5.
   ===================================================================== */
(function(){
'use strict';
var LK='family-trust-lock',SSK='family-trust-session',SETK='family-trust-set',WHOK='family-who',RK='family-roster-v2';
var FALL={p1:['Dad','#1e6fd9'],p2:['Mum','#c2185b'],p3:['Zez','#00897b'],p4:['Eggy','#ef6c00'],p5:['Emi','#8e24aa']};
var GROWN=['p1','p2'];
var SDEF={tries:3,wait:60,mins:60,code:1,party:'1234'};   /* wrong tries, seconds to wait, session minutes, use the party code, the party code */
var doc=document;
function $(id){return doc.getElementById(id)}
function now(){return new Date().getTime()}
function lsg(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsd(k){try{localStorage.removeItem(k)}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function pad2(n){return (n<10?'0':'')+n}
function up(el,attr,stop){while(el&&el!==stop&&el.nodeType===1){if(el.getAttribute(attr)!==null)return el;el=el.parentNode}return null}
function sets(){var s=lsg(SETK,{})||{},o={},k;for(k in SDEF)if(SDEF.hasOwnProperty(k))o[k]=typeof s[k]===typeof SDEF[k]?s[k]:SDEF[k];if(!/^\d{3,6}$/.test(o.party))o.party=SDEF.party;return o}
function setSet(k,v){var s=lsg(SETK,{})||{};s[k]=v;lss(SETK,s)}

/* ------------------------------ PEOPLE ------------------------------ */
function who(){var o=lsg(WHOK,{});if(!o||typeof o!=='object')o={};if(!o.people)o.people={};if(!o.pins)o.pins={};return o}
function person(id){var p=who().people[id];if(p)return {id:id,name:p.name,color:p.color||'#455a64'};return FALL[id]?{id:id,name:FALL[id][0],color:FALL[id][1]}:{id:id,name:'?',color:'#455a64'}}
/* the same rule as pinOf in family.js and Home (change all three together) */
function pinOf(id){
  var d=who(),p=d.people[id],r,name=p?p.name:(FALL[id]?FALL[id][0]:'');
  if(name==='Dad'){r=lsg(RK,null);return r&&r.pin?String(r.pin):''}
  if(d.pins[id])return String(d.pins[id]);if(name==='Mum')return '1111';return '';
}

/* ---------------------------- PIN CHECK ----------------------------- */
function locks(){var o=lsg(LK,{});return o&&typeof o==='object'?o:{}}
function lockLeft(id){var o=locks()[id];if(!o||!o.until)return 0;var n=Math.ceil((o.until-now())/1000);return n>0?n:0}
var T;
function checkPin(id,pin){
  var want=pinOf(id),o,s=sets(),me;
  if(!want)return 'none';
  if(lockLeft(id))return 'locked';
  o=locks();me=o[id]||{n:0};
  if(String(pin)===want){delete o[id];lss(LK,o);return 'ok'}
  me.n=(me.n||0)+1;T.left=Math.max(0,s.tries-me.n);
  if(me.n>=s.tries){o[id]={n:0,until:now()+s.wait*1000};lss(LK,o);if(T.hooks.lock)T.hooks.lock(id);return 'locked'}
  o[id]=me;lss(LK,o);return 'wrong';
}

/* ------------------------- SUPERVISED SESSION ------------------------ */
function session(){var s=lsg(SSK,null);if(s&&s.by&&s.until>now())return s;if(s){lsd(SSK);if(T.hooks.end)T.hooks.end(s,'time')}return null}
function start(by,mins){
  var s={by:by,start:now(),until:now()+mins*60000,code:sets().code?sets().party:''};
  lss(SSK,s);if(T.hooks.start)T.hooks.start(s);banner();return s;
}
function end(){var s=lsg(SSK,null);lsd(SSK);if(s&&T.hooks.end)T.hooks.end(s,'tap');banner()}
function clock(t){var d=new Date(t),h=d.getHours();return ((h%12)||12)+':'+pad2(d.getMinutes())+(h<12?'am':'pm')}

/* ------------------------------ STYLES ------------------------------ */
function css(){
  if($('trcss'))return;
  var st=doc.createElement('style');st.id='trcss';
  st.appendChild(doc.createTextNode(
    '#trpin{position:fixed;left:0;top:0;right:0;bottom:0;z-index:70;background:rgba(5,25,20,.72);text-align:center;padding-top:110px;visibility:visible}'+
    '#trpin .tb{display:inline-block;background:#ffffff;border-radius:30px;padding:24px 26px;width:560px;max-width:94%;box-shadow:0 20px 50px rgba(0,0,0,.5);color:#1d2633;font-family:inherit}'+
    '#trpin .tb.shake{-webkit-animation:trsh .4s;animation:trsh .4s}'+
    '@-webkit-keyframes trsh{0%,100%{-webkit-transform:translateX(0)}25%{-webkit-transform:translateX(-14px)}75%{-webkit-transform:translateX(14px)}}'+
    '@keyframes trsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-14px)}75%{transform:translateX(14px)}}'+
    '#trpin .tt{font-size:24px;font-weight:900;color:#0b4d3b;line-height:1.3}'+
    '#trpin .tq{font-size:22px;font-weight:700;margin:10px 0}'+
    '#trpin .td{font-size:52px;letter-spacing:12px;color:#0b4d3b;min-height:66px}'+
    '#trpin .tk{display:inline-block;width:30%;min-height:84px;margin:4px 1%;border:0;border-radius:18px;background:#eef8f6;font-size:36px;font-weight:900;color:#0b4d3b;font-family:inherit}'+
    '#trpin .tk.ok{background:#0b6b4f;color:#ffffff;font-size:28px}'+
    '#trpin .tk:active,#trpin .tp:active{-webkit-transform:scale(.95);transform:scale(.95)}'+
    '#trpin .tm{font-size:19px;color:#c62828;font-weight:800;min-height:24px;margin:8px 0 0}'+
    '#trpin .tp{display:block;width:100%;border:0;border-radius:18px;min-height:76px;margin:8px 0;font-size:30px;font-weight:900;color:#ffffff;font-family:inherit}'+
    '#trpin .tx{display:inline-block;border:3px solid #cfd8dc;border-radius:16px;min-height:60px;padding:8px 22px;margin:10px 6px 0;font-size:22px;font-weight:900;background:#f5f7f8;color:#37474f;font-family:inherit}'+
    '#trpin .tx.sel{background:#0b6b4f;border-color:#0b6b4f;color:#ffffff}'+
    '#trbar{position:fixed;left:0;right:0;bottom:0;z-index:65;background:#4a148c;color:#ffffff;font-size:22px;font-weight:800;padding:12px 18px;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;box-shadow:0 -6px 18px rgba(0,0,0,.35);visibility:visible}'+
    '#trbar span{-webkit-flex:1;flex:1}#trbar b{color:#ffd54f}'+
    '#trbar button{border:0;border-radius:14px;background:#ffffff;color:#4a148c;font-size:22px;font-weight:900;min-height:56px;padding:8px 22px;font-family:inherit}'
  ));
  (doc.head||doc.documentElement).appendChild(st);
}

/* ------------------------------ BANNER ------------------------------ */
function banner(){
  var s=session(),b=$('trbar'),m;
  if(!s){if(b){b.parentNode.removeChild(b);doc.body.style.paddingBottom=''}return}
  css();
  if(!b){b=doc.createElement('div');b.id='trbar';doc.body.appendChild(b);
    b.addEventListener('click',function(e){if(up(e.target,'data-trend',b)){end();if(T.hooks.changed)T.hooks.changed()}},false)}
  m=Math.max(1,Math.ceil((s.until-now())/60000));
  b.innerHTML='<span>Supervised by '+esc(person(s.by).name)+' until '+clock(s.until)+' &#183; '+m+' min left'+(s.code?' &#183; Code <b>'+s.code+'</b>':'')+'</span><button type="button" data-trend="1">End</button>';
  doc.body.style.paddingBottom='90px';
}

/* ------------------------------ PIN PAD ----------------------------- */
/* ids: who may confirm. opt.everyday: a supervised session can stand in.
   done(id, viaSession) runs once they have. */
var P=null,tick=null;
function close(){var o=$('trpin');if(o)o.parentNode.removeChild(o);P=null;clearInterval(tick);tick=null}
function draw(){
  var o=$('trpin'),h,i,p,s=session(),left,k;
  if(!o){css();o=doc.createElement('div');o.id='trpin';doc.body.appendChild(o);o.addEventListener('click',tap,false)}
  h='<div class="tb'+(P.shake?' shake':'')+'"><div class="tt">'+P.title+'</div>';P.shake=0;
  if(P.mode==='session'){
    h+='<p class="tq">'+esc(person(s.by).name)+' is supervising, so no PIN is needed for this.</p>';
    if(s.code){h+='<p class="tq">Type the code on the purple banner.</p><div class="td">'+(P.v?new Array(P.v.length+1).join('&#9679;'):'&#160;')+'</div>';
      for(k=1;k<=9;k++)h+='<button type="button" class="tk" data-tk="'+k+'">'+k+'</button>';
      h+='<button type="button" class="tk" data-tk="b">&#9003;</button><button type="button" class="tk" data-tk="0">0</button><button type="button" class="tk ok" data-tk="ok">OK</button>'}
    else h+='<button type="button" class="tp" style="background:#4a148c" data-tk="go">Yes, confirm</button>';
    h+='<p class="tm">'+(P.msg||'')+'</p><button type="button" class="tx" data-tk="own">Use a PIN instead</button><button type="button" class="tx" data-tk="x">Cancel</button>';
  }else if(!P.id){
    h+='<p class="tq">Who&#8217;s saying yes?</p>';
    for(i=0;i<P.ids.length;i++){p=person(P.ids[i]);h+='<button type="button" class="tp" style="background:'+esc(p.color)+'" data-tw="'+esc(p.id)+'">'+esc(p.name)+'</button>'}
    h+='<button type="button" class="tx" data-tk="x">Cancel</button>';
  }else{
    p=person(P.id);left=lockLeft(P.id);
    h+='<p class="tq">'+esc(p.name)+'&#8217;s PIN</p>';
    if(!pinOf(P.id))h+='<p class="tm">'+esc(p.name)+' hasn&#8217;t chosen a PIN yet. Tap '+esc(p.name)+' under Who&#8217;s here on Home to choose one.</p>';
    else if(left)h+='<p class="tm">Too many wrong tries. Try again in '+left+' seconds.</p>';
    else{
      h+='<div class="td">'+(P.v?new Array(P.v.length+1).join('&#9679;'):'&#160;')+'</div>';
      for(k=1;k<=9;k++)h+='<button type="button" class="tk" data-tk="'+k+'">'+k+'</button>';
      h+='<button type="button" class="tk" data-tk="b">&#9003;</button><button type="button" class="tk" data-tk="0">0</button><button type="button" class="tk ok" data-tk="ok">OK</button>';
      h+='<p class="tm">'+(P.msg||'')+'</p>';
    }
    if(P.ids.length>1)h+='<button type="button" class="tx" data-tk="back">Someone else</button>';
    h+='<button type="button" class="tx" data-tk="x">Cancel</button>';
  }
  o.innerHTML=h+'</div>';
}
function finish(id,via){var cb=P.done;close();if(cb)cb(id,via)}
function tap(e){
  if(!P)return;
  var w=up(e.target,'data-tw',$('trpin')),b=up(e.target,'data-tk',$('trpin')),k,r,s;
  if(w){P.id=w.getAttribute('data-tw');P.v='';P.msg='';draw();return}
  if(!b)return;k=b.getAttribute('data-tk');
  if(k==='x'){var c=P.cancel;close();if(c)c();return}
  if(k==='own'){P.mode='';P.v='';P.msg='';draw();return}
  if(k==='back'){P.id='';P.v='';P.msg='';draw();return}
  if(k==='go'){s=session();if(s){finish(s.by,s.by);return}P.mode='';draw();return}
  if(k==='b'){P.v=P.v.slice(0,-1);draw();return}
  if(k==='ok'){
    if(P.mode==='session'){s=session();if(!s){P.mode='';draw();return}
      if(P.v===s.code){finish(s.by,s.by);return}P.v='';P.msg='That&#8217;s not the code on the banner.';P.shake=1;draw();return}
    r=checkPin(P.id,P.v);P.v='';
    if(r==='ok'){finish(P.id,'');return}
    P.shake=1;P.msg=r==='wrong'?'That&#8217;s not it. '+T.left+(T.left===1?' try':' tries')+' left.':'';draw();return;
  }
  if(/^\d$/.test(k)&&P.v.length<8){P.v+=k;draw()}
}
function askPin(ids,title,done,opt){
  opt=opt||{};
  P={ids:ids,title:title,done:done,cancel:opt.cancel,id:ids.length===1?ids[0]:'',v:'',msg:'',mode:(opt.everyday&&session())?'session':''};
  draw();clearInterval(tick);tick=setInterval(function(){if(!P||!P.id||P.mode)return;if(lockLeft(P.id)>0){P.lk=1;draw()}else if(P.lk){P.lk=0;P.msg='';draw()}},1000);
}

/* -------------------- START A SESSION (for any page) ----------------- */
/* asks a grown-up's own PIN (never a session), then how long */
function startUI(after){
  askPin(GROWN,'Start a supervised session',function(id){
    var o,s=sets(),mins=s.mins,code=s.code,party=s.party,PC=['1234','4321','1111','2580','0000'];
    css();o=doc.createElement('div');o.id='trpin';doc.body.appendChild(o);
    function d(){
      var h='<div class="tb"><div class="tt">Supervised session</div><p class="tq">'+esc(person(id).name)+' is here and watching, so everyday things need no PIN. Money still needs a grown-up&#8217;s own PIN.</p><p class="tq">How long?</p>',L=[30,60,120,180,240],i;
      for(i=0;i<L.length;i++)h+='<button type="button" class="tx'+(mins===L[i]?' sel':'')+'" data-sm="'+L[i]+'">'+(L[i]<60?L[i]+' min':(L[i]/60)+(L[i]===60?' hour':' hours'))+'</button>';
      h+='<p class="tq">Party code (shown on the banner, works only while this runs)</p>';
      for(i=0;i<PC.length;i++)h+='<button type="button" class="tx'+(code&&party===PC[i]?' sel':'')+'" data-pc="'+PC[i]+'">'+PC[i]+'</button>';
      h+='<button type="button" class="tx'+(code?'':' sel')+'" data-sc="0">No code, just a tap</button>';
      if(code&&PC.indexOf(party)<0)h+='<button type="button" class="tx sel" data-pc="'+esc(party)+'">'+esc(party)+'</button>';
      h+='<button type="button" class="tp" style="background:#4a148c;margin-top:18px" data-sgo="1">Start</button><button type="button" class="tx" data-sx="1">Cancel</button></div>';
      o.innerHTML=h;
    }
    o.addEventListener('click',function(e){
      var t=up(e.target,'data-sm',o),c=up(e.target,'data-sc',o);
      if(t){mins=+t.getAttribute('data-sm');setSet('mins',mins);d();return}
      if(c){code=0;setSet('code',0);d();return}
      c=up(e.target,'data-pc',o);if(c){code=1;party=c.getAttribute('data-pc');setSet('code',1);setSet('party',party);d();return}
      if(up(e.target,'data-sx',o)){o.parentNode.removeChild(o);return}
      if(up(e.target,'data-sgo',o)){o.parentNode.removeChild(o);start(id,mins);if(after)after()}
    },false);
    d();
  });
}

T={hooks:{},left:0,GROWN:GROWN,sets:sets,setSet:setSet,SDEF:SDEF,person:person,pinOf:pinOf,hasPin:function(id){return !!pinOf(id)},
  checkPin:checkPin,lockLeft:lockLeft,askPin:askPin,session:session,start:start,end:end,startUI:startUI,banner:banner,clock:clock};
window.Trust=T;
function boot(){banner();setInterval(banner,20000)}
if(doc.body)boot();else doc.addEventListener('DOMContentLoaded',boot,false);
})();
