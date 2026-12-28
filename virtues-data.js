/* =====================================================================
   OUR VIRTUES, shared part (virtues-data.js): the six virtues, the stained
   glass, the levels, where points are kept, and the card on Home.
   The page itself is virtues.html.

   HOW IT WORKS: each person has a window with six panes, one for each
   virtue. When a grown-up sees something good they give a point, and the
   next piece of that pane lights up. Points add up to levels, named after
   light: Spark, Candle, Lantern, Bonfire, Beacon, Sunrise.

   KEPT ON THIS SCREEN ONLY, in 'family-virtues' (the points and what they
   were for) and 'family-virtues-set' (settings). Nothing here is in Copy
   backup, on the website or sent anywhere. No points are written in this
   file.

   WHO SEES WHAT: the glass shows to everyone. Levels, points and what they
   were for show to that person and the grown-ups once signed in, or to
   everyone if that person says so. Nobody is ever compared with anyone.

   NOT THE SAME AS "Missions and marks" (marks.js) in the Family bank: that
   one was for the Christmas money and the kids never see the marks. The two
   use the same six virtues and share nothing else.

   Blocks: HELPERS, VIRTUES, LEVELS, THE GLASS, KEEPING, HOME CARD.
   To remove: delete this file and virtues.html, and the VIRTUES lines in
   index.html (one tile, one icon, one script line).
   Self-contained ES5 for the 2016 fridge. Taps only.
   ===================================================================== */
