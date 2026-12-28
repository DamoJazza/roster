/* =====================================================================
   TELLY ART (telly/art.js): the little posters on the TV home tiles.

   All drawn by us in flat ink shapes, in the same style as the view behind
   them. They are our own pictures of what a tile is for (a cinema, a
   record, a house), never a service's logo.
   Each picture is the inside of a 400 x 225 SVG and takes its colours from
   the tile's ink: --i (the ink), --d darker, --dd darkest, --l lighter,
   --ll lightest, --p paper. Anything with a class of its own moves while
   the tile is chosen (the moves are in telly.html, under ART MOVES).
   To add one: add a line to PICS. The key goes in a tile's "pic".
   ===================================================================== */
var TellyArt=(function(){
'use strict';
function rep(n,f){var o='',i;for(i=0;i<n;i++)o+=f(i);return o}
function ci(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--'+f+')"/>'}
function re(x,y,w,h,f,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(r?' rx="'+r+'"':'')+' fill="var(--'+f+')"/>'}
function pa(d,f){return '<path d="'+d+'" fill="var(--'+f+')"/>'}
var HILL=pa('M0 225V176Q70 146 150 168Q240 128 330 160Q370 150 400 158V225Z','d');
var PICS={
  cinema:['Cinema',function(){
    return re(0,0,400,225,'dd')+'<path d="M92 34H308V150H92Z" fill="var(--p)"/><path class="beam" d="M92 34H308V150H92Z" fill="var(--ll)"/>'
      +pa('M92 150L60 190H340L308 150Z','d')
      +'<g class="curL">'+rep(4,function(i){return '<path d="M'+(i*30-6)+' 0H'+(i*30+26)+'V168Q'+(i*30+10)+' 184 '+(i*30-6)+' 168Z" fill="var(--'+(i%2?'i':'l')+')"/>'})+'</g>'
      +'<g class="curR">'+rep(4,function(i){return '<path d="M'+(374-i*30)+' 0H'+(406-i*30)+'V168Q'+(390-i*30)+' 184 '+(374-i*30)+' 168Z" fill="var(--'+(i%2?'i':'l')+')"/>'})+'</g>'
      +'<path d="M0 0H400V20'+rep(10,function(i){return 'Q'+(380-i*40)+' 40 '+(360-i*40)+' 20'})+'Z" fill="var(--i)"/>'
      +rep(6,function(i){return '<path d="M'+(14+i*66)+' 225V206Q'+(14+i*66)+' 188 '+(38+i*66)+' 188Q'+(62+i*66)+' 188 '+(62+i*66)+' 206V225Z" fill="var(--dd)" stroke="var(--d)" stroke-width="3"/>'})}],
  telly:['Old telly',function(){
    return re(0,0,400,225,'i')+pa('M400 0V225H210Z','l')
      +'<g class="wob"><path d="M205 62L168 14M205 62L252 8" stroke="var(--dd)" stroke-width="6" stroke-linecap="round"/>'+ci(168,14,7,'dd')+ci(252,8,7,'dd')+'</g>'
      +re(108,56,196,122,'dd',16)+re(140,176,12,20,'dd',4)+re(260,176,12,20,'dd',4)
      +'<clipPath id="tvc"><rect x="122" y="70" width="128" height="94" rx="20"/></clipPath><g clip-path="url(#tvc)">'+re(122,70,128,94,'ll')
      +'<circle class="sunup" cx="186" cy="112" r="24" fill="var(--p)"/>'+pa('M122 164V134Q160 108 196 134Q226 116 250 130V164Z','i')+pa('M122 164V148Q170 134 250 152V164Z','d')+'</g>'
      +ci(278,90,11,'l')+ci(278,120,11,'l')+re(267,142,22,4,'l')+re(267,151,22,4,'l')}],
  record:['Record',function(){
    return re(0,0,400,225,'d')+pa('M0 0H190L64 225H0Z','i')
      +'<g class="spin" style="transform-origin:236px 118px">'+ci(236,118,98,'dd')+[84,70,56].map(function(r){return '<circle cx="236" cy="118" r="'+r+'" fill="none" stroke="var(--d)" stroke-width="2.5"/>'}).join('')
      +'<path d="M236 118L306 48A98 98 0 0 1 332 96Z" fill="var(--l)" opacity=".28"/><path d="M236 118L166 188A98 98 0 0 1 140 140Z" fill="var(--l)" opacity=".28"/>'
      +ci(236,118,36,'ll')+pa('M236 82A36 36 0 0 1 236 154Z','l')+ci(236,118,6,'dd')+'</g>'
      +'<g class="arm" style="transform-origin:364px 34px"><path d="M364 34L350 120L300 148" fill="none" stroke="var(--p)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'+ci(364,34,15,'p')+'</g>'}],
  popcorn:['Popcorn',function(){
    var P=[[158,86],[184,70],[212,62],[240,72],[258,90],[176,96],[204,88],[232,94],[194,54],[226,48]];
    return re(0,0,400,225,'i')+rep(5,function(i){return ci(340-i*4,20+i*4,120-i*24,i%2?'i':'d')})
      +P.map(function(p,i){return '<g class="pop p'+(i%4)+'">'+ci(p[0],p[1],17,'p')+ci(p[0]+11,p[1]-7,11,'p')+ci(p[0]-5,p[1]+5,8,'ll')+'</g>'}).join('')
      +pa('M138 96H278L260 214H156Z','p')+pa('M160 96H184L190 214H170ZM208 96H232L230 214H209Z M256 96H278L260 214H250Z','l')}],
  reel:['Film reel',function(){
    return re(0,0,400,225,'d')+pa('M0 225V150L400 60V225Z','i')
      +'<g class="spin" style="transform-origin:226px 104px">'+ci(226,104,86,'p')+ci(226,104,74,'ll')+rep(5,function(i){var a=(i*72-90)*Math.PI/180;return ci((226+Math.cos(a)*43).toFixed(1),(104+Math.sin(a)*43).toFixed(1),20,'dd')})+ci(226,104,11,'dd')+'</g>'
      +pa('M236 178H400V214H170Q214 208 236 178Z','dd')+rep(8,function(i){return re(256+i*19,186,10,8,'ll',2)+re(256+i*19,200,10,8,'ll',2)})}],
  calendar:['Calendar',function(c){
    return re(0,0,400,225,'i')+pa('M0 0H400L0 225Z','l')
      +'<g transform="rotate(-5 230 116)">'+re(150,38,160,156,'dd',12)+re(144,30,160,156,'p',12)+'<path d="M144 42Q144 30 156 30H292Q304 30 304 42V68H144Z" fill="var(--d)"/>'
      +'<text x="224" y="58" text-anchor="middle" class="tx" font-size="24" fill="var(--p)">'+c.month+'</text><text x="224" y="160" text-anchor="middle" class="tx big" font-size="92" fill="var(--dd)">'+c.day+'</text>'
      +'<path class="flip" d="M304 186V140L262 186Z" fill="var(--ll)"/>'+re(178,18,10,26,'dd',5)+re(260,18,10,26,'dd',5)+'</g>'}],
  move:['On the move',function(){
    return re(0,0,400,225,'l')+ci(226,108,84,'ll')+HILL
      +'<g stroke="var(--dd)" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M226 100V146"/><path d="M226 146L200 176L196 208M226 146L254 172L262 208"/><g class="armL" style="transform-origin:226px 104px"><path d="M226 104L188 82L172 44"/></g><g class="armR" style="transform-origin:226px 104px"><path d="M226 104L264 82L280 44"/></g></g>'+ci(226,68,19,'dd')
      +pa('M0 225V206Q200 192 400 206V225Z','dd')}],
  dice:['Dice',function(){
    function d(x,y,r,n,c,k){var P={5:[[-24,-24],[24,-24],[0,0],[-24,24],[24,24]],3:[[-24,-24],[0,0],[24,24]]}[n];
      return '<g class="'+k+'" style="transform-origin:'+x+'px '+y+'px"><g transform="rotate('+r+' '+x+' '+y+')">'+re(x-46,y-46,92,92,c,16)+P.map(function(p){return ci(x+p[0],y+p[1],8.5,'dd')}).join('')+'</g></g>'}
    return re(0,0,400,225,'i')+pa('M0 225V170H400V225Z','d')+pa('M400 0V170H250Z','l')+d(182,106,-14,5,'p','rollA')+d(286,126,18,3,'ll','rollB')}],
  house:['Home',function(c){
    var K=c.kids&&c.kids.length?c.kids:[{c:'#ffd27a'},{c:'#ffd27a'},{c:'#ffd27a',on:1}];
    return re(0,0,400,225,'d')+ci(330,46,20,'ll')+HILL.replace('--d','--dd')
      +pa('M126 96L230 30L334 96V206H126Z','i')+pa('M112 104L230 26L348 104L338 116L230 46L122 116Z','ll')+re(284,34,20,42,'i')
      +K.slice(0,3).map(function(k,i){var x=146+i*62;return '<g class="'+(k.on?'lamp':'')+'">'+(k.on?'<rect x="'+(x-9)+'" y="103" width="62" height="70" rx="8" fill="'+k.c+'" opacity=".35"/>':'')+'<rect x="'+x+'" y="112" width="44" height="52" rx="4" fill="'+(k.on?k.c:'var(--dd)')+'"'+(k.on?'':' ')+'/>'
        +'<path d="M'+(x+22)+' 112V164M'+x+' 138H'+(x+44)+'" stroke="var(--i)" stroke-width="4"/>'+(k.on?'':'<rect x="'+x+'" y="158" width="44" height="6" fill="'+k.c+'"/>')+'</g>'}).join('')
      +pa('M0 225V204H400V225Z','dd')}],
  sofa:['Sofa',function(){
    return re(0,0,400,225,'i')+re(0,170,400,55,'d')+ci(230,86,66,'l')
      +pa('M130 98Q130 76 152 76H308Q330 76 330 98V150H130Z','ll')+re(130,136,200,42,'p',12)+pa('M230 138V176','d')+re(228,140,4,34,'ll')
      +re(104,112,40,76,'ll',18)+re(316,112,40,76,'ll',18)+re(120,184,12,18,'dd',3)+re(328,184,12,18,'dd',3)
      +'<g class="bob"><path d="M196 124Q190 158 204 156Q214 156 218 146H242Q246 156 256 156Q270 158 264 124Q262 112 248 114H212Q198 112 196 124Z" fill="var(--dd)"/>'+ci(212,130,6,'ll')+ci(248,130,6,'l')+'</g>'}],
  stars:['Stars',function(){
    function s(x,y,r,k){return '<path class="tw t'+k+'" style="transform-origin:'+x+'px '+y+'px" d="M'+x+' '+(y-r)+'Q'+(x+r*.12)+' '+(y-r*.12)+' '+(x+r)+' '+y+'Q'+(x+r*.12)+' '+(y+r*.12)+' '+x+' '+(y+r)+'Q'+(x-r*.12)+' '+(y+r*.12)+' '+(x-r)+' '+y+'Q'+(x-r*.12)+' '+(y-r*.12)+' '+x+' '+(y-r)+'Z" fill="var(--p)"/>'}
    return re(0,0,400,225,'dd')+pa('M0 225L260 0H400L120 225Z','d')+'<path d="M250 24L222 158M176 98L292 76" stroke="var(--l)" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/>'
      +s(250,24,17,0)+s(222,158,22,1)+s(176,98,19,2)+s(292,76,14,3)+s(262,112,8,0)+s(106,134,18,1)+s(64,120,20,2)
      +[[40,40],[90,62],[140,26],[330,130],[360,48],[320,190],[150,180]].map(function(p){return ci(p[0],p[1],2.6,'ll')}).join('')+pa('M0 225V206Q110 186 190 204Q290 180 400 200V225Z','dd')}],
  weather:['Weather',function(){
    return re(0,0,400,225,'i')+'<g class="ray" style="transform-origin:268px 82px">'+rep(12,function(i){return '<rect x="263" y="6" width="10" height="24" rx="5" fill="var(--ll)" transform="rotate('+i*30+' 268 82)"/>'})+'</g>'+ci(268,82,44,'p')
      +'<g class="drift">'+pa('M116 164Q86 164 86 138Q88 112 116 112Q124 74 166 76Q198 76 208 104Q222 92 240 102Q254 110 252 124Q276 128 274 146Q272 164 250 164Z','ll')+'</g>'
      +rep(5,function(i){return '<rect class="drop p'+(i%4)+'" x="'+(116+i*30)+'" y="'+(174+(i%2)*8)+'" width="6" height="22" rx="3" fill="var(--l)" transform="rotate(14 '+(116+i*30)+' 180)"/>'})}],
  pot:['Cooking pot',function(){
    return re(0,0,400,225,'i')+re(0,184,400,41,'d')
      +rep(3,function(i){return '<path class="steam p'+i+'" d="M'+(184+i*38)+' 72q-14 -14 0 -28t0 -28" fill="none" stroke="var(--ll)" stroke-width="8" stroke-linecap="round"/>'})
      +'<g class="lid"><path d="M140 96Q150 80 222 80Q294 80 304 96Z" fill="var(--p)"/>'+re(208,68,28,12,'p',6)+'</g>'+pa('M136 100H308V160Q308 188 280 188H164Q136 188 136 160Z','dd')+re(110,116,32,14,'dd',7)+re(302,116,32,14,'dd',7)+pa('M156 116H166V160Q166 168 174 172H168Q156 172 156 158Z','l')}],
  posts:['Goal posts',function(){
    return re(0,0,400,225,'l')+ci(330,54,34,'ll')+pa('M0 225V158Q200 140 400 158V225Z','i')+pa('M0 225V196Q200 178 400 196V225Z','d')
      +re(168,14,9,158,'p',4)+re(276,14,9,158,'p',4)+re(170,104,114,8,'p',4)+'<path d="M92 176Q150 30 226 58" fill="none" stroke="var(--p)" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>'
      +'<g class="kick"><ellipse cx="226" cy="60" rx="27" ry="16" fill="var(--dd)" transform="rotate(-28 226 60)"/><path d="M214 66L238 54" stroke="var(--p)" stroke-width="3"/></g>'}],
  radio:['Radio',function(){
    return re(0,0,400,225,'d')+rep(3,function(i){return '<circle class="ring p'+i+'" cx="296" cy="36" r="'+(26+i*24)+'" fill="none" stroke="var(--l)" stroke-width="5"/>'})
      +'<path d="M150 84L296 36" stroke="var(--p)" stroke-width="6" stroke-linecap="round"/>'+ci(296,36,8,'p')+re(112,82,226,112,'ll',16)+ci(170,138,40,'dd')+rep(3,function(i){return '<circle cx="170" cy="138" r="'+(10+i*10)+'" fill="none" stroke="var(--l)" stroke-width="3"/>'})
      +re(228,102,92,32,'dd',5)+'<rect class="dial" x="256" y="104" width="4" height="28" fill="var(--p)"/>'+ci(246,162,13,'dd')+ci(300,162,13,'dd')}],
  pad:['Game controller',function(){
    return re(0,0,400,225,'i')+pa('M0 0H250L120 225H0Z','d')
      +'<g class="bob">'+pa('M140 82Q148 58 178 60H278Q308 58 316 82L340 156Q346 190 318 188Q302 186 288 158H168Q154 186 138 188Q110 190 116 156Z','p')+re(158,96,42,14,'dd',4)+re(172,82,14,42,'dd',4)+ci(282,84,8.5,'l')+ci(282,120,8.5,'dd')+ci(264,102,8.5,'i')+ci(300,102,8.5,'d')+ci(202,138,13,'ll')+ci(254,138,13,'ll')+'</g>'}],
  hills:['Hills',function(){
    return re(0,0,400,225,'l')+'<circle class="sunup" cx="270" cy="88" r="42" fill="var(--p)"/>'+pa('M0 225V138Q60 96 130 128Q200 74 270 122Q330 92 400 130V225Z','i')+pa('M0 225V172Q110 128 210 170Q310 134 400 176V225Z','d')+pa('M0 225V204Q150 176 400 208V225Z','dd')
      +'<g class="bird"><path d="M118 62Q132 48 146 62Q160 48 174 62" fill="none" stroke="var(--dd)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>'}],
  globe:['Any website',function(){
    return re(0,0,400,225,'i')+pa('M400 0V225H150Z','d')+ci(226,104,78,'ll')+'<g fill="none" stroke="var(--dd)" stroke-width="5"><circle cx="226" cy="104" r="78"/><path d="M148 104H304M162 62H290M162 146H290"/><ellipse class="turn" style="transform-origin:226px 104px" cx="226" cy="104" rx="36" ry="78"/><path d="M226 26V182"/></g>'}]
};
/* the marks used on buttons */
var MARK={plus:'<path d="M12 4v16M4 12h16"/>',pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',cog:'<circle cx="12" cy="12" r="3.4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.8v.2"/>'};
return {
  PICS:PICS,
  svg:function(k,c){var p=PICS[k]||PICS.globe,n='u'+(Math.random()*1e9|0);return '<svg class="art" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+p[1](c||{}).replace(/tvc/g,n)+'</svg>'},
  mark:function(k){return '<svg class="mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+MARK[k]+'</svg>'}
};
})();
