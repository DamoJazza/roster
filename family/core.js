/* MODULE: on-screen error log. Only runs when the address has ?debug in it,
   so the fridge can show its own errors (it has no developer tools).
   Remove this whole script block to take it out. */
(function(){
  if(!/[?&]debug/.test(location.search))return;
  var box=null,n=0;
  function show(kind,msg){
    try{
      if(!box){box=document.createElement('div');box.id='dbg';box.style.cssText='position:fixed;left:0;right:0;bottom:0;max-height:40%;overflow:auto;z-index:99999;background:rgba(0,0,0,.85);color:#fff;font:14px/1.3 monospace;padding:6px 10px;pointer-events:none';(document.body||document.documentElement).appendChild(box)}
      n++;var d=document.createElement('div');d.textContent=n+' '+kind+': '+String(msg).slice(0,300);box.appendChild(d);
    }catch(e){}
  }
  window.addEventListener('error',function(e){show('error',(e.message||'?')+' @'+(e.lineno||'?')+':'+(e.colno||'?'))});
  var c=window.console||{};
  ['error','warn'].forEach(function(k){var o=c[k];c[k]=function(){try{show(k,[].slice.call(arguments).join(' '))}catch(e){}if(o)try{o.apply(c,arguments)}catch(e){}}});
  show('debug','on, '+navigator.userAgent);
})();
/* =====================================================================
   FAMILY EDITION CORE (family/core.js). Load it first on every page of
   the family edition, before any other script.

   1. OWN SAVED DATA: every key this edition saves gets "fe:" in front, so
      it never reads or touches anything else saved by this website on
      the same device. Pages keep using localStorage as normal.
   2. THE FAMILY: Fam.cfg() is this family's own setup (people, chores,
      theme, Christmas settings). It lives only on this device. Fam.save()
      keeps it, and copies the names and colours to the games' player list.
   3. UPGRADES WITHOUT LOSS: saved data carries a version number. When a
      new version of the site arrives, migrate() moves old data forward.
      It never deletes a family's people, chores or ticks.
   4. NEW VERSIONS ARRIVE BY THEMSELVES: the page checks version.txt every
      20 minutes and when the screen is switched back on. When it changes
      and nobody has touched the screen for a minute, the page reloads.
   5. ANY SCREEN, EITHER WAY ROUND: <html> gets data-dev ("phone" or
      "tablet") and data-ori ("portrait" or "landscape"), updated whenever
      the device turns, so the pages can lay themselves out to fit.

   Self-contained ES5. To remove the update check: delete block 4.
   ===================================================================== */
(function(){
'use strict';
var win=window,doc=document,root=doc.documentElement;

/* ------------------------- 1. OWN SAVED DATA ------------------------- */
var PRE='fe:',SP=win.Storage&&win.Storage.prototype;
if(SP&&!SP.__fe){
  var g0=SP.getItem,s0=SP.setItem,r0=SP.removeItem;
  SP.getItem=function(k){return g0.call(this,PRE+k)};
  SP.setItem=function(k,v){return s0.call(this,PRE+k,v)};
  SP.removeItem=function(k){return r0.call(this,PRE+k)};
  /* the keys this edition owns, without the "fe:" */
  SP.feKeys=function(){var a=[],i,k;for(i=0;i<this.length;i++){k=this.key(i);if(k&&k.indexOf(PRE)===0)a.push(k.slice(PRE.length))}return a};
  SP.__fe=1;
}
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}

/* --------------------------- 2. THE FAMILY --------------------------- */
var KEY='fam',SCHEMA=1;
var COLOURS=['#e53935','#1e88e5','#43a047','#8e24aa','#fb8c00','#00897b','#d81b60','#6d4c41','#3949ab','#7cb342'];
var XDEF={on:1,wrap:'both',taps:5,speed:'normal',sound:1,coins:25};

/* 3. UPGRADES WITHOUT LOSS: each step moves data up one version and keeps
   everything it doesn't understand. Add new steps at the end. */
function migrate(d){
  if(!d||typeof d!=='object')return null;
  if(!d.v)d.v=1;
  /* example for later:  if(d.v<2){ d.newThing=d.newThing||[]; d.v=2 } */
  if(!d.people||!d.people.length)d.people=d.people||[];
  if(!d.chores)d.chores=[];
  if(!d.xmas||typeof d.xmas!=='object')d.xmas={};
  for(var k in XDEF)if(d.xmas[k]===undefined)d.xmas[k]=XDEF[k];
  if(!d.xmas.msg||typeof d.xmas.msg!=='object')d.xmas.msg={};
  if(!d.theme)d.theme='auto';
  if(d.snow===undefined)d.snow=1;
  if(d.sound===undefined)d.sound=1;
  return d;
}
var CFG=migrate(lsg(KEY));
if(CFG&&CFG.v<SCHEMA){CFG.v=SCHEMA;lss(KEY,CFG)}

function pad2(n){return (n<10?'0':'')+n}
function dayKey(d){d=d||new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())}
function fromKey(s){var p=String(s||'').split('-');return new Date(+p[0],(+p[1]||1)-1,+p[2]||1)}
/* whole days between two dates, by the calendar (daylight saving safe) */
function daysBetween(a,b){return Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5)}

