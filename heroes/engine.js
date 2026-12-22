/* =====================================================================
   HERO TALES: THE ENGINE (heroes/engine.js)

   The Dungeon Master in a box. It keeps the heroes, runs each day's tale
   and remembers every tale in the Tales book. No AI and no internet:
   tales are put together from the story pieces in fables.js and
   choices.js, and the dice are "seeded" by the date, so the same hero on
   the same day always gets the same rolls, on any screen.

   HOW A DAY'S TALE IS RUN (like a Dungeon Master would):
   1. The tale of the day comes from Fables.forDay (or the grown-ups' DM
      panel can pick a different one).
   2. Each panel with a roll: d20 + ability modifier + level bonus + any
      keepsake against the panel's target number (dc), moved up or down by
      the World setting and the DM panel. 20 on the die = critical, extra
      XP. 1 = fumble, a funny moment; the tale still goes on.
   3. Chore power: if one of the hero's chores on the Roster is ticked
      that day, the first roll gets advantage (roll twice, keep the best).
   4. The tale stops at a choice. The kid picks; if nobody picks by the
      next day, the hero picks by their own compass.
   5. XP: 10 for a success (20 for a critical), 4 for a miss, 15 for a
      good choice (5 otherwise), 20 for finishing the tale.

   SAVED ON THIS SCREEN ONLY (never in the repo or Copy backup):
     'family-heroes'      heroes and their tales (version in .v)
     'family-heroes-set'  settings
     'family-heroes-dm'   the grown-ups' DM panel changes
   To remove the game: delete the heroes folder and the Hero tales tile.
   ===================================================================== */
window.HeroEngine=(function(){
'use strict';
var K='family-heroes',SK='family-heroes-set',DK='family-heroes-dm',RK='family-roster-v2',VER=1;
var SDEF={hour:15,always:0,speed:5,world:0,chore:1,cameo:1,sound:1,auto:1,catchup:7,book:200,dm:1};
var R=window.HeroRules,F=window.Fables,CH=window.HeroChoices,HOME=window.HeroHome||{pets:[{id:'biscuit',name:'Biscuit',kind:'dog',fur:'#c8a165',fur2:'#fff',trick:'barked at exactly the right moment',nick:['Biscuit']}]};

function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function pad(n){return n<10?'0'+n:''+n}
function dkey(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parse(k){var a=k.split('-');return new Date(+a[0],+a[1]-1,+a[2])}
function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x}

/* ---------- seeded dice (FNV-1a hash into mulberry32) ---------- */
function hash(s){var h=2166136261,i;for(i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul?Math.imul(h,16777619):(h*16777619)|0}return h>>>0}
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)|0;var t=a;t=(t^(t>>>15))*(t|1);t^=t+((t^(t>>>7))*(t|61));return ((t^(t>>>14))>>>0)/4294967296}}
if(!Math.imul)Math.imul=function(a,b){var ah=(a>>>16)&0xffff,al=a&0xffff,bh=(b>>>16)&0xffff,bl=b&0xffff;return ((al*bl)+(((ah*bl+al*bh)<<16)>>>0)|0)};

/* ---------- saved data ---------- */
function blank(){return {v:VER,heroes:{},tales:{}}}
function load(){
  var o=lsg(K);if(!o||typeof o!=='object')o=blank();
  if(!o.heroes)o.heroes={};if(!o.tales)o.tales={};
  /* migrations go here, one step per version, never deleting data */
  o.v=VER;return o;
}
var DB=load();
function save(){return lss(K,DB)}
function sets(){var s=lsg(SK)||{},o={},k;for(k in SDEF)o[k]=typeof s[k]==='number'?s[k]:SDEF[k];return o}
function setSet(k,v){var s=lsg(SK)||{};s[k]=v;lss(SK,s)}
function dm(){var o=lsg(DK);if(!o||typeof o!=='object')o={};if(!o.days)o.days={};if(!o.rer)o.rer={};return o}
function dmSave(o){lss(DK,o)}

