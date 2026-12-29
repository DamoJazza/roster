/* =====================================================================
   REACH FOR THE STARS, shared part (goals-data.js): the star pictures, how
   they are drawn, where goals are kept, and the strip of sky on Home.
   The page itself is goals.html.

   HOW IT WORKS: a goal is a constellation. The person picks how many stars
   it takes to get there and which picture the stars make. Each step lights
   the next star and draws the next bit of the picture. The last and
   biggest star is the goal itself. Reached goals stay in "Our sky".

   KEPT ON THIS SCREEN ONLY, in 'family-goals' (goals, cheers, our sky) and
   'family-goals-set' (settings). Nothing here is in Copy backup, on the
   website or sent anywhere. No goals are written in this file: each person
   makes their own.

   WHO SEES WHAT: names, pictures and how many stars are lit show to
   everyone. The words show to everyone only if that person said so;
   otherwise only to them and the grown-ups, once signed in.

   Blocks: HELPERS, PICTURES, DRAWING, KEEPING, HOME STRIP.
   To remove: delete this file and goals.html, and the GOALS lines in
   index.html (one tile, one icon, one script line).
   Self-contained ES5 for the 2016 fridge. Taps only.
   ===================================================================== */
(function(){
'use strict';
var K='family-goals',SK='family-goals-set',WHOK='family-who',NOWK='family-who-now',doc=document;

/* ------------------------------ HELPERS ------------------------------ */
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function r1(x){return Math.round(x*10)/10}
/* a person's colour, mixed towards white so it glows on a dark sky */
function glow(c,m){
  var x=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c||''),i,o='#',v;if(!x)return '#cfd8ff';
  for(i=1;i<4;i++){v=parseInt(x[i],16);v=Math.round(v+(255-v)*(m===undefined?.5:m));o+=(v<16?'0':'')+v.toString(16)}
  return o;
}

/* ------------------------------ PICTURES ------------------------------
   Each picture is one line drawn from star to star, in a box 100 wide and
   100 high. The last point is the goal star. "x" is the faint extra detail.
   To add a picture, add a row.
   --------------------------------------------------------------------- */
var PICS=[
 {k:'ted',n:'Ted',p:[78,30,90,40,85,52,93,64,81,71,80,84,66,84,58,94,50,88,42,94,34,84,20,84,19,71,7,64,15,52,10,40,22,30,28,10,40,22,50,18,60,22,72,10],
  x:'<circle cx="37" cy="48" r="3.4"/><circle cx="63" cy="48" r="3.4"/><path d="M44 58h12l-6 7zM50 65v5M38 68c4 7 9 7 12 2 3 5 8 5 12-2" fill="none"/>'},
 {k:'cat',n:'Cat',p:[88,46,84,66,70,82,50,89,30,82,16,66,12,46,17,8,38,26,62,26,83,8],
  x:'<path d="M31 47q5-6 10 0M59 47q5-6 10 0M46 60h8l-4 5zM50 65v4M30 62l-22-4M30 67l-21 5M70 62l22-4M70 67l21 5" fill="none"/>'},
 {k:'rocket',n:'Rocket',p:[60,20,64,38,64,58,79,78,63,74,57,82,50,97,43,82,37,74,21,78,36,58,36,38,40,20,50,3],
  x:'<circle cx="50" cy="38" r="7" fill="none"/><path d="M39 66h22" fill="none"/>'},
 {k:'d20',n:'Magic dice',p:[92,27,92,73,50,97,8,73,8,27,50,3],
  x:'<path d="M50 24L74 66H26zM50 24V3M50 24L92 27M50 24L8 27M74 66l18-39M74 66l18 7M74 66L50 97M26 66l24 31M26 66L8 73M26 66L8 27" fill="none"/>'},
 {k:'dragon',n:'Dragon',p:[56,27,74,34,92,40,96,50,82,58,62,61,55,73,60,95,22,95,24,72,10,66,22,56,11,45,25,41,20,24,36,27,46,4],
  x:'<circle cx="62" cy="42" r="3"/><circle cx="89" cy="46" r="1.3"/><path d="M74 58l3-6M82 58l2-6" fill="none"/>'},
 {k:'sword',n:'Sword',p:[57,17,57,62,74,62,74,70,56,70,56,87,50,96,44,87,44,70,26,70,26,62,43,62,43,17,50,3],
  x:'<path d="M50 16v42M46 76h8M46 82h8" fill="none"/>'},
 {k:'crown',n:'Crown',p:[64,48,84,22,88,82,12,82,16,22,36,48,50,12],
  x:'<path d="M14 72h72" fill="none"/><circle cx="50" cy="62" r="4" fill="none"/><circle cx="31" cy="62" r="3" fill="none"/><circle cx="69" cy="62" r="3" fill="none"/>'},
 {k:'kiwi',n:'Kiwi',p:[76,39,68,46,65,60,55,72,54,94,46,75,36,75,33,93,27,69,11,60,6,45,14,30,30,21,48,24,60,28,68,18,79,17,85,27,99,68],
  x:'<circle cx="75" cy="26" r="2.4"/><path d="M20 42q8 6 16 0M34 54q8 6 16 0" fill="none"/>'},
 {k:'whale',n:'Whale',p:[79,27,64,20,72,40,58,50,38,42,18,42,6,54,11,71,27,83,50,83,70,71,83,53,88,37,96,19],
  x:'<circle cx="21" cy="56" r="2.4"/><path d="M12 68q16 6 30 2M28 34q-1-9-9-10M28 34q1-9 9-10" fill="none"/>'},
 {k:'mount',n:'Mountain',p:[60,32,68,28,82,54,97,88,3,88,18,60,29,42,37,46,50,10],
  x:'<path d="M37 46l7 6 6-7 6 8 9-6" fill="none"/>'},
 {k:'boat',n:'Sailing boat',p:[84,60,55,60,55,69,94,69,77,90,23,90,6,69,45,69,45,60,20,60,50,5],
  x:'<path d="M50 5v55M2 96q8-5 16 0t16 0 16 0 16 0 16 0 16 0" fill="none"/>'},
 {k:'guitar',n:'Guitar',p:[56,18,55,46,68,48,68,59,77,72,70,89,50,97,30,89,23,72,32,59,32,48,45,46,44,18,50,3],
  x:'<circle cx="50" cy="66" r="7" fill="none"/><path d="M42 82h16M50 18v41M50 73v9" fill="none"/>'},
 {k:'bolt',n:'Lightning',p:[52,40,78,40,34,97,46,57,20,57,62,3],x:''},
 {k:'fly',n:'Butterfly',p:[50,34,37,12,12,9,8,34,27,50,14,66,24,88,42,78,50,62,58,78,76,88,86,66,73,50,92,34,88,9,63,12],
  x:'<path d="M50 34v32M50 34q-3-14-9-18M50 34q3-14 9-18" fill="none"/><circle cx="24" cy="28" r="5" fill="none"/><circle cx="76" cy="28" r="5" fill="none"/>'},
 {k:'heart',n:'Heart',p:[50,28,34,11,15,15,5,34,13,56,31,76,50,93,69,76,87,56,95,34,85,15,66,11],x:''},
 {k:'cup',n:'Trophy',p:[74,24,92,22,88,42,69,50,56,62,56,78,72,93,28,93,44,78,44,62,31,50,12,42,8,22,26,24,26,7,74,7],
  x:'<path d="M50 16l3 7 8 .6-6 5 2 8-7-4.4-7 4.4 2-8-6-5 8-.6z" fill="none"/>'}
];
function pic(k){for(var i=0;i<PICS.length;i++)if(PICS[i].k===k)return PICS[i];return PICS[0]}
/* where the n stars sit along a picture: on its corners, spread evenly,
   with extra ones along the longest lines when there are more stars than corners */
function spots(k,n){
  var p=pic(k).p,V=p.length/2,L=[0],i,j,out=[],prev=-1,tgt,best,d,seg=[],m,x,t;
  for(i=1;i<V;i++)L[i]=L[i-1]+Math.sqrt(Math.pow(p[2*i]-p[2*i-2],2)+Math.pow(p[2*i+1]-p[2*i-1],2));
  function at(s,f){return {s:s,x:p[2*s]+(f?(p[2*s+2]-p[2*s])*f:0),y:p[2*s+1]+(f?(p[2*s+3]-p[2*s+1])*f:0),f:f}}
  if(n<=V){
    for(i=1;i<=n;i++){
      if(i===n){out.push(at(V-1,0));break}
      tgt=n===1?0:L[V-1]*(i-1)/(n-1);best=prev+1;d=1e9;
      for(j=prev+1;j<=V-1-(n-i);j++){x=Math.abs(L[j]-tgt);if(x<d){d=x;best=j}}
      prev=best;out.push(at(best,0));
    }
    return out;
  }
  for(i=0;i<V-1;i++)seg[i]=1;
  for(j=V;j<n;j++){m=0;for(i=1;i<V-1;i++)if((L[i+1]-L[i])/seg[i]>(L[m+1]-L[m])/seg[m]+.001)m=i;seg[m]++}
  for(i=0;i<V-1;i++)for(t=0;t<seg[i];t++)out.push(at(i,t/seg[i]));
  out.push(at(V-1,0));return out;
}

/* ------------------------------ DRAWING ------------------------------
   draw(goal, colour, options) gives an SVG. Options: next (pulse the next
   star), just (the star lit a moment ago), mini (small, for Home and lists)
   --------------------------------------------------------------------- */
function spark(x,y,r,f,c){   /* a four-pointed star */
  var q=r*.2;return '<path'+(c?' class="'+c+'"':'')+' d="M'+r1(x)+' '+r1(y-r)+'L'+r1(x+q)+' '+r1(y-q)+' '+r1(x+r)+' '+r1(y)+' '+r1(x+q)+' '+r1(y+q)+' '+r1(x)+' '+r1(y+r)+' '+r1(x-q)+' '+r1(y+q)+' '+r1(x-r)+' '+r1(y)+' '+r1(x-q)+' '+r1(y-q)+'z" fill="'+f+'"/>';
}
function draw(g,colour,o){
  var P=pic(g.pic),p=P.p,V=p.length/2,n=Math.max(1,g.n),done=Math.max(0,Math.min(n,g.done||0)),st=spots(P.k,n),c=glow(colour,.42),pale=glow(colour,.78),h,i,s,all='',lit='',full=done>=n,r;
  o=o||{};
  for(i=0;i<V;i++)all+=(i?' ':'')+p[2*i]+' '+p[2*i+1];
  if(done){s=st[done-1];for(i=0;i<=s.s;i++)lit+=(i?' ':'')+p[2*i]+' '+p[2*i+1];if(s.f)lit+=' '+r1(s.x)+' '+r1(s.y);if(full)lit+=' '+p[0]+' '+p[1]}
  h='<svg class="gsv" viewBox="-9 -9 118 118" aria-hidden="true">';
  h+='<polygon points="'+all+'" fill="'+c+'" fill-opacity="'+(full?.3:.07+.13*done/n)+'"/>';
  h+='<polygon points="'+all+'" fill="none" stroke="#ffffff" stroke-opacity="'+(o.mini?.4:.32)+'" stroke-width="'+(o.mini?1.3:.7)+'" stroke-linejoin="round" stroke-dasharray="'+(o.mini?'2 3':'.1 2.6')+'" stroke-linecap="round"/>';
  if(P.x)h+='<g stroke="'+pale+'" fill="'+pale+'" stroke-width="'+(o.mini?1.5:1)+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+(full?.95:.2+.35*done/n)+'">'+P.x+'</g>';
  if(lit)h+='<polyline points="'+lit+'" fill="none" stroke="'+c+'" stroke-opacity=".35" stroke-width="'+(o.mini?4:3.4)+'" stroke-linejoin="round" stroke-linecap="round"/>'
    +'<polyline points="'+lit+'" fill="none" stroke="'+pale+'" stroke-width="'+(o.mini?1.8:1)+'" stroke-linejoin="round" stroke-linecap="round"/>';
  for(i=0;i<n;i++){s=st[i];
    if(i===n-1)continue;
    r=(n>20?2.6:n>12?3.2:3.8)*(o.mini?1.25:1);
    if(i<done)h+='<circle cx="'+r1(s.x)+'" cy="'+r1(s.y)+'" r="'+r1(r*.95)+'" fill="'+c+'" fill-opacity=".45"/>'+spark(s.x,s.y,r*1.25,'#ffffff',o.just===i+1?'gjust':'');
    else if(i===done&&o.next)h+='<circle class="gnext" cx="'+r1(s.x)+'" cy="'+r1(s.y)+'" r="'+r1(r*1.3)+'" fill="'+pale+'" fill-opacity=".5"/><circle cx="'+r1(s.x)+'" cy="'+r1(s.y)+'" r="'+r1(r*.55)+'" fill="#ffffff"/>';
    else h+='<circle cx="'+r1(s.x)+'" cy="'+r1(s.y)+'" r="'+r1(r*.42)+'" fill="#ffffff" fill-opacity=".75"/>';
  }
  /* the goal star */
  s=st[n-1];r=o.mini?9.5:8.5;
  h+='<circle cx="'+r1(s.x)+'" cy="'+r1(s.y)+'" r="'+r1(r*.95)+'" fill="#ffd54f" fill-opacity="'+(full?.35:.14)+'"'+(done===n-1&&o.next?' class="gnext"':'')+'/>'
    +spark(s.x,s.y,r,full?'#fff3c4':'#ffd54f',full?(o.just===n?'gjust':''):'')
    +(full?spark(s.x,s.y,r*.55,'#ffffff'):'<circle cx="'+r1(s.x)+'" cy="'+r1(s.y)+'" r="'+r1(r*.15)+'" fill="#7a4b00"/>');
  return h+'</svg>';
}

/* ------------------------------ KEEPING ------------------------------ */
var DEF={home:1,move:1,max:3,nudge:10,who:{}};
function sets(){var o=lsg(SK)||{},r={},k;for(k in DEF)r[k]=typeof o[k]===typeof DEF[k]&&o[k]!==null?o[k]:DEF[k];return r}
function keepSets(s){return lss(SK,s)}
function data(){var o=lsg(K);if(!o||typeof o!=='object'||!o.by||typeof o.by!=='object')o={v:1,by:{}};return o}
function keep(o){return lss(K,o)}
function ok(a){var i,b=[];if(a instanceof Array)for(i=0;i<a.length;i++)if(a[i]&&typeof a[i]==='object'&&a[i].n>0)b.push(a[i]);return b}   /* leaves out anything damaged */
function rec(o,id){var r=o.by[id];if(!r||typeof r!=='object')r=o.by[id]={};r.goals=ok(r.goals);r.sky=ok(r.sky);return r}
function isGrown(n){return n==='Dad'||n==='Mum'}
function family(){var w=lsg(WHOK),p=w&&w.people||{},a=[],k;for(k in p)if(p.hasOwnProperty(k)&&p[k])a.push({id:k,name:p[k].name,color:p[k].color||'#455a64',grown:isGrown(p[k].name)});return a}
/* everyone with a star: the kids, unless a grown-up changed it in Settings */
function people(){var f=family(),s=sets().who,a=[],i;for(i=0;i<f.length;i++)if(s[f[i].id]===undefined?!f[i].grown:s[f[i].id])a.push(f[i]);return a}
function who(){var o=lsg(NOWK);if(!o||!o.id||o.guest||!(o.until>new Date().getTime()))return null;o.grown=isGrown(o.name);return o}
function canRead(id,g){var w;if(g.see==='all'&&!g.hid)return true;w=who();return !!(w&&(w.id===id||w.grown))}
function front(r){return r.goals.length?r.goals[0]:null}

window.Goals={K:K,PICS:PICS,DEF:DEF,pic:pic,spots:spots,draw:draw,glow:glow,esc:esc,sets:sets,keepSets:keepSets,data:data,keep:keep,rec:rec,family:family,people:people,who:who,canRead:canRead,front:front};

/* ------------------------------ HOME STRIP ------------------------------
   A strip of night sky on Home, under Who's here: a star picture for each
   person, how far they've got and what they're working towards. A tap opens
   theirs. Switched off in the page's Settings ("Show on Home").
   Does nothing on any other page.
   --------------------------------------------------------------------- */
var last='';
function strip(){
  var t=doc.getElementById('tiles'),box=doc.getElementById('hgoals'),h='',ps,o,i,r,g,p,s,w;
  if(!t)return;
  if(!box){
    s=doc.createElement('style');s.appendChild(doc.createTextNode(
      '#home #hgoals{margin:12px 0 0;border-radius:28px;border:2px solid #ffffff;padding:10px 12px 12px;color:#ffffff;box-shadow:0 10px 28px rgba(60,40,20,.2);background:#141b4d;background:-webkit-linear-gradient(170deg,#0b1030 0%,#1d2a6b 60%,#5a4387 100%);background:linear-gradient(170deg,#0b1030 0%,#1d2a6b 60%,#5a4387 100%)}'
      +'#hgoals h3{margin:2px 6px 4px;font-size:22px;font-weight:900;color:#ffe9a8}'
      +'#hgoals .gr{display:-webkit-flex;display:flex}'
      +'#hgoals button{display:block;-webkit-flex:1 1 0;flex:1 1 0;min-width:0;margin:0 4px;padding:4px 4px 8px;border:0;border-radius:20px;background:rgba(255,255,255,.07);color:#ffffff;font-family:inherit;text-align:center;cursor:pointer}'
      +'#hgoals button:active{background:rgba(255,255,255,.18)}'
      +'#hgoals .gsv{display:block;width:112px;height:112px;margin:0 auto}'
      +'#hgoals b{display:inline-block;padding:1px 14px;border-radius:999px;border:2px solid rgba(255,255,255,.85);font-size:18px;font-weight:900}'
      +'#hgoals span{display:block;font-size:17px;font-weight:700;line-height:1.25;margin-top:4px;word-wrap:break-word;overflow-wrap:break-word}#hgoals i{display:block;font-style:normal;font-size:15px;font-weight:800;color:#ffe9a8;margin-top:2px}#hgoals u{text-decoration:none;font-weight:900;color:#ffe9a8}'
      +'html.fit #home #hgoals{-webkit-flex:none;flex:none;margin-top:16px;border-radius:32px;padding:14px 16px 16px}html.fit #hgoals h3{font-size:30px}'
      +'html.fit #hgoals .gsv{width:168px;height:168px}html.fit #hgoals b{font-size:26px;padding:2px 20px}html.fit #hgoals span{font-size:25px}html.fit #hgoals i{font-size:22px}'));
    (doc.head||doc.documentElement).appendChild(s);
    box=doc.createElement('div');box.id='hgoals';box.hidden=true;t.parentNode.insertBefore(box,doc.getElementById('hnext')||t);
    box.addEventListener('click',function(e){var b=e.target;while(b&&b!==box&&!(b.getAttribute&&(b.getAttribute('data-g')||b.getAttribute('data-href'))))b=b.parentNode;if(b&&b!==box)location.href=b.getAttribute('data-href')||'goals.html#'+b.getAttribute('data-g')},false);
  }
  ps=people();
  if(!sets().home||!ps.length){box.hidden=true;return}
  o=data();
  for(i=0;i<ps.length;i++){p=ps[i];r=rec(o,p.id);g=front(r);
    h+='<button type="button" data-g="'+esc(p.id)+'">'+draw(g||{pic:PICS[(i*2+2)%PICS.length].k,n:1,done:0},p.color,{mini:1})+'<b style="background:'+esc(p.color)+'">'+esc(p.name)+'</b>';
    if(!g)h+='<span>'+(r.sky.length?'What&#8217;s your next star?':'What&#8217;s your star?')+'</span><i>Tap to aim</i>';
    else{w=g.see==='all'&&!g.hid?esc(g.t):'A secret star';h+='<span>'+w+'</span><i>'+(g.done>=g.n?'Reached!':(g.done||0)+' of '+g.n+' stars')+'</i>'}
    h+='</button>';
  }
  /* DAD'S STARS (dad.html, dad-data.js): Dad's star beside the kids', and a line under the strip when there's something to see. Remove this line to take it away. */
  var D=window.DadStars;if(D)h+=D.tile();
  h='<h3>Reach for the stars</h3><div class="gr">'+h+'</div>'+(D?D.line():'');
  if(h!==last){box.innerHTML=h;last=h}
  box.hidden=false;
}
window.Goals.strip=strip;
function go(){strip();setInterval(strip,20000);window.addEventListener('storage',function(e){if(e&&(e.key===K||e.key===SK||e.key===WHOK))strip()},false);window.addEventListener('pageshow',strip,false)}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',go,false);else go();
})();
