/* =====================================================================
   TELLY SCENE (telly/scene.js): the view behind the TV home screen.

   A travel poster of Rangitoto across the water, looking north, with the
   real sky in it: the Sun, Moon, planets and stars are where they are
   right now for the chosen town, and the colours follow the Sun's height.
   Cloud and rain follow the forecast when it is on.

   Yardstick: New Zealand's own railway and tourist posters of the 1930s
   (flat ink colours, one big shape, very few words).

   Good for an OLED screen: the bright parts (sky, clouds, stars, glints)
   are always moving, and the parts that stay still are dark.

   Uses sky.js and stars-data.js (see stars.html for their sources).
   TellyScene.start(el)            draws it into el
   TellyScene.set({lat,lon,cloud,rain,night,dog})   what to show
   TellyScene.rest(true/false)     lowers the horizon and shows more sky
   TellyScene.lapse(ms)            the sky races round to now
   TellyScene.notes()              what is up in this part of the sky
   To remove: delete this file and its script line; the screen then has a
   plain dark background.
   ===================================================================== */
var TellyScene=(function(){
'use strict';
var doc=document,el=null,cv,cx,ln,lx,O={lat:-36.85,lon:174.76,cloud:.15,rain:0,night:false,dog:true},T=null,resting=false,raf=0,W=0,H=0,SW=0;
var AZ=128,ALT=86;      /* how much sky fits: degrees either side of north, and degrees up */
var SKYH=.78;           /* sky above the horizon, as a share of the screen's height */
/* Sun height: sky top, middle, horizon; land in light, land in shade; water near, water far; cloud */
var KEYS=[
 [-18,'#050818','#0b1433','#1a2852','#0c1329','#070b19','#111c40','#04060f','#1d2a4d'],
 [-10,'#0a1030','#1f2657','#4d3c70','#151a3a','#0b0f25','#282d5f','#070a1c','#3a3b6c'],
 [-4,'#1a2456','#653f74','#d4705d','#2e2551','#1a1737','#87506d','#121535','#9c5c77'],
 [1,'#2a4880','#a96a74','#f0a064','#4c3862','#2d2346','#c48269','#1f274c','#eeb08e'],
 [8,'#2c6a90','#6f9fa6','#eecb90','#4b665f','#2b4649','#93b0a4','#1c4059','#f2ddb9'],
 [25,'#1a618a','#4592ad','#aed2c9','#3a7361','#235350','#64a3aa','#103a55','#e3e8dc'],
 [60,'#155a80','#3c89a8','#a4cbc7','#387460','#21544c','#5899a4','#0e3650','#e6eadf']];
function hex(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function mix(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}
function css(c){return 'rgb('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+')'}
var KC=KEYS.map(function(r){return r.map(function(v,i){return i?hex(v):v})});
function palette(alt){
  var i,k,a,b,o=[];
  if(alt<=KC[0][0])o=KC[0].slice(1);else if(alt>=KC[KC.length-1][0])o=KC[KC.length-1].slice(1);
  else for(i=0;i<KC.length-1;i++)if(alt>=KC[i][0]&&alt<KC[i+1][0]){a=KC[i];b=KC[i+1];k=(alt-a[0])/(b[0]-a[0]);for(var j=1;j<a.length;j++)o.push(mix(a[j],b[j],k))}
  /* a cloudy sky loses its colour */
  k=Math.max(0,O.cloud-.45)*1.05;
  return o.map(function(c){var g=c[0]*.3+c[1]*.59+c[2]*.11;return mix(c,[g*.92,g*.98,g*1.06],k)});
}
function wrap(a){a=a%360;if(a>180)a-=360;if(a<-180)a+=360;return a}
function px(az){return W/2+wrap(az)/AZ*W/2}
function py(alt){return SW-alt/ALT*SW}
function now(){return T===null?new Date().getTime():T}

/* ------------------------------ THE PICTURE ------------------------------ */
var LAND='<svg class="land" viewBox="0 0 1920 200" preserveAspectRatio="none" aria-hidden="true">'
 +'<path fill="var(--far)" d="M0 172 L0 150 Q90 138 170 146 Q260 128 340 144 Q420 150 470 160 L520 172 Z M1500 172 Q1560 150 1640 152 Q1700 132 1770 146 Q1850 138 1920 150 L1920 172 Z"/>'
 +'<path fill="var(--lit)" d="M470 172 Q600 160 700 143 Q806 122 868 92 Q900 74 917 66 L928 70 L938 58 Q960 50 982 58 L992 69 L1003 65 Q1022 74 1052 92 Q1114 122 1220 143 Q1322 160 1450 172 Z"/>'
 +'<path fill="var(--shade)" d="M960 53 Q972 54 982 58 L992 69 L1003 65 Q1022 74 1052 92 Q1114 122 1220 143 Q1322 160 1450 172 L980 172 Q1010 150 990 132 Q968 112 984 92 Q966 78 960 53 Z"/>'
 +'<path fill="var(--shade)" opacity=".55" d="M700 143 Q806 122 868 92 Q884 100 872 114 Q880 132 846 142 Q830 160 780 172 L640 172 Q690 158 700 143 Z"/>'
 +'</svg>';
var REFL='<svg class="refl" viewBox="0 0 1920 120" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--shade)" d="M500 0 Q640 10 730 26 Q830 44 880 66 Q915 84 960 88 Q1005 84 1040 66 Q1090 44 1190 26 Q1290 10 1420 0 Z"/></svg>';
/* one pōhutukawa branch, top right, for the resting view. The flowers show in summer. */
function branch(){
  var h='<svg class="branch" viewBox="0 0 620 420" aria-hidden="true"><path fill="none" stroke="var(--ink)" stroke-width="15" stroke-linecap="round" d="M640 30 Q500 52 410 122 Q340 176 236 190"/><path fill="none" stroke="var(--ink)" stroke-width="9" stroke-linecap="round" d="M500 66 Q470 150 392 214 M410 122 Q350 100 268 104 M560 46 Q566 120 520 196"/>',
      k,P=[[236,190],[268,104],[330,168],[392,214],[338,112],[410,122],[452,150],[520,196],[486,84],[556,116],[590,40],[430,206],[300,196],[540,170]],i,j,a,x,y,s=11;
  function rnd(){s=(s*16807)%2147483647;return s/2147483647}
  for(i=0;i<P.length;i++)for(j=0;j<13;j++){a=rnd()*360;x=P[i][0]+(rnd()-.5)*76;y=P[i][1]+(rnd()-.5)*54;
    h+='<ellipse cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" rx="20" ry="7.5" fill="var(--'+(rnd()>.4?'ink':'ink2')+')" transform="rotate('+a.toFixed(0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')"/>'}
  h+='<g class="flowers">';
  for(i=0;i<P.length;i+=1){if(i%5===4)continue;x=P[i][0]+(rnd()-.5)*34;y=P[i][1]+(rnd()-.5)*24;
    h+='<g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+')">';
    for(j=0;j<40;j++){a=(j/40*250-215+rnd()*8)*Math.PI/180;k=20+rnd()*15;x=Math.cos(a)*k;y=Math.sin(a)*k*.92;
      h+='<path stroke="var(--'+(j%3?'red1':'red2')+')" stroke-width="2.4" stroke-linecap="round" d="M'+(x*.12).toFixed(1)+' '+(y*.12).toFixed(1)+'L'+x.toFixed(1)+' '+y.toFixed(1)+'"/>'+(j%2?'':'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="1.9" fill="var(--gold)"/>')}
    h+='</g>'}
  return h+'</g></svg>';
}
/* a small, very fluffy dog, in one colour */
var DOG='<svg class="dogp" viewBox="0 0 130 100" aria-hidden="true"><g fill="var(--ink)"><g class="lg a"><rect x="42" y="66" width="8" height="27" rx="4"/><rect x="84" y="66" width="8" height="27" rx="4"/></g><g class="lg b"><rect x="50" y="66" width="8" height="27" rx="4"/><rect x="76" y="66" width="8" height="27" rx="4"/></g>'
 +'<g class="tl"><circle cx="30" cy="36" r="14"/><circle cx="42" cy="28" r="13"/><circle cx="24" cy="48" r="10"/><circle cx="53" cy="33" r="10"/></g>'
 +'<circle cx="46" cy="56" r="19"/><circle cx="62" cy="54" r="19"/><circle cx="78" cy="54" r="20"/><circle cx="88" cy="48" r="17"/><circle cx="82" cy="66" r="13"/><circle cx="54" cy="66" r="13"/>'
 +'<circle cx="96" cy="34" r="16"/><circle cx="86" cy="38" r="13"/><path d="M84 24L86 8L97 19ZM98 18L108 7L108 24Z"/><path d="M106 30Q118 32 121 38Q119 44 106 43Z"/></g></svg>';
function clouds(){
  var S=['M10 70 Q4 46 34 44 Q44 16 84 22 Q112 -4 150 18 Q196 8 206 40 Q246 40 250 70 Z','M0 60 Q8 36 44 40 Q70 14 112 28 Q150 20 164 42 Q204 38 214 60 Z','M6 50 Q20 30 60 34 Q100 14 142 30 Q196 24 238 50 Z'],
      L=[[0,29,24,380,-40],[2,35,30,460,-300],[1,25,20,340,-210],[2,40,22,430,-130],[1,3,34,560,-420],[0,33,30,600,-500],[2,13,30,640,-120],[1,38,28,480,-330]],h='',i,c;
  for(i=0;i<L.length;i++){c=L[i];h+='<svg class="cl" data-hi="'+(c[1]<22?1:0)+'" viewBox="0 0 250 72" style="top:'+c[1]+'vh;width:'+c[2]+'vw;animation-duration:'+c[3]+'s;animation-delay:'+c[4]+'s"><path d="'+S[c[0]]+'"/></svg>'}
  return h;
}
function glints(){
  var h='<svg class="gl" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">',i,y,w,s=5;
  function rnd(){s=(s*16807)%2147483647;return s/2147483647}
  for(i=0;i<20;i++){y=6+i*i*.72;w=36+i*8+rnd()*50;h+='<rect class="g'+(i%4)+'" x="'+(200-w/2+(rnd()-.5)*(20+i*3)).toFixed(0)+'" y="'+y.toFixed(0)+'" width="'+w.toFixed(0)+'" height="'+(2+i*.34).toFixed(1)+'" rx="2"/>'}
  return h+'</svg>';
}
function start(e){
  el=e;
  el.innerHTML='<div class="skyb"></div><canvas class="lines"></canvas><canvas class="orbs"></canvas><div class="clouds">'+clouds()+'</div><div class="rain"></div>'
    +'<div class="sea"></div>'+REFL+LAND+glints()+branch()+'<div class="shore"></div><div class="dogw" hidden>'+DOG+'</div><div class="grain"></div>';
  cv=el.querySelector('.orbs');cx=cv.getContext('2d');ln=el.querySelector('.lines');lx=ln.getContext('2d');
  grain();size();window.addEventListener('resize',function(){size();draw()},false);
  draw();setInterval(function(){if(!raf)draw()},20000);
}
/* a little paper grain, made here, so a big dark sky doesn't show bands */
function grain(){
  var c=doc.createElement('canvas'),x,d,i;c.width=c.height=160;x=c.getContext('2d');d=x.createImageData(160,160);
  for(i=0;i<d.data.length;i+=4){var v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9}
  x.putImageData(d,0,0);el.querySelector('.grain').style.backgroundImage='url('+c.toDataURL()+')';
}
function size(){
  var r=Math.min(window.devicePixelRatio||1,Math.max(1,2560/window.innerWidth));
  W=window.innerWidth;H=window.innerHeight;SW=H*SKYH;
  [cv,ln].forEach(function(c){c.width=Math.round(W*r);c.height=Math.round(SW*r)});
  cx.setTransform(r,0,0,r,0,0);lx.setTransform(r,0,0,r,0,0);
}
function dot(c,x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
var STC=['190,214,255','226,236,255','255,250,235','255,232,190','255,206,160'];
function draw(){
  if(!el||!window.Sky)return;
  var t=now(),pl={lat:O.lat,lon:O.lon},sun=Sky.where('sun',t,pl),moon=Sky.where('moon',t,pl),alt=O.night?-30:sun.alt,p=palette(alt),
      st=el.style,u=Math.min(W/1920,H/1080),i,q,k,a,x,y,s,vis=Math.max(0,Math.min(1,(-alt-5)/9))*(1-.88*Math.max(0,O.cloud-.2)),names=['top','mid','hor','lit','shade','wn','wf','cloud'];
  for(i=0;i<names.length;i++)st.setProperty('--'+names[i],css(p[i]));
  st.setProperty('--far',css(mix(p[4],p[2],.45)));st.setProperty('--glint',css(mix(p[2],[255,255,255],alt>-3?.25:.05)));
  st.setProperty('--ink',css(mix(p[4],[4,8,14],.62)));st.setProperty('--ink2',css(mix(p[3],[4,8,14],.45)));
  st.setProperty('--gold',css(mix([240,190,84],p[4],alt>0?.05:.5)));st.setProperty('--red1',css(mix([196,44,40],p[4],alt>0?.05:.45)));st.setProperty('--red2',css(mix([232,84,60],p[4],alt>0?.02:.5)));
  cx.clearRect(0,0,W,SW);lx.clearRect(0,0,W,SW);
  if(vis>.02&&window.STARS){
    var S=STARS.S,mx=O.cloud>.5?3:4.7;
    for(i=0;i<S.length;i+=4){
      if(S[i+2]>mx)break;
      q=Sky.altaz({ra:S[i],dec:S[i+1]},t,O.lat,O.lon);if(q.alt<.6||q.alt>ALT-2||Math.abs(wrap(q.az))>AZ)continue;
      s=S[i+2];k=vis*Math.max(.25,Math.min(1,1.02-s*.16))*Math.min(1,q.alt/9+.25);x=px(q.az);y=py(q.alt);
      cx.fillStyle='rgba('+STC[S[i+3]]+','+k.toFixed(3)+')';dot(cx,x,y,Math.max(.7,(3.5-s*.62))*u);
      if(s<.9){cx.fillStyle='rgba('+STC[S[i+3]]+','+(k*.13).toFixed(3)+')';dot(cx,x,y,(13-s*2)*u)}
    }
    lx.strokeStyle='rgba(200,216,255,'+(vis*.17).toFixed(3)+')';lx.lineWidth=1.6*u;
    if(STARS.L)lines(t);
  }
  ['venus','jupiter','saturn','mars','mercury'].forEach(function(n,j){
    var w=Sky.where(n,t,pl),pv=Math.max(0,Math.min(1,(-alt-1)/6))*(1-.8*Math.max(0,O.cloud-.2)),r=[6,5.4,4,4,3][j]*u;
    if(w.alt<1||w.alt>ALT-2||Math.abs(wrap(w.az))>AZ||pv<.05)return;x=px(w.az);y=py(w.alt);
    cx.fillStyle='rgba(255,244,214,'+(pv*.14)+')';dot(cx,x,y,r*3.4);cx.fillStyle=(n==='mars'?'rgba(255,176,128,':'rgba(255,248,226,')+pv+')';dot(cx,x,y,r)});
  if(moon.alt>-3&&Math.abs(wrap(moon.az))<AZ)drawMoon(px(moon.az),py(Math.min(moon.alt,ALT-6)),30*u,t,alt);
  var sx=null;
  if(!O.night&&sun.alt>-3&&Math.abs(wrap(sun.az))<AZ+4){
    sx=px(sun.az);y=py(Math.min(sun.alt,ALT-7));k=1-.75*Math.max(0,O.cloud-.35);
    for(i=4;i>0;i--){cx.fillStyle='rgba(255,'+(sun.alt<8?206:236)+','+(sun.alt<8?150:196)+','+(.10*k).toFixed(3)+')';dot(cx,sx,y,(46+i*(sun.alt<12?46:30))*u)}
    cx.fillStyle=css(mix(sun.alt<9?[255,214,150]:[255,240,206],p[1],1-k));dot(cx,sx,y,46*u);
  }
  /* the path of light on the water sits under the Sun, or else the Moon */
  var g=el.querySelector('.gl'),gx=sx!==null&&sun.alt>-2?sx:(moon.alt>0&&Math.abs(wrap(moon.az))<AZ?px(moon.az):null);
  g.style.opacity=gx===null?0:(sx!==null&&sun.alt>-2?(sun.alt<14?.85:.42):.4*Math.max(.25,Sky.phase(t).lit))*(1-.7*Math.max(0,O.cloud-.3));
  if(gx!==null)g.style.left=(gx/W*100)+'%';
  weather();
}
function lines(t){
  var L=STARS.L,i,j,a,q,on,lastx;
  for(i=0;i<L.length;i++){a=L[i];if(typeof a[0]==='string')a=a[1]||[];
    var segs=typeof a[0]==='number'?[a]:a,k;
    for(k=0;k<segs.length;k++){on=false;lx.beginPath();
      for(j=0;j+1<segs[k].length;j+=2){q=Sky.altaz({ra:segs[k][j],dec:segs[k][j+1]},t,O.lat,O.lon);
        if(q.alt<1||q.alt>ALT-3||Math.abs(wrap(q.az))>AZ-1){on=false;continue}
        var X=px(q.az),Y=py(q.alt);if(on&&Math.abs(X-lastx)<W/3)lx.lineTo(X,Y);else lx.moveTo(X,Y);on=true;lastx=X}
      lx.stroke()}}
}
function drawMoon(x,y,r,t,alt){
  var ph=Sky.phase(t),lit=ph.lit,k=Math.max(.35,Math.min(1,(8-alt)/14))*(1-.6*Math.max(0,O.cloud-.3)),e=(1-2*lit)*r;
  cx.fillStyle='rgba(255,246,222,'+(.08*k*lit).toFixed(3)+')';dot(cx,x,y,r*2.6);dot(cx,x,y,r*1.8);
  cx.fillStyle='rgba(120,130,160,'+(.22*k).toFixed(3)+')';dot(cx,x,y,r);
  /* looking north from down here, a growing Moon is lit on the left */
  cx.save();cx.translate(x,y);if(!ph.up)cx.scale(-1,1);
  cx.fillStyle='rgba(255,247,226,'+k.toFixed(3)+')';cx.beginPath();cx.arc(0,0,r,Math.PI/2,Math.PI*1.5,false);
  cx.ellipse(0,0,Math.abs(e),r,0,Math.PI*1.5,Math.PI/2,e>0);cx.fill();cx.restore();
}
function weather(){
  var n=Math.round(Math.max(0,Math.min(1,O.cloud))*8),c=el.querySelectorAll('.cl'),i;if(O.cloud>.02&&n<1)n=1;
  for(i=0;i<c.length;i++)c[i].style.opacity=i<n?(+c[i].getAttribute('data-hi')?.2:O.cloud>.8?.8:.72):0;   /* the high ones stay faint, so the words over them read */
  el.querySelector('.rain').style.opacity=O.rain?.35:0;
  var d=new Date(now()),m=d.getMonth(),day=d.getDate(),bloom=(m===10&&day>14)||m===11||(m===0&&day<21);
  el.querySelector('.flowers').style.display=bloom?'':'none';
}
function set(o){for(var k in o)if(o[k]!==undefined)O[k]=o[k];if(el)draw()}
var dogT=null;
function dogs(){
  var d=el.querySelector('.dogw');clearTimeout(dogT);
  if(!resting||!O.dog){d.hidden=true;return}
  var back=Math.random()<.5;d.hidden=false;d.className='dogw'+(back?' back':'');void d.offsetWidth;d.className+=' go';
  dogT=setTimeout(function(){d.hidden=true;dogT=setTimeout(dogs,60000+Math.random()*90000)},46000);
}
function rest(b){resting=b;el.className=el.className.replace(/\s*\bresting\b/g,'')+(b?' resting':'');clearTimeout(dogT);dogT=setTimeout(dogs,b?9000:0)}
function lapse(ms,done){
  var end=new Date().getTime(),span=7*3600000,t0=performance.now();
  function step(n){var k=Math.min(1,(n-t0)/ms),e=1-Math.pow(1-k,3);T=end-span*(1-e);draw();
    if(k<1)raf=requestAnimationFrame(step);else{T=null;raf=0;draw();if(done)done()}}
  cancelAnimationFrame(raf);raf=requestAnimationFrame(step);
}
/* the planets and the Moon in this part of the sky, for the resting view's line of words */
function notes(){
  var t=now(),pl={lat:O.lat,lon:O.lon},o=[],D=['north','north-east','east','south-east','south','south-west','west','north-west'];
  if((O.night?0:Sky.where('sun',t,pl).alt)>-6||O.cloud>.75)return o;
  ['venus','jupiter','mars','saturn','moon'].forEach(function(n){var w=Sky.where(n,t,pl);
    if(w.alt>7)o.push({n:n==='moon'?'the Moon':n.charAt(0).toUpperCase()+n.slice(1),alt:w.alt,dir:D[Math.round(((w.az%360)+360)%360/45)%8]})});
  return o;
}
return {start:start,set:set,rest:rest,lapse:lapse,notes:notes,draw:draw,at:function(t){T=t;draw()},time:now,SUN:function(){return Sky.where('sun',now(),{lat:O.lat,lon:O.lon}).alt}};
})();
