/* =====================================================================
   AESOP'S FABLES: the show (fables/show.js, with the look in show.css, the
   plays in plays.js, the old book it's told from in book.js and the
   narrator in voice.js). It runs by itself, with no taps: a title page, the
   story read aloud with its words in big captions, the moral, a question
   for the table, then the next fable. Each part is a page of the book.
   Used by We're eating (eat.html) and the book (fables.html).

     var show=FableShow.mount(element,{left:function(){return seconds left},
                                       onend:function(){},pad:0});
     show.start(id)  a fable to play first (leave out to carry on)
     show.stop()     show.next()  show.back()  show.pause()

   WHAT PLAYS: the puppet plays in PLAYS (plays.js) first, then stories
   told from the book's own words and pictures, with a puppet play every
   third turn, the well-known fables before the rest. It carries on where
   the last dinner stopped.
   THE VOICE LEADS: with the narrator on, captions and puppets follow the
   recording's own clock, and the voice waits if a puppet needs longer. If
   the sound doesn't start within a few seconds, or drops out, the fable
   carries on with captions at reading pace.
   SETTINGS, kept on this screen in 'family-fables':
     tell  0 captions only, 1 the narrator, 2 the browser's own voice
     loudness 40 to 100, for the voice
     speed 0 slow, 1 normal, 2 quick, for captions without the narrator
     talk  seconds to chat after each   move  auto, on or still
     first carry or lion                flip  how pages turn (book.js)
   AUTO: while the first play moves, it counts the frames the screen
   manages. Too few, and it carries on as still scenes that change with
   each caption, and remembers that.
   To remove the show and keep the book: delete show.js, show.css,
   plays.js and puppets/, the FABLES blocks in eat.html, and the lines
   marked SHOW in fables.html.
   ES5 for the 2016 fridge. Nothing is sent anywhere.
   ===================================================================== */
