/* =====================================================================
   BIRTHDAY PRESENT (birthday.js)

   A pass-the-parcel present for the fridge. A grown-up wraps it for
   someone; it sits on Home until they open it. Every tap tears off a
   layer, every layer has its own paper and hides one small surprise, and
   patched-up soft toys lean in from the sides while they wait. The last,
   smallest box holds a bow from the toys and a card from Dad.

   Nothing is shown anywhere until a grown-up wraps one. It is off by
   default and works for anyone in the family, on any day.

   TO USE: Home > Who's here > Dad or Mum + PIN > My stuff > Birthday
   present. Beside a name: "Wrap for 5am" or "Wrap it now". "Try it" plays
   it without saving anything. "Card" changes the message.

   HOW IT RUNS: LAYERS (below) is the list. Each entry has its paper, what
   it says, who peeks while it waits, and a list of steps for its surprise.
   One tap = one step, anywhere on the screen. A tap too soon after the
   last is ignored, so a double tap can't skip a layer. Every step is run
   in a safety net: if one fails, the show goes on to the next layer. The
   layer it's up to is kept, so a reload or the X carries on from there.
   To take a layer out, delete its entry; to add one, add an entry.

   Everything about who and when is kept on this screen only, in
   'family-birthday', and is not in Copy backup. All the toys, pictures,
   jokes and the tune were made for this page.

   To remove: delete this file, its script line at the bottom of
   index.html, and the "bday" lines in Home's Who's here.
   ===================================================================== */
(function(){
'use strict';
var KEY='family-birthday',doc=document,root=doc.documentElement;
/* settings, all changeable on the set-up page */
var SDEF={
  hour:5,     /* "Wrap for the morning" shows it on Home from this hour */
  sound:1,    /* sounds on (they follow the Home volume), 0 off */
  gentle:0,   /* 1: no dark room and no flickering lights */
  pin:0,      /* 1: ask for the birthday person's own PIN before it opens */
  after:1,    /* 1: a toy peeks in on Home now and then for the rest of that day */
  every:4     /* minutes between those peeks */
};
/* the card, one for each person; ANY for everyone else. A blank line starts
   a new paragraph. A grown-up can change the words on the set-up page. */
var CARDS={
  p3:'Happy birthday, Zez!\n\nYou look after everyone in this house as if it were your job. It isn’t, but we’re all safer for it.\n\nYou’re caring, you’re clever, and you keep every one of us right. Me most of all.\n\nI’m proud of you every single day. Next time, somebody else bakes the cake.\n\nLove, Dad',
  p4:'Happy birthday, Eggy!\n\nYou ask the questions nobody else thinks of, and you don’t give up when something is hard.\n\nI love how your mind works, and I love being your dad.\n\nLove, Dad',
  p5:'Happy birthday, Emi!\n\nYou bring the ideas, the animals and most of the noise. The house is far too quiet without you.\n\nDon’t ever change the volume.\n\nLove, Dad',
  ANY:'Happy birthday, {name}!\n\nThis house wouldn’t be the same without you, and none of us would want it to be.\n\nHave the best day.\n\nLove from all of us'
};
var KIDS={p1:1,p2:1};   /* grown-ups go to the end of the list */

/* ------------------------------ HELPERS ------------------------------ */
function now(){return new Date().getTime()}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function get(){var o;try{o=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}if(!o||typeof o!=='object')o={};if(!o.set)o.set={};if(!o.msg)o.msg={};return o}
function put(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function S(){var s=get().set,o={},k;for(k in SDEF)o[k]=typeof s[k]==='number'?s[k]:SDEF[k];return o}
function mk(tag,cls,html,par){var e=doc.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;if(par)par.appendChild(e);return e}
function add(el,c){if((' '+el.className+' ').indexOf(' '+c+' ')<0)el.className+=' '+c}
function tf(el,v){el.style.webkitTransform=v;el.style.transform=v}
function rnd(a,b){return a+Math.random()*(b-a)}
function up(el,attr,stop){while(el&&el.getAttribute){if(el.getAttribute(attr)!==null)return el;if(el===stop)return null;el=el.parentNode}return null}
function people(){
  var o,out=[],k,id,ids=['p3','p4','p5','p2','p1'],T=window.Trust;
  try{o=JSON.parse(localStorage.getItem('family-who')||'null')}catch(e){}
  if(o&&o.people)for(k in o.people)if(o.people.hasOwnProperty(k)&&o.people[k]&&o.people[k].name)out.push({id:k,name:o.people[k].name,color:o.people[k].color||'#455a64'});
  if(!out.length&&T)for(k=0;k<ids.length;k++){id=T.person(ids[k]);out.push({id:id.id,name:id.name,color:id.color})}
  out.sort(function(a,b){return (KIDS[a.id]||0)-(KIDS[b.id]||0)});
  return out;
}
function person(id){var p=people(),i;for(i=0;i<p.length;i++)if(p[i].id===id)return p[i];return {id:id,name:'you',color:'#00897b'}}
function card(id,name){var m=get().msg[id];return (typeof m==='string'&&m.replace(/\s/g,'')?m:(CARDS[id]||CARDS.ANY)).replace(/\{name\}/g,name)}
function sameDay(a,b){a=new Date(a);b=new Date(b);return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate()}
function hr(h){return (h%12||12)+(h<12?'am':'pm')}

/* ------------------------------ SOUND ------------------------------ */
var AC=null;
function vol(){var v=70,s;if(!S().sound)return 0;try{s=localStorage.getItem('family-volume');if(s!==null&&s!==''&&!isNaN(+s))v=+s}catch(e){}v=Math.max(0,Math.min(100,v))/100;return v*v}
function ctx(){var A=window.AudioContext||window.webkitAudioContext;if(AC||!A)return AC;try{AC=new A()}catch(e){AC=null}return AC}
function tone(f,dur,type,v,when,slide){
  var a=ctx(),lv=vol()*(v||0.2),o,g,t;if(!a||!lv)return;
  try{if(a.state==='suspended'&&a.resume)a.resume();t=a.currentTime+(when||0);o=a.createOscillator();g=a.createGain();o.type=type||'sine';
    o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(lv,t+Math.min(0.03,dur/3));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+0.03)}catch(e){}
}
function hiss(dur,v,when){
  var a=ctx(),lv=vol()*v,b,d,i,s,g,n;if(!a||!lv)return;
  try{n=Math.floor(a.sampleRate*dur);b=a.createBuffer(1,n,a.sampleRate);d=b.getChannelData(0);for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)*(0.5+0.5*Math.sin(i/260));
    s=a.createBufferSource();g=a.createGain();s.buffer=b;g.gain.value=lv;s.connect(g);g.connect(a.destination);s.start(a.currentTime+(when||0))}catch(e){}
}
var SND={
  rip:function(){hiss(0.45,0.22);hiss(0.3,0.16,0.22)},
  creak:function(){tone(150,0.5,'sawtooth',0.045,0,96);tone(210,0.35,'triangle',0.05,0.42,130)},
  duck:function(){tone(520,0.16,'sine',0.18,0,1050)},
  boop:function(){tone(300,0.12,'sine',0.2,0,190)},
  stamp:function(){tone(120,0.18,'square',0.16,0,55);hiss(0.08,0.12)},
  turn:function(){tone(90,1.1,'triangle',0.2,0,190)},
  puff:function(){hiss(0.35,0.16)},
  choo:function(){tone(240,0.5,'sawtooth',0.06,0,620);hiss(0.7,0.26,0.5);tone(500,0.4,'square',0.08,0.5,120)},
  crumb:function(){tone(rnd(180,260),0.09,'triangle',0.2,0,90);hiss(0.12,0.08)},
  dim:function(){tone(330,0.8,'triangle',0.12,0,110)},
  pow:function(){tone(200,0.14,'square',0.12,0,420)},
  /* our own little music-box tune, in three-time */
  tune:function(){var N=[[523,0],[659,1],[784,2],[880,3],[784,4.5],[659,5],[698,6],[587,7],[494,8],[523,9],[784,10],[1047,11],[988,12],[880,13],[784,14],[698,15],[784,16.5],[587,17],[523,18],[659,18.3],[784,18.6],[1047,19]],i;
    for(i=0;i<N.length;i++){tone(N[i][0],0.7,'triangle',0.16,N[i][1]*0.24);tone(N[i][0]*2,0.4,'sine',0.05,N[i][1]*0.24)}}
};

/* ----------------------------- THE TOYS -----------------------------
   Six patched-up soft toys, all invented for this show: Baarbara the
   sheep, Colonel Crumpet the walrus, Tangles the octopus (seven legs, one
   is in the wash), Morrie the moa, Pins the hedgehog pincushion and
   Neville, a door draught-stopper. Drawn from felt shapes, stitches and
   odd buttons. Each is a 300 x 340 picture with a cut-off bottom edge, so
   it can lean in from any side of the screen. */
function bt(x,y,r,c,n){ /* a button eye with n holes */
  var h='<circle cx="'+x+'" cy="'+(y+3)+'" r="'+r+'" fill="#000" opacity=".25"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*0.74)+'" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="'+(r*0.12)+'"/>',d=r*0.27,q=r*0.15;
  if(n===2)h+='<circle cx="'+(x-d)+'" cy="'+y+'" r="'+q+'" fill="#17101f"/><circle cx="'+(x+d)+'" cy="'+y+'" r="'+q+'" fill="#17101f"/><path d="M'+(x-d)+' '+y+'H'+(x+d)+'" stroke="#fff" stroke-width="'+(r*0.12)+'"/>';
  else h+='<g fill="#17101f"><circle cx="'+(x-d)+'" cy="'+(y-d)+'" r="'+q+'"/><circle cx="'+(x+d)+'" cy="'+(y-d)+'" r="'+q+'"/><circle cx="'+(x-d)+'" cy="'+(y+d)+'" r="'+q+'"/><circle cx="'+(x+d)+'" cy="'+(y+d)+'" r="'+q+'"/></g><path d="M'+(x-d)+' '+(y-d)+'L'+(x+d)+' '+(y+d)+'M'+(x+d)+' '+(y-d)+'L'+(x-d)+' '+(y+d)+'" stroke="#fff" stroke-width="'+(r*0.11)+'"/>';
  return h+'<ellipse cx="'+(x-r*0.42)+'" cy="'+(y-r*0.5)+'" rx="'+(r*0.2)+'" ry="'+(r*0.13)+'" fill="#fff" opacity=".7"/>';
}
function xs(x,y,s,c){return '<path d="M'+(x-s)+' '+(y-s)+'L'+(x+s)+' '+(y+s)+'M'+(x+s)+' '+(y-s)+'L'+(x-s)+' '+(y+s)+'" stroke="'+c+'" stroke-width="'+(s*0.45)+'" stroke-linecap="round"/>'}
function sw(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||4)+'" stroke-dasharray="11 8" stroke-linecap="round"/>'}
function pt(x,y,w,h,rot,c,s){return '<g transform="rotate('+rot+' '+(x+w/2)+' '+(y+h/2)+')"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="'+c+'"/><rect x="'+(x+5)+'" y="'+(y+5)+'" width="'+(w-10)+'" height="'+(h-10)+'" rx="4" fill="none" stroke="'+(s||'#fff')+'" stroke-width="3" stroke-dasharray="8 6" opacity=".85"/></g>'}
/* a seam: a line with little cross stitches along it, from x1,y1 to x2,y2 */
function seam(x1,y1,x2,y2,n,c){var h='<path d="M'+x1+' '+y1+'L'+x2+' '+y2,i,t,dx=x2-x1,dy=y2-y1,l=Math.sqrt(dx*dx+dy*dy),nx=-dy/l*8,ny=dx/l*8;for(i=1;i<=n;i++){t=i/(n+1);h+='M'+(x1+dx*t-nx).toFixed(1)+' '+(y1+dy*t-ny).toFixed(1)+'L'+(x1+dx*t+nx).toFixed(1)+' '+(y1+dy*t+ny).toFixed(1)}return h+'" stroke="'+c+'" stroke-width="4" stroke-linecap="round" fill="none"/>'}
function wool(list,c){var h='',i;for(i=0;i<list.length;i++)h+='<circle cx="'+list[i][0]+'" cy="'+list[i][1]+'" r="'+list[i][2]+'" fill="'+c+'"/>';return h}
var TOY={
  sheep:{n:'Baarbara',hat:[150,52,-8],paw:'#4e4247',v:300,art:function(){
    var W=[[80,300,60],[150,310,70],[222,300,60],[60,250,40],[242,250,40],[100,250,50],[200,250,50]],T=[[150,70,46],[104,86,36],[198,84,38],[80,118,28],[222,116,28],[126,50,30],[178,48,32]];
    return wool(W,'#d9cbb5')+wool([[80,292,54],[150,300,66],[222,292,54],[60,244,34],[242,244,34]],'#f3e9d8')
      +pt(172,268,58,50,12,'#c26a5a')+sw('M60 300q20 -16 40 0M118 326q20 -14 38 0','#cbb99c',4)
      +'<path d="M70 128q-52 -8 -58 26q30 30 66 8z" fill="#4e4247"/><path d="M230 128q50 -22 62 10q-24 36 -64 22z" fill="#4e4247"/><path d="M60 138q-24 -2 -32 12M242 138q22 -8 32 2" stroke="#c78f95" stroke-width="7" fill="none" stroke-linecap="round"/>'
      +'<path d="M150 84c52 0 78 34 74 82c-4 52 -36 88 -74 88s-70 -36 -74 -88c-4 -48 22 -82 74 -82z" fill="#5d5056"/><path d="M150 176c30 0 44 16 42 38c-2 24 -20 38 -42 38s-40 -14 -42 -38c-2 -22 12 -38 42 -38z" fill="#75666d"/>'
      +wool(T,'#d9cbb5')+wool([[150,62,42],[104,80,32],[198,78,34],[126,46,26],[178,44,28],[80,112,24],[222,110,24]],'#f3e9d8')
      +bt(114,146,27,'#f6d365',4)+bt(188,150,15,'#e9f0f2',2)
      +'<path d="M138 196q12 10 24 0" stroke="#2b2226" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M150 202v14" stroke="#2b2226" stroke-width="5"/>'+seam(112,222,188,222,7,'#2b2226')
      +pt(78,178,30,26,-14,'#7f9c96')}},
  walrus:{n:'Colonel Crumpet',hat:[150,46,10],paw:'#6d8296',art:function(){
    return '<path d="M20 340c0 -84 46 -120 130 -120s130 36 130 120z" fill="#5f7488"/><path d="M36 340c4 -70 44 -104 114 -104s110 34 114 104z" fill="#6d8296"/>'
      +'<path d="M150 30c74 0 112 50 112 116s-44 112 -112 112s-112 -46 -112 -112s38 -116 112 -116z" fill="#6d8296"/><path d="M150 40c60 0 96 38 102 90c-20 -40 -56 -60 -102 -60s-82 20 -102 60c6 -52 42 -90 102 -90z" fill="#8199ae"/>'
      +pt(194,52,46,40,24,'#d49a4e')+seam(76,70,112,46,4,'#3a4a59')
      +'<path d="M118 206l-10 74q-4 18 10 18q10 0 12 -18l12 -66zM182 206l10 60q4 18 -8 20q-12 0 -14 -18l-10 -56z" fill="#fff5dc"/><path d="M118 226l-6 48M182 226l6 34" stroke="#d8c79c" stroke-width="5"/>'
      +'<path d="M150 166c22 -22 84 -20 90 18c4 34 -46 52 -90 26c-44 26 -94 8 -90 -26c6 -38 68 -40 90 -18z" fill="#a9674a"/><path d="M150 176c-10 14 -40 26 -66 16M150 176c10 14 40 26 66 16M84 178q20 8 40 0M216 178q-20 8 -40 0" stroke="#7d452d" stroke-width="5" fill="none" stroke-linecap="round"/>'
      +'<ellipse cx="150" cy="164" rx="20" ry="14" fill="#2c2430"/><ellipse cx="144" cy="159" rx="6" ry="4" fill="#fff" opacity=".6"/>'
      +bt(106,122,19,'#e4574c',2)+bt(194,124,24,'#dfe9ee',4)+'<circle cx="194" cy="124" r="34" fill="none" stroke="#e8b84a" stroke-width="6"/><path d="M224 142q24 40 12 90" stroke="#e8b84a" stroke-width="4" fill="none"/>'
      +'<path d="M78 92q24 -20 48 -4M172 78q26 -14 50 8" stroke="#3a4a59" stroke-width="11" fill="none" stroke-linecap="round"/>'
      +'<path d="M60 290l24 0l-4 26l-8 8l-8 -8z" fill="#c0392b"/><circle cx="72" cy="326" r="11" fill="#e8b84a"/>'}},
  octo:{n:'Tangles',hat:[150,28,-14],paw:'#8d5bb0',art:function(){
    var L='';function leg(d,w){L+='<path d="'+d+'" stroke="#6d4090" stroke-width="'+(w+8)+'" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="#8d5bb0" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>'}
    leg('M84 214q-60 10 -62 60q0 30 28 30',28);leg('M216 214q62 0 60 56q-2 34 -32 28',28);leg('M104 226q-30 50 -14 120',30);leg('M196 226q30 50 16 120',30);leg('M136 232q-10 60 4 110',28);leg('M168 232q12 60 -2 110',28);
    return L+'<g fill="#f3c6dc"><circle cx="44" cy="296" r="6"/><circle cx="26" cy="276" r="6"/><circle cx="262" cy="292" r="6"/><circle cx="276" cy="270" r="6"/><circle cx="92" cy="300" r="6"/><circle cx="88" cy="324" r="6"/><circle cx="212" cy="304" r="6"/><circle cx="138" cy="300" r="6"/><circle cx="170" cy="318" r="6"/></g>'
      +'<path d="M150 16c78 0 112 54 104 122c-6 62 -46 106 -104 106s-98 -44 -104 -106c-8 -68 26 -122 104 -122z" fill="#8d5bb0"/><path d="M150 26c62 0 92 36 96 84c-22 -32 -54 -46 -96 -46s-74 14 -96 46c4 -48 34 -84 96 -84z" fill="#a878ca"/>'
      +pt(56,72,48,42,-20,'#e8b84a')+pt(196,176,40,34,14,'#4fa3a5')+seam(150,18,150,66,4,'#4b2a66')
      +bt(110,138,31,'#7fd1c7',4)+bt(196,134,20,'#f2f2ec',2)
      +'<path d="M80 100q22 -18 46 -10M180 98q18 -10 34 2" stroke="#4b2a66" stroke-width="8" fill="none" stroke-linecap="round"/>'
      +'<path d="M118 198q16 -18 32 0t32 0" stroke="#3a1d52" stroke-width="7" fill="none" stroke-linecap="round"/>'+seam(122,212,178,212,4,'#3a1d52')
      +'<ellipse cx="76" cy="176" rx="14" ry="8" fill="#f3a6c8" opacity=".6"/><ellipse cx="226" cy="168" rx="12" ry="7" fill="#f3a6c8" opacity=".6"/>'}},
  moa:{n:'Morrie',hat:[128,28,-10],paw:'#8a5a35',art:function(){
    var f='',i;for(i=0;i<9;i++)f+='<path d="M'+(126+((i*37)%40))+' '+(150+i*20)+'l-14 26M'+(176-((i*23)%30))+' '+(160+i*19)+'l12 26" stroke="'+(i%2?'#6a4124':'#a97549')+'" stroke-width="7" stroke-linecap="round"/>';
    return '<path d="M92 340c14 -80 14 -130 10 -210h96c0 90 8 140 34 210z" fill="#8a5a35"/>'+f
      +'<path d="M66 300q80 -30 168 6l0 34h-170z" fill="#b5443c"/><path d="M66 312q80 -30 168 6M64 330q80 -28 172 6" stroke="#f0d9b0" stroke-width="7" fill="none" stroke-dasharray="18 12"/>'
      +'<path d="M146 34c50 0 76 30 74 66c-2 40 -34 62 -76 62s-72 -22 -72 -62s26 -66 74 -66z" fill="#8a5a35"/><path d="M146 40c40 0 62 20 66 46c-16 -14 -38 -20 -66 -20s-50 6 -66 20c4 -26 26 -46 66 -46z" fill="#a97549"/>'
      +'<path d="M118 40q-20 -30 -34 -28M136 34q-6 -30 -18 -34M158 34q6 -28 22 -30" stroke="#5a3820" stroke-width="8" fill="none" stroke-linecap="round"/>'
      +'<path d="M196 92q76 6 92 56q-40 -14 -88 -10z" fill="#e0a75a"/><path d="M200 138q34 -2 60 12q-30 14 -66 6z" fill="#c4863c"/><path d="M200 122q40 0 84 22" stroke="#8b5a1f" stroke-width="5" fill="none"/><circle cx="222" cy="108" r="4" fill="#8b5a1f"/>'
      +bt(112,96,28,'#f08a3c',2)+bt(176,88,17,'#86c5d8',4)+'<path d="M84 64q24 -14 44 -2" stroke="#4a2d18" stroke-width="8" fill="none" stroke-linecap="round"/>'
      +pt(110,196,44,40,-12,'#4f7f62')+seam(170,216,176,268,4,'#4a2d18')}},
  hog:{n:'Pins',hat:[150,66,12],paw:'#d9b08c',art:function(){
    var P='',i,a,x,y,C=['#ef5350','#42a5f5','#ffd54f','#66bb6a','#ec407a','#ffffff','#ff8a50'],r;
    for(i=0;i<19;i++){a=Math.PI*(1.12-i*0.068);a=Math.PI+i*(Math.PI/18);r=i%2?146:128;x=150+Math.cos(a)*r;y=212+Math.sin(a)*r*1.02;P+='<path d="M150 212L'+x.toFixed(1)+' '+y.toFixed(1)+'" stroke="#b9c2cc" stroke-width="5"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="11" fill="'+C[i%7]+'"/><circle cx="'+(x-3).toFixed(1)+'" cy="'+(y-4).toFixed(1)+'" r="3.4" fill="#fff" opacity=".7"/>'}
    return P+'<path d="M36 340c-14 -150 40 -226 114 -226s128 76 114 226z" fill="#7a3b4b"/><path d="M50 340c-10 -130 36 -208 100 -208s110 78 100 208z" fill="#9a4d60"/>'+sw('M62 300c0 -90 34 -150 88 -150s88 60 88 150','#d98fa0',4)
      +'<path d="M150 166c52 0 78 34 76 78c-2 46 -34 72 -76 72s-74 -26 -76 -72c-2 -44 24 -78 76 -78z" fill="#ecc9a4"/><ellipse cx="96" cy="164" rx="22" ry="20" fill="#d9a884"/><ellipse cx="206" cy="164" rx="22" ry="20" fill="#d9a884"/>'
      +bt(116,228,25,'#39404f',4)+bt(182,230,12,'#39404f',2)+'<ellipse cx="150" cy="264" rx="15" ry="11" fill="#2c2430"/><ellipse cx="145" cy="260" rx="4" ry="3" fill="#fff" opacity=".7"/>'
      +'<path d="M134 288q16 12 32 0" stroke="#5a3a35" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="92" cy="268" rx="12" ry="7" fill="#e88a80" opacity=".6"/><ellipse cx="208" cy="268" rx="12" ry="7" fill="#e88a80" opacity=".6"/>'
      +pt(186,190,30,26,18,'#7f9c96')}},
  nev:{n:'Neville',hat:[150,40,-6],paw:'#c98a1e',art:function(){
    var s='',i;for(i=0;i<5;i++)s+='<rect x="70" y="'+(190+i*32)+'" width="160" height="17" fill="'+(i%2?'#4a7f8c':'#8c3f5d')+'"/>';
    return '<path d="M70 340V130q0 -90 80 -90t80 90v210z" fill="#d99a2b"/>'+s+'<path d="M70 340V130q0 -90 80 -90v300z" fill="#fff" opacity=".1"/>'
      +'<path d="M96 206q54 40 108 0" stroke="#6b3a12" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M140 222v44l14 -12l14 12v-44z" fill="#e4574c"/>'
      +bt(112,120,30,'#eef3f0',4)+bt(190,126,22,'#6fb7e0',2)+'<path d="M80 80q24 -20 48 -6M172 92q16 -10 34 0" stroke="#6b3a12" stroke-width="8" fill="none" stroke-linecap="round"/>'
      +'<circle cx="138" cy="172" r="5" fill="#6b3a12"/><circle cx="164" cy="172" r="5" fill="#6b3a12"/>'+pt(178,50,40,36,16,'#5d8a55')}}
};
var CAKE='<path d="M0 26L86 0L112 40L18 62z" fill="#ffe3ee"/><path d="M18 62L112 40V84L20 108z" fill="#f2c27b"/><path d="M19 80L112 58V68L19 92z" fill="#e4574c"/><path d="M0 26L18 62L20 108L2 74z" fill="#ffb7d2"/><circle cx="58" cy="22" r="12" fill="#d32f2f"/><circle cx="54" cy="18" r="3.4" fill="#fff" opacity=".8"/>';
/* o: hat (party hat on, crooked), cake (icing round the mouth and a slice), helm (space bubble) */
function toy(id,o){var t=TOY[id],h=t.hat;o=o||{};
  return '<svg viewBox="0 0 300 340" width="100%" height="100%" style="overflow:visible">'+t.art()
    +(o.hat?'<g transform="translate('+h[0]+' '+(h[1]+14)+') rotate('+h[2]*(o.hat===2?-2.6:1.6)+')"><path d="M-36 0L0 -86L36 0q-36 14 -72 0z" fill="#ff5a7a"/><path d="M-27 -20l46 -24l-7 -16l-30 16zM-34 -2q20 8 40 7l28 -16l-6 -14z" fill="#ffd54f"/><circle cx="0" cy="-88" r="13" fill="#7fd1c7"/></g>':'')
    +(o.cake?'<g transform="translate(0 '+(id==='hog'?40:0)+')"><circle cx="118" cy="226" r="9" fill="#ffe3ee"/><circle cx="184" cy="214" r="7" fill="#ffe3ee"/><circle cx="198" cy="236" r="10" fill="#ffb7d2"/><circle cx="104" cy="250" r="6" fill="#f2c27b"/><g transform="translate(150 230) rotate(-8)">'+CAKE+'</g></g>':'')
    +(o.helm?'<circle cx="150" cy="150" r="146" fill="#bfe8ff" opacity=".22"/><circle cx="150" cy="150" r="146" fill="none" stroke="#dff3ff" stroke-width="8"/><path d="M50 96q22 -44 66 -58" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" opacity=".85"/><rect x="60" y="286" width="180" height="34" rx="17" fill="#cfd8dc"/><rect x="60" y="300" width="180" height="8" fill="#ff8a50"/>':'')
    +'</svg>'}
