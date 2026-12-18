/* =====================================================================
   DINNER BATTLE: THE GAME (heroes/battle.js)

   An auto-battler side-scroller. Our heroes and their pets march along
   and handle waves of silly enemies on their own, so it can play while
   we eat. Grown-ups and kids only tap: Cheer, Pause, Faster, Slower.

   Borrowed from the best of the genre:
     Plants vs. Zombies (2009)  the wave bar with flags, "A huge wave is
                                coming!", and waves you can read at a glance
     Super Auto Pets (2021)     set up your team, then watch it play; each
                                pet's trick fires on its own
     Castle Crashers (2008)     a side-scrolling comedy brawl with animal
                                sidekicks and slapstick knockouts
     Darkest Dungeon (2016)     front rank and back rank: who stands where
                                matters, and each class has one job

   Two halves: BattleGame (the rules, which can run with no screen, so it
   can be tested) and BattleView (the drawing). Reads the heroes from
   Hero tales but never changes them.
   ===================================================================== */
(function(){
'use strict';
var D=window.BattleData,A=window.HeroArt,R=window.HeroRules,E=window.HeroEngine;
var INK='#1b1b22',SW=2.6;
var GROUND=440,FIELD=1000;

function rnd(a,b){return a+Math.random()*(b-a)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function shuffle(a){var b=a.slice(),i,j,t;for(i=b.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=b[i];b[i]=b[j];b[j]=t}return b}
function mod(s){return Math.floor(((s||10)-10)/2)}

/* =====================================================================
   ART: the new enemies. Same ink outline as the Hero tales drawings.
   ===================================================================== */
if(A&&A.CRITTERS){
  var CR=A.CRITTERS;
  CR.gull=CR.gull||{kind:'bird',c:'#fafafa',beak:'#ffb300'};
  CR.squawker=CR.squawker||{kind:'bird',c:'#cfd8dc',beak:'#ffb300',big:.9};
  CR.megagull=CR.megagull||{kind:'bird',c:'#ffffff',beak:'#ff8f00',big:1.25,comb:0};
  CR.bigwolf=CR.bigwolf||{kind:'beast',c:'#607d8b',ears:'point',snout:1,big:1.25};
  CR.trollkid=CR.trollkid||{kind:'person',robe:'#6d4c41',skin:'#8bc34a',hair:'#33691e',tusks:1,small:.85};
  CR.trollpal=CR.trollpal||{kind:'person',robe:'#5d4037',skin:'#aed581',hat:'#3e2723',tusks:1,small:.8};
  CR.bigtroll=CR.bigtroll||{kind:'person',robe:'#4e342e',skin:'#7cb342',hair:'#1b5e20',tusks:1,big:1};
  CR.kid=CR.kid||{kind:'beast',c:'#eeeeee',ears:'point',horns:1,big:.75};
  CR.biggoat=CR.biggoat||{kind:'beast',c:'#bcaaa4',ears:'point',horns:1,beard:1,big:1.25};
}
function at(o){var k,s='';for(k in o)if(o.hasOwnProperty(k))s+=' '+k+'="'+o[k]+'"';return s}
function P(d,fill,more){return '<path d="'+d+'" fill="'+(fill||'none')+'" stroke="'+INK+'" stroke-width="'+SW+'" stroke-linejoin="round" stroke-linecap="round"'+(more||'')+'/>'}
function C(x,y,r,fill,more){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fill||'none')+'" stroke="'+INK+'" stroke-width="'+SW+'"'+(more||'')+'/>'}
function DOT(x,y,r,fill){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fill||INK)+'"/>'}
function EL(x,y,rx,ry,fill,more){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+(fill||'none')+'" stroke="'+INK+'" stroke-width="'+SW+'"'+(more||'')+'/>'}
function SVG(vb,inner){return '<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">'+inner+'</svg>'}
function face(x,y,mean){return DOT(x-7,y,3)+DOT(x+7,y,3)+DOT(x-6,y-1,1,'#fff')+DOT(x+8,y-1,1,'#fff')+(mean?P('M'+(x-12)+' '+(y-8)+' l8 3 M'+(x+12)+' '+(y-8)+' l-8 3'):'')+P('M'+(x-6)+' '+(y+8)+' Q'+x+' '+(y+13)+' '+(x+6)+' '+(y+8),null,' stroke-width="2"')}
/* a sock goblin: a stripy sock with a face, little arms and a big toe */
function sock(o){
  var c=o.col,c2=o.col2||'#fff',s='',i;
  s+=P('M22 46 Q8 52 10 60',null,' stroke-width="4"')+P('M66 46 Q82 46 84 36',null,' stroke-width="4"');
  s+=P('M30 8 H66 V62 Q66 70 72 76 Q86 86 78 96 Q70 100 46 98 Q22 96 24 82 Q28 72 30 62 Z',c);
  for(i=0;i<3;i++)s+='<path d="M31 '+(18+i*12)+' H65 V'+(23+i*12)+' H31 Z" fill="'+c2+'"/>';
  s+=P('M30 8 H66 V14 H30 Z',c2);
  if(o.toes)for(i=0;i<4;i++)s+=C(40+i*10,97,4.5,c);
  else s+=EL(56,92,10,5,c2);
  s+=face(48,60,1)+P('M38 50 l-6 -10 M58 50 l6 -10',null,' stroke-width="2"');
  if(o.crown)s+=P('M30 8 L30 -8 L39 0 L48 -12 L57 0 L66 -8 L66 8 Z','#ffca28')+DOT(48,-2,3,'#e53935');
  return SVG('0 -14 100 116',s);
}
/* a pudding or jelly slime */
function pud(o){
  var c=o.col,s='',dk=A.shade?A.shade(c,-30):c;
  if(o.dome){s+=P('M10 90 Q6 30 50 26 Q94 30 90 90 Z',c)+P('M14 46 Q24 36 32 48 Q40 36 50 46 Q60 34 68 48 Q78 36 86 46 Q80 28 50 26 Q20 28 14 46 Z','#fff8e1');
    for(var i=0;i<9;i++)s+=DOT(18+(i*37)%66,56+(i*23)%28,2.4,'#3e2723');
    s+=P('M44 26 Q36 14 46 10 Q50 20 44 26 Z','#43a047')+P('M56 26 Q64 14 54 10 Q50 20 56 26 Z','#43a047')+C(50,24,4,'#e53935')+face(50,68,1);
    return SVG('0 0 100 96',s)}
  if(o.flat){s+=P('M8 90 Q6 62 30 58 Q50 50 70 58 Q94 62 92 90 Z',c)+P('M22 64 Q30 58 38 64',null,' stroke="#fff" stroke-width="3"')+face(50,74,0);return SVG('0 20 100 76',s)}
  s+=P('M14 92 L20 40 Q50 20 80 40 L86 92 Z',c)+P('M20 40 Q50 52 80 40',null,' stroke-width="2"')+P('M26 52 v26',null,' stroke="#fff" stroke-width="4" opacity=".7"');
  s+=P('M24 40 Q50 20 76 40 Q66 26 50 26 Q34 26 24 40 Z','#fff8e1')+C(50,22,5,'#e53935')+P('M50 17 q4 -8 10 -8',null,' stroke-width="2"');
  s+=P('M14 92 h72',dk)+face(50,68,1);
  return SVG('0 0 100 96',s);
}
/* a robot vacuum */
function bot(o){
  var c=o.col,s='',sm=o.small?.8:1;
  s+=EL(50,78,40,14,'#546e7a')+EL(50,70,40,14,c)+P('M10 70 v8 M90 70 v8',null,' stroke-width="2"');
  s+='<rect x="30" y="54" width="40" height="22" rx="6" fill="#263238" stroke="'+INK+'" stroke-width="'+SW+'"/>';
  s+='<rect x="36" y="60" width="9" height="6" rx="2" fill="#69f0ae"/><rect x="55" y="60" width="9" height="6" rx="2" fill="#69f0ae"/>'+P('M42 71 h16',null,' stroke="#69f0ae" stroke-width="2"');
  s+=P('M50 54 V40',null,' stroke-width="2"')+C(50,38,4,'#ff5252');
  s+=P('M14 82 l-8 8 M20 84 l-4 10',null,' stroke-width="2"');
  return SVG(sm<1?'-12 10 124 92':'0 20 100 80',s);
}
/* the boss vacuum: tall and upright, with a bag */
function vac(o){
  var s='';
  s+=P('M30 18 Q30 8 40 8 H60 Q70 8 70 18 V70 H30 Z','#b71c1c')+P('M36 24 H64 V60 H36 Z',o.col||'#d32f2f');
  s+='<rect x="40" y="30" width="8" height="6" rx="2" fill="#ffeb3b"/><rect x="52" y="30" width="8" height="6" rx="2" fill="#ffeb3b"/>'+P('M40 28 l8 2 M60 28 l-8 2',null,' stroke-width="2"');
  s+=P('M42 48 Q50 42 58 48',null,' stroke-width="2.2"')+P('M44 52 h12',null,' stroke-width="2"');
  s+=P('M70 30 Q90 30 88 54',null,' stroke-width="4"')+P('M30 70 H70 L76 92 H24 Z','#424242')+EL(32,94,8,4,'#212121')+EL(68,94,8,4,'#212121');
  s+=P('M50 8 V-2',null,' stroke-width="3"')+'<text x="50" y="66" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="Arial">9000</text>';
  return SVG('0 -6 100 104',s);
}
/* clothes over a four-legged critter (same shape as art.js beasts) */
function overlay(id,what,col){
  var C0=(A.CRITTERS[id]||{}),big=C0.big||1,o='';
  if(what==='jumper'){o+=EL(56,63,24,13,col||'#e53935')+P('M38 58 l4 4 4 -4 4 4 4 -4 4 4 4 -4 4 4 4 -4 4 4',null,' stroke="#fff" stroke-width="2"')+P('M36 54 Q30 60 34 70',null,' stroke="#fff" stroke-width="3"')}
  if(what==='nightie'){o+=P('M32 56 Q56 46 82 56 L84 78 Q58 84 30 78 Z','#f8bbd0')+P('M30 78 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0',null,' stroke-width="2"');
    o+=P('M10 40 Q12 22 26 22 Q42 22 42 40 Q34 32 26 32 Q18 32 10 40 Z','#fff')+P('M10 40 Q6 46 10 50 M42 40 Q46 46 42 50',null,' stroke-width="2"')+DOT(26,24,3,'#f06292')}
  return '<svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet"><g transform="translate('+(50-50*big)+' '+(90-90*big)+') scale('+big+')">'+o+'</g></svg>';
}
function foeArt(a){
  if(a.t==='sock')return sock(a);
  if(a.t==='pud')return pud(a);
  if(a.t==='bot')return bot(a);
  if(a.t==='vac')return vac(a);
  var s=A.critter(a.id,'stand');
  if(a.over)s+=overlay(a.id,a.over,a.col);
  return s;
}
/* the height of a drawing on the field, in field units */
function artH(a){
  if(a.t==='critter'){var c=A.CRITTERS[a.id]||{};return c.kind==='person'?125:c.kind==='bird'?80:88}
  if(a.t==='bot')return a.small?52:62;
  return 88;
}
function artR(a){/* width / height of the drawing */
  if(a.t==='critter'){var c=A.CRITTERS[a.id]||{};return c.kind==='person'?100/130:100/90}
  if(a.t==='sock')return 100/116;if(a.t==='vac')return 100/104;if(a.t==='bot')return a.small?124/92:100/80;
  return a.flat?100/76:100/96;
}

/* =====================================================================
   THE RULES
   ===================================================================== */
var UID=0;
function unit(o){
  var u={id:++UID,side:o.side,kind:o.kind,name:o.name,x:o.x,lane:o.lane||0,home:o.home==null?o.x:o.home,
    hp:o.hp,max:o.hp,atk:o.atk,cd:o.cd,cdT:rnd(.2,o.cd),range:o.range,mv:o.mv||70,dodge:o.dodge||5,crit:o.crit||5,
    heart:o.heart||0,h:o.h,w:o.w,sp:o.sp||null,spName:o.spName||'',spEvery:o.spEvery||9,spT:rnd(2.5,(o.spEvery||9)*.8),
    stun:0,slow:0,haste:0,shield:0,buff:0,dizzy:0,gone:0,hitT:0,lunge:0,pj:o.pj||null,lines:o.lines||null,boss:!!o.boss,
    art:o.art,look:o.look||null,pet:o.pet||null,petAcc:o.petAcc||null,hero:o.hero||null,flip:!!o.flip,life:o.life||0,
    color:o.color||'#455a64',melee:o.range<150,friend:0,summons:0,
    stats:{bonks:0,friends:0,dodges:0,big:0,nap:0,cheers:0,helps:0}};
  return u;
}

function Game(cfg,view){
  this.cfg=cfg;this.v=view||null;this.units=[];this.projs=[];this.peels=[];this.t=0;this.wave=0;this.phase='start';this.phaseT=1.2;
  this.queue=[];this.spawnT=0;this.bonks=0;this.friends=0;this.snacks=0;this.dizzies=0;this.waveDizzy=0;this.waveT=0;this.cheers=0;
  this.phaseT=2.6;this.diff=cfg.diff===0?.72:cfg.diff===2?1.3:1;this.auto=cfg.diff===3;this.speed=cfg.speed||1;this.done=false;this.timeUp=false;this.realT=0;
  this.twists={};this.twistList=[];this.factionIx=0;this.lastTalk=0;this.scroll=0;this.won=false;this.retry=0;this.timerSec=cfg.minutes?cfg.minutes*60:0;
  this.rollTwists(true);this.setupParty();this.pickFaction(1);
  if(this.v)this.v.start(this);
}
var G=Game.prototype;

/* ----- the party ----- */
G.setupParty=function(){
  var cfg=this.cfg,hs=cfg.heroes,i,h,rl,st,L,lv,mel=[],rng=[],petIds={},self=this,pts=E.pets(),pk,pd,u;
  for(i=0;i<hs.length;i++){h=hs[i];rl=D.ROLES[h.cls]||D.ROLES.knight;st=h.stats||{};lv=h.practice?1:E.level(h);
    var main=R.cls(h.cls).main,al=(h.al&&h.al.good)||0;
    u=unit({side:'hero',kind:'hero',name:h.name,x:0,hp:Math.round(46+6*mod(st.tough)+3*lv),atk:7+1.3*(mod(st[main])+R.prof(lv)),
      cd:clamp(1.15-.07*mod(st.quick),.65,1.4),range:rl.role==='melee'?70:420,mv:95,dodge:6+4*Math.max(0,mod(st.wise)),
      crit:6+4*Math.max(0,mod(st.clever)),heart:mod(st.heart)+Math.min(3,Math.max(0,al/3)),h:150,w:150*132/170,sp:rl.sp,spName:rl.spName,
      spEvery:h.cls==='beastfriend'?12:rl.sp==='song'||rl.sp==='bubble'||rl.sp==='ink'?10:8,pj:rl.pj,look:h.look,hero:h,color:h.color||'#455a64'});
    u.cls=h.cls;(rl.role==='melee'?mel:rng).push(u);
    if(h.pet){petIds[h.pet]=1;this.addPet(E.pet(h.pet),h.petAcc,lv,h.name)}
  }
  if(cfg.sparePets)for(i=0;i<pts.length;i++)if(!petIds[pts[i].id])this.addPet(pts[i],null,1,'');
  /* the team that came along to help */
  var al=cfg.ally;
  if(al)for(i=0;i<al.units.length;i++)this.addAlly(al.units[i]);
  /* front rank and back rank */
  var lanes=[0,44,22,60,10,52];
  for(i=0;i<mel.length;i++){mel[i].home=330-i*34;mel[i].lane=lanes[i%6];this.units.push(mel[i])}
  for(i=0;i<rng.length;i++){rng[i].home=170-i*36;rng[i].lane=lanes[(i+mel.length)%6];this.units.push(rng[i])}
  this.place();
};
G.addPet=function(p,acc,lv,owner){
  var d=D.PETS[p.id]||D.PETS[p.kind]||D.PETS.dog,par=this.twists.pets?1.6:1;
  var u=unit({side:'hero',kind:'pet',name:p.name,x:0,hp:Math.round((30+2*lv)*par),atk:5+.5*lv,cd:.95,range:62,mv:120,dodge:p.kind==='cat'?16:10,crit:10,
    h:62*(p.size||1),w:62*(p.size||1)*100/90,sp:d.sp,spName:d.spName,spEvery:9,lines:d.lines,pet:p,petAcc:acc,flip:true});
  u.owner=owner;this.units.push(u);return u;
};
G.addAlly=function(a,life){
  var c=A.CRITTERS[a.art]||{},ht=c.kind==='person'?118:c.kind==='bird'?72:80;ht*=(c.kind==='person'?1:(c.big||1)>1.1?1.15:1);
  var u=unit({side:'hero',kind:'ally',name:a.name,x:life?-80:0,hp:Math.round(34*(a.hp||1)),atk:5*(a.atk||1),cd:1.1,range:a.role==='melee'?66:380,mv:110,dodge:8,crit:8,
    h:ht,w:ht*(c.kind==='person'?100/130:100/90),sp:a.sp,spName:'',spEvery:a.sp==='heal'?6:10,pj:a.pj||null,lines:a.lines,art:{t:'critter',id:a.art},flip:true,life:life||0});
  u.home=a.role==='melee'?280-Math.random()*60:130-Math.random()*50;u.lane=Math.round(rnd(0,60));
  if(life){this.units.push(u);if(this.v)this.v.add(u)}else this.units.push(u);
  return u;
};
G.place=function(){var i,u;for(i=0;i<this.units.length;i++){u=this.units[i];if(u.kind==='pet'&&u.home==null)u.home=0;
  if(u.kind==='pet'){var ow=null,j;for(j=0;j<this.units.length;j++)if(this.units[j].kind==='hero'&&this.units[j].name===u.owner)ow=this.units[j];
    u.home=ow?ow.home+(ow.melee?-30:50):250+Math.random()*80;u.lane=ow?Math.min(70,ow.lane+18):Math.round(rnd(10,70))}
  u.x=u.home-260}};

/* ----- enemy teams ----- */
G.pickFaction=function(first){
  var c=this.cfg.foe,F=D.FACTIONS,f;
  if(c==='turns'){f=F[first?Math.floor(Math.random()*F.length):(this.factionIx+1)%F.length];}
  else if(c==='random')f=pick(F);
  else if(c==='mixed')f=D.MIXED;
  else{f=F[0];for(var i=0;i<F.length;i++)if(F[i].id===c)f=F[i]}
  this.faction=f;for(var j=0;j<F.length;j++)if(F[j]===f)this.factionIx=j;
};
G.foeSet=function(){var f=this.faction,F=D.FACTIONS,i,out=[];
  if(f.id==='mixed'){for(i=0;i<F.length;i++)out=out.concat(F[i].foes.map(function(x){x.f=F[i];return x}).slice(0,2));return out}
  return f.foes.map(function(x){x.f=f;return x})};
G.bossSpec=function(){var f=this.faction;if(f.id==='mixed'){var b=pick(D.FACTIONS);var x=b.boss;x.f=b;return x}var y=f.boss;y.f=f;return y};

/* ----- twists ----- */
G.rollTwists=function(first){
  var m=this.cfg.twist,T=D.TWISTS,ids=[],i;
  if(m===0)return;
  if(m===4){if(first){for(i=0;i<(this.cfg.mine||[]).length;i++)ids.push(this.cfg.mine[i])}else return}
  else if(m===1||m===2){if(!first)return;var s=shuffle(T);for(i=0;i<m;i++)ids.push(s[i].id)}
  else if(m===3){var s2=shuffle(T);ids.push(s2[0].id)}
  /* giant and tiny don't mix */
  if(ids.indexOf('giant')>-1&&ids.indexOf('tiny')>-1)ids.splice(ids.indexOf('tiny'),1);
  this.twists={};this.twistList=[];
  for(i=0;i<ids.length;i++){this.twists[ids[i]]=1;for(var j=0;j<T.length;j++)if(T[j].id===ids[i])this.twistList.push(T[j])}
  if(this.v)this.v.twists(this);
};

/* ----- waves ----- */
G.power=function(){var i,u,p=0,h=0,n=0;for(i=0;i<this.units.length;i++){u=this.units[i];if(u.side!=='hero'||u.kind==='friend'||u.life)continue;
  p+=u.atk*(1+u.crit/100)/u.cd*.85;h+=u.max;n++}return {p:p,h:h,n:n}};
G.isBossWave=function(){return this.wave%5===0||this.finale};
G.makeWave=function(){
  var n=this.wave,pw=this.power(),boss=this.isBossWave(),set=this.foeSet(),i,cnt,T,hpEach,dps,q=[],sz=clamp(pw.n/6,.7,1.5),grow=Math.min(n-1,20);
  cnt=Math.round(clamp(3+n*.55,3,11)*sz);if(boss)cnt=Math.max(2,Math.round(cnt*.5));
  T=Math.min(20,9+n*.45);
  var mult=this.diff*(1+.045*grow)*(this.retry?Math.pow(.85,this.retry):1);
  hpEach=pw.p*.4*T*mult/(cnt+(boss?5:0));
  dps=pw.h*.36*(this.diff*(1+.035*grow))/(T*cnt*.6+(boss?T*2.5:0));
  var big=n%5===4||(n>3&&Math.random()<.12);this.bigWave=big&&!boss;if(this.bigWave)cnt=Math.round(cnt*1.35);
  for(i=0;i<cnt;i++){var s=set[i===0?0:Math.floor(Math.random()*set.length)];q.push(this.foeUnit(s,hpEach,dps,false))}
  if(boss){var b=this.bossSpec();q.splice(Math.min(2,q.length),0,this.foeUnit(b,hpEach*6,dps*2.6,true))}
  this.queue=q;this.spawnT=.3;this.waveT=0;this.waveDizzy=0;
};
G.foeUnit=function(s,hp,dps,boss){
  var a=s.art,ht=artH(a)*(boss?1.7:1),cd=(s.role==='ranged'?1.5:1.1)*(boss?1.15:1);
  var u=unit({side:'foe',kind:boss?'boss':'foe',name:s.name,x:FIELD+40,hp:Math.max(4,Math.round(hp*(s.hp||1))),atk:Math.max(1,dps*(s.atk||1)*cd),cd:cd,
    range:s.role==='ranged'?330:60+ (boss?30:0),mv:95*(s.mv||1)*(boss?.7:1),dodge:boss?0:4,crit:4,h:ht,w:ht*artR(a),art:a,pj:s.pj||null,boss:boss,
    sp:boss?s.sp:null,spName:s.spName||'',spEvery:7});
  u.f=s.f;u.lane=Math.round(rnd(0,66));return u;
};

/* ----- the clock ----- */
G.step=function(dt){
  if(this.done)return;
  var sp=this.speed*(this.twists.turbo?1.4:1);dt*=sp;this.t+=dt;
  if(this.timerSec&&!this.timeUp){this.realT+=dt/sp;if(this.realT>=this.timerSec){this.timeUp=true;this.say(null,D.LINES.timeUp,1)}}
  var i,u;
  this.frontX=0;for(i=0;i<this.units.length;i++){u=this.units[i];if(u.side==='hero'&&u.melee&&!u.gone&&!u.dizzy&&u.x>this.frontX)this.frontX=u.x}
  if(this.frontX<200)this.frontX=200;
  for(i=0;i<this.units.length;i++)this.tickUnit(this.units[i],dt);
  for(i=this.projs.length-1;i>=0;i--)this.tickProj(this.projs[i],dt,i);
  this.tickTwists(dt);
  /* tidy away the gone */
  for(i=this.units.length-1;i>=0;i--){u=this.units[i];if(u.gone&&u.goneT<=0){if(this.v)this.v.remove(u);this.units.splice(i,1)}}
  this.tickPhase(dt);
  if(this.v)this.v.frame(this,dt);
};
G.alive=function(u){return u&&!u.gone&&!u.dizzy};
G.foes=function(){var a=[],i,u;for(i=0;i<this.units.length;i++){u=this.units[i];if(u.side==='foe'&&!u.gone)a.push(u)}return a};
G.heroSide=function(){var a=[],i,u;for(i=0;i<this.units.length;i++){u=this.units[i];if(u.side==='hero'&&!u.gone)a.push(u)}return a};
G.nearest=function(u){var best=null,bd=1e9,i,t,d;for(i=0;i<this.units.length;i++){t=this.units[i];if(t.side===u.side||!this.alive(t))continue;
  d=Math.abs(t.x-u.x)+(t.kind==='pet'&&u.side==='foe'?25:0);if(t.x>FIELD+20)continue;if(d<bd){bd=d;best=t}}return best};

G.tickPhase=function(dt){
  var foes=this.foes(),hs=this.heroSide(),i,up=0;
  this.phaseT-=dt;
  if(this.phase==='start'){this.marching=true;if(this.phaseT<=0)this.nextWave();return}
  if(this.phase==='march'){this.marching=true;this.scroll+=dt*140;if(this.phaseT<=0)this.nextWave();return}
  if(this.phase==='fight'){
    this.marching=false;this.waveT+=dt;
    if(this.queue.length){this.spawnT-=dt;var onField=0;for(i=0;i<foes.length;i++)if(!foes[i].friend)onField++;
      if(this.spawnT<=0&&onField<(this.bigWave?9:7)){var nu=this.queue.shift();this.units.push(nu);if(this.v)this.v.add(nu);
        if(nu.boss){this.say(nu,nu.f.bossIn||'',1);this.sfx('boss')}else if(Math.random()<.35*this.jokes())this.say(nu,pick(nu.f.enter));
        this.spawnT=rnd(.5,.95)}}
    for(i=0;i<hs.length;i++)if(!hs[i].dizzy&&!hs[i].life&&hs[i].kind!=='friend')up++;
    var mine=0;for(i=0;i<hs.length;i++)if(!hs[i].life&&hs[i].kind!=='friend')mine++;
    if(mine&&!up){this.snackBreak();return}
    var left=0;for(i=0;i<foes.length;i++)if(!foes[i].friend)left++;
    if(!left&&!this.queue.length)this.waveClear();
    return;
  }
  if(this.phase==='clear'){if(this.phaseT<=0)this.afterClear();return}
  if(this.phase==='snack'){if(this.phaseT<=0){this.phase='fight';this.makeWave()}return}
};
G.nextWave=function(){
  this.wave++;this.phase='fight';
  if(this.timeUp&&!this.finale){this.finale=true}
  this.makeWave();
  if(this.v)this.v.wave(this);
  this.sfx(this.isBossWave()?'boss':'horn');
  if(this.bigWave)this.banner(D.LINES.big,'big');
  else if(this.isBossWave())this.banner('Boss wave! '+(this.queue.filter(function(x){return x.boss})[0]||{name:''}).name,'boss');
  else this.banner('Wave '+this.wave,'');
  if(Math.random()<.6*this.jokes()){var h=this.pickTalker();if(h)this.say(h,pick(D.LINES.waveIn))}
};
G.waveClear=function(){
  this.phase='clear';this.phaseT=1.6;this.retry=0;
  var i,u,hs=this.heroSide();
  for(i=0;i<hs.length;i++){u=hs[i];if(!u.dizzy)u.hp=Math.min(u.max,u.hp+u.max*.3)}
  /* auto difficulty: a little harder if it was easy, easier if it was hard */
  if(this.auto){if(this.waveDizzy>=2)this.diff=Math.max(.55,this.diff*.88);else if(this.waveDizzy===0)this.diff=Math.min(1.7,this.diff*1.07)}
  this.banner(pick(D.LINES.clear),'clear');this.sfx('clear');
  var h=this.pickTalker();if(h&&Math.random()<.5*this.jokes())this.say(h,pick(D.LINES.clear));
};
G.afterClear=function(){
  var max=this.cfg.waves;
  if(this.finale||(max&&this.wave>=max)){this.finish(true);return}
  /* a new enemy team every 5 waves when taking turns */
  if(this.wave%5===0){if(this.cfg.foe==='turns'){this.pickFaction(0);if(this.v)this.v.scene(this)}this.rollTwists(false)}
  this.phase='march';this.phaseT=2.6;
  var h=this.pickTalker();if(h&&Math.random()<.5*this.jokes())this.say(h,pick(D.LINES.march));
  if(this.v)this.v.wave(this);
};
G.snackBreak=function(){
  this.snacks++;this.retry++;this.phase='snack';this.phaseT=3;
  var i,u;
  for(i=this.units.length-1;i>=0;i--){u=this.units[i];if(u.side==='foe'){u.gone=1;u.goneT=.8;u.how='leave';if(this.v)this.v.leave(u)}}
  for(i=0;i<this.units.length;i++){u=this.units[i];if(u.side==='hero'){u.dizzy=0;u.hp=u.max;if(this.v)this.v.pose(u)}}
  this.projs.length=0;if(this.v)this.v.clearProjs();
  if(this.auto)this.diff=Math.max(.55,this.diff*.85);
  this.banner(D.LINES.snack,'snack');this.sfx('snack');
};
G.finish=function(win){
  this.done=true;this.won=win;this.phase='done';
  this.banner(D.LINES.win,'win');this.sfx('win');
  if(this.v)this.v.finish(this);
};

/* ----- one unit's moment ----- */
G.tickUnit=function(u,dt){
  if(u.gone){u.goneT-=dt;return}
  if(u.hitT>0)u.hitT-=dt;if(u.lunge>0)u.lunge-=dt;if(u.buff>0)u.buff-=dt;if(u.haste>0)u.haste-=dt;if(u.slow>0)u.slow-=dt;
  if(u.life){u.life-=dt;if(u.life<=0){u.gone=1;u.goneT=1;u.how='leave';if(this.v)this.v.leave(u);if(u.kind==='friend'&&Math.random()<.6)this.say(u,pick(D.LINES.friendBye));return}}
  if(u.dizzy){u.dizzy-=dt;u.stats.nap+=dt;if(u.dizzy<=0){u.dizzy=0;u.hp=Math.round(u.max*.5);if(this.v)this.v.pose(u);if(Math.random()<.5*this.jokes())this.say(u,pick(D.LINES.up))}return}
  if(u.stun>0){u.stun-=dt;return}
  var t,d,mv,slowF=u.slow>0?.5:1,hasteF=u.haste>0?1.5:1;
  /* marching between waves: everyone walks to their place */
  if(this.marching&&u.side==='hero'){mv=u.mv*dt;if(Math.abs(u.home-u.x)>4)u.x+=clamp(u.home-u.x,-mv,mv);return}
  t=this.nearest(u);
  if(!t){if(u.side==='hero'){mv=u.mv*dt;if(Math.abs(u.home-u.x)>4)u.x+=clamp(u.home-u.x,-mv,mv)}else{u.x-=u.mv*dt*slowF}return}
  d=Math.abs(t.x-u.x);
  var reach=u.range+(u.melee?(u.w+t.w)*.25:0);
  if(d>reach||(u.side==='foe'&&u.x>FIELD-70)){
    mv=u.mv*dt*slowF*hasteF;
    if(u.side==='hero'){var goal=t.x-reach*.9;if(!u.melee)goal=Math.min(goal,this.frontX-50);goal=Math.min(goal,FIELD-60);if(Math.abs(goal-u.x)>3){u.x+=clamp(goal-u.x,-mv,mv);u.moving=true}else u.moving=false}
    else{u.x-=mv;u.moving=true}
  }else u.moving=false;
  /* attack */
  u.cdT-=dt*hasteF*slowF;
  if(d<=reach&&u.cdT<=0){u.cdT=u.cd*rnd(.9,1.1);this.attack(u,t)}
  /* special move */
  if(u.sp){u.spT-=dt*(this.twists.pets&&u.kind==='pet'?1.6:1);if(u.spT<=0&&d<=reach+200){u.spT=u.spEvery*rnd(.85,1.15);this.special(u,t)}}
};
G.attack=function(u,t){
  if(this.twists.hiccups&&u.side==='hero'&&Math.random()<.06){this.float(u,'hic!','hic');if(this.v)this.v.hop(u);return}
  if(u.melee){u.lunge=.18;this.hit(u,t,1)}
  else this.shoot(u,t,u.pj||'ball',1);
  if(u.side==='hero'&&Math.random()<.05*this.jokes()&&u.kind==='hero')this.say(u,pick(D.LINES.hit));
  else if(u.lines&&Math.random()<.04*this.jokes())this.say(u,pick(u.lines));
  this.sfx(u.melee?'hit':'throw');
};
G.shoot=function(u,t,kind,mult,extra){
  var p={x:u.x+(u.side==='hero'?u.w*.3:-u.w*.3),y:GROUND+u.lane-u.h*.6,t:t,from:u,kind:kind,mult:mult,sp:700,extra:extra||null};
  this.projs.push(p);if(this.v)this.v.addProj(p);
};
G.tickProj=function(p,dt,i){
  var t=p.t,tx=t.x,ty=GROUND+t.lane-t.h*.5,dx=tx-p.x,dy=ty-p.y,d=Math.sqrt(dx*dx+dy*dy),m=p.sp*dt;
  if(d<=m||t.gone){if(!t.gone)this.hit(p.from,t,p.mult,p.extra);this.projs.splice(i,1);if(this.v)this.v.removeProj(p);return}
  p.x+=dx/d*m;p.y+=dy/d*m;
};
G.hit=function(a,t,mult,extra){
  if(!t||t.gone||t.dizzy||(a&&a.side===t.side))return;
  var dodge=t.stun>0?0:t.dodge+(this.twists.tiny?4:0);
  if(Math.random()*100<dodge){t.stats.dodges++;this.float(t,'Missed me!','dodge');return}
  var dmg=a.atk*mult*rnd(.85,1.15)*(a.buff>0?1.6:1),cr=Math.random()*100<a.crit||(extra&&extra.crit);
  if(cr)dmg*=extra&&extra.crit?2.5:2;
  if(t.shield>0){var s=Math.min(t.shield,dmg);t.shield-=s;dmg-=s;if(dmg<1){this.float(t,'Blocked!','dodge');if(this.v)this.v.pose(t);return}}
  dmg=Math.max(1,Math.round(dmg));t.hp-=dmg;t.hitT=.22;
  if(a.stats&&dmg>a.stats.big)a.stats.big=dmg;
  this.float(t,cr?dmg+' CRIT!':''+dmg,cr?'crit':(t.side==='hero'?'ouch':'dmg'));
  if(this.twists.squeaky&&t.side==='foe')this.sfx('squeak');
  if(extra&&extra.stun)t.stun=Math.max(t.stun,extra.stun);
  if(extra&&extra.push){t.x+=t.side==='foe'?extra.push:-extra.push}
  if(t.hp<=0)this.down(t,a);
};
G.down=function(t,a){
  if(t.side==='hero'){
    if(t.kind==='friend'||t.life){t.gone=1;t.goneT=1;t.how='leave';if(this.v)this.v.leave(t);this.say(t,pick(D.LINES.friendBye));return}
    t.dizzy=4.5;t.hp=0;this.dizzies++;this.waveDizzy++;t.shield=0;if(this.v)this.v.pose(t);this.sfx('dizzy');
    if(Math.random()<.6*this.jokes())this.say(t,pick(D.LINES.dizzy));
    return;
  }
  /* an enemy: befriend it, or bonk it home */
  var ch=0,hs=this.heroSide(),i,hb=0,n=0;
  if(this.cfg.friends){for(i=0;i<hs.length;i++)if(hs[i].kind==='hero'){hb+=hs[i].heart;n++}
    ch=8+(n?hb/n:0)*4+(a&&a.cls==='beastfriend'?10:0)+(a&&a.kind==='pet'&&a.pet&&a.pet.id==='buck'?10:0);
    if(t.boss)ch=Math.max(ch,30)}
  if(Math.random()*100<ch){this.befriend(t,a);return}
  t.gone=1;t.goneT=this.twists.moon?2:1;t.how='bonk';this.bonks++;if(a&&a.stats)a.stats.bonks++;
  if(this.v)this.v.bonk(t,this.twists.moon);
  this.sfx('bonk');
  if(Math.random()<(t.boss?1:.3*this.jokes())&&t.f)this.say(t,pick(t.f.bonk),t.boss);
};
G.befriend=function(t,a){
  this.friends++;if(a&&a.stats)a.stats.friends++;
  if(t.boss){t.gone=1;t.goneT=1.4;t.how='leave';if(this.v)this.v.befriend(t);this.banner(D.LINES.bossFriend,'friend');this.sfx('friend');this.say(t,pick(t.f.friend),1);return}
  t.side='hero';t.kind='friend';t.friend=1;t.hp=Math.round(t.max*.6);t.max=t.hp;t.atk*=.8;t.life=8;t.stun=0;t.flip=true;
  if(this.v)this.v.befriend(t);this.sfx('friend');
  if(t.f&&Math.random()<.8)this.say(t,pick(t.f.friend));
  else if(a&&a.side==='hero')this.say(a,pick(D.LINES.friendMade));
};

/* ----- special moves ----- */
G.special=function(u,t){
  var self=this,foes=this.foes().filter(function(f){return self.alive(f)&&f.x<FIELD}),hs=this.heroSide().filter(function(h){return self.alive(h)}),i,x;
  if(u.spName&&u.side==='hero')this.float(u,u.spName,'sp');
  if(u.kind==='hero'&&Math.random()<.35*this.jokes())this.say(u,pick(D.LINES.special));
  else if(u.lines&&Math.random()<.5*this.jokes())this.say(u,pick(u.lines));
  this.sfx('special');
  switch(u.sp){
    case 'bash':u.lunge=.3;this.hit(u,t,1.8,{stun:1.5});break;
    case 'volley':for(i=0;i<3&&foes.length;i++)this.shoot(u,pick(foes),'plane',.8);break;
    case 'splash':for(i=0;i<foes.length;i++)if(Math.abs(foes[i].x-t.x)<220)this.shoot(u,foes[i],'spark',.7);if(this.v)this.v.boom(t,'#ce93d8');break;
    case 'song':for(i=0;i<hs.length;i++){hs[i].hp=Math.min(hs[i].max,hs[i].hp+hs[i].max*.2);hs[i].haste=4}if(this.v)this.v.notes(u);break;
    case 'banana':this.hit(u,t,.6,{stun:2.5});this.float(t,'Whoops!','sp');if(this.v)this.v.slip(t);break;
    case 'call':var al=pick(D.ALLIES[3].units);this.addAlly(al,8).stats.helps++;break;
    case 'catapult':this.shoot(u,t,'cog',3);break;
    case 'ink':for(i=0;i<foes.length;i++)foes[i].slow=4;if(this.v)this.v.boom(t,'#263238');break;
    case 'bubble':for(i=0;i<hs.length;i++){hs[i].shield=Math.max(hs[i].shield,14);if(this.v)this.v.pose(hs[i])}break;
    case 'woggle':for(i=0;i<foes.length;i++)if(Math.abs(foes[i].x-u.x)<420){foes[i].stun=Math.max(foes[i].stun,1.3);this.float(foes[i],'Eek!','sp')}if(this.v)this.v.boom(u,'#ffca28');break;
    case 'squeeze':if(foes.length){x=foes[0];for(i=0;i<foes.length;i++)if(foes[i].x>x.x)x=foes[i];u.x=Math.min(FIELD-50,x.x+30);this.hit(u,x,2)}break;
    case 'blink':t.stun=Math.max(t.stun,3);this.float(t,'So calm...','sp');if(!t.boss&&this.cfg.friends&&Math.random()<.2&&t.side==='foe'){t.hp=0;this.befriend(t,u)}break;
    case 'pounce':this.hit(u,t,1,{crit:1});break;
    case 'zoomies':u.haste=4;break;
    case 'kick':this.hit(u,t,1.6,{push:120,stun:.6});break;
    case 'band':for(i=0;i<foes.length;i++){foes[i].stun=Math.max(foes[i].stun,1)}this.float(u,'Band practice!','sp');if(this.v)this.v.notes(u);break;
    case 'crow':for(i=0;i<foes.length;i++)if(Math.abs(foes[i].x-t.x)<200)foes[i].stun=Math.max(foes[i].stun,.8);if(this.v)this.v.notes(u);break;
    case 'butt':this.hit(u,t,1.5,{push:90});break;
    case 'shoes':for(i=0;i<2&&foes.length;i++)this.shoot(u,pick(foes),'shoe',.9);break;
    case 'heal':x=null;for(i=0;i<hs.length;i++)if(!x||hs[i].hp/hs[i].max<x.hp/x.max)x=hs[i];if(x){x.hp=Math.min(x.max,x.hp+x.max*.3);this.float(x,'+cheer','heal')}break;
    case 'steady':u.shield=Math.max(u.shield,20);break;
    case 'trick':t.stun=Math.max(t.stun,1.5);this.float(t,'Huh?','sp');break;
    /* the bosses */
    case 'stomp':this.banner(u.spName,'bosssp');if(this.v)this.v.shake();for(i=0;i<hs.length;i++)if(Math.abs(hs[i].x-u.x)<320)this.hit(u,hs[i],.7);break;
    case 'gust':this.banner(u.spName,'bosssp');for(i=0;i<hs.length;i++){hs[i].x-=90;hs[i].stun=Math.max(hs[i].stun,.6)}break;
    case 'huff':this.banner(u.spName,'bosssp');for(i=0;i<hs.length;i++){hs[i].x-=110;if(Math.abs(hs[i].x-u.x)<300)this.hit(u,hs[i],.5)}break;
    case 'suck':this.banner(u.spName,'bosssp');for(i=0;i<hs.length;i++){hs[i].x+=60;hs[i].buff=0;hs[i].shield=0;if(this.v)this.v.pose(hs[i])}this.float(u,'Slurp!','sp');break;
    case 'summon':if(u.summons<2){u.summons++;this.banner(u.spName,'bosssp');var set=this.foeSet();for(i=0;i<2;i++){var s=set[i%set.length],m=this.foeUnit(s,u.max/12,u.atk/6,false);m.x=u.x+40;this.units.push(m);if(this.v)this.v.add(m)}}else this.hit(u,t,1.2);break;
  }
};

/* ----- twists that tick ----- */
G.tickTwists=function(dt){
  var tw=this.twists,i,u,hs,fs;
  if(this.phase!=='fight')return;
  if(tw.banana){this.peelT=(this.peelT||4)-dt;if(this.peelT<=0&&this.peels.length<3){this.peelT=rnd(4,8);var pe={x:rnd(260,800),lane:Math.round(rnd(0,60))};this.peels.push(pe);if(this.v)this.v.addPeel(pe)}
    for(i=this.peels.length-1;i>=0;i--){var pl=this.peels[i];for(var j=0;j<this.units.length;j++){u=this.units[j];if(!u.gone&&!u.dizzy&&u.moving&&Math.abs(u.x-pl.x)<20){u.stun=1.2;this.float(u,'Whoops!','sp');if(this.v){this.v.slip(u);this.v.removePeel(pl)}this.peels.splice(i,1);this.sfx('slip');break}}}}
  if(tw.pudding){this.pudT=(this.pudT||6)-dt;if(this.pudT<=0){this.pudT=rnd(6,10);hs=this.heroSide().filter(function(h){return !h.dizzy});if(hs.length){u=pick(hs);u.hp=Math.min(u.max,u.hp+u.max*.25);this.float(u,'Pudding!','heal');if(this.v)this.v.drop(u)}}}
  if(tw.sleepy){this.napT=(this.napT||3)-dt;if(this.napT<=0){this.napT=rnd(3,6);fs=this.foes().filter(function(f){return !f.boss&&!f.friend&&f.x<FIELD});if(fs.length){u=pick(fs);u.stun=2.2;this.float(u,'Zzz','zzz')}}}
  if(tw.hiccups){this.hicT=(this.hicT||2)-dt;if(this.hicT<=0){this.hicT=rnd(1.5,3.5);hs=this.heroSide().filter(function(h){return !h.dizzy});if(hs.length){u=pick(hs);this.float(u,'hic!','hic');if(this.v)this.v.hop(u);this.sfx('hic')}}}
};

/* ----- talking, cheering ----- */
G.jokes=function(){return [.4,1,1.7][this.cfg.jokes==null?1:this.cfg.jokes]};
G.pickTalker=function(){var hs=this.heroSide().filter(function(h){return !h.dizzy&&(h.kind==='hero'||h.kind==='pet')});return hs.length?pick(hs):null};
G.say=function(u,txt,force){if(!txt)return;if(!force&&this.t-this.lastTalk<1.3)return;this.lastTalk=this.t;if(this.v)this.v.say(u,txt)};
G.float=function(u,txt,cls){if(this.v)this.v.float(u,txt,cls)};
G.banner=function(txt,cls){if(this.v)this.v.banner(txt,cls)};
G.sfx=function(n){if(this.v)this.v.sfx(n)};
G.cheer=function(u){if(!u||u.gone||u.cheerT>this.t)return false;u.cheerT=this.t+12;u.buff=5;u.stats.cheers++;this.cheers++;
  if(u.dizzy){u.dizzy=.01}u.hp=Math.min(u.max,u.hp+u.max*.15);this.say(u,pick(D.LINES.cheer),1);this.float(u,'Cheered!','sp');this.sfx('cheer');if(this.v)this.v.cheer(u);return true};

/* ----- the end: awards ----- */
G.awards=function(){
  var hs=this.units.concat(this.gonePals||[]).filter(function(u){return u.side==='hero'&&(u.kind==='hero'||u.kind==='pet')}),out=[],self=this;
  function top(key,min){var b=null,i;for(i=0;i<hs.length;i++)if(hs[i].stats[key]>=(min||1)&&(!b||hs[i].stats[key]>b.stats[key]))b=hs[i];return b}
  var a;
  if((a=top('bonks')))out.push({t:'Bonk champion',w:a.name,why:a.stats.bonks+' bonks'});
  if((a=top('friends')))out.push({t:'Friend magnet',w:a.name,why:a.stats.friends+' new '+(a.stats.friends===1?'friend':'friends')});
  if((a=top('big',10)))out.push({t:'Biggest bonk',w:a.name,why:a.stats.big+' in one go'});
  if((a=top('dodges',2)))out.push({t:'Too quick to catch',w:a.name,why:a.stats.dodges+' dodges'});
  if((a=top('nap',2)))out.push({t:'Comfiest nap',w:a.name,why:Math.round(a.stats.nap)+' seconds seeing stars'});
  var pets=hs.filter(function(u){return u.kind==='pet'}),bp=null,i;for(i=0;i<pets.length;i++)if(!bp||pets[i].stats.bonks>bp.stats.bonks)bp=pets[i];
  if(bp&&bp.stats.bonks)out.push({t:'Pet of the match',w:bp.name,why:bp.stats.bonks+' bonks'});
  if((a=top('cheers')))out.push({t:'Loudest fans',w:a.name,why:'cheered '+a.stats.cheers+(a.stats.cheers===1?' time':' times')});
  return out;
};

window.BattleGame={Game:Game,unit:unit,GROUND:GROUND,FIELD:FIELD,foeArt:foeArt,artH:artH,artR:artR};

/* =====================================================================
   THE VIEW: draws the game into the stage. Plain divs moved with
   transforms (light on old screens). The field is 1000 units wide.
   ===================================================================== */
function View(stage,opts){
  this.st=stage;this.o=opts||{};this.els={};this.pjs=[];this.d=document;
  this.field=stage.querySelector('.field');this.bgs=stage.querySelector('.bgs');this.hud=opts.hud||{};this.ac=null;
  this.measure();
}
var V=View.prototype;
V.measure=function(){this.W=this.st.offsetWidth||1000;this.sc=this.W/FIELD};
V.start=function(g){this.g=g;this.field.innerHTML='';this.els={};this.measure();this.scene(g);var i;for(i=0;i<g.units.length;i++)this.add(g.units[i]);this.twists(g);this.wave(g)};
V.scene=function(g){var s=A.scene(this.o.scene&&this.o.scene!=='match'?this.o.scene:g.faction.scene||'meadow');this.bgs.innerHTML='<div class="bgc">'+s+'</div><div class="bgc mir">'+s+'</div><div class="bgc">'+s+'</div>';var sv=this.bgs.getElementsByTagName('svg'),i;for(i=0;i<sv.length;i++)sv[i].setAttribute('preserveAspectRatio','none')};
V.art=function(u){
  if(u.kind==='hero')return A.hero(u.look||{},u.dizzy?'oops':u.cheerPose?'cheer':'walk');
  if(u.kind==='pet')return A.pet(u.pet,u.dizzy?'oops':'stand',u.petAcc);
  if(u.art&&u.art.t)return foeArt(u.art);
  return A.critter('mouse','stand');
};
V.add=function(u){
  var el=this.d.createElement('div'),tw=this.g&&this.g.twists||{};
  el.className='u '+u.side+' k-'+u.kind;
  var k=tw.giant?1.25:tw.tiny?.72:1;u.vs=k;
  el.innerHTML='<div class="hpb"><i></i></div><div class="bd'+(u.flip?' flip':'')+'"><div class="art">'+this.art(u)+'</div></div>';
  el.style.width=Math.round(u.w*k*this.sc)+'px';el.style.height=Math.round(u.h*k*this.sc)+'px';
  this.field.appendChild(el);this.els[u.id]={el:el,bd:el.childNodes[1],hp:el.firstChild.firstChild,lastHp:-1,cls:''};
  this.put(u);
};
V.pose=function(u){var e=this.els[u.id];if(!e)return;e.bd.firstChild.innerHTML=this.art(u);
  e.el.className=e.el.className.replace(/ (dz|sh)\b/g,'')+(u.dizzy?' dz':'')+(u.shield>0?' sh':'')};
V.put=function(u){
  var e=this.els[u.id];if(!e)return;var sc=this.sc,k=u.vs||1,w=u.w*k*sc,h=u.h*k*sc,x=(u.x)*sc-w/2,y=(GROUND+u.lane)*sc-h;
  if(u.lunge>0)x+=(u.side==='hero'?1:-1)*10*sc;
  var tr='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
  e.el.style.webkitTransform=tr;e.el.style.transform=tr;e.el.style.zIndex=10+u.lane;
  var p=u.max?Math.max(0,u.hp/u.max):0;if(Math.abs(p-e.lastHp)>.01){e.lastHp=p;e.hp.style.width=Math.round(p*100)+'%'}
  var c=(u.moving||(this.g.marching&&u.side==='hero'))&&!u.stun?' mv':'';if(u.hitT>0)c+=' hit';if(u.stun>0&&!u.dizzy)c+=' stn';if(u.buff>0)c+=' buf';
  if(c!==e.cls){e.cls=c;e.bd.className='bd'+(u.flip?' flip':'')+c}
};
V.frame=function(g,dt){
  var i;this.frames=(this.frames||0)+1;
  if(this.o.light&&(this.frames%2))return;
  for(i=0;i<g.units.length;i++)if(!g.units[i].gone)this.put(g.units[i]);
  for(i=0;i<this.pjs.length;i++){var p=this.pjs[i],tr='translate3d('+(p.x*this.sc).toFixed(1)+'px,'+(p.y*this.sc).toFixed(1)+'px,0)';p.el.style.webkitTransform=tr;p.el.style.transform=tr}
  if(g.marching){var off=-((g.scroll*this.sc)%(this.W*2));var t2='translate3d('+off.toFixed(1)+'px,0,0)';this.bgs.style.webkitTransform=t2;this.bgs.style.transform=t2}
  if(this.hud.frame)this.hud.frame(g);
};
V.remove=function(u){var e=this.els[u.id];if(e&&e.el.parentNode)e.el.parentNode.removeChild(e.el);delete this.els[u.id]};
V.anim=function(u,cls){var e=this.els[u.id];if(!e)return;var a=e.el;a.className=a.className.replace(/ (fly|moonfly|bye|heart)\b/g,'')+' '+cls};
V.bonk=function(u,moon){this.burst(u,pick(['BONK!','BOING!','POW!','KER-SPLAT!','WHAM!','THWACK!']));this.anim(u,moon?'moonfly':'fly')};
V.leave=function(u){this.anim(u,'bye')};
V.befriend=function(u){var e=this.els[u.id];if(!e)return;e.el.className=e.el.className.replace(/\bfoe\b/,'hero')+' pal';this.burst(u,'FRIENDS!','#f8bbd0');this.hearts(u);if(u.boss)this.anim(u,'bye')};
V.burst=function(u,word,col){var b=this.d.createElement('div');b.className='bst';b.innerHTML=A.burst(word,col||pick(['#ffeb3b','#ffca28','#80deea','#ffab91']));
  var sc=this.sc;b.style.left=Math.round(u.x*sc)+'px';b.style.top=Math.round((GROUND+u.lane-u.h*.8)*sc)+'px';b.style.width=Math.round(150*sc)+'px';b.style.height=Math.round(90*sc)+'px';
  this.field.appendChild(b);setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},900)};
