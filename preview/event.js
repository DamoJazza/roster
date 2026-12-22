/* =====================================================================
   EVENT MODE (Dec 17): a play timer for busy days like Christmas.
   When it is on, a small clock shows how much play time is left. When it
   runs out, a "time for a break" screen covers every page and suggests
   things to do away from the screen, then play opens again by itself.
   A grown-up can add time, end the break, or switch it off.

   Off until a grown-up switches it on:
     fridge         Home > Who's here > a grown-up > My stuff > Event mode
     family edition Settings > Event mode
   Settings (all adjustable): play time, break time, the clock, the chime.
   Saved in this screen's own storage only ('event-mode'). Nothing is sent.

   Self-contained ES5. Pages may set window.EventIdeas (an array of extra
   ideas) before this file loads. To take it out, remove event.js and its
   script tags; nothing else depends on it.
   ===================================================================== */
(function(){
'use strict';
var win=window,doc=document,K='event-mode';
var DEF={on:0,play:60,brk:15,clock:1,chime:1,phase:'play',until:0,warned:0};
var IDEAS=['Go outside and kick a ball around','Backyard cricket: grown-ups bowl underarm','Help set the table','Help clear the table','Pull a cracker at the table and read the joke out loud','Play hide and seek','Draw a picture for someone here','Build a fort with cushions','Go for a walk around the block with a grown-up','Have a glass of water and a snack','Play Simon says','Do ten star jumps, then ten more','Find someone you haven&#8217;t talked to today and ask them a question','Play I spy','Give the pet a pat (if there is one)','Help tidy up the wrapping paper','Run under the sprinkler (ask first!)','Play a card game','Make up a dance and show everyone','Read a book for a while'];
var XIDEAS=['Help set the Christmas table','Collect the wrapping paper into one big bag','Sing a Christmas carol for the grown-ups','Count how many Christmas decorations you can find','Make a paper snowflake','Thank someone for a present'];
function now(){return new Date().getTime()}
function esc(s){return String(s==null?'':s).replace(/&(?!#?\w+;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function load(){var o=null,k;try{o=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}if(!o||typeof o!=='object')o={};for(k in DEF)if(!(k in o))o[k]=DEF[k];return o}
function save(o){try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
function $(id){return doc.getElementById(id)}
function mmss(ms){var s=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(s/60);s=s%60;return (m>=60?Math.floor(m/60)+':'+(m%60<10?'0':'')+(m%60):m)+':'+(s<10?'0':'')+s}
function mins(n){return n===60?'1 hour':n%60===0?(n/60)+' hours':n>60?Math.floor(n/60)+' hr '+(n%60)+' min':n+' minutes'}
function px(n){var w=win.innerWidth||800,h=win.innerHeight||800,m=Math.min(w,h);return Math.round(n*Math.max(.6,Math.min(1.6,m/800)))}
function ideas(){var a=IDEAS.slice(),i;if(new Date().getMonth()===11)a=XIDEAS.concat(a);if(win.EventIdeas&&win.EventIdeas.length)for(i=0;i<win.EventIdeas.length;i++)a.unshift(esc(win.EventIdeas[i]));return a}
function pick(n){var a=ideas(),out=[],i,j,t;for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t}for(i=0;i<n&&i<a.length;i++)out.push(a[i]);return out}

/* ---------------- sound: one soft chime, at the page's own volume ---------------- */
var AC=null;
function vol(){var v=70,s;try{s=localStorage.getItem('family-volume');if(s!==null&&s!==''&&!isNaN(+s))v=+s}catch(e){}try{if(win.Fam&&Fam.cfg()&&Fam.cfg().sound===0)return 0}catch(e){}v=Math.max(0,Math.min(100,v))/100;return v*v}
function chime(){
  var o=load(),A=win.AudioContext||win.webkitAudioContext,lv=vol()*0.25,f=[784,659,523],i,os,g,t;
  if(!o.chime||!A||!lv)return;
  try{if(!AC)AC=new A();t=AC.currentTime;
    for(i=0;i<3;i++){os=AC.createOscillator();g=AC.createGain();os.type='sine';os.frequency.value=f[i];g.gain.setValueAtTime(0.0001,t+i*.28);g.gain.exponentialRampToValueAtTime(lv,t+i*.28+.03);g.gain.exponentialRampToValueAtTime(0.0001,t+i*.28+.6);os.connect(g);g.connect(AC.destination);os.start(t+i*.28);os.stop(t+i*.28+.65)}
  }catch(e){}
}

/* ---------------- look ---------------- */
function css(){
  if($('evcss'))return;
  var s=doc.createElement('style');s.id='evcss';
  s.innerHTML=''
  +'#evc{position:fixed;top:8px;left:50%;z-index:9000;-webkit-transform:translateX(-50%);transform:translateX(-50%);background:#1f2933;color:#fff;border:0;border-radius:999px;padding:6px 14px;font:800 15px/1.2 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.25);opacity:.92}'
  +'#evc.low{background:#e65100;-webkit-animation:evp 1.4s ease-in-out infinite;animation:evp 1.4s ease-in-out infinite}'
  +'@-webkit-keyframes evp{0%,100%{-webkit-transform:translateX(-50%) scale(1)}50%{-webkit-transform:translateX(-50%) scale(1.08)}}'
  +'@keyframes evp{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.08)}}'
  +'#evb,#evp{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9500;overflow-y:auto;-webkit-overflow-scrolling:touch;text-align:center;font-family:-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'
  +'#evb{background:#1b5e20;background:-webkit-linear-gradient(top,#0d47a1 0%,#1565c0 40%,#2e7d32 100%);background:linear-gradient(180deg,#0d47a1 0%,#1565c0 40%,#2e7d32 100%);color:#fff}'
  +'#evb .ein{padding:24px 18px 30px;max-width:900px;margin:0 auto}'
  +'#evb h2{margin:10px 0 4px;font-weight:900;text-shadow:0 4px 0 rgba(0,0,0,.25)}'
  +'#evb .esun{display:inline-block;-webkit-animation:evs 6s linear infinite;animation:evs 6s linear infinite}'
  +'@-webkit-keyframes evs{to{-webkit-transform:rotate(360deg)}}@keyframes evs{to{transform:rotate(360deg)}}'
  +'#evb .eclk{font-weight:900;color:#ffd54f;margin:6px 0 14px}'
  +'#evb .eid{background:#fff;color:#1f2933;border-radius:22px;margin:10px auto;padding:14px 18px;max-width:640px;font-weight:800;box-shadow:0 6px 0 rgba(0,0,0,.18);opacity:0;-webkit-animation:evi .5s ease-out forwards;animation:evi .5s ease-out forwards}'
  +'@-webkit-keyframes evi{from{opacity:0;-webkit-transform:translateY(20px)}to{opacity:1;-webkit-transform:none}}@keyframes evi{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}'
  +'#evb button,#evp button{border:0;border-radius:999px;padding:12px 22px;margin:8px 6px;font-weight:900;font-size:17px;background:#ffd54f;color:#3e2723;box-shadow:0 4px 0 #c49000}'
  +'#evb button.ghost{background:rgba(255,255,255,.18);color:#fff;box-shadow:none;border:2px solid rgba(255,255,255,.5)}'
  +'#evp{background:rgba(15,23,42,.55);z-index:9600}'
  +'#evp .ebox{background:#fff;color:#1f2933;border-radius:24px;max-width:560px;margin:40px auto;padding:20px 18px;text-align:left;box-shadow:0 12px 40px rgba(0,0,0,.35)}'
  +'#evp h3{margin:0 0 6px;font-size:24px}#evp p{margin:6px 0;color:#52606d;font-weight:600}'
  +'#evp .erow{display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-flex-wrap:wrap;flex-wrap:wrap;padding:10px 0;border-top:1px solid #edf0f3;font-weight:800}'
  +'#evp .erow span{-webkit-box-flex:1;-webkit-flex:1;flex:1;min-width:150px}'
  +'#evp .erow b{display:inline-block;min-width:96px;text-align:center}'
  +'#evp button{padding:10px 16px;font-size:16px;margin:4px}'
  +'#evp button.off{background:#eef2f7;color:#52606d;box-shadow:none}'
  +'#evp .ekeys{text-align:center}#evp .ekeys button{width:72px;height:60px;font-size:22px;background:#eef2f7;color:#1f2933;box-shadow:0 3px 0 #cbd2d9}'
  +'#evp .edots{text-align:center;margin:10px 0}#evp .edots i{display:inline-block;width:16px;height:16px;border-radius:50%;margin:0 5px;background:#d9e2ec}#evp .edots i.on{background:#1f2933}'
  +'#evp .emsg{color:#c62828;text-align:center;min-height:20px}'
  /* the fridge home and resting screens hide everything else; keep these visible */
  +'body.homing>#evc,body.homing>#evb,body.homing>#evp,body.resting>#evb,body.resting>#evp{visibility:visible!important}';
  (doc.head||doc.documentElement).appendChild(s);
}

/* ---------------- the clock ---------------- */
function clock(o){
  var c=$('evc'),left;
  if(!o.on||o.phase!=='play'||!o.clock){if(c)c.parentNode.removeChild(c);return}
  if(!c){c=doc.createElement('button');c.type='button';c.id='evc';c.onclick=function(){panel(false)};doc.body.appendChild(c)}
  left=o.until-now();
  c.innerHTML='&#9201; Play time '+mmss(left);
  c.className=left<=5*60000?'low':'';
}

/* ---------------- the break screen ---------------- */
var shown=[];
function breakScreen(o){
  var b=$('evb'),h,i;
  if(!b){
    shown=pick(3);
    b=doc.createElement('div');b.id='evb';doc.body.appendChild(b);
    b.onclick=function(e){var t=e.target;while(t&&t!==b&&!t.getAttribute('data-ev'))t=t.parentNode;if(!t||t===b)return;var a=t.getAttribute('data-ev');
      if(a==='more'){shown=pick(3);draw(load(),true)}
      if(a==='grown')panel(false)};
    draw(o,true);
  }else draw(o,false);
}
function draw(o,full){
  var b=$('evb'),h,i,left=o.until-now();if(!b)return;
  if(!full){var k=$('evbk');if(k)k.innerHTML=mmss(left);return}
  h='<div class="ein"><div class="esun" style="font-size:'+px(90)+'px">&#9728;&#65039;</div>'
   +'<h2 style="font-size:'+px(46)+'px">Time for a break!</h2>'
   +'<p style="font-size:'+px(20)+'px;font-weight:700;margin:4px 0">Screens are resting. Play opens again in</p>'
   +'<div class="eclk" id="evbk" style="font-size:'+px(56)+'px">'+mmss(left)+'</div>'
   +'<p style="font-size:'+px(19)+'px;font-weight:800;margin:0 0 4px">Something to do while you wait:</p>';
  for(i=0;i<shown.length;i++)h+='<div class="eid" style="font-size:'+px(22)+'px;-webkit-animation-delay:'+(i*.15)+'s;animation-delay:'+(i*.15)+'s">'+shown[i]+'</div>';
  h+='<button type="button" data-ev="more">Other ideas</button><button type="button" class="ghost" data-ev="grown">Grown-ups</button></div>';
  b.innerHTML=h;
}
function unbreak(){var b=$('evb');if(b)b.parentNode.removeChild(b)}
function backOpen(){
  var b=doc.createElement('div');b.id='evb';
  b.innerHTML='<div class="ein" style="padding-top:'+px(80)+'px"><div style="font-size:'+px(90)+'px">&#127881;</div><h2 style="font-size:'+px(46)+'px">Play time is open again!</h2><button type="button" data-ev="go">Let&#8217;s play</button></div>';
  b.onclick=function(e){if(e.target.getAttribute&&e.target.getAttribute('data-ev')==='go')b.parentNode.removeChild(b)};
  doc.body.appendChild(b);
}

/* ---------------- the ticking heart ---------------- */
var wasBreak=null;
function busy(){return !!$('xr')||!!(window.Birthday&&window.Birthday.busy())} /* never cut into the Christmas show or a birthday present */
function tick(){
  if(!doc.body)return;
  var o=load(),t=now(),ch=0;
  if(!o.on){clock(o);if(wasBreak)unbreak();wasBreak=false;return}
  if(!o.until){o.phase='play';o.until=t+o.play*60000;o.warned=0;ch=1}
  if(t>=o.until){
    if(o.phase==='play'){if(busy()){clock(o);return}o.phase='break';o.until=t+o.brk*60000;ch=1;chime()}
    else{o.phase='play';o.until=t+o.play*60000;o.warned=0;ch=1}
  }
  if(o.phase==='play'&&!o.warned&&o.until-t<=5*60000&&o.play>5){o.warned=1;ch=1;chime()}
  if(ch)save(o);
  clock(o);
  if(o.phase==='break'){var p=$('evb');if(p&&!$('evbk'))p.parentNode.removeChild(p);breakScreen(o);wasBreak=true}
  else{if(wasBreak){unbreak();backOpen()}wasBreak=false}
}

/* ---------------- grown-ups: PIN, then the panel ---------------- */
function pins(){var a=[];try{if(win.FamBar&&FamBar.grownPins)a=FamBar.grownPins()}catch(e){}return a}
function closeP(){var p=$('evp');if(p)p.parentNode.removeChild(p)}
function shell(inner){var p=$('evp');if(!p){p=doc.createElement('div');p.id='evp';doc.body.appendChild(p);p.onclick=function(e){if(e.target===p){closeP();return}var t=e.target;while(t&&t!==p&&!t.getAttribute('data-ep'))t=t.parentNode;if(t&&t!==p)act(t.getAttribute('data-ep'),t)}}p.innerHTML='<div class="ebox">'+inner+'</div>'}
var pv='',pmsg='',ptries=0,pwait=0;
function askPin(){
  var i,h='<h3>Grown-ups only</h3><p>Tap a grown-up PIN.</p><div class="edots">';
  for(i=0;i<Math.max(4,pv.length);i++)h+='<i'+(i<pv.length?' class="on"':'')+'></i>';
  h+='</div><div class="emsg">'+pmsg+'</div><div class="ekeys">';
  var ks=['1','2','3','4','5','6','7','8','9','C','0','&#215;'];
  for(i=0;i<ks.length;i++)h+='<button type="button" data-ep="k" data-k="'+ks[i]+'">'+ks[i]+'</button>';
  shell(h+'</div>');
}
function panel(trusted){
  pv='';pmsg='';
  if(trusted||!pins().length){show();return}
  askPin();
}
function row(label,val,dn,upn){return '<div class="erow"><span>'+label+'</span><button type="button" data-ep="'+dn+'">&#8722;</button><b>'+val+'</b><button type="button" data-ep="'+upn+'">+</button></div>'}
function sw(label,on,a){return '<div class="erow"><span>'+label+'</span><button type="button" class="'+(on?'':'off')+'" data-ep="'+a+'">'+(on?'On':'Off')+'</button></div>'}
function show(){
  var o=load(),h,t=now();
  h='<h3>&#9201; Event mode</h3><p>A play timer for busy days. When play time runs out, every screen shows a break with things to do, then play opens again by itself.</p>';
  h+=sw('Event mode',o.on,'on');
  if(o.on){
    h+='<p style="color:#1f2933;font-weight:800">'+(o.phase==='break'?'On a break: play opens in '+mmss(o.until-t)+'.':'Play time left: '+mmss(o.until-t)+'.')+'</p>';
    h+='<div style="text-align:center">'+(o.phase==='break'?'<button type="button" data-ep="end">End the break now</button>':'<button type="button" data-ep="add">Add 15 minutes</button><button type="button" data-ep="now">Start a break now</button>')+'<button type="button" class="off" data-ep="restart">Start play time again</button></div>';
  }
  h+=row('Play time',mins(o.play),'p-','p+')+row('Break time',mins(o.brk),'b-','b+');
  h+=sw('Show the play clock',o.clock,'clock')+sw('Chime at 5 minutes left and at the break',o.chime,'chime');
  if(!pins().length)h+='<p style="color:#c62828">Tip: set a grown-up PIN first, so only grown-ups can end a break.</p>';
  h+='<div style="text-align:center;margin-top:10px"><button type="button" data-ep="x">Done</button></div>';
  shell(h);
}
function act(a,t){
  var o=load(),n=now();
  if(a==='k'){
    var k=t.getAttribute('data-k'),ps=pins(),i;
    if(k==='&#215;'||k==='\u00d7'){closeP();return}
    if(k==='C'){pv='';pmsg='';askPin();return}
    if(n<pwait){pmsg='Too many tries. Wait a moment.';askPin();return}
    pv+=k;pmsg='';
    for(i=0;i<ps.length;i++)if(pv===String(ps[i])){ptries=0;show();return}
    if(pv.length>=8||(pv.length>=4&&!longer(pv,ps))){pv='';ptries++;if(ptries>=3){ptries=0;pwait=n+30000;pmsg='Too many tries. Wait 30 seconds.'}else pmsg='That&#8217;s not it.'}
    askPin();return;
  }
  if(a==='x'){closeP();return}
  if(a==='on'){o.on=o.on?0:1;o.phase='play';o.until=o.on?n+o.play*60000:0;o.warned=0}
  if(a==='add'){o.until+=15*60000;o.warned=0}
  if(a==='now'){o.phase='break';o.until=n+o.brk*60000}
  if(a==='end'||a==='restart'){o.phase='play';o.until=n+o.play*60000;o.warned=0;unbreak();wasBreak=false}
  if(a==='p-')o.play=Math.max(5,o.play-(o.play>30?15:5));
  if(a==='p+')o.play=Math.min(240,o.play+(o.play>=30?15:5));
  if(a==='b-')o.brk=Math.max(5,o.brk-5);
  if(a==='b+')o.brk=Math.min(120,o.brk+5);
  if(a==='clock')o.clock=o.clock?0:1;
  if(a==='chime')o.chime=o.chime?0:1;
  save(o);tick();show();
}
function longer(v,ps){for(var i=0;i<ps.length;i++)if(String(ps[i]).length>v.length&&String(ps[i]).indexOf(v)===0)return true;return false}

/* other pages and tabs on this screen follow along */
win.addEventListener('storage',function(e){if(!e||e.key===K||(e.key&&e.key.slice(-K.length)===K))tick()});
css();
setInterval(tick,1000);
if(doc.readyState!=='loading')tick();else doc.addEventListener('DOMContentLoaded',tick);
win.EventMode={panel:panel,state:load};
})();
