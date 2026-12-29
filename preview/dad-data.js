/* =====================================================================
   DAD'S STARS, shared part (dad-data.js): where Dad's goals are kept, how
   a week is counted, and Dad's star beside the kids' on Home and on Reach
   for the stars. The page itself is dad.html.

   HOW IT WORKS: the kids' own stars are lit by the kid. Dad's are not lit
   by Dad: he says what he did, and it waits until one of the kids has seen
   it and lights the star. A goal is either a promise to keep every week (a
   number of stars from Monday to Sunday, with a new picture each week) or
   something to get done once (a number of stars, no weeks).

   THE FIRST GOAL is in FIRST below. It is put on each screen once, and the
   screen remembers that, so changing it or letting it go there sticks.
   Every other goal is made on the screen and is never in this file.

   KEPT ON THIS SCREEN ONLY, in 'family-dad' (goals, stars, answers) and
   'family-dad-set' (settings). Nothing here is in Copy backup, on the
   website or sent anywhere. It never touches 'family-goals', where the
   kids' goals are.

   Blocks: FIRST GOAL, HELPERS, KEEPING, COUNTING, STAR ON HOME.
   To remove: delete this file and dad.html, and the DAD'S STARS lines in
   index.html, goals.html and goals-data.js.
   Self-contained ES5 for the 2016 fridge. Needs goals-data.js for drawing.
   ===================================================================== */
