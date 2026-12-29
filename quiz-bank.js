/* =====================================================================
   QUIZ BANK (quiz-bank.js): the big pool of questions behind quiz.html.

   - PACKS: each topic is its own small file, quiz/<topic>.js, listed in
     quiz/index.js. A topic is loaded when it's needed; the rest load
     quietly, one at a time, while the page is open, so the pool still works
     if the internet drops. If a file can't load, the topic's first questions
     in quiz-data.js are used instead.
   - LEVELS: every question has a level from 1 (about 5 to 7) to 5 (keen
     grown-ups and grandparents). QB.draw gives a player a question at their
     own level about 7 times in 10, sometimes one level easier or harder, and
     never further away than that.
   - NO REPEATS: a question a player has seen isn't asked again until every
     other one at their level has been asked, and then the one seen longest
     ago comes first. The list of seen questions is kept by quiz.html, in the
     same place and form as before.
   - DAILY 10: a ladder, two questions from each level, the same for everyone
     that day. It walks through a fixed order, so months go by before one
     comes back.

   Pages call: QB.list(), QB.pack(id), QB.count(id), QB.need(ids, cb),
   QB.warm(), QB.draw({...}), QB.daily(dayNumber, cb), QB.store(list),
   QB.level(age), QB.NAMES, QB.HINTS.
   To remove: delete this file, the quiz folder and their script lines, and
   put back the quiz.html from before it. Self-contained ES5.
   ===================================================================== */
