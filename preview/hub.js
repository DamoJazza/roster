/* =====================================================================
   SETTINGS AND COLOUR (hub.js, one file shared by every page).

   Dad's rule: anything useful everywhere should be reachable from
   every page, not buried behind the roster. So every page gets a
   "Settings" button in its top bar (beside Who's playing). It opens one
   panel with:
     1. SCREEN COLOUR: pick a colour theme for every page on this screen
        (or "Each page's own", the default). Dark pages get a dark shade,
        light pages a light one, so text stays easy to read.
     2. YOUR COLOUR: whoever is signed in picks their own colour. It is
        the same colour as on the roster, Home and the family bar.
     3. SOUND: the one volume every page uses ('family-volume'), and how
        much louder to make it (sound.js, 'family-loud').
     4. MORE: this page's own settings, Event mode, ages and skill, and
        the grown-up settings on the roster (people, chores, PINs, backup,
        alarms), which still ask for the PIN.
   It also shows errors on screen when the address has ?debug in it.

   Saved only on this screen: the theme in 'family-theme'. Colours and
   volume use the keys the roster already uses. Nothing here goes into
   Copy backup or onto the website.

   Settings: THEMES below (add or remove a row to change the choices).
   To remove: delete this file and its <script src="hub.js"> line on each
   page, and the little HUB SLOT block in family.js can stay or go.
   ===================================================================== */
