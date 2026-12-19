/* =====================================================================
   HERO TALES: DRAWINGS (heroes/art.js)

   Everything here is drawn in code (SVG), comic style with thick dark
   outlines. No pictures are loaded, and nothing is copied from anyone.

   HeroArt.hero(look, pose)   the hero, from the builder's choices
   HeroArt.pet(pet, pose)     a sidekick (dog or cat) from home-defaults.js
   HeroArt.critter(id, pose)  everyone else in the tales (CRITTERS below)
   HeroArt.scene(id)          a background (SCENES below)
   HeroArt.burst(word, col)   a comic sound-word starburst
   HeroArt.d20(n)             a twenty-sided die showing n
   pose: 'stand', 'cheer', 'oops', 'walk'

   To add a look option: add it to the lists in OPTIONS and a drawing in
   the matching part below. Saved heroes with an unknown option just draw
   the first one.
   ===================================================================== */
window.HeroArt=(function(){
var INK='#1b1b22',SW=2.6;
var OPTIONS={
  hair:[['short','Short'],['spiky','Spiky'],['long','Long'],['curly','Curly'],['pony','Ponytail'],['bun','Bun'],['braids','Braids'],['mohawk','Mohawk'],['buzz','Buzz cut']],
  eyes:[['dots','Bright'],['happy','Happy'],['wide','Wide awake'],['wink','Winking'],['cool','Cool']],
  mouth:[['smile','Smile'],['grin','Big grin'],['open','Ta-da!'],['smirk','Smirk']],
  hat:[['none','No hat'],['helmet','Knight\u2019s helmet'],['hood','Ranger\u2019s hood'],['pointy','Wizard\u2019s hat'],['feather','Feather cap'],['mask','Trickster\u2019s mask'],['leaves','Leaf crown'],['goggles','Goggles'],['beret','Artist\u2019s beret'],['crown','Crown'],['horns','Viking horns'],['band','Headband']],
  thing:[['none','Nothing'],['shield','Shield'],['map','Map'],['staff','Magic staff'],['lute','Lute'],['rope','Rope'],['acorn','Magic acorn'],['spanner','Spanner'],['brush','Giant paintbrush'],['lantern','Lantern'],['sword','Wooden sword'],['book','Spell book'],['compass','Compass']],
  emblem:[['star','Star'],['bolt','Lightning'],['heart','Heart'],['leaf','Leaf'],['moon','Moon'],['paw','Paw'],['compassrose','Compass'],['flame','Flame'],['none','None']],
  extra:[['none','Nothing extra'],['glasses','Glasses'],['freckles','Freckles'],['blush','Rosy cheeks'],['scar','Battle scar'],['patch','Eye patch']]
};
var OUTFIT=['#c62828','#ef6c00','#f9a825','#2e7d32','#00838f','#1565c0','#4527a0','#ad1457','#37474f','#6d4c41','#eceff1','#212121'];

function g(inner,attr){return '<g'+(attr?' '+attr:'')+'>'+inner+'</g>'}
/* style attributes: the defaults give way to anything named in extra
   (a browser keeps only the first copy of an attribute, so no doubles) */
function st(fill,extra,more){extra=extra||'';var o='';
  if(!/(^|\s)fill=/.test(extra))o+=' fill="'+(fill||'none')+'"';
  if(!/(^|\s)stroke=/.test(extra))o+=' stroke="'+INK+'"';
  if(!/stroke-width=/.test(extra))o+=' stroke-width="'+SW+'"';
  return o+(more||'')+extra}
function p(d,fill,extra){return '<path d="'+d+'"'+st(fill,extra,(/stroke-linejoin=/.test(extra||'')?'':' stroke-linejoin="round"')+(/stroke-linecap=/.test(extra||'')?'':' stroke-linecap="round"'))+'/>'}
function c(x,y,r,fill,extra){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+st(fill,extra)+'/>'}
function e(x,y,rx,ry,fill,extra){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+st(fill,extra)+'/>'}
function dot(x,y,r,fill){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(fill||INK)+'"/>'}
function svg(vb,inner,cls){return '<svg class="'+(cls||'')+'" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax meet">'+inner+'</svg>'}
function shade(hex,amt){var n=parseInt(hex.slice(1),16),r=(n>>16)+amt,gg=((n>>8)&255)+amt,b=(n&255)+amt;function cl(v){return v<0?0:v>255?255:v}return '#'+((1<<24)+(cl(r)<<16)+(cl(gg)<<8)+cl(b)).toString(16).slice(1)}

/* ---------- THE HERO (viewBox 0 0 120 160, feet at 156) ---------- */
function hairBack(st,col){
  if(st==='long')return p('M33 46 Q30 92 40 100 L80 100 Q90 92 87 46 Z',col);
  if(st==='pony')return p('M80 40 Q102 50 96 88 Q90 70 82 60 Z',col);
  if(st==='braids')return p('M34 52 Q28 80 34 96',col,' stroke-width="7"')+p('M86 52 Q92 80 86 96',col,' stroke-width="7"')+dot(34,98,4,col)+dot(86,98,4,col);
  if(st==='bun')return c(60,14,11,col);
  if(st==='curly')return c(36,44,10,col)+c(84,44,10,col)+c(40,62,9,col)+c(80,62,9,col);
  return '';
}
function hairFront(st,col){
  switch(st){
    case 'spiky':return p('M34 44 L36 22 L44 34 L50 14 L58 30 L66 12 L72 30 L80 18 L82 34 L88 28 L86 46 Q60 34 34 44 Z',col);
    case 'long':case 'braids':return p('M34 48 Q34 20 60 18 Q86 20 86 48 Q74 34 60 32 Q46 34 34 48 Z',col);
    case 'curly':return c(42,28,10,col)+c(54,22,10,col)+c(67,22,10,col)+c(79,29,10,col)+c(36,38,8,col)+c(85,39,8,col);
    case 'pony':case 'bun':return p('M34 44 Q36 20 60 18 Q84 20 86 44 Q72 30 58 34 Q46 36 34 44 Z',col);
    case 'mohawk':return p('M52 34 Q50 10 60 4 Q70 10 68 34 Z',col);
    case 'buzz':return p('M36 40 Q38 22 60 20 Q82 22 84 40 Q60 30 36 40 Z',col,' opacity=".85"');
    default:return p('M34 44 Q34 20 60 18 Q86 20 86 44 Q80 32 66 34 Q60 28 52 34 Q40 32 34 44 Z',col);
  }
}
function eyes(st){
  switch(st){
    case 'happy':return p('M44 52 Q49 46 54 52')+p('M66 52 Q71 46 76 52');
    case 'wide':return c(49,51,5.5,'#fff')+c(71,51,5.5,'#fff')+dot(50,52,2.6)+dot(72,52,2.6);
    case 'wink':return dot(49,51,3.4)+p('M66 52 Q71 47 76 52');
    case 'cool':return p('M42 47 L56 47 Q55 56 49 56 Q43 56 42 47 Z M64 47 L78 47 Q77 56 71 56 Q65 56 64 47 Z M56 49 L64 49',INK);
    default:return dot(49,51,3.6)+dot(71,51,3.6)+dot(50.4,49.8,1.1,'#fff')+dot(72.4,49.8,1.1,'#fff');
  }
}
function mouth(st,pose){
  if(pose==='oops')return p('M53 68 Q60 63 67 68');
  switch(st){
    case 'grin':return p('M48 62 Q60 76 72 62 Z','#fff');
    case 'open':return e(60,66,6,5,'#7a1c1c');
    case 'smirk':return p('M52 65 Q62 69 70 61');
    default:return p('M50 63 Q60 71 70 63');
  }
}
function extra(st,skin){
  switch(st){
    case 'glasses':return c(49,51,8,'rgba(255,255,255,.25)')+c(71,51,8,'rgba(255,255,255,.25)')+p('M57 51 L63 51');
    case 'freckles':return dot(43,60,1.3,'#a0522d')+dot(46,63,1.3,'#a0522d')+dot(41,64,1.3,'#a0522d')+dot(77,60,1.3,'#a0522d')+dot(74,63,1.3,'#a0522d')+dot(79,64,1.3,'#a0522d');
    case 'blush':return '<ellipse cx="42" cy="61" rx="5" ry="3" fill="#ff8a80" opacity=".7"/><ellipse cx="78" cy="61" rx="5" ry="3" fill="#ff8a80" opacity=".7"/>';
    case 'scar':return p('M74 40 L80 50 M75 46 L79 44');
    case 'patch':return p('M30 40 L90 58',null,' stroke-width="2"')+e(71,51,7,6,INK);
    default:return '';
  }
}
function hat(st,col){
  var dk=shade(col,-40);
  switch(st){
    case 'helmet':return p('M32 46 Q32 14 60 12 Q88 14 88 46 L80 46 L80 36 L40 36 L40 46 Z','#b0bec5')+p('M60 12 L60 2 Q70 0 74 8',col);
    case 'hood':return p('M28 56 Q24 10 60 8 Q96 10 92 56 Q86 30 60 28 Q34 30 28 56 Z',col);
    case 'pointy':return p('M28 36 Q60 44 92 36 Q80 30 74 30 L62 -6 Q56 0 46 30 Q36 30 28 36 Z',col)+p('M54 14 l2 4 4 0 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 0 z','#ffd54f');
    case 'feather':return p('M34 34 Q36 16 60 16 Q84 16 86 34 Z',col)+p('M80 24 Q104 2 98 0 Q86 6 76 26 Z','#fff3e0');
    case 'mask':return p('M34 44 L86 44 L86 56 Q72 52 60 58 Q48 52 34 56 Z',dk)+e(49,51,5,3.5,'#fff')+e(71,51,5,3.5,'#fff');
    case 'leaves':return p('M36 32 Q40 22 48 28 Q52 16 60 26 Q68 16 72 28 Q80 22 84 32 Q60 26 36 32 Z','#66bb6a')+dot(60,22,3,'#e53935');
    case 'goggles':return p('M33 36 L87 36',null,' stroke-width="5"')+c(48,34,8,'#80deea')+c(72,34,8,'#80deea');
    case 'beret':return p('M30 32 Q34 12 62 14 Q90 16 88 30 Q60 36 30 32 Z',col)+p('M62 14 L64 8');
    case 'crown':return p('M38 32 L38 10 L48 22 L60 6 L72 22 L82 10 L82 32 Z','#ffca28')+dot(60,22,3,'#e53935');
    case 'horns':return p('M34 38 Q34 16 60 16 Q86 16 86 38 Z','#90a4ae')+p('M36 28 Q20 22 18 6 Q30 14 40 20','#fffde7')+p('M84 28 Q100 22 102 6 Q90 14 80 20','#fffde7');
    case 'band':return p('M34 36 Q60 30 86 36 L86 42 Q60 36 34 42 Z',col)+p('M86 38 L98 44 L94 34 Z',col);
    default:return '';
  }
}
function emblem(st,x,y){
  var col='#ffd54f';
  switch(st){
    case 'bolt':return p('M'+(x+2)+' '+(y-8)+' l-7 10 h6 l-3 8 l9 -11 h-6 z',col,' stroke-width="1.6"');
    case 'heart':return p('M'+x+' '+(y+6)+' q-10 -7 -6 -12 q4 -4 6 1 q2 -5 6 -1 q4 5 -6 12 z','#ef5350',' stroke-width="1.6"');
    case 'leaf':return p('M'+(x-6)+' '+(y+6)+' q0 -14 12 -12 q2 12 -12 12 z m0 0 l7 -7','#81c784',' stroke-width="1.6"');
    case 'moon':return p('M'+(x+2)+' '+(y-7)+' a7 7 0 1 0 4 12 a6 6 0 1 1 -4 -12 z',col,' stroke-width="1.6"');
    case 'paw':return dot(x,y+3,3.4,col)+dot(x-5,y-2,1.8,col)+dot(x-1.5,y-5,1.8,col)+dot(x+2.5,y-5,1.8,col)+dot(x+5.5,y-2,1.8,col);
    case 'compassrose':return p('M'+x+' '+(y-8)+' l2.5 8 -2.5 8 -2.5 -8 z M'+(x-8)+' '+y+' l8 -2.5 8 2.5 -8 2.5 z',col,' stroke-width="1.4"');
    case 'flame':return p('M'+x+' '+(y+7)+' q-7 -3 -4 -10 q2 4 3 2 q-1 -6 4 -8 q0 5 3 7 q3 5 -6 9 z','#ff7043',' stroke-width="1.6"');
    case 'none':return '';
    default:return p('M'+x+' '+(y-8)+' l2.4 5.2 5.6 .6 -4.2 3.8 1.2 5.6 -5 -2.8 -5 2.8 1.2 -5.6 -4.2 -3.8 5.6 -.6 z',col,' stroke-width="1.6"');
  }
}
function thing(st,col,hx,hy){
  /* drawn at the hero's front hand (hx,hy) */
  switch(st){
    case 'shield':return p('M'+(hx-12)+' '+(hy-14)+' h24 v12 q0 12 -12 18 q-12 -6 -12 -18 z',col)+emblem('star',hx,hy-3);
    case 'map':return p('M'+(hx-12)+' '+(hy-12)+' l8 3 8 -3 8 3 v18 l-8 -3 -8 3 -8 -3 z','#fff3c4')+p('M'+(hx-7)+' '+(hy-3)+' q5 -3 8 2 t8 0',null,' stroke="#c62828" stroke-dasharray="2 2"');
    case 'staff':return p('M'+hx+' '+(hy+22)+' L'+hx+' '+(hy-30),null,' stroke-width="4" stroke="#6d4c41"')+c(hx,hy-34,6,'#80d8ff');
    case 'lute':return e(hx-2,hy+4,9,11,'#d7a35f')+p('M'+(hx+2)+' '+(hy-4)+' L'+(hx+16)+' '+(hy-26),null,' stroke-width="4"')+dot(hx-2,hy+4,2.5);
    case 'rope':return c(hx,hy+4,9,'none',' stroke="#a1887f" stroke-width="4"')+c(hx,hy+4,5,'none',' stroke="#a1887f" stroke-width="3"');
    case 'acorn':return e(hx,hy+2,6,7,'#a1887f')+p('M'+(hx-7)+' '+(hy-2)+' q7 -9 14 0 z','#6d4c41');
    case 'spanner':return p('M'+hx+' '+(hy+14)+' L'+hx+' '+(hy-12),null,' stroke-width="5" stroke="#90a4ae"')+p('M'+(hx-6)+' '+(hy-20)+' l0 8 q6 4 12 0 l0 -8 -4 0 0 4 -4 0 0 -4 z','#b0bec5');
    case 'brush':return p('M'+hx+' '+(hy+14)+' L'+(hx+4)+' '+(hy-18),null,' stroke-width="4" stroke="#8d6e63"')+p('M'+(hx+1)+' '+(hy-18)+' q3 -14 8 -8 q2 6 -2 9 z',col);
    case 'lantern':return p('M'+hx+' '+(hy-14)+' v4')+p('M'+(hx-7)+' '+(hy-10)+' h14 v16 h-14 z','#ffe082')+dot(hx,hy-2,3,'#ff8f00');
    case 'sword':return p('M'+hx+' '+(hy+6)+' L'+hx+' '+(hy-30),null,' stroke-width="5" stroke="#bcaaa4"')+p('M'+(hx-8)+' '+(hy+4)+' h16',null,' stroke-width="4"');
    case 'book':return p('M'+(hx-11)+' '+(hy-8)+' h22 v18 h-22 z',col)+p('M'+hx+' '+(hy-8)+' v18');
    case 'compass':return c(hx,hy,9,'#ffe082')+p('M'+hx+' '+(hy-6)+' l2 6 -2 6 -2 -6 z','#e53935',' stroke-width="1"');
    default:return '';
  }
}
function hero(L,pose){
  L=L||{};pose=pose||'stand';
  var skin=L.skin||'#e8b48f',hc=L.hairCol||'#5a3825',cape=L.cape||'#c62828',fit=L.outfit||'#1565c0',boot=L.boots||'#4e342e',
      out='',armL,armR,hx,hy,lean='';
  if(pose==='cheer'){armL='M42 92 Q30 76 26 60';armR='M78 92 Q90 76 94 60';hx=94;hy=60}
  else if(pose==='oops'){armL='M42 92 Q28 98 26 84';armR='M78 92 Q94 90 98 76';hx=98;hy=78;lean=' transform="rotate(-6 60 150)"'}
  else if(pose==='walk'){armL='M42 92 Q34 108 38 120';armR='M78 92 Q88 104 92 112';hx=92;hy=112}
  else {armL='M42 92 Q32 106 34 120';armR='M78 92 Q90 104 90 116';hx=90;hy=116}
  if(L.capeOn!==false)out+=p('M42 84 Q28 120 24 150 Q60 142 96 150 Q92 120 78 84 Z',cape);
  out+=hairBack(L.hair,hc);
  /* legs and boots */
  if(pose==='walk')out+=p('M52 128 L44 150',null,' stroke-width="9" stroke="'+shade(fit,-50)+'"')+p('M68 128 L76 150',null,' stroke-width="9" stroke="'+shade(fit,-50)+'"');
  else out+=p('M52 128 L50 150',null,' stroke-width="9" stroke="'+shade(fit,-50)+'"')+p('M68 128 L70 150',null,' stroke-width="9" stroke="'+shade(fit,-50)+'"');
  out+=e(pose==='walk'?42:47,153,10,5,boot)+e(pose==='walk'?79:73,153,10,5,boot);
  /* body */
  out+=p('M42 84 Q60 78 78 84 L82 130 Q60 136 38 130 Z',fit);
  out+=p('M40 116 Q60 122 80 116',null,' stroke="'+shade(fit,-60)+'" stroke-width="5"');
  out+=emblem(L.emblem||'star',60,100);
  /* arms */
  out+=p(armL,null,' stroke-width="10" stroke="'+fit+'"')+p(armL,null,' stroke-width="2" stroke="'+INK+'" opacity=".0"');
  out+=p(armR,null,' stroke-width="10" stroke="'+fit+'"');
  out+=c(+armL.split(' ').slice(-2)[0],+armL.split(' ').slice(-1)[0],5.5,skin);
  out+=c(hx,hy,5.5,skin);
  /* head */
  out+=p('M54 76 L54 84 L66 84 L66 76',skin);
  out+=c(60,50,27,skin);
  out+=hairFront(L.hair,hc);
  out+=eyes(L.eyes)+mouth(L.mouth,pose)+extra(L.extra,skin);
  out+=hat(L.hat||'none',L.hatCol||cape);
  out+=thing(L.thing||'none',L.thingCol||cape,hx,hy);
  return svg('-6 -10 132 170',g(out,lean),'hero');
}

/* ---------- SIDEKICKS (viewBox 0 0 100 90) ---------- */
function pet(P,pose,acc){
  P=P||{kind:'dog',fur:'#c8a165',fur2:'#fff'};var o='',f=P.fur,f2=P.fur2||'#fff',jump=pose==='cheer'?' transform="translate(0 -6)"':'';
  if(P.kind==='cat'){
    o+=p('M70 70 Q96 66 90 40 Q88 30 82 34',f,' stroke-width="'+SW+'" fill="none" stroke-linecap="round"');
    o+=p('M70 72 Q92 70 88 42',null,' stroke="'+f+'" stroke-width="7"');
    o+=e(52,64,22,20,f);
    o+=e(52,70,10,12,f2,' stroke="none"');
    o+=c(48,34,18,f);
    o+=p('M33 26 L34 8 L45 19 Z',f)+p('M63 26 L62 8 L51 19 Z',f);
    o+=p('M36 22 L36 14 L42 20 Z',f2,' stroke="none"')+p('M60 22 L60 14 L54 20 Z',f2,' stroke="none"');
    o+=e(41,34,3,4,'#c5e1a5')+e(55,34,3,4,'#c5e1a5')+dot(41,35,1.6)+dot(55,35,1.6);
    o+=p('M46 41 L50 41 L48 43 Z','#f48fb1',' stroke-width="1.4"')+p('M48 43 Q44 47 41 45 M48 43 Q52 47 55 45',null,' stroke-width="1.6"');
    o+=p('M30 40 L20 38 M30 43 L20 45 M66 40 L76 38 M66 43 L76 45',null,' stroke-width="1.4"');
    o+=e(40,82,7,4,f)+e(60,82,7,4,f);
  } else {
    /* fluffy pomeranian-ish */
    var puff='',i,a;for(i=0;i<14;i++){a=i/14*Math.PI*2;puff+=c((50+Math.cos(a)*24).toFixed(1),(56+Math.sin(a)*18).toFixed(1),8,f,' stroke="none"')}
    o+=p('M74 50 Q96 34 84 24 Q78 36 70 42',f);
    o+=e(50,58,28,22,f)+puff;
    o+=c(50,36,19,f);
    o+=p('M35 28 L36 12 L46 22 Z',f)+p('M65 28 L64 12 L54 22 Z',f);
    o+=e(50,46,9,7,f2,' stroke="none"');
    o+=dot(43,34,3)+dot(57,34,3)+dot(44,33,1,'#fff')+dot(58,33,1,'#fff');
    o+=e(50,42,3.6,2.8,INK,' stroke="none"');
    o+=p(pose==='oops'?'M45 50 Q50 46 55 50':'M45 47 Q50 52 55 47',null,' stroke-width="1.8"');
    if(pose!=='oops')o+=p('M48 50 Q50 57 52 50','#f06292',' stroke-width="1.4"');
    o+=e(38,80,6,4,f)+e(62,80,6,4,f);
  }
  if(acc&&acc!=='none')o+=p('M34 '+(P.kind==='cat'?50:52)+' Q50 '+(P.kind==='cat'?58:60)+' 66 '+(P.kind==='cat'?50:52)+' L58 '+(P.kind==='cat'?62:64)+' L50 '+(P.kind==='cat'?56:58)+' L42 '+(P.kind==='cat'?62:64)+' Z',acc,' stroke-width="2"');
  var s=P.size||1;
  return svg('0 0 100 90',g(g(o,jump),s!==1?'transform="translate('+(50-50*s)+' '+(90-90*s)+') scale('+s+')"':''),'pet');
}

/* ---------- EVERYONE ELSE ----------
   kind: 'beast' (four-legged), 'bird', 'person', 'tiny', 'sun', 'wind',
   'fish', 'croc', 'toad', 'crowd'. The other fields shape the drawing. */
var CRITTERS={
  lion:{kind:'beast',c:'#f2b84b',mane:'#b5651d',ears:'round',big:1.25},
  mouse:{kind:'beast',c:'#b0a8a0',ears:'biground',big:.55,tail:'thin'},
  tortoise:{kind:'beast',c:'#8bc34a',shell:'#6d8f3a',ears:'none',big:.9},
  hare:{kind:'beast',c:'#c9a27a',ears:'long',big:.85},
  ant:{kind:'bug',c:'#5d4037',big:.6},
  grasshopper:{kind:'bug',c:'#7cb342',big:.8,fiddle:1},
  sheep:{kind:'beast',c:'#f5f5f5',ears:'round',wool:1,face:'#3e2723',big:.9},
  wolf:{kind:'beast',c:'#78909c',ears:'point',snout:1,big:1.1},
  fox:{kind:'beast',c:'#ef6c00',ears:'point',snout:1,tip:'#fff',big:.9},
  dog:{kind:'beast',c:'#a1887f',ears:'flop',snout:1,big:.95},
  donkey:{kind:'beast',c:'#9e9e9e',ears:'long',snout:1,big:1},
  goat:{kind:'beast',c:'#d7ccc8',ears:'point',horns:1,beard:1,big:1.05},
  crow:{kind:'bird',c:'#263238',beak:'#ffb300'},
  goose:{kind:'bird',c:'#ffd54f',beak:'#ff7043',shine:1,big:1.1},
  duckling:{kind:'bird',c:'#9e9e9e',beak:'#ff8f00',big:.8},
  swan:{kind:'bird',c:'#ffffff',beak:'#ff7043',neck:1,big:.95},
  rooster:{kind:'bird',c:'#e53935',beak:'#ffb300',comb:1},
  salmon:{kind:'fish',c:'#b0bec5',shine:1},
  crocodile:{kind:'croc',c:'#558b2f'},
  monkey:{kind:'beast',c:'#8d6e63',ears:'round',face:'#ffcc80',tail:'curl',big:.85},
  toad:{kind:'toad',c:'#7cb342'},
  sun:{kind:'sun',c:'#ffca28'},
  wind:{kind:'wind',c:'#cfd8dc'},
  oldman:{kind:'person',robe:'#9e9e9e',hat:'#757575',beard:'#eeeeee',small:.8},
  shoemaker:{kind:'person',robe:'#795548',apron:'#d7ccc8',hair:'#bdbdbd'},
  elf:{kind:'person',robe:'#43a047',hat:'#2e7d32',small:.55,ears:1},
  princess:{kind:'person',robe:'#ec407a',crown:1,hair:'#ffcc80'},
  emperor:{kind:'person',robe:'none',crown:1,hair:'#6d4c41',undies:1},
  crowd:{kind:'crowd'},
  traveller:{kind:'person',robe:'#8d6e63',hat:'#5d4037',hair:'#3e2723',stick:1},
  villager:{kind:'person',robe:'#5c6bc0',apron:'#eeeeee',hair:'#6d4c41'},
  robber:{kind:'person',robe:'#424242',mask:1,hair:'#212121'},
  troll:{kind:'person',robe:'#6d4c41',skin:'#8bc34a',hair:'#33691e',tusks:1,big:1.3},
  poet:{kind:'person',robe:'#5e35b1',beard:'#eeeeee',hair:'#eeeeee'},
  boy:{kind:'person',robe:'#1e88e5',hair:'#d9a441',small:.85},
  girl:{kind:'person',robe:'#26a69a',hair:'#5d4037',small:.85,long:1},
  fairy:{kind:'person',robe:'#ce93d8',wings:1,hair:'#fff59d',small:.8,glow:1},
  grandpa:{kind:'person',robe:'#8d6e63',hair:'#eeeeee',beard:'#eeeeee'},
  grandma:{kind:'person',robe:'#ab47bc',apron:'#fff',hair:'#eeeeee',long:1},
  lady:{kind:'person',robe:'#6a1b9a',crown:1,hair:'#ffb74d',long:1},
  captain:{kind:'person',robe:'#1a237e',hat:'#0d1b4f',beard:'#5d4037'}
};
function critter(id,pose){
  var C=CRITTERS[id]||CRITTERS.mouse,o='',k=C.kind,big=C.big||1,i;
  if(k==='beast'){
    if(C.tail==='curl')o+=p('M80 64 Q100 60 96 40 Q90 36 92 46',null,' stroke-width="4"');
    else if(C.tail==='thin')o+=p('M78 66 Q98 70 96 52',null,' stroke-width="2"');
    else o+=p('M78 60 Q92 52 90 42',C.c,' stroke-width="'+SW+'"');
    o+=e(56,64,26,16,C.c);
    if(C.wool){for(i=0;i<7;i++)o+=c(36+i*7,54+(i%2)*4,7,C.c)}
    if(C.shell)o+=p('M30 64 Q34 34 58 34 Q82 34 84 64 Z',C.shell)+p('M44 50 h26 M50 38 v26 M64 38 v26',null,' stroke-width="1.6"');
    o+=p('M38 74 v14 M48 76 v12 M64 76 v12 M74 74 v14',null,' stroke-width="6" stroke="'+shade(C.c,-30)+'"');
    if(C.mane){var m='';for(i=0;i<12;i++){var a=i/12*Math.PI*2;m+=c((26+Math.cos(a)*16).toFixed(1),(44+Math.sin(a)*16).toFixed(1),8,C.mane)}o+=m}
    if(C.ears==='long')o+=e(18,14,4.5,15,C.c)+e(30,14,4.5,15,C.c);
    if(C.ears==='point')o+=p('M14 34 L16 18 L24 28 Z',C.c)+p('M36 34 L34 18 L28 28 Z',C.c);
    if(C.horns)o+=p('M16 30 Q8 16 18 12',null,' stroke-width="4"')+p('M34 30 Q42 16 32 12',null,' stroke-width="4"');
    if(C.ears==='round')o+=c(14,32,6,C.c)+c(38,32,6,C.c);
    if(C.ears==='biground')o+=c(12,32,9,'#f8bbd0')+c(40,32,9,'#f8bbd0');
    o+=c(26,44,15,C.face&&k==='beast'&&id!=='sheep'?C.c:C.face||C.c);
    if(C.face&&id==='monkey')o+=e(26,48,10,8,C.face);
    if(C.ears==='flop')o+=e(12,46,5,10,shade(C.c,-30))+e(40,46,5,10,shade(C.c,-30));
    if(C.snout)o+=p('M16 48 Q4 52 10 56 Q20 58 26 54',C.tip||C.c)+dot(7,52,2.4);
    else o+=dot(26,50,2.2);
    if(C.beard)o+=p('M22 58 L26 68 L30 58',C.c);
    o+=dot(20,42,2.6)+dot(32,42,2.6);
    o+=pose==='oops'?p('M20 54 Q26 50 32 54',null,' stroke-width="1.8"'):p('M20 52 Q26 57 32 52',null,' stroke-width="1.8"');
    return svg('0 0 100 90',g(o,'transform="translate('+(50-50*big)+' '+(90-90*big)+') scale('+big+')"'),'critter');
  }
  if(k==='bug'){
    o+=e(60,60,22,10,C.c)+c(32,56,10,C.c)+c(28,52,1,'none')+dot(28,52,2.2,'#fff');
    o+=p('M40 66 L34 82 M52 68 L50 84 M66 68 L72 84 M30 46 Q22 30 14 30 M34 46 Q40 30 46 28',null,' stroke-width="2"');
    if(C.fiddle)o+=e(70,40,8,12,'#d7a35f',' transform="rotate(30 70 40)"')+p('M76 30 L88 14',null,' stroke-width="3"');
    return svg('0 0 100 90',g(o,'transform="translate('+(50-50*big)+' '+(90-90*big)+') scale('+big+')"'),'critter');
  }
  if(k==='bird'){
    o+=e(56,62,26,18,C.c);
    o+=p('M40 60 Q56 46 74 58 Q60 70 40 60 Z',shade(C.c,-25));
    if(C.neck)o+=p('M40 56 Q26 30 34 18',null,' stroke-width="11" stroke="'+C.c+'"')+c(34,18,10,C.c)+p('M24 18 L12 22 L24 24 Z',C.beak)+dot(32,16,2);
    else o+=c(32,40,14,C.c)+p('M18 40 L4 44 L18 48 Z',C.beak)+dot(28,37,2.6);
    if(C.comb)o+=p('M26 28 q2 -8 6 -2 q2 -8 6 -1 q4 -6 4 4 z','#d32f2f');
    o+=p('M52 78 v8 M62 78 v8',null,' stroke-width="3" stroke="#ff8f00"');
    if(C.shine)o+=p('M70 40 l3 -8 3 8 -3 8 z','#fff59d',' stroke-width="1"');
    return svg('0 0 100 90',g(o,'transform="translate('+(50-50*big)+' '+(90-90*big)+') scale('+big+')"'),'critter');
  }
  if(k==='fish')return svg('0 0 100 90',p('M14 50 Q40 24 70 46 L92 30 L88 50 L92 70 L70 54 Q40 76 14 50 Z',C.c)+dot(28,46,3)+p('M44 40 Q52 50 44 60',null,' stroke-width="1.6"')+p('M60 36 l2 -6 2 6 -2 6 z','#fff',' stroke-width="1"'),'critter');
  if(k==='croc')return svg('0 0 120 90',p('M4 60 Q10 46 40 48 L70 46 Q100 44 116 60 Q100 72 70 70 L40 72 Q10 72 4 60 Z',C.c)+p('M4 60 L40 60',null,' stroke-width="1.6"')+p('M8 56 l3 4 3 -4 3 4 3 -4 3 4 3 -4',null,' stroke="#fff" stroke-width="1.6"')+c(34,46,5,'#fff59d')+dot(34,46,2)+p('M50 44 l4 -6 4 6 4 -6 4 6 4 -6 4 6',C.c,' stroke-width="1.6"')+p('M30 70 v10 M60 70 v10 M90 68 v10',null,' stroke-width="6" stroke="#33691e"'),'critter');
  if(k==='toad')return svg('0 0 100 90',e(50,64,28,18,C.c)+c(36,46,8,C.c)+c(64,46,8,C.c)+dot(36,46,3)+dot(64,46,3)+p('M38 64 Q50 72 62 64',null,' stroke-width="2"')+dot(42,70,2,'#33691e')+dot(58,74,2,'#33691e'),'critter');
  if(k==='sun'){for(i=0;i<12;i++){var aa=i/12*Math.PI*2;o+=p('M'+(50+Math.cos(aa)*30).toFixed(1)+' '+(45+Math.sin(aa)*30).toFixed(1)+' L'+(50+Math.cos(aa)*42).toFixed(1)+' '+(45+Math.sin(aa)*42).toFixed(1),null,' stroke="#ff8f00" stroke-width="4"')}
    return svg('0 0 100 90',o+c(50,45,26,C.c)+dot(41,40,3)+dot(59,40,3)+p('M40 52 Q50 60 60 52',null,' stroke-width="2"')+'<ellipse cx="36" cy="50" rx="4" ry="2.5" fill="#ff8a65"/><ellipse cx="64" cy="50" rx="4" ry="2.5" fill="#ff8a65"/>','critter');}
  if(k==='wind')return svg('0 0 120 90',p('M20 50 Q10 30 34 28 Q40 10 62 18 Q84 8 92 30 Q112 34 104 54 Q100 66 80 62 Q60 72 40 62 Q18 66 20 50 Z',C.c)+dot(50,38,3)+dot(70,38,3)+e(60,52,7,6,'#455a64')+p('M0 44 h14 M2 56 h12 M4 68 h20',null,' stroke="#90a4ae" stroke-width="3"'),'critter');
  if(k==='crowd'){var cols=['#ef5350','#42a5f5','#66bb6a','#ffa726','#ab47bc'];for(i=0;i<5;i++)o+=p('M'+(8+i*22)+' 90 Q'+(8+i*22)+' 60 '+(18+i*22)+' 60 Q'+(28+i*22)+' 60 '+(28+i*22)+' 90 Z',cols[i])+c(18+i*22,48+(i%2)*4,9,'#e8b48f')+p('M'+(13+i*22)+' '+(54+(i%2)*4)+' q5 4 10 0',null,' stroke-width="1.6"');
    return svg('0 0 120 90',o,'critter');}
  /* person */
  var sk=C.skin||'#e8b48f',sm=C.small||C.big||1;
  if(C.wings)o+=e(28,62,16,22,'rgba(225,245,254,.8)')+e(72,62,16,22,'rgba(225,245,254,.8)');
  if(C.long)o+=p('M32 34 Q28 70 38 72 L62 72 Q72 70 68 34 Z',C.hair);
  if(C.robe==='none')o+=p('M36 68 Q50 62 64 68 L66 108 L34 108 Z',sk)+(C.undies?p('M36 96 h28 v10 h-28 z','#fff'):'');
  else o+=p('M34 68 Q50 62 66 68 L72 118 Q50 124 28 118 Z',C.robe);
  if(C.apron)o+=p('M40 80 h20 v32 h-20 z',C.apron);
  o+=c(50,44,20,sk);
  if(C.hair&&!C.hat)o+=p('M30 42 Q30 22 50 22 Q70 22 70 42 Q60 32 50 34 Q40 32 30 42 Z',C.hair);
  if(C.hat)o+=p('M28 34 Q50 26 72 34 L64 30 L56 6 Q50 8 44 30 Z',C.hat);
  if(C.crown)o+=p('M36 28 L36 12 L44 20 L50 8 L56 20 L64 12 L64 28 Z','#ffca28');
  if(C.ears)o+=p('M30 44 L18 36 L30 50 Z',sk)+p('M70 44 L82 36 L70 50 Z',sk);
  o+=dot(43,44,2.6)+dot(57,44,2.6);
  if(C.mask)o+=p('M30 40 h40 v8 h-40 z','#212121')+dot(43,44,2.4,'#fff')+dot(57,44,2.4,'#fff');
  if(C.beard)o+=p('M36 52 Q50 76 64 52 Q50 58 36 52 Z',C.beard);
  else o+=pose==='oops'?p('M44 56 Q50 52 56 56',null,' stroke-width="1.8"'):p('M44 54 Q50 59 56 54',null,' stroke-width="1.8"');
  if(C.tusks)o+=p('M42 56 l2 -6 2 6 z M54 56 l2 -6 2 6 z','#fff',' stroke-width="1.2"');
  if(C.stick)o+=p('M76 120 L80 60',null,' stroke-width="4" stroke="#6d4c41"');
  if(C.glow)o='<circle cx="50" cy="60" r="46" fill="#fff59d" opacity=".35"/>'+o;
  return svg('0 0 100 130',g(o,'transform="translate('+(50-50*sm)+' '+(130-130*sm)+') scale('+sm+')"'),'critter person');
}

/* ---------- BACKGROUNDS: sky, ground, and a few shapes ---------- */
var SCENES={
  savanna:{sky:['#ffcc80','#ffe0b2'],ground:'#d4a24c',far:'acacia'},
  meadow:{sky:['#81d4fa','#e1f5fe'],ground:'#7cb342',far:'hills'},
  forest:{sky:['#a5d6a7','#e8f5e9'],ground:'#558b2f',far:'trees'},
  farm:{sky:['#90caf9','#e3f2fd'],ground:'#9ccc65',far:'barn'},
  winter:{sky:['#b0bec5','#eceff1'],ground:'#fafafa',far:'snowtrees',snow:1},
  hills:{sky:['#64b5f6','#e3f2fd'],ground:'#8bc34a',far:'hills'},
  storm:{sky:['#546e7a','#90a4ae'],ground:'#689f38',far:'hills',rain:1},
  town:{sky:['#ffab91','#ffe0b2'],ground:'#a1887f',far:'houses'},
  village:{sky:['#ffcc80','#fff3e0'],ground:'#a5d6a7',far:'houses'},
  castle:{sky:['#ce93d8','#f3e5f5'],ground:'#a1887f',far:'castle'},
  river:{sky:['#80deea','#e0f7fa'],ground:'#7cb342',far:'river'},
  sea:{sky:['#4fc3f7','#e1f5fe'],ground:'#1e88e5',far:'ship'},
  night:{sky:['#1a237e','#3949ab'],ground:'#33691e',far:'stars'},
  workshop:{sky:['#bcaaa4','#efebe9'],ground:'#8d6e63',far:'shelves'},
  dike:{sky:['#90caf9','#e3f2fd'],ground:'#7cb342',far:'dike'}
};
function sceneSvg(id){
  var S=SCENES[id]||SCENES.meadow,o='',i,gid='sk'+id;
  o+='<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+S.sky[0]+'"/><stop offset="1" stop-color="'+S.sky[1]+'"/></linearGradient></defs>';
  o+='<rect width="400" height="240" fill="url(#'+gid+')"/>';
  switch(S.far){
    case 'acacia':o+=p('M300 170 v-50 M260 120 Q300 96 344 120 Z','#6d4c41')+p('M250 122 Q300 98 350 122 Q300 112 250 122 Z','#689f38')+c(70,60,26,'#fff59d',' stroke="none" opacity=".9"');break;
    case 'hills':o+='<path d="M0 180 Q80 120 170 170 Q260 110 400 168 V240 H0 Z" fill="'+shade(S.ground,25)+'"/>';if(!S.rain)o+=c(340,52,22,'#fff59d',' stroke="none"');break;
    case 'trees':for(i=0;i<6;i++)o+=p('M'+(20+i*70)+' 180 v-30',null,' stroke="#4e342e" stroke-width="6"')+c(20+i*70,130+(i%2)*10,28,shade(S.ground,-15+(i%3)*10));break;
    case 'barn':o+=p('M260 180 v-50 l40 -26 40 26 v50 z','#c62828')+p('M286 180 v-28 h28 v28',null,' stroke="#fff"')+p('M60 180 v-40',null,' stroke="#6d4c41" stroke-width="5"')+c(60,128,22,'#7cb342');break;
    case 'snowtrees':for(i=0;i<5;i++)o+=p('M'+(30+i*85)+' 180 l-22 0 22 -60 22 60 z','#2e7d32')+p('M'+(30+i*85)+' 120 l-8 18 16 0 z','#fff',' stroke="none"');break;
    case 'houses':for(i=0;i<4;i++)o+=p('M'+(30+i*95)+' 182 v-44 l30 -24 30 24 v44 z',['#ef9a9a','#fff59d','#90caf9','#c5e1a5'][i])+p('M'+(52+i*95)+' 182 v-18 h16 v18')+p('M'+(42+i*95)+' 146 h10 v10 h-10 z','#fff');break;
    case 'castle':o+=p('M120 182 v-80 h20 v-12 h12 v12 h20 v-12 h12 v12 h20 v-12 h12 v12 h20 v80 z','#b0bec5')+p('M110 104 v-40 h28 v40 M262 104 v-40 h28 v40','#90a4ae')+p('M110 64 l14 -22 14 22 z M262 64 l14 -22 14 22 z','#7e57c2')+p('M190 182 v-36 q10 -12 20 0 v36','#5d4037');break;
    case 'river':o+=p('M0 150 Q80 120 160 150 Q260 110 400 146 V180 H0 Z',shade(S.ground,25),' stroke="none"');break;
    case 'ship':o+=p('M250 150 h90 l-14 22 h-62 z','#8d6e63')+p('M294 150 v-70',null,' stroke-width="4"')+p('M296 84 l40 54 h-40 z','#fff')+p('M0 170 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0',null,' stroke="#e3f2fd" stroke-width="3"');break;
    case 'stars':for(i=0;i<22;i++)o+=dot((i*97)%400,(i*53)%140,1.6+(i%3)*.6,'#fff9c4');o+='<circle cx="330" cy="50" r="20" fill="#fff9c4"/><circle cx="340" cy="44" r="18" fill="'+S.sky[0]+'"/>';break;
    case 'shelves':o+=p('M20 70 h360 M20 120 h360',null,' stroke="#5d4037" stroke-width="6"');for(i=0;i<8;i++)o+=e(40+i*44,62,10,7,['#6d4c41','#3e2723','#a1887f'][i%3])+e(40+i*44,112,10,7,['#a1887f','#6d4c41','#3e2723'][i%3]);break;
    case 'dike':o+='<path d="M0 150 L400 150 L400 120 Q200 108 0 120 Z" fill="#42a5f5"/><path d="M0 150 h400 v14 H0 Z" fill="#a5d6a7" stroke="'+INK+'" stroke-width="2.6"/>'+p('M300 180 v-50 M300 130 l-24 -10 M300 130 l24 10 M300 130 l-10 24 M300 130 l10 -24',null,' stroke-width="4"');break;
  }
  o+='<rect y="180" width="400" height="60" fill="'+S.ground+'"/><path d="M0 180 H400" stroke="'+INK+'" stroke-width="2.6"/>';
  if(S.far==='river')o+='<path d="M0 200 Q100 184 200 200 T400 196 V226 Q300 214 200 226 T0 222 Z" fill="#4fc3f7" stroke="'+INK+'" stroke-width="2.6"/>'+p('M40 208 q10 -6 20 0 M220 212 q10 -6 20 0 M320 204 q10 -6 20 0',null,' stroke="#fff"');
  if(S.snow)for(i=0;i<30;i++)o+=dot((i*131)%400,(i*71)%230,2,'#fff');
  if(S.rain)for(i=0;i<26;i++)o+=p('M'+((i*61)%400)+' '+((i*37)%170)+' l-6 14',null,' stroke="#cfd8dc" stroke-width="2"');
  return '<svg class="scene" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">'+o+'</svg>';
}
function burst(word,col){
  var pts='',i,r,a,n=16;for(i=0;i<n*2;i++){r=i%2?34:54;a=i/(n*2)*Math.PI*2;pts+=(100+Math.cos(a)*r*1.6).toFixed(1)+','+(60+Math.sin(a)*r).toFixed(1)+' '}
  return '<svg class="burst" viewBox="0 0 200 120"><polygon points="'+pts+'" fill="'+(col||'#ffeb3b')+'" stroke="'+INK+'" stroke-width="3"/><text x="100" y="70" text-anchor="middle" font-size="'+(word.length>9?20:word.length>6?26:32)+'" font-weight="900" fill="'+INK+'" font-family="Impact,Arial Black,sans-serif">'+word.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</text></svg>';
}
function d20(n,col){
  return '<svg class="die" viewBox="0 0 100 100"><polygon points="50,4 92,28 92,72 50,96 8,72 8,28" fill="'+(col||'#ffffff')+'" stroke="'+INK+'" stroke-width="4"/><polygon points="50,22 76,64 24,64" fill="none" stroke="'+INK+'" stroke-width="2" opacity=".35"/><text x="50" y="60" text-anchor="middle" font-size="'+(n>9?30:34)+'" font-weight="900" fill="'+INK+'" font-family="Arial Black,Arial,sans-serif">'+n+'</text></svg>';
}
return {OPTIONS:OPTIONS,OUTFIT:OUTFIT,CRITTERS:CRITTERS,SCENES:SCENES,hero:hero,pet:pet,critter:critter,scene:sceneSvg,burst:burst,d20:d20,shade:shade};
})();
