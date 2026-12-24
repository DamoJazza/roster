/* =====================================================================
   MISSIONS AND MARKS (marks.js): money for growing, not for winning.

   A grown-up opens "Missions and marks" in the Family bank with their own
   PIN. For each kid: their mission in a few words, a mark for each of six
   old, well-tested traits, a line from the grown-up, and the money. The
   page suggests an amount (the same start for everyone, plus so much a
   step) and the grown-up can change it. "Wrap it" puts the money in the
   bank as an ordinary wrapped present, so the Christmas lock, the log and
   the Christmas morning show all work the way they already did.
   When the kid opens it, they see their mission, the trait that shone,
   the next challenge and the line, then their present.

   Marks measure each kid against where THEY started, never each other.
   The kid never sees their marks, only what shone and what to try next.

   THE TRAITS are the four cardinal virtues (Plato, Aristotle, the Stoics,
   the Church) plus kindness and perseverance. Words: Aristotle, Ethics
   II.1 (tr. Ross); Proverbs 4:7, 16:32 and 24:16 and Ephesians 4:32 (King
   James); Confucius, Analects 15 (tr. Legge). All in the public domain.

   PRIVATE: everything typed here stays on this screen, in 'family-marks'.
   It is not in Copy backup, not in the bank's log and never on the public
   website. The log only says a present was added.

   Loaded by wallet.html (set-up and opening) and Home (opening).
   Used by: the "marks" lines in wallet.html, and the MARKS line in
   xmas.js. To remove: delete this file and its two script lines; those
   lines check that it is there before using it.
   Self-contained ES5. Taps only.
   ===================================================================== */