/* ---------- people (from the Roster on Home) ---------- */
function roster(){return lsg(RK)||{}}
function people(){
  var r=roster(),p=r.people||{},out=[],k,w=lsg('family-who');
  if((!p||!Object.keys(p).length)&&w&&w.people)p=w.people;
  for(k in p)if(p.hasOwnProperty(k))out.push({id:k,name:p[k].name||'Someone',color:p[k].color||'#455a64',order:p[k].order||99});
  out.sort(function(a,b){return a.order-b.order});
  if(!out.length)out=[{id:'p1',name:'Player 1',color:'#1565c0'},{id:'p2',name:'Player 2',color:'#c62828'}];
  return out;
}
function person(id){var a=people(),i;for(i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
/* did this person tick one of their own Roster chores that day? */
function choreDone(pid,d){
  var r=roster(),ch=r.chores||{},t=r.ticks||{},idx=(d.getDay()+6)%7,mon=addDays(d,-idx),wk=dkey(mon),k,n=0,done=0;
  for(k in ch)if(ch.hasOwnProperty(k)&&ch[k]&&ch[k].days&&ch[k].days[idx]===pid){n++;if(t[wk+'_'+k+'_'+idx])done++}
  return {has:n,done:done};
}

/* ---------- pets ---------- */
function pets(){return HOME.pets}
function pet(id){var a=pets(),i;for(i=0;i<a.length;i++)if(a[i].id===id)return a[i];return a[0]}

/* ---------- heroes ---------- */
function heroes(){var a=[],ps=people(),i;for(i=0;i<ps.length;i++)if(DB.heroes[ps[i].id])a.push(DB.heroes[ps[i].id]);
  for(var k in DB.heroes)if(DB.heroes.hasOwnProperty(k)&&!person(k))a.push(DB.heroes[k]);return a}
function hero(pid){return DB.heroes[pid]||null}
function level(h){return R.levelOf(h.xp||0)}
function keepBonus(h,stat){var n=0,i,k=h.keeps||[];for(i=0;i<k.length;i++)if(k[i].r===stat)n++;return Math.min(2,n)}
/* KITCHEN PERK (kitchen.html): from Kitchen skills level 3, a well-fed hero
   gets +1 on Tough rolls. Grown-ups can switch it off there. Remove these
   two lines and the kitchenPerk call to take it away. */
function kitchenPerk(h,stat){var k,s;if(stat!=='tough')return 0;k=lsg('family-kitchen');s=lsg('family-kitchen-set');if(s&&s.perk===0)return 0;return k&&k[h.pid]&&k[h.pid].level>=3?1:0}
function bonus(h,stat){return R.mod((h.stats||{})[stat]||10)+R.prof(level(h))+keepBonus(h,stat)+kitchenPerk(h,stat)}
function makeHero(pid,o){
  var old=DB.heroes[pid],h=old||{pid:pid,xp:0,al:{good:0,bold:0},keeps:[],born:dkey(new Date()),made:new Date().getTime()},k;
  for(k in o)if(o.hasOwnProperty(k))h[k]=o[k];
  h.stats=R.stats(h.cls,h.answers||{});
  /* level-ups add 1 to the main ability at levels 3, 5, 7 and so on */
  var c=R.cls(h.cls),l=level(h),ups=Math.max(0,Math.floor((l-1)/2));h.stats[c.main]=Math.min(20,h.stats[c.main]+ups);
  DB.heroes[pid]=h;if(!DB.tales[pid])DB.tales[pid]=[];save();return h;
}
function retire(pid){delete DB.heroes[pid];delete DB.tales[pid];save()}
function pron(h){return R.PRONOUNS[h.pro]||R.PRONOUNS.they}
function fill(s,h,extra){
  if(!s)return '';var P=pron(h),pt=pet(h.pet),self={he:'himself',she:'herself',they:'themselves'}[h.pro||'they']||'themselves';
  var nick=pt.nick&&pt.nick.length?pt.nick:[pt.name];
  s=s.replace(/\{him\}self/g,self);
  s=s.replace(/\{(\w+)\}/g,function(m,w){
    var cap=w.charAt(0)===w.charAt(0).toUpperCase(),lw=w.toLowerCase(),v;
    if(lw==='hero')v=h.name;else if(lw==='title')v=h.name+' '+(h.title||'');else if(lw==='pet')v=pt.name;
    else if(lw==='nick')v=nick[(extra&&extra.n||0)%nick.length];
    else if(P[lw])v=P[lw];else if(extra&&extra[lw]!=null)v=extra[lw];else return m;
    return cap?v.charAt(0).toUpperCase()+v.slice(1):v;
  });
  return s;
}

/* ---------- the DM: running a tale ---------- */
var OPENERS=['Meanwhile, while {hero} was busy at home\u2026','Once upon a time (well, today)\u2026','Far away, in a story older than anyone\u2019s great-great-grandma\u2026','Our story begins, as the best ones do, with a hero and a pet\u2026','Somewhere between the pages of an old, old book\u2026'];
var TWISTS={
  rain:{t:'A sudden downpour',s:'storm',n:'Out of nowhere, it began to pour with rain!',r:'tough',dc:12,ok:'{hero} pulled up {his} hood and splashed on, grinning.',no:'{hero} got soaked to the socks, but kept going.',fx:'SPLASH!'},
  map:{t:'A treasure map',s:'forest',n:'Something fluttered down from a tree: an old treasure map!',r:'clever',dc:12,ok:'{hero} worked out the map at once and found a little chest of gold coins.',no:'{hero} held the map upside down for a while, then found the little chest anyway.',fx:'KA-CHING!',keep:{name:'A gold coin from a treasure map',r:'clever'}},
  dragon:{t:'A dragon with hiccups',s:'hills',w:'wind',n:'A small green dragon flew by, hiccuping little puffs of smoke. It looked worried.',r:'heart',dc:12,ok:'{hero} taught the dragon to hold its breath and count to ten. Hiccups gone!',no:'{hero}\u2019s cure didn\u2019t work, but the dragon laughed so hard its hiccups stopped.',fx:'HIC!'},
  goblin:{t:'The Shadow Goblin',s:'night',w:'troll',n:'A Shadow Goblin crept in to spoil everything, snatching away all the light.',r:'might',dc:14,ok:'{hero} charged with a mighty shout and sent the Shadow Goblin running. The light came back.',no:'{hero} stumbled, but {his} shout was so loud that the Shadow Goblin ran anyway. The light came back.',fx:'KA-POW!'},
  riddle:{t:'The Riddle Owl',s:'night',w:'crow',n:'An owl blocked the path. \u201cWhat has keys but can\u2019t open locks?\u201d',r:'clever',dc:12,ok:'\u201cA piano!\u201d said {hero}. The owl hooted and stepped aside.',no:'{hero} guessed \u201ca jailer\u201d, then \u201ca janitor\u201d, until {pet} sat on the piano keys. Plink!',fx:'PLINK!'},
  feast:{t:'A surprise feast',s:'village',w:'villager',n:'A kind villager waved them over for a surprise feast.',r:'heart',dc:10,ok:'{hero} told such a good joke that everyone asked for more.',no:'{hero} got the joke the wrong way round, but everyone laughed anyway.',fx:'YUM!'}
};
function dayDm(day){var o=dm();return o.days[day]||{}}
function fableFor(day){var d=dayDm(day),f=d.fid&&F.byId(d.fid);return f||F.forDay(parse(day))}
function roll(r,adv){var a=1+Math.floor(r()*20),b=1+Math.floor(r()*20);return adv?{d:[a,b],v:Math.max(a,b)}:{d:[a],v:a}}
function build(pid,day){
  var h=hero(pid);if(!h)return null;
  var S=sets(),D=dayDm(day),f=fableFor(day),dd=parse(day),rer=(dm().rer[pid+'|'+day])||0;
  var r=rng(hash(day+'|'+pid+'|'+(h.born||'')+'|'+(h.made||0)+'|'+f.id+'|'+rer));
  var shift=(S.world||0)+(D.dc||0),cd=S.chore?choreDone(pid,dd):{has:0,done:0},adv=cd.done>0,P=[],xp=0,i,b,pn,ro,tot,ok,need,lv0=level(h),pt=pet(h.pet);
  var others=pets().filter(function(x){return x.id!==pt.id}),cam=S.cameo&&others.length?others[Math.floor(r()*others.length)]:null,camAt=-1;
  var ch=CH.get(f.id),beats=f.beats.slice(0);
  /* the DM's twist goes in just before the last panel */
  if(D.twist&&TWISTS[D.twist])beats.splice(Math.max(0,beats.length-1),0,TWISTS[D.twist]);
  if(cam)camAt=Math.floor(r()*beats.length);
  P.push({k:'open',sc:f.scene,txt:fill(OPENERS[Math.floor(r()*OPENERS.length)],h),pose:'walk',pet:'walk',title:f.t,from:f.from});
  for(i=0;i<beats.length;i++){
    b=beats[i];pn={k:'beat',sc:b.s||f.scene,w:b.w||'',txt:fill(b.n,h,{n:i}),pose:'stand',pet:'stand'};
    if(b.pet){pn.k='pet';pn.txt+=' '+fill('{pet} '+pt.trick+'.',h);pn.pet='cheer';pn.pose='cheer';pn.fx=['WOOF!','MEOW!'][pt.kind==='cat'?1:0];xp+=5}
    else if(b.r){
      ro=roll(r,adv&&!P.some(function(x){return x.roll&&x.roll.adv}));need=Math.max(4,(b.dc||12)+shift);
      var bo=bonus(h,b.r);tot=ro.v+bo;ok=ro.v===20||(ro.v!==1&&tot>=need);
      pn.roll={r:b.r,d:ro.d,v:ro.v,b:bo,tot:tot,need:need,ok:ok,crit:ro.v===20,fum:ro.v===1,adv:ro.d.length>1};
      pn.res=fill(ok?b.ok:b.no,h);if(ro.v===1&&h.weak)pn.res+=' '+fill('(That\u2019s life for a hero who '+h.weak+'.)',h);pn.pose=ok?'cheer':'oops';pn.pet=ok?'cheer':'oops';if(ok)pn.fx=b.fx||'YES!';
      xp+=ok?(ro.v===20?20:10):4;
      if(b.keep&&ok)pn.keep=b.keep;
    }
    /* the choice beat: the kid decides what the hero does here, so the
       choice's own result replaces this beat's dice result */
    if(i===(ch.at||0)&&pn.roll){pn.chRoll=pn.roll;pn.chOk=pn.roll.ok;delete pn.roll;delete pn.res;delete pn.fx;pn.pose='stand';pn.pet='stand'}
    if(i===camAt&&cam){pn.cam=cam.id;pn.camTxt=fill(['Look, {c} turned up too!','And who\u2019s that? It\u2019s {c}, popping in to watch!','{c} wandered past, as if this happened every day.'][Math.floor(r()*3)],h,{c:cam.name})}
    if(b.t)pn.twist=b.t;
    P.push(pn);
    if(i===(ch.at||0)){P.push({k:'choice',sc:b.s||f.scene,w:b.w||'',q:fill(ch.q,h),a:ch.a.map(function(x){return fill(x[0],h)}),pick:-1,pose:'stand',pet:'stand',roll:pn.chRoll||null});delete pn.chRoll;delete pn.chOk}
  }
  /* a DM note from the grown-ups, for this hero, just before the end */
  if(D.note&&D.note[pid])P.push({k:'dm',sc:f.scene,txt:D.note[pid],pose:'cheer',pet:'cheer',fx:'TA-DA!'});
  var crew=heroes().filter(function(x){return x.pid!==pid}),pal=crew.length&&S.cameo&&r()<0.4?crew[Math.floor(r()*crew.length)]:null;
  P.push({k:'end',sc:f.scene,w:f.beats[f.beats.length-1].w||'',txt:fill(f.end,h)+(pal?' '+fill('{p} turned up just in time to join the celebration.',h,{p:pal.name}):''),pose:'cheer',pet:'cheer',fx:'THE END',pal:pal?pal.pid:''});
  xp+=20;
  var g=D.gift&&D.gift[pid];if(g&&g.xp)xp+=g.xp;
  var keep={name:f.keep.name,r:f.keep.r};
  return {day:day,fid:f.id,t:f.t,from:f.from,age:f.age,moral:f.moral,means:f.means,ask:f.ask,keep:keep,giftKeep:g&&g.keep?g.keep:'',
    panels:P,xp:xp,lv0:lv0,chore:cd,adv:adv,world:shift,twist:D.twist||'',ver:1};
}
/* make the tales that are due: today (after story time, or straight away on the day a hero is made) and any missed days */
function storyReady(d){var S=sets();return S.always||d.getHours()>=S.hour}
function due(pid){
  var h=hero(pid);if(!h)return [];
  var now=new Date(),S=sets(),list=DB.tales[pid]||(DB.tales[pid]=[]),last=list.length?list[list.length-1].day:'',out=[],d,k,i;
  var start=addDays(now,-(S.catchup||0)),born=parse(h.born||dkey(now));if(born>start)start=born;
  if(last){var nx=addDays(parse(last),1);if(nx>start)start=nx}
  for(i=0;i<400;i++){d=addDays(start,i);k=dkey(d);if(k>dkey(now))break;if(k===dkey(now)&&!storyReady(now)&&k!==h.born)break;out.push(k)}
  return out;
}
function finishOld(pid){
  var list=DB.tales[pid]||[],today=dkey(new Date()),i,t;
  for(i=0;i<list.length;i++){t=list[i];if(!t.done&&t.day<today)choose(pid,t.day,autoPick(hero(pid),t.day),true)}
}
/* when nobody picked, the hero picks as their compass points (gently or
   boldly), and it never pushes the compass further: an auto pick moves the
   good side only, so a missed day can't make a hero selfish or bossy */
var WENT={crit:['And the dice said it went perfectly. What a moment!'],ok:['It went well, too.','And it worked a treat.','The dice were kind: it worked.'],
  no:['It took a few tries, but it worked out in the end.','It wobbled a bit, but {hero} got there.'],fum:['{hero} tripped on the way, of course, but it still worked out.']};
function autoPick(h,day){var al=h.al||{good:0,bold:0};if(al.good<-2)return 2;if(al.bold>2)return 1;if(al.bold<-2)return 0;return hash(day||'')%2}
function update(pid){
  var h=hero(pid);if(!h)return [];
  finishOld(pid);
  var days=due(pid),made=[],i,t,list=DB.tales[pid];
  for(i=0;i<days.length;i++){t=build(pid,days[i]);if(!t)continue;t.n=list.length+1;list.push(t);made.push(t);
    if(days[i]<dkey(new Date()))choose(pid,days[i],autoPick(h,days[i]),true)}
  var S=sets();if(list.length>S.book)list.splice(0,list.length-S.book);
  save();return made;
}
function tale(pid,day){var l=DB.tales[pid]||[],i;for(i=l.length-1;i>=0;i--)if(l[i].day===day)return l[i];return null}
function today(pid){return tale(pid,dkey(new Date()))}
/* the kid's choice: fills in the choice panel, then adds XP, compass and keepsake */
function choose(pid,day,ix,auto){
  var h=hero(pid),t=tale(pid,day),i,pn,ch,a;if(!h||!t||t.done)return t;
  ch=CH.get(t.fid);a=ch.a[ix]||ch.a[0];
  for(i=0;i<t.panels.length;i++){pn=t.panels[i];if(pn.k==='choice'){pn.pick=ix;pn.auto=!!auto;pn.good=a[1];pn.bold=a[2];
    var how=pn.roll?(pn.roll.crit?WENT.crit:pn.roll.ok?WENT.ok:pn.roll.fum?WENT.fum:WENT.no):[''];
    pn.res=fill(a[3],h)+(how[0]?' '+fill(how[(t.n||0)%how.length],h):'');pn.pose=a[1]>0?'cheer':'oops';pn.pet=pn.pose;
    if(pn.roll&&pn.roll.ok)pn.fx=a[1]>0?'HOORAY!':'HMM…';break}}
  var gx=a[1]>0?15:5;t.xp+=gx;t.cx=gx;
  if(!h.al)h.al={good:0,bold:0};
  h.al.good=Math.max(-10,Math.min(10,h.al.good+a[1]));if(!auto)h.al.bold=Math.max(-10,Math.min(10,h.al.bold+a[2]));
  h.xp=(h.xp||0)+t.xp;t.lv1=level(h);
  if(!h.keeps)h.keeps=[];h.keeps.push({name:t.keep.name,r:t.keep.r,day:day});
  for(i=0;i<t.panels.length;i++)if(t.panels[i].keep)h.keeps.push({name:t.panels[i].keep.name,r:t.panels[i].keep.r,day:day});
  if(t.giftKeep)h.keeps.push({name:t.giftKeep,r:'heart',day:day});
  if(h.keeps.length>60)h.keeps.splice(0,h.keeps.length-60);
  if(t.lv1>t.lv0){var c=R.cls(h.cls),st=R.stats(h.cls,h.answers||{}),ups=Math.max(0,Math.floor((t.lv1-1)/2));st[c.main]=Math.min(20,st[c.main]+ups);h.stats=st}
  t.done=1;save();return t;
}
/* the DM panel's reroll: throw today's tale away and run it again */
function reroll(pid,day){
  var o=dm(),k=pid+'|'+day,t=tale(pid,day),h=hero(pid),l=DB.tales[pid],i;
  if(t&&t.done){h.xp=Math.max(0,(h.xp||0)-t.xp);
    var pc=null;for(i=0;i<t.panels.length;i++)if(t.panels[i].k==='choice')pc=t.panels[i];
    if(pc&&h.al&&pc.pick>-1){h.al.good-=pc.good||0;if(!pc.auto)h.al.bold-=pc.bold||0}
    h.keeps=(h.keeps||[]).filter(function(x){return x.day!==day})}
  o.rer[k]=(o.rer[k]||0)+1;dmSave(o);
  for(i=l.length-1;i>=0;i--)if(l[i].day===day){l.splice(i,1)}
  var nt=build(pid,day);if(nt){nt.n=l.length+1;l.push(nt)}save();return nt;
}

/* DM SIMULATION: run lots of pretend tales (nothing saved) to see how a
   hero is doing with the current settings: how often the dice go their
   way and how much XP a day brings. Grown-ups use it to tune difficulty. */
function simulate(pid,n){
  var h=hero(pid);if(!h)return null;n=n||100;var o=dm(),k,i,t,j,r=0,ok=0,cr=0,fu=0,xp=0,start=new Date();
  for(i=0;i<n;i++){k=dkey(addDays(start,i+1));t=build(pid,k);if(!t)continue;xp+=t.xp;
    for(j=0;j<t.panels.length;j++){var rr=t.panels[j].roll;if(rr){r++;if(rr.ok)ok++;if(rr.crit)cr++;if(rr.fum)fu++}}}
  return {n:n,rolls:r,ok:r?Math.round(ok*100/r):0,crit:cr,fum:fu,xp:Math.round(xp/n+10),days:daysTo(h)};
}
function daysTo(h){var l=level(h);if(l>=R.MAXLV)return 0;return Math.ceil((R.need(l+1)-(h.xp||0))/70)}

return {VER:VER,R:R,simulate:simulate,preview:function(pid,day){return build(pid,day)},people:people,person:person,heroes:heroes,hero:hero,makeHero:makeHero,retire:retire,level:level,bonus:bonus,
  pets:pets,pet:pet,fill:fill,sets:sets,setSet:setSet,SDEF:SDEF,dm:dm,dmSave:dmSave,TWISTS:TWISTS,fableFor:fableFor,
  update:update,today:today,tale:tale,tales:function(pid){return DB.tales[pid]||[]},choose:choose,reroll:reroll,choreDone:choreDone,
  dkey:dkey,parse:parse,addDays:addDays,storyReady:storyReady,save:save,reload:function(){DB=load()},
  exportHero:function(pid){var h=hero(pid);return h?JSON.stringify({v:VER,h:h}):''}};
})();