/* the games read their player list from 'family-who' (family.js) */
function sync(){
  if(!CFG)return;
  var w=lsg('family-who')||{},i,p,ps={};
  if(!w.pins)w.pins={};if(!w.ages)w.ages={};
  for(i=0;i<CFG.people.length;i++){p=CFG.people[i];ps[p.id]={name:p.name,color:p.color,grown:p.grown?1:0}}
  w.people=ps;w.usePins=CFG.pins?1:0;w.gpin=CFG.gpin||'';
  /* forget PINs and ages of people who were removed */
  for(i in w.pins)if(!ps[i])delete w.pins[i];
  for(i in w.ages)if(!ps[i])delete w.ages[i];
  lss('family-who',w);
}

/* who does a chore on a day: daily chores move on one person a day,
   weekly ones each Monday; chores start on different people */
function whoFor(ch,d,idx){
  if(!CFG||!ch.who||!ch.who.length)return null;
  var st=fromKey(CFG.start||dayKey()),n=daysBetween(st,d||new Date()),k,list=[],i;
  for(i=0;i<ch.who.length;i++)if(person(ch.who[i]))list.push(ch.who[i]);
  if(!list.length)return null;
  if(ch.every==='week'){var mon=(st.getDay()+6)%7;k=Math.floor((n+mon)/7)}else k=n;
  k=(k+(idx||0))%list.length;if(k<0)k+=list.length;
  return person(list[k]);
}
function person(id){if(!CFG)return null;for(var i=0;i<CFG.people.length;i++)if(CFG.people[i].id===id)return CFG.people[i];return null}
function newId(pre){return pre+new Date().getTime().toString(36)+Math.floor(Math.random()*1296).toString(36)}

/* ticks for each day, kept for 60 days */
function ticks(day){var t=lsg('fam-ticks')||{};return t[day||dayKey()]||{}}
function tick(day,cid,on){
  var t=lsg('fam-ticks')||{},k,cut=dayKey(new Date(new Date().getTime()-60*864e5));
  if(!t[day])t[day]={};if(on)t[day][cid]=1;else delete t[day][cid];
  for(k in t)if(k<cut)delete t[k];
  lss('fam-ticks',t);
}

/* ----------------------- 4. NEW VERSIONS ARRIVE ----------------------- */
var VER=null,lastTouch=new Date().getTime(),waiting=false;
function getVer(cb){
  var x;try{x=new XMLHttpRequest();x.open('GET','version.txt?t='+new Date().getTime(),true);x.timeout=10000;
    x.onreadystatechange=function(){if(x.readyState===4)cb(x.status===200?String(x.responseText||'').replace(/\s+/g,''):null)};x.send()}catch(e){cb(null)}
}
function quiet(){return new Date().getTime()-lastTouch>60000&&!doc.getElementById('xr')}
function check(){
  getVer(function(v){
    if(!v)return;
    if(VER===null){VER=v;return}
    if(v!==VER){waiting=true;tryReload()}
  });
}
function tryReload(){if(!waiting)return;if(quiet()){location.reload();return}setTimeout(tryReload,15000)}
function touch(){lastTouch=new Date().getTime()}
doc.addEventListener('touchstart',touch,true);doc.addEventListener('mousedown',touch,true);doc.addEventListener('keydown',touch,true);
setTimeout(check,3000);setInterval(check,20*60000);
doc.addEventListener('visibilitychange',function(){if(!doc.hidden)check()},false);

/* --------------------- 5. ANY SCREEN, EITHER WAY --------------------- */
function shape(){
  var w=win.innerWidth||root.clientWidth,h=win.innerHeight||root.clientHeight,small=Math.min(w,h);
  root.setAttribute('data-dev',small<600?'phone':'tablet');
  root.setAttribute('data-ori',w>h?'landscape':'portrait');
}
shape();
win.addEventListener('resize',shape,false);
/* some older tablets report the new size a moment after turning */
win.addEventListener('orientationchange',function(){shape();setTimeout(function(){shape();try{var e=doc.createEvent('HTMLEvents');e.initEvent('resize',true,false);win.dispatchEvent(e)}catch(x){}},350)},false);

/* -------------------------------- API -------------------------------- */
win.Fam={
  cfg:function(){return CFG},
  ready:function(){return !!(CFG&&CFG.people.length)},
  save:function(d){CFG=migrate(d);CFG.v=SCHEMA;lss(KEY,CFG);sync();return CFG},
  /* "Start again": only this edition's own keys are removed */
  wipe:function(){var a=localStorage.feKeys?localStorage.feKeys():[],i;for(i=0;i<a.length;i++)try{localStorage.removeItem(a[i])}catch(e){}CFG=null},
  person:person,whoFor:whoFor,newId:newId,sync:sync,
  dayKey:dayKey,daysBetween:daysBetween,ticks:ticks,tick:tick,
  colours:COLOURS,xdef:XDEF,
  isXmasDay:function(){var d=new Date();return d.getMonth()===11&&d.getDate()===25},
  version:function(){return VER},checkNow:check
};
if(CFG)sync();
})();