(function(){
'use strict';
var KEY='family-marks',doc=document;
var TR=[
 {k:'courage',n:'Courage',c:'#c62828',d:'Did the hard thing, or asked for help with it',
  s:'You faced hard things, or asked for help with them. That is what courage is.',
  g:'Pick one thing you have been putting off because it is hard, and do it this week. Asking for help counts.',
  q:'We become just by doing just acts, temperate by doing temperate acts, brave by doing brave acts.',b:'Aristotle'},
 {k:'control',n:'Self-control',c:'#1565c0',d:'Stopped, waited, kept their temper',
  s:'You stopped, waited or kept your cool when it would have been easier not to.',
  g:'When you feel yourself heating up, stop and take three slow breaths before you say or do anything.',
  q:'He that is slow to anger is better than the mighty.',b:'Proverbs 16:32'},
 {k:'fair',n:'Fairness',c:'#2e7d32',d:'Did their share, did right by others',
  s:'You did your share and did right by other people, even when nobody was checking.',
  g:'Do your share before anyone has to ask. If something is not fair on someone, help to put it right.',
  q:'What you do not want done to yourself, do not do to others.',b:'Confucius'},
 {k:'wisdom',n:'Wisdom',c:'#6a1b9a',d:'Thought first, told the truth, learned from a mistake',
  s:'You thought first, told the truth, or learned from a mistake. That is how people get wise.',
  g:'Before a big choice, stop and think about what happens next. If you get it wrong, say so and learn from it.',
  q:'Wisdom is the principal thing; therefore get wisdom.',b:'Proverbs 4:7'},
 {k:'kind',n:'Kindness',c:'#ad1457',d:'Looked after someone',
  s:'You looked after someone who needed it. People remember that for a long time.',
  g:'Do one kind thing a day without being asked, and without telling anyone about it.',
  q:'Be ye kind one to another.',b:'Ephesians 4:32'},
 {k:'keep',n:'Perseverance',c:'#a84300',d:'Kept going when it was hard',
  s:'You kept going when it was hard. That is the trait that builds all the others.',
  g:'When something gets hard, give it ten more minutes before you stop. Then come back to it tomorrow.',
  q:'A just man falleth seven times, and riseth up again.',b:'Proverbs 24:16'}
];
var LV=['Not marked','Started','Growing','Strong'];

/* ------------------------------ HELPERS ------------------------------ */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function up(el,attr,stop){while(el&&el!==stop&&el.nodeType===1){if(el.getAttribute(attr)!==null)return el;el=el.parentNode}return null}
function trim(s){return String(s||'').replace(/\s+/g,' ').replace(/^ | $/g,'')}
function now(){return new Date().getTime()}
function tr(k){for(var i=0;i<TR.length;i++)if(TR[i].k===k)return TR[i];return null}
function money(d){return '$'+d}

/* ------------------------------- DATA -------------------------------- */
/* {set:{start,step}, draft:{p3:{...}}, gifts:{presentId:{...}}}; money here is
   whole dollars, because the Christmas show pours whole-dollar coins */
function load(){var o;try{o=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}if(!o||typeof o!=='object')o={};
  if(!o.set)o.set={};if(!o.draft)o.draft={};if(!o.gifts)o.gifts={};return o}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
function draft(o,k){var d=o.draft[k];if(!d)d=o.draft[k]={};if(!d.lv)d.lv={};return d}
function steps(d){var n=0,i;for(i=0;i<TR.length;i++)n+=d.lv[TR[i].k]||0;return n}
function count(d){var n=0,i;for(i=0;i<TR.length;i++)if(d.lv[TR[i].k])n++;return n}
function suggest(o,d){return (o.set.start||0)+(o.set.step||0)*steps(d)}
function amount(o,d){return typeof d.amt==='number'?d.amt:suggest(o,d)}
/* what shone: the highest mark. What's next: the lowest mark that isn't the
   one that shone. A grown-up can pick either by hand. */
function shone(d){var i,b=null,v=0;if(d.hi&&tr(d.hi))return d.hi;for(i=0;i<TR.length;i++)if((d.lv[TR[i].k]||0)>v&&TR[i].k!==d.nx){v=d.lv[TR[i].k];b=TR[i].k}return b}
function next(d){var i,b=null,v=9,h=shone(d),x;if(d.nx&&tr(d.nx))return d.nx;
  for(i=0;i<TR.length;i++){x=d.lv[TR[i].k]||0;if(x&&x<v&&TR[i].k!==h){v=x;b=TR[i].k}}
  if(!b&&h)for(i=0;i<TR.length;i++)if(TR[i].k!==h){b=TR[i].k;break}
  return b}
function record(d,by){return {m:trim(d.m),hi:shone(d)||'',nx:next(d)||'',line:trim(d.line),by:by}}
/* this kid's present from here that is still wrapped (null if none) */
function wrapped(o,k){var g=C.W.state().gifts,i;for(i=g.length-1;i>=0;i--)if(g[i].kid===k&&!g[i].open&&o.gifts[g[i].id])return g[i];return null}
/* other wrapped credit already waiting for this kid, in cents */
function other(o,k){var g=C.W.state().gifts,i,n=0;for(i=0;i<g.length;i++)if(g[i].kid===k&&!g[i].open&&!o.gifts[g[i].id])n+=g[i].amt;return n}

/* ------------------------------- LOOK -------------------------------- */
var CSS=''
+'.mkr{border-top:2px solid #e3ecea;padding:12px 0 10px}.mkr b.t{font-size:25px;font-weight:900}.mkr small{display:block;font-size:18px;color:#4b5664;margin:2px 0 6px}'
+'.mkh{font-size:20px;color:#4b5664;margin:4px 0 6px}'
+'.mkbox{background:#fff8e1;border-radius:16px;padding:12px 16px;font-size:20px;line-height:1.35;margin:12px 0}'
+'.mkr2{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;border-top:2px solid #e3ecea;padding:12px 0}.mkr2 .tx{-webkit-flex:1;flex:1;font-size:22px;line-height:1.35}.mkr2 .tx small{display:block;font-size:18px;color:#4b5664}'
+'#mkshow{position:fixed;left:0;top:0;right:0;bottom:0;z-index:9100;overflow:auto;text-align:center;color:#ffffff;font-family:"SamsungOne","Samsung Sans",Roboto,"Helvetica Neue",Arial,sans-serif;background:#0b1b33;background:-webkit-linear-gradient(top,#071226 0%,#123a63 55%,#1f5f45 100%);background:linear-gradient(to bottom,#071226 0%,#123a63 55%,#1f5f45 100%);visibility:visible}'
+'body.homing>#mkshow,body.resting>#mkshow{visibility:visible!important}'
+'#mkshow *{box-sizing:border-box}'
+'#mkshow .in{margin:0 auto;width:92%;-webkit-animation:mkin .6s ease-out both;animation:mkin .6s ease-out both}'
+'@-webkit-keyframes mkin{from{opacity:0;-webkit-transform:translateY(40px)}to{opacity:1;-webkit-transform:none}}@keyframes mkin{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}'
+'#mkshow .pn{background:#fffdf5;color:#1d2633;border-radius:.8em;border-top:.35em solid #ffd54f;padding:1em .8em 1.1em;box-shadow:0 .5em 1.4em rgba(0,0,0,.45)}'
+'#mkshow .k{font-size:.62em;font-weight:800;color:#4b5664}'
+'#mkshow .big{font-size:1.75em;font-weight:900;line-height:1.1;margin:.2em 0 .35em;word-wrap:break-word}'
+'#mkshow .p{font-size:.92em;font-weight:700;line-height:1.35;margin:0 0 .5em;word-wrap:break-word}'
+'#mkshow .q{font-size:.68em;font-weight:700;line-height:1.35;color:#3d4856;border-top:.08em solid #d9d3bd;padding-top:.6em;margin-top:.8em}'
+'#mkshow .ms{font-size:.72em;font-weight:800;margin:0 0 .8em;color:#ffe082;word-wrap:break-word}'
+'#mkshow button{display:inline-block;margin:1em 0 0;border:0;border-radius:2em;padding:.55em 1.2em;min-height:64px;font-size:.92em;font-weight:900;font-family:inherit;background:#ffd54f;color:#1d2633;box-shadow:0 .15em 0 #b8860b;cursor:pointer}'
+'#mkshow button:active{-webkit-transform:scale(.96);transform:scale(.96)}';
function css(){if(doc.getElementById('mkcss'))return;var s=doc.createElement('style');s.id='mkcss';s.appendChild(doc.createTextNode(CSS));(doc.head||doc.documentElement).appendChild(s)}

/* =====================================================================
   SET-UP (the Family bank page, behind a grown-up's own PIN)
   C = what the page lends us: {W, T, el, show(), leave(), toast(html)}
   ===================================================================== */
var C=null,BY='',KID='',MSG='',wired=false;
function open(c){
  C=c;css();
  C.T.askPin(C.W.GROWN,'Missions and marks',function(pid){
    BY=pid;KID='';MSG='';
    /* the first time: each kid's total becomes their own business (changeable at the bottom of the page) */
    var o=load();if(!o.set.own1){o.set.own1=1;if(save(o))setOwn(1)}
    if(!wired){wired=true;C.el.addEventListener('click',tap,false);C.el.addEventListener('input',typed,false)}
    paint();C.show();
  });
}
function setOwn(v){C.W.setSet('own',v);C.W.add({a:'set',txt:'Each kid’s total kept to themselves: '+(v?'Yes':'No')},[BY])}
function leave(){BY='';KID='';C.el.innerHTML='';C.leave()}
function nm(k){return esc(C.W.nm(k))}
function poss(k){return nm(k)+'&#8217;s'}
function by(){return nm(BY)}
function tag(k){return '<span class="who" style="background:'+esc(C.W.person(k).color)+'">'+nm(k)+'</span>'}
function opt(attr,v,on,txt){return '<button type="button" class="opt'+(on?' sel':'')+'" data-'+attr+'="'+v+'">'+txt+'</button>'}
function stepper(id,v,by){var h='<div class="stp">',i;for(i=by.length-1;i>=0;i--)h+='<button type="button" class="opt" data-m-n="'+id+'" data-by="'+(-by[i])+'">&#8722;'+by[i]+'</button>';
  for(i=0;i<by.length;i++)h+='<button type="button" class="opt" data-m-n="'+id+'" data-by="'+by[i]+'">+'+by[i]+'</button>';return h+'</div>'}
function when(g){var o=C.W.giftLocked?C.W.giftLocked(g):0;return o?C.W.opensWords(o):'can be opened now'}

function paint(){KID?paintKid():paintAll()}
function paintAll(){
  var o=load(),ks=C.W.KIDS,h,i,k,d,g,ot,own=C.W.sets().own;
  h='<div class="card"><h2>Missions and marks</h2><p class="mkh">For grown-ups only. Each kid is marked against where they started, never against each other. The kids don&#8217;t see the marks, just what shone and what to try next.</p>'
   +'<div class="fl">1. The same starting amount for every kid</div><div class="big">'+(o.set.start?money(o.set.start):'Not set')+'</div>'+stepper('start',0,[1,5,10])
   +'<div class="fl">2. How much each step adds</div><p class="mkh">Started is 1 step, Growing is 2 and Strong is 3. There are six traits, so 18 steps at most.</p><div class="big">'+(o.set.step?money(o.set.step):'Not set')+'</div>'+stepper('step',0,[1,5])
   +(o.set.start||o.set.step?'<p class="mkh">So a kid gets between <b>'+money(o.set.start||0)+'</b> and <b>'+money((o.set.start||0)+18*(o.set.step||0))+'</b>. You can change any one of them by hand.</p>':'')
   +'<div class="fl">3. Mark and wrap each kid&#8217;s</div>';
  for(i=0;i<ks.length;i++){k=ks[i];d=draft(o,k);g=wrapped(o,k);ot=other(o,k);
    h+='<div class="mkr2"><div class="tx">'+tag(k)+' '+(g?'<b>'+C.W.money(g.amt)+' wrapped</b><small>It '+when(g)+'.</small>':'<b>'+(amount(o,d)?money(amount(o,d)):'')+'</b><small>'+count(d)+' of 6 marked, not wrapped yet</small>')
      +(ot?'<small>Already waiting from before: '+C.W.money(ot)+'. This adds to it.</small>':'')+'</div>'
      +'<button type="button" class="btn go" data-m-kid="'+k+'">'+(g?'See or change '+poss(k):'Mark '+nm(k))+'</button></div>'}
  h+='<div class="fl">Keep each kid&#8217;s total to themselves?</div><p class="mkh">Yes means a kid&#8217;s total shows only when they, or a grown-up, are signed in on Home.</p>'+opt('m-own','1',own,'Yes')+opt('m-own','0',!own,'No, show everyone&#8217;s')
   +'<div class="msg">'+MSG+'</div><button type="button" class="btn" data-m-leave="1">Done</button></div>';
  C.el.innerHTML=h;MSG='';
}
function chips(attr,sel){var h='',i;for(i=0;i<TR.length;i++)h+=opt(attr,TR[i].k,sel===TR[i].k,TR[i].n);return h}
function paintKid(){
  var o=load(),k=KID,d=draft(o,k),g=wrapped(o,k),h,i,j,t,a=amount(o,d),sg=suggest(o,d);
  h='<div class="card"><button type="button" class="btn" data-m-all="1">&#8592; All three</button><h2>'+tag(k)+' mission and marks</h2>';
  if(g)h+='<div class="mkbox"><b>'+C.W.money(g.amt)+' is wrapped</b> for '+nm(k)+'. It '+when(g)+'. If you change anything below, tap &#8220;Wrap it again&#8221; at the bottom.<br><button type="button" class="btn no" data-m-undo="1">Unwrap it and take it back</button></div>';
  h+='<div class="fl">'+poss(k)+' own mission, in a few words</div><input class="inp" id="mkm" maxlength="60" autocomplete="off" aria-label="'+poss(k)+' mission" placeholder="What they have been working on">'
   +'<div class="fl">How far they&#8217;ve come from their own start</div>';
  for(i=0;i<TR.length;i++){t=TR[i];h+='<div class="mkr"><b class="t" style="color:'+t.c+'">'+t.n+'</b><small>'+t.d+'</small>';
    for(j=1;j<LV.length;j++)h+='<button type="button" class="opt'+(d.lv[t.k]===j?' sel':'')+'" data-m-lv="'+j+'" data-t="'+t.k+'">'+LV[j]+'</button>';
    h+='</div>'}
  h+='<p class="mkh">Tap a mark again to clear it.</p>'
   +'<div class="fl">What shone most</div>'+chips('m-hi',shone(d))
   +'<div class="fl">What to work on next</div>'+chips('m-nx',next(d))
   +'<p class="mkh">I pick these from your marks. Tap another to change one.</p>'
   +'<div class="fl">A line from '+by()+' (you can leave it empty)</div><input class="inp" id="mkl" maxlength="140" autocomplete="off" aria-label="A line from '+by()+'" placeholder="Something you saw them do">'
   +'<div class="fl">The money</div><div class="big">'+(a?money(a):'$0')+'</div>'+stepper('amt',0,[1,5,10])
   +(typeof d.amt==='number'&&d.amt!==sg?'<div class="stp"><button type="button" class="opt" data-m-sug="1">Use the suggested '+money(sg)+'</button></div>':'<p class="mkh" style="text-align:center">'+(sg?'Suggested: '+money(o.set.start||0)+' to start, plus '+steps(d)+' '+(steps(d)===1?'step':'steps')+' at '+money(o.set.step||0)+'.':'Set the starting amount under All three, or tap an amount here.')+'</p>')
   +'<div class="msg" id="mkmsg">'+MSG+'</div>'
   +'<button type="button" class="btn ok2" data-m-see="1">See what '+nm(k)+' will see</button>'
   +'<button type="button" class="btn go ok2" data-m-wrap="1">'+(g?'Wrap it again: ':'Wrap ')+(a?money(a):'it')+' for '+nm(k)+'</button>'
   +'<button type="button" class="btn" data-m-all="1">&#8592; All three</button></div>';
  C.el.innerHTML=h;MSG='';
  doc.getElementById('mkm').value=d.m||'';doc.getElementById('mkl').value=d.line||'';
}
function typed(e){var id=e.target.id,o,d;if(!KID||(id!=='mkm'&&id!=='mkl'))return;o=load();d=draft(o,KID);d[id==='mkm'?'m':'line']=e.target.value;save(o)}
function tap(e){
  if(!BY)return;
  var el=C.el,b,o=load(),d,v,g,x,a;
  if(up(e.target,'data-m-leave',el))return leave();
  if((b=up(e.target,'data-m-kid',el))){KID=b.getAttribute('data-m-kid');paint();window.scrollTo(0,0);return}
  if(up(e.target,'data-m-all',el)){KID='';paint();window.scrollTo(0,0);return}
  if((b=up(e.target,'data-m-own',el))){v=+b.getAttribute('data-m-own');setOwn(v);return paint()}
  if((b=up(e.target,'data-m-n',el))){v=b.getAttribute('data-m-n');x=+b.getAttribute('data-by');
    if(v==='amt'){if(!KID)return;d=draft(o,KID);d.amt=Math.max(0,Math.min(1000,amount(o,d)+x))}
    else o.set[v]=Math.max(0,Math.min(v==='step'?50:1000,(o.set[v]||0)+x));
    save(o);return paint()}
  if(!KID)return;d=draft(o,KID);
  if((b=up(e.target,'data-m-lv',el))){v=+b.getAttribute('data-m-lv');x=b.getAttribute('data-t');d.lv[x]=d.lv[x]===v?0:v;save(o);return paint()}
  if((b=up(e.target,'data-m-hi',el))){v=b.getAttribute('data-m-hi');if(next(d)===v)d.nx='';d.hi=v;save(o);return paint()}
  if((b=up(e.target,'data-m-nx',el))){v=b.getAttribute('data-m-nx');if(shone(d)===v)d.hi='';d.nx=v;save(o);return paint()}
  if(up(e.target,'data-m-sug',el)){delete d.amt;save(o);return paint()}
  if(up(e.target,'data-m-see',el))return see(o,d);
  if(up(e.target,'data-m-undo',el)){g=wrapped(o,KID);if(g){C.W.add({a:'void',ref:g.id,why:'Taken back to change it'},[BY]);delete o.gifts[g.id];save(o);C.toast(poss(KID)+' present is taken back. Nothing is wrapped for them from here now.')}return paint()}
  if(up(e.target,'data-m-wrap',el)){
    a=amount(o,d);if(!a){MSG='Pick an amount first.';return paint()}
    g=wrapped(o,KID);
    /* the new present goes in first, then the old one comes out, so nothing is ever lost */
    x=C.W.add({a:'load',kid:KID,amt:a*100,note:'With love from '+C.W.nm(BY),wrap:1},[BY]);
    if(!x){MSG='That didn&#8217;t save, so nothing was wrapped. Please try again.';return paint()}
    o.gifts[x.id]=record(d,BY);
    if(!save(o)){C.W.add({a:'void',ref:x.id,why:'It didn’t save'},[BY]);MSG='That didn&#8217;t save, so nothing was wrapped. Please try again.';return paint()}
    if(g){C.W.add({a:'void',ref:g.id,why:'Wrapped again'},[BY]);delete o.gifts[g.id];save(o)}
    v=KID;KID='';g=wrapped(o,v);
    C.toast(money(a)+' is wrapped for '+nm(v)+'.'+(g?' It '+when(g)+'.':''));
    paint();window.scrollTo(0,0);
  }
}
/* the whole thing the way the kid gets it; opens and logs nothing */
function see(o,d){
  var r=record(d,BY),k=KID,a=amount(o,d),h=doc.getElementById('mkm');if(h&&h.blur)h.blur();
  function done(){if(BY){KID=k;paint()}}
  if(window.Xmas&&Xmas.play)Xmas.play({kid:k,test:1,gifts:[{id:'try',amt:a*100,note:'With love from '+C.W.nm(BY),mk:r}],done:done});
  else cards(k,r,done);
}

/* =====================================================================
   WHAT THE KID SEES, before their present: what shone, what's next, and
   the line. go() opens the present. Anything missing is left out, and
   if anything goes wrong the present still opens.
   ===================================================================== */
function find(gifts){var o=load(),i,r=null;for(i=0;i<gifts.length;i++)r=gifts[i].mk||o.gifts[gifts[i].id]||r;return r}
/* returns true if it took over (go() is then called at the end) */
function show(kid,gifts,go){
  var r=null;try{r=find(gifts||[]);if(!r)return false;return cards(kid,r,go)}catch(e){stop();return false}
}
function stop(){var x=doc.getElementById('mkshow');if(x&&x.parentNode)x.parentNode.removeChild(x)}
function cards(kid,r,go){
  css();stop();
  var W=window.Wallet,name=esc(W?W.nm(kid):''),from=esc(W&&r.by?W.nm(r.by):'the grown-ups'),hi=tr(r.hi),nx=tr(r.nx),P=[],i=0,at=0,root=doc.createElement('div'),
    ms=r.m?'<p class="ms">Your mission: '+esc(r.m)+'</p>':'',gone=false;
  function pn(c,h){return '<div class="pn" style="border-top-color:'+c+'">'+h+'</div>'}
  function q(t){return '<div class="q">&#8220;'+t.q+'&#8221;<br>'+t.b+'</div>'}
  if(hi)P.push([ms+pn(hi.c,'<div class="k">What shone in you, '+name+'</div><div class="big" style="color:'+hi.c+'">'+hi.n+'</div><p class="p">'+hi.s+'</p>'+q(hi)),'What&#8217;s next?']);
  if(nx)P.push([ms+pn(nx.c,'<div class="k">Your next challenge</div><div class="big" style="color:'+nx.c+'">'+nx.n+'</div><p class="p">'+nx.g+'</p>'+q(nx)),'I&#8217;m up for it']);
  else P.push([ms+pn('#00695c','<div class="k">A challenge for you, '+name+'</div><div class="big" style="color:#00695c">Pick one to get stronger at</div><p class="p">Courage, self-control, fairness, wisdom, kindness or perseverance. Everyone has some of each, and nobody is finished.</p>'),'I&#8217;ll pick one']);
  if(r.line)P.push([pn('#ffb300','<div class="k">From '+from+'</div><p class="p" style="font-size:1.15em;margin:.5em 0 0">'+esc(r.line)+'</p>'),'Thank you']);
  P[P.length-1][1]='Now open your present';
  root.id='mkshow';
  function size(){var w=window.innerWidth||1080,h=window.innerHeight||1920;return Math.max(20,Math.round(Math.min(w/1080*56,h/1700*62)))}
  function draw(){
    root.innerHTML='<div class="in" style="font-size:'+size()+'px;max-width:17em;padding:'+Math.round((window.innerHeight||1200)*0.09)+'px 0 40px">'+P[i][0]+'<button type="button" data-mk="1">'+P[i][1]+'</button></div>';
    root.scrollTop=0;at=now();
  }
  root.addEventListener('click',function(e){
    e.stopPropagation();
    if(gone||!up(e.target,'data-mk',root)||now()-at<700)return; /* a hurried double tap can't skip a card */
    if(++i<P.length)return draw();
    gone=true;stop();go();
  },false);
  draw();doc.body.appendChild(root);
  return true;
}
window.Marks={open:open,show:show,has:function(id){return !!load().gifts[id]}};
})();