(function(){
'use strict';
var K='family-dad',SK='family-dad-set',OWNER='Dad';

/* ----------------------------- FIRST GOAL ----------------------------- */
var FIRST={id:'clean',t:'Help more with keeping the house clean',kind:'week',n:4,
  jobs:['Vacuuming','Mopping','The bathroom','The toilet','Pots and pans','The stovetop','Washing and folding','Dusting','The windows']};

/* ------------------------------ HELPERS ------------------------------ */
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function G(){return window.Goals}
function esc(s){return G().esc(s)}
function two(n){return (n<10?'0':'')+n}
function key(d){return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())}
function date(k){var a=String(k||'').split('-');return new Date(+a[0],a[1]-1,+a[2])}
function today(){return key(new Date())}
function add(k,n){var d=date(k);d.setDate(d.getDate()+n);return key(d)}
function monday(k){var d=date(k||today());d.setDate(d.getDate()-(d.getDay()+6)%7);return key(d)}
function between(a,b){return Math.round((date(b)-date(a))/864e5)}
function isDay(k){return /^\d{4}-\d\d-\d\d$/.test(k||'')}
function obj(o){return o&&typeof o==='object'&&!(o instanceof Array)?o:{}}
function arr(a,ok){var i,b=[];if(a instanceof Array)for(i=0;i<a.length;i++)if(a[i]&&ok(a[i]))b.push(a[i]);return b}
function newId(){return 'g'+new Date().getTime().toString(36)+Math.floor(Math.random()*1296).toString(36)}

/* ------------------------------ KEEPING ------------------------------
   goal: id, t (words), kind 'week' or 'once', per [{w:from this Monday,
   n:stars}], jobs, when, made, log, wk, asks, say, chg, pic (one-off goals)
   log:  id, d (day), j (job), by (who lit it; none yet = waiting),
         sp:1 (a kid spotted it, Dad never said), no {w,r} (sent back)
   wk:   for each Monday: pic, off (who let Dad off), ans {r,f}, rep {who:n}
   --------------------------------------------------------------------- */
var DEF={mum:0,asks:1,home:1,nudge:3};
function sets(){var o=obj(lsg(SK)),r={},k;for(k in DEF)r[k]=typeof o[k]==='number'?o[k]:DEF[k];return r}
function keepSets(s){return lss(SK,s)}
function keep(o){return lss(K,o)}
function make(t,kind,n,jobs,when){return {id:newId(),t:t,kind:kind,per:[{w:monday(),n:n}],jobs:jobs||[],when:when,made:today(),log:[],wk:{},asks:{},say:[]}}
function clean(g){   /* leaves out anything damaged */
  g.kind=g.kind==='once'?'once':'week';
  g.per=arr(g.per,function(p){return isDay(p.w)&&p.n>0});if(!g.per.length)g.per=[{w:monday(isDay(g.made)?g.made:today()),n:4}];
  g.jobs=arr(g.jobs,function(j){return typeof j==='string'});if(!isDay(g.made))g.made=today();
  g.log=arr(g.log,function(l){return isDay(l.d)&&l.id});
  g.wk=obj(g.wk);g.asks=obj(g.asks);g.say=arr(g.say,function(s){return isDay(s.d)&&typeof s.c==='string'});return g;
}
function data(){
  var o=obj(lsg(K)),i,g;
  o.v=1;o.seed=obj(o.seed);o.goals=arr(o.goals,function(x){return typeof x==='object'&&x.id&&typeof x.t==='string'});
  o.sky=arr(o.sky,function(x){return typeof x==='object'&&x.n>0});o.gone=arr(o.gone,function(x){return isDay(x.d)});
  for(i=0;i<o.goals.length;i++)clean(o.goals[i]);
  if(!o.seed[FIRST.id]){g=make(FIRST.t,FIRST.kind,FIRST.n,FIRST.jobs.slice(0));g.id=FIRST.id;o.goals.unshift(g);o.seed[FIRST.id]=1;keep(o)}
  return o;
}
function owner(){var f=G().family(),i;for(i=0;i<f.length;i++)if(f[i].name===OWNER)return f[i];return null}
function find(o,id){var i;for(i=0;i<o.goals.length;i++)if(o.goals[i].id===id)return o.goals[i];return null}
/* who can light Dad's stars: the kids, and Mum if that's switched on. Never Dad. */
function canLight(w){return !!(w&&w.name!==OWNER&&!w.guest&&(!w.grown||sets().mum))}
function lighters(){var f=G().family(),a=[],i;for(i=0;i<f.length;i++)if(canLight(f[i]))a.push(f[i]);return a}

/* ------------------------------ COUNTING ------------------------------ */
function target(g,w){var i,n=g.per[0].n;for(i=0;i<g.per.length;i++)if(g.per[i].w<=w)n=g.per[i].n;return n}
/* a week of a weekly goal, or the whole of a one-off goal */
function week(g,w){
  var r={w:w||monday(),lit:[],wait:[],back:[]},i,l,inn,x;
  for(i=0;i<g.log.length;i++){l=g.log[i];inn=g.kind==='once'||monday(l.d)===r.w;if(inn)(l.by?r.lit:l.no?r.back:r.wait).push(l)}
  x=obj(g.wk[r.w]);r.n=g.kind==='once'?g.per[g.per.length-1].n:target(g,r.w);r.off=x.off||'';r.ans=x.ans||null;r.rep=obj(x.rep);r.pic=(g.kind==='once'?g.pic:x.pic)||pic(g,r.w);
  r.done=Math.min(r.n,r.lit.length);r.extra=Math.max(0,r.lit.length-r.n);r.full=r.lit.length>=r.n;return r;
}
function pic(g,w){var P=G().PICS,n=g.kind==='once'?9:Math.round(between('2026-12-28',w)/7)+8;return P[((n%P.length)+P.length)%P.length].k}
/* last week, if Dad came up short and it was a whole week he'd promised */
function owes(g){
  var l=add(monday(),-7),x;if(g.kind!=='week'||g.made>l)return null;
  x=week(g,l);return x.full||x.off||x.lit.length+x.wait.length>=x.n?null:x;
}
/* the weeks gone by, newest first */
function past(g,max){var a=[],w=add(monday(),-7),s=monday(g.made);if(g.kind==='week')while(w>=s&&a.length<max){a.push(week(g,w));w=add(w,-7)}return a}
function kept(g){var a=past(g,520),n=0,i;for(i=0;i<a.length;i++)if(a[i].full&&!a[i].off)n++;return n}
function quiet(g){var d=g.made,i;for(i=0;i<g.log.length;i++)if(g.log[i].d>d)d=g.log[i].d;return between(d,today())}
function name(id){var f=G().family(),i;for(i=0;i<f.length;i++)if(f[i].id===id)return f[i].name;return 'Someone'}

/* ------------------------------ STAR ON HOME ------------------------------
   star()  Dad's star on Reach for the stars, beside the kids'
   tile()  the same, small, in the strip on Home
   line()  one line under that strip, only when there's something to see:
           a job waiting for a witness, a job a kid asked for, or a message
   --------------------------------------------------------------------- */
function first(){var p=owner(),o,g;if(!p)return null;o=data();g=o.goals[0]||null;return {p:p,g:g,o:o,x:g?week(g):null}}
function count(g,x){return x.off?'A week off':x.full&&g.kind==='once'?'Dad got there!':x.lit.length+' of '+x.n+' stars'+(g.kind==='week'?' this week':'')}
function star(){
  var f=first();if(!f)return '';
  return '<button type="button" class="star" data-href="dad.html">'+G().draw(f.g?{pic:f.x.pic,n:f.x.n,done:f.x.done}:{pic:'whale',n:1,done:0},f.p.color,{next:1})
    +'<span class="pill" style="background:'+esc(f.p.color)+'">'+esc(f.p.name)+'</span><span class="w">'+(f.g?esc(f.g.t):'What should Dad aim for?')+'</span><span class="c">'
    +(f.g?count(f.g,f.x)+(f.o.goals.length>1?', and '+(f.o.goals.length-1)+' more':'')+'<br>The kids light this one':'Tap to look')+'</span></button>';
}
function tile(){
  var f=sets().home?first():null;if(!f)return '';
  return '<button type="button" data-href="dad.html">'+G().draw(f.g?{pic:f.x.pic,n:f.x.n,done:f.x.done}:{pic:'whale',n:1,done:0},f.p.color,{mini:1})
    +'<b style="background:'+esc(f.p.color)+'">'+esc(f.p.name)+'</b><span>'+(f.g?esc(f.g.t):'What should Dad aim for?')+'</span><i>'+(f.g?count(f.g,f.x):'Tap to look')+'</i></button>';
}
function line(){
  var f=sets().home?first():null,i,g,x,k,t='',s;if(!f)return '';
  for(i=0;i<f.o.goals.length&&!t;i++){g=f.o.goals[i];x=waiting(g);if(x.length)t='Dad says he did '+(x.length>1?x.length+' jobs':'one'+(x[0].j?': '+esc(x[0].j):''))+'. <u>Did you see it?</u>'}
  for(i=0;i<f.o.goals.length&&!t;i++)if(owes(f.o.goals[i])&&!owes(f.o.goals[i]).ans)t='Dad came up short last week. <u>He owes you an answer</u>';
  for(i=0;i<f.o.goals.length&&!t;i++){g=f.o.goals[i];if(sets().asks)for(k in g.asks)if(g.asks.hasOwnProperty(k)&&!t)t=esc(name(k))+' has a job for Dad: <u>'+esc(g.asks[k])+'</u>'}
  for(i=0;i<f.o.goals.length&&!t;i++){s=f.o.goals[i].say;if(s.length&&s[s.length-1].d===today())t=esc(name(s[s.length-1].w))+' says: <u>'+esc(s[s.length-1].c)+'</u>'}
  return t?'<button type="button" class="dl" data-href="dad.html" style="display:block;width:100%;margin:10px 0 0;padding:12px 16px">'+'<span style="margin:0">'+t+'</span></button>':'';
}
/* jobs Dad has said he did that nobody has looked at, this week's or last week's */
function waiting(g){var a=[],i,l,from=add(monday(),-7);for(i=0;i<g.log.length;i++){l=g.log[i];if(!l.by&&!l.no&&(g.kind==='once'||l.d>=from))a.push(l)}return a}

window.DadStars={K:K,OWNER:OWNER,data:data,keep:keep,sets:sets,keepSets:keepSets,make:make,owner:owner,find:find,canLight:canLight,lighters:lighters,
  target:target,week:week,owes:owes,past:past,kept:kept,quiet:quiet,waiting:waiting,name:name,newId:newId,
  key:key,date:date,today:today,add:add,monday:monday,between:between,star:star,tile:tile,line:line};
})();
