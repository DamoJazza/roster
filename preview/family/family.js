/* =====================================================================
   FAMILY BAR and SKILL AGE (family edition copy of family.js).
   Grown-ups are whoever the family ticked as a grown-up in setup. PINs
   are only asked for when the family switched them on.

   1. FAMILY BAR: a small box at the top of the page. Tap it to see the
      family and Guest. Family members tap their name and their PIN (the
      same PINs as Who's here on the home page); Guest needs no PIN, picks
      how hard things should be, and is wiped when Guest signs out.
      Switching player reloads the page so games, pets and pictures load as
      that person's own.
   2. SKILL AGE: each player has a "playing like a 9-year-old" level for
      every game. It starts from their age (Dad sets ages; kids can't), goes
      up after a run of right answers or good results, and eases back
      quietly after a run of misses. Only going up is ever announced.
      Games ask Skill.level(game) or Skill.band(game, levels) for how hard
      to be, and tell Skill.result(game, right) how it went.

   Everything lives only on this screen: names and colours come from the
   home page ('family-who'), ages, PINs and settings stay in 'family-who',
   skill ages in 'family-skill@<person>'. None of it is in Copy backup, so
   none of it reaches the website.

   To remove: delete this file and the <script src="family.js"> line on
   each page. Pages only call Skill when it is there.
   ===================================================================== */