V.hearts=function(u){var i;for(i=0;i<3;i++)this.floatAt(u.x+(i-1)*22,GROUND+u.lane-u.h,'&#9829;','hrt',i*120)};
V.notes=function(u){var i;for(i=0;i<3;i++)this.floatAt(u.x+(i-1)*26,GROUND+u.lane-u.h,'&#9835;','nte',i*140)};
V.boom=function(u,col){var b=this.d.createElement('div');b.className='boom';b.style.borderColor=col;var sc=this.sc;b.style.left=Math.round(u.x*sc)+'px';b.style.top=Math.round((GROUND+u.lane-u.h*.4)*sc)+'px';
  this.field.appendChild(b);setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},650)};
V.slip=function(u){var e=this.els[u.id];if(e){var b=e.bd;b.className+=' slp';setTimeout(function(){b.className=b.className.replace(' slp','')},900)}};
V.hop=function(u){var e=this.els[u.id];if(e){var b=e.el;b.className+=' hop';setTimeout(function(){b.className=b.className.replace(' hop','')},450)}};
V.cheer=function(u){var e=this.els[u.id],self=this;if(!e)return;u.cheerPose=1;this.pose(u);this.burst(u,'YAY!','#c5e1a5');setTimeout(function(){u.cheerPose=0;self.pose(u)},1200)};
V.drop=function(u){this.floatAt(u.x,GROUND+u.lane-u.h-30,'<span class="pd"></span>','drp',0)};
V.shake=function(){var s=this.st;s.className=s.className.replace(' shk','')+' shk';setTimeout(function(){s.className=s.className.replace(' shk','')},500)};
V.floatAt=function(x,y,html,cls,delay){var f=this.d.createElement('div'),sc=this.sc,fl=this.field;f.className='ft '+(cls||'');f.innerHTML=html;f.style.left=Math.round(x*sc)+'px';f.style.top=Math.round(y*sc)+'px';
  if(this.fts>14)return;this.fts=(this.fts||0)+1;var self=this;
  setTimeout(function(){fl.appendChild(f)},delay||0);setTimeout(function(){if(f.parentNode)f.parentNode.removeChild(f);self.fts--},(delay||0)+1000)};
