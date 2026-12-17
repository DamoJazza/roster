/* =====================================================================
   FIT SCREEN and TIDY SETTINGS (fit.js, one file shared by the pages).

   1. FIT SCREEN: a small "Fit screen" button at the top left of the page
      (level with the family bar). Tap it and the whole page shrinks just enough to
      fit on the screen with no scrolling. Tap "Normal size" to go back.
      The button only shows when the page is taller than the screen (or
      while Fit is on), so short pages stay uncluttered. Each page remembers
      its own choice, and the page fits itself again after every tap, so
      game screens keep fitting as they change.
   2. TIDY SETTINGS: a Settings box at the bottom of a page folds into one
      "Settings" button until it is tapped, so the useful part of the page
      comes first. Pages that already have their own Settings button are
      left alone.

   Settings ('family-fitscreen' on this screen), changed on Fridge check:
     min    smallest size a page will shrink to, in % (50, 60, 70 or 80)
     auto   1: every page fits itself without tapping; 0: only when asked
     fold   1: Settings boxes fold away; 0: they show as before
     pages  which pages have Fit switched on

   Nothing here leaves the screen. To remove: delete this file and the
   <script src="fit.js"> line on each page.
   ===================================================================== */
(function(){
'use strict';
var doc=document,root=doc.documentElement,KEY='family-fitscreen',DEF={min:60,auto:0,fold:1};
var PAGE=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
function lsg(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function lss(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function sets(){var o=lsg(),k,r={pages:o.pages&&typeof o.pages==='object'?o.pages:{}};for(k in DEF)r[k]=typeof o[k]==='number'?o[k]:DEF[k];return r}
function keep(s){lss(s)}
function on(el,ev,fn){el.addEventListener(ev,fn,false)}
function isOn(){var s=sets();return s.pages[PAGE]===1||(s.auto===1&&s.pages[PAGE]!==0)}

/* ------------------------------ FIT SCREEN ------------------------------ */
var Z=1,btn=null,busy=false;
function setZ(z){Z=z;root.style.zoom=z>=0.999?'':String(z);var x=root.offsetHeight}
/* does the page still scroll at this size? (asks the window itself, so it
   works the same however the browser reports sizes under zoom) */
function scrolls(){
  var y=window.pageYOffset||0,r;
  window.scrollTo(0,100000);r=(window.pageYOffset||0)>2;window.scrollTo(0,y);return r;
}
function fitNow(){
  if(busy)return;busy=true;
  var s=sets(),lo=s.min/100,hi=1,i,mid;
  if(isOn()){
    /* pages can lay themselves out tighter while this is set (games.html does) */
    root.setAttribute('data-fitscreen','on');
    setZ(1);
    if(scrolls()){
      setZ(lo);
      if(!scrolls()){for(i=0;i<6;i++){mid=(lo+hi)/2;setZ(mid);if(scrolls())hi=mid;else lo=mid}setZ(lo)}
    }
    window.scrollTo(0,0);
  }else{root.removeAttribute('data-fitscreen');if(Z!==1)setZ(1)}
  label();busy=false;
}
function needed(){if(isOn())return true;return scrolls()}
function label(){
  if(!btn)return;
  var o=isOn();
  btn.innerHTML=o?'<i>&#8601;</i>Normal size':'<i>&#8599;</i>Fit screen';
  btn.setAttribute('aria-pressed',o?'true':'false');
  btn.style.display=needed()?'':'none';
}
function toggle(){
  var s=sets(),o=isOn();
  s.pages[PAGE]=o?0:1;keep(s);fitNow();
}
var t=null;function later(ms){clearTimeout(t);t=setTimeout(fitNow,ms||150)}

function css(){
  var st=doc.createElement('style');
  st.innerHTML='#fsfit{display:inline-block;border:2px solid rgba(0,0,0,.14);background:rgba(255,255,255,.94);color:#1f2933;border-radius:999px;padding:10px 18px;min-height:48px;font-weight:800;font-size:18px;line-height:1.2;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.15);cursor:pointer}'
  +'#fsfit i{font-style:normal;margin-right:6px}'
  +'#fsfit[aria-pressed="true"]{background:#233142;color:#ffffff;border-color:#233142}'
  +'html.fit #fsfit{font-size:30px;padding:12px 28px;border-width:3px}'
  +'#fsfitb{position:absolute;left:10px;top:6px;z-index:61}html.fit #fsfitb{left:20px;top:12px}'
  +'.fsfold{display:block;margin:14px auto;min-height:56px;padding:10px 26px;border:2px solid #d9e2ec;background:#ffffff;color:#1f2933;border-radius:999px;font-weight:800;font-size:20px;line-height:1.2;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer}'
  +'html.fit .fsfold{font-size:30px;min-height:84px;padding:14px 40px}'
  +'.fsset .fsrow{margin:12px 0}.fsset .fsrow b{display:block;margin-bottom:6px}.fsset .fsrow button{min-width:64px;min-height:52px;margin:0 8px 8px 0;border:2px solid #d9e2ec;background:#f5f7fa;border-radius:14px;font-weight:900;font-size:20px;line-height:1;font-family:inherit;cursor:pointer}'
  +'.fsset .fsrow button.on{background:#233142;color:#ffffff;border-color:#233142}'
  +'html.fit .fsset .fsrow button{min-width:96px;min-height:80px;font-size:30px}';
  doc.getElementsByTagName('head')[0].appendChild(st);
}
function makeBtn(){
  btn=doc.createElement('button');btn.type='button';btn.id='fsfit';
  /* its own box, not inside the family bar, which redraws itself */
  var w=doc.createElement('div');w.id='fsfitb';w.appendChild(btn);doc.body.appendChild(w);
  on(btn,'click',function(e){e.stopPropagation();toggle()});
}

/* ----------------------------- TIDY SETTINGS ----------------------------- */
function txt(el){return (el.textContent||el.innerText||'').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,'')}
function fold(){
  if(!sets().fold)return;
  var bs=doc.getElementsByTagName('button'),hs=doc.getElementsByTagName('h2'),i,h,card,b;
  for(i=0;i<bs.length;i++){var x=txt(bs[i]);if((x==='Settings'||x==='Hide settings')&&!/fsfold/.test(bs[i].className))return}
  for(i=0;i<hs.length;i++){
    h=hs[i];if(txt(h)!=='Settings')continue;
    card=h.parentNode;if(!card||card===doc.body||card.getAttribute('data-fsfold'))continue;
    if(!card.offsetHeight)continue;           /* only boxes showing right now */
    card.setAttribute('data-fsfold','1');card.style.display='none';
    b=doc.createElement('button');b.type='button';b.className='fsfold';b.innerHTML='&#9881; Settings';
    card.parentNode.insertBefore(b,card);
    (function(b,card){on(b,'click',function(){var open=card.style.display==='none';card.style.display=open?'':'none';b.innerHTML=open?'Hide settings':'&#9881; Settings';later(60)})})(b,card);
  }
}

/* ------------------- FIT SCREEN SETTINGS on Fridge check ------------------- */
function settingsCard(){
  if(PAGE!=='check')return;
  var wrap=doc.querySelector('.wrap')||doc.body,c=doc.createElement('div');
  c.className='card fsset';c.id='fsset';
  wrap.appendChild(c);
  function row(k,label,opts){var s=sets(),h='<div class="fsrow"><b>'+label+'</b>',i;for(i=0;i<opts.length;i++)h+='<button type="button" data-fk="'+k+'" data-fv="'+opts[i][0]+'"'+(s[k]===opts[i][0]?' class="on"':'')+'>'+opts[i][1]+'</button>';return h+'</div>'}
  function draw(){
    c.innerHTML='<h2>Fit screen</h2><p>Every page has a Fit screen button at the top when it is taller than the screen. These choices are for all of them.</p>'
      +row('min','Smallest a page will shrink to',[[50,'50%'],[60,'60%'],[70,'70%'],[80,'80%']])
      +row('auto','Fit every page by itself, with no tap',[[0,'Off'],[1,'On']])
      +row('fold','Fold Settings boxes into a button',[[1,'On'],[0,'Off']])
      +'<div class="fsrow"><button type="button" data-fk="reset">Every page back to normal size</button></div>'
      +'<p>Saved on this screen.</p>';
  }
  on(c,'click',function(e){
    var b=e.target,s=sets(),k;while(b&&b!==c&&!(b.getAttribute&&b.getAttribute('data-fk')))b=b.parentNode;if(!b||b===c)return;
    k=b.getAttribute('data-fk');
    if(k==='reset')s.pages={};else s[k]=parseInt(b.getAttribute('data-fv'),10);
    keep(s);draw();fitNow();
  });
  draw();
}

function start(){
  css();makeBtn();fold();settingsCard();fitNow();
  on(window,'resize',function(){later(200)});
  on(window,'load',function(){later(100)});
  on(doc,'click',function(){if(!busy)later(160)});
  setTimeout(function(){fold();fitNow()},700);
  setTimeout(fitNow,2000);
}
if(doc.readyState==='loading')on(doc,'DOMContentLoaded',start);else start();
window.FitScreen={fit:fitNow,on:isOn};
})();