(function(){
'use strict';
var WHOK='family-who',NOWK='family-who-now',RK='family-roster-v2',MIN=10,SKK='family-skill';
var SDEF={up:3,down:3,show:1,anyone:8};   /* settings; every one can be changed under Ages and skill */
var LO=5,HI=18;                           /* skill ages run from 5 to 18 (18 shows as "a grown-up") */
var doc=document;
function $(id){return doc.getElementById(id)}
function now(){return new Date().getTime()}
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function clamp(n,a,b){return n<a?a:n>b?b:n}
function up(el,attr,stop){while(el&&el!==stop&&el.getAttribute){if(el.getAttribute(attr)!==null)return el;el=el.parentNode}return null}
function data(){var o=lsg(WHOK);if(!o||typeof o!=='object')o={};if(!o.pins)o.pins={};if(!o.ages)o.ages={};if(!o.people)o.people={};return o}
function keep(o){lss(WHOK,o)}
function sets(){var s=data().sk||{},o={},k;for(k in SDEF)o[k]=typeof s[k]==='number'?s[k]:SDEF[k];return o}
function people(){var p=data().people,out=[],k;for(k in p)if(p.hasOwnProperty(k))out.push({id:k,name:p[k].name,color:p[k].color||'#455a64'});return out}
function isGrown(id){var p=data().people[id];return !!(p&&p.grown)}
function current(){var o=lsg(NOWK);if(o&&o.id&&o.until>now())return o;return null}
function pinOf(id){var d=data();return d.pins[id]||''}

/* ------------------------------ SKILL ------------------------------ */
var Skill={
  titles:{},
  name:function(k,t){this.titles[k]=t},
  who:function(){
    var o=current(),d,p;
    if(!o)return {id:'',name:'Everyone',everyone:1};
    if(o.guest)return {id:'guest',name:'Guest',guest:1,color:o.color};
    d=data();p=d.people[o.id];
    return {id:o.id,name:o.name,color:o.color,grown:isGrown(o.id),age:d.ages[o.id]||0};
  },
  rec:function(){var w=this.who(),o;if(w.guest){o=current();return (o&&o.g)||{}}o=lsg(SKK+(w.id?'@'+w.id:''));return o&&typeof o==='object'?o:{}},
  put:function(r){var w=this.who(),o;if(w.guest){o=current();if(o){o.g=r;lss(NOWK,o)}return}lss(SKK+(w.id?'@'+w.id:''),r)},
  start:function(){
    var w=this.who(),o;
    if(w.guest){o=current();return clamp((o&&o.glv)||SDEF.anyone,LO,HI)}
    if(w.age)return clamp(w.age,LO,HI);
    if(w.grown)return HI;
    return clamp(sets().anyone,LO,HI);
  },
  level:function(k){var r=this.rec()[k];return r&&r.a?r.a:this.start()},
  /* the skill age as a level of a game with n levels: 5-6 is level 1, 15+ the top */
  band:function(k,n){return clamp(1+Math.floor((this.level(k)-LO)*n/10),1,n)},
  result:function(k,ok){
    var s=sets(),all=this.rec(),r=all[k]||{a:this.start(),s:0},was=r.a,ch=0;
    if(ok)r.s=r.s>0?r.s+1:1;else r.s=r.s<0?r.s-1:-1;
    if(r.s>=s.up){r.s=0;if(r.a<HI){r.a++;ch=1}}
    else if(r.s<=-s.down){r.s=0;if(r.a>LO){r.a--;ch=-1}}
    if(this.titles[k])r.t=this.titles[k];
    all[k]=r;this.put(all);
    if(ch>0&&s.show)this.cheer(r.a);
    return {up:ch>0,down:ch<0,a:r.a,was:was};
  },
  label:function(a){return a>=HI?'a grown-up':(a===8||a===11?'an ':'a ')+a+'-year-old'},
  badge:function(k){if(!sets().show)return '';return '<span class="fskb">Playing like '+this.label(this.level(k))+'</span>'},
  shown:function(){return !!sets().show},
  cheer:function(a){
    var w=this.who(),t=$('fskt');if(!t){t=doc.createElement('div');t.id='fskt';doc.body.appendChild(t)}
    t.innerHTML='<b>Level up!</b> '+(w.everyone?'You&#8217;re':esc(w.name)+' is')+' playing like '+this.label(a)+' now.';
    t.className='';void t.offsetWidth;t.className='on';clearTimeout(this.ct);this.ct=setTimeout(function(){t.className=''},3800);
  }
};
window.Skill=Skill;

/* ------------------------------ STYLE ------------------------------ */
var css='#fbar{position:relative;z-index:60;display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-pack:end;-webkit-justify-content:flex-end;justify-content:flex-end;padding:6px 10px 0;box-sizing:border-box}'
+'#fbar .fbt{display:inline-block;border:2px solid rgba(0,0,0,.14);background:rgba(255,255,255,.94);color:#1f2933;border-radius:999px;padding:10px 18px;min-height:48px;font-weight:800;font-size:18px;line-height:1.2;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.15);cursor:pointer}'
+'#fbar .fbt i{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:8px;vertical-align:-2px;border:2px solid #ffffff;box-shadow:0 0 0 1px rgba(0,0,0,.2)}'
+'#fbar .fbt b{margin-left:8px;font-weight:900;opacity:.6}'
+'#fbp{position:absolute;right:10px;top:100%;margin-top:6px;width:340px;max-width:92vw;background:#ffffff;color:#1f2933;border-radius:18px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);box-sizing:border-box;text-align:left}'
+'#fbp h3,#fpin h3{margin:0 0 8px;font-size:18px}#fbp p,#fpin p{margin:4px 0 8px;font-size:14px;color:#52606d}'
+'.fbn{display:inline-block;margin:4px;padding:10px 16px;border:0;border-radius:14px;color:#ffffff;font-weight:800;font-size:16px;line-height:1.2;font-family:inherit;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.2)}'
+'.fbn.gst{background:#52606d}.fbw{display:block;width:100%;margin:6px 0 0;padding:10px;border:2px solid #d9e2ec;background:#f5f7fa;color:#1f2933;border-radius:14px;font-weight:800;font-size:15px;line-height:1.2;font-family:inherit;cursor:pointer;text-align:center}'
+'.fbw.go{background:#2e7d32;border-color:#2e7d32;color:#ffffff}.fbw.warn{background:#fff3e0;border-color:#ef6c00;color:#e65100}'
+'.fbrow{display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;margin:6px 0;font-size:15px}.fbrow span{-webkit-box-flex:1;-webkit-flex:1;flex:1}'
+'.fbrow button{min-width:44px;height:40px;margin-left:6px;border:2px solid #d9e2ec;background:#f5f7fa;border-radius:12px;font-weight:900;font-size:18px;line-height:1;font-family:inherit;cursor:pointer}.fbrow em{font-style:normal;font-weight:900;min-width:64px;text-align:center}'
+'.fbsk{margin:6px 0;padding:8px 10px;border-radius:12px;background:#f5f7fa;font-size:14px}.fbsk b{display:block;font-size:15px}'
+'#fbov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:8900;background:rgba(0,0,0,.45);display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center}#fbov #fbp{position:relative;right:auto;top:auto;margin:0;max-height:90vh;overflow:auto}'
/* the home page hides everything but its own screen; these stay visible */
+'body.homing>#fbov,body.homing>#fpin,body.homing>#fskt{visibility:visible}'
+'#fpin{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9000;background:rgba(0,0,0,.55);display:-webkit-box;display:-webkit-flex;display:flex;-webkit-box-align:center;-webkit-align-items:center;align-items:center;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center}'
+'#fpin .fpb{background:#ffffff;border-radius:22px;padding:18px;width:320px;max-width:92vw;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.4)}'
+'#fpin .fpd{margin:6px 0;font-size:0}#fpin .fpd i{display:inline-block;width:16px;height:16px;margin:0 6px;border-radius:50%;border:3px solid #9aa5b1}#fpin .fpd i.on{background:#1f2933;border-color:#1f2933}'
+'#fpin .fpm{min-height:20px;font-size:14px;color:#c62828;font-weight:800}'
+'#fpin .fpk{display:-webkit-box;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-box-pack:center;-webkit-justify-content:center;justify-content:center}'
+'#fpin .fpk button{width:30%;margin:1.5%;height:58px;border:2px solid #d9e2ec;background:#f5f7fa;border-radius:14px;font-weight:900;font-size:24px;line-height:1;font-family:inherit;cursor:pointer}#fpin .fpk button.s{font-size:16px}'
+'.fskb{display:inline-block;padding:3px 10px;border-radius:999px;background:#fff8e1;color:#8d6e00;font-weight:900;font-size:13px;border:2px solid #ffe082;white-space:nowrap}'
+'#fskt{position:fixed;left:50%;bottom:30px;z-index:9100;max-width:90vw;padding:14px 22px;border-radius:18px;background:#2e7d32;color:#ffffff;font-weight:800;font-size:18px;box-shadow:0 8px 24px rgba(0,0,0,.3);opacity:0;-webkit-transform:translate(-50%,30px);transform:translate(-50%,30px);-webkit-transition:opacity .3s,-webkit-transform .3s;transition:opacity .3s,transform .3s;pointer-events:none}'
+'#fskt.on{opacity:1;-webkit-transform:translate(-50%,0);transform:translate(-50%,0)}#fskt b{color:#ffeb3b}'
/* the fridge (1080 x 1920): everything bigger */
+'html.fit #fbar{padding:12px 20px 0}html.fit #fbar .fbt{font-size:30px;padding:12px 28px;border-width:3px}html.fit #fbar .fbt i{width:26px;height:26px}'
+'html.fit #fbp{width:620px;right:20px;padding:26px;border-radius:28px}html.fit #fbp h3,html.fit #fpin h3{font-size:34px}html.fit #fbp p,html.fit #fpin p{font-size:26px}'
+'html.fit .fbn{font-size:30px;padding:20px 30px;margin:8px;border-radius:22px}html.fit .fbw{font-size:28px;padding:20px;border-radius:22px}'
+'html.fit .fbrow{font-size:28px;margin:12px 0}html.fit .fbrow button{min-width:80px;height:72px;font-size:34px;border-radius:18px}html.fit .fbrow em{min-width:110px}'
+'html.fit .fbsk{font-size:26px;padding:14px 18px}html.fit .fbsk b{font-size:28px}'
+'html.fit #fpin .fpb{width:600px;padding:32px;border-radius:32px}html.fit #fpin .fpd i{width:30px;height:30px;margin:0 12px}html.fit #fpin .fpm{font-size:26px;min-height:36px}'
+'html.fit #fpin .fpk button{height:110px;font-size:44px;border-radius:22px}html.fit #fpin .fpk button.s{font-size:30px}'
/* UI pass: calm motion when the device asks for it (WCAG 2.3.3), and a clear
   ring on whatever a keyboard or remote has reached (WCAG 2.4.7). Taps never
   show the ring. Old fridge browsers skip these rules safely. */
+'@media (prefers-reduced-motion:reduce){*,*:before,*:after{-webkit-animation-duration:.01ms!important;animation-duration:.01ms!important;-webkit-animation-iteration-count:1!important;animation-iteration-count:1!important;-webkit-transition-duration:.01ms!important;transition-duration:.01ms!important}}'
+':focus-visible{outline:4px solid #1565c0;outline-offset:3px}'
+'html.fit .fskb{font-size:24px;padding:6px 18px}html.fit #fskt{font-size:34px;padding:26px 40px;bottom:60px;border-radius:30px}';
function addCss(){var s=doc.createElement('style');s.type='text/css';if(s.styleSheet)s.styleSheet.cssText=css;else s.appendChild(doc.createTextNode(css));(doc.head||doc.getElementsByTagName('head')[0]).appendChild(s)}

/* ------------------------------ BAR ------------------------------ */
var Bar={
  open:false,view:'list',
  label:function(){
    var o=current();
    if(!o)return '<i style="background:#9aa5b1"></i>Who&#8217;s playing?<b>&#9662;</b>';
    return '<i style="background:'+esc(o.color||'#52606d')+'"></i>'+esc(o.guest?'Guest':o.name)+' is playing<b>&#9662;</b>';
  },
  paint:function(){
    var b=$('fbar'),v;
    if(b){var h='<button type="button" class="fbt" data-fb="tog">'+this.label()+'</button>';if(this.open)h+='<div id="fbp">'+this.panel()+'</div>';b.innerHTML=h;return}
    /* no bar (the home page): the panel shows in the middle of the screen */
    v=$('fbov');
    if(!this.open){if(v)v.parentNode.removeChild(v);return}
    if(!v){v=doc.createElement('div');v.id='fbov';doc.body.appendChild(v);v.onclick=function(e){if(e.target===v){Bar.open=false;Bar.paint();return}Bar.click(e,v)}}
    v.innerHTML='<div id="fbp">'+this.panel()+'</div>';
  },
  panel:function(){
    var o=current(),ps=people(),h='',i,w;
    if(this.view==='guest')return this.guestPick();
    if(this.view==='board')return this.board();
    if(this.view==='sets')return this.settings();
    if(o){w=Skill.who();h+='<h3>'+esc(w.name)+' is playing</h3><button type="button" class="fbw" data-fb="out">Sign out</button>';
      if(w.grown)h+='<button type="button" class="fbw" data-fb="sets">Ages and skill settings</button>';
      h+='<p style="margin-top:12px">Someone else?</p>'}
    else h+='<h3>Who&#8217;s playing?</h3><p>Tap your name, then your PIN.</p>';
    if(!ps.length)h+='<p>Open the home page once so the family shows here.</p>';
    for(i=0;i<ps.length;i++)if(!o||o.id!==ps[i].id)h+='<button type="button" class="fbn" data-fp="'+esc(ps[i].id)+'" style="background:'+esc(ps[i].color)+'">'+esc(ps[i].name)+'</button>';
    if(!o||!o.guest)h+='<button type="button" class="fbn gst" data-fb="guest">Guest</button>';
    h+='<button type="button" class="fbw" data-fb="board">Skill board</button><button type="button" class="fbw" data-fb="x">Close</button>';
    return h;
  },
  guestPick:function(){
    var h='<h3>Hi, Guest!</h3><p>How hard should things be? You can play like:</p>',A=[6,8,10,12,14,18],i;
    for(i=0;i<A.length;i++)h+='<button type="button" class="fbn gst" data-fg="'+A[i]+'">'+(A[i]>=HI?'A grown-up':(A[i]===8||A[i]===11?'An ':'A ')+A[i]+'-year-old')+'</button>';
    return h+'<p>Guests don&#8217;t keep anything after signing out.</p><button type="button" class="fbw" data-fb="list">Back</button>';
  },
  board:function(){
    var ps=people(),h='<h3>Skill board</h3><p>Who&#8217;s playing like what age, game by game.</p>',i,r,k,n=0,line;
    for(i=0;i<ps.length;i++){r=lsg(SKK+'@'+ps[i].id);if(!r)continue;line='';
      for(k in r)if(r.hasOwnProperty(k)&&r[k].a)line+=(line?', ':'')+esc(r[k].t||k)+': '+(r[k].a>=HI?'grown-up':r[k].a);
      if(line){n++;h+='<div class="fbsk"><b style="color:'+esc(ps[i].color)+'">'+esc(ps[i].name)+'</b>'+line+'</div>'}}
    if(!n)h+='<p>Nobody has a skill age yet. Sign in and play a game to start one.</p>';
    return h+'<button type="button" class="fbw" data-fb="list">Back</button>';
  },
  settings:function(){
    var d=data(),s=sets(),ps=people(),h='<h3>Ages and skill</h3><p>Only grown-ups see this. Ages stay on this screen.</p>',i,a;
    for(i=0;i<ps.length;i++){a=d.ages[ps[i].id];
      h+='<div class="fbrow"><span>'+esc(ps[i].name)+'</span><button type="button" data-fa="'+esc(ps[i].id)+'" data-d="-1">&#8722;</button><em>'+(a?a:'not set')+'</em><button type="button" data-fa="'+esc(ps[i].id)+'" data-d="1">+</button></div>'}
    h+='<p style="margin-top:12px">Skill age</p>'
      +this.row('Right in a row to go up','up',s.up)+this.row('Misses in a row to ease back','down',s.down)+this.row('Start age when nobody signs in','anyone',s.anyone)
      +'<div class="fbrow"><span>Show &#8220;playing like&#8221;</span><button type="button" data-fs="show" style="min-width:90px">'+(s.show?'On':'Off')+'</button></div>'
      +'<button type="button" class="fbw warn" data-fb="reset">Start everyone&#8217;s skill ages again</button>'
      +'<button type="button" class="fbw" data-fb="list">Back</button>';
    return h;
  },
  row:function(t,k,v){return '<div class="fbrow"><span>'+t+'</span><button type="button" data-fk="'+k+'" data-d="-1">&#8722;</button><em>'+v+'</em><button type="button" data-fk="'+k+'" data-d="1">+</button></div>'},
  click:function(e,bar){
    var me=this,b,a,d,s,o,k,v;bar=bar||$('fbar');
    if((b=up(e.target,'data-fb',bar))){a=b.getAttribute('data-fb');
      if(a==='tog'){me.open=!me.open;me.view='list';me.paint();return}
      if(a==='x'){me.open=false;me.paint();return}
      if(a==='list'||a==='board'||a==='sets'){me.view=a;me.paint();return}
      if(a==='guest'){me.view='guest';me.paint();return}
      if(a==='out'){signOut();return}
      if(a==='reset'){if(!b.getAttribute('data-sure')){b.setAttribute('data-sure','1');b.innerHTML='Tap again to start them again';return}
        var ps=people(),i;for(i=0;i<ps.length;i++)try{localStorage.removeItem(SKK+'@'+ps[i].id)}catch(x){}try{localStorage.removeItem(SKK)}catch(x){}
        b.innerHTML='Done. Everyone starts from their age again.';return}
      return}
    if((b=up(e.target,'data-fp',bar))){var dd=data(),pp=dd.people[b.getAttribute('data-fp')];if(!dd.usePins&&pp){signIn({id:b.getAttribute('data-fp'),name:pp.name,color:pp.color});return}Pin.ask(b.getAttribute('data-fp'));return}
    if((b=up(e.target,'data-fg',bar))){signIn({id:'guest',name:'Guest',guest:1,color:'#52606d',glv:+b.getAttribute('data-fg')});return}
    if(!Skill.who().grown)return;   /* only a grown-up can change ages and settings */
    if((b=up(e.target,'data-fa',bar))){d=data();k=b.getAttribute('data-fa');v=d.ages[k]||0;
      v=v?v+(+b.getAttribute('data-d')):(+b.getAttribute('data-d')>0?8:0);if(v<4)v=0;if(v>99)v=99;
      if(v)d.ages[k]=v;else delete d.ages[k];keep(d);me.paint();return}
    if((b=up(e.target,'data-fk',bar))){d=data();s=sets();k=b.getAttribute('data-fk');
      v=s[k]+(+b.getAttribute('data-d'));s[k]=k==='anyone'?clamp(v,LO,HI):clamp(v,1,10);d.sk=s;keep(d);me.paint();return}
    if((b=up(e.target,'data-fs',bar))){d=data();s=sets();s.show=s.show?0:1;d.sk=s;keep(d);me.paint();return}
  }
};
function signIn(o){o.until=now()+MIN*60000;lss(NOWK,o);location.reload()}
function wipeGuest(){var i,k,gone=[],all=localStorage.feKeys?localStorage.feKeys():[];try{for(i=0;i<all.length;i++){k=all[i];if(k&&/@guest$/.test(k))gone.push(k)}for(i=0;i<gone.length;i++)localStorage.removeItem(gone[i])}catch(e){}}
function signOut(){var o=current();if(o&&o.guest)wipeGuest();try{localStorage.removeItem(NOWK)}catch(e){}location.reload()}

/* ------------------------------ PIN PAD ------------------------------ */
var Pin={
  id:'',v:'',first:'',mode:'',msg:'',tries:0,wait:0,
  ask:function(id){this.id=id;this.v='';this.first='';this.msg='';this.mode=pinOf(id)?'pin':'new';this.draw()},
  close:function(){var p=$('fpin');if(p)p.parentNode.removeChild(p)},
  draw:function(){
    var p=data().people[this.id],box=$('fpin'),K=['1','2','3','4','5','6','7','8','9','Clear','0','Cancel'],h,i,n;
    if(!p)return;
    if(!box){box=doc.createElement('div');box.id='fpin';doc.body.appendChild(box);
      box.onclick=function(e){if(e.target===box){Pin.close();return}var b=up(e.target,'data-k',box);if(b)Pin.key(b.getAttribute('data-k'))}}
    h='<div class="fpb"><h3>Hi, '+esc(p.name)+'!</h3><p>'+(this.mode==='pin'?'Tap your PIN.':this.first?'Tap the same four numbers again.':'Choose your own secret PIN: four numbers.')+'</p><div class="fpd">';
    n=Math.max(4,this.v.length);for(i=0;i<n;i++)h+='<i'+(i<this.v.length?' class="on"':'')+'></i>';
    h+='</div><div class="fpm">'+(this.msg||'')+'</div><div class="fpk">';
    for(i=0;i<K.length;i++)h+='<button type="button" data-k="'+K[i]+'"'+(K[i].length>1?' class="s"':'')+'>'+K[i]+'</button>';
    box.innerHTML=h+'</div></div>';
  },
  key:function(k){
    var me=this,want,p=data().people[me.id],o;
    if(k==='Cancel'){me.close();return}
    if(k==='Clear'){me.v='';me.msg='';me.draw();return}
    if(me.mode==='pin'){
      if(now()<me.wait){me.msg='Too many tries. Wait a moment.';me.draw();return}
      want=pinOf(me.id);if(me.v.length<8)me.v+=k;
      if(me.v===want){me.tries=0;me.close();signIn({id:me.id,name:p.name,color:p.color});return}
      if(me.v.length>=Math.max(4,want.length)){me.v='';me.tries++;
        if(me.tries>=3){me.tries=0;me.wait=now()+30000;me.msg='Too many tries. Wait 30 seconds.'}else me.msg='That&#8217;s not it. Try again.'}
      else me.msg='';
      me.draw();return}
    me.v+=k;me.msg='';if(me.v.length<4){me.draw();return}
    if(!me.first){me.first=me.v;me.v='';me.draw();return}
    if(me.v!==me.first){me.first='';me.v='';me.msg='Those didn&#8217;t match. Start again.';me.draw();return}
    o=data();o.pins[me.id]=me.first;keep(o);me.close();signIn({id:me.id,name:p.name,color:p.color});
  }
};

/* the home page has its own Who's here strip; it borrows these */
function show(v){Bar.open=true;Bar.view=v;Bar.paint()}
/* EVENT MODE helper: every grown-up PIN on this screen (the family edition adds its Settings PIN as gpin) */
function grownPins(){var d=data(),k,a=[],v,pp;for(k in d.people)if(d.people.hasOwnProperty(k)){pp=d.people[k];if(isGrown(pp.name)||pp.grown){v=pinOf(k);if(v)a.push(String(v))}}if(d.gpin)a.push(String(d.gpin));return a}
window.FamBar={grownPins:grownPins,pick:function(id){var dd=data(),pp=dd.people[id];if(!pp)return;if(!dd.usePins){signIn({id:id,name:pp.name,color:pp.color});return}Pin.ask(id)},current:current,guest:function(){show('guest')},board:function(){show('board')},settings:function(){show('sets')},signOut:signOut,wipeGuest:wipeGuest};

function init(){
  addCss();
  /* a page can opt out (We're eating); the home page uses its own Who's here strip */
  if(doc.body.getAttribute('data-nofambar')!==null||$('who'))return;
  var b=doc.createElement('div');b.id='fbar';doc.body.insertBefore(b,doc.body.firstChild);
  b.onclick=function(e){Bar.click(e,b)};
  Bar.paint();
  /* using the screen keeps you signed in, as on the home page */
  var last=0;function poke(){var n=now(),o;if(n-last<20000)return;last=n;o=current();if(o){o.until=n+MIN*60000;lss(NOWK,o)}}
  var ev=['touchstart','mousedown','keydown'],i;for(i=0;i<ev.length;i++)doc.addEventListener(ev[i],poke,true);
  setInterval(function(){if(!Bar.open)Bar.paint()},30000);
}
if(doc.body)init();else doc.addEventListener('DOMContentLoaded',init,false);
})();
