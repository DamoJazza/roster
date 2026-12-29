/* =====================================================================
   LOUDER SOUND (sound.js, loaded on every page by hub.js).

   Why: the pages make their sounds at about a fifth of full strength, and
   the fridge has small speakers. So on the fridge they were hard to hear
   from a few metres away.

   What it does, when it is on: everything a page plays goes through one
   short chain before the speakers:
     1. low rumble is cut (small speakers can't play it, it only uses up
        their strength),
     2. the range that ears and small speakers do best is lifted a little,
     3. quiet parts are brought up and loud parts held back,
     4. a soft ceiling, so nothing can go past the browser's own full
        volume, however high it is set.
   The fridge's own volume (Settings, Sound, Media) still sits on top.

   The volume people have chosen stays as it is ('family-volume'). The
   lift is full from 70% up, and fades away to nothing at 30%, so a volume
   turned right down stays quiet.

   Setting: Colour and settings, Sound, Louder sound: Off, Loud or Extra
   loud, kept on this screen in 'family-loud'. Until someone chooses, it is
   Loud on a tall fridge-shaped screen and Off on phones, computers and TVs.

   For other blocks:
     Loud.media(v)     a volume from 0 to 1 for a sound or video player
     Loud.alarm(ac,v)  a node to connect an alarm to, with its own volume
                       (0 to 100), not changed by the page volume
     Loud.refresh()    call after changing the volume

   To remove: delete this file and its name in EXTRAS in hub.js. Pages then
   sound the way they did before.
   ===================================================================== */