function paws(c){return '<svg viewBox="0 0 60 150" width="100%" height="100%"><g><rect x="-20" y="8" width="62" height="38" rx="19" fill="'+c+'"/><path d="M22 18h14M22 27h16M22 36h14" stroke="#1b1030" stroke-width="3" opacity=".55"/><rect x="-20" y="100" width="56" height="38" rx="19" fill="'+c+'"/><path d="M18 110h14M18 119h16M18 128h14" stroke="#1b1030" stroke-width="3" opacity=".55"/></g></svg>'}
/* ---------------------------- THE PAPERS ----------------------------
   Ten wrapping papers, 400 x 400 each. part: '' whole, 'L' or 'R' one
   torn half (the tear is a zigzag down the middle). */
var ZIG=[[0,206],[34,176],[66,222],[98,184],[130,228],[164,178],[196,216],[230,182],[262,226],[296,186],[330,220],[364,180],[400,204]];
function zig(part){var s='',i;for(i=0;i<ZIG.length;i++)s+=(i?'L':'')+ZIG[i][1]+' '+ZIG[i][0];return part==='L'?'M-60 0L'+s+'L-60 400z':'M460 0L'+s+'L460 400z'}
function rep(n,f){var h='',i;for(i=0;i<n;i++)h+=f(i);return h}
function rb(c,d){ /* ribbon and bow */
  return '<path d="M178 0h44v400h-44z" fill="'+c+'"/><path d="M0 178h400v44H0z" fill="'+c+'"/><path d="M186 0v400M214 0v400M0 186h400M0 214h400" stroke="'+d+'" stroke-width="3" opacity=".6"/>'
    +'<path d="M200 200C150 120 70 130 88 178c10 34 70 34 112 22zM200 200C250 120 330 130 312 178c-10 34 -70 34 -112 22z" fill="'+c+'" stroke="'+d+'" stroke-width="5"/><path d="M200 200l-52 74l26 -4l8 26zM200 200l52 74l-26 -4l-8 26z" fill="'+c+'" stroke="'+d+'" stroke-width="5"/><ellipse cx="124" cy="172" rx="22" ry="12" fill="'+d+'" opacity=".55"/><ellipse cx="276" cy="172" rx="22" ry="12" fill="'+d+'" opacity=".55"/><rect x="176" y="176" width="48" height="46" rx="14" fill="'+c+'" stroke="'+d+'" stroke-width="5"/>'}
