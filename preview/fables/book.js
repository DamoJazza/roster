/* =====================================================================
   AESOP'S FABLES: the old book (fables/book.js, with the look in book.css).
   A well-read book bound along the top, whose pages turn up and over like a
   wall calendar. Both the book page (fables.html) and the show (show.js)
   put their words on it.

     var bk=FableBook.mount(element,{pad:0,top:0});
     bk.page          the page you write on      bk.w, bk.h  its size
     bk.turn(change)  runs change(), which writes the new page, and turns
                      the old one over it. bk.turn(change,-1) turns back.
     bk.layout()      after the screen changes size
     bk.through(x)    how far through the book, 0 to 1 (pages underneath)

   SLOW SCREENS: turning is timed. If the screen can't keep up, the page
   stops bending, and then simply fades; that is remembered on this screen
   ('family-fables', flip: auto, on, flat or off; flipl: what auto found).
   The paper, cover and table pictures in paper/ are drawn by a script, and
   the stamps and handwriting are invented: no real people or libraries.
   To remove: this is part of the book and the show, so remove those.
   ES5 for the 2016 fridge.
   ===================================================================== */
var FableBook=(function(){
'use strict';
var KEY='family-fables',DUR=1300,N=4,SLOW=17;
function sets(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function keep(k,v){var o=sets();o[k]=v;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
/* 0 bends, 1 flat sheet, 2 fades */
function level(){var o=sets(),f=o.flip||'auto';return f==='on'?0:f==='flat'?1:f==='off'?2:(o.flipl||0)}
function div(c,p){var d=document.createElement('div');d.className=c;if(p)p.appendChild(d);return d}
function px(e,o){for(var k in o)if(o.hasOwnProperty(k))e.style[k]=typeof o[k]==='number'?Math.round(o[k]*100)/100+'px':o[k]}
function mount(root,opt){
  opt=opt||{};
  var bk={},el=div('bk',root),body=div('bk-body',el),under=[],i,busy=null,look=0;
  div('bk-back',body);for(i=0;i<4;i++)under.push(div('bk-under',body));
  bk.el=el;bk.body=body;bk.page=div('bk-page pa',body);bk.spine=div('bk-spine',body);
  bk.layout=function(){
    var W=root.clientWidth||1000,H=root.clientHeight||1600,m=Math.max(14,W*.026),top=(opt.top||0)+34,w=W-2*m,h=H-top-(opt.pad||0)-26;
    if(!opt.wide&&w>h*.80){w=h*.80;m=(W-w)/2}
    px(body,{left:m,top:top,width:w,height:h});px(bk.spine,{top:-30,height:Math.min(62,w*.062)});
    bk.w=w;bk.h=h;body.style.webkitPerspective=body.style.perspective=Math.round(h*2.7)+'px';body.style.webkitPerspectiveOrigin=body.style.perspectiveOrigin='50% 26%';
  };
  bk.through=function(x){for(var i=0;i<4;i++){under[i].style.top=(4*(4-i)*(1.05-x*.85)).toFixed(1)+'px'}};
  /* which sheet of paper: mostly plain, the one with the tea ring now and then */
  bk.sheet=function(n){look=n===undefined?look+1:n;bk.page.className='bk-page '+(n==='cover'?'pv':look%13===6?'pb':look%2?'pc':'pa')};
  function copy(){var c=bk.page.cloneNode(true),a,i;c.className=bk.page.className.replace('bk-page','bk-pg')+' still';c.style.width=bk.w+'px';c.style.height=bk.h+'px';a=c.querySelectorAll('[id]');for(i=0;i<a.length;i++)a[i].removeAttribute('id');return c}
  function leaf(c,lv){
    var l=div('bk-leaf'),n=lv===0?N:1,h=bk.h/n,at=l,k,s,q,d,x;
    if(lv>1){l.className+=' bk-fade';c.style.position='absolute';l.appendChild(c);return l}
    l.style.webkitTransformStyle=l.style.transformStyle='preserve-3d';
    for(k=0;k<n;k++){
      s=div('bk-seg '+(k?'sub':'top'),at);s.style.top=(k?h:0)+'px';s.style.height=(h+.7)+'px';
      q=div('bk-clip',s);d=k<n-1?c.cloneNode(true):c;d.style.top=(-k*h)+'px';q.appendChild(d);x=div('bk-dk',q);x.style.background='linear-gradient(to bottom,rgba(58,28,8,'+(.1+.5*k/n).toFixed(2)+'),rgba(58,28,8,'+(.1+.5*(k+1)/n).toFixed(2)+'))';
      q=div('bk-rev',s);q.style.backgroundPosition='0 '+(k*33.3)+'%';at=s}
    return l;
  }
  function tidy(){if(!busy)return;var b=busy;busy=null;clearTimeout(b.t);if(b.l.parentNode)b.l.parentNode.removeChild(b.l);if(b.s&&b.s.parentNode)b.s.parentNode.removeChild(b.s);if(b.old&&b.old.parentNode)b.old.parentNode.removeChild(b.old);bk.page.style.visibility='';el.className='bk';if(b.done)b.done()}
  bk.turning=function(){return !!busy};
  bk.settle=tidy;
  bk.turn=function(change,dir,done){
    var lv,was,l,b;tidy();lv=level();was=copy();change();
    b={done:done};
    if(dir<0){ /* back: the page before comes down over this one */
      if(lv<2){l=leaf(copy(),lv);b.old=was;was.style.position='absolute';was.style.left=was.style.top='0';was.style.zIndex=3;body.appendChild(was);bk.page.style.visibility='hidden';l.className+=' down';el.className='bk down'}
      else l=leaf(was,2);
    }else l=leaf(was,lv);
    b.l=l;if(lv<2){b.s=div('bk-lit');body.appendChild(b.s)}body.appendChild(l);
    busy=b;b.t=setTimeout(tidy,(lv<2?DUR:450)+40);
    if(lv<2&&(sets().flip||'auto')==='auto')watch(lv);
    if(opt.sound)rustle();
  };
  /* count the frames of a turn: twice too slow and the next turns are simpler */
  function watch(lv){
    if(!window.requestAnimationFrame||document.hidden)return;var n=0,t0=0,o=busy;
    (function f(t){if(!t0)t0=t||0;n++;if(busy!==o){var s=((t||0)-t0)/1000;if(s>.6&&s<4&&!document.hidden){if((n-1)/s<SLOW){FableBook.slow=(FableBook.slow||0)+1;if(FableBook.slow>=2){FableBook.slow=0;keep('flipl',lv+1)}}else FableBook.slow=0}return}requestAnimationFrame(f)})(0);
  }
  bk.layout();bk.through(0);
  return bk;
}
/* a soft page rustle, made here, at the page's own volume. Off: 'family-fables' rustle 0 */
var ac=null,buf=null;
function rustle(){
  var v=70,s,g,f,t;try{
    if(sets().rustle===0||!(window.AudioContext||window.webkitAudioContext))return;s=localStorage.getItem('family-volume');if(s!==null&&s!==''&&!isNaN(+s))v=+s;if(v<=0)return;
    if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended'&&ac.resume)ac.resume();
    if(!buf){var n=Math.floor(ac.sampleRate*.6),d,i,e,b=0;buf=ac.createBuffer(1,n,ac.sampleRate);d=buf.getChannelData(0);for(i=0;i<n;i++){e=i/n;b=b*.55+(Math.random()*2-1)*.45;d[i]=b*Math.pow(Math.sin(Math.PI*Math.min(1,e*1.02)),1.4)*(0.35+0.65*Math.abs(Math.sin(e*23+Math.sin(e*61)*1.3)))}}
    s=ac.createBufferSource();s.buffer=buf;f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=900;g=ac.createGain();t=ac.currentTime;g.gain.value=v/100*.16;s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t+.12);
  }catch(e){}
}
return {mount:mount,level:level,rustle:rustle};
})();