(function(){
'use strict';
var K='family-virtues',SK='family-virtues-set',WHOK='family-who',NOWK='family-who-now',doc=document;

/* ------------------------------ HELPERS ------------------------------ */
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}

/* ------------------------------ VIRTUES ------------------------------
   The four cardinal virtues (Plato, Aristotle, the Stoics, the Church),
   then kindness and perseverance. Same six as Missions and marks.
     n name   sub the everyday word   a fits "That was brave and wise"
     solo     said instead when it's the only one (optional)
     what     what it means           next  something to try
     who      the animal and why      q, b  old words and who said them
     ideas    quick picks for "What happened?" (general ones only)
   --------------------------------------------------------------------- */
var LIST=[
 {k:'courage',n:'Courage',sub:'Being brave',a:'brave',c:'#c62828',
  what:'Doing the right thing even when you feel scared. Being careful is part of being brave, not the opposite of it. Aristotle said courage sits in the middle: running from everything is too little, and rushing at every danger is too much.',
  next:'Pick one thing you have been putting off because it is hard, and do it this week. Asking for help counts.',
  who:'The lion has stood for courage for hundreds of years.',
  q:'We become just by doing just acts, temperate by doing temperate acts, brave by doing brave acts.',b:'Aristotle, Ethics II.1',
  ideas:['Did a hard thing','Asked for help','Spoke up','Stood up for someone','Had another go','Faced a fear']},
 {k:'control',n:'Self-control',sub:'Holding steady',a:'steady',solo:'You held steady',c:'#1565c0',
  what:'Being in charge of yourself. You stop, wait or keep your cool when it would be easier not to.',
  next:'When you feel yourself heating up, stop and take three slow breaths before you say or do anything.',
  who:'Cesare Ripa&#8217;s old Italian book of emblems gave this virtue an elephant. People believed an elephant never ate more than its usual share.',
  q:'He that is slow to anger is better than the mighty.',b:'Proverbs 16:32',
  ideas:['Kept calm','Waited patiently','Stopped when asked','Walked away from a fight','Did the job before the fun','Said no to something']},
 {k:'fair',n:'Fairness',sub:'Doing what&#8217;s right',a:'fair',c:'#2e7d32',
  what:'Doing your share and treating people the way they should be treated, even when nobody is checking. The old name for it is justice.',
  next:'Do your share before anyone has to ask. If something is not fair on someone, help to put it right.',
  who:'In ancient Egypt, an ostrich feather was the sign for justice. The painter Raphael gave Justice an ostrich as well as her scales.',
  q:'What you do not want done to yourself, do not do to others.',b:'Confucius, Analects 15',
  ideas:['Shared','Took turns','Did a full share','Owned up','Kept a promise','Made sure nobody missed out']},
 {k:'wisdom',n:'Wisdom',sub:'Thinking it through',a:'wise',c:'#6a1b9a',
  what:'Thinking before you act, telling the truth, and learning from what went wrong. Wisdom helps you use all the others well.',
  next:'Before a big choice, stop and think about what happens next. If you get it wrong, say so and learn from it.',
  who:'The owl was the bird of Athena, the Greek goddess of wisdom.',
  q:'Wisdom is the principal thing; therefore get wisdom.',b:'Proverbs 4:7',
  ideas:['Thought first','Told the truth','Learned from a mistake','Asked a good question','Listened','Followed good advice']},
 {k:'kind',n:'Kindness',sub:'Looking after others',a:'kind',c:'#ad1457',
  what:'Seeing that someone needs something and doing something about it, big or small.',
  next:'Do one kind thing a day without being asked, and without telling anyone about it.',
  who:'In Aesop&#8217;s fable, a lion spares a tiny mouse, and later the mouse gnaws through the ropes to set the lion free. &#8220;Little friends may prove great friends.&#8221;',
  q:'Be ye kind one to another.',b:'Ephesians 4:32',
  ideas:['Helped without being asked','Comforted someone','Included someone','Looked after a pet','Said something kind','Gave up a turn']},
 {k:'keep',n:'Perseverance',sub:'Keeping going',a:'determined',solo:'You kept going',c:'#a84300',
  what:'Keeping going when it is hard, slow or boring. It is the part of courage that lasts.',
  next:'When something gets hard, give it ten more minutes before you stop. Then come back to it tomorrow.',
  who:'Aesop&#8217;s tortoise beat the hare by never stopping. &#8220;Plodding wins the race.&#8221;',
  q:'A just man falleth seven times, and riseth up again.',b:'Proverbs 24:16',
  ideas:['Kept trying','Finished the job','Practised','Came back to it','Did the hard bit first','Stuck at it']}
];
function virtue(k){for(var i=0;i<LIST.length;i++)if(LIST[i].k===k)return LIST[i];return null}

/* ------------------------------ LEVELS ------------------------------
   Points needed for each level. Change a row to change the climb. The last
   number is also when the whole pane is lit.
   --------------------------------------------------------------------- */
var LEVELS=['Spark','Candle','Lantern','Bonfire','Beacon','Sunrise'];
var PACE={quick:[1,2,4,6,9,12],steady:[1,3,6,10,15,21]};
function steps(){return PACE[sets().pace]||PACE.steady}
function level(p){var s=steps(),n=0,i;for(i=0;i<s.length;i++)if(p>=s[i])n=i+1;return n}      /* 0 to 6 */
function toNext(p){var s=steps(),l=level(p);return l<s.length?s[l]-p:0}
function lit(p){var s=steps();return p<=0?0:Math.min(PIECES,Math.ceil(p*PIECES/s[s.length-1]))}

/* ------------------------------ THE GLASS ------------------------------
   Six windows. Each is an old emblem in stained glass, cut into 21 pieces:
   13 for the animal and 8 rays of sky behind it. Every point lights the
   next piece, in the order written, so the animal comes to life first.
   A piece is [colour, points] and can be two shapes (left and right).
   "~" in front means "and the same again on the other side".
   "ink" is the painted detail on top, as on real church glass.
   --------------------------------------------------------------------- */
var CX=50,CY=66,ARCH='M3 125V48C3 25 24 10 50 2C76 10 97 25 97 48V125z';
function ring(a0,a1,r0,r1,rm){   /* one flame of the lion's mane */
  function p(a,r){a=a*Math.PI/180;return r1d(CX+Math.sin(a)*r)+' '+r1d(CY-2-Math.cos(a)*r)}
  return p(a0,r0)+' '+p(a0,r1)+' '+p((a0+a1)/2,rm)+' '+p(a1,r1)+' '+p(a1,r0)+' '+p((a0+a1)/2,r0+1.5);
}
function r1d(x){return Math.round(x*10)/10}
var GLASS={
 courage:{sky:['#e4572e','#c62828'],bits:[
   ['#ffc83d','42 47 58 47 62 58 55 66 50 72 45 66 38 58'],
   ['#ffdc7a','~42 47 38 58 45 66 40 78 30 70 28 58 33 48'],
   ['#fff0c2','45 66 50 72 55 66 60 78 50 88 40 78'],
   ['#8d3b1f','44 70 56 70 50 78'],
   ['#f59f1e','~33 48 28 44 28 35 36 35 42 40 42 47'],
   ['#e8791c',ring(-15,15,20,34,42)],
   ['#f7a325','~'+ring(-52,-15,20,34,42)],
   ['#d95f17','~'+ring(-84,-52,22,34,42)],
   ['#f59f1e','~'+ring(-114,-84,22,34,42)],
   ['#d95f17','~'+ring(-142,-114,20,33,41)],
   ['#f7a325','~'+ring(-166,-142,20,34,42)],
   ['#e8791c',ring(166,194,20,34,44)],
   ['#ffe9a8','42 47 50 38 58 47 50 52']],
  ink:'<path d="M35 57q4-4 8 0M57 57q4-4 8 0" fill="none" stroke-width="1.6"/><circle cx="39" cy="59" r="2.3"/><circle cx="61" cy="59" r="2.3"/><path d="M50 78v4M50 82q-4 4-8 1M50 82q4 4 8 1" fill="none" stroke-width="1.3"/><path d="M43 79l-9-1M43 82l-8 2M57 79l9-1M57 82l8 2" fill="none" stroke-width=".7"/>'},
 control:{sky:['#3f7fd6','#1a4fa3'],bits:[
   ['#a9bfe0','42 36 58 36 62 50 58 62 42 62 38 50'],
   ['#c4d5ee','~42 36 34 42 32 56 38 66 42 62 38 50'],
   ['#dbe7f7','43 62 57 62 56 73 44 73'],
   ['#8fa9d2','~34 42 22 34 10 40 8 54 18 58 32 56'],
   ['#7a96c6','~32 56 18 58 8 54 12 70 24 78 34 70 38 66'],
   ['#f3b8c4','~30 50 21 43 15 50 18 58 25 64 31 60'],
   ['#c4d5ee','44 73 56 73 55 84 45 84'],
   ['#a9bfe0','45 84 55 84 55 94 46 95'],
   ['#fffbe8','~38 66 43 66 44 76 37 86 31 86 38 76'],
   ['#8fa9d2','46 95 55 94 59 102 51 107'],
   ['#dbe7f7','51 107 59 102 68 101 70 107 60 112'],
   ['#ffd23f','50 40 55 47 50 54 45 47'],
   ['#6d89bb','42 36 46 28 54 28 58 36']],
  ink:'<circle cx="37" cy="55" r="2.1"/><circle cx="63" cy="55" r="2.1"/><path d="M33 51q4-3 7 0M60 51q3-3 7 0" fill="none" stroke-width="1.2"/><path d="M46 67h8M46 78h8M47 89h7" fill="none" stroke-width=".8"/>'},
 fair:{sky:['#4caf6d','#1f7a43'],bits:[
   ['#e8c9a0','40 33 50 28 60 33 62 44 50 49 38 44'],
   ['#f0a35e','43 45 57 45 64 53 50 57 36 53'],
   ['#fff6e0','~38 34 44 38 43 46 36 46 32 40'],
   ['#d98a4a','36 53 50 57 64 53 50 62'],
   ['#d9b48a','45 60 50 62 55 60 56 72 44 72'],
   ['#e8c9a0','44 72 56 72 57 84 43 84'],
   ['#d9b48a','43 84 57 84 60 95 40 95'],
   ['#ffd23f','~50 57 20 62 20 65 48 61|~20 64 28 78 12 78|~10 78 30 78 26 84 14 84'],
   ['#5d4a66','40 95 60 95 66 108 50 118 34 108'],
   ['#75607f','~40 95 34 108 26 116 16 108 22 97 32 92'],
   ['#f7f3ff','~22 97 16 108 6 112 5 101 12 93'],
   ['#8d6e8f','44 31 41 21 47 25 50 16 53 25 59 21 56 31 50 28'],
   ['#b99bd0','34 108 50 118 66 108 70 124 30 124']],
  ink:'<circle cx="38" cy="40" r="2.6"/><circle cx="62" cy="40" r="2.6"/><path d="M33 36l-3-3M36 34l-1-4M67 36l3-3M64 34l1-4" fill="none" stroke-width="1.1"/><path d="M47 49v2M53 49v2" fill="none" stroke-width="1.2"/>'},
 wisdom:{sky:['#7e57c2','#4a2590'],bits:[
   ['#ffd23f','~46 47 40 40 32 41 27 48 29 56 36 60 43 57'],
   ['#f0a35e','50 50 55 58 50 66 45 58'],
   ['#c79a6b','50 50 46 47 40 40 50 34 60 40 54 47'],
   ['#a87b4f','~40 40 50 34 36 32 24 24 26 38 27 48 32 41'],
   ['#f7e3bf','45 58 50 66 55 58 64 60 64 72 50 80 36 72 36 60'],
   ['#e6c594','36 72 50 80 64 72 63 86 50 93 37 86'],
   ['#f7e3bf','37 86 50 93 63 86 58 99 50 103 42 99'],
   ['#8a5f3a','~27 48 20 60 18 74 28 80 36 72 36 60 29 56'],
   ['#6e4727','~18 74 22 92 34 102 42 99 37 86 36 72 28 80'],
   ['#f0a35e','~42 99 47 101 47 107 37 107 37 103'],
   ['#5b3a86','8 107 92 105 92 112 8 113'],
   ['#a87b4f','44 113 56 113 58 123 42 123'],
   ['#cfe8a0','~8 107 16 96 25 98 22 107']],
  ink:'<circle cx="36" cy="50" r="4.2"/><circle cx="64" cy="50" r="4.2"/><circle cx="37.4" cy="48.6" r="1.3" fill="#fff" stroke="none"/><circle cx="65.4" cy="48.6" r="1.3" fill="#fff" stroke="none"/><path d="M42 70l3 3 3-3M52 70l3 3 3-3M42 82l3 3 3-3M52 82l3 3 3-3" fill="none" stroke-width="1"/>'},
 kind:{sky:['#e0679a','#a02562'],bits:[
   ['#ff5470','50 78 44 72 37 75 37 83 50 96 63 83 63 75 56 72'],
   ['#d9c6b8','42 40 58 40 60 52 50 58 40 52'],
   ['#efe2d6','~42 40 34 46 32 56 40 64 47 66 50 58 40 52'],
   ['#fff4ea','50 58 53 66 50 71 47 66'],
   ['#ff8fa8','46 65 54 65 50 71'],
   ['#b79f90','~42 40 38 26 26 19 14 25 13 38 22 47 34 46'],
   ['#ffb3c4','~36 40 33 30 26 26 20 30 20 38 26 42 33 43'],
   ['#cbb5a6','~40 64 32 70 27 82 30 94 37 98 41 88 37 83 37 75 44 72 47 66'],
   ['#efe2d6','41 88 50 96 59 88 63 98 56 108 44 108 37 98'],
   ['#d9c6b8','~27 82 22 96 26 108 36 112 44 108 37 98 30 94'],
   ['#ffb3c4','~26 108 36 112 40 117 26 118 22 113'],
   ['#ff8fa8','74 104 84 100 88 88 82 80 86 76 93 88 89 104 76 110'],
   ['#fff4ea','44 108 56 108 58 116 50 120 42 116']],
  ink:'<circle cx="40" cy="53" r="2.8"/><circle cx="60" cy="53" r="2.8"/><circle cx="41" cy="52" r=".9" fill="#fff" stroke="none"/><circle cx="61" cy="52" r=".9" fill="#fff" stroke="none"/><path d="M40 63l-12-3M40 65l-12 1M60 63l12-3M60 65l12 1" fill="none" stroke-width=".8"/>'},
 keep:{sky:['#f29d38','#bf5a10'],bits:[
   ['#9ccc5a','50 54 60 60 60 72 50 78 40 72 40 60'],
   ['#6aa84f','40 60 50 54 60 60 66 50 58 42 42 42 34 50'],
   ['#558b3f','40 72 50 78 60 72 66 84 58 92 42 92 34 84'],
   ['#7fb857','~40 60 34 50 26 58 25 67 40 67'],
   ['#6aa84f','~40 72 40 67 25 67 26 76 34 84'],
   ['#d8b45a','~34 50 42 42 50 42 50 35 38 36 27 45'],
   ['#c79a3f','~26 58 34 50 27 45 19 56 18 67 25 67'],
   ['#d8b45a','~26 76 25 67 18 67 19 78 27 89 34 84'],
   ['#c79a3f','~34 84 42 92 50 92 50 99 38 98 27 89'],
   ['#b8d98a','43 35 57 35 60 24 56 15 50 12 44 15 40 24'],
   ['#8fbf5f','~27 45 19 56 9 50 6 38 14 32 24 36'],
   ['#8fbf5f','~27 89 19 78 11 88 10 100 18 106 27 99'],
   ['#b8d98a','46 99 54 99 50 113']],
  ink:'<circle cx="45" cy="21" r="1.9"/><circle cx="55" cy="21" r="1.9"/><path d="M47 28q3 2.5 6 0" fill="none" stroke-width="1.1"/><path d="M45 63l5-3 5 3v6l-5 3-5-3z" fill="none" stroke-width=".7"/>'}
};
var SKYN=8,PIECES=13+SKYN;
/* the eight rays of sky behind the animal: wedges from the middle, cut to the arch */
function rays(){
  var a=[-24,24,68,112,156,204,248,292],o=[],i,x,y;
  for(i=0;i<a.length;i++){var p=[CX+' '+CY],b=a[i],c=i===a.length-1?a[0]+360:a[i+1],k,t;
    for(k=0;k<=2;k++){t=(b+(c-b)*k/2)*Math.PI/180;x=CX+Math.sin(t)*120;y=CY-Math.cos(t)*120;p.push(r1d(x)+' '+r1d(y))}o.push(p.join(' '))}
  return o;
}
var RAYS=rays(),SKYO=[0,1,7,2,6,3,5,4];   /* light the sky from the top down */
function flip(p){var a=p.split(' '),i;for(i=0;i<a.length;i+=2)a[i]=r1d(100-a[i]);return a.join(' ')}
function shapes(s){var a=s.split('|'),o=[],i;for(i=0;i<a.length;i++){if(a[i].charAt(0)==='~'){o.push(a[i].slice(1));o.push(flip(a[i].slice(1)))}else o.push(a[i])}return o}
var gid=0;
/* pane(virtue, lit pieces, {from: pieces lit before this moment, so the new ones shine}) */
function pane(k,lit,o){
  var G=GLASS[k],h,i,j,s,id='gl'+(++gid),on,c,cls;o=o||{};
  function piece(n,col,pts){on=n<lit;cls=on?(o.from!==undefined&&n>=o.from?' class="gnew"':''):'';
    return '<polygon points="'+pts+'"'+cls+' fill="'+(on?col:'#33405f')+'"'+(on?'':' fill-opacity="'+(n<13?.95:.55)+'"')+'/>'}
  h='<svg class="pane" viewBox="0 0 100 128" aria-hidden="true"><defs><clipPath id="'+id+'"><path d="'+ARCH+'"/></clipPath>'
    +'<radialGradient id="'+id+'g" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient></defs>'
    +'<path d="'+ARCH+'" fill="#1c2438"/><g clip-path="url(#'+id+')" stroke="#120f1c" stroke-width="1.5" stroke-linejoin="round">';
  for(i=0;i<8;i++)h+=piece(13+i,G.sky[i%2],RAYS[SKYO[i]]);
  for(i=0;i<13;i++){s=shapes(G.bits[i][1]);for(j=0;j<s.length;j++)h+=piece(i,G.bits[i][0],s[j])}
  h+='</g><g fill="#120f1c" stroke="#120f1c" stroke-linecap="round"'+(lit?'':' opacity=".8"')+'>'+G.ink+'</g>'
    +(lit?'<path d="'+ARCH+'" fill="url(#'+id+'g)" opacity="'+r1d(.35+.65*Math.min(1,lit/PIECES))+'"/>':'')
    +'<path d="'+ARCH+'" fill="none" stroke="#120f1c" stroke-width="5"/><path d="'+ARCH+'" fill="none" stroke="'+(lit>=PIECES?'#ffd23f':'#8b7f74')+'" stroke-width="2.2"/></svg>';
  return h;
}

/* ------------------------------ KEEPING ------------------------------
   by[person] = {log:[{id,v:['courage'],p:1,w:'what happened',d:'2026-01-31',
   by:'who gave it',seen:0}], see:'me' or 'all'}
   --------------------------------------------------------------------- */
var DEF={home:1,move:1,big:3,pace:'steady',who:{}};
function sets(){var o=lsg(SK)||{},r={},k;for(k in DEF)r[k]=typeof o[k]===typeof DEF[k]&&o[k]!==null?o[k]:DEF[k];return r}
function keepSets(s){return lss(SK,s)}
function data(){var o=lsg(K);if(!o||typeof o!=='object'||!o.by||typeof o.by!=='object')o={v:1,by:{}};return o}
function keep(o){return lss(K,o)}
function clean(a){   /* leaves out anything damaged */
  var i,j,b=[],v,x;if(a instanceof Array)for(i=0;i<a.length;i++){x=a[i];if(!x||typeof x!=='object'||!(x.v instanceof Array)||!(x.p>0))continue;v=[];for(j=0;j<x.v.length;j++)if(virtue(x.v[j]))v.push(x.v[j]);if(v.length){x.v=v;b.push(x)}}
  return b;
}
function rec(o,id){var r=o.by[id];if(!r||typeof r!=='object')r=o.by[id]={};r.log=clean(r.log);if(r.see!=='all')r.see='me';return r}
/* points in one virtue, counting only the first n awards when n is given */
function points(r,k,n){var t=0,i,m=n===undefined?r.log.length:n;for(i=0;i<m;i++)if(r.log[i].v.indexOf(k)>-1)t+=r.log[i].p;return t}
function unseen(r){for(var i=0;i<r.log.length;i++)if(!r.log[i].seen)return i;return -1}
function isGrown(n){return n==='Dad'||n==='Mum'}
function family(){var w=lsg(WHOK),p=w&&w.people||{},a=[],k;for(k in p)if(p.hasOwnProperty(k)&&p[k])a.push({id:k,name:p[k].name,color:p[k].color||'#455a64',grown:isGrown(p[k].name)});return a}
/* everyone with a window: the kids, unless a grown-up changed it in Settings */
function people(){var f=family(),s=sets().who,a=[],i;for(i=0;i<f.length;i++)if(s[f[i].id]===undefined?!f[i].grown:s[f[i].id])a.push(f[i]);return a}
function who(){var o=lsg(NOWK);if(!o||!o.id||o.guest||!(o.until>new Date().getTime()))return null;o.grown=isGrown(o.name);return o}
function canRead(id,r){var w;if(r.see==='all')return true;w=who();return !!(w&&(w.id===id||w.grown))}

window.Virtues={K:K,LIST:LIST,LEVELS:LEVELS,PIECES:PIECES,virtue:virtue,steps:steps,level:level,toNext:toNext,lit:lit,pane:pane,esc:esc,sets:sets,keepSets:keepSets,data:data,keep:keep,rec:rec,points:points,unseen:unseen,family:family,people:people,who:who,canRead:canRead};

/* ------------------------------ HOME CARD ------------------------------
   One button on Home, under Who's here. A grown-up who is signed in sees
   "Give a point". Otherwise it only shows when new light is waiting for
   somebody. It never says what it was for. Switched off in the page's
   Settings ("Show on Home"). Does nothing on any other page.
   --------------------------------------------------------------------- */
var last=null;
function card(){
  var t=doc.getElementById('tiles'),w0=doc.getElementById('who'),b=doc.getElementById('hvirt'),s,w,ps,o,i,n=[],h='',go='',me;
  if(!t||!w0)return;
  if(!b){
    s=doc.createElement('style');s.appendChild(doc.createTextNode(
      '#home #hvirt{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;width:100%;margin:12px 0 0;border-radius:24px;border:2px solid #ffffff;padding:8px 18px;text-align:left;font-family:inherit;color:#ffffff;box-shadow:0 8px 22px rgba(60,40,20,.2);cursor:pointer;background:#3a2350;background:-webkit-linear-gradient(170deg,#2a1b3d 0%,#5b2b5e 60%,#a3502f 100%);background:linear-gradient(170deg,#2a1b3d 0%,#5b2b5e 60%,#a3502f 100%)}'
      +'#home #hvirt[hidden]{display:none}#hvirt .pane{display:block;width:62px;height:80px;margin-right:18px;-webkit-flex:none;flex:none}#hvirt b{display:block;font-size:24px;font-weight:900;line-height:1.2}#hvirt span{display:block;font-size:18px;font-weight:700;line-height:1.3;color:#ffe9a8}'
      +'html.fit #home #hvirt{border-radius:32px;padding:12px 26px;margin-top:16px;-webkit-flex:none;flex:none}html.fit #hvirt .pane{width:84px;height:108px;margin-right:26px}html.fit #hvirt b{font-size:34px}html.fit #hvirt span{font-size:25px}'));
    (doc.head||doc.documentElement).appendChild(s);
    b=doc.createElement('button');b.type='button';b.id='hvirt';b.hidden=true;w0.parentNode.insertBefore(b,w0.nextSibling);
    b.addEventListener('click',function(){location.href='virtues.html#'+(b.getAttribute('data-go')||'')},false);
  }
  ps=people();o=data();w=who();me=w&&w.id;
  for(i=0;i<ps.length;i++)if(unseen(rec(o,ps[i].id))>-1)n.push(ps[i]);
  if(sets().home&&ps.length){
    if(w&&w.grown){h=pane('courage',PIECES)+'<div><b>Seen something good?</b><span>Give a point for it</span></div>';go='give'}
    else if(n.length){
      for(i=0;i<n.length;i++)if(n[i].id===me){h=pane('courage',0)+'<div><b>'+esc(n[i].name)+', somebody noticed!</b><span>Tap to light up your window</span></div>';go=me}
      if(!h&&!me){for(i=0,s='';i<n.length;i++)s+=(i?(i===n.length-1?' and ':', '):'')+esc(n[i].name);h=pane('courage',0)+'<div><b>New light is waiting for '+s+'</b><span>Tap to go to '+(n.length>1?'the windows':'the window')+'</span></div>';go=n.length>1?'':n[0].id}
    }
  }
  s=h.replace(/gl\d+/g,'')+go;if(s!==last){b.innerHTML=h;b.setAttribute('data-go',go);last=s}
  b.hidden=!h;
}
window.Virtues.card=card;
function go(){if(!doc.getElementById('tiles'))return;card();setInterval(card,2000);window.addEventListener('storage',function(e){if(e&&(e.key===K||e.key===SK||e.key===WHOK))card()},false);window.addEventListener('pageshow',card,false)}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',go,false);else go();
})();