var PAPER={
  stripes:function(c){return '<rect width="400" height="400" fill="'+c+'"/>'+rep(8,function(i){return '<path d="M'+(i*100-300)+' 400l400 -400h36l-400 400z" fill="#fff" opacity=".85"/>'})+rb('#ffd54f','#b8860b')},
  brown:function(){return '<rect width="400" height="400" fill="#c79a63"/><path d="M0 60h400M0 130h400M0 290h400M0 350h400" stroke="#b78a54" stroke-width="3"/><path d="M196 0v400M206 0v400M0 196h400M0 206h400" stroke="#f5e7c8" stroke-width="5"/><path d="M200 200q-60 -60 -70 -8q4 30 70 8q60 -60 70 -8q-4 30 -70 8l-30 60M200 200l34 58" stroke="#f5e7c8" stroke-width="7" fill="none"/>'
    +'<g font-family="sans-serif" font-weight="900" fill="none" stroke="#b3261e" stroke-width="5"><g transform="rotate(-9 96 90)"><rect x="18" y="58" width="150" height="58" rx="8"/><text x="93" y="98" font-size="22" textLength="132" lengthAdjust="spacingAndGlyphs" text-anchor="middle" fill="#b3261e" stroke="none">FRAGILE-ISH</text></g><g transform="rotate(7 304 318)"><rect x="232" y="284" width="148" height="64" rx="8"/><text x="306" y="311" font-size="22" text-anchor="middle" fill="#b3261e" stroke="none">THIS WAY</text><text x="306" y="337" font-size="24" text-anchor="middle" fill="#b3261e" stroke="none">DOWN</text></g></g>'
    +'<g transform="rotate(5 310 92)"><rect x="262" y="48" width="96" height="84" fill="#7f9c96"/><rect x="268" y="54" width="84" height="72" fill="#eef3f0"/><circle cx="310" cy="88" r="22" fill="#8d5bb0"/><circle cx="302" cy="86" r="7" fill="#fff"/><circle cx="319" cy="86" r="4" fill="#fff"/></g>'},
  lights:function(){var C=['#ff5a7a','#ffd54f','#66d9c2','#6fb7ff','#ffa64d'],s='',k=0,r,i,x,y;
    for(r=0;r<4;r++){s+='<path d="M0 '+(50+r*92)+'q50 44 100 0t100 0t100 0t100 0" stroke="#10243a" stroke-width="5" fill="none"/>';for(i=0;i<8;i++){x=25+i*50;y=(i%2?28:72)+r*92+(i%2?0:0);s+='<circle cx="'+x+'" cy="'+(y+6)+'" r="22" fill="'+C[k%5]+'" opacity=".22"/><ellipse cx="'+x+'" cy="'+(y+8)+'" rx="10" ry="14" fill="'+C[k%5]+'"/><rect x="'+(x-6)+'" y="'+(y-10)+'" width="12" height="9" rx="3" fill="#10243a"/>';k++}}
    return '<rect width="400" height="400" fill="#2f4a6b"/>'+rep(10,function(i){return '<path d="M'+(i*42)+' 0v400" stroke="#294160" stroke-width="16"/>'})+s+rb('#e4574c','#8e2a22')},
  felt:function(){var C=['#e4574c','#4fa3a5','#f6d365','#8d5bb0','#7f9c96','#f2a65a','#5f7488','#d98fa0','#66a05b'],s='',r,i;
    for(r=0;r<4;r++)for(i=0;i<4;i++){s+='<rect x="'+i*100+'" y="'+r*100+'" width="100" height="100" fill="'+C[(i*5+r*3)%9]+'"/><rect x="'+(i*100+9)+'" y="'+(r*100+9)+'" width="82" height="82" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="11 8" opacity=".75"/>';}
    return s+bt(50,50,24,'#fff',4)+bt(350,150,20,'#17404a',2)+bt(150,350,22,'#fff3c4',4)+bt(350,350,26,'#e4574c',2)+bt(50,250,17,'#2c2430',4)+rb('#fff3e0','#c9a27a')},
  sponge:function(){var s='',i;for(i=0;i<40;i++)s+='<circle cx="'+((i*73)%400)+'" cy="'+(130+(i*47)%260)+'" r="'+(3+i%4)+'" fill="#c98f45" opacity=".55"/>';
    return '<rect width="400" height="400" fill="#f0bf73"/><rect y="205" width="400" height="26" fill="#d8433b"/><rect y="231" width="400" height="16" fill="#fff4e6"/><rect y="320" width="400" height="22" fill="#d8433b"/><rect y="342" width="400" height="12" fill="#fff4e6"/>'+s
      +'<path d="M0 0h400v96q-16 40 -34 0q-10 -20 -24 4q-14 74 -36 0q-12 -22 -28 0q-14 34 -34 0q-10 -14 -22 4q-16 90 -40 0q-12 -20 -26 0q-14 44 -34 0q-10 -18 -26 2q-14 60 -36 0q-12 -22 -26 0q-10 24 -34 -10z" fill="#ffb7d2"/>'
      +rep(26,function(i){return '<rect x="'+((i*61+12)%380)+'" y="'+(10+(i*29)%70)+'" width="20" height="7" rx="3.5" fill="'+['#7fd1c7','#ffd54f','#ffffff','#8d5bb0','#e4574c'][i%5]+'" transform="rotate('+(i*47)%180+' '+((i*61+22)%380)+' '+(13+(i*29)%70)+')"/>'})},
  news:function(){var L=function(x,y,w,n){return rep(n,function(i){return '<rect x="'+x+'" y="'+(y+i*13)+'" width="'+(i===n-1?w*0.6:w)+'" height="6" fill="#8b8578"/>'})};
    return '<rect width="400" height="400" fill="#efe9da"/><g font-family="Georgia,serif" font-weight="900" fill="#26221c" text-anchor="middle"><text x="200" y="50" font-size="38" textLength="350" lengthAdjust="spacingAndGlyphs">The Daily Fridge</text><path d="M14 62h372M14 68h372" stroke="#26221c" stroke-width="3"/><text x="200" y="106" font-size="25" textLength="364" lengthAdjust="spacingAndGlyphs">PARCEL REFUSES TO END</text><text x="200" y="133" font-size="16" textLength="340" lengthAdjust="spacingAndGlyphs">Sheep questioned. Sheep ate the questions.</text></g>'
      +L(16,152,112,8)+L(272,152,112,8)+'<rect x="142" y="148" width="116" height="104" fill="#cfc6b2"/><g transform="translate(152 152) scale(.32)">'+TOY.sheep.art()+'</g><g font-family="Georgia,serif" font-weight="900" fill="#26221c" text-anchor="middle"><text x="110" y="284" font-size="16" textLength="150" lengthAdjust="spacingAndGlyphs">Weather: crumbs</text><text x="292" y="284" font-size="16" textLength="176" lengthAdjust="spacingAndGlyphs">Lost: one leg (octopus)</text></g>'
      +L(16,298,176,7)+L(208,298,176,7)+'<path d="M0 0h400v400H0z" fill="none"/><path d="M130 0l-4 400M270 0l6 400" stroke="#d6cdb8" stroke-width="4"/>'},
  space:function(){return '<rect width="400" height="400" fill="#141a3c"/>'+rep(60,function(i){return '<circle cx="'+((i*97)%400)+'" cy="'+((i*61)%400)+'" r="'+(1.5+(i%4))+'" fill="#fff" opacity="'+(0.4+(i%3)*0.3)+'"/>'})
    +'<circle cx="92" cy="96" r="44" fill="#ff8a65"/><circle cx="78" cy="84" r="10" fill="#e06a48"/><circle cx="108" cy="110" r="7" fill="#e06a48"/><ellipse cx="92" cy="98" rx="74" ry="16" fill="none" stroke="#ffe0b2" stroke-width="8" transform="rotate(-18 92 98)"/><circle cx="318" cy="304" r="54" fill="#66d9c2"/><path d="M272 290q46 20 92 -4M268 318q50 18 98 -6" stroke="#3aa793" stroke-width="10" fill="none"/><circle cx="312" cy="82" r="22" fill="#f6d365"/><path d="M60 300l26 -60l26 60l-14 -6h-24z" fill="#e9eef2"/><circle cx="86" cy="272" r="7" fill="#6fb7ff"/><path d="M78 302l8 26l8 -26z" fill="#ffa64d"/>'+rb('#8f7bff','#4a3bb0')},
  comic:function(){return '<rect width="400" height="400" fill="#ffd23f"/>'+rep(100,function(i){return '<circle cx="'+(20+(i%10)*40+(Math.floor(i/10)%2?20:0))+'" cy="'+(20+Math.floor(i/10)*40)+'" r="'+(4+Math.floor(i/10))+'" fill="#ff6b4a"/>'})
    +'<path d="M200 60l28 64l62 -38l-12 70l78 4l-58 44l58 48l-78 0l10 72l-60 -40l-28 66l-28 -66l-60 40l10 -72l-78 0l58 -48l-58 -44l78 -4l-12 -70l62 38z" fill="#fff" stroke="#17101f" stroke-width="9" stroke-linejoin="round"/><text x="200" y="222" font-family="sans-serif" font-weight="900" font-size="54" text-anchor="middle" fill="#2f6fe0" stroke="#17101f" stroke-width="2" transform="rotate(-8 200 205)">RIIIP?</text>'},
  nev:function(){var s='',i;function tube(x,y,w,h,v){var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#d99a2b"/>',n=Math.floor((v?h:w)/40),k;for(k=0;k<n;k++)r+=v?'<rect x="'+x+'" y="'+(y+k*40)+'" width="'+w+'" height="18" fill="'+(k%2?'#4a7f8c':'#8c3f5d')+'"/>':'<rect x="'+(x+k*40)+'" y="'+y+'" width="18" height="'+h+'" fill="'+(k%2?'#4a7f8c':'#8c3f5d')+'"/>';return r}
    for(i=0;i<49;i++)s+='<circle cx="'+(28+(i%7)*58)+'" cy="'+(28+Math.floor(i/7)*58)+'" r="9" fill="#fff"/>';
    return '<rect width="400" height="400" fill="#7fd1c7"/>'+s+tube(172,0,56,400,1)+tube(0,172,400,56,0)+'<g transform="translate(110 70) scale(.6)">'+TOY.nev.art()+'</g>'},
  gold:function(){return '<rect width="400" height="400" fill="#f6c343"/><path d="M0 400L400 0H250L0 250z" fill="#ffe08a" opacity=".8"/>'+rep(16,function(i){return '<path d="M'+(50+(i%4)*100)+' '+(34+Math.floor(i/4)*100)+'l6 14l14 2l-10 10l3 14l-13 -7l-13 7l3 -14l-10 -10l14 -2z" fill="#fff" opacity=".75"/>'})+rb('#e4574c','#8e2a22')}
};
function paper(id,c,part){
  var k='bdz'+(part||'a'),cl=part?'<defs><clipPath id="'+k+'"><path d="'+zig(part)+'"/></clipPath></defs>':'';
  return '<svg viewBox="0 0 400 400" width="100%" height="100%">'+cl+'<g'+(part?' clip-path="url(#'+k+')"':'')+'>'+PAPER[id](c)
    +'<path d="M0 0h400v14H0zM0 0h14v400H0z" fill="#fff" opacity=".22"/><path d="M0 386h400v14H0zM386 0h14v400h-14z" fill="#000" opacity=".2"/><path d="M0 0l60 60M400 0l-60 60" stroke="#000" stroke-width="3" opacity=".08"/></g>'
    +(part?'<path d="'+zig(part)+'" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" opacity=".9"/>':'')+'</svg>'}

/* ---------------------------- THE PICTURES ---------------------------- */
function bulbs(w,y,n,cls){var C=['#ff5a7a','#ffd54f','#66d9c2','#6fb7ff','#ffa64d'],s='<path d="M0 '+y,i,st=w/n;for(i=0;i<n;i++)s+='q'+(st/2)+' 40 '+st+' 0';s+='" stroke="#1b2a1f" stroke-width="5" fill="none"/>';
  for(i=0;i<n;i++)s+='<g class="'+(cls||'')+(i%3)+'"><circle cx="'+(st*i+st/2)+'" cy="'+(y+34)+'" r="30" fill="'+C[i%5]+'" opacity=".28"/><ellipse cx="'+(st*i+st/2)+'" cy="'+(y+36)+'" rx="12" ry="17" fill="'+C[i%5]+'"/></g>';return s}
function cat(x,y,c,sc){return '<g transform="translate('+x+' '+y+') scale('+sc+')"><path d="M0 60q-6 -46 30 -48l4 -20l16 14q10 -2 18 0l16 -14l4 20q18 12 10 44q46 -2 60 24q8 26 -30 24h-110q-26 -6 -18 -44z" fill="'+c+'"/><path d="M34 34q8 6 16 0M66 34q8 6 16 0" stroke="#1b1020" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 46l8 0l-4 6z" fill="#e88a9a"/><path d="M158 84q40 0 34 -34" stroke="'+c+'" stroke-width="15" fill="none" stroke-linecap="round"/></g>'}
function room(after){ /* a cosy living room, 1000 x 1000 */
  return '<svg viewBox="0 0 1000 1000" width="100%" height="100%"><rect width="1000" height="1000" fill="#3f4f7a"/>'+rep(10,function(i){return '<rect x="'+(i*100+10)+'" width="44" height="780" fill="#465889"/>'})
    +'<rect y="760" width="1000" height="26" fill="#e8dcc8"/><rect y="786" width="1000" height="214" fill="#7a5238"/><path d="M0 850h1000M0 920h1000M180 786v64M520 850v70M760 786v64M300 920v80" stroke="#64402a" stroke-width="5"/>'
    +'<ellipse cx="500" cy="900" rx="400" ry="70" fill="#c25b52"/><ellipse cx="500" cy="900" rx="330" ry="50" fill="none" stroke="#f3d9b0" stroke-width="9" stroke-dasharray="26 16"/>'
    +'<rect x="90" y="250" width="230" height="260" rx="10" fill="#f3e9d8"/><rect x="108" y="268" width="194" height="224" fill="#16204a"/><circle cx="250" cy="330" r="30" fill="#ffe9a8"/><path d="M205 268v224M108 380h194" stroke="#f3e9d8" stroke-width="10"/><path d="M70 236h66q-6 160 -50 296h-30zM340 236h-66q6 160 50 296h30z" fill="#b5443c"/>'
    +'<rect x="640" y="230" width="230" height="210" rx="8" fill="#b8863b"/><rect x="658" y="248" width="194" height="174" fill="#dfe9df"/><svg x="668" y="252" width="174" height="170" viewBox="0 0 300 300">'+TOY.walrus.art()+'</svg>'
    +'<rect x="250" y="600" width="500" height="150" rx="40" fill="#4f8a7d"/><rect x="210" y="650" width="110" height="170" rx="36" fill="#5c9c8e"/><rect x="680" y="650" width="110" height="170" rx="36" fill="#5c9c8e"/><rect x="300" y="700" width="400" height="110" rx="20" fill="#69ac9d"/><path d="M500 706v98" stroke="#4f8a7d" stroke-width="6"/>'
    +(after?'<svg x="300" y="540" width="150" height="170" viewBox="0 0 300 340">'+toyIn('octo')+'</svg><svg x="425" y="540" width="150" height="170" viewBox="0 0 300 340">'+toyIn('sheep')+'</svg><svg x="550" y="540" width="150" height="170" viewBox="0 0 300 340">'+toyIn('hog')+'</svg><rect x="300" y="702" width="400" height="108" rx="20" fill="#69ac9d"/>':'<rect x="560" y="640" width="96" height="86" rx="18" fill="#f6d365" transform="rotate(14 600 680)"/>')
    +'<rect x="846" y="560" width="12" height="250" fill="#2b2338"/><path d="M790 570l24 -110h76l24 110z" fill="#ffe08a"/><ellipse cx="852" cy="810" rx="46" ry="12" fill="#2b2338"/><circle cx="852" cy="560" r="150" fill="#ffe9a8" opacity=".13"/>'
    +cat(300,862,'#2f2b36',0.9)+cat(490,880,'#d98a45',0.9)+cat(680,858,'#9aa0aa',0.9)+bulbs(1000,60,10,'bl')+'</svg>'}
function toyIn(id){return TOY[id].art()}
var HERO=function(c){ /* the Party Warden, our own hero: party-hat helmet, blanket cape, clipboard */
  return '<path d="M96 120q-70 90 -60 210l60 -26l28 34l36 -28l40 30l24 -36l54 26q4 -130 -66 -210z" fill="#f6d365"/><path d="M60 300q14 -100 48 -150M250 300q-12 -96 -46 -150" stroke="#d9a62e" stroke-width="8" fill="none"/>'
    +'<path d="M112 250l-10 110h38l14 -84l14 84h38l-10 -110z" fill="#2b2f4a"/><path d="M96 344h46v26h-54q0 -18 8 -26zM166 344h46q8 8 8 26h-54z" fill="'+c+'"/>'
    +'<path d="M104 132q50 -20 100 0l8 130q-58 22 -116 0z" fill="'+c+'"/><path d="M98 236q56 18 112 0l2 24q-58 20 -116 0z" fill="#2b2f4a"/><circle cx="154" cy="248" r="13" fill="#ffd54f"/><path d="M154 150l10 20l22 3l-16 16l4 22l-20 -10l-20 10l4 -22l-16 -16l22 -3z" fill="#fff"/>'
    +'<path d="M104 140q-46 20 -40 74l34 26l12 -16l-18 -22z" fill="'+c+'"/><circle cx="102" cy="238" r="16" fill="#fff"/><path d="M204 140q50 -14 66 -66l-24 -12q-14 34 -50 44z" fill="'+c+'"/><circle cx="262" cy="60" r="17" fill="#fff"/><path d="M258 46v-34" stroke="#fff" stroke-width="13" stroke-linecap="round"/>'
    +'<g transform="rotate(-12 60 250)"><rect x="24" y="210" width="72" height="92" rx="7" fill="#a56a38"/><rect x="32" y="222" width="56" height="74" fill="#fff"/><path d="M38 238h10M38 254h10M38 270h10" stroke="#2e7d32" stroke-width="7"/><path d="M54 238h28M54 254h24M54 270h28" stroke="#8b95a1" stroke-width="5"/><rect x="46" y="204" width="28" height="14" rx="5" fill="#cfd8dc"/></g>'
    +'<circle cx="154" cy="88" r="46" fill="#f0c7a0"/><path d="M106 84q0 -46 48 -48t48 48q-10 -14 -48 -14t-48 14z" fill="'+c+'"/><path d="M108 82q46 -18 92 0q2 28 -24 26q-14 -2 -22 -12q-8 10 -22 12q-26 2 -24 -26z" fill="#2b2f4a"/><ellipse cx="134" cy="91" rx="10" ry="8" fill="#fff"/><ellipse cx="175" cy="91" rx="10" ry="8" fill="#fff"/><circle cx="136" cy="92" r="4" fill="#17101f"/><circle cx="177" cy="92" r="4" fill="#17101f"/><path d="M138 116q18 12 34 -2" stroke="#8a4b2d" stroke-width="5" fill="none" stroke-linecap="round"/>'
    +'<path d="M126 40l28 -62l28 62q-28 12 -56 0z" fill="#ff5a7a"/><path d="M136 18l28 -14l8 18l-42 16z" fill="#ffd54f"/><circle cx="154" cy="-22" r="11" fill="#7fd1c7"/>'};
function tn(id,x,y,s,r,o){return '<g transform="translate('+x+' '+y+') scale('+s+') rotate('+(r||0)+' 150 170)">'+TOY[id].art()+(o||'')+'</g>'}
function sky(a,b){return '<rect width="500" height="420" fill="'+a+'"/>'+rep(56,function(i){return '<circle cx="'+(20+(i%8)*66+(Math.floor(i/8)%2?33:0))+'" cy="'+(20+Math.floor(i/8)*62)+'" r="'+(3+Math.floor(i/8)*1.7)+'" fill="'+b+'"/>'})}
function burst(x,y,s,c){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 -100l22 58l54 -34l-14 60l66 0l-52 38l44 46l-64 -4l6 60l-46 -38l-30 54l-20 -58l-56 24l22 -54l-62 -14l52 -36l-36 -50l62 8z" fill="'+c+'" stroke="#17101f" stroke-width="7" stroke-linejoin="round"/>'}
var COMIC=[
  function(){return sky('#8fd3ff','#6fbdf2')+tn('sheep',-6,150,0.62,-16)+tn('walrus',160,126,0.68,6)+tn('octo',340,160,0.58,20)+'<rect y="334" width="500" height="90" fill="#f2a65a"/><path d="M0 334h500" stroke="#17101f" stroke-width="6"/>'+'<g transform="translate(120 60) rotate(-24)">'+CAKE+'</g><g transform="translate(330 40) rotate(38) scale(.8)">'+CAKE+'</g>'+burst(260,90,0.76,'#ffd23f')+'<text x="262" y="102" font-family="sans-serif" font-weight="900" font-size="31" text-anchor="middle" transform="rotate(-8 262 95)">SPLAT!</text>'},
  function(c){return sky('#ffb199','#ff8f70')+'<path d="M250 420L-60 -40h180zM250 420L560 -40h-180z" fill="#fff" opacity=".35"/><g transform="translate(110 54) scale(.98)">'+HERO(c)+'</g>'},
  function(){return sky('#c9b6ff','#ac93f5')+'<g transform="translate(-190 -20) scale(2.1)"><path d="M108 82q46 -18 92 0q2 28 -24 26q-14 -2 -22 -12q-8 10 -22 12q-26 2 -24 -26z" fill="#2b2f4a"/><ellipse cx="134" cy="91" rx="12" ry="9" fill="#fff"/><ellipse cx="175" cy="91" rx="12" ry="9" fill="#fff"/><circle cx="138" cy="92" r="5" fill="#17101f"/><circle cx="179" cy="92" r="5" fill="#17101f"/></g><path d="M200 170L500 200v190L200 190z" fill="#fff3a8" opacity=".75"/>'+tn('sheep',190,262,0.42,0)+tn('walrus',290,262,0.42,0)+tn('octo',388,262,0.42,0)+'<path d="M0 404h500" stroke="#17101f" stroke-width="6"/>'},
  function(c){return sky('#a8e6cf','#83d6b5')+'<rect y="340" width="500" height="80" fill="#f2a65a"/><path d="M0 340h500" stroke="#17101f" stroke-width="6"/><g transform="translate(120 66) scale(.86)">'+HERO(c)+'</g>'+tn('hog',344,232,0.52,0)+tn('sheep',-10,226,0.54,0)+'<g transform="translate(112 354) scale(.6)">'+CAKE+'</g><g transform="translate(306 354) scale(.6)">'+CAKE+'</g><path d="M400 200c-14 -30 -58 -14 -40 18l40 38l40 -38c18 -32 -26 -48 -40 -18z" fill="#ff5a7a" stroke="#17101f" stroke-width="6"/>'}
];
function base(){ /* Candle Base One, 1000 x 760, without its crew and candles */
  return '<svg viewBox="0 0 1000 760" width="100%" height="100%"><ellipse cx="500" cy="770" rx="720" ry="190" fill="#8c86b8"/><ellipse cx="180" cy="676" rx="70" ry="18" fill="#746ea3"/><ellipse cx="850" cy="700" rx="90" ry="22" fill="#746ea3"/><path d="M110 640V400q0 -330 390 -330t390 330v240z" fill="#cfd8e6"/><path d="M150 622V402q0 -290 350 -290t350 290v220z" fill="#24305f"/><path d="M150 402q0 -290 350 -290t350 290v40H150z" fill="#2d3c75"/>'
    +'<rect x="90" y="612" width="820" height="50" rx="16" fill="#9fb0c8"/>'+rep(9,function(i){return '<circle cx="'+(140+i*90)+'" cy="637" r="9" fill="#6b7b95"/>'})+'<path d="M260 160q100 -60 200 -60" stroke="#fff" stroke-width="16" opacity=".5" fill="none" stroke-linecap="round"/><rect x="476" y="10" width="14" height="70" fill="#9fb0c8"/><circle cx="483" cy="10" r="14" fill="#ff5a7a"/>'
    +'<rect x="360" y="520" width="280" height="92" rx="14" fill="#ffb7d2"/><path d="M360 548q18 40 36 0q18 34 36 0q18 44 36 0q18 30 36 0q18 44 36 0q18 34 36 0q18 40 64 0v-16q0 -14 -14 -14H374q-14 0 -14 14z" fill="#fff4f8"/><rect x="336" y="604" width="328" height="16" rx="8" fill="#e9eef2"/></svg>'}
function candle(lit){return '<svg viewBox="0 0 40 130" width="100%" height="100%"><rect x="11" y="50" width="18" height="80" rx="4" fill="#7fd1c7"/><path d="M11 72l18 -12M11 94l18 -12M11 116l18 -12" stroke="#fff" stroke-width="6"/><path d="M20 50v-10" stroke="#2b2338" stroke-width="4"/>'+(lit?'<path d="M20 2q16 20 0 40q-16 -20 0 -40z" fill="#ffb300"/><path d="M20 16q8 12 0 24q-8 -12 0 -24z" fill="#fff59d"/>':'<path d="M20 36q-10 -10 0 -18q9 -8 0 -16" stroke="#dfe6ee" stroke-width="4" fill="none" opacity=".8"/>')+'</svg>'}

/* ------------------------------ LOOK ------------------------------
   Sizes are in em. The whole show is laid out for a screen 108 em wide
   (1em = 10 px on the fridge) and scales to any other screen. */
var CSS=''
+'#bds,#bdp{position:fixed;left:0;top:0;right:0;bottom:0;overflow:hidden;z-index:9000;color:#fff;font-family:sans-serif;font-weight:800;text-align:center;line-height:1.25;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}'
+'#bds *,#bdp *,#hbday *,#bdh *{box-sizing:border-box}#bds button,#bdp button{font-size:inherit;line-height:1.25;cursor:pointer}'
+'#bds{background:#2a1b45;background:-webkit-linear-gradient(top,#1b1236 0%,#3a2459 70%,#2b1a40 70.2%,#1c102b 100%);background:linear-gradient(to bottom,#1b1236 0%,#3a2459 70%,#2b1a40 70.2%,#1c102b 100%);cursor:pointer}'
+'#bds .warm{position:absolute;left:0;top:0;right:0;bottom:0;opacity:0;transition:opacity 1.6s;background:#ffe3b0;background:-webkit-linear-gradient(top,#ffd27a 0%,#ffeccb 70%,#d99a5b 70.2%,#b9773c 100%);background:linear-gradient(to bottom,#ffd27a 0%,#ffeccb 70%,#d99a5b 70.2%,#b9773c 100%)}'
+'#bds .in,#bds .fx{position:absolute;left:0;top:0;right:0;bottom:0}#bds .fx{pointer-events:none;overflow:hidden}'
+'#bds .x{position:absolute;right:1.5em;top:1.5em;z-index:90;width:8.4em;height:8.4em;border:0;border-radius:50%;background:rgba(0,0,0,.38);color:#fff;font-family:sans-serif}#bds .x b{font-size:4.6em;line-height:1}'
+'#bds .try{position:absolute;left:1.5em;top:1.5em;z-index:90;background:#ffd54f;color:#1d2633;padding:1em 2em;border-radius:9em}#bds .try b{font-size:2.6em}'
+'#bds .say{position:absolute;left:50%;top:11em;width:96em;margin-left:-48em;z-index:20;animation:bdpop .5s ease-out both}#bds .say b{display:block;font-size:6.4em;font-weight:900;line-height:1.12;text-shadow:0 .06em 0 rgba(0,0,0,.35)}#bds .say i{display:block;font-style:normal;font-size:4em;margin-top:.45em;opacity:.95;text-shadow:0 .06em 0 rgba(0,0,0,.3)}'
+'#bds .tap{position:absolute;left:0;right:0;bottom:5em;z-index:20;pointer-events:none;opacity:0;animation:bdfade .6s 2.2s ease-out both}#bds .tap b{display:inline-block;font-size:4.2em;padding:.4em 1.2em;border-radius:9em;background:rgba(0,0,0,.42);animation:bdpulse 1.8s ease-in-out infinite}'
+'@keyframes bdfade{0%{opacity:0}100%{opacity:1}}@keyframes bdpulse{0%,100%{opacity:.7}50%{opacity:1}}'
+'@keyframes bdpop{0%{opacity:0;transform:scale(.6)}65%{opacity:1;transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}'
/* parcel */
+'#bds .par{position:absolute;left:50%;top:50%;z-index:10;animation:bdland .7s ease-out both}#bds .par .sh{position:absolute;left:4%;right:4%;bottom:-5%;height:12%;border-radius:50%;background:#000;opacity:.35}#bds .par .wb{position:absolute;left:0;top:0;right:0;bottom:0;transform-origin:50% 100%;animation:bdwob 3.4s 1s ease-in-out infinite}#bds .par svg{position:absolute;left:0;top:0;border-radius:2em}'
+'@keyframes bdland{0%{opacity:0;transform:scale(.2)}60%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}'
+'@keyframes bdwob{0%,62%,100%{transform:rotate(0)}68%{transform:rotate(-3deg)}76%{transform:rotate(3deg)}84%{transform:rotate(-2deg)}92%{transform:rotate(1deg)}}'
+'#bds .half{position:absolute;z-index:40;transition:transform 1s cubic-bezier(.4,0,.8,.6),opacity 1s ease-in;pointer-events:none}'
+'#bds .scrap{position:absolute;z-index:41;width:3em;height:2.2em;border-radius:.4em;transition:transform .9s cubic-bezier(.1,.7,.4,1),opacity .9s ease-in;pointer-events:none}'
+'#bds .cnt{position:absolute;left:0;right:0;bottom:16em;z-index:5;pointer-events:none}#bds .cnt b{font-size:3.2em;opacity:.8}'
/* toys that peek */
+'.bdk{position:absolute;width:0;height:0;z-index:30}.bdk.L{left:0}.bdk.R{right:0}'
+'.bdk .ps{position:absolute;left:-17em;top:-38.5em;width:34em;height:38.5em;transform-origin:50% 100%;transition:transform .9s cubic-bezier(.3,1.3,.5,1)}'
+'.bdk.L .ps{transform:translateX(-46em) rotate(74deg)}.bdk.R .ps{transform:translateX(46em) rotate(-74deg)}'
+'.bdk.L.kin .ps{transform:translateX(-4em) rotate(74deg)}.bdk.R.kin .ps{transform:translateX(4em) rotate(-74deg)}'
+'.bdk.L.kout .ps{transition:transform .28s ease-in;transform:translateX(-46em) rotate(74deg)}.bdk.R.kout .ps{transition:transform .28s ease-in;transform:translateX(46em) rotate(-74deg)}'
+'.bdk .pt{width:100%;height:100%;transform-origin:50% 85%}.bdk.kin .pt{animation:bdcreak 5.2s 1.1s linear infinite}'
+'@keyframes bdcreak{0%,12%{transform:rotate(0)}14%{transform:rotate(-4deg)}16%,34%{transform:rotate(-9deg)}36%{transform:rotate(-3deg)}38%{transform:rotate(6deg)}40%,74%{transform:rotate(14deg)}78%{transform:rotate(5deg)}80%,100%{transform:rotate(0)}}'
+'.bdk .pw{position:absolute;top:-7.5em;width:6em;height:15em;transition:transform .35s ease-out}.bdk.L .pw{left:0;transform:translateX(-8em)}.bdk.R .pw{right:0;transform:translateX(8em) scaleX(-1)}'
+'.bdk.L.kgr .pw{transform:translateX(0)}.bdk.R.kgr .pw{transform:translateX(0) scaleX(-1)}.bdk.L.kout .pw{transform:translateX(-8em)}.bdk.R.kout .pw{transform:translateX(8em) scaleX(-1)}'
+'.bdk .bb{position:absolute;top:17em;width:40em;opacity:0;transition:opacity .3s .7s}.bdk.L .bb{left:2em;text-align:left}.bdk.R .bb{right:2em;text-align:right}.bdk.kin .bb{opacity:1}.bdk.kout .bb{transition:opacity .1s;opacity:0}'
+'.bdk .bb b{display:inline-block;font-size:3.5em;line-height:1.2;padding:.5em .8em;border-radius:.8em;background:#fff;color:#1d2633;text-align:left;box-shadow:0 .15em 0 rgba(0,0,0,.25);font-family:sans-serif;font-weight:800}'
+'.bdk .bb.sg b{background:#f3e0b5;border:.14em solid #8a5a2b;border-radius:.2em;transform:rotate(-4deg);font-weight:900;text-align:center}'
+'#bds .eep{position:absolute;z-index:45;width:40em;margin:-6em 0 0 -20em;pointer-events:none;animation:bdpop .4s ease-out both}#bds .eep b{font-size:8em;font-weight:900;color:#ffd54f;text-shadow:0 .06em 0 #8c3f2d}'
/* scenes */
+'#bds .dk{position:absolute;left:0;top:0;right:0;bottom:0;background:#0a0616;opacity:0;animation:bddim 1s ease-out both}@keyframes bddim{0%{opacity:0}100%{opacity:.93}}'
+'#bds .ey{position:absolute;width:20em;height:9em;margin-left:-10em;animation:bdblink 4.6s linear infinite}@keyframes bdblink{0%,44%,50%,100%{transform:scaleY(1)}47%{transform:scaleY(.06)}}'
+'#bds .mid{position:absolute;left:50%;top:50%}'
+'#bds .rm{position:absolute;left:50%;top:50%;width:92em;height:92em;margin:-42em 0 0 -46em;border-radius:3em;overflow:hidden;border:1.2em solid #f3e9d8;transition:transform 1.5s cubic-bezier(.6,-.2,.3,1.2);animation:bdfade .5s ease-out both}'
+'#bds .bl0{animation:bdlamp 2.6s ease-in-out infinite}#bds .bl1{animation:bdlamp 3.4s .8s ease-in-out infinite}#bds .bl2{animation:bdlamp 4.2s 1.7s ease-in-out infinite}@keyframes bdlamp{0%,60%,100%{opacity:1}75%{opacity:.35}}#bds.gentle .bl0,#bds.gentle .bl1,#bds.gentle .bl2{animation:none}'
+'#bds .bun{position:absolute;left:0;right:0;top:34em;z-index:15;white-space:nowrap;animation:bddrop .8s cubic-bezier(.3,1.4,.5,1) both}#bds .bun span{display:inline-block;position:relative;width:1.28em;padding:.28em 0 .62em;margin:0 .05em;font-weight:900;color:#fff;line-height:1}#bds .bun u{display:block;height:0;border-top:.12em solid #fff;opacity:.6;margin:0 4%}'
+'@keyframes bddrop{0%{transform:translateY(-60em)}100%{transform:translateY(0)}}'
+'#bds .bigt{position:absolute;left:50%;bottom:-2em;width:62em;height:70em;margin-left:-31em;z-index:12;animation:bdrise .8s cubic-bezier(.3,1.3,.5,1) both}@keyframes bdrise{0%{transform:translateY(74em)}100%{transform:translateY(0)}}#bds .munch{animation:bdmunch .7s ease-in-out infinite;transform-origin:50% 100%;width:100%;height:100%}@keyframes bdmunch{0%,100%{transform:scale(1,1)}50%{transform:scale(1.03,.96)}}'
+'#bds .gr{position:absolute;left:50%;top:50%;width:90em;height:75em;margin:-34em 0 0 -45em}#bds .gr .hole{position:absolute;left:0;top:0;right:0;bottom:0;background:#6b3f1d;border-radius:3em}#bds .gr .bk{position:absolute;width:15.1em;height:15.1em;border-radius:1.8em;transition:transform .35s ease-in,opacity .35s;box-shadow:inset 0 -1.2em 0 rgba(0,0,0,.12),inset 0 1em 0 rgba(255,255,255,.3)}#bds .gr .bk.go{transform:scale(.1) rotate(80deg);opacity:0}#bds .gr .fd{position:absolute;width:15em;height:15em}'
+'#bds .plate{position:absolute;left:50%;top:50%;width:104em;height:5em;margin:41.6em 0 0 -52em;border-radius:3em;background:#eef3f6;box-shadow:0 1.2em 0 #b9c6cf}'
+'#bds .sign{position:absolute;left:50%;top:50%;width:98em;margin:-52em 0 0 -49em;background:#f7ecd2;color:#2b2226;border:1.6em solid #8a5a2b;border-radius:3em;padding:3em 3em 4em;text-align:left;animation:bdpop .5s ease-out both}#bds .sign h2{font-size:6.2em;margin:0 0 .3em;text-align:center;color:#8c3f2d;font-weight:900;line-height:1.1}'
+'#bds .rl{position:relative;min-height:27em;padding:2em 1em;border-top:.4em dashed #cdb78c;animation:bdpop .5s .25s ease-out both}#bds .rl .rt{font-size:4.6em;line-height:1.2}#bds .rl .rb{margin-top:1.4em}#bds .rl .st{display:inline-block;border:0;border-radius:2em;margin:0 2em 0 0;padding:1.6em 3em;color:#fff;font-family:sans-serif;font-weight:900}#bds .st b{font-size:3.8em}#bds .st.y{background:#2e7d32}#bds .st.n{background:#b3261e}'
+'#bds .rl .an{font-size:3.6em;margin-top:.45em;color:#5b4a3a;padding-right:9em}#bds .mark{position:absolute;right:1em;bottom:2em;border:.8em solid;border-radius:1.2em;padding:.8em 1.6em;animation:bdstamp .3s ease-in both;background:rgba(247,236,210,.8)}#bds .mark b{font-size:4.4em;letter-spacing:.04em}@keyframes bdstamp{0%{opacity:0;transform:scale(2.4) rotate(-12deg)}100%{opacity:1;transform:scale(1) rotate(-12deg)}}'
+'#bds .bs{position:absolute;left:50%;top:50%;width:104em;height:79em;margin:-34em 0 0 -52em}#bds .cr{position:absolute;width:23em;height:26em;animation:bdfloat 4s ease-in-out infinite}@keyframes bdfloat{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-2.4em) rotate(4deg)}}#bds .bs.low .cr{animation-duration:1.6s}#bds .bs.blown .cr{transition:transform 1s;animation:none}#bds .cd{position:absolute;width:4em;height:13em}#bds .gau{position:absolute;left:50%;top:50%;width:70em;margin:48em 0 0 -35em}#bds .gau b{font-size:3.4em}#bds .gau i{display:inline-block;width:14em;height:4.4em;margin:1em 1em 0;border:.5em solid #dff3ff;border-radius:1em;background:#66d9c2;transition:background .4s}#bds .gau i.o{background:transparent}'
+'#bds .cm{position:absolute;left:50%;top:50%;width:104em;margin:-54em 0 0 -52em;text-align:left}#bds .pn{position:relative;display:inline-block;vertical-align:top;width:50.6em;height:52em;margin:.6em;border:.9em solid #17101f;background:#fff;overflow:hidden;animation:bdpow .4s ease-out both}@keyframes bdpow{0%{opacity:0;transform:scale(1.5) rotate(5deg)}100%{opacity:1;transform:scale(1) rotate(0)}}#bds .pn svg{position:absolute;left:0;bottom:0;width:49em;height:41em}#bds .pn .cp{position:absolute;left:0;right:0;top:0;height:10em;background:#ffe98a;border-bottom:.6em solid #17101f;color:#17101f;padding:.8em 1.2em;z-index:2}#bds .pn .cp b{display:block;font-size:3.1em;line-height:1.15}#bds .pn .bu{position:absolute;z-index:3;background:#fff;color:#17101f;border:.5em solid #17101f;border-radius:3em;padding:.8em 1.6em}#bds .pn .bu b{font-size:3em;line-height:1.1;display:block}'
+'#bds .nv{position:absolute;left:0;width:260em;height:24em;z-index:12}#bds .nv .tb{position:absolute;left:0;top:3.2em;width:230em;height:17.6em;border-radius:10em 0 0 10em;background:#d99a2b;background:-webkit-linear-gradient(left,#d99a2b 0,#d99a2b 34%,#8c3f5d 34%,#8c3f5d 50%,#d99a2b 50%,#d99a2b 84%,#4a7f8c 84%,#4a7f8c 100%);background:linear-gradient(to right,#d99a2b 0,#d99a2b 34%,#8c3f5d 34%,#8c3f5d 50%,#d99a2b 50%,#d99a2b 84%,#4a7f8c 84%,#4a7f8c 100%);background-size:14em 100%;-webkit-background-size:14em 100%}#bds .nv .hd{position:absolute;left:213em;top:-6.7em;width:33em;height:37.4em;transform:rotate(90deg)}'
/* the end */
+'#bds .bow{position:absolute;bottom:0;width:24em;height:27em;z-index:12;animation:bdrise 1s cubic-bezier(.3,1.3,.5,1) both}#bds .bow .bi{width:100%;height:100%;transform-origin:50% 100%;animation:bdbow 3.2s ease-in-out infinite}@keyframes bdbow{0%,40%,100%{transform:rotate(0) scale(1,1)}58%,78%{transform:rotate(9deg) scale(1.06,.72)}}'
+'#bds .cf{position:absolute;top:-4em;width:1.6em;height:2.4em;z-index:14;animation:bdcf 4.4s linear infinite}@keyframes bdcf{0%{opacity:1;transform:translateY(0) rotate(0)}85%{opacity:1}100%{opacity:0;transform:translateY(200em) rotate(760deg)}}'
+'#bds .crd{position:absolute;left:50%;width:92em;margin-left:-46em;z-index:50;background:#fffdf6;color:#2b2226;border:1.2em solid #f6c343;border-radius:3em;padding:4em 5em 3.4em;box-shadow:0 2em 6em rgba(0,0,0,.4);animation:bdpop .7s ease-out both;cursor:default}#bds .crd .ct p{margin:0 0 .75em;line-height:1.36;font-weight:700}#bds .crd .ct p.h{font-size:1.5em;font-weight:900;line-height:1.12;margin-bottom:.5em}#bds .crd .ct p.s{font-weight:900;margin-bottom:.4em}'
+'#bds .go,#bdp .go{display:inline-block;border:0;border-radius:9em;margin:1.2em .8em 0;padding:2em 4em;background:#2b2f4a;color:#fff;font-family:sans-serif}#bds .go b{font-size:3.8em}#bds .go.g{background:#e4574c}'
/* set-up page */
+'#bdp{background:#f4efe6;color:#1d2633;overflow-y:auto;-webkit-overflow-scrolling:touch;text-align:left}#bdp .bx{width:100em;max-width:94%;margin:0 auto;padding:4em 0 8em}#bdp h2{font-size:6em;margin:0 0 .2em;font-weight:900}#bdp p{font-size:3.2em;line-height:1.35;margin:.3em 0 .8em;font-weight:700;color:#46505c}#bdp .stt{background:#fff;border:.5em solid #2e7d32;border-radius:2.4em;padding:2em 2.6em;margin:0 0 2.6em}#bdp .stt p{color:#1d2633;margin:0 0 .5em}'
+'#bdp .rw{background:#fff;border-radius:2.4em;padding:2em 2.4em 2.4em;margin:0 0 1.8em}#bdp .rw .nm{display:inline-block;color:#fff;border-radius:9em;padding:.9em 2.6em;margin:0 0 1.2em}#bdp .rw .nm b{font-size:4em}#bdp button{border:.4em solid #cfd8dc;background:#f5f7f8;color:#1d2633;border-radius:1.8em;padding:1.7em 2.2em;margin:.6em 1em .6em 0;font-family:sans-serif;font-weight:900;min-height:8em}#bdp button b{font-size:3.3em}#bdp button.pri{background:#2e7d32;border-color:#2e7d32;color:#fff}#bdp button.dkb{background:#1d2633;border-color:#1d2633;color:#fff}#bdp h3{font-size:4.2em;margin:.9em 0 .3em}'
+'#bdp textarea{display:block;width:100%;height:11em;font-size:3.6em;line-height:1.35;font-family:sans-serif;font-weight:700;padding:.6em;border:.12em solid #1d2633;border-radius:.6em;color:#1d2633;background:#fff;-webkit-user-select:text;user-select:text}html.bdopen body>#tp{z-index:9500;visibility:visible}'
/* on Home */
+'#hbday{display:block;position:relative;width:100%;margin:14px 0 0;border:0;border-radius:28px;padding:20px 24px 20px 176px;min-height:150px;text-align:left;color:#fff;font-family:inherit;box-shadow:0 10px 26px rgba(60,40,20,.25);cursor:pointer;overflow:hidden}#hbday b{display:block;font-size:34px;font-weight:900;line-height:1.1}#hbday i{display:block;font-style:normal;font-size:22px;font-weight:800;margin-top:8px}#hbday .gp{position:absolute;left:24px;top:16px;width:120px;height:120px;animation:bdwob 3.4s ease-in-out infinite;transform-origin:50% 100%}#hbday.sm{min-height:0;padding:16px 24px;box-shadow:none}#hbday.sm b{font-size:24px}html.fit #hbday{-webkit-flex:none;flex:none}html.fit #hbday b{font-size:46px}html.fit #hbday i{font-size:28px}html.fit #hbday.sm b{font-size:30px}'
+'#bdh{position:fixed;left:0;top:0;right:0;bottom:0;z-index:40;pointer-events:none;overflow:hidden}#bdh .bdk{pointer-events:auto}#bdh .ps,#bdh .bb{cursor:pointer}'
+'.bdrest{color:#ffd54f}';
/* older browsers need -webkit- names for moving things: add them to every rule */
function pre(c){
  c=c.replace(/(^|[;{])(transform-origin|transform|animation-duration|animation|transition)\s*:\s*([^;}]+)/g,function(m,a,p,v){return a+'-webkit-'+p+':'+(p==='transition'?v.replace(/transform/g,'-webkit-transform'):v)+';'+p+':'+v});
  return c.replace(/@keyframes (\w+)\{((?:[^{}]*\{[^{}]*\})*)\}/g,function(m,n,b){return '@-webkit-keyframes '+n+'{'+b+'}'+m});
}

/* ----------------------------- THE STAGE ----------------------------- */
/* it sits beside the page, not inside it, so Home's own zoom and hiding rules never touch it */
var HOST=root,R=null,I=null,P=null,T=[],W=0,H=0,U=10;
function later(fn,ms){var t=setTimeout(function(){if(R)try{fn()}catch(e){}},ms);T.push(t);return t}
function clearT(){var i;for(i=0;i<T.length;i++)clearTimeout(T[i]);T=[]}
function size(){W=window.innerWidth||1080;H=window.innerHeight||1920;U=Math.min(W/108,H/170);if(R)R.style.fontSize=U+'px'}
function say(a,b){var s=I.querySelector('.say'),h='<b>'+a+'</b>'+(b?'<i>'+b+'</i>':'');if(s)s.parentNode.removeChild(s);mk('div','say',h,I)}
function hint(t){var h=I.querySelector('.tap');if(h)h.parentNode.removeChild(h);mk('div','tap','<b>'+(t||'Tap anywhere')+'</b>',I)}
/* a toy leans in from the side: paws first, then the rest of it.
   o: t toy, s side, y how far down (%), hat, cake, line, sign, wait (ms) */
function peek(par,o){
  var k=mk('div','bdk '+o.s,'<div class="ps"><div class="pt">'+toy(o.t,o)+'</div></div>'+(o.t==='hog'?'':'<div class="pw">'+paws(TOY[o.t].paw)+'</div>')
    +(o.line||o.sign?'<div class="bb'+(o.sign?' sg':'')+'"><b>'+(o.sign||o.line)+'</b></div>':''),par);
  k.style.top=o.y+'%';k.setAttribute('data-toy','1');return k}
function lean(k,ms){later(function(){add(k,'kgr');SND.boop()},ms);later(function(){add(k,'kin');SND.creak()},ms+650)}
function duck(k){if(!k)return;if(k.className.indexOf(' kgr')>=0&&k.className.indexOf(' kout')<0)SND.duck();k.className=k.className.replace(/ (kin|kgr)\b/g,'')+' kout'}
function duckAll(){var q=I.querySelectorAll('.bdk'),i;for(i=0;i<q.length;i++)duck(q[i])}
function bunting(txt,top){var C=['#e4574c','#4fa3a5','#f2a65a','#8d5bb0','#66a05b','#2f6fe0'],h='',i,l=txt.split('|'),w=0,j,b,k=0;
  for(j=0;j<l.length;j++)w=Math.max(w,l[j].length);
  b=mk('div','bun','',I);for(j=0;j<l.length;j++){h+='<u></u><div style="font-size:'+Math.min(9.4,98/(w*1.4))+'em;margin-bottom:.25em">';for(i=0;i<l[j].length;i++)h+=l[j].charAt(i)===' '?'<span style="background:transparent;width:.5em"></span>':'<span style="background:'+C[k++%6]+'">'+esc(l[j].charAt(i))+'</span>';h+='</div>'}
  b.innerHTML=h;if(top)b.style.top=top+'em';return b}
function crumbs(x,y,n,cols){var i,s;for(i=0;i<n;i++){s=mk('i','scrap','',I);s.style.left=x+'px';s.style.top=y+'px';s.style.background=cols[i%cols.length];
  (function(s){later(function(){tf(s,'translate('+rnd(-34,34).toFixed(1)+'em,'+rnd(-20,46).toFixed(1)+'em) rotate('+Math.round(rnd(-500,500))+'deg)');s.style.opacity='0'},30);later(function(){if(s.parentNode)s.parentNode.removeChild(s)},1100)})(s)}}
function confetti(n){var C=['#e4574c','#4fa3a5','#f6d365','#8d5bb0','#66a05b','#ffffff','#ff5a7a'],i,c;for(i=0;i<n;i++){c=mk('i','cf','',I);c.style.left=(i*(100/n)+rnd(0,3)).toFixed(1)+'%';c.style.background=C[i%7];c.style.webkitAnimationDelay=c.style.animationDelay=rnd(0,4).toFixed(2)+'s'}}

/* ----------------------------- THE RULES ----------------------------- */
var RULES=[
  ['Nobody sings unless everybody sings badly.','Passed. The walrus is warming up.','Overruled. The walrus will be singing anyway.'],
  ['Whoever bakes the cake does not wash up.','Passed. Quite right too.','Overruled. Very noble. Still no washing up.'],
  ['Toys must knock before peeking.','Passed. They have agreed to pretend.','Overruled. The toys are thrilled.'],
  ['Cake counts as breakfast.','Passed. That’s just science.','Overruled. More for the sheep.'],
  ['Hugs are free today. No pushing in.','Passed. Please form an orderly queue.','Overruled. Dad will pay full price.'],
  ['The birthday person is right until midnight.','Passed. And mostly right after that.','You can’t be wrong about being right. Passed anyway.']
];
function ruleRow(n){return mk('div','rl','<div class="rt">'+RULES[n][0]+'</div><div class="rb"><button type="button" class="st y" data-st="1"><b>Approve</b></button><button type="button" class="st n" data-st="0"><b>Overrule</b></button></div>',I.querySelector('.sign'))}
function ruleSet(from,title){
  function show(n){P.row=ruleRow(n)}
  function stamp(n,e){var b=e?up(e.target,'data-st',R):null,ok=!(b&&b.getAttribute('data-st')==='0'),rb=P.row.querySelector('.rb');
    rb.parentNode.removeChild(rb);mk('div','an',RULES[n][ok?1:2],P.row);mk('div','mark','<b>'+(ok?'APPROVED':'OVERRULED')+'</b>',P.row).style.color=ok?'#2e7d32':'#b3261e';SND.stamp()}
  return [
    function(){mk('div','sign','<h2>'+title+'</h2>',I);show(from);hint('Stamp it')},
    function(e){stamp(from,e);show(from+1);hint('Stamp it')},
    function(e){stamp(from+1,e);show(from+2);hint('Stamp it')},
    function(e){stamp(from+2,e);hint()}
  ];
}

/* ----------------------------- THE LAYERS -----------------------------
   paper  which paper, from PAPER
   say    the big line and the small line while it waits (N is their name)
   peek   who leans in while it waits
   open   the surprise, one function for each tap. A step can set P.auto
          (ms) to move on by itself; the last one always waits for a tap */
var LAYERS=[
 {paper:'stripes',say:['This is for N','Everyone else: hands where the toys can see them.'],peek:[{t:'sheep',s:'L',y:71},{t:'moa',s:'R',y:24,line:'Is it cake?'}],
  open:[
   function(){var i,E=[[24,30],[72,24],[40,52],[78,60],[22,74]],h;SND.dim();
     if(!P.gentle)mk('div','dk','',I);say('Who turned the lights off?');
     for(i=0;i<E.length;i++){h=mk('div','ey','<svg viewBox="0 0 200 90" width="100%" height="100%">'+bt(50,45,34-i*3,['#f6d365','#e4574c','#7fd1c7','#f08a3c','#eef3f0'][i],i%2?2:4)+bt(150,47,20+i*2,'#dfe9ee',i%2?4:2)+'</svg>',I);h.style.left=E[i][0]+'%';h.style.top=E[i][1]+'%';h.style.webkitAnimationDelay=h.style.animationDelay=(i*0.7)+'s'}
     P.auto=4200},
   function(){var a,b,q=I.querySelectorAll('.ey'),i;for(i=0;i<q.length;i++)q[i].style.display='none';
     say('Oh, good. It’s only us.','Happy birthday, '+P.nm+'. Keep unwrapping.');
     a=peek(I,{t:'sheep',s:'L',y:44});b=peek(I,{t:'walrus',s:'R',y:62,line:'Sorry about the eyes.'});lean(a,150);lean(b,700)}
  ]},
 {paper:'brown',say:['Another layer. Typical.','Somebody has been busy with the tape.'],peek:[{t:'walrus',s:'R',y:71,line:'Good evening.'},{t:'hog',s:'L',y:26}],
  open:ruleSet(0,'House rules for birthdays')},
 {paper:'lights',say:['It’s definitely getting smaller','Probably.'],peek:[{t:'octo',s:'L',y:71,hat:1,line:'Is my hat on straight?'},{t:'sheep',s:'R',y:26}],
  open:[
   function(){mk('div','rm',room(0),I);say('How cosy','Nothing strange here at all.');P.auto=3600},
   function(){tf(I.querySelector('.rm'),'rotate(180deg)');SND.turn();say('Ah.','The cats have not noticed.');P.auto=4600},
   function(){tf(I.querySelector('.rm'),'rotate(270deg)');SND.turn();say('Nearly','Somebody hold the sofa.');P.auto=4200},
   function(){var r=I.querySelector('.rm');r.innerHTML=room(1);tf(r,'rotate(360deg)');SND.turn();say('Much better','But who invited them?')}
  ]},
 {paper:'felt',say:['This one feels furry','And it just moved.'],peek:[{t:'hog',s:'R',y:71,line:'Mind the pins.'},{t:'moa',s:'L',y:26,line:'I’m not extinct. I’m shy.'}],
  open:[
   function(){mk('div','bigt','<div class="munch">'+toy('walrus',{cake:1,hat:1})+'</div>',I);say('Caught!','“This is not what it looks like.”');SND.pow()},
   function(){var k;bunting('HAPPY|BATHDAY');say('“And we made you a banner”');SND.boop();k=peek(I,{t:'moa',s:'L',y:58,line:'I did the spelling.'});lean(k,900)},
   function(){var b=I.querySelector('.bun'),k;b.parentNode.removeChild(b);bunting('HAPPY|TUESDAY');say('“Don’t worry, there’s a spare”');SND.boop();duckAll();k=peek(I,{t:'octo',s:'R',y:58,line:'Is it Tuesday?'});lean(k,900)}
  ]},
 {paper:'sponge',say:['This layer smells of cake','The fridge baked it. No mixing, no oven gloves, no washing up.'],peek:[{t:'sheep',s:'L',y:71,cake:1,line:'Mmf.'},{t:'walrus',s:'R',y:28,hat:2}],
  open:(function(){
   var C=['#ffb7d2','#f0bf73','#d8433b','#f0bf73','#fff0dc'],N=6,RW=5,KEYC=20; /* the candle hides under block 20 */
   function build(){var g=mk('div','gr','<div class="hole"></div>',I),i,b,x,y,F={8:'<svg viewBox="0 0 300 300" width="100%" height="100%">'+TOY.sheep.art()+'</svg>',16:'<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M34 8h30v46q0 8 8 12l12 8q10 10 0 18q-10 8 -22 2l-24 -16q-8 -6 -6 -18z" fill="#8d5bb0"/><path d="M34 14h30v10h-30z" fill="#f6d365"/><path d="M36 40h27" stroke="#f6d365" stroke-width="6"/></svg>',
       27:'<svg viewBox="0 0 100 100" width="100%" height="100%"><ellipse cx="34" cy="30" rx="18" ry="24" fill="#cfd8dc" transform="rotate(-40 34 30)"/><path d="M46 44l38 44" stroke="#cfd8dc" stroke-width="10" stroke-linecap="round"/></svg>'};
     for(i=0;i<N*RW;i++){x=(i%N)*15;y=Math.floor(i/N)*15;if(F[i]||i===KEYC){b=mk('div','fd',F[i]||'',g);b.style.left=x+'em';b.style.top=y+'em';if(i===KEYC){b.id='bdcan';b.innerHTML='<div style="width:4.6em;height:15em;margin:0 auto">'+candle(1)+'</div>'}}}
     for(i=0;i<N*RW;i++){b=mk('div','bk','',g);b.style.left=(i%N)*15+'em';b.style.top=Math.floor(i/N)*15+'em';b.style.background=C[Math.floor(i/N)];b.setAttribute('data-b',i)}
     mk('div','plate','',I);P.dug={}}
   function dig(e){var g=I.querySelector('.gr'),q=g.querySelectorAll('.bk'),r=g.getBoundingClientRect(),c=-1,cx,cy,i,x,y,n=0,warm=false,L=[];
     if(e&&e.clientX){cx=Math.floor((e.clientX-r.left)/(r.width/N));cy=Math.floor((e.clientY-r.top)/(r.height/RW));if(cx>=0&&cx<N&&cy>=0&&cy<RW)c=cy*N+cx}
     if(c<0){do{c=Math.floor(rnd(0,N*RW))}while(P.dug[c]&&n++<60);n=0}
     x=c%N;y=Math.floor(c/N);if(c===KEYC)warm=true;
     for(i=0;i<N*RW;i++){L.push([Math.abs(i%N-x)+Math.abs(Math.floor(i/N)-y)+Math.random()*0.8,i])}
     L.sort(function(a,b){return a[0]-b[0]});
     for(i=0;i<L.length&&n<6;i++)if(!P.dug[L[i][1]]&&L[i][1]!==KEYC){P.dug[L[i][1]]=1;add(q[L[i][1]],'go');n++}
     crumbs(r.left+(x+0.5)*r.width/N,r.top+(y+0.5)*r.height/RW,10,['#f0bf73','#ffb7d2','#fff0dc','#d8433b']);SND.crumb();return warm}
   return [
    function(){build();say('Dig for the candle','There’s one in here somewhere.');hint('Tap the cake')},
    function(e){var w=dig(e);say(w?'Ooh, very warm':'Crumbs. Good start.');hint('Keep digging')},
    function(e){var w=dig(e);say(w?'It’s right there!':'Who keeps a sock in a cake?');hint('Keep digging')},
    function(e){dig(e);say('Has that sheep been in there all along?');hint('One more go')},
    function(){var q=I.querySelectorAll('.bk'),i,b;for(i=0;i<q.length;i++)add(q[i],'go');b=doc.getElementById('bdcan');if(b)b.style.zIndex='5';say('Found it!','Hold on to that. We need it in space.');SND.pow();hint()}
   ]})()},
 {paper:'news',say:['Oh look, old news','Keep going, you’re doing very well.'],peek:[{t:'walrus',s:'L',y:71,sign:'HAPPY WEDDING'},{t:'octo',s:'R',y:28,line:'Wrong sign, Colonel.'}],
  open:ruleSet(3,'More rules. You love a rule.')},
 {paper:'space',say:['Careful with this one','It’s a bit low on air.'],peek:[{t:'moa',s:'R',y:71,hat:1,line:'I looked inside. Wow.'},{t:'hog',s:'L',y:28}],
  open:(function(){
   function set(c,g){var q=I.querySelectorAll('.cd'),i,k=I.querySelectorAll('.gau i');for(i=0;i<q.length;i++)q[i].innerHTML=candle(c[i]);for(i=0;i<k.length;i++)k[i].className=i<g?'':'o'}
   return [
    function(){var b=mk('div','bs',base(),I),C=[['sheep',17,20],['octo',41,9],['walrus',65,20]],i,d;
      for(i=0;i<3;i++){d=mk('div','cr',toy(C[i][0],{helm:1}),b);d.style.left=C[i][1]+'em';d.style.top=C[i][2]+'em';d.style.webkitAnimationDelay=d.style.animationDelay=(-i*1.3)+'s'}
      for(i=0;i<3;i++){d=mk('div','cd',candle(1),b);d.style.left=(43.5+i*6.6)+'em';d.style.top='41.5em'}
      mk('div','gau','<b>Air left</b><br><i></i><i></i><i></i>',I);say('Candle Base One','Three candles. Three puffs of air. What could go wrong?')},
    function(){set([0,1,1],2);SND.puff();say('Puff!','One down. Everyone feels fine.')},
    function(){set([0,0,1],1);SND.puff();add(I.querySelector('.bs'),'low');say('Puff!','Two down. The sheep needs a sit-down.')},
    function(){set([1,0,1],0);SND.puff();say('Pfff...','No air left, and one has lit itself again.')},
    function(){var k=peek(I,{t:'moa',s:'R',y:66,line:'Aaaah... CHOO!'}),q=I.querySelectorAll('.cr'),i;set([0,0,0],3);lean(k,0);SND.choo();
      add(I.querySelector('.bs'),'blown');for(i=0;i<q.length;i++)tf(q[i],'translate('+(-5-i*3)+'em,'+(i%2?-5:2)+'em) rotate('+(-30-i*22)+'deg)');say('All out!','That counts as a puff.')}
   ]})()},
 {paper:'comic',say:['Meanwhile, in the next layer...',''],peek:[{t:'octo',s:'L',y:71,line:'I’m in this one!'},{t:'sheep',s:'R',y:28,hat:2}],
  open:(function(){
   function pn(n,a,b,bu,st){var m=I.querySelector('.cm')||mk('div','cm','',I),p=mk('div','pn','<div class="cp"><b>'+a+'</b>'+(b?'<b>'+b+'</b>':'')+'</div><svg viewBox="0 0 500 420">'+COMIC[n](P.color)+'</svg>',m);if(bu)mk('div','bu','<b>'+bu+'</b>',p).setAttribute('style',st);SND.pow()}
   return [
    function(){pn(0,'The party was getting','out of hand.')},
    function(){pn(1,'Then, a calm voice.','','One slice each.<br>There’s enough.','left:1.5em;top:12em')},
    function(){pn(2,P.nm+', the Party Warden,','used The Look.','Orderly queue,<br>please.','right:2em;top:15em')},
    function(){pn(3,'Everyone got cake.','Nobody got left out.');mk('div','say','',I).style.display='none'}
   ]})()},
 {paper:'nev',say:['Hang on','Is that ribbon looking at you?'],peek:[{t:'hog',s:'L',y:71,line:'Don’t wake Neville.'},{t:'walrus',s:'R',y:22}],
  open:(function(){
   function run(top,ltr,ms){var w=W/U,n=mk('div','nv','<div class="tb"></div><div class="hd">'+toy('nev',{hat:ltr?0:1})+'</div>',I);n.style.top=top+'%';
     var f=ltr?'':' scaleX(-1)',a=ltr?-262:w+2,b=ltr?w+4:-264;tf(n,'translateX('+a+'em)'+f);
     later(function(){n.style.webkitTransition='-webkit-transform '+ms+'ms linear';n.style.transition='transform '+ms+'ms linear';tf(n,'translateX('+b+'em)'+f)},60);SND.creak()}
   return [
    function(){run(36,true,9500);say('“Sorry. Coming through.”','This is Neville. He keeps draughts out.');P.auto=4600},
    function(){run(58,false,9500);run(74,true,11000);say('“There’s rather a lot of me”','Nobody has ever measured him.');P.auto=6500},
    function(){var k;say('And that’s Neville','Only one box left now.');k=peek(I,{t:'nev',s:'R',y:71,hat:1,line:'Happy birthday from both ends.'});lean(k,1200)}
   ]})()},
 {paper:'gold',say:['The very last one','Probably. Yes. Definitely.'],peek:[{t:'sheep',s:'L',y:71,line:'Shh.'},{t:'octo',s:'R',y:71,line:'You shh.'}],
  open:[
   function(){var A=['nev','sheep','octo','moa','walrus','hog'],i,d,w=W/U,g=Math.min(17.4,w/6.2),x0=w/2-g*3+g/2-12;
     R.querySelector('.warm').style.opacity='1';mk('div','fx','',I);SND.tune();confetti(28);
     for(i=0;i<6;i++){d=mk('div','bow','<div class="bi">'+toy(A[i],{hat:i%2?1:2})+'</div>',I);d.style.left=(x0+i*g).toFixed(1)+'em';d.style.webkitAnimationDelay=d.style.animationDelay=(0.3+i*0.16).toFixed(2)+'s'}
     bunting('HAPPY|BIRTHDAY|'+P.name.toUpperCase(),30);P.opened()},
   function(){letter()}
  ]}
];

/* the card, and the end of the show */
function letter(){
  var t=card(P.id,P.name).replace(/\r/g,'').split(/\n\s*\n/),h='',i,c,b,f=4.6,s;
  for(i=0;i<t.length;i++)if(t[i].replace(/\s/g,''))h+='<p class="'+(i===0?'h':i===t.length-1?'s':'')+'">'+esc(t[i]).replace(/\n/g,'<br>')+'</p>';
  b=I.querySelector('.bun');if(b)b.style.display='none';s=I.querySelector('.say');if(s)s.style.display='none';s=I.querySelector('.tap');if(s)s.style.display='none';
  c=mk('div','crd','<div class="ct">'+h+'</div><div style="text-align:center"><button type="button" class="go g" data-x="1"><b>Close</b></button><button type="button" class="go" data-again="1"><b>Unwrap it all again</b></button></div>',I);
  c.setAttribute('data-card','1');
  c.querySelector('.ct').style.fontSize=f+'em';
  while(f>2.2&&c.offsetHeight>H-30*U){f-=0.2;c.querySelector('.ct').style.fontSize=f+'em'}
  c.style.top=Math.max(3*U,(H-c.offsetHeight-24*U)/2)+'px';P.mode='end';
}

/* ---------------------------- RUNNING IT ---------------------------- */
var EEP=['Eep!','Oi!','Boing!','Squeak!','Rude!'];   /* what a toy says when it's tapped */
var GAP=650;   /* ms that must pass between two taps for both to count */
function wipe(){clearT();I.innerHTML=''}
function wrap(i){
  var L,s,p,d,k,n=0;
  P.i=i;P.b=0;P.mode='wrap';P.auto=P.hold=0;P.at=now();P.keep();
  wipe();L=LAYERS[i];
  if(!L){P.i=LAYERS.length-1;P.mode='in';P.b=99;safeLetter();return}
  try{
    s=66-i*(38/(LAYERS.length-1));
    p=mk('div','par','<div class="sh"></div><div class="wb">'+paper(L.paper,P.color,'')+'</div>',I);
    p.style.width=p.style.height=s+'em';p.style.margin=(-s/2+4)+'em 0 0 '+(-s/2)+'em';
    say(L.say[0].replace(/\bN\b/,P.nm),L.say[1]);hint(i?'Tap to unwrap':'Tap to tear the paper');
    if(i)mk('div','cnt','<b>Layers so far: '+i+'</b>',I);
    /* the waiting toys: one, then the other, over and over */
    d=L.peek;
    (function turn(){var o=d[n++%d.length];k=peek(I,o);lean(k,n===1?900:200);(function(k){later(function(){duck(k)},7200);later(function(){if(k.parentNode)k.parentNode.removeChild(k)},8200)})(k);later(turn,8600)})();
  }catch(e){if(!I.querySelector('.par'))mk('div','say','<b>Another layer!</b><i>Tap to unwrap</i>',I)}
}
function tear(e){
  var hit=e&&up(e.target,'data-toy',R),L=LAYERS[P.i],s=66-P.i*(38/(LAYERS.length-1)),par,h,i,c,q;
  clearT();duckAll();SND.rip();P.mode='in';P.b=0;P.at=now();
  /* clear the wrapped parcel, keep the ducking toys for a moment */
  q=I.querySelectorAll('.par,.say,.tap,.cnt');for(i=0;i<q.length;i++)q[i].parentNode.removeChild(q[i]);
  q=I.querySelectorAll('.bdk');for(i=0;i<q.length;i++)(function(k){later(function(){if(k.parentNode)k.parentNode.removeChild(k)},600)})(q[i]);
  beat(null);
  if(hit)try{h=mk('div','eep','<b>'+EEP[P.i%EEP.length]+'</b>',I);h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';(function(h){later(function(){if(h.parentNode)h.parentNode.removeChild(h)},1100)})(h)}catch(x){}
  try{for(i=0;i<2;i++){h=mk('div','half',paper(L.paper,P.color,i?'R':'L'),I);h.style.width=h.style.height=s+'em';h.style.left=(W/2-s*U/2)+'px';h.style.top=(H/2-s*U/2+4*U)+'px';
      (function(h,d){later(function(){tf(h,'translate('+(d*70)+'em,60em) rotate('+(d*75)+'deg)');h.style.opacity='0'},40);later(function(){if(h.parentNode)h.parentNode.removeChild(h)},1150)})(h,i?1:-1)}
    crumbs(W/2,H/2,12,['#fff',P.color,'#ffd54f','#e4574c'])}catch(e){}
}
/* one step of a surprise. If it breaks, go straight on to the next layer */
function beat(e){
  var L=LAYERS[P.i],f=L.open[P.b++];P.auto=0;P.hold=0;P.at=now();P.keep();
  try{f(e);if(P.mode==='in'){if(!I.querySelector('.tap'))hint();if(P.auto)later(function(){step(null);if(P)P.hold=1600},P.auto)}}
  catch(x){P.fail=(P.fail||0)+1;P.err=String(x&&x.message||x);if(P.i>=LAYERS.length-1)safeLetter();else wrap(P.i+1)}
}
function safeLetter(){try{P.opened()}catch(e){}try{R.querySelector('.warm').style.opacity='1';letter()}catch(e){wipe();P.mode='end';mk('div','say','<b>Happy birthday, '+P.nm+'!</b><i>'+esc(card(P.id,P.name))+'</i>',I);mk('div','tap','<b>Tap the X to close</b>',I)}}
function step(e){
  if(!R)return;
  if(P.mode==='wrap')tear(e);
  else if(P.mode==='in'){if(P.b<LAYERS[P.i].open.length)beat(e);else if(P.i<LAYERS.length-1)wrap(P.i+1);else safeLetter()}
}
function tapped(e){
  var t=now(),b;P.seen=t;
  /* the card has just landed: a hurried tap must not close it or start again */
  if(P.mode==='end'&&GAP>0&&t>=P.at&&t-P.at<1500&&up(e.target,'data-card',R))return;
  if((b=up(e.target,'data-x',R))){stop();return}
  if((b=up(e.target,'data-again',R))){if(t-P.at<GAP)return;R.querySelector('.warm').style.opacity='0';wrap(0);return}
  if(P.mode==='end'){if(!up(e.target,'data-card',R)&&!I.querySelector('.scrap')){crumbs(e.clientX||W/2,e.clientY||H/4,16,['#e4574c','#f6d365','#4fa3a5','#8d5bb0','#fff']);SND.boop()}return}
  if(t<P.at)P.at=t-GAP;                 /* the fridge clock was put back */
  if(t-P.at<(GAP>0&&P.hold||GAP))return;   /* a double tap, or a tap just as the show moved on by itself */
  step(e);
}
function stop(){
  var d=P&&P.done;clearT();if(R&&R.parentNode)R.parentNode.removeChild(R);R=I=null;clearInterval(idle);
  if(P&&!P.test)track(function(g){g.run=0});P=null;paintHome();if(d)d()}
/* a keyboard or remote works too: Enter, Space or the right arrow is a tap, Esc closes */
doc.addEventListener('keydown',function(e){
  var k=e.keyCode;if(!R||!P||(k!==13&&k!==32&&k!==39&&k!==27))return;
  e.preventDefault();e.stopPropagation();if(k===27){stop();return}
  if(P.mode!=='end')tapped({target:R,clientX:0,clientY:0});
},true);
/* pad.js (game controllers, and the arrow keys in Couch mode): while the show
   is open every button belongs to it, so nothing behind it gets pressed */
var padOn=false;
function hookPad(){
  if(padOn||!window.Pad||!Pad.on)return;padOn=true;
  Pad.on(function(ev){if(!R||!P)return false;
    if(ev.btn==='b'||ev.btn==='start')stop();
    else if((ev.btn==='a'||ev.btn==='right')&&P.mode!=='end')tapped({target:R,clientX:0,clientY:0});
    return true})}
/* change the saved present, if there still is one */
function track(f){var o=get();if(o.gift){f(o.gift);put(o)}}
var idle=null;
function play(o){
  if(R)stop();
  hookPad();
  P={id:o.id,name:o.name,nm:esc(o.name),color:o.color,test:!!o.test,done:o.done,gentle:!!S().gentle,i:0,b:0,mode:'',at:0,seen:now(),
    keep:function(){if(!P.test)track(function(g){g.i=P.i;g.run=now()})},
    opened:function(){if(!P.test)track(function(g){if(!g.opened)g.opened=now()})}};
  R=mk('div',P.gentle?'gentle':'','<div class="warm"></div><div class="in"></div><button type="button" class="x" data-x="1" aria-label="Close"><b>&#215;</b></button>'+(P.test?'<div class="try"><b>Trying it out</b></div>':''),null);
  R.id='bds';size();HOST.appendChild(R);I=R.querySelector('.in');
  R.addEventListener('click',tapped,false);ctx();
  /* left alone for ten minutes: close, keeping the place */
  clearInterval(idle);idle=setInterval(function(){if(P&&now()-P.seen>600000)stop()},20000);
  wrap(Math.max(0,Math.min(LAYERS.length-1,o.i||0)));
}

/* ------------------------------ ON HOME ------------------------------ */
function gift(){return get().gift||null}
function ready(g){return g&&now()>=(g.from||0)}
function paintHome(){
  var g=gift(),el=doc.getElementById('hbday'),home=doc.querySelector('#home .hm'),p,h='',cls='',at;
  if(!home)return;
  if(ready(g)&&!g.opened){p=person(g.id);h='<span class="gp"><svg viewBox="0 0 400 400" width="100%" height="100%">'+PAPER.stripes(p.color)+'</svg></span><b>'+(g.i?'Carry on, '+esc(p.name):'A present for '+esc(p.name))+'</b><i>'+(g.i?'There are more layers to go.':'Tap to open it. Something in there is moving.')+'</i>'}
  else if(g&&g.opened&&sameDay(g.opened,now())){p=person(g.id);cls='sm';h='<b>Open '+esc(p.name)+'&#8217;s present again</b>'}
  if(!h){if(el)el.parentNode.removeChild(el);return}
  if(!el){el=mk('button','','');el.type='button';el.id='hbday';at=doc.getElementById('who');if(at&&at.parentNode===home)home.insertBefore(el,at);else home.appendChild(el);el.addEventListener('click',openIt,false)}
  if(el.className!==cls)el.className=cls;
  if(el._h!==h){el._h=h;el.innerHTML=h;el.style.background=p.color}
}
function openIt(){
  var g=gift(),p,go;if(!g||R)return;p=person(g.id);
  go=function(){play({id:p.id,name:p.name,color:p.color,i:g.opened?0:(g.i||0)})};
  if(S().pin&&!g.opened&&window.Trust&&Trust.hasPin(p.id))Trust.askPin([p.id],'This one is for '+esc(p.name),go);else go();
}
/* after a reload in the middle: carry on. Twice on the same layer: skip it */
function resume(){
  var o=get(),g=o.gift,p;if(!ready(g)||!g.run||now()-g.run>600000||now()<g.run-60000)return;
  if(location.hash&&location.hash!=='#home')return;
  if(g.ti===g.i)g.tn=(g.tn||0)+1;else{g.ti=g.i;g.tn=1}
  if(g.tn>2){g.i=Math.min(LAYERS.length-1,(g.i||0)+1);g.ti=g.i;g.tn=1}
  put(o);p=person(g.id);play({id:p.id,name:p.name,color:p.color,i:g.i||0});
}
/* for the rest of the day, a toy looks in on Home now and then */
var lastPeek=0,HL=['Is there any cake left?','Just checking.','Still your birthday?','Don’t mind me.','I heard a wrapper.','Rule three. I knocked.'];
function homePeek(){
  var g=gift(),s=S(),b=doc.body,box,k,ids,t,T0=setTimeout;
  if(!g||!g.opened||!s.after||!sameDay(g.opened,now())||R||doc.getElementById('bdh')||doc.getElementById('bdp')||doc.getElementById('xr'))return;
  if(!/(^| )homing( |$)/.test(b.className)||/(^| )resting( |$)/.test(b.className)||(window.FridgeHome&&FridgeHome.whoBusy&&FridgeHome.whoBusy()))return;
  if(!lastPeek){lastPeek=now();return}
  if(now()-lastPeek<s.every*60000)return;
  lastPeek=now();size();
  box=mk('div','','',root);box.id='bdh';box.style.fontSize=U*0.8+'px';ids=['sheep','walrus','octo','moa','hog','nev'];t=ids[Math.floor(rnd(0,6))];
  k=peek(box,{t:t,s:Math.random()<0.5?'L':'R',y:Math.round(rnd(35,80)),hat:1,line:HL[Math.floor(rnd(0,HL.length))]});
  function off(){k.className=k.className.replace(/ (kin|kgr)\b/g,'')+' kout';T0(function(){if(box.parentNode)box.parentNode.removeChild(box)},500)}
  T0(function(){add(k,'kgr')},100);T0(function(){add(k,'kin')},700);T0(off,8000);
  k.addEventListener('click',off,false);
}

/* ---------------------------- SET-UP PAGE ---------------------------- */
var Q=null,note='';
function morning(h){var d=new Date();d.setMinutes(0,0,0);d.setHours(h);if(d.getTime()<=now())d.setDate(d.getDate()+1);return d.getTime()}
function when(t){var d=new Date(t);return hr(d.getHours())+(sameDay(t,now())?' today':' on '+['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()])}
function panel(){
  var h,g=gift(),s=S(),ps=people(),i,p,b=function(a,t,c,id){return '<button type="button" class="'+(c||'')+'" data-q="'+a+'"'+(id?' data-id="'+esc(id)+'"':'')+'><b>'+t+'</b></button>'};
  h='<div class="bx"><h2>Birthday present</h2><p>A present with ten layers. One tap tears off each layer. Nobody sees it until you wrap it.</p>';
  if(g){p=person(g.id);h+='<div class="stt"><p>'+(g.opened?'<b>'+esc(p.name)+'&#8217;s present has been opened.</b>':'<b>Wrapped for '+esc(p.name)+'.</b> '+(ready(g)?'It&#8217;s on Home now.':'It appears on Home at '+when(g.from)+'.')+(g.i?' They&#8217;re up to layer '+(g.i+1)+'.':''))+'</p>'+(g.opened||g.i?b('rewrap','Wrap it again from the start'):'')+b('off','Take it off Home')+'</div>'}
  if(note)h+='<p>'+note+'</p>';
  for(i=0;i<ps.length;i++){p=ps[i];h+='<div class="rw"><div class="nm" style="background:'+esc(p.color)+'"><b>'+esc(p.name)+'</b></div><br>'+b('am','Wrap for '+hr(s.hour),'pri',p.id)+b('nw','Wrap it now','',p.id)+b('try','Try it','',p.id)+b('msg','Card','',p.id)+'</div>'}
  h+='<h3>Settings</h3>'+b('s-hour','Morning time: '+hr(s.hour))+b('s-sound','Sound: '+(s.sound?'on':'off'))+b('s-gentle','Dark room: '+(s.gentle?'off':'on'))+b('s-pin','Ask for their PIN: '+(s.pin?'yes':'no'))+b('s-after','Toys on Home after: '+(s.after?'on':'off'))+b('s-every','A toy every '+s.every+' min')
    +'<br><br>'+b('x','Close','dkb')+'</div>';
  Q.innerHTML=h;
}
function editor(id){
  var p=person(id);Q.innerHTML='<div class="bx"><h2>The card for '+esc(p.name)+'</h2><p>Leave an empty line between paragraphs. The first line shows biggest. It&#8217;s kept on this screen only.</p><textarea id="bdmsg" aria-label="The card"></textarea><br><button type="button" class="pri" data-q="save" data-id="'+esc(id)+'"><b>Save</b></button><button type="button" data-q="orig" data-id="'+esc(id)+'"><b>Put the first words back</b></button><button type="button" data-q="back"><b>Cancel</b></button></div>';
  doc.getElementById('bdmsg').value=card(id,p.name);Q.scrollTop=0;
}
function setGift(id,from){var o=get();o.gift={id:id,from:from,i:0,run:0,opened:0};put(o)}
function setup(){
  if(Q)close();note='';size();Q=mk('div','','',null);Q.id='bdp';Q.style.fontSize=U+'px';HOST.appendChild(Q);root.className+=' bdopen';panel();
  Q.addEventListener('click',function(e){
    var b=up(e.target,'data-q',Q),a,id,o,s,p,k;if(!b)return;a=b.getAttribute('data-q');id=b.getAttribute('data-id');o=get();s=S();
    if(a==='x'){close();return}
    if(a==='am'||a==='nw'){p=person(id);setGift(id,a==='am'?morning(s.hour):now());note='';panel();Q.scrollTop=0;paintHome();return}
    if(a==='try'){p=person(id);close();play({id:id,name:p.name,color:p.color,test:1,done:setup});return}
    if(a==='msg'){editor(id);return}
    if(a==='save'){o.msg[id]=doc.getElementById('bdmsg').value;put(o);note='Card saved.';panel();Q.scrollTop=0;return}
    if(a==='orig'){delete o.msg[id];put(o);editor(id);return}
    if(a==='back'){note='';panel();return}
    if(a==='rewrap'){if(o.gift){setGift(o.gift.id,now())}panel();paintHome();return}
    if(a==='off'){delete o.gift;put(o);panel();paintHome();return}
    k=a.slice(2);if(k==='hour')s.hour=s.hour>=9?4:s.hour+1;else if(k==='every')s.every=s.every>=8?2:s.every*2;else s[k]=s[k]?0:1;
    o.set=s;put(o);var y=Q.scrollTop;panel();Q.scrollTop=y;
  },false);
}
function close(){if(Q&&Q.parentNode)Q.parentNode.removeChild(Q);Q=null;root.className=root.className.replace(/\s*\bbdopen\b/g,'');paintHome()}

/* ------------------------------ START ------------------------------ */
function start(){
  var st=mk('style'),old,A=window.FridgeHome;st.appendChild(doc.createTextNode(pre(CSS)));(doc.head||root).appendChild(st);
  if(A&&doc.getElementById('home')){
    /* don't let the screen rest, or reload for an update, in the middle */
    old=A.noRest;A.noRest=function(){return !!R||!!Q||(old?old.apply(A,arguments):false)};
    A.restBits=A.restBits||[];A.restBits.push(function(){var g=gift();return ready(g)&&!g.opened?'<div class="rline bdrest">There&#8217;s a present here for '+esc(person(g.id).name)+'</div>':''});
    paintHome();setInterval(function(){try{paintHome();homePeek()}catch(e){}},5000);
    setTimeout(function(){try{resume()}catch(e){}},700);
  }
  window.addEventListener('resize',function(){size();if(Q)Q.style.fontSize=U+'px'},false);
}
window.Birthday={setup:setup,play:play,busy:function(){return !!R||!!Q},_:{LAYERS:LAYERS,get:get,put:put,state:function(){return P},gap:function(g){GAP=g},host:function(h){HOST=h}}};
function go(){try{start()}catch(e){}}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',go,false);else go();
})();
