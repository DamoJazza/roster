/* =====================================================================
   AESOP'S FABLES: the plays (fables/plays.js). Each play is a set, a cast
   and a list of beats. The words are the 1919 book's, shortened; the full
   telling is in text.js and the book.

   A play:  {id, set, cast:{name:{…}}, beats:[[caption, [who,{…}], …], …]}
            at: with the narrator the captions are the book's full words,
                and each beat starts at this caption (5.5: halfway through it)
            pic: 1 puts the book's second picture behind the moral
   A puppet in the cast:
     i,w   picture in puppets/ and its width on the 1000 x 1000 stage
     p     several poses instead: {name:[picture,width]} or {name:{svg,w,h}}
     svg,w,h  a drawn prop      x,y  where its feet are (bottom middle)
     f     1 as cut, -1 turned round     s size   r turn   o 0 hidden
     m     how it moves while it rests (breathe, sleep, float, sway…)
     box   [left,top,width,height] it only shows inside this window
   Later puppets stand in front of earlier ones. Moves are described at
   act() in show.js. To add a play, add it to LIST and say in SIZE how big
   any new picture is. ES5 for the 2016 fridge.
   ===================================================================== */
var FablePlays=(function(){
'use strict';
var SIZE={'cat-door':[195,403],'crow':[534,442],'dish':[312,93],'fox-lap':[428,340],'fox-sit':[306,558],'fox-up':[374,604],'fox-walk':[619,454],'grapes':[89,145],'hare-doze':[291,314],'hare-leap':[669,492],'hare-sit':[278,518],'jar':[147,352],'lion-lie':[707,525],'lion-roar':[478,487],'lion-sit':[508,947],'mice-crowd':[426,440],'mouse-old':[340,580],'mouse-run':[417,190],'mouse-sit':[184,408],'mouse-young':[260,525],'pitcher-open':[410,691],'pitcher':[256,432],'rester':[650,402],'stork-a':[322,580],'stork-b':[406,471],'sunface':[203,203],'tortoise':[847,499],'walker':[382,698],'windface':[146,146]};
var RIM='#f8efd9';
/* cut paper: a shape with a cream edge and a soft shadow under it */
function P(d,fill,w,dy){return '<path d="'+d+'" transform="translate(0,'+(dy||10)+')" fill="#2b1a0c" opacity=".2"/><path d="'+d+'" fill="'+fill+'" stroke="'+RIM+'" stroke-width="'+(w===undefined?6:w)+'" stroke-linejoin="round"/>'}
function R(x,y,w,h,f,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function C(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(e||'')+'/>'}
function svg(w,b){return '<svg width="'+w+'" height="1000" viewBox="0 0 '+w+' 1000">'+b+'</svg>'}
function tuft(x,y,s,f){return P('M'+x+' '+y+' l'+(-16*s)+' '+(-52*s)+' l'+(22*s)+' '+(34*s)+' l'+(2*s)+' '+(-66*s)+' l'+(16*s)+' '+(62*s)+' l'+(24*s)+' '+(-40*s)+' l'+(-14*s)+' '+(62*s)+'Z',f,4,5)}
function cloud(x,y,s,f){return '<g transform="translate('+x+','+y+') scale('+s+')">'+P('M0 60 q-6 -44 44 -46 q22 -50 78 -34 q40 -34 82 8 q60 -6 58 44 q44 6 34 46 q-6 26 -44 24 H36 q-40 0 -36 -42Z',f||'#fffaf0',5)+'</g>'}
function tree(x,y,s,leaf,bark){return '<g transform="translate('+x+','+y+') scale('+s+')">'+P('M-26 0 q14 -120 4 -260 l-70 -70 l16 -12 l66 52 l10 -90 h20 l4 110 l72 -58 l14 14 l-78 90 q-8 120 10 224Z',bark||'#7b5a3c',6)+P('M-190 -330 q-60 -90 30 -130 q10 -110 130 -100 q90 -70 160 20 q110 10 90 110 q50 90 -50 120 q-60 60 -140 14 q-70 60 -130 10 q-70 20 -90 -44Z',leaf,7)+P('M-110 -380 q-10 -70 60 -80 q50 -60 110 -6 q70 0 60 66 q-40 50 -110 24 q-70 40 -120 -4Z',shade(leaf),0,0)+'</g>'}
function shade(c){var n=parseInt(c.slice(1),16),r=Math.min(255,(n>>16)+22),g=Math.min(255,(n>>8&255)+22),b=Math.min(255,(n&255)+16);return '#'+(16777216+r*65536+g*256+b).toString(16).slice(1)}
function hills(w,a,b,c,ya,yb,yc){
  var d='M-20 '+ya,i;for(i=0;i<w+40;i+=500)d+=' q125 -110 250 -20 t250 10';d+=' V1010 H-20Z';
  var e='M-20 '+yb,j;for(j=0;j<w+40;j+=600)e+=' q150 -90 300 -10 t300 10';e+=' V1010 H-20Z';
  return P(d,a)+P(e,b)+P('M-20 '+yc+' q'+w/4+' -34 '+w/2+' 0 t'+(w/2+40)+' 0 V1010 H-20Z',c);
}

/* ---------- THE SETS ---------- */
var SETS={
  forest:function(){return svg(1000,R(0,0,1000,1000,'#f0d9a0')+C(250,230,120,'#fbeec4')+C(250,230,84,'#fff6da')
    +P('M-20 470 q60 -90 130 -40 q50 -100 150 -50 q80 -90 170 -10 q90 -80 180 10 q90 -90 190 0 q90 -60 220 40 V1010 H-20Z','#b9b67a')
    +tree(90,800,1.15,'#7d9150')+tree(880,720,1.3,'#6c8347')
    +P('M-20 760 q250 -46 520 -14 t520 -10 V1010 H-20Z','#cfa963')+P('M-20 860 q300 -30 560 0 t480 -6 V1010 H-20Z','#b98f4b'))},
  road:function(){return svg(2600,R(0,0,2600,1000,'#bfe0e2')+cloud(120,120,1)+cloud(900,200,.8)+cloud(1500,100,1.1)+cloud(2150,210,.9)
    +hills(2600,'#a7c08a','#8fae66','#e0c48c',520,640,770)
    +tree(330,700,.8,'#6f9152')+tree(1180,690,.9,'#7a9a4f')+tree(1420,710,.62,'#5f8448')+tree(1980,690,.8,'#6f9152')
    +P('M-20 948 q650 -16 1320 0 t1320 0 V1010 H-20Z','#a8843f')
    +tuft(260,800,.7,'#7d9a4a')+tuft(760,800,.8,'#6b8a3e')+tuft(1250,800,.7,'#7d9a4a')+tuft(1700,800,.8,'#6b8a3e'))},
  branch:function(){return svg(1000,R(0,0,1000,1000,'#cfe3d2')+C(160,200,90,'#fdf3cf')
    +hills(1000,'#b5cda0','#93b375','#7d9d58',560,690,850)
    +P('M1020 1000 H800 q50 -230 20 -430 q-20 -120 -20 -190 q-160 -10 -330 34 q-90 14 -190 -8 q100 -10 180 -30 q150 -50 330 -52 q10 -120 -40 -240 l40 -20 q50 90 60 180 l70 -160 l40 20 l-60 210 q110 380 -80 700Z'.replace('q110 380 -80 700','V1000'),'#7c5a3a',7)
    +P('M640 90 q-20 -90 90 -110 H1020 V250 q-60 50 -130 6 q-60 50 -120 -10 q-110 10 -130 -60 q-60 -40 -20 -90Z'.replace('q-60 -40 -20 -90Z','q-40 -50 -10 -96Z'),'#6f9250',7)
    +P('M250 372 q-60 -50 -110 -10 q50 50 110 10Z','#7d9d58',4)+P('M330 340 q-10 -64 -70 -70 q10 60 70 70Z','#8fae66',4))},
  dry:function(){return svg(1000,R(0,0,1000,1000,'#f6d79a')+C(790,190,110,'#f2b544')+C(790,190,80,'#f8cf6a')
    +P('M-20 600 l140 -130 l110 90 l150 -170 l170 190 l130 -90 l180 130 l180 -80 V1010 H-20Z','#dba765')+P('M-20 720 q260 -60 520 -10 t520 0 V1010 H-20Z','#cf9450')+P('M-20 850 q260 -26 520 0 t520 0 V1010 H-20Z','#b97b3c')
    +'<path d="M60 920 l60 20 l30 -26 l70 40 M120 940 l10 40 M700 930 l50 24 l70 -20 l40 30 M750 954 l-10 40 M430 960 l60 -16 l50 24" fill="none" stroke="#8c5a28" stroke-width="5" stroke-linecap="round"/>'
    +P('M110 800 q6 -120 -10 -210 l-50 -50 l12 -10 l42 34 l4 -80 h14 l4 96 l46 -44 l10 10 l-50 66 q-4 100 8 188Z','#8a6844',5))},
  sky:function(){return svg(1000,R(0,0,1000,1000,'#b9d6e4')
    +hills(1000,'#a9bf8c','#8dab66','#dcbf86',620,730,840)+tree(850,850,1.15,'#6f9152')+P('M-20 966 q300 -14 560 0 t480 0 V1010 H-20Z','#a8843f'))},
  marsh:function(){return svg(1000,R(0,0,1000,1000,'#f3d9b1')+C(500,330,150,'#f7e7bd')+cloud(90,120,.9)+cloud(660,170,.8)
    +hills(1000,'#c3c98f','#a5b872','#8ba35a',560,660,800)
    +P('M-20 720 q160 -26 330 -4 t330 0 t400 -4 V790 q-300 30 -560 10 t-500 0Z','#8fc0c6',5)
    +P('M-20 960 q300 -14 560 0 t480 0 V1010 H-20Z','#6f8746'))},
  wall:function(){var h=R(0,0,1000,1000,'#6b4a35'),i;for(i=0;i<5;i++)h+=R(0,i*160+150,1000,6,'#513626');
    h+=P('M-20 -20 H1020 V120 q-240 60 -520 20 q-300 -30 -520 30Z','#4a3123')
    +P('M700 830 V340 q0 -150 140 -150 t140 150 V830Z','#2a1a12',10)
    +P('M-20 830 H1020 V1010 H-20Z','#a87a4d')+R(0,890,1000,5,'#85592f')+R(0,945,1000,5,'#85592f');
    return svg(1000,h)},
  vine:function(){return svg(1000,R(0,0,1000,1000,'#cfe0ea')+cloud(80,110,1)+hills(1000,'#b9c98f','#9ab56c','#85a254',560,690,850)
    +P('M760 870 q40 -260 -10 -480 q-160 -60 -420 -120 l6 -26 q240 30 420 70 q0 -140 -50 -260 l36 -14 q50 100 60 210 l90 -120 l26 18 l-104 190 q60 270 80 532Z','#7c5a3a',7)
    +P('M600 60 q-20 -100 110 -100 H1030 V230 q-80 40 -130 -10 q-60 30 -100 -20 q-80 20 -110 -40 q-60 -10 -40 -70Z','#6c9040',7)
    +'<path d="M340 250 q80 60 170 30 t170 40 t150 -20" fill="none" stroke="#5f7d38" stroke-width="12" stroke-linecap="round"/>'
    +P('M400 262 l-50 -40 l14 58 l-60 22 l62 16 l0 56 l40 -44 l54 26 l-20 -56 l40 -40Z','#7da04c',5)+P('M640 296 l-36 -44 l4 56 l-52 12 l48 26 l-8 50 l42 -34 l46 32 l-12 -54 l44 -30 l-54 -4Z','#6c9040',5)+P('M820 300 l-40 -40 l8 56 l-50 18 l52 18 l0 48 l36 -38 l48 24 l-18 -50 l36 -34Z','#7da04c',5)
    +P('M-20 960 q300 -14 560 0 t480 0 V1010 H-20Z','#64803b'))}
};

/* ---------- DRAWN PROPS ---------- */
var ROCK=P('M10 300 q-20 -120 70 -170 q60 -110 190 -110 q120 0 150 110 q60 60 40 170Z','#9a937f',7)+'<path d="M110 150 q50 -60 120 -70 M300 90 q50 20 70 70" fill="none" stroke="#7d7663" stroke-width="7" stroke-linecap="round"/>';
var SLAB=P('M10 196 q-14 -120 40 -150 q180 -44 370 -6 q50 40 40 156Z','#a59d88',7)+'<path d="M60 90 q60 -20 120 -14 M260 120 q70 -10 120 12" fill="none" stroke="#857d69" stroke-width="7" stroke-linecap="round"/>';
var GRASS=(function(){var h='',i;for(i=0;i<9;i++)h+=tuft(60+i*112+(i%3)*14,118,0.9+(i%4)*0.16,i%2?'#8a7a34':'#a08c3e');return h})();
var GREEN=(function(){var h='',i;for(i=0;i<9;i++)h+=tuft(60+i*112+(i%3)*14,118,0.8+(i%4)*0.15,i%2?'#5f7f38':'#77964a');return h})();
/* the net: ropes that cross, cut in two halves so they can fall apart */
function net(half){
  var h='',i;
  function rope(d){return '<path d="'+d+'" fill="none" stroke="#4a3018" stroke-width="17" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#d6b27a" stroke-width="10" stroke-linecap="round"/>'}
  if(!half){for(i=0;i<5;i++)h+=rope('M'+(20+i*70)+' '+(120-i*22)+' Q'+(60+i*70)+' 330 '+(10+i*76)+' 600');for(i=0;i<5;i++)h+=rope('M10 '+(140+i*100)+' Q160 '+(90+i*110)+' 340 '+(80+i*118))}
  else{for(i=0;i<5;i++)h+=rope('M'+(20+i*70)+' '+(30+i*24)+' Q'+(-10+i*76)+' 330 '+(40+i*74)+' 600');for(i=0;i<5;i++)h+=rope('M0 '+(80+i*118)+' Q180 '+(100+i*110)+' 340 '+(160+i*100))}
  return h;
}
var CHEESE=P('M10 70 L120 16 q20 20 16 54 L134 96 L12 104Z','#f2c14e',5,5)+C(52,82,9,'#d99f2b')+C(92,58,11,'#d99f2b')+C(110,84,7,'#d99f2b');
var STONE=function(c){return P('M6 34 q-4 -24 20 -28 q30 -6 38 14 q6 24 -16 28 q-34 6 -42 -14Z',c,4,3)};
var FLAG=P('M14 6 h16 V400 h-16Z','#7b5a3c',5)+P('M30 14 h150 l-34 44 l34 44 h-150Z','#c8472f',5)+'<path d="M60 58 h62" stroke="#f8efd9" stroke-width="12" stroke-dasharray="14 10"/>';
var DUST=P('M20 90 q-20 -50 34 -56 q30 -44 74 -8 q56 -10 50 40 q10 34 -40 34 H50 q-24 4 -30 -10Z','#efe0bd',4,4);
var GUST=(function(){var h='',i,y=[20,90,150,210];for(i=0;i<4;i++)h+='<path d="M'+(i%2*70)+' '+y[i]+' q90 -28 180 0 t190 -6 q50 -30 20 -48 q-28 -10 -30 18" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/>';return h})();
var RAYS=(function(){var h='',i,a;for(i=0;i<16;i++){a=i*22.5;h+='<path d="M250 250 L'+(230)+' 20 L270 20Z" transform="rotate('+a+' 250 250)" fill="'+(i%2?'#f6c445':'#f0a62e')+'" stroke="#f8efd9" stroke-width="4"/>'}return h})();
var CRATE=P('M6 6 H214 V120 H6Z','#c99a5c',6)+'<path d="M6 44 H214 M6 82 H214" stroke="#96693a" stroke-width="5"/>'+C(24,24,4,'#5d3a1a')+C(196,24,4,'#5d3a1a')+C(24,102,4,'#5d3a1a')+C(196,102,4,'#5d3a1a');
var BELL=P('M60 14 q46 6 46 70 q4 34 18 44 H-4 q14 -10 18 -44 q0 -64 46 -70Z'.replace('H-4','H-4'),'#e8b437',5,5)+C(60,138,13,'#a8761b')+'<path d="M60 14 q-14 -16 0 -14 q14 -2 0 14" fill="none" stroke="#a8761b" stroke-width="6"/>';
var BUBBLE=P('M30 150 q-40 -140 110 -140 h110 q120 0 110 120 q0 110 -120 110 H190 l-70 62 l12 -64 q-90 -4 -102 -88Z','#fffaf0',6);
var STUMP=P('M20 30 q130 -44 260 0 l16 130 H4Z','#8a6844',6)+'<ellipse cx="150" cy="30" rx="126" ry="22" fill="#d9b483"/><ellipse cx="150" cy="30" rx="74" ry="12" fill="none" stroke="#a87a4d" stroke-width="5"/>';
var STARS='<path d="M60 60 l10 -30 l10 30 l30 4 l-24 18 l8 30 l-24 -18 l-26 18 l10 -30 l-24 -18Z" fill="#f6c445" stroke="#f8efd9" stroke-width="4"/><path d="M180 40 l8 -22 l8 22 l22 4 l-18 14 l6 22 l-18 -14 l-20 14 l8 -22 l-18 -14Z" fill="#f6c445" stroke="#f8efd9" stroke-width="4"/>';
var ZED='<g font-family="Fable Goudy,Georgia,serif" fill="#5b4632"><text x="4" y="150" font-size="60">z</text><text x="46" y="104" font-size="78">z</text><text x="100" y="60" font-size="96">z</text></g>';
var NOTE='<path d="M30 110 V20 l60 -14 V96" fill="none" stroke="#3b2a1d" stroke-width="10"/><ellipse cx="18" cy="112" rx="18" ry="13" fill="#3b2a1d"/><ellipse cx="78" cy="98" rx="18" ry="13" fill="#3b2a1d"/>';
var STEAM='<path d="M20 110 q-22 -26 0 -52 t0 -50 M64 110 q-22 -26 0 -52 t0 -50 M108 110 q-22 -26 0 -52 t0 -50" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linecap="round" opacity=".9"/>';

/* ---------- THE PLAYS ---------- */
var LIST=[
{id:'lion-mouse',at:[0,1,1.5,2,3,4,4.55,5,5.55,6,7,8,8.6,9,9.5],set:'forest',cast:{
  rock:{svg:ROCK,w:480,h:300,x:790,y:850},
  slab:{svg:SLAB,w:470,h:200,x:730,y:930,o:0},
  lion:{p:{lie:['lion-lie',640],sit:['lion-sit',400],roar:['lion-roar',880]},x:610,y:880,m:'sleep'},
  zed:{svg:ZED,w:160,h:160,x:480,y:410,m:'float'},
  netb:{svg:net(1),w:350,h:610,x:862,y:905,o:0,s:1.22,at:'150px -40px'},
  neta:{svg:net(0),w:350,h:610,x:444,y:905,o:0,s:1.22,at:'-150px -40px'},
  mouse:{p:{run:['mouse-run',210],sit:['mouse-sit',116]},x:-160,y:915},
  grass:{svg:GRASS,w:1020,h:130,x:500,y:1014}},
 beats:[
  ['A Lion lay asleep in the forest, his great head resting on his paws.'],
  ['A timid little Mouse came upon him unexpectedly.',['mouse',{x:240,t:3.2,m:'run',e:'linear'}],['mouse',{d:3.4,t:0,p:'sit',z:'breathe'}],['mouse',{d:4.2,t:0,m:'shake'}]],
  ['In her fright and haste to get away, she ran right across the Lion\u2019s nose.',['mouse',{t:0,p:'run',z:''}],['mouse',{d:0.2,x:560,y:775,t:1,r:-20,m:'run',e:'linear'}],['mouse',{d:1.2,x:660,y:510,t:0.7,r:-62,m:'run',e:'linear'}],['zed',{d:1.7,t:0.3,o:0}],['lion',{d:1.9,t:1.6,m:'shake',z:'breathe'}],['mouse',{d:2.2,x:300,y:920,r:12,f:-1,t:0.8,m:'run',e:'ease-in'}],['mouse',{d:3.1,r:0,t:0.2}]],
  ['Roused from his nap, the Lion laid his huge paw angrily on the tiny creature.',['lion',{t:0,p:'sit',x:640,y:925,z:'breathe'}],['slab',{t:0,o:1}],['mouse',{d:0.6,x:460,y:940,t:0.8,f:1,p:'sit',m:'shake',z:'shake'}],['lion',{d:1,x:600,t:0.6,r:-4}]],
  ['\u201cSpare me!\u201d begged the poor Mouse. \u201cPlease let me go, and some day I will surely repay you.\u201d',['mouse',{t:5,m:'talk',z:'breathe',s:1.25}]],
  ['The Lion was much amused to think that a Mouse could ever help him.',['lion',{t:4.5,m:'nod',r:0}]],
  ['But he was generous, and finally let the Mouse go.',['mouse',{d:1,t:0,p:'run',f:-1,s:1.25}],['mouse',{d:1.1,x:-190,y:920,t:2.6,m:'run',e:'linear',free:1}],['lion',{d:1.5,x:660,t:1}]],
  ['Some days later, the Lion was stalking his prey in the forest, and\u2026',['lion',{x:560,t:3,m:'plod'}]],
  ['\u2026he was caught in the toils of a hunter\u2019s net!',['neta',{y:300,t:0}],['netb',{y:300,t:0}],['neta',{d:0.2,y:925,o:1,t:0.6,e:'ease-in'}],['netb',{d:0.2,y:925,o:1,t:0.6,e:'ease-in'}],['lion',{d:0.8,x:650,t:0.4,m:'tug',z:'tug'}],['neta',{d:0.8,m:'tug',z:'tug',t:0}],['netb',{d:0.8,m:'tug',z:'tug',t:0}]],
  ['Unable to free himself, he filled the forest with his angry roaring.',['lion',{t:0,p:'roar',x:565,y:1010,z:'shake'}],['neta',{t:0,x:230,y:985,s:2.9}],['netb',{t:0,o:0}],['slab',{t:0,o:0}],['grass',{t:3.5,m:'shake'}]],
  ['The Mouse knew the voice, and quickly found the Lion struggling in the net.',['mouse',{t:0,p:'run',f:1,x:-180,y:935,s:1.1}],['mouse',{d:0.4,x:290,t:2.6,m:'run',e:'linear'}],['mouse',{d:3.1,t:0,p:'sit',m:'breathe',z:'breathe'}],['lion',{t:0,p:'sit',x:650,y:925}],['neta',{t:0,x:444,y:925,s:1.22}],['netb',{t:0,x:862,y:925,s:1.22,o:1}],['slab',{t:0,o:1}],['lion',{d:3.1,z:'breathe',t:0,m:''}]],
  ['Running to one of the great ropes that bound him, she gnawed it\u2026',['neta',{z:'',m:'',t:0}],['netb',{z:'',m:'',t:0}],['mouse',{x:395,y:900,t:1,m:'hop'}],['mouse',{d:1.1,t:4,m:'gnaw',z:'gnaw'}]],
  ['\u2026until it parted, and soon the Lion was free.',['neta',{d:0.8,x:330,r:-64,y:950,t:1.3,o:0,b:2.4}],['netb',{d:0.8,x:930,r:58,y:950,t:1.3,o:0,b:2.4}],['mouse',{d:0.8,x:330,y:940,t:1,m:'hop',z:'breathe'}],['lion',{d:1.8,t:1.6,m:'talk'}]],
  ['\u201cYou laughed when I said I would repay you,\u201d said the Mouse.',['mouse',{t:4,m:'talk',s:1.35}]],
  ['\u201cNow you see that even a Mouse can help a Lion.\u201d',['lion',{t:4,m:'nod',x:610}],['mouse',{t:4.5,x:360,m:'talk'}]]
 ]},

{id:'hare-tortoise',at:[0,1,2,4,5,6,8,8.55,9,9.6,10,10.45],set:'road',wide:2600,cast:{
  flag:{svg:FLAG,w:190,h:404,x:1500,y:850},
  fox:{i:'fox-sit',w:190,x:850,y:868,m:'breathe'},
  zed:{svg:ZED,w:160,h:160,x:-300,y:520,o:0,m:'float'},
  hare:{p:{sit:['hare-sit',190],leap:['hare-leap',400],doze:['hare-doze',300]},x:640,y:900,f:-1,m:'breathe'},
  dust:{svg:DUST,w:190,h:120,x:-300,y:910,o:0},
  tort:{i:'tortoise',w:400,x:250,y:940,m:'breathe'},
  grass:{svg:GREEN,w:1020,h:130,x:500,y:1022}},
 beats:[
  ['A Hare was making fun of the Tortoise one day for being so slow.',['hare',{t:4,m:'talk'}]],
  ['\u201cDo you ever get anywhere?\u201d he asked with a mocking laugh.',['hare',{t:4,m:'hop'}]],
  ['\u201cYes,\u201d replied the Tortoise, \u201cand I get there sooner than you think. I\u2019ll run you a race and prove it.\u201d',['tort',{t:5,m:'nod'}]],
  ['The Hare thought it a great joke, but he agreed. The Fox marked the distance and started them off.',['tort',{x:220,t:2,m:'plod'}],['hare',{d:0.5,t:0.4,f:1,x:470}],['fox',{d:2.5,t:3,m:'nod'}]],
  ['The Hare was soon far out of sight.',['hare',{t:0,p:'leap'}],['dust',{t:0,x:290,y:860,o:1,s:1.3}],['hare',{d:0.1,x:1400,t:1.9,m:'leap',e:'ease-in'}],['dust',{d:0.1,x:1200,t:1.9,m:'leap',e:'ease-in'}],['tort',{d:1,x:330,t:4,m:'plod',z:'plod',e:'linear'}]],
  ['To tease the Tortoise, he lay down beside the course to take a nap.',['bg',{x:-900,t:4,e:'ease-in-out'}],['fox',{x:-300,t:3.2}],['tort',{x:-320,t:2.4,e:'ease-in'}],['hare',{d:0.6,t:0,p:'doze',x:1300,y:850,f:-1,z:'sleep'}],['hare',{d:0.8,x:650,t:3.2}],['zed',{d:4.2,t:0,x:760,y:560}],['zed',{d:4.3,o:1,t:0.6}]],
  ['The Tortoise kept going, slowly but steadily\u2026',['tort',{t:0,x:-260}],['tort',{d:0.2,x:360,t:6,m:'plod',z:'plod',e:'linear'}]],
  ['\u2026and after a time passed the place where the Hare was sleeping.',['tort',{x:760,t:4.5,m:'plod',e:'linear'}],['tort',{d:4.5,x:1280,t:4,m:'plod',e:'linear'}]],
  ['The Hare slept on very peacefully. When at last he did wake up\u2026',['zed',{d:3,o:0,t:0.4}],['hare',{d:3.4,t:0,p:'sit',y:890,f:1,z:'breathe'}],['hare',{d:3.6,t:1.2,m:'hop'}]],
  ['\u2026the Tortoise was near the goal!',['bg',{x:-1600,t:2.6}],['hare',{x:-360,t:2}],['tort',{t:0,x:900}],['tort',{d:0.4,x:560,t:2.2,e:'ease-out'}],['flag',{d:0.2,x:850,t:2.4}],['fox',{t:0,x:1200,f:-1}],['fox',{d:0.4,x:950,t:2.2}]],
  ['The Hare now ran his swiftest\u2026',['hare',{t:0,p:'leap',y:900}],['dust',{t:0,x:-560,y:860,o:1,s:1.3}],['hare',{d:0.2,x:290,t:3.4,m:'leap',e:'linear',z:'leap'}],['dust',{d:0.2,x:98,t:3.4,m:'leap',e:'linear',z:'leap'}],['tort',{x:660,t:4.6,m:'plod',e:'linear',z:'plod'}]],
  ['\u2026but he could not overtake the Tortoise in time.',['tort',{x:790,t:2,m:'plod',e:'linear',z:'breathe'}],['hare',{d:0.4,x:420,t:1.8,m:'leap',e:'ease-out',z:''}],['dust',{d:0.4,x:228,t:1.8,m:'leap',e:'ease-out',z:''}],['dust',{d:2.3,t:0.8,o:0,s:1.8}],['flag',{d:2,t:2.5,m:'tug'}],['fox',{d:2,t:3,m:'nod'}],['hare',{d:2.4,t:0,p:'sit',y:920,z:'breathe'}],['tort',{d:2.6,t:2,m:'nod'}]]
 ]},

{id:'fox-crow',at:[0,1.2,4,5,6,8,9,11,13,13.55,14,14.5],set:'branch',cast:{
  crow:{i:'crow',w:330,x:520,y:396,m:'breathe',at:'0 0'},
  cheese:{svg:CHEESE,w:140,h:110,x:366,y:252,s:0.72},
  note:{svg:NOTE,w:110,h:130,x:250,y:240,o:0,m:'float'},
  fox:{p:{walk:['fox-walk',380],up:['fox-up',272],sit:['fox-sit',215]},x:-280,y:925},
  grass:{svg:GREEN,w:1020,h:130,x:500,y:1022}},
 beats:[
  ['One bright morning, the Fox was following his sharp nose through the wood in search of a bite to eat.',['fox',{x:230,t:5,m:'walk',e:'linear',z:'breathe'}]],
  ['He saw a Crow on the limb of a tree overhead, and the lucky Crow held a bit of cheese in her beak.',['crow',{t:3,m:'nod'}],['cheese',{t:3,m:'nod'}],['fox',{d:1.5,t:0,p:'up',x:240}]],
  ['\u201cNo need to search any farther,\u201d thought sly Master Fox. \u201cHere is a dainty bite for my breakfast.\u201d',['fox',{t:4,m:'nod'}]],
  ['Up he trotted to the foot of the tree. \u201cGood morning, beautiful creature!\u201d',['fox',{t:0,p:'walk'}],['fox',{d:0.1,x:310,t:1.8,m:'walk'}],['fox',{d:2,t:0,p:'up'}],['fox',{d:2.1,t:2.6,m:'talk'}]],
  ['The Crow watched him suspiciously. She kept her beak tightly closed on the cheese.',['crow',{t:1.4,r:-5}],['cheese',{t:1.4,y:268,x:352}],['crow',{d:3,t:1.2,r:0}],['cheese',{d:3,t:1.2,y:252,x:366}]],
  ['\u201cHow her feathers shine! What a beautiful form, and what splendid wings!\u201d said the Fox.',['fox',{t:5,m:'talk'}]],
  ['\u201cSuch a wonderful Bird should have a very lovely voice. Could she sing just one song, I know I should hail her Queen of Birds.\u201d',['fox',{t:7,m:'talk'}],['crow',{d:4,t:3,m:'nod'}],['cheese',{d:4,t:3,m:'nod'}]],
  ['The Crow forgot all her suspicion, and also her breakfast. She wanted very much to be called Queen of Birds.',['crow',{t:2,s:1.08}],['cheese',{t:2,x:356,y:248}]],
  ['So she opened her beak wide to utter her loudest caw\u2026',['crow',{d:1.2,t:3.4,m:'talk',z:'talk'}],['cheese',{d:1.8,y:530,x:398,t:0.8,r:100,e:'ease-in',b:0.8}],['note',{d:1.4,t:0.5,o:1}],['fox',{d:2.3,t:0.36,m:'hop'}],['cheese',{d:2.6,t:0.15,o:0}]],
  ['\u2026and down fell the cheese, straight into the Fox\u2019s open mouth.',['crow',{t:0.6,m:'',z:'breathe',s:1}],['note',{t:0.6,o:0}],['fox',{t:4,m:'gnaw',z:'breathe'}]],
  ['\u201cThank you,\u201d said Master Fox sweetly, as he walked off.',['fox',{t:0,p:'walk',f:-1}],['fox',{d:0.5,x:190,t:3.4,m:'walk',e:'linear'}]],
  ['\u201cThough it is cracked, you have a voice sure enough. But where are your wits?\u201d',['fox',{t:0,p:'sit',f:1,x:200}],['fox',{d:0.1,t:4.5,m:'talk'}],['crow',{d:3,t:2,r:7}]]
 ]},

{id:'crow-pitcher',at:[0,1,2,2.5,3,4,4.6,5,5.7],set:'dry',cast:{
  back:{svg:'<ellipse cx="122" cy="138" rx="120" ry="136" fill="#3a2a1e"/>',w:244,h:276,x:643,y:805},
  water:{svg:'<path d="M0 14 q30 -16 60 0 t60 0 t60 0 t60 0 t60 0 V420 H0Z" fill="#5fb0c4"/><path d="M0 14 q30 -16 60 0 t60 0 t60 0 t60 0 t60 0" fill="none" stroke="#dff3f5" stroke-width="8"/>',w:300,h:420,x:643,y:1180,box:[522,529,242,276]},
  s1:{svg:STONE('#8d8778'),w:70,h:56,x:330,y:900},s2:{svg:STONE('#a89a80'),w:70,h:56,x:404,y:914},s3:{svg:STONE('#77705f'),w:70,h:56,x:270,y:926},s4:{svg:STONE('#b8a98a'),w:70,h:56,x:352,y:946},s5:{svg:STONE('#8d8778'),w:70,h:56,x:432,y:952},
  jug:{i:'pitcher-open',w:400,x:612,y:932},
  crow:{i:'crow',w:280,x:-260,y:560,f:-1}},
 beats:[
  ['In a spell of dry weather, when the birds could find very little to drink, a thirsty Crow\u2026',['crow',{x:230,y:890,t:3.6,m:'hop',e:'ease-out',z:'breathe'}]],
  ['\u2026found a pitcher with a little water in it.',['crow',{d:1,t:2.4,m:'nod'}]],
  ['But the pitcher was high and had a narrow neck.',['crow',{x:500,y:290,t:1.8,m:'hop',z:'breathe'}],['crow',{d:2.2,r:16,t:0.6}],['crow',{d:2.8,t:1.6,m:'peck'}]],
  ['No matter how he tried, the Crow could not reach the water.',['crow',{t:0.8,r:32}],['crow',{d:0.8,t:3,m:'peck'}],['crow',{d:4.2,t:0.6,r:0}]],
  ['Then an idea came to him.',['crow',{x:210,y:890,t:1.6,m:'hop'}],['crow',{d:2.2,t:2.2,m:'nod'}]],
  ['Picking up some small pebbles, he dropped them into the pitcher\u2026',['s1',{x:640,y:170,t:1.6}],['crow',{x:500,y:290,t:1.6,m:'hop'}],['s1',{d:2.2,y:796,t:1,e:'ease-in'}],['water',{d:3,y:1135,t:1}]],
  ['\u2026one by one.',['crow',{x:240,y:890,t:1,m:'hop'}],['crow',{d:1.2,x:500,y:290,t:1.2,m:'hop'}],['s2',{d:1.2,x:640,y:170,t:1.2}],['s2',{d:2.7,x:692,y:792,t:1,e:'ease-in'}],['water',{d:3.5,y:1090,t:1}]],
  ['With each pebble the water rose a little higher\u2026',['crow',{x:240,y:890,t:0.9,m:'hop'}],['crow',{d:1,x:500,y:290,t:1,m:'hop'}],['s3',{d:1,x:640,y:170,t:1}],['s3',{d:2.1,x:594,y:792,t:0.9,e:'ease-in'}],['water',{d:2.8,y:1045,t:0.9}],['crow',{d:3.2,x:240,y:890,t:0.9,m:'hop'}],['crow',{d:4.2,x:500,y:290,t:1,m:'hop'}],['s4',{d:4.2,x:640,y:170,t:1}],['s4',{d:5.3,x:618,y:756,t:0.9,e:'ease-in'}],['water',{d:6,y:1000,t:0.9}]],
  ['\u2026until at last it was near enough so he could drink.',['s5',{x:640,y:170,t:0.8}],['s5',{d:0.9,x:670,y:754,t:0.8,e:'ease-in'}],['water',{d:1.5,y:960,t:1}],['crow',{d:2.6,t:0.6,r:32}],['crow',{d:3.2,t:3.4,m:'peck'}]]
 ]},

{id:'wind-sun',at:[0,1,2,3,5,6,7,9,9.65,10.4,11],pic:1,set:'sky',cast:{
  dusk:{svg:'<rect width="1000" height="1000" fill="#5f7f98"/>',w:1000,h:1000,x:500,y:1000,o:0},
  rays:{svg:RAYS,w:500,h:500,x:760,y:470,at:'0 -250px',m:'spin',s:0.9},
  sun:{i:'sunface',w:230,x:760,y:335,m:'float'},
  windc:{svg:'<g transform="scale(1.35)">'+P('M0 90 q-6 -54 50 -56 q30 -40 90 -20 q44 -24 82 12 q56 0 54 52 q34 12 24 50 q-10 34 -52 30 q-40 34 -84 8 q-44 26 -84 -2 q-70 12 -80 -74Z','#eef2f2',5)+'</g>',w:420,h:260,x:225,y:360,m:'float'},
  wind:{i:'windface',w:200,x:240,y:320,m:'float'},
  gust:{svg:GUST,w:470,h:230,x:470,y:640,o:0,m:'streak'},
  man:{p:{walk:['walker',300],rest:['rester',520]},x:-240,y:955,f:1},
  grass:{svg:GREEN,w:1020,h:130,x:500,y:1030}},
 beats:[
  ['The North Wind and the Sun had a quarrel about which of them was the stronger.',['wind',{t:4,m:'talk'}],['windc',{t:4,m:'talk'}],['sun',{d:3,t:3,m:'nod'}]],
  ['While they were disputing, a Traveller passed along the road, wrapped in a cloak.',['man',{x:480,t:6,m:'walk',e:'linear',z:'breathe'}]],
  ['\u201cLet us agree,\u201d said the Sun, \u201cthat he is the stronger who can strip that Traveller of his cloak.\u201d',['sun',{t:5.5,m:'talk'}]],
  ['\u201cVery well,\u201d growled the North Wind, and at once sent a cold, howling blast against the Traveller.',['wind',{t:3,m:'blow',z:'blow'}],['windc',{t:3,m:'blow',z:'blow'}],['dusk',{d:2,t:1,o:0.45}],['sun',{d:2,x:1160,t:2.2}],['rays',{d:2,x:1160,t:2.2}],['gust',{d:3,t:0.4,o:1}],['man',{d:3.2,t:1,m:'lean',z:'lean'}]],
  ['The harder the Wind blew, the tighter he held the cloak to him.',['man',{t:4,x:560}]],
  ['The North Wind tore angrily at the cloak, but all his efforts were in vain.',['wind',{t:1,s:1.15}],['windc',{t:1,s:1.12}],['man',{d:1,t:4,x:600}]],
  ['Then the Sun began to shine. At first his beams were gentle\u2026',['gust',{t:0.5,o:0}],['wind',{t:2.4,x:-260,m:'',z:'float'}],['windc',{t:2.4,x:-280,m:'',z:'float'}],['dusk',{t:2.4,o:0}],['sun',{d:0.6,x:500,t:3}],['rays',{d:0.6,x:500,t:3}],['man',{d:1.5,t:0,z:'breathe',m:''}]],
  ['\u2026and in the pleasant warmth, the Traveller unfastened his cloak and let it hang loosely.',['man',{t:3.4,x:520,m:'walk'}],['sun',{t:3,s:1.1}],['rays',{t:3,s:1.05}]],
  ['The Sun\u2019s rays grew warmer and warmer.',['sun',{t:3,s:1.3}],['rays',{t:3,s:1.3}],['man',{d:1.6,t:2.6,m:'nod'}]],
  ['At last he became so heated that he pulled off his cloak\u2026',['man',{d:1.4,t:0.4,o:0}],['man',{d:1.9,t:0,p:'rest',x:700,y:960,m:'breathe',z:'breathe'}],['man',{d:2,t:0.6,o:1}]],
  ['\u2026and threw himself down in the welcome shade of a tree by the roadside.',['sun',{t:4,m:'nod'}]]
 ]},

{id:'fox-stork',at:[0,1,2,3,4.4,6,7,8,9.3,11,12,13],pic:1,set:'marsh',cast:{
  table:{svg:STUMP,w:300,h:164,x:500,y:930},
  dish:{i:'dish',w:300,x:500,y:795},
  steam:{svg:STEAM,w:130,h:120,x:500,y:715,m:'float'},
  fox:{p:{sit:['fox-sit',270],lap:['fox-lap',460]},x:220,y:930,m:'breathe'},
  stork:{p:{a:['stork-a',310],b:['stork-b',470]},x:1300,y:935,f:-1},
  jar:{i:'jar',w:124,x:500,y:806,o:0},
  grass:{svg:GREEN,w:1020,h:130,x:500,y:1026}},
 beats:[
  ['The Fox one day thought of a plan to amuse himself at the expense of the Stork, whose odd appearance he was always laughing at.',['fox',{d:1,t:4,m:'nod'}]],
  ['\u201cYou must come and dine with me today,\u201d he said, smiling to himself.',['fox',{t:4,m:'talk'}]],
  ['The Stork gladly accepted, and arrived in good time and with a very good appetite.',['stork',{x:810,t:4.4,m:'walk',z:'breathe',e:'linear'}]],
  ['For dinner the Fox served soup. But it was set out in a very shallow dish\u2026',['dish',{t:1.4,m:'hop'}],['steam',{t:1,s:1.1}]],
  ['\u2026and all the Stork could do was to wet the very tip of his bill.',['stork',{t:0,p:'b',f:1,x:900,y:965}],['stork',{d:0.2,t:0.9,r:-24}],['stork',{d:1.2,t:3.4,m:'peck'}]],
  ['The Fox lapped it up easily, and made a great show of enjoyment.',['fox',{t:0,p:'lap',f:-1,x:215,y:905}],['fox',{d:0.2,t:4.4,m:'nod'}],['steam',{d:2.6,t:1,o:0}],['stork',{t:0,p:'a',f:-1,x:810,y:935,r:0}]],
  ['The hungry Stork was much displeased. But he was a calm, even-tempered fellow, and saw no good in flying into a rage.',['fox',{t:0,p:'sit',f:1,x:220,y:930}],['stork',{d:1,t:2,m:'nod'}]],
  ['Instead, not long afterwards, he invited the Fox to dine with him in turn.',['dish',{t:0.6,o:0}],['stork',{d:1,t:3,m:'talk'}],['jar',{d:1.6,t:0,s:0.6}],['jar',{d:1.7,t:0.7,o:1,s:1}]],
  ['He served a fish dinner that had a very appetising smell. But it was in a tall jar with a very narrow neck.',['steam',{t:0,x:500,y:506}],['steam',{d:0.4,t:0.8,o:1}],['fox',{d:1.4,t:3,m:'nod'}]],
  ['The Stork could easily get at the food with his long bill.',['stork',{t:0,p:'b',f:1,x:702}],['stork',{d:0.4,t:4,m:'dip',z:'breathe'}]],
  ['All the Fox could do was to lick the outside of the jar, and sniff at the delicious odour.',['fox',{t:0,p:'lap',f:-1,x:225,y:905}],['fox',{d:0.2,t:4.6,m:'gnaw'}]],
  ['And when the Fox lost his temper, the Stork said calmly:',['fox',{t:0,p:'sit',f:1,x:210,y:930}],['fox',{d:0.2,t:3.6,m:'shake'}],['stork',{d:3,t:0,p:'a',f:-1,x:810}]]
 ]},

{id:'bell-cat',at:[0,2,3,3.65,4,5,6,7,8,9,9.7],set:'wall',cast:{
  cat:{i:'cat-door',w:240,x:836,y:832,o:0},
  door:{svg:P('M10 640 V160 q0 -146 136 -146 t136 146 V640Z','#8a5b34',7)+'<path d="M78 40 V640 M146 14 V640 M214 40 V640" stroke="#6a4224" stroke-width="6"/>'+C(48,360,14,'#d9a441'),w:292,h:642,x:840,y:834,at:'-146px 0'},
  crowd:{i:'mice-crowd',w:380,x:200,y:930,m:'breathe'},
  crate:{svg:CRATE,w:220,h:126,x:520,y:900},
  young:{i:'mouse-young',w:190,x:350,y:952,m:'breathe'},
  old:{i:'mouse-old',w:230,x:-200,y:962},
  bubble:{svg:BUBBLE,w:370,h:310,x:300,y:460,o:0,m:'float'},
  bell:{svg:BELL,w:130,h:156,x:296,y:370,o:0,m:'tug'}},
 beats:[
  ['The Mice once called a meeting to decide on a plan to free themselves of their enemy, the Cat.',['crowd',{t:5,m:'talk'}]],
  ['They lived in such constant fear of her claws that they hardly dared stir from their dens by night or day.',['cat',{t:0,o:1}],['door',{d:1.2,t:1.4,s:1,x:1080}],['crowd',{d:2.4,t:3,m:'shake'}],['young',{d:2.4,t:3,m:'shake'}],['door',{d:5.6,x:840,t:0.8}]],
  ['Many plans were discussed, but none of them was thought good enough.',['crowd',{t:4,m:'talk'}]],
  ['At last a very young Mouse got up and said:',['young',{x:520,y:786,t:1.6,m:'hop',z:'breathe'}]],
  ['\u201cI have a plan that seems very simple, but I know it will be successful.\u201d',['young',{t:4.6,m:'talk'}],['crowd',{d:3,t:2,m:'nod'}]],
  ['\u201cAll we have to do is to hang a bell about the Cat\u2019s neck.\u201d',['young',{t:4.4,m:'talk'}],['bubble',{d:0.8,t:0.6,o:1}],['bell',{d:1.2,t:0.6,o:1}]],
  ['\u201cWhen we hear the bell ringing, we will know immediately that our enemy is coming.\u201d',['young',{t:5,m:'talk'}],['bell',{t:1,s:1.2}]],
  ['All the Mice were much surprised that they had not thought of such a plan before.',['bubble',{t:0.6,o:0}],['bell',{t:0.6,o:0}],['crowd',{d:0.6,t:4,m:'hop'}],['young',{d:0.6,t:4,m:'hop'}]],
  ['But in the midst of the rejoicing, an old Mouse arose.',['old',{x:350,t:4.4,m:'plod',z:'breathe'}],['crowd',{d:2,x:170,t:1}]],
  ['\u201cI will say that the plan of the young Mouse is very good,\u201d said he. \u201cBut let me ask one question:\u201d',['old',{t:5.6,m:'talk'}]],
  ['\u201cWho will bell the Cat?\u201d',['door',{d:1.4,x:1080,t:1.4}],['old',{t:2,m:'nod'}],['crowd',{d:2.8,t:3,m:'shake'}],['young',{d:2.8,t:3,m:'shake'}]]
 ]},

{id:'fox-grapes',at:[0,1,2,4,5,6,7,9],set:'vine',cast:{
  g2:{i:'grapes',w:95,x:590,y:440,m:'sway',at:'0 -150px'},
  g1:{i:'grapes',w:112,x:470,y:458,m:'sway',at:'0 -180px'},
  stars:{svg:STARS,w:240,h:120,x:470,y:640,o:0},
  dust:{svg:DUST,w:190,h:120,x:470,y:950,o:0},
  fox:{p:{walk:['fox-walk',330],up:['fox-up',230],sit:['fox-sit',190]},x:-300,y:938},
  grass:{svg:GREEN,w:1020,h:130,x:500,y:1026}},
 beats:[
  ['A Fox one day spied a beautiful bunch of ripe grapes hanging from a vine in a tree.',['fox',{x:270,t:4.6,m:'walk',e:'linear',z:'breathe'}]],
  ['They seemed ready to burst with juice, and the Fox\u2019s mouth watered as he gazed longingly at them.',['fox',{t:0,p:'up',x:290}],['g1',{d:1,t:1,s:1.12}],['g1',{d:2.4,t:1,s:1}],['fox',{d:1,t:3,m:'nod'}]],
  ['The bunch hung from a high branch, and the Fox had to jump for it. He missed it by a long way.',['fox',{d:2,x:380,y:870,r:-10,t:0.45,e:'ease-out'}],['fox',{d:2.5,x:440,y:938,r:0,t:0.5,e:'ease-in'}],['dust',{d:3.1,t:0,o:1,s:0.8}],['dust',{d:3.2,t:1,o:0,s:1.5}]],
  ['So he walked off a short distance and took a running leap at it\u2026',['fox',{t:0,p:'walk',f:-1}],['fox',{d:0.1,x:150,t:2.2,m:'walk'}],['fox',{d:2.5,t:0.2,f:1}],['fox',{d:3,x:380,y:938,t:0.8,m:'run',e:'linear'}],['fox',{d:3.8,x:500,y:830,r:-18,t:0.5,e:'ease-out'}],['fox',{d:4.4,x:700,y:938,r:6,t:0.5,e:'ease-in'}],['dust',{d:4.8,x:700,t:0,o:1,s:0.9}],['dust',{d:4.9,t:1,o:0,s:1.6}],['fox',{d:5,t:0.4,r:0}]],
  ['\u2026only to fall short once more. Again and again he tried, but in vain.',['fox',{t:0,p:'up',f:-1}],['fox',{d:0.4,y:865,x:640,t:0.5,e:'ease-out'}],['fox',{d:1,y:938,x:600,t:0.4,e:'ease-in'}],['fox',{d:1.8,y:858,x:530,t:0.5,e:'ease-out'}],['fox',{d:2.4,y:938,x:520,t:0.4,e:'ease-in'}],['fox',{d:3.2,y:875,x:450,t:0.5,e:'ease-out'}],['fox',{d:3.8,y:938,x:430,t:0.4,e:'ease-in'}],['stars',{d:4.2,t:0.3,o:1,x:430}],['stars',{d:5.4,t:0.6,o:0}]],
  ['Now he sat down and looked at the grapes in disgust.',['fox',{t:0,p:'sit',f:1,x:330,z:'breathe'}]],
  ['\u201cWhat a fool I am,\u201d he said. \u201cHere I am wearing myself out to get a bunch of sour grapes that are not worth gaping for.\u201d',['fox',{t:6,m:'talk'}]],
  ['And off he walked, very, very scornfully.',['fox',{t:0,p:'walk',f:1}],['fox',{d:0.2,x:1320,t:6,m:'walk',e:'linear'}]]
 ]}
];
function find(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return LIST[i];return null}
return {LIST:LIST,SIZE:SIZE,find:find,set:function(n){return SETS[n]()}};
})();