var QB=(function(){
'use strict';
var DIR='quiz/',VER='',GROUPS=[],LIST=null,P={},CAP=4000,WAIT=10000;
var NAMES=['','Seedling','Explorer','Adventurer','Challenger','Sage'];
var HINTS=['','5 to 7','8 to 10','11 to 13','14 to 17','grown-up'];
var TOP=5;
/* the same short code for a question as quiz.html has always kept in its seen lists */
function hsh(s){var h=5381,i;s=String(s);for(i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))%2147483647;return (h<0?-h:h).toString(36)}
function key(r){return r.h||(r.h=hsh(r.r[0]))}
function level(age){return age<=7?1:age<=10?2:age<=13?3:age<=17?4:5}

/* ------------------------------ PACKS ------------------------------ */
function setIndex(ver,groups,list){var i;VER=ver;GROUPS=groups;LIST=list;for(i=0;i<list.length;i++)list[i].n=list[i].lv.length}
function old(id){var D=window.QUIZ,i;if(D)for(i=0;i<D.packs.length;i++)if(D.packs[i].id===id)return D.packs[i];return null}
/* no index (it didn't load): the topics in quiz-data.js still work */
function list(){
  var D=window.QUIZ,i,a=[];if(LIST)return LIST;
  if(D)for(i=0;i<D.packs.length;i++)a.push({id:D.packs[i].id,t:D.packs[i].t,c:D.packs[i].c,k:D.packs[i].k,o:D.packs[i].o||0,g:0,n:D.packs[i].q.length,lv:''});
  return a;
}
function pack(id){var L=list(),i;for(i=0;i<L.length;i++)if(L[i].id===id)return L[i];return null}
function count(id){var L=list(),i,n=0;for(i=0;i<L.length;i++)if(!id||L[i].id===id)n+=L[i].n;return n}
function add(id,rows){var a=[],i;for(i=0;i<rows.length;i++)a.push({r:rows[i].slice(1),t:rows[i][0],k:id});P[id]={rows:a,ok:1}}
/* a file that didn't load: use the first questions, at a level that suits anyone (0) */
function fall(id){var o=old(id),a=[],i;if(o)for(i=0;i<o.q.length;i++)a.push({r:o.q[i],t:0,k:id});P[id]={rows:a,ok:0,at:new Date().getTime()}}
function loaded(id){return !!(P[id]&&P[id].ok)}
var BUSY={};
function load(id,cb){
  var s,t,done=false,q;
  if(loaded(id)||(P[id]&&new Date().getTime()-P[id].at<60000)){cb();return} /* a file that failed is tried again after a minute */
  if(BUSY[id]){BUSY[id].push(cb);return}
  q=BUSY[id]=[cb];
  function fin(){var i;if(done)return;done=true;clearTimeout(t);if(!loaded(id))fall(id);delete BUSY[id];for(i=0;i<q.length;i++)q[i]()}
  if(!LIST){fin();return}
  s=document.createElement('script');s.src=DIR+id+'.js'+(VER?'?v='+VER:'');s.charset='utf-8';s.onload=fin;s.onerror=fin;
  t=setTimeout(fin,WAIT);(document.body||document.documentElement).appendChild(s);
}
/* get these topics ready, then call back (straight away if they are) */
function need(ids,cb){var left=ids.length,i,sync=true,hit=false;if(!left){cb();return}
  function one(){left--;if(!left){if(sync)hit=true;else cb()}}
  for(i=0;i<ids.length;i++)load(ids[i],one);sync=false;if(hit)cb()}
/* quietly load the rest, one at a time; stop after a few that won't load */
var WARM=0,bad=0;
function warm(gap){
  if(WARM||!LIST)return;WARM=1;gap=gap||1500;
  var ids=[],i;for(i=0;i<LIST.length;i++)ids.push(LIST[i].id);
  function step(){var id;while(ids.length&&loaded(ids[0]))ids.shift();if(!ids.length||bad>=3){WARM=ids.length?0:1;bad=0;return}
    id=ids.shift();load(id,function(){if(!loaded(id))bad++;setTimeout(step,gap)})}
  setTimeout(step,gap);
}
function ready(){var L=list(),i,a=[];for(i=0;i<L.length;i++)if(P[L[i].id])a.push(L[i].id);return a}

/* ------------------------------ SEEN QUESTIONS ------------------------------
   store(list) wraps a player's own list of codes, oldest first. The list is
   changed in place, so whoever owns it can save it as before. */
function store(a){
  var m={},n=0,i;for(i=0;i<a.length;i++)m[a[i]]=n++;
  return {list:a,
    /* how many questions ago it was seen, or -1 for never */
    age:function(h){return m.hasOwnProperty(h)?n-m[h]:-1},
    see:function(h){var j;if(m.hasOwnProperty(h)){j=a.indexOf(h);if(j>=0)a.splice(j,1)}a.push(h);m[h]=n++;while(a.length>CAP)delete m[a.shift()]}};
}

/* ------------------------------ DRAW ------------------------------
   o: {packs: [ids] or null for every topic that is ready, net: [internet
   rows], lv: the player's level, seen: [stores] (one, or everyone who will
   answer it), used: {code: 1} for this round, want: a level to aim for (a
   stretch question), weight: function(topic), per: {topic: times this
   round}, net1: chance of an internet question, netMax: the most of the
   round that can be, n: questions so far, nn: internet ones so far}.
   Gives back a row {r: [question, answer, wrong x3, why], t: level, k:
   topic, net} or null when there is nothing left at this level. */
function draw(o){
  var L=o.lv,lo=Math.max(1,L-1),hi=Math.min(TOP,L+1),ids=o.packs||ready(),ub=[[],[],[],[],[],[]],un=[[],[],[],[],[],[]],best=null,ba=-1,S=o.seen||[],used=o.used||{},i,j,R,ord,want,x,r;
  function look(r){
    var h,a=-1,k,b;if(r.t&&(r.t<lo||r.t>hi))return;h=key(r);if(used[h])return;
    for(k=0;k<S.length;k++){b=S[k].age(h);if(b>=0&&(a<0||b<a))a=b}
    if(a<0)(r.net?un:ub)[r.t||L].push(r);else if(a>ba){ba=a;best=r}
  }
  for(i=0;i<ids.length;i++)if(P[ids[i]]){R=P[ids[i]].rows;for(j=0;j<R.length;j++)look(R[j])}
  if(o.net)for(i=0;i<o.net.length;i++)look(o.net[i]);
  x=Math.random();want=o.want||(x<0.15&&lo<L?lo:x>=0.85&&hi>L?hi:L);
  ord=want===L?[L,hi,lo]:[want,L,want===hi?lo:hi];
  function from(b){var k;for(k=0;k<ord.length;k++)if(b[ord[k]].length)return choose(b[ord[k]],o);return null}
  if(o.net&&Math.random()<(o.net1||0)&&(o.nn||0)+1<=Math.max(1,(o.netMax===undefined?1:o.netMax)*((o.n||0)+3)))r=from(un);
  return r||from(ub)||from(un)||best;
}
/* pick a topic first (tricky ones a bit more, ones already asked this round
   less), then any question in it */
function choose(a,o){
  var g={},ks=[],i,k,tot=0,w=[],x;
  for(i=0;i<a.length;i++){k=a[i].k;if(!g.hasOwnProperty(k)){g[k]=[];ks.push(k)}g[k].push(a[i])}
  if(ks.length>1){for(i=0;i<ks.length;i++){x=(o.weight?o.weight(ks[i]):1)/(1+3*((o.per&&o.per[ks[i]])||0));w.push(x);tot+=x}
    x=Math.random()*tot;for(i=0;i<ks.length-1;i++){x-=w[i];if(x<=0)break}k=ks[i]}else k=ks[0];
  return g[k][Math.floor(Math.random()*g[k].length)];
}

/* ------------------------------ DAILY 10 ------------------------------ */
function seeded(seed){var a=seed%2147483646+1;return function(){a=(a*16807)%2147483647;return (a-1)/2147483646}}
function mix(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* the day's places in the bank: [topic, row number, level] */
function ladder(day){
  var by=[[],[],[],[],[],[]],L=list(),i,j,t,out=[],n;
  for(i=0;i<L.length;i++)for(j=0;j<L[i].lv.length;j++)by[+L[i].lv.charAt(j)].push([L[i].id,j,+L[i].lv.charAt(j)]);
  for(t=1;t<=TOP;t++){if(!by[t].length)continue;mix(by[t],seeded(2027*t+11));n=by[t].length;for(j=0;j<2;j++)out.push(by[t][(((day*2+j)%n)+n)%n])}
  return out;
}
function daily(day,cb){
  var L=ladder(day),ids=[],i;for(i=0;i<L.length;i++)if(ids.indexOf(L[i][0])<0)ids.push(L[i][0]);
  if(!ids.length){L=list();for(i=0;i<L.length;i++)ids.push(L[i].id);L=[]}
  need(ids,function(){
    var out=[],h={},i,r,all=[],R,j,rnd=seeded(day+77);
    for(i=0;i<L.length;i++){R=P[L[i][0]];r=R.ok?R.rows[L[i][1]]:null;if(r&&!h[key(r)]){h[key(r)]=1;out.push(r)}}
    /* a file didn't load: fill the gaps from the topics that did */
    if(out.length<10){R=ready().sort();for(i=0;i<R.length;i++)for(j=0;j<P[R[i]].rows.length;j++)all.push(P[R[i]].rows[j]);mix(all,rnd);for(i=0;i<all.length&&out.length<10;i++)if(!h[key(all[i])]){h[key(all[i])]=1;out.push(all[i])}}
    cb(out);
  });
}
return {setIndex:setIndex,add:add,list:list,groups:function(){return LIST?GROUPS:['Topics']},pack:pack,count:count,need:need,warm:warm,ready:ready,loaded:loaded,store:store,draw:draw,daily:daily,ladder:ladder,level:level,hsh:hsh,key:key,NAMES:NAMES,HINTS:HINTS,TOP:TOP,P:P};
})();