V.float=function(u,txt,cls){if(this.o.light&&cls==='dmg'&&Math.random()<.5)return;this.floatAt(u.x+rnd(-12,12),GROUND+u.lane-u.h*(u.vs||1)-6,txt,cls,0)};
V.say=function(u,txt){
  var b=this.d.createElement('div'),sc=this.sc;b.className='say'+(u?'':' mid');b.innerHTML=txt;
  if(u){var x=clamp(u.x,90,FIELD-90);b.style.left=Math.round(x*sc)+'px';b.style.top=Math.round((GROUND+u.lane-u.h*(u.vs||1)-14)*sc)+'px';if(u.side==='foe')b.className+=' foe'}
  if(this.lastSay&&this.lastSay.parentNode)this.lastSay.parentNode.removeChild(this.lastSay);this.lastSay=b;
  this.field.appendChild(b);setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},2300/Math.max(1,(this.g&&this.g.speed)||1)+400)};
V.banner=function(txt,cls){var b=this.hud.banner;if(!b)return;b.className='ban '+(cls||'');b.innerHTML='<span>'+txt+'</span>';b.hidden=false;clearTimeout(this.banT);
  if(cls!=='win')this.banT=setTimeout(function(){b.hidden=true},cls==='snack'?2800:1700)};
V.addProj=function(p){var el=this.d.createElement('div');el.className='pj pj-'+p.kind;el.innerHTML=p.kind==='note'?'&#9834;':p.kind==='beep'?'BEEP':'';
  var s=Math.round(22*this.sc);if(p.kind!=='beep'&&p.kind!=='note'){el.style.width=s+'px';el.style.height=s+'px'}else el.style.fontSize=Math.round(26*this.sc)+'px';
  this.field.appendChild(el);p.el=el;this.pjs.push(p)};
