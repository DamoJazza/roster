/* =====================================================================
   AESOP'S FABLES: the paper theatre (fables/show.js, with the look in
   show.css and the scripts in plays.js). A play runs by itself, with no
   taps: curtain, the story in big captions, the moral over the picture
   from the 1919 book, a question for the table, then the next fable.
   Used by We're eating (eat.html) and the book (fables.html).

     var show=FableShow.mount(element,{left:function(){return seconds left},
                                       onend:function(){},pad:0});
     show.start(id)  a fable to play first (leave out to carry on)
     show.stop()     show.next()  show.back()  show.pause()

   WHAT PLAYS: the puppet plays in PLAYS (plays.js) first, then picture
   stories told from the book's own words and pictures, with a puppet play
   every third turn. It carries on where the last dinner stopped.
   SETTINGS, kept on this screen in 'family-fables':
     speed 0 slow, 1 normal, 2 quick    talk seconds to chat after each
     move  auto, on or still            first carry or lion
     voice 1 reads aloud (only where the browser has a voice)
   AUTO: while the first play moves, it counts the frames the screen
   manages. Too few, and it carries on as still scenes that change with
   each caption, and remembers that.
   To remove the show and keep the book: delete show.js, show.css,
   plays.js and puppets/, the FABLES blocks in eat.html, and the
   "Watch" button lines marked SHOW in fables.html.
   ES5 for the 2016 fridge. Nothing is sent anywhere.
   ===================================================================== */