(function(){
'use strict';
var doc=document,win=window,root=doc.documentElement;
var TK='family-theme',RK='family-roster-v2',WHOK='family-who',NOWK='family-who-now',VK='family-volume';
/* name, dark-page gradient (white titles sit on it), light-page gradient (dark text sits on it) */
var THEMES=[
  ['teal','Sea-glass teal',['#0b4f6c','#01796f','#1f8a7e'],['#b2dfdb','#c8e6c9','#bbdefb']],
  ['ocean','Ocean blue',['#0d2b5e','#154c9c','#1e63c4'],['#bbdefb','#c5cae9','#b3e5fc']],
  ['bush','Bush green',['#14331d','#2e6b32','#4a7d2a'],['#c8e6c9','#dcedc8','#f0f4c3']],
  ['sunset','Sunset',['#4a1530','#8e2a2a','#b5461a'],['#ffe0b2','#ffccbc','#f8bbd0']],
  ['berry','Berry',['#3d1f6e','#6a1b9a','#a0164f'],['#e1bee7','#f8bbd0','#d1c4e9']],
  ['night','Night sky',['#0f1626','#1f2a44','#2c3e66'],['#c5cae9','#cfd8dc','#bbdefb']],
  ['ted','Ted brown',['#3e2723','#5d4037','#795548'],['#d7ccc8','#ffecb3','#efebe9']],
  ['pohutukawa','P&#333;hutukawa red',['#4d0d12','#8b1a1a','#a8322a'],['#ffcdd2','#ffe0b2','#f8bbd0']]
];
var PAL=['#1e6fd9','#d81b60','#2e7d32','#e65100','#6a1b9a','#00838f','#6d4c41','#c62828','#455a64','#7c4dff'];
function $(id){return doc.getElementById(id)}
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function up(el,attr,stop){while(el&&el!==stop&&el.getAttribute){if(el.getAttribute(attr)!==null)return el;el=el.parentNode}return null}
function on(el,ev,fn){if(el)el.addEventListener(ev,fn,false)}
function now(){return new Date().getTime()}
var PAGE=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
var HOME=PAGE==='index'&&!/\/heroes\/|\/family\//.test(location.pathname)&&!!$('home');
var BASE=/\/heroes\//.test(location.pathname)?'../':'';

/* ------------------------------ EXTRAS ------------------------------
   Blocks that belong on every page, each in a file of its own:
     sound.js  louder sound          walk.js  Ted's walk alarm
     stay.js   full screen, keeping the screen on, when Home rests
   To take one away, delete its name here (and its file). */
var EXTRAS=['sound.js?v=1','walk.js?v=1','stay.js?v=2'];
(function(){var i,s;for(i=0;i<EXTRAS.length;i++){
  if(doc.readyState==='loading'&&doc.write)doc.write('<script src="'+BASE+EXTRAS[i]+'"><\/script>');
  else{s=doc.createElement('script');s.async=false;s.src=BASE+EXTRAS[i];(doc.head||root).appendChild(s)}
}})();

/* ------------------------------ DEBUG (?debug only) ------------------------------ */
(function(){
  if(!/[?&]debug/.test(location.search)||PAGE==='index')return;   /* the home page has its own log */
  var box=null,n=0;
  function show(m){
    if(!doc.body){setTimeout(function(){show(m)},200);return}
    if(!box){box=doc.createElement('div');box.id='hubdbg';box.setAttribute('style','position:fixed;left:0;right:0;bottom:0;z-index:99999;max-height:40%;overflow:auto;background:#1f2933;color:#ffeb3b;font:14px/1.4 monospace;padding:8px 10px;white-space:pre-wrap');doc.body.appendChild(box)}
    n++;box.appendChild(doc.createTextNode(n+'. '+m+'\n'));
  }
  win.addEventListener('error',function(e){show((e.message||'Error')+' @ '+String(e.filename||'').split('/').pop()+':'+(e.lineno||'?'))},false);
  win.HubDebug=show;
  setTimeout(function(){if(!n)show('No errors so far ('+PAGE+').')},2500);
})();

/* ------------------------------ THEME ------------------------------ */
function theme(){var t=lsg(TK);return t&&t.c?t.c:''}
function findTheme(c){for(var i=0;i<THEMES.length;i++)if(THEMES[i][0]===c)return THEMES[i];return null}
function grad(a){return 'background-color:'+a[0]+'!important;background-image:-webkit-linear-gradient(160deg,'+a[0]+' 0%,'+a[1]+' 55%,'+a[2]+' 100%)!important;background-image:linear-gradient(160deg,'+a[0]+' 0%,'+a[1]+' 55%,'+a[2]+' 100%)!important'}
/* is the page's own background light? (pages set a plain colour first, then a gradient) */
/* a "background:" gradient leaves the plain colour see-through, so read the gradient's first colour then */
function light(el){
  var st=null,c='',m,i,els=[el,root];
  for(i=0;i<els.length;i++){
    try{st=win.getComputedStyle(els[i])}catch(e){st=null}if(!st)continue;
    c=st.backgroundColor||'';
    if(!/rgba\([^)]*,\s*0\)|transparent/.test(c)&&/\d/.test(c))break;
    c=st.backgroundImage||'';if(/rgb/.test(c))break;c='';
  }
  m=c.match(/rgba?\((\d+)\D+(\d+)\D+(\d+)/);if(!m)return true;
  return (0.299*m[1]+0.587*m[2]+0.114*m[3])>150;
}
var themeEl=null,pageLight=null;
function applyTheme(){
  var t=findTheme(theme()),css='';
  if(!themeEl){themeEl=doc.createElement('style');themeEl.id='hubtheme';(doc.head||root).appendChild(themeEl)}
  if(t){
    if(HOME)css='#home{'+grad(t[3])+'}';
    else{if(pageLight===null){themeEl.textContent='';pageLight=light(doc.body)}css='html,body{'+grad(pageLight?t[3]:t[2])+';background-attachment:fixed!important}'}
  }
  themeEl.textContent=css;
}

/* ------------------------------ PEOPLE ------------------------------ */
function who(){var o=lsg(NOWK);return o&&o.id&&o.until>now()&&!o.guest?o:null}
function grown(o){return !!(o&&(o.name==='Dad'||o.name==='Mum'))}
function setMyColour(c){
  var o=who(),r,w;if(!o)return;
  r=lsg(RK);if(r&&r.people&&r.people[o.id]){r.people[o.id].color=c;lss(RK,r)}
  w=lsg(WHOK);if(w&&w.people&&w.people[o.id]){w.people[o.id].color=c;lss(WHOK,w)}
  o.color=c;lss(NOWK,o);
}
function vol(){var v=70,s;try{s=localStorage.getItem(VK);if(s!==null&&s!==''&&!isNaN(+s))v=Math.max(0,Math.min(100,Math.round(+s/10)*10))}catch(e){}return v}
function setVol(v){v=Math.max(0,Math.min(100,v));try{localStorage.setItem(VK,String(v))}catch(e){}}

/* this page's own settings: a folded Settings button, a Settings button, or a Settings box */
function pageSets(){
  var bs=doc.getElementsByTagName('button'),hs=doc.getElementsByTagName('h2'),i,x;
  for(i=0;i<bs.length;i++){if(up(bs[i],'data-hubp',null)||bs[i].getAttribute('data-hubo')!==null)continue;x=(bs[i].textContent||'').replace(/[^\w ]/g,'').replace(/^\s+|\s+$/g,'');if(x==='Settings')return {b:bs[i]}}
  for(i=0;i<hs.length;i++)if((hs[i].textContent||'')==='Settings'&&hs[i].offsetHeight)return {h:hs[i]};
  return null;
}

/* ------------------------------ STYLE ------------------------------ */
var css='.hubb{display:inline-block;margin-right:8px;border:2px solid rgba(0,0,0,.14);background:rgba(255,255,255,.94);color:#1f2933;border-radius:999px;padding:10px 18px;min-height:48px;font-weight:800;font-size:18px;line-height:1.2;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.15);cursor:pointer;vertical-align:top}'
+'.hubb i{font-style:normal;display:inline-block;margin-right:6px}'
+'#hubov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:8950;background:rgba(0,0,0,.45);display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center}'
+'body.homing>#hubov{visibility:visible}'
+'#hubp{position:relative;width:440px;max-width:94vw;max-height:90vh;overflow:auto;background:#ffffff;color:#1f2933;border-radius:20px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.35);box-sizing:border-box;text-align:left;font-family:inherit}'
+'#hubp h3{margin:0 0 6px;font-size:22px}#hubp h4{margin:14px 0 6px;font-size:17px;color:#1f2933}#hubp p{margin:4px 0 8px;font-size:15px;color:#52606d}'
+'.hubsw{display:inline-block;width:64px;height:64px;margin:4px;border-radius:16px;border:3px solid #ffffff;box-shadow:0 0 0 2px #d9e2ec;cursor:pointer;vertical-align:top;position:relative;padding:0;font-family:inherit}'
+'.hubsw.on{box-shadow:0 0 0 4px #1f2933}.hubsw.on:after{content:"\\2713";position:absolute;left:0;right:0;top:50%;margin-top:-14px;color:#ffffff;font-size:24px;font-weight:900;text-shadow:0 1px 3px rgba(0,0,0,.6)}'
+'.hubsw.own{background:#f5f7fa;color:#1f2933;font-size:12px;font-weight:800;line-height:1.1}.hubsw.own.on:after{color:#ffffff;background:#1f2933;border-radius:50%;width:26px;height:26px;line-height:26px;font-size:16px;text-shadow:none;left:auto;right:-8px;top:-8px;margin:0}'
+'.hubnm{font-size:14px;font-weight:800;color:#3a4654;min-height:20px}'
+'.hubrow{display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;margin:6px 0;font-size:16px}.hubrow span{-webkit-box-flex:1;-webkit-flex:1;flex:1}'
+'.hubrow button{min-width:52px;height:48px;margin-left:6px;border:2px solid #d9e2ec;background:#f5f7fa;border-radius:12px;font-weight:900;font-size:20px;line-height:1;font-family:inherit;cursor:pointer;color:#1f2933}.hubrow em{font-style:normal;font-weight:900;min-width:70px;text-align:center}'
+'.hubw{display:block;width:100%;margin:6px 0 0;padding:12px;min-height:48px;border:2px solid #d9e2ec;background:#f5f7fa;color:#1f2933;border-radius:14px;font-weight:800;font-size:16px;line-height:1.2;font-family:inherit;cursor:pointer;text-align:center;box-sizing:border-box}'
+'.hubw.go{background:#1f2933;border-color:#1f2933;color:#ffffff}'
+'.hubl button{font-size:16px;padding:0 12px}.hubl button.on{background:#1f2933;border-color:#1f2933;color:#ffffff}html.fit .hubl button{font-size:28px;padding:0 20px}'
+'.hubud{position:absolute;right:2%;bottom:7%;z-index:2}.hubud button{display:block;width:64px;height:64px;margin-top:10px;border-radius:50%;border:2px solid #ffffff;background:#1f2933;color:#ffffff;font-size:24px;cursor:pointer}html.fit .hubud button{width:92px;height:92px;font-size:34px}'
+'#home .htop .hubb{position:absolute;right:14px;top:14px;margin:0;z-index:2}'
/* the fridge (1080 x 1920): everything bigger, as with the family bar */
+'html.fit .hubb{font-size:30px;padding:12px 28px;border-width:3px;margin-right:14px}'
+'html.fit #hubp{width:680px;padding:28px;border-radius:30px}html.fit #hubp h3{font-size:38px}html.fit #hubp h4{font-size:30px;margin-top:24px}html.fit #hubp p{font-size:26px}'
+'html.fit .hubsw{width:104px;height:104px;margin:8px;border-radius:24px}html.fit .hubsw.own{font-size:20px}html.fit .hubsw.own.on:after{width:40px;height:40px;line-height:40px;font-size:24px;right:-12px;top:-12px;margin:0}html.fit .hubsw.on:after{font-size:40px;margin-top:-24px}html.fit .hubnm{font-size:24px;min-height:34px}'
+'html.fit .hubrow{font-size:28px;margin:12px 0}html.fit .hubrow button{min-width:88px;height:80px;font-size:36px;border-radius:18px}html.fit .hubrow em{min-width:120px}'
+'html.fit .hubw{font-size:28px;padding:20px;border-radius:22px}';

/* ------------------------------ PANEL ------------------------------ */
var Hub={
  open:false,msg:'',
  btn:function(){return '<button type="button" class="hubb" data-hubo="1" aria-label="Settings and colour"><i>&#9881;</i>Colour and settings</button>'},
  html:function(){
    var t=theme(),o=who(),h='<h3>Settings and colour</h3><p>Saved on this screen. They work on every page.</p>',i,x,v=vol(),ps=pageSets(),nm='';
    h+='<h4>Screen colour</h4><button type="button" class="hubsw own'+(t?'':' on')+'" data-hubt="">Each page&#8217;s own</button>';
    for(i=0;i<THEMES.length;i++){x=THEMES[i];if(x[0]===t)nm=x[1];
      h+='<button type="button" class="hubsw'+(x[0]===t?' on':'')+'" data-hubt="'+x[0]+'" aria-label="'+x[1]+'" style="background:'+x[2][1]+';background-image:-webkit-linear-gradient(160deg,'+x[2][0]+','+x[2][2]+');background-image:linear-gradient(160deg,'+x[2][0]+','+x[2][2]+')"></button>'}
    h+='<div class="hubnm">'+(nm?'Now: '+nm:'Now: each page&#8217;s own colours')+'</div>';
    h+='<h4>Your colour</h4>';
    if(o){h+='<p>'+esc(o.name)+', tap a colour. It shows on the roster, Home and everywhere you play.</p>';
      for(i=0;i<PAL.length;i++)h+='<button type="button" class="hubsw'+(String(o.color).toLowerCase()===PAL[i]?' on':'')+'" data-hubc="'+PAL[i]+'" aria-label="Colour '+(i+1)+'" style="background:'+PAL[i]+'"></button>'}
    else h+='<p>Sign in with <b>'+(HOME?'Who&#8217;s here':'Who&#8217;s playing')+'</b> to choose your own colour.</p>';
    h+='<h4>Sound</h4><div class="hubrow"><span>Volume for every page</span><button type="button" data-hubv="-10" aria-label="Quieter">&#8722;</button><em>'+(v?v+'%':'Off')+'</em><button type="button" data-hubv="10" aria-label="Louder">+</button></div>';
    if(win.Loud){x=Loud.mode();h+='<div class="hubrow hubl"><span>Louder sound</span>';
      for(i=0;i<3;i++)h+='<button type="button"'+(x===['off','loud','extra'][i]?' class="on"':'')+' data-hubl="'+['off','loud','extra'][i]+'">'+['Off','Loud','Extra'][i]+'</button>';
      h+='</div>'+(x!=='off'&&v>=70?'<p>Still quiet? Turn up the screen&#8217;s own volume.</p>':'')}
    if(win.Stay){ /* STAY: full screen, and Home's resting screen */
      h+='<h4>Screen</h4>';x=Stay.mode();
      if(Stay.canFull){h+='<div class="hubrow hubl"><span>Full screen</span>';for(i=0;i<3;i++)h+='<button type="button"'+(x===['off','show','all'][i]?' class="on"':'')+' data-hubf="'+['off','show','all'][i]+'">'+['Off','Shows','Every page'][i]+'</button>';h+='</div>'+(x==='all'?'<p>It starts with your first tap on each page.</p>':'')}
      x=Stay.rest();h+='<div class="hubrow"><span>Home rests after</span><button type="button" data-hubr="-1" aria-label="Sooner">&#8722;</button><em>'+(x?x+' min':'Never')+'</em><button type="button" data-hubr="1" aria-label="Later">+</button></div><p>For the fridge&#8217;s own screen saver: on the fridge, Settings, then Display.</p>'}
    h+='<h4>More settings</h4>';
    if(ps)h+='<button type="button" class="hubw" data-hubg="page">This page&#8217;s settings</button>';
    if(win.EventMode)h+='<button type="button" class="hubw" data-hubg="event">&#9201; Event mode (play timer)</button>';
    if(grown(o)&&win.FamBar)h+='<button type="button" class="hubw" data-hubg="ages">Ages and skill</button>';
    h+='<button type="button" class="hubw" data-hubg="edit">Grown-up settings: people, chores, PINs, alarms, backup</button>';
    if(this.msg)h+='<p style="color:#2e7d32;font-weight:800">'+this.msg+'</p>';
    h+='<button type="button" class="hubw go" data-hubg="x">Done</button>';
    return h;
  },
  paint:function(){
    var v=$('hubov'),x,t;
    if(!this.open){if(v)v.parentNode.removeChild(v);return}
    if(!v){v=doc.createElement('div');v.id='hubov';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Settings and colour');doc.body.appendChild(v);
      on(v,'click',function(e){if(e.target===v){Hub.close();return}Hub.click(e,v)})}
    x=$('hubp');t=x?x.scrollTop:0;
    v.innerHTML='<div id="hubp" data-hubp="1">'+this.html()+'</div>';
    /* taller than the screen: arrows, because the fridge doesn't pass on swipes */
    x=$('hubp');x.scrollTop=t;if(x.scrollHeight>x.clientHeight+6)v.insertAdjacentHTML('beforeend','<div class="hubud"><button type="button" data-hubu="-1" aria-label="Up">&#9650;</button><button type="button" data-hubu="1" aria-label="Down">&#9660;</button></div>');
  },
  show:function(){this.open=true;this.msg='';this.paint()},
  close:function(){this.open=false;this.paint()},
  click:function(e,v){
    var b,a,o;
    if((b=up(e.target,'data-hubu',v))){a=$('hubp');a.scrollTop+=Math.round(a.clientHeight*0.6)*(+b.getAttribute('data-hubu'));return}
    if((b=up(e.target,'data-hubt',v))){lss(TK,{c:b.getAttribute('data-hubt')});applyTheme();this.paint();return}
    if((b=up(e.target,'data-hubc',v))){setMyColour(b.getAttribute('data-hubc'));this.msg='Saved. Your new colour shows as each page opens.';this.paint();return}
    if((b=up(e.target,'data-hubv',v))){setVol(vol()+(+b.getAttribute('data-hubv')));if(win.Loud){Loud.refresh();Loud.tune()}this.paint();return}
    if((b=up(e.target,'data-hubl',v))&&win.Loud){Loud.setMode(b.getAttribute('data-hubl'));Loud.tune();this.paint();return}
    if((b=up(e.target,'data-hubf',v))&&win.Stay){a=b.getAttribute('data-hubf');Stay.setMode(a);if(a==='all')Stay.full();this.paint();return}
    if((b=up(e.target,'data-hubr',v))&&win.Stay){a=[1,3,5,10,15,20,30,60,0];o=a.indexOf(Stay.rest());if(o<0)o=1;Stay.setRest(a[Math.max(0,Math.min(a.length-1,o+(+b.getAttribute('data-hubr'))))]);this.paint();return}
    if((b=up(e.target,'data-hubg',v))){a=b.getAttribute('data-hubg');
      if(a==='x'){this.close();return}
      if(a==='page'){o=pageSets();this.close();if(!o)return;
        if(o.b){if(!/Hide/.test(o.b.textContent))o.b.click();setTimeout(function(){try{o.b.scrollIntoView(true)}catch(x){}},80)}
        else try{o.h.scrollIntoView(true)}catch(x){}
        return}
      if(a==='event'){this.close();win.EventMode.panel(grown(who()));return}
      if(a==='ages'){this.close();win.FamBar.settings();return}
      if(a==='edit'){this.close();
        if(HOME&&win.HubOpenEdit){win.HubOpenEdit();return}
        location.href=BASE+'index.html#settings';return}
    }
  }
};
win.Hub={show:function(){Hub.show()},theme:theme,apply:applyTheme,buttonHtml:function(){return Hub.btn()}};

/* ------------------------------ PLACE THE BUTTON ------------------------------ */
function place(){
  var s=doc.createElement('style');s.type='text/css';s.appendChild(doc.createTextNode(css));(doc.head||root).appendChild(s);
  applyTheme();
  if(doc.body.getAttribute('data-nohub')!==null)return;
  /* tapping any Settings button made here opens the panel */
  on(doc,'click',function(e){var b=up(e.target,'data-hubo',doc.body);if(b){e.preventDefault();Hub.show()}});
  fill();
  /* family.js redraws its bar now and then; keep the button in its slot */
  setInterval(fill,1500);
}
function fill(){
  var slot=$('fbslot'),top;
  if(slot&&!slot.firstChild){slot.innerHTML=Hub.btn();return}
  if(slot)return;
  if(HOME){
    top=doc.querySelector('#home .htop');if(top&&!top.querySelector('.hubb'))top.insertAdjacentHTML('beforeend',Hub.btn());
    top=$('ed');if(top&&!$('hubed')){top.insertAdjacentHTML('beforebegin','<button type="button" class="hb" id="hubed" data-hubo="1">&#9881; Colour and settings</button>')}
    return;
  }
  /* a page without the family bar (but not one that opted out): a small bar of its own */
  if(!$('fbar')&&!$('hubbar')&&doc.body.getAttribute('data-nofambar')===null){
    top=doc.createElement('div');top.id='hubbar';top.setAttribute('style','position:relative;z-index:60;text-align:right;padding:6px 10px 0');
    top.innerHTML=Hub.btn();doc.body.insertBefore(top,doc.body.firstChild);
  }
}
/* other tabs on this screen follow a new colour */
win.addEventListener('storage',function(e){if(e&&e.key===TK)applyTheme()});
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',place,false);else place();
})();