V.removeProj=function(p){var i=this.pjs.indexOf(p);if(i>-1)this.pjs.splice(i,1);if(p.el&&p.el.parentNode)p.el.parentNode.removeChild(p.el)};
V.clearProjs=function(){while(this.pjs.length)this.removeProj(this.pjs[0])};
V.addPeel=function(pe){var el=this.d.createElement('div'),sc=this.sc;el.className='peel';el.style.left=Math.round((pe.x-14)*sc)+'px';el.style.top=Math.round((GROUND+pe.lane-12)*sc)+'px';el.style.width=Math.round(32*sc)+'px';el.style.height=Math.round(16*sc)+'px';this.field.appendChild(el);pe.el=el};
V.removePeel=function(pe){if(pe.el&&pe.el.parentNode)pe.el.parentNode.removeChild(pe.el)};
V.twists=function(g){if(this.hud.twists)this.hud.twists(g)};
V.wave=function(g){if(this.hud.wave)this.hud.wave(g)};
V.finish=function(g){var i,u;for(i=0;i<g.units.length;i++){u=g.units[i];if(u.side==='hero'&&!u.gone){u.dizzy=0;u.cheerPose=1;this.pose(u);var e=this.els[u.id];if(e)e.el.className+=' hop'}}if(this.hud.finish)this.hud.finish(g)};

