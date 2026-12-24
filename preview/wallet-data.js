/* =====================================================================
   FAMILY BANK DATA (wallet-data.js, used by wallet.html, Home and the
   Calendar page).

   GAME CREDIT: each kid has a wallet. A grown-up adds credit with their
   PIN (it can come wrapped as a present, opened by the kid with their own
   PIN). A kid asks for a game with their PIN; a grown-up says yes with
   theirs, and the credit comes off. Dad then buys the game on the family
   Steam account. No money, card or Steam link is ever on this screen:
   it only keeps the accounting.
   WALK SWAPS: one kid gives a Ted walk day to another. Both PINs, and the
   roster on Home and the Calendar show who walks that day. A swap can
   write an IOU back ("Eggy owes Zez one walk"), used later on any day
   the IOU holder walks Ted.

   THE LOG is the whole record and the only thing saved: every balance,
   present, request, swap and IOU is worked out from it. Entries are
   only ever added. Nobody can change or delete one on this page; a
   grown-up can VOID one with a reason, and the void is its own entry.
   Each entry carries a seal made from the one before it, so a log that
   was changed some other way shows up as broken. No photos, no sound,
   no camera: just who, what, when, and whose PINs said yes.

   PINs and supervised sessions are handled by trust.js (load it first);
   this file logs what they confirmed. PINs are never saved here, shown,
   logged or put in Copy backup. Copy backup on Home carries the log (never PINs)
   in its own "wallet" section, which must never be baked into the
   public website.

   Keys: 'family-wallet' (the log), 'family-wallet-set' (settings).
   To remove: delete this file, wallet.html, the wallet-data.js script
   lines on Home and the Calendar, the FAMILY BANK tile line, the WALK
   SWAP lines in Home's rotation and the wallet lines in Copy backup.
   Self-contained ES5.
   ===================================================================== */
