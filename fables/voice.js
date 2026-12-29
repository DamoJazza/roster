/* =====================================================================
   AESOP'S FABLES: the narrator (fables/voice.js). Used by the show and by
   "Read it to me" in the book.

   WHO: volunteers of LibriVox read this very book aloud in 2013, and gave
   the recording away: archive.org/details/aesopforchildren_1308_librivox,
   marked Public Domain. It plays from the Internet Archive, so it needs
   the internet; only the sound comes from there and nothing is sent.
   READERS below follows LibriVox's own list, a name for each of its 37
   parts. The Sick Stag wasn't recorded, so it has no voice.

   WHERE THE WORDS ARE: FableText[id].say is [part, then tenths of a second
   for the title, each caption, the moral and the end]. They were worked
   out on 29 December 2026 by matching the pauses in the recording to the
   sentences of the book, and are usually right to within a second.
   QUIET: a line we changed from the 1919 words isn't played, only shown.

     FableVoice.on()          is the narrator switched on, and working?
     FableVoice.has(id)       and is there a recording of this fable?
     FableVoice.unlock()      call from a tap, so the browser allows sound
     FableVoice.begin(id,from,ok,fail)   from is in tenths of a second
     FableVoice.time()  .hold(true|false)  .jump(t)  .stop()
   Settings in 'family-fables': tell 0 off, 1 on; loudness 40 to 100, on
   top of the screen's own volume. With the volume at 0 the show runs on
   captions alone, as it does if the sound can't be reached.
   To remove: delete this file and its <script> lines in eat.html and
   fables.html. ES5 for the 2016 fridge.
   ===================================================================== */
var FableVoice=(function(){
'use strict';
var KEY='family-fables',BASE='https://archive.org/download/aesopforchildren_1308_librivox/theaesopforchildren_',END='_aesop_64kb.mp3',WAIT=9000;
var READERS=['Bob Neufeld','Halle Kill','Frances Brown','Katalina Watt','Janet','Jill Engle','Claire Schreuder','Jill Engle','rookieblue','Terry Torres','Jill Engle','Jill Engle','Lee Smalley','Lee Smalley','Lee Smalley','Lee Smalley','Lee Smalley','missfinn','Susan Morin','lewildesen','DebraWoods','GenesisMyers','Susan Morin','Susan Morin','Jill Engle','Terry Torres','Niki Kernow','Niki Kernow','maryagneskatherine','Claire Schreuder','Claire Schreuder','a LibriVox volunteer','Jill Engle','Claire Schreuder','Jacki Horn','Susan Morin','a LibriVox volunteer'];
var QUIET={milkmaid:/want to court me|court me,/,'rose-butterfly':/pretty courting/,'hares-frogs':/held a meeting|talking it over/};
var A=null,part=0,fails=0,live=null,timer=0,want=0,opened=false;
function sets(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function num(k,d){var v=sets()[k];return typeof v==='number'?v:d}
function main(){var s=null,v=70;try{s=localStorage.getItem('family-volume')}catch(e){}if(s!==null&&s!==''&&!isNaN(+s))v=Math.max(0,Math.min(100,+s));return v/100}
function level(){var v=main()*num('loudness',100)/100;if(window.Loud&&Loud.media)v=Loud.media(v);return Math.max(0,Math.min(1,v))}
function on(){return num('tell',1)!==0&&main()>0&&fails<2&&!!window.Audio&&navigator.onLine!==false}
function has(id){var t=window.FableText&&FableText[id];return !!(t&&t.say)}
function make(){if(A)return A;A=new Audio();A.preload='auto';
  A.addEventListener('error',function(){if(live)bad()},false);
  A.addEventListener('loadedmetadata',function(){if(want){try{A.currentTime=want}catch(e){}}},false);
  A.addEventListener('playing',function(){if(live&&!live.ok&&Math.abs(A.currentTime-want)<3)good()},false);
  A.addEventListener('timeupdate',function(){if(live&&!live.ok&&!A.paused&&A.currentTime>want&&A.currentTime<want+4)good()},false);
  return A}
function good(){var l=live;clearTimeout(timer);l.ok=true;fails=0;if(l.yes)l.yes()}
function bad(){var l=live;clearTimeout(timer);live=null;part=0;if(!l||l.ok&&!l.no)return;if(!l.ok)fails++;try{A.pause()}catch(e){}if(l.no)l.no()}
function play(){var p;try{p=A.play();if(p&&p.then)p.then(null,function(e){if(live&&!live.ok&&e&&e.name!=='AbortError')bad()})}catch(e){if(live)bad()}}
/* half a second of nothing, so a tap can open the way for sound that starts later */
function hush(){var n=400,i,s='RIFF'+le(36+n,4)+'WAVEfmt '+le(16,4)+le(1,2)+le(1,2)+le(8000,4)+le(8000,4)+le(1,2)+le(8,2)+'data'+le(n,4);for(i=0;i<n;i++)s+='\x80';return 'data:audio/wav;base64,'+btoa(s)}
function le(v,n){var s='';while(n--){s+=String.fromCharCode(v&255);v>>=8}return s}
return {
  READERS:READERS,sets:sets,on:on,has:has,
  reader:function(id){var t=window.FableText&&FableText[id];return t&&t.say?READERS[t.say[0]-1]:''},
  quiet:function(id,text){return !!(QUIET[id]&&QUIET[id].test(text))},
  unlock:function(){if(opened||num('tell',1)===0)return;opened=true;make();if(live)return;try{A.src=hush();part=0;var p=A.play();if(p&&p.then)p.then(null,function(){opened=false})}catch(e){}},
  retry:function(){fails=0},
  begin:function(id,from,yes,no){
    var t=FableText[id].say;make();clearTimeout(timer);live={id:id,yes:yes,no:no,ok:false};want=Math.max(0,from/10);A.volume=level();
    if(part!==t[0]){part=t[0];A.src=BASE+(part<10?'0':'')+part+END;try{A.load()}catch(e){}}else{try{A.currentTime=want}catch(e){}}
    play();timer=setTimeout(function(){if(live&&!live.ok)bad()},WAIT);
  },
  time:function(){return A&&live&&live.ok?A.currentTime*10:-1},
  volume:function(){if(A)A.volume=level()},
  hold:function(v){if(!A||!live)return;if(v){try{A.pause()}catch(e){}}else{A.volume=level();play()}},
  jump:function(t){if(A&&live){try{A.currentTime=t/10}catch(e){}}},
  /* get the next one ready while the table is talking */
  ready:function(id){var t=window.FableText&&FableText[id];if(live||!on()||!t||!t.say||part===t.say[0])return;make();part=t.say[0];want=Math.max(0,t.say[1]/10-.3);A.src=BASE+(part<10?'0':'')+part+END;try{A.load()}catch(e){}},
  stop:function(){clearTimeout(timer);live=null;if(A)try{A.pause()}catch(e){}}
};
})();