var FableShow=(function(){
'use strict';
var DIR='fables/',KEY='family-fables',DEF={speed:1,talk:45,move:'auto',first:'carry',tell:1,loudness:100},PACE=[1.3,1,0.8],SLOW=16;
function sets(){var o,k;try{o=JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){o={}}for(k in DEF)if(DEF.hasOwnProperty(k)&&typeof o[k]!==typeof DEF[k])o[k]=DEF[k];return o}
function keep(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function set(k,v){var o=sets();o[k]=v;if(k==='move')delete o.slow;keep(o)}
function tf(el,v){el.style.webkitTransform=v;el.style.transform=v}
function clock(){return new Date().getTime()}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}

/* ---------- WHAT PLAYS NEXT ---------- */
function plays(){return window.FablePlays?FablePlays.LIST:[]}
function hasPlay(id){return !!(window.FablePlays&&FablePlays.find(id))}
function readers(){var out=[],i,L=Fables.LIST,F=Fables.FIRST;for(i=0;i<F.length;i++)if(!hasPlay(F[i]))out.push(F[i]);for(i=0;i<L.length;i++)if(F.indexOf(L[i].id)<0)out.push(L[i].id);return out}
function at(pos){
  var p=plays(),r=readers(),q;
  if(pos<p.length)return p[pos].id;
  q=pos-p.length;if(q%3===2)return p[Math.floor(q/3)%p.length].id;
  return r[(Math.floor(q/3)*2+q%3)%r.length];
}
function readSecs(text,pace){return Math.max(4.6,1.9+text.replace(/<[^>]*>/g,'').split(' ').length*0.41)*pace}
/* about how long a fable takes, without the talk */
function length(id){
  var p=hasPlay(id)?FablePlays.find(id):null,s=16,i,l,c=PACE[sets().speed]||1,t=window.FableText&&FableText[id];
  if(t&&t.say&&sets().tell===1&&window.FableVoice&&FableVoice.on())return (t.say[t.say.length-1]-t.say[1])/10+8;
  l=p?p.beats:Fables.lines(id);if(!l.length)return 110;for(i=0;i<l.length;i++)s+=readSecs(p?l[i][0]:l[i],c);return s;
}

function mount(root,opt){
  opt=opt||{};
  var S=sets(),el={},q=[],T=0,last=0,tick=0,run=0,paused=false,cast={},cur=null,pos=0,single=false,ctlT=0,ended=false,busy=false,told=false,perf=null,talkOn=null,imgs=[];
  var bk=FableBook.mount(root,{pad:opt.pad||0,wide:true}),voice=null,need=0,book=0;
  el.fs=bk.page;bk.page.innerHTML='<div class="fs"><div class="fs-run g1"></div><div class="fs-tp"></div><div class="fs-box"><div class="fs-stage"><div class="fs-play"></div>'
    +'<div class="fs-cur l">'+curtain(0)+'</div><div class="fs-cur r">'+curtain(1)+'</div></div><div class="fs-pic"></div></div>'
    +'<div class="fs-cap"><div class="fs-line"></div></div></div>';
  bk.body.insertAdjacentHTML('beforeend','<div class="fs-prog"><i></i></div><div class="fs-ctl"><button type="button" data-f="back">Back</button><button type="button" data-f="pause">Pause</button><button type="button" data-f="next">Next fable</button></div>');
  function $c(c){return root.querySelector('.'+c)}
  el.fs=$c('fs');el.run=$c('fs-run');el.tp=$c('fs-tp');el.box=$c('fs-box');el.stage=$c('fs-stage');el.play=$c('fs-play');el.pic=$c('fs-pic');el.cap=$c('fs-cap');el.line=$c('fs-line');el.prog=$c('fs-prog');el.bar=el.prog.firstChild;el.ctl=$c('fs-ctl');
  function curtain(r){
    var h='<svg width="512" height="1000" viewBox="0 0 512 1000"><rect width="512" height="1000" fill="#a5301f"/>',i;
    for(i=0;i<6;i++)h+='<path d="M'+(i*86+10)+' 0 q26 500 0 1000 h34 q-22 -500 0 -1000Z" fill="#7f2015" opacity=".75"/><path d="M'+(i*86+52)+' 0 q20 500 0 1000 h9 q14 -500 0 -1000Z" fill="#c9533a" opacity=".8"/>';
    return h+'<rect y="940" width="512" height="60" fill="#d9a441"/><rect y="934" width="512" height="6" fill="#f6ecd4"/><rect x="'+(r?0:506)+'" width="6" height="1000" fill="#f6ecd4"/></svg>';
  }

  /* ---------- SIZE: the plate on top and words below, or side by side on a wide screen ---------- */
  function layout(){
    bk.layout();
    var w=bk.w,h=bk.h,wide=w>h*1.1,s,cs=el.cap.style,bs=el.box.style,f,m;
    if(wide){s=Math.min(h*.86,w*.52);m=(h-s)/2;bs.left=Math.round(m*.9)+'px';bs.top=Math.round(m+8)+'px';cs.left=Math.round(s+m*1.4)+'px';cs.top='6%';cs.width=Math.round(w-s-m*2.2)+'px';cs.height='88%';f=Math.min((w-s)/10.4,h/10)}
    else{s=Math.min(w*.90,h*.555);m=(w-s)/2;bs.left=Math.round(m)+'px';bs.top=Math.round(h*.064)+'px';cs.left='0';cs.top=Math.round(h*.064+s+h*.012)+'px';cs.width=w+'px';cs.height=Math.round(h*.93-h*.064-s-h*.012)+'px';f=Math.min(w/11.9,h*.36/6.3)}
    bs.width=bs.height=Math.round(s)+'px';s=Math.round(s);tf(el.stage,'scale('+((s-20)/1000).toFixed(4)+')');el.plate=s;
    cs.fontSize=el.fs.style.fontSize=Math.round(f)+'px';el.fs.className=el.fs.className.replace(' wide','')+(wide?' wide':'');cs.padding='0 '+Math.round(f*(wide?.3:.95))+'px';
    el.ctl.style.fontSize=Math.round(f*0.44)+'px';if(cur&&pics)picture(cur,pics.n);
  }
  layout();window.addEventListener('resize',function(){setTimeout(layout,60)},false);

  /* ---------- CLOCK: everything waits on this, so Pause holds it all ---------- */
  function later(s,fn,b){q.push({t:T+s*1000,f:fn,r:run,b:b})}
  /* a new beat: what's left of the one before happens now */
  function flush(b){var i,o=[],k=q;q=[];for(i=0;i<k.length;i++)if(k[i].b!==undefined&&k[i].b<b&&k[i].r===run)o.push(k[i]);else q.push(k[i]);o.sort(function(x,y){return x.t-y.t});for(i=0;i<o.length;i++)go1(o[i].f)}
  function step(){
    var n=clock(),i,due,v;if(paused){last=n;return}
    T+=Math.min(400,n-last);last=n;
    if(talkOn){tf(el.bar,'scaleX('+Math.max(0,Math.min(1,1-(T-talkOn.a)/(talkOn.b-talkOn.a))).toFixed(4)+')')}
    q.sort(function(a,b){return a.t-b.t});
    while(q.length&&q[0].t<=T){due=q.shift();if(due.r===run)go1(due.f)}
    if(voice)follow();
  }
  function go1(f){try{f()}catch(e){if(window.console)console.error(e)}}
  function clear(){run++;q=[];talkOn=null;voice=null;need=0;tf(el.bar,'scaleX(0)');hush();if(window.FableVoice)FableVoice.stop()}

  /* ---------- CAPTIONS, and Read aloud ---------- */
  function hush(){try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
  function speak(t){
    if(S.tell!==2||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
    try{var u=new SpeechSynthesisUtterance(t.replace(/<[^>]*>/g,' ')),v=window.FamSound?FamSound.level():0.5;if(!v)return;u.lang='en-NZ';u.rate=0.92;u.volume=v;hush();speechSynthesis.speak(u)}catch(e){}
  }
  function say(h,talk,now){
    var r=run;if(now){el.line.innerHTML=h;el.line.className='fs-line on now';fitLine();if(talk!==false)speak(h);return}
    el.line.className='fs-line';
    setTimeout(function(){if(r!==run)return;el.line.innerHTML=h;fitLine();el.line.className='fs-line on'},el.line.innerHTML?(voice?170:380):20);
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

  /* ---------- THE PAGES OF A FABLE ---------- */
  function mode(m){var s=el.fs.className,k='fs'+(s.indexOf(' still')>=0?' still':'')+(s.indexOf(' wide')>=0?' wide':'');el.fs.className=k+' '+m}
  function has(c){return (' '+el.fs.className+' ').indexOf(' '+c+' ')>=0}
  function flip(fn){bk.sheet();bk.turn(fn)}
  var pics=null;
  function picture(id,n){
    var t=window.FableText&&FableText[id],im=t&&t.im[Math.min(n||0,t.im.length-1)],w,h,s=el.plate-(t&&t.vg?0:20),k;if(!im)return;pics={n:n||0};
    k=Math.min(s/im[1],s/im[2])*(t.vg?.94:1);w=Math.round(im[1]*k);h=Math.round(im[2]*k);
    el.pic.innerHTML='<div class="'+(t.vg?'vg':'pl')+'" style="width:'+(w+(t.vg?0:20))+'px;height:'+(h+(t.vg?0:20))+'px;left:'+Math.round((el.plate-w-(t.vg?0:20))/2)+'px;top:'+Math.round((el.plate-h-(t.vg?0:20))/2)+'px"><img src="'+DIR+'img/'+im[0]+'?v=1" width="'+w+'" height="'+h+'" alt=""></div>';
  }
  function preload(id){
    var p=FablePlays.find(id),t=window.FableText&&FableText[id],k,c,j,im;
    function get(u){im=new Image();im.src=u;imgs.push(im);if(imgs.length>40)imgs.shift()}
    if(p)for(k in p.cast)if(p.cast.hasOwnProperty(k)){c=p.cast[k];if(c.i)get(DIR+'puppets/'+c.i+'.png?v=1');if(c.p)for(j in c.p)if(c.p.hasOwnProperty(j)&&!c.p[j].svg)get(DIR+'puppets/'+c.p[j][0]+'.png?v=1')}
    if(t)for(j=0;j<t.im.length;j++)get(DIR+'img/'+t.im[j][0]+'?v=1');
  }
  function titlePage(id,p){
    var i=Fables.find(id),t=FableText[id],who=window.FableVoice&&S.tell===1&&FableVoice.has(id)&&FableVoice.on()?'Read by '+FableVoice.reader(id)+' of LibriVox':'',h=t&&t.note&&t.note[0];
    el.run.innerHTML='<span>Aesop\u2019s fables</span><span>'+(i+1)+'</span>';
    el.tp.innerHTML='<div class="fs-tpi"><small>'+(p?'A paper puppet show':'A story from the book')+'</small><b>'+esc(Fables.LIST[i].t)+'</b><i class="orn"></i>'+(who?'<em>'+esc(who)+'</em>':'')+'</div>'
      +(p?'<div class="fs-ft">Puppets cut from Milo Winter\u2019s pictures of 1919</div>':'<div class="fs-ft">Words and pictures from The Aesop for Children, 1919</div>');
  }
  /* ---------- A FABLE, from title page to question ---------- */
  function play(id){
    var r,nx=single?null:at(pos+1);
    if(Fables.find(id)<0)return;
    clear();r=run;S=sets();cur=id;busy=true;told=ended=false;if(perf&&!perf.done)perf=null;
    Fables.need(id,function(ok){
      if(r!==run)return;
      if(!ok){if(single){end();return}say('The words didn\u2019t come. Trying the next fable\u2026',false);later(4,function(){if(at(pos+1)!==id&&left()>60)go(1);else end()});return}
      tell(id);if(nx)Fables.need(nx,function(o){if(o&&r===run)preload(nx)});
    });
  }
  function tell(id){
    var p=FablePlays.find(id),t=FableText[id],L=Fables.lines(id),sp=t.say,V=window.FableVoice,r=run,use=S.tell===1&&V&&V.on()&&sp&&sp.length===L.length+4;
    preload(id);
    flip(function(){mode('tp');titlePage(id,p);el.line.innerHTML='';pics=null;el.pic.innerHTML='';el.play.innerHTML=''});
    /* the title page has a moment to itself before the voice */
    if(use){V.ready(id);later(1.5,function(){V.begin(id,sp[1]-3,function(){if(r===run)withVoice(id,p,t,L)},function(){if(r===run)lost(id,p,t,L)})})}
    else later(4.4,function(){paced(id,p,t,L,0)});
  }
  function openPage(id,p){ /* the title page turns, and the plate is there: a closed curtain, or the picture */
    flip(function(){mode(p?'play':'pic');el.line.innerHTML='';if(p){build(p);el.pic.innerHTML=''}else picture(id,0)});
    if(p){later(1,function(){el.fs.className+=' open'});later(2.2,watch)}
  }
  /* no narrator: the captions keep their own reading pace, from caption n on */
  function paced(id,p,t,L,n){
    var s=1.7,i,pace=PACE[S.speed]||1,B;
    if(has('tp')){openPage(id,p);if(p)s=2.6}
    if(p&&!n){B=p.beats;for(i=0;i<B.length;i++)s=beat(B[i],s,pace)}
    else for(i=n;i<L.length;i++){(function(j){later(s,function(){second(id,t,L,j);say(esc(L[j]))})})(i);s+=readSecs(L[i],pace)}
    later(s,function(){moral(id,p,t)});
    later(s+Math.max(7,readSecs(t.m,pace)+1.5),function(){talk(t,id)});
  }
  /* a fable with two pictures turns to the second one halfway */
  function second(id,t,L,j){if(t.im.length>1&&j===Math.ceil(L.length/2)&&!has('play'))flip(function(){picture(id,1);el.line.innerHTML=''})}
  function moral(id,p,t){flip(function(){mode('pic mo');picture(id,p?p.pic||0:t.im.length-1);say('<span class="lab">The moral</span><span class="mor">'+esc(t.m)+'</span>',true,true)})}
  /* with the narrator: a list of things to do, each at a moment in the recording */
  function withVoice(id,p,t,L){
    var sp=t.say,M=[],i,n=L.length,B=p&&p.at&&p.at.length===p.beats.length?p:null;
    function line(j){return sp[2+j]}
    M.push({t:line(0)-(p?24:13),f:function(){openPage(id,p)}});
    for(i=0;i<n;i++)(function(j){
      var x=sp[3+j]-2;
      if(FableVoice.quiet(id,L[j]))M.push({t:line(j)-3,w:1,f:function(){FableVoice.hold(true);voice.held=T+readSecs(L[j],1)*850;voice.to=x;say(esc(L[j]),false)}});
      else M.push({t:line(j)-2,w:1,f:function(){voice.n=j;second(id,t,L,j);say(esc(L[j]),false)}});
    })(i);
    if(B)for(i=0;i<B.at.length;i++)(function(b){var k=Math.floor(B.at[b]),a=line(k);M.push({t:a-1+(B.at[b]-k)*(sp[3+k]-a),f:function(){moves(B.beats[b],b)}})})(i);
    M.push({t:sp[2+n]-12,w:1,f:function(){moral(id,p,t);voice.mo=T}});
    M.push({t:sp[3+n]+4,f:function(){var d=voice.mo;voice=null;FableVoice.stop();later(Math.max(1.8,Math.max(5.6,readSecs(t.m,1))-(T-d)/1000),function(){talk(t,id)})}});
    M.sort(function(a,b){return a.t-b.t||(b.w||0)-(a.w||0)});
    voice={M:M,i:0,n:0,held:0,at:-1,since:T,lost:function(){lost(id,p,t,L)}};
  }
  function follow(){
    var v=voice,x,m;
    if(v.held){if(T<v.held)return;v.held=0;if(v.to!==undefined){FableVoice.jump(v.to);v.to=undefined}FableVoice.hold(false);v.since=T;return}
    x=FableVoice.time();if(x!==v.at){v.at=x;v.since=T}
    if(T-v.since>14000){v.lost();return}
    while(voice===v&&v.i<v.M.length&&v.M[v.i].t<=x){
      m=v.M[v.i];
      if(m.w&&need>T+350){FableVoice.hold(true);v.held=need-200;return} /* a puppet is still busy: the voice waits */
      v.i++;go1(m.f);if(v.held)return}
  }
  /* the sound didn't come, or stopped: carry on with captions */
  function lost(id,p,t,L){
    var n=voice?voice.n+1:0,was=has('tp');voice=null;need=0;if(window.FableVoice)FableVoice.stop();q=[];
    if(was||!p||n>0&&n<L.length){if(p&&!was)n=Math.min(n,L.length);paced(id,was?p:null,t,L,was?0:n)}
    else paced(id,null,t,L,n);
  }
  function beat(b,s,pace){
    /* [words, moves…]; a move is [who, {…}] and may wait d seconds first */
    var n=readSecs(b[0],pace),i,m,e;
    for(i=1;i<b.length;i++){m=b[i][1];e=(m.d||0)+(m.t===undefined?1:m.t);if(!m.free&&e+0.4>n)n=e+0.4}
    later(s,function(){say(b[0]);moves(b)});
    return s+n;
  }
  function moves(b,k){
    var i,m,e,n=0;if(k!==undefined)flush(k);
    for(i=1;i<b.length;i++){m=b[i][1];e=(m.d||0)+(m.t===undefined?1:m.t);if(!m.free&&e>n)n=e;(function(w,mv){later((k===undefined?0.25:0.05)+(mv.d||0),function(){act(w,mv)},k)})(b[i][0],m)}
    need=T+n*1000;
  }
  function left(){return opt.left?opt.left():1e9}
  function talk(t,id){
    var n=S.talk,l,nx=single?null:at(pos+1),nt=t.note&&t.note[0];told=true;later(20,function(){busy=false});  /* the question gets 20 seconds, even when dinner is over */
    /* no time for another fable: the question stays up until dinner ends */
    l=left();if(!single&&l<n+length(nx)*0.7)n=Math.max(n,l+5);
    flip(function(){mode('ask');picture(id,0);say('<span class="lab">To talk about</span><span class="mor">'+esc(t.ask)+'</span>'+(nt?'<span class="hw h'+nt[1]+'">'+esc(nt[2])+'</span>':''),true,true)});
    if(nx&&window.FableVoice&&S.tell===1)later(3,function(){FableVoice.ready(nx)});
    if(opt.ontalk&&opt.ontalk()===false)return;
    if(single&&!n){later(8,end);return}
    talkOn={a:T,b:T+Math.max(6,n)*1000};
    later(Math.max(6,n),function(){if(single)end();else go(1)});
  }
  function end(){ended=true;busy=false;talkOn=null;if(opt.onend)opt.onend()}
  function go(d){pos=Math.max(0,pos+d);var o=sets();o.pos=pos;keep(o);play(at(pos))}

  /* ---------- BUTTONS: tap the show and they appear for a few seconds ---------- */
  var shown=false;
  function ctl(on){clearTimeout(ctlT);shown=on;el.ctl.className='fs-ctl'+(on?' on':'');if(on)ctlT=setTimeout(function(){if(!paused)ctl(false)},7000)}
  function pause(v){paused=v===undefined?!paused:v;last=clock();el.fs.className=el.fs.className.replace(' paused','')+(paused?' paused':'');el.ctl.children[1].innerHTML=paused?'Play':'Pause';if(paused)hush();if(window.FableVoice&&voice&&!voice.held)FableVoice.hold(paused)}
  root.addEventListener('click',function(e){
    var b=e.target,k;while(b&&b!==root&&!(b.getAttribute&&b.getAttribute('data-f')))b=b.parentNode;
    if(!b||b===root){ctl(!shown);return}
    if(!shown)return;
    k=b.getAttribute('data-f');ctl(true);
    if(k==='pause')pause();else{pause(false);if(k==='next')api.next();else api.back()}
  },false);

  var api={
    start:function(id,only){
      var o=S=sets(),i;single=!!only;pos=o.first==='lion'?0:(typeof o.pos==='number'?o.pos:0);
      if(id&&!only){for(i=0;i<400;i++)if(at(i)===id){pos=i;break}}
      last=clock();paused=false;if(window.FableVoice){FableVoice.retry();FableVoice.unlock()}clearInterval(tick);tick=setInterval(step,60);layout();
      play(only?id:at(pos));
    },
    /* next: skip on. A fable that was finished isn't told again at the next dinner. */
    next:function(){if(single){clear();end()}else go(1)},
    back:function(){if(single)play(cur);else if(T-(api.t0||0)>0&&busy)play(cur);else go(-1)},
    pause:pause,
    stop:function(){if(!single&&told&&!ended&&cur){var o=sets();o.pos=pos+1;keep(o)}clear();bk.settle();clearInterval(tick);tick=0;paused=false;perf=null;el.play.innerHTML='';el.pic.innerHTML='';pics=null;imgs=[]},
    busy:function(){return busy},now:function(){return cur},layout:layout,el:el
  };
  return api;
}
return {mount:mount,sets:sets,set:set,at:at,hasPlay:hasPlay,length:length,DEF:DEF};
})();