(function(){
'use strict';
var K='family-wallet',SK='family-wallet-set',WHOK='family-who',RK='family-roster-v2';
var KIDS=['p3','p4','p5'],GROWN=['p1','p2'];
var FALL={p1:['Dad','#1e6fd9'],p2:['Mum','#c2185b'],p3:['Zez','#00897b'],p4:['Eggy','#ef6c00'],p5:['Emi','#8e24aa']};
/* SETTINGS (each one can be changed under Settings on the Family bank page) */
var SDEF={
  steps:[1,5,10],      /* the - and + buttons, in dollars */
  quick:[10,20,50],    /* quick amounts when adding credit */
  approve:'one',       /* 'one' grown-up says yes to a game, or 'both' */
  wrap:1,              /* new credit comes wrapped as a present */
  ahead:14,            /* how many days ahead a walk can be swapped */
  owe:1,               /* giving a walk away writes an IOU back */
  iouBoth:0,           /* using an IOU also needs the PIN of the kid who owes */
  home:1,              /* show balances on the Home tile */
  own:0,               /* a kid's total shows only when they or a grown-up are signed in (marks.js turns it on) */
  cap:0,               /* biggest game ask in dollars (0 = no limit) */
  xlock:1,             /* presents wrapped in Nov or Dec wait for Christmas morning (0 = open any time) */
  xday:25,             /* the day in December they open: 25, or 24 for Christmas Eve */
  xhr:6,               /* the hour they open, 24-hour clock */
  xreveal:1,           /* Christmas morning show on first sign-in (xmas.js; 0 = plain unwrap) */
  xwrap:'both',        /* 'both' (kid picks), 'pinata' or 'stocking' */
  xtaps:5,             /* taps to burst the pinata (stocking needs about half) */
  xcoin:1,             /* dollars per coin as they pile up */
  xspeed:'normal',     /* 'slow', 'normal' or 'fast' coins */
  xsound:1,            /* sounds in the show (follows the Home volume) */
  xsnow:1              /* snow on Home on the day */
};
function now(){return new Date().getTime()}
function lsg(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function pad(n){return (n<10?'0':'')+n}
function dkey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function fromKey(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function day0(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function addDays(d,n){var x=day0(d);x.setDate(x.getDate()+n);return x}

/* ------------------------------ PEOPLE ------------------------------ */
function who(){var o=lsg(WHOK,{});if(!o||typeof o!=='object')o={};if(!o.people)o.people={};if(!o.pins)o.pins={};return o}
function person(id){var p=who().people[id];if(p)return {id:id,name:p.name,color:p.color||'#455a64'};return FALL[id]?{id:id,name:FALL[id][0],color:FALL[id][1]}:{id:id,name:'?',color:'#455a64'}}
function nm(id){return person(id).name}

/* ----------------------------- SETTINGS ----------------------------- */
function sets(){var s=lsg(SK,{})||{},o={},k;for(k in SDEF)if(SDEF.hasOwnProperty(k))o[k]=(s[k]!==undefined&&typeof s[k]===typeof SDEF[k])?s[k]:SDEF[k];return o}
function setSet(k,v){var s=lsg(SK,{})||{};s[k]=v;lss(SK,s)}

/* ------------------------------- SEAL ------------------------------- */
/* a short fingerprint of each entry plus the one before it (FNV-1a) */
function fnv(s){var h=0x811c9dc5,i;for(i=0;i<s.length;i++){h^=s.charCodeAt(i);h=(h+((h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24)))>>>0}return ('0000000'+h.toString(16)).slice(-8)}
function body(e){var o={},k;for(k in e)if(e.hasOwnProperty(k)&&k!=='s')o[k]=e[k];return JSON.stringify(o)}
function sealOf(e,prev){return fnv((prev||'')+'|'+body(e))}

/* -------------------------------- LOG ------------------------------- */
function raw(){var o=lsg(K,null);if(!o||typeof o!=='object'||!(o.log instanceof Array))o={v:1,log:[]};return o}
function logAll(){return raw().log}
var seq=0;
function newId(){seq=(seq+1)%1000;return 'w'+now().toString(36)+(seq+100).toString(36)}
/* add one entry: e = {a:'kind', ...}, by = ids whose PINs said yes */
function add(e,by){
  var o=raw(),L=o.log,prev=L.length?L[L.length-1].s:'',x={id:newId(),t:now(),a:e.a},k;
  for(k in e)if(e.hasOwnProperty(k)&&k!=='a')x[k]=e[k];
  x.by=by||[];x.s=sealOf(x,prev);L.push(x);
  if(!lss(K,o))return null;
  return x;
}
/* are all seals right? returns {ok, n, bad (index of the first broken one)} */
function check(L){
  L=L||logAll();var prev='',i;
  for(i=0;i<L.length;i++){if(!L[i]||L[i].s!==sealOf(L[i],prev))return {ok:false,n:L.length,bad:i};prev=L[i].s}
  return {ok:true,n:L.length,bad:-1};
}

/* ------------------------------- STATE ------------------------------ */
/* everything is worked out from the log, so a void puts things back */
function state(){
  var L=logAll(),vd={},by={},i,e,st={bal:{},wrapped:{},gifts:[],req:[],swaps:[],ious:[],vd:vd},R={},G={},I={},S={};
  for(i=0;i<KIDS.length;i++){st.bal[KIDS[i]]=0;st.wrapped[KIDS[i]]=0}
  for(i=0;i<L.length;i++){e=L[i];by[e.id]=e;if(e.a==='void'&&e.ref)vd[e.ref]=e}
  for(i=0;i<L.length;i++){
    e=L[i];if(vd[e.id]||e.a==='void')continue;
    if(e.a==='load'&&st.bal.hasOwnProperty(e.kid)){
      if(e.wrap){G[e.id]={id:e.id,kid:e.kid,amt:e.amt,note:e.note||'',t:e.t,by:e.by,open:0};st.gifts.push(G[e.id]);st.wrapped[e.kid]+=e.amt}
      else st.bal[e.kid]+=e.amt;
    }else if(e.a==='unwrap'&&G[e.ref]&&!G[e.ref].open){
      /* opened before its Christmas opening time (an old copy of a page, a
         wrong clock): it is wrapped back up (CHRISTMAS LOCK block) */
      if(early(G[e.ref],e.t))G[e.ref].peek=e.t;
      else{G[e.ref].open=e.t;st.wrapped[G[e.ref].kid]-=G[e.ref].amt;st.bal[G[e.ref].kid]+=G[e.ref].amt}}
    else if(e.a==='ask'){R[e.id]={id:e.id,kid:e.kid,title:e.title,amt:e.amt,t:e.t,st:'wait',oks:[]};st.req.push(R[e.id])}
    else if(e.a==='ok'&&R[e.ref]&&R[e.ref].st==='wait'){
      R[e.ref].oks.push(e);
      if(R[e.ref].oks.length>=(e.need||1)){R[e.ref].st='yes';R[e.ref].done=e.t;st.bal[R[e.ref].kid]-=R[e.ref].amt}
    }
    else if(e.a==='no'&&R[e.ref]&&R[e.ref].st==='wait'){R[e.ref].st='no';R[e.ref].why=e.why||'';R[e.ref].done=e.t;R[e.ref].noBy=e.by}
    else if(e.a==='cancel'&&R[e.ref]&&R[e.ref].st==='wait'){R[e.ref].st='off';R[e.ref].done=e.t}
    else if(e.a==='got'&&R[e.ref]&&R[e.ref].st==='yes'){R[e.ref].got=e.t;R[e.ref].gotBy=e.by}
    else if(e.a==='swap'){
      S[e.id]={id:e.id,d:e.d,duty:e.duty||'walk',from:e.from,to:e.to,t:e.t};st.swaps.push(S[e.id]);
      if(e.iou){I[e.id]={id:e.id,owes:e.from,to:e.to,t:e.t,why:'swap',open:1};st.ious.push(I[e.id])}
    }
    else if(e.a==='iou'){I[e.id]={id:e.id,owes:e.owes,to:e.to,t:e.t,why:e.why||'',open:1};st.ious.push(I[e.id])}
    else if(e.a==='use'&&I[e.ref]&&I[e.ref].open){
      I[e.ref].open=0;I[e.ref].used=e.d;
      S[e.id]={id:e.id,d:e.d,duty:'walk',from:I[e.ref].to,to:I[e.ref].owes,t:e.t,iou:e.ref};st.swaps.push(S[e.id]);
    }
  }
  return st;
}
/* WHO SEES A TOTAL: everyone, or (setting own) just that kid and the grown-ups, while signed in on Home */
function signed(){var o=lsg('family-who-now',null);return o&&o.id&&o.until>now()?o.id:''}
function grownIn(){return GROWN.indexOf(signed())>=0}
function sees(kid){return !sets().own||grownIn()||signed()===kid}
function bal(kid){var s=state();return s.bal[kid]||0}

/* ---------------------------- PIN CHECK ----------------------------- */
/* PINs, the PIN pad and supervised sessions are in trust.js (window.Trust).
   This file only writes what they did into the log. */
function hook(){
  var T=window.Trust;if(!T)return;
  T.hooks.lock=function(id){add({a:'lock',who:id},[])};
  T.hooks.start=function(s){add({a:'sup',on:1,until:s.until,code:s.code?1:0},[s.by])};
  T.hooks.end=function(s,how){add({a:'sup',on:0,how:how,until:s.until},[])};
}
hook();

/* ---------------------------- WALK SWAPS ---------------------------- */
/* who walks Ted on a day by the roster rules (before any swap) */
function baseWalker(d){
  var C=window.Cal,r;if(!C||!C.rot)return '';
  r=C.rot(day0(d));return r.holder==='p5'?r.poo:r.holder;
}
/* the swap for a day, if it still matches the roster (from = the walker by the rules) */
function swapFor(k,duty,base){
  var s=state().swaps,i,x=null;
  for(i=0;i<s.length;i++)if(s[i].d===k&&(s[i].duty||'walk')===(duty||'walk'))x=s[i];
  if(x&&base&&x.from!==base)return null;
  return x;
}
function walker(d){var b=baseWalker(d),x=swapFor(dkey(d),'walk',b);return x?x.to:b}
/* was the walk ticked on Home that day? (Home keeps ticks by week: Monday's date, duty, day 0-6) */
function ticked(d){var r=lsg(RK,null),m=addDays(d,-((d.getDay()+6)%7));return !!(r&&r.ticks&&r.ticks[dkey(m)+'_walk_'+((d.getDay()+6)%7)])}

/* ---------------------------- WEEK SUMMARY -------------------------- */
function week(start){
  var a=day0(start).getTime(),b=addDays(start,7).getTime(),L=logAll(),vd={},o={},i,e,k,R={},S={},shut={},g=state().gifts;
  for(i=0;i<g.length;i++)if(!g[i].open)shut[g[i].id]=1; /* unopened presents stay a surprise */
  for(i=0;i<KIDS.length;i++)o[KIDS[i]]={added:0,gifts:0,spent:0,asked:0,no:0,gave:0,took:0,owes:0,owed:0};
  for(i=0;i<L.length;i++)if(L[i].a==='void'&&L[i].ref)vd[L[i].ref]=1;
  for(i=0;i<L.length;i++){
    e=L[i];if(e.a==='ask')R[e.id]=e;if(e.a==='swap'||e.a==='iou')S[e.id]=e;
    if(vd[e.id]||e.t<a||e.t>=b)continue;
    if(e.a==='load'&&o[e.kid]){if(shut[e.id])o[e.kid].gifts++;else o[e.kid].added+=e.amt}
    if(e.a==='ask'&&o[e.kid])o[e.kid].asked++;
    if(e.a==='ok'&&R[e.ref]&&o[R[e.ref].kid]&&e.last)o[R[e.ref].kid].spent+=R[e.ref].amt;
    if(e.a==='no'&&R[e.ref]&&o[R[e.ref].kid])o[R[e.ref].kid].no++;
    if(e.a==='swap'){if(o[e.from])o[e.from].gave++;if(o[e.to])o[e.to].took++;if(e.iou){if(o[e.from])o[e.from].owes++;if(o[e.to])o[e.to].owed++}}
    if(e.a==='iou'){if(o[e.owes])o[e.owes].owes++;if(o[e.to])o[e.to].owed++}
    if(e.a==='use'&&S[e.ref]){k=S[e.ref];var ow=k.a==='iou'?k.owes:k.from,to=k.to;if(o[to])o[to].gave++;if(o[ow])o[ow].took++}
  }
  return o;
}

/* ------------------------------- MONEY ------------------------------ */
function money(c){c=Math.round(c||0);var neg=c<0,x=Math.abs(c),d=Math.floor(x/100),r=x%100;return (neg?'-':'')+'$'+String(d).replace(/\B(?=(\d{3})+(?!\d))/g,',')+(r?'.'+pad(r):'')}

/* --------------------------- CHRISTMAS LOCK --------------------------
   A present wrapped in November or December, before the opening time,
   stays shut until Christmas morning (day and hour under Settings; a
   grown-up can switch the lock off there to let presents open now).
   Presents wrapped at other times of year open straight away.
   To remove: delete this block and the two lines in api that name it;
   the pages check that giftLocked exists before using it.
   -------------------------------------------------------------------- */
function giftOpens(g){var S=sets(),w,o;if(!S.xlock||!g||!g.t)return 0;w=new Date(g.t);if(w.getMonth()<10)return 0;
  o=new Date(w.getFullYear(),11,S.xday,S.xhr,0,0).getTime();return g.t<o?o:0}
function giftLocked(g){var o=giftOpens(g);return o&&now()<o?o:0}
/* was a present opened before its opening time? Then it counts as still
   wrapped, so an early opening never spoils Christmas morning. Switching
   the lock off under Settings lets early openings count again. */
function early(g,t){var o=giftOpens(g);return o&&t<o?o:0}
function hourWords(h){return h===0?'midnight':h===12?'midday':(h%12)+(h<12?'am':'pm')}
function opensWords(o,short){var d=Math.round((day0(new Date(o)).getTime()-day0(new Date()).getTime())/86400000),S=sets(),day=S.xday===24?'Christmas Eve':'Christmas Day';
  if(d<=0)return short?'opens at '+hourWords(new Date(o).getHours()):'opens at '+hourWords(new Date(o).getHours())+' today';
  return short?'for '+day+' &#183; '+d+' '+(d===1?'sleep':'sleeps'):'opens on '+day+', '+d+' '+(d===1?'sleep':'sleeps')+' to go'}
function lockedCount(st,kid){var i,n=0,g=st.gifts;for(i=0;i<g.length;i++)if(!g[i].open&&(!kid||g[i].kid===kid)&&giftLocked(g[i]))n++;return n}

/* ------------------------------ HOME TILE --------------------------- */
function tileText(){
  var s=state(),i,n=0,w=0,a=[],k;
  for(i=0;i<s.gifts.length;i++)if(!s.gifts[i].open)n++;
  for(i=0;i<s.req.length;i++)if(s.req[i].st==='wait')w++;
  if(n&&lockedCount(s)===n){for(i=0;i<s.gifts.length;i++)if(!s.gifts[i].open){k=giftLocked(s.gifts[i]);break}return n+' '+(n===1?'present':'presents')+' under the tree, '+opensWords(k)}
  if(n)return n+' '+(n===1?'present':'presents')+' to open';
  if(w)return w+' game '+(w===1?'ask':'asks')+' waiting for a grown-up';
  if(!sets().home)return 'Game credit and walk swaps';
  for(i=0;i<KIDS.length;i++){k=KIDS[i];if(sees(k))a.push(nm(k)+' '+money(s.bal[k]))}
  return a.length?a.join(' · '):'Game credit and walk swaps';
}

/* ------------------------------- BACKUP ----------------------------- */
/* for Copy backup on Home: the log and settings, never PINs or lockouts */
function backup(){var o=raw();return {v:1,log:o.log,set:lsg(SK,{})}}
function restore(b){
  if(!b||typeof b!=='object'||!(b.log instanceof Array))return false;
  var i,e;for(i=0;i<b.log.length;i++){e=b.log[i];if(!e||typeof e!=='object'||typeof e.a!=='string'||typeof e.id!=='string')return false}
  if(!lss(K,{v:1,log:b.log}))return false;
  if(b.set&&typeof b.set==='object')lss(SK,b.set);
  add({a:'restore',n:b.log.length},[]);
  return true;
}

var api={KIDS:KIDS,GROWN:GROWN,sets:sets,setSet:setSet,SDEF:SDEF,person:person,nm:nm,
  log:logAll,add:add,sees:sees,grownIn:grownIn,check:check,state:state,bal:bal,
  baseWalker:baseWalker,swapFor:swapFor,walker:walker,ticked:ticked,week:week,money:money,tileText:tileText,
  backup:backup,restore:restore,dkey:dkey,fromKey:fromKey,addDays:addDays,day0:day0,
  giftOpens:giftOpens,giftLocked:giftLocked,early:early,opensWords:opensWords,lockedCount:lockedCount};
window.Wallet=api;
})();