/* ----- sounds: tiny made-up tones, no files ----- */
V.tone=function(f,t,len,type,vol,to){if(!this.o.sound)return;try{this.ac=this.ac||new (window.AudioContext||window.webkitAudioContext)();var ac=this.ac,o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+(t||0);
  o.type=type||'square';o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+(len||.15));g.gain.setValueAtTime((vol||.05)*(this.o.vol==null?1:this.o.vol),n);g.gain.exponentialRampToValueAtTime(.0001,n+(len||.15));
  o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+(len||.15)+.02)}catch(e){}};
V.sfx=function(n){
  var now=Date.now();if(n==='hit'||n==='throw'){if(now-(this.lastHitS||0)<140)return;this.lastHitS=now}
  switch(n){
    case 'hit':this.tone(140,0,.07,'triangle',.07);break;
    case 'throw':this.tone(600,0,.06,'sine',.03,900);break;
    case 'bonk':this.tone(220,0,.25,'square',.05,880);break;
    case 'squeak':this.tone(1400,0,.12,'square',.03,2200);break;
    case 'special':this.tone(523,0,.08);this.tone(784,.08,.12);break;
    case 'horn':this.tone(392,0,.18,'sawtooth',.04);this.tone(523,.18,.3,'sawtooth',.04);break;
    case 'boss':this.tone(110,0,.5,'sawtooth',.06);this.tone(98,.45,.6,'sawtooth',.06);break;
    case 'clear':this.tone(523,0,.1);this.tone(659,.1,.1);this.tone(784,.2,.22);break;
    case 'dizzy':this.tone(660,0,.3,'triangle',.05,220);break;
    case 'friend':this.tone(784,0,.12,'sine',.06);this.tone(1047,.12,.25,'sine',.06);break;
    case 'cheer':this.tone(659,0,.08);this.tone(880,.08,.08);this.tone(1175,.16,.18);break;
    case 'slip':this.tone(900,0,.3,'sine',.05,200);break;
    case 'hic':this.tone(1200,0,.05,'square',.03);break;
    case 'snack':this.tone(330,0,.2,'triangle',.05);this.tone(262,.2,.3,'triangle',.05);break;
    case 'win':var i;for(i=0;i<6;i++)this.tone(440*Math.pow(1.26,i),i*.1,.16,'square',.05);break;
  }
};
window.BattleView=View;
})();
