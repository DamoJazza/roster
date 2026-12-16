/* =====================================================================
   CALENDAR DATA (calendar-data.js, shared by calendar.html and Home).

   window.Cal: the family's own events, plus things worked out from the
   date: NZ public holidays, the anniversary day for our region, school
   terms, and the kids' roster turns (whose day, dishwasher week, Ted's
   poo week).

   Family events live only on this screen ('family-calendar'). They are
   not on the website and not in Copy backup. Settings are kept in
   'family-calendar-set'; every one can be changed on the Calendar page.

   To remove: delete this file, calendar.html, the <script> line for this
   file on Home and the CALENDAR TILE line in Home's TILES. Home then shows
   the Calendar tile as "coming soon" again.
   ===================================================================== */
(function(){
'use strict';
var KEY='family-calendar',SKEY='family-calendar-set';
var DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var DSH=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var MSH=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

/* settings, with their defaults */
var SDEF={
  start:'mon',      /* week starts: 'mon', 'sun' or 'today' */
  rot:1,            /* show the kids' roster turns */
  hol:1,            /* show public holidays */
  anniv:'nelson',   /* anniversary day: nelson, marlborough, wellington, auckland, otago or none */
  school:1,         /* show school terms and holidays */
  t1:'',            /* our school's Term 1 start this year ('' = the latest date allowed) */
  ahead:3,          /* days the Home tile looks ahead (0 = today only) */
  clock:12,         /* 12 or 24 hour times */
  view:'week',      /* the view the page opens on: week, month or list */
  tidy:60           /* days after which a one-off event that is over is tidied away (0 = never) */
};

function lsg(k,d){try{var o=JSON.parse(localStorage.getItem(k)||'null');return o===null?d:o}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function pad(n){return (n<10?'0':'')+n}
function key(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parse(s){var a=String(s||'').split('-');return new Date(+a[0],(+a[1]||1)-1,+a[2]||1)}
function add(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
function same(a,b){return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
function dayNo(d){return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}

function sets(){var o=lsg(SKEY,{})||{},r={},k;for(k in SDEF)r[k]=o[k]!==undefined?o[k]:SDEF[k];return r}
function keepSets(s){lss(SKEY,s)}
function data(){var o=lsg(KEY,null);if(!o||!o.ev||o.ev.length===undefined)o={v:1,ev:[]};return o}
function keepData(o){lss(KEY,o)}

/* ----------------------------- PEOPLE ----------------------------- */
/* names and colours come from Who's here on Home ('family-who') */
var FALL={p1:['Dad','#1e6fd9'],p2:['Mum','#c2185b'],p3:['Zez','#00897b'],p4:['Eggy','#ef6c00'],p5:['Emi','#8e24aa']};
function people(){
  var w=lsg('family-who',{})||{},p=w.people||{},out=[],k;
  for(k in p)if(p.hasOwnProperty(k))out.push({id:k,name:p[k].name,color:p[k].color||'#455a64'});
  if(!out.length)for(k in FALL)out.push({id:k,name:FALL[k][0],color:FALL[k][1]});
  return out;
}
function person(id){var a=people(),i;for(i=0;i<a.length;i++)if(a[i].id===id)return a[i];return FALL[id]?{id:id,name:FALL[id][0],color:FALL[id][1]}:null}

/* --------------------------- ROSTER TURNS --------------------------- */
/* The same rules as the rotation module on Home (change both together):
   daily turn Emi, Zez, Eggy from Sun 13 Dec 2026; dishwasher week Eggy,
   Zez, Emi; Ted's poo week Zez, Eggy; weeks start Sunday. */
var ROT={anchor:[2026,11,13],daily:['p5','p3','p4'],dish:['p4','p3','p5'],poo:['p3','p4']};
function pickR(a,n){return a[((n%a.length)+a.length)%a.length]}
function rot(d){
  var a=ROT.anchor,i=dayNo(d)-Math.round(Date.UTC(a[0],a[1],a[2])/86400000),w=Math.floor(i/7);
  return {holder:pickR(ROT.daily,i),dish:pickR(ROT.dish,w),poo:pickR(ROT.poo,w),weekStart:d.getDay()===0};
}

/* -------------------------- PUBLIC HOLIDAYS -------------------------- */
function easter(y){
  var a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
      h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
      mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  return new Date(y,mo-1,da);
}
function mondayise(d){var w=d.getDay();return w===6?add(d,2):w===0?add(d,1):d}
function nthMonday(y,m,n){var d=new Date(y,m,1);while(d.getDay()!==1)d=add(d,1);return add(d,7*(n-1))}
function nearestMonday(d){var back=(d.getDay()+6)%7;return back<=3?add(d,-back):add(d,7-back)}
/* Matariki dates are set in law, year by year */
var MATARIKI={2025:'2025-06-20',2026:'2026-07-10',2027:'2027-06-25',2028:'2028-07-14',2029:'2029-07-06',2030:'2030-06-21',2031:'2031-07-11',2032:'2032-07-02',2033:'2033-06-24',2034:'2034-07-07',2035:'2035-06-29'};
var ANNIV={
  nelson:['Nelson Anniversary',function(y){return nearestMonday(new Date(y,1,1))}],
  marlborough:['Marlborough Anniversary',function(y){return add(nthMonday(y,9,4),7)}],
  wellington:['Wellington Anniversary',function(y){return nearestMonday(new Date(y,0,22))}],
  auckland:['Auckland Anniversary',function(y){return nearestMonday(new Date(y,0,29))}],
  otago:['Otago Anniversary',function(y){return nearestMonday(new Date(y,2,23))}]
};
var holCache={};
function holidays(y,s){
  var ck=y+'|'+s.anniv;if(holCache[ck])return holCache[ck];
  var h={},e=easter(y),j1=new Date(y,0,1),j2=new Date(y,0,2),x25=new Date(y,11,25),x26=new Date(y,11,26);
  function put(d,n){h[key(d)]=n}
  /* New Year: if either day falls on a weekend it moves to the next weekday */
  if(j1.getDay()===6){put(add(j1,2),'New Year’s Day');put(add(j1,3),'Day after New Year’s Day')}
  else if(j1.getDay()===0){put(add(j1,1),'New Year’s Day (observed)');put(add(j1,2),'Day after New Year’s Day')}
  else if(j1.getDay()===5){put(j1,'New Year’s Day');put(add(j1,3),'Day after New Year’s Day')}
  else{put(j1,'New Year’s Day');put(j2,'Day after New Year’s Day')}
  put(mondayise(new Date(y,1,6)),'Waitangi Day');
  put(add(e,-2),'Good Friday');put(add(e,1),'Easter Monday');
  put(mondayise(new Date(y,3,25)),'Anzac Day');
  put(nthMonday(y,5,1),'King’s Birthday');
  if(MATARIKI[y])put(parse(MATARIKI[y]),'Matariki');
  put(nthMonday(y,9,4),'Labour Day');
  if(x25.getDay()===6){put(add(x25,2),'Christmas Day (observed)');put(add(x25,3),'Boxing Day (observed)')}
  else if(x25.getDay()===0){put(add(x25,2),'Christmas Day (observed)');put(x26,'Boxing Day')}
  else if(x25.getDay()===5){put(x25,'Christmas Day');put(add(x25,3),'Boxing Day (observed)')}
  else{put(x25,'Christmas Day');put(x26,'Boxing Day')}
  if(ANNIV[s.anniv])put(ANNIV[s.anniv][1](y),ANNIV[s.anniv][0]);
  holCache[ck]=h;return h;
}

/* ---------------------------- SCHOOL TERMS ---------------------------- */
/* From the NZ Gazette (state and state-integrated schools). Term 1 starts
   on a day each school picks between the two dates in t1. */
var TERMS={
  2026:{t1:['2026-01-26','2026-02-09'],t:[['','2026-04-02'],['2026-04-20','2026-07-03'],['2026-07-20','2026-09-25'],['2026-10-12','2026-12-18']]},
  2027:{t1:['2027-01-28','2027-02-03'],t:[['','2027-04-09'],['2027-04-27','2027-07-02'],['2027-07-19','2027-09-24'],['2027-10-11','2027-12-17']]},
  2028:{t1:['2028-01-31','2028-02-08'],t:[['','2028-04-13'],['2028-05-01','2028-07-07'],['2028-07-24','2028-09-29'],['2028-10-16','2028-12-15']]}
};
function t1Start(y,s){var T=TERMS[y];if(!T)return '';if(s.t1&&s.t1.slice(0,4)===String(y)&&s.t1>=T.t1[0]&&s.t1<=T.t1[1])return s.t1;return T.t1[1]}
/* what school is doing on a day: {first:'Term 2 starts'} or {last:...} or {term:n} or {hols:1} */
function school(d){
  var y=d.getFullYear(),T=TERMS[y],k=key(d),i,a,b,s=sets();if(!T)return null;
  for(i=0;i<4;i++){a=i?T.t[i][0]:t1Start(y,s);b=T.t[i][1];
    if(k===a)return {first:'Term '+(i+1)+' starts',term:i+1};
    if(k===b)return {last:i===3?'Term 4 ends by today':'Last day of Term '+(i+1),term:i+1};
    if(k>a&&k<b)return {term:i+1}}
  return {hols:1};
}

/* ------------------------------- EVENTS ------------------------------- */
/* an event: {id, t: what, d: 'YYYY-MM-DD', tm: 'HH:MM' or '' (all day),
   who: [person ids] ([] = everyone), rep: '' once, 'w' weekly, 'f' every
   two weeks, 'm' monthly, 'y' yearly, ic: icon name, n: notes, by: who added it} */
function occurs(ev,d){
  var s=parse(ev.d),k=key(d),diff;
  if(ev.skip&&ev.skip.indexOf(k)>=0)return false;
  if(ev.until&&k>ev.until)return false;
  if(!ev.rep)return key(s)===k;
  diff=dayNo(d)-dayNo(s);if(diff<0)return false;
  if(ev.rep==='w')return diff%7===0;
  if(ev.rep==='f')return diff%14===0;
  if(ev.rep==='m'){var ld=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return d.getDate()===Math.min(s.getDate(),ld)}
  if(ev.rep==='y'){if(d.getMonth()!==s.getMonth())return false;if(s.getMonth()===1&&s.getDate()===29&&ld2(d.getFullYear()))return d.getDate()===28;return d.getDate()===s.getDate()}
  return false;
}
function ld2(y){return !(y%4===0&&(y%100!==0||y%400===0))}
function forWho(ev,who){if(!who)return true;return !ev.who||!ev.who.length||ev.who.indexOf(who)>=0}
/* everything on one day, sorted: all-day first, then by time */
function on(d,who){
  var D=data(),out=[],i,ev;
  for(i=0;i<D.ev.length;i++){ev=D.ev[i];if(occurs(ev,d)&&forWho(ev,who))out.push(ev)}
  out.sort(function(a,b){return (a.tm||'').localeCompare(b.tm||'')||String(a.t).localeCompare(String(b.t))});
  return out;
}
function holiday(d){var s=sets();if(!s.hol)return '';return holidays(d.getFullYear(),s)[key(d)]||''}

/* times: '15:30' -> '3:30pm' (or 15:30 on a 24-hour clock) */
function time(tm){
  if(!tm)return 'All day';var a=tm.split(':'),h=+a[0],m=a[1];
  if(sets().clock===24)return pad(h)+':'+m;
  return (h%12||12)+(m==='00'?'':':'+m)+(h<12?'am':'pm');
}
function dayName(d){var t=today(),n=dayNo(d)-dayNo(t);if(n===0)return 'Today';if(n===1)return 'Tomorrow';if(n===-1)return 'Yesterday';return DAYS[d.getDay()]}

/* the line for the Calendar tile on Home */
function tileText(){
  var s=sets(),t=today(),i,L,n=0,first=null,h;
  for(i=0;i<=s.ahead;i++){L=on(add(t,i));n+=L.length;if(!first&&L.length)first={d:add(t,i),e:L[0]}}
  L=on(t);h=holiday(t);
  if(L.length)return (L.length===1?'Today: '+L[0].t:L.length+' things today, starting with '+L[0].t);
  if(h)return 'Today is '+h;
  if(first)return dayName(first.d)+': '+first.e.t;
  return s.ahead?'Nothing on today or the next '+(s.ahead===1?'day':s.ahead+' days')+'. Tap to add something':'Nothing on today. Tap to add something';
}
/* one-off events that finished more than 'tidy' days ago are cleared away */
function tidyOld(){
  var s=sets(),D=data(),cut,keepL=[],i,ev,ch=false;if(!s.tidy)return;
  cut=key(add(today(),-s.tidy));
  for(i=0;i<D.ev.length;i++){ev=D.ev[i];if(!ev.rep&&ev.d<cut){ch=true;continue}if(ev.rep&&ev.until&&ev.until<cut){ch=true;continue}keepL.push(ev)}
  if(ch){D.ev=keepL;keepData(D)}
}

window.Cal={
  DAYS:DAYS,DSH:DSH,MONTHS:MONTHS,MSH:MSH,SDEF:SDEF,ANNIV:ANNIV,TERMS:TERMS,
  sets:sets,keepSets:keepSets,data:data,keepData:keepData,
  key:key,parse:parse,add:add,same:same,today:today,dayNo:dayNo,pad:pad,
  people:people,person:person,rot:rot,holiday:holiday,school:school,t1Start:t1Start,
  occurs:occurs,on:on,time:time,dayName:dayName,tileText:tileText,tidyOld:tidyOld
};
})();