var FableShow=(function(){
'use strict';
var DIR='fables/',KEY='family-fables',DEF={speed:1,talk:45,move:'auto',first:'carry',voice:0},PACE=[1.3,1,0.8],SLOW=16;
function sets(){var o,k;try{o=JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){o={}}for(k in DEF)if(DEF.hasOwnProperty(k)&&typeof o[k]!==typeof DEF[k])o[k]=DEF[k];return o}
function keep(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function set(k,v){var o=sets();o[k]=v;if(k==='move')delete o.slow;keep(o)}
function tf(el,v){el.style.webkitTransform=v;el.style.transform=v}
function clock(){return new Date().getTime()}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}

/* ---------- WHAT PLAYS NEXT ---------- */
function plays(){return window.FablePlays?FablePlays.LIST:[]}
function hasPlay(id){return !!(window.FablePlays&&FablePlays.find(id))}
function readers(){var out=[],i,L=Fables.LIST;for(i=0;i<L.length;i++)if(!hasPlay(L[i].id))out.push(L[i].id);return out}
function at(pos){
  var p=plays(),r=readers(),q;
  if(pos<p.length)return p[pos].id;
  q=pos-p.length;if(q%3===2)return p[Math.floor(q/3)%p.length].id;
  return r[(Math.floor(q/3)*2+q%3)%r.length];
}
/* the book's words, a caption at a time: sentences, with short ones joined */
function lines(id){
  var t=window.FableText&&FableText[id],out=[],i,j,s,cur,n;if(!t)return out;
  for(i=0;i<t.p.length;i++){
    s=t.p[i].replace(/([.!?:][\u201d\u2019]?) (?=[\u201c\u2018A-Z])/g,'$1\n').split('\n');cur='';
    for(j=0;j<s.length;j++){n=(cur?cur+' ':'')+s[j];if(cur&&n.split(' ').length>24){out.push(cur);cur=s[j]}else cur=n}
    if(cur)out.push(cur);
  }
  return out;
}
function readSecs(text,pace){return Math.max(4.6,1.9+text.replace(/<[^>]*>/g,'').split(' ').length*0.41)*pace}
/* about how long a fable takes, without the talk */
function length(id){var p=hasPlay(id)?FablePlays.find(id):null,s=14,i,l=p?p.beats:lines(id),c=PACE[sets().speed]||1;for(i=0;i<l.length;i++)s+=readSecs(p?l[i][0]:l[i],c);return s}

function mount(root,opt){
  opt=opt||{};
  var S=sets(),el={},q=[],T=0,last=0,tick=0,run=0,paused=false,cast={},cur=null,pos=0,single=false,ctlT=0,ended=false,busy=false,told=false,perf=null,talkOn=null,imgs=[];
  root.innerHTML='<div class="fs"><div class="fs-box"><div class="fs-stage"><div class="fs-play"></div>'
    +'<div class="fs-cur l">'+curtain(0)+'</div><div class="fs-cur r">'+curtain(1)+'</div><div class="fs-title"></div><div class="fs-pic"><div></div></div></div></div>'
    +'<div class="fs-cap"><div class="fs-line"></div></div><div class="fs-prog"><i></i></div>'
    +'<div class="fs-ctl"><button type="button" data-f="back">Back</button><button type="button" data-f="pause">Pause</button><button type="button" data-f="next">Next fable</button></div></div>';
  function $c(c){return root.querySelector('.'+c)}
  el.fs=$c('fs');el.box=$c('fs-box');el.stage=$c('fs-stage');el.play=$c('fs-play');el.title=$c('fs-title');el.pic=$c('fs-pic');el.img=el.pic.firstChild;el.cap=$c('fs-cap');el.line=$c('fs-line');el.prog=$c('fs-prog');el.bar=el.prog.firstChild;el.ctl=$c('fs-ctl');
  function curtain(r){
    var h='<svg width="512" height="1000" viewBox="0 0 512 1000"><rect width="512" height="1000" fill="#a5301f"/>',i;
    for(i=0;i<6;i++)h+='<path d="M'+(i*86+10)+' 0 q26 500 0 1000 h34 q-22 -500 0 -1000Z" fill="#7f2015" opacity=".75"/><path d="M'+(i*86+52)+' 0 q20 500 0 1000 h9 q14 -500 0 -1000Z" fill="#c9533a" opacity=".8"/>';
    return h+'<rect y="940" width="512" height="60" fill="#d9a441"/><rect y="934" width="512" height="6" fill="#f6ecd4"/><rect x="'+(r?0:506)+'" width="6" height="1000" fill="#f6ecd4"/></svg>';
  }

  /* ---------- SIZE: stage on top and words below, or side by side on a wide screen ---------- */
  function layout(){
    var w=root.clientWidth||1000,h=(root.clientHeight||1600)-(opt.pad||0),wide=w>h*1.1,s,cs=el.cap.style,bs=el.box.style,f;
    if(wide){s=Math.min(h,Math.round(w*0.58));bs.left='0';bs.top=Math.round((h-s)/2)+'px';cs.left=s+'px';cs.top='0';cs.width=(w-s)+'px';cs.height=h+'px';f=Math.min((w-s)/9,h/9)}
    else{s=Math.min(w,Math.round(h*0.6));bs.left=Math.round((w-s)/2)+'px';bs.top='0';cs.left='0';cs.top=s+'px';cs.width=w+'px';cs.height=(h-s)+'px';f=Math.min(w/11.6,(h-s)/6.4)}
    bs.width=s+'px';bs.height=s+'px';tf(el.stage,'scale('+(s/1000).toFixed(4)+')');
    cs.fontSize=Math.round(f)+'px';cs.padding='0 '+Math.round(f*0.55)+'px';
    el.prog.style.bottom=(opt.pad||0)+'px';el.ctl.style.bottom=((opt.pad||0)+Math.round(f*0.3))+'px';el.ctl.style.fontSize=Math.round(f*0.44)+'px';
  }
  layout();window.addEventListener('resize',function(){setTimeout(layout,60)},false);

  /* ---------- CLOCK: everything waits on this, so Pause holds it all ---------- */
  function later(s,fn){q.push({t:T+s*1000,f:fn,r:run})}
  function step(){
    var n=clock(),i,due;if(paused){last=n;return}
    T+=Math.min(400,n-last);last=n;
    if(talkOn){tf(el.bar,'scaleX('+Math.max(0,Math.min(1,1-(T-talkOn.a)/(talkOn.b-talkOn.a))).toFixed(4)+')')}
    q.sort(function(a,b){return a.t-b.t});
    while(q.length&&q[0].t<=T){due=q.shift();if(due.r===run){try{due.f()}catch(e){if(window.console)console.error(e)}}}
  }
  function clear(){run++;q=[];talkOn=null;tf(el.bar,'scaleX(0)');hush()}

  /* ---------- CAPTIONS, and Read aloud ---------- */
  function hush(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
  function speak(t){
    if(!S.voice||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    try{var u=new SpeechSynthesisUtterance(t.replace(/<[^>]*>/g,' ')),v=window.FamSound?FamSound.level():0.5;if(!v)return;u.lang='en-NZ';u.rate=0.92;u.volume=v;hush();speechSynthesis.speak(u)}catch(e){}
  }
  function say(h,talk){
    var r=run;el.line.className='fs-line';
    setTimeout(function(){if(r!==run)return;el.line.innerHTML=h;fitLine();el.line.className='fs-line on'},el.line.innerHTML?380:20);
    if(talk!==false)speak(h);
  }
  /* a long line is set a little smaller, never cut off */
  function fitLine(){var f=1,max=el.cap.clientHeight*0.9;el.line.style.fontSize='1em';while(f>0.6&&el.line.offsetHeight>max){f-=0.05;el.line.style.fontSize=f.toFixed(2)+'em'}}

  /* ---------- PUPPETS ---------- */
  function size(p){return window.FablePlays.SIZE[p]||[100,100]}
  function pieces(c){
    /* one look, or several (poses); each is a picture name and its width on the stage, or a drawing */
    var out='',k,first=true,p=c.p||{a:c.svg?{svg:c.svg,w:c.w,h:c.h}:[c.i,c.w]},v,w,h;
    for(k in p)if(p.hasOwnProperty(k)){v=p[k];
      if(v.svg){w=v.w;h=v.h;out+='<div data-p="'+k+'" class="'+(first?'':'off')+'"><svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" style="left:'+(-w/2)+'px;top:'+(-h)+'px">'+v.svg+'</svg></div>'}
      else{w=v[1];h=Math.round(w*size(v[0])[1]/size(v[0])[0]);out+='<img data-p="'+k+'" class="'+(first?'':'off')+'" src="'+DIR+'puppets/'+v[0]+'.png?v=1" alt="" width="'+w+'" height="'+h+'" style="left:'+(-Math.round(w/2))+'px;top:'+(-h)+'px">'}
      first=false}
    return out;
  }
  function build(play){
    var h='<div class="fa" data-a="bg"><div class="fb"><div class="fm"><div style="position:absolute;left:0;top:0">'+FablePlays.set(play.set)+'</div></div></div></div>',k,a,i,c,n;cast={};
    for(k in play.cast)if(play.cast.hasOwnProperty(k)){c=play.cast[k];h+=(c.box?'<div style="position:absolute;overflow:hidden;left:'+c.box[0]+'px;top:'+c.box[1]+'px;width:'+c.box[2]+'px;height:'+c.box[3]+'px">':'')+'<div class="fa" data-a="'+k+'"><div class="fb"><div class="fm">'+pieces(c)+'</div></div></div>'+(c.box?'</div>':'')}
    el.play.innerHTML=h;
    a=el.play.querySelectorAll('.fa');
    for(i=0;i<a.length;i++){k=a[i].getAttribute('data-a');c=play.cast[k]||{};
      cast[k]={a:a[i],b:a[i].firstChild,m:a[i].firstChild.firstChild,x:c.x||0,y:c.y||0,f:c.f||1,s:c.s||1,r:c.r||0,o:c.o===undefined?1:c.o,rest:c.m||'',ox:c.box?c.box[0]:0,oy:c.box?c.box[1]:0};
      if(c.at){n=a[i].firstChild;n.style.webkitTransformOrigin=n.style.transformOrigin=c.at;n=n.firstChild;n.style.webkitTransformOrigin=n.style.transformOrigin=c.at}
      place(cast[k],0);turn(cast[k],0);cast[k].m.className='fm'+(c.m?' m-'+c.m:'')}
  }
  function place(c,t,e){var v=t?'-webkit-transform '+t+'s '+(e||'ease-in-out'):'none';c.a.style.webkitTransition=v;c.a.style.transition=t?'transform '+t+'s '+(e||'ease-in-out'):'none';tf(c.a,'translate3d('+(c.x-c.ox)+'px,'+(c.y-c.oy)+'px,0)')}
  function turn(c,t){var v=t?t+'s ease-in-out':'0s';c.b.style.webkitTransition='-webkit-transform '+v+',opacity '+(t?Math.min(t,0.8):0)+'s';c.b.style.transition='transform '+v+',opacity '+(t?Math.min(t,0.8):0)+'s';tf(c.b,'rotate('+c.r+'deg) scale('+(c.f*c.s)+','+c.s+')');c.b.style.opacity=c.o}
  /* one move: x y where, t seconds, m how it moves on the way, z how it is after, p pose, f 1 or -1 facing, r turn, s size, o seen, e easing */
  function act(name,m){
    var c=cast[name],t=m.t===undefined?1:m.t,i,k;if(!c)return;
    if(m.p){k=c.m.children;for(i=0;i<k.length;i++)k[i].setAttribute('class',k[i].getAttribute('data-p')===m.p?'':'off')}
    if(m.z!==undefined)c.rest=m.z;
    if(m.x!==undefined||m.y!==undefined){if(m.x!==undefined)c.x=m.x;if(m.y!==undefined)c.y=m.y;place(c,t,m.e)}
    if(m.f||m.r!==undefined||m.s!==undefined||m.o!==undefined){if(m.f)c.f=m.f;if(m.r!==undefined)c.r=m.r;if(m.s!==undefined)c.s=m.s;if(m.o!==undefined)c.o=m.o;turn(c,m.x!==undefined&&m.r===undefined?0.25:Math.min(t,m.b||t))}
    if(m.m!==undefined||m.z!==undefined){
      c.m.className='fm'+((m.m||c.rest)?' m-'+(m.m||c.rest):'');
      if(m.m){c.tok=(c.tok||0)+1;(function(tok){later(t,function(){if(c.tok===tok)c.m.className='fm'+(c.rest?' m-'+c.rest:'')})})(c.tok)}
    }
  }

  /* ---------- AUTO: can this screen keep up? ---------- */
  function freeze(){if(el.fs.className.indexOf(' still')<0)el.fs.className+=' still'}
  function watch(){
    if(S.move==='still'||S.slow&&S.move==='auto'){freeze();return}
    if(S.move!=='auto'||!window.requestAnimationFrame||perf)return;
    perf={n:0,t:0,bad:0,a:0};
    (function f(){if(!perf||perf.done)return;var n=clock();if(document.hidden||paused){perf.t=0}else if(!perf.t){perf.t=n;perf.n=0}
      perf.n++;if(perf.t&&n-perf.t>3000){if(perf.n/((n-perf.t)/1000)<SLOW)perf.bad++;else perf.a++;perf.t=0;if(perf.bad>=2){perf.done=1;var o=sets();o.slow=1;keep(o);S=sets();freeze();return}if(perf.a>=4){perf.done=1;return}}
      requestAnimationFrame(f)})();
  }

  /* ---------- A FABLE, from curtain to question ---------- */
  function cls(){var s=el.fs.className.indexOf(' still')>=0?' still':'',c=el.fs.className.indexOf(' ctl')>=0?' ctl':'';el.fs.className='fs'+s+c;return el.fs}
  function picture(id,n,slow){
    var t=window.FableText&&FableText[id],im=t&&t.im[Math.min(n||0,t.im.length-1)],w,h,s,st=el.img.style;if(!im)return;
    s=Math.min(940/im[1],940/im[2]);w=Math.round(im[1]*s);h=Math.round(im[2]*s);
    st.webkitTransition=st.transition='none';tf(el.img,'scale(1)');
    st.width=w+'px';st.height=h+'px';st.left=Math.round((1000-w)/2)+'px';st.top=Math.round((1000-h)/2)+'px';st.backgroundImage='url('+DIR+'img/'+im[0]+')';
  }
  function preload(id){
    var p=FablePlays.find(id),t=window.FableText&&FableText[id],k,c,j,im;imgs=[];
    function get(u){im=new Image();im.src=u;imgs.push(im)}
    if(p)for(k in p.cast)if(p.cast.hasOwnProperty(k)){c=p.cast[k];if(c.i)get(DIR+'puppets/'+c.i+'.png?v=1');if(c.p)for(j in c.p)if(c.p.hasOwnProperty(j)&&!c.p[j].svg)get(DIR+'puppets/'+c.p[j][0]+'.png?v=1')}
    if(t)for(j=0;j<t.im.length;j++)get(DIR+'img/'+t.im[j][0]);
  }
  function play(id){
    var f=Fables.LIST[Fables.find(id)],p=FablePlays.find(id),t=(window.FableText&&FableText[id])||{im:[],ask:''},pace,L,s,i,n;
    if(!f)return;
    S=sets();pace=PACE[S.speed]||1;clear();cur=id;busy=true;told=ended=false;if(perf&&!perf.done)perf=null;
    cls();el.title.innerHTML='<small>'+(p?'Aesop\u2019s fables':'A picture story from Aesop')+'</small><b>'+esc(f.t)+'</b>';
    say('<span class="foot" style="font-size:.5em;margin:0">'+(p?'Paper puppets cut from Milo Winter\u2019s pictures of 1919. Words shortened for the stage.':'Words and pictures from <i>The Aesop for Children</i>, 1919.')+'</span>',false);
    preload(id);
    if(p){
      build(p);s=5.2;
      later(s-1.2,function(){cls().className+=' open'});
      later(s,watch);
      for(i=0;i<p.beats.length;i++)s=beat(p.beats[i],s,pace);
      later(s,function(){cls()});s+=1.5;
    }else{
      L=lines(id);n=t.im.length;s=4.6;
      later(s-0.7,function(){picture(id,0);cls().className+=' pic'});
      for(i=0;i<L.length;i++){(function(x,j){later(s,function(){if(n>1&&j===Math.ceil(L.length/2))picture(id,1);say(esc(x))})})(L[i],i);s+=readSecs(L[i],pace)}
    }
    later(s,function(){if(p){picture(id,p.pic||0);cls().className+=' pic'}say('<span class="lab">The moral</span><span class="mor">'+esc(f.m)+'</span>')});
    s+=Math.max(7,readSecs(f.m,pace)+1.5);
    later(s,function(){talk(t,id)});
  }
  function beat(b,s,pace){
    /* [words, moves…]; a move is [who, {…}] and may wait d seconds first */
    var need=readSecs(b[0],pace),i,m,e;
    later(s,function(){say(b[0])});
    for(i=1;i<b.length;i++){m=b[i][1];e=(m.d||0)+(m.t===undefined?1:m.t);if(!m.free&&e+0.4>need)need=e+0.4;(function(w,mv){later(s+0.25+(mv.d||0),function(){act(w,mv)})})(b[i][0],m)}
    return s+need;
  }
  function left(){return opt.left?opt.left():1e9}
  function talk(t,id){
    var n=S.talk,l,nx=single?null:at(pos+1);told=true;later(20,function(){busy=false});  /* the question gets 20 seconds, even when dinner is over */
    /* no time for another fable: the question stays up until dinner ends */
    l=left();if(!single&&l<n+length(nx)*0.7)n=Math.max(n,l+5);
    say('<span class="lab">To talk about</span><span class="mor">'+esc(t.ask)+'</span>');
    if(opt.ontalk&&opt.ontalk()===false)return;
    if(single&&!n){later(8,end);return}
    talkOn={a:T,b:T+Math.max(6,n)*1000};
    later(Math.max(6,n),function(){if(single)end();else go(1)});
  }
  function end(){ended=true;busy=false;talkOn=null;if(opt.onend)opt.onend()}
  function go(d){pos=Math.max(0,pos+d);var o=sets();o.pos=pos;keep(o);play(at(pos))}

  /* ---------- BUTTONS: tap the show and they appear for a few seconds ---------- */
  function ctl(on){clearTimeout(ctlT);if(on){if(el.fs.className.indexOf(' ctl')<0)el.fs.className+=' ctl';ctlT=setTimeout(function(){if(!paused)ctl(false)},7000)}else el.fs.className=el.fs.className.replace(' ctl','')}
  function pause(v){paused=v===undefined?!paused:v;last=clock();el.fs.className=el.fs.className.replace(' paused','')+(paused?' paused':'');el.ctl.children[1].innerHTML=paused?'Play':'Pause';if(paused)hush()}
  root.addEventListener('click',function(e){
    var b=e.target,k;while(b&&b!==root&&!(b.getAttribute&&b.getAttribute('data-f')))b=b.parentNode;
    if(!b||b===root){ctl(el.fs.className.indexOf(' ctl')<0);return}
    if(el.fs.className.indexOf(' ctl')<0)return;
    k=b.getAttribute('data-f');ctl(true);
    if(k==='pause')pause();else{pause(false);if(k==='next')api.next();else api.back()}
  },false);

  var api={
    start:function(id,only){
      var o=S=sets(),i;single=!!only;pos=o.first==='lion'?0:(typeof o.pos==='number'?o.pos:0);
      if(id&&!only){for(i=0;i<400;i++)if(at(i)===id){pos=i;break}}
      last=clock();paused=false;clearInterval(tick);tick=setInterval(step,60);layout();
      play(only?id:at(pos));
    },
    /* next: skip on. A fable that was finished isn't told again at the next dinner. */
    next:function(){if(single){clear();end()}else go(1)},
    back:function(){if(single)play(cur);else if(T-(api.t0||0)>0&&busy)play(cur);else go(-1)},
    pause:pause,
    stop:function(){if(!single&&told&&!ended&&cur){var o=sets();o.pos=pos+1;keep(o)}clear();clearInterval(tick);tick=0;paused=false;perf=null;el.play.innerHTML='';imgs=[]},
    busy:function(){return busy},now:function(){return cur},layout:layout,el:el
  };
  return api;
}
return {mount:mount,sets:sets,set:set,at:at,hasPlay:hasPlay,length:length,lines:lines,DEF:DEF};
})();