(function(){
'use strict';
var win=window,doc=document,VK='family-volume',LK='family-loud';
var LIFT={off:0,loud:15,extra:21};   /* decibels, at 70% volume and up */
var FROM=30,FULL=70;                 /* no lift at or under FROM, all of it from FULL */
var MAKE=5.2;                        /* what the browser's compressor adds by itself (dB) */
var CEIL=0.94;                       /* the soft ceiling, out of 1 */

function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function db(x){return Math.pow(10,x/20)}
/* the same test the pages use for a tall, fridge-shaped screen */
function fridge(){var w=win.innerWidth||0,h=win.innerHeight||0;return h>w*1.2&&w>=700}
function mode(){var m=get(LK);return LIFT.hasOwnProperty(m)?m:(fridge()?'loud':'off')}
function setMode(m){try{localStorage.setItem(LK,m)}catch(e){}refresh()}
function vol(){var s=get(VK),v=70;if(s!==null&&s!==''&&!isNaN(+s))v=Math.max(0,Math.min(100,+s));return v}
function lift(){return LIFT[mode()]*Math.max(0,Math.min(1,(vol()-FROM)/(FULL-FROM)))}

/* ------------------------------ THE CHAIN ------------------------------ */
var P=win.AudioNode&&win.AudioNode.prototype,link=P&&P.connect,all=[];
function join(a,b){link.call(a,b)}
function gainNode(c,v){var g=c.createGain?c.createGain():c.createGainNode();g.gain.value=v;return g}
function kind(node,name,num){try{node.type=name}catch(e){}if(node.type!==name)try{node.type=num}catch(e2){}}
var curve=null;
function soft(){ /* straight up to about half, then bends smoothly to the ceiling */
  if(curve)return curve;var n=2049,i,x,a,k=0.5;curve=new Float32Array(n);
  for(i=0;i<n;i++){x=(i/(n-1)*2-1);a=Math.abs(x)*4; /* the input is quartered first, so it can take peaks of 4 */
    a=a<=k?a:k+(CEIL-k)*(1-Math.exp(-(a-k)/(CEIL-k)));curve[i]=x<0?-a:a}
  return curve;
}
/* returns {pre, post}: connect to pre, and send post on */
function chain(c){
  var pre=gainNode(c,1),hp=c.createBiquadFilter(),pk=c.createBiquadFilter(),cp=c.createDynamicsCompressor(),q=gainNode(c,0.25),ws=c.createWaveShaper(),post=gainNode(c,1);
  kind(hp,'highpass',1);hp.frequency.value=140;hp.Q.value=0.7;
  kind(pk,'peaking',5);pk.frequency.value=2500;pk.Q.value=0.8;pk.gain.value=5;
  cp.threshold.value=-14;cp.knee.value=10;cp.ratio.value=8;cp.attack.value=0.003;cp.release.value=0.18;
  ws.curve=soft();
  join(pre,hp);join(hp,pk);join(pk,cp);join(cp,q);join(q,ws);join(ws,post);
  return {pre:pre,post:post};
}
/* one way in per page sound system: straight through (dry) or lifted (wet) */
function bus(c){
  if(c._loud!==undefined)return c._loud;
  c._loud=null;
  if(c.startRendering||!c.destination)return null;   /* not for sounds being worked out off to the side */
  try{
    var b={inp:gainNode(c,1),dry:gainNode(c,1),ch:chain(c)};
    join(b.inp,b.dry);join(b.dry,c.destination);join(b.inp,b.ch.pre);join(b.ch.post,c.destination);
    c._loud=b;all.push(b);set(b);
  }catch(e){c._loud=null}
  return c._loud;
}
function set(b){
  var k=lift(),d=k>0?0:1,w=k>0?db(k-MAKE):0;
  if(b.d===d&&b.w===w)return;b.d=d;b.w=w;
  try{b.dry.gain.value=d;b.ch.pre.gain.value=w}catch(e){}
}
function refresh(){for(var i=0;i<all.length;i++)set(all[i])}
if(link){
  P.connect=function(to){
    var c,b;
    try{c=this.context;if(to&&c&&to===c.destination&&!c._plain){b=bus(c);if(b){set(b);arguments[0]=b.inp}}}catch(e){}
    return link.apply(this,arguments);
  };
}

/* ------------------------------ ALARMS ------------------------------ */
function alarm(c,v){
  if(!link)return c.destination;
  try{
    if(!c._alarm){c._alarm=chain(c);c._alarm.pre.gain.value=db(9-MAKE);join(c._alarm.post,c.destination)}
    v=Math.max(0,Math.min(100,v))/100;c._alarm.post.gain.value=v*v;
    return c._alarm.pre;
  }catch(e){return c.destination}
}

/* ---------------------- PLAYERS AND SPOKEN WORDS ---------------------- */
function media(v){return Math.max(0,Math.min(1,v*db(lift())))}
try{
  var ss=win.speechSynthesis,say=ss&&ss.speak;
  if(say)ss.speak=function(u){try{if(u&&!u._loud&&u.volume>0){u._loud=1;u.volume=media(u.volume)}}catch(e){}return say.call(ss,u)};
}catch(e){}

/* a short tune, to hear the volume by */
var tc=null;
function tune(){
  var A=win.AudioContext||win.webkitAudioContext,v=vol()/100,f=[523,659,784],i,o,g,t;if(!A||!v)return;
  try{if(!tc)tc=new A();if(tc.resume&&tc.state==='suspended')tc.resume();t=tc.currentTime+0.05;
    for(i=0;i<3;i++){o=tc.createOscillator();g=gainNode(tc,0);kind(o,'triangle',3);o.frequency.value=f[i];
      g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(0.3*v*v,t+0.02);g.gain.linearRampToValueAtTime(0.0001,t+(i===2?0.7:0.26));
      o.connect(g);g.connect(tc.destination);if(o.start){o.start(t);o.stop(t+0.75)}else{o.noteOn(t);o.noteOff(t+0.75)}t+=0.24}
  }catch(e){}
}
win.Loud={mode:mode,setMode:setMode,lift:lift,media:media,alarm:alarm,refresh:refresh,tune:tune,chain:chain};
win.addEventListener('storage',function(e){if(!e||e.key===VK||e.key===LK||e.key===null)refresh()},false);
/* the volume buttons on the pages: follow them straight away */
doc.addEventListener('click',function(){setTimeout(refresh,0)},false);
})();
