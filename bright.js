/* =====================================================================
   THE BRIGHT SIDE (bright.js): the weather on the resting screen, drawn
   to match, with a line about what it's good for. Dad's idea: rain isn't
   miserable, it's good news for the plants. The words are in
   bright-data.js, so new lines go there.

   WHAT IT DOES
     - Asks Open-Meteo (free, no account, CC BY 4.0 data) for the chosen
       town, only while the screen is resting: every 30 minutes, or every
       hour from 11 pm to 5 am. After a failure it waits longer each time.
     - Works out what kind of weather it is, picks a line nobody has seen
       lately, and draws the sky and a little garden to match.
     - DANGER: when wind, rain, heat, cold, ice or thunder could hurt
       someone, the jokes stop and it says so plainly. MetService's
       warnings can't be read by a web page, so this goes by the forecast's
       own numbers and speaks up early (see LIMITS).
     - If the weather is missing or too old, it says so and claims nothing.
       The clock, whose day it is and everything else carry on.

   ONLY THE TOWN'S MAP POINT is sent. The town comes from the Weather page
   ('family-weather'); until one is picked it is Auckland.

   KEPT ON THIS SCREEN ONLY: 'family-bright' (the last forecast),
   'family-bright-set' (settings), 'family-bright-seen' (lines shown).
   Settings: Edit > Weather on the resting screen.
   To see any weather without waiting: the buttons in those settings, or
   add ?wx=rain to the address (see SAMPLES; &at=22 makes it 10 pm).

   Blocks: SETTINGS, GETTING IT, READING IT, WORDS, DRAWING, ON SCREEN,
   SAMPLES, SETTINGS PANEL.
   To remove: delete this file and bright-data.js, and the BRIGHT SIDE
   lines in index.html (look for "BRIGHT SIDE").
   Self-contained ES5 with -webkit- fallbacks, for the 2016 fridge.
   ===================================================================== */
(function(){
'use strict';
var doc=document,win=window,D=win.BrightData;
if(!D||!doc.getElementById('rest'))return;
var K='family-bright',SK='family-bright-set',NK='family-bright-seen',WK='family-weather';
function $(id){return doc.getElementById(id)}
function lsg(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function now(){return new Date().getTime()}
function has(a,x){return a.indexOf(x)>-1}
function cls(el,c,on){var s=' '+el.className+' ';if((s.indexOf(' '+c+' ')>-1)===!!on)return;el.className=on?(el.className+' '+c).replace(/^\s+/,''):s.replace(' '+c+' ',' ').replace(/^\s+|\s+$/g,'')}

/* ============================== SETTINGS ============================== */
var DEF={on:1,move:'auto',garden:1,every:30,swap:20};
function sets(){var o=lsg(SK)||{},r={},k;for(k in DEF)r[k]=typeof o[k]===typeof DEF[k]?o[k]:DEF[k];return r}
/* When to stop joking. MetService warns at gusts over 110 km/h, and at 50 mm
   of rain in 6 hours or 100 mm in 24. One forecast can miss, so these are
   lower on purpose. Wind in km/h, rain in mm, heat in degrees. */
var LIMITS={gale:100,wind:75,rain6:30,rain24:60,next6:30,rate:10,hot:30,feels:32,cold:-5};
/* the same list, in the same order, as weather.html and telly.html */
var TOWNS=[['Whang\u0101rei',-35.73,174.32],['Auckland',-36.85,174.76],['Pukekohe',-37.20,174.90],['Hamilton',-37.79,175.28],['Tauranga',-37.69,176.17],['Rotorua',-38.14,176.25],['Taup\u014d',-38.69,176.07],['Gisborne',-38.66,178.02],['Napier',-39.49,176.91],['Hastings',-39.64,176.84],['New Plymouth',-39.06,174.08],['Whanganui',-39.93,175.05],['Palmerston North',-40.35,175.61],['Masterton',-40.95,175.66],['Wellington',-41.29,174.78],['Nelson',-41.27,173.28],['Blenheim',-41.51,173.96],['Greymouth',-42.45,171.21],['Christchurch',-43.53,172.64],['Timaru',-44.40,171.25],['Queenstown',-45.03,168.66],['Dunedin',-45.87,170.50],['Invercargill',-46.41,168.35]];
function town(){var o=lsg(WK)||{};return typeof o.town==='number'&&TOWNS[o.town]?o.town:1}

/* ============================== GETTING IT ============================== */
var busy=false,fails=0,nextTry=0,tried=false;
/* a Date whose getUTC... parts read as the clock in New Zealand */
function nz(o){return new Date(now()+(o&&typeof o.off==='number'?o.off:-new Date().getTimezoneOffset()*60)*1000)}
function every(){var s=sets(),h=nz(lsg(K)).getUTCHours();return h>=23||h<5?Math.max(60,s.every):s.every}
function good(){var o=lsg(K);return o&&o.d&&o.d.c&&o.town===town()&&now()>=o.at-60000&&now()-o.at<(every()+45)*60000?o:null}
function slim(j){
  /* keep a day back and a day ahead by the hour, and a daily rain total */
  var h=j.hourly,t=String(j.current.time).slice(0,13),i,a=-1,o={c:j.current,h:{t:[],r:[],g:[],w:[]},rain:[],up:[],down:[],uv:[],days:j.daily.time};
  for(i=0;i<h.time.length;i++)if(h.time[i].slice(0,13)===t)a=i;
  if(a<0)return null;
  for(i=Math.max(0,a-24);i<h.time.length&&i<=a+25;i++){o.h.t.push(h.time[i]);o.h.r.push(+h.precipitation[i]||0);o.h.g.push(+h.wind_gusts_10m[i]||0);o.h.w.push(+h.weather_code[i]||0)}
  for(i=0;i<o.days.length;i++){o.rain.push(+j.daily.precipitation_sum[i]||0);o.up.push(j.daily.sunrise[i]);o.down.push(j.daily.sunset[i]);o.uv.push(+j.daily.uv_index_max[i]||0)}
  return o;
}
function get(){
  var o=lsg(K),t=town(),x,over=false;
  if(busy||demo||!sets().on)return;
  if(o&&o.town===t&&o.d&&now()>=o.at&&now()-o.at<every()*60000)return;
  if(now()<nextTry)return;
  busy=true;x=new XMLHttpRequest();
  function end(d){
    if(over)return;over=true;busy=false;tried=true;
    if(d){fails=0;nextTry=0;lss(K,{at:now(),town:t,off:+d.off,d:d.d})}
    else{fails++;nextTry=now()+[2,5,15,30][Math.min(fails-1,3)]*60000}
    show();
  }
  x.onreadystatechange=function(){
    if(x.readyState!==4)return;var j=null,d=null;
    try{if(x.status===200){j=JSON.parse(x.responseText);d=slim(j)}}catch(e){d=null}
    end(d&&isFinite(d.c.temperature_2m)&&d.c.temperature_2m!==null&&d.c.weather_code!==null?{d:d,off:j.utc_offset_seconds}:null);
  };
  try{
    x.open('GET','https://api.open-meteo.com/v1/forecast?latitude='+TOWNS[t][1]+'&longitude='+TOWNS[t][2]
      +'&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_gusts_10m'
      +'&hourly=precipitation,weather_code,wind_gusts_10m&daily=precipitation_sum,sunrise,sunset,uv_index_max'
      +'&past_days=10&forecast_days=2&timezone=Pacific%2FAuckland',true);
    x.timeout=20000;x.ontimeout=function(){end(null)};x.send();
  }catch(e){end(null)}
}

/* ============================== READING IT ==============================
   KINDS: rain drizzle shower heavy damp (rain that comes and goes) after
   afterstorm sun part cloud fog hot muggy cold frost snow wind breeze
   clearnight cloudnight. Hourly rain is the total for the hour before. */
function sum(a,i,j){var s=0;for(i=Math.max(0,i);i<=j&&i<a.length;i++)s+=a[i];return s}
function top(a,i,j){var m=0;for(i=Math.max(0,i);i<=j&&i<a.length;i++)if(a[i]>m)m=a[i];return m}
function two(n){return (n<10?'0':'')+n}
function read(o){
  var d=o.d,c=d.c,h=d.h,n=nz(o),day=n.toISOString().slice(0,10),stamp=n.toISOString().slice(0,16),hr=n.getUTCHours(),m=n.getUTCMonth(),
      i,k=-1,di=has(d.days,day)?d.days.indexOf(day):-1,w=c.weather_code,r={},rate=(+c.precipitation||0)*4,g,g2,x,past6,past24,next6,tod;
  for(i=0;i<h.t.length;i++)if(h.t[i].slice(0,13)===stamp.slice(0,13))k=i;
  if(k<0||di<0)return null;                      /* the forecast doesn't reach this hour any more */
  r.temp=Math.round(c.temperature_2m);r.feels=c.apparent_temperature===null||c.apparent_temperature===undefined?r.temp:c.apparent_temperature;r.code=w;r.hr=hr;r.k=[];
  r.day=stamp>=d.up[di].slice(0,16)&&stamp<d.down[di].slice(0,16);
  g=Math.max(+c.wind_gusts_10m||0,h.g[k+1]||0);g2=top(h.g,k+2,k+4);
  past6=sum(h.r,k-5,k);past24=sum(h.r,k-23,k);next6=sum(h.r,k+1,k+6);
  r.snowing=(w>=71&&w<=77)||w===85||w===86;
  r.raining=!r.snowing&&(rate>0||(w>=51&&w<=67)||(w>=80&&w<=82));
  r.damp=!r.raining&&!r.snowing&&((h.r[k+1]||0)>=.1||(h.r[k]||0)>=.2);
  r.windy=(+c.wind_speed_10m||0)>=30||g>=50;r.breezy=!r.windy&&(+c.wind_speed_10m||0)>=16;
  tod=0;for(i=0;i<=k;i++)if(h.t[i].slice(0,10)===day&&h.t[i].slice(11,13)!=='00')tod+=h.r[i];r.today=tod;
  /* ---- could it hurt someone? */
  r.bad=[];
  function bad(id,v){var p=D.PLAIN[id],t=p[1],q;for(q in v)t=t.replace('{'+q+'}',v[q]);r.bad.push({id:id,t:p[0],s:t})}
  x=Math.max(g,g2);
  if(x>=LIMITS.gale)bad('gale',{g:Math.round(x/5)*5,when:g>=LIMITS.gale?'':' are on the way'});
  if(rate>=LIMITS.rate)bad('pour',{});
  else if(past6>=LIMITS.rain6)bad('rain',{r:Math.round(past6),h:'six'});
  else if(next6>=LIMITS.next6)bad('come',{r:Math.round(next6/5)*5,h:'six'});
  else if(past24>=LIMITS.rain24)bad('soak',{r:Math.round(past24)});
  if(w>=95||h.w[k+1]>=95)bad('thunder',{});
  if(w===56||w===57||w===66||w===67)bad('ice',{});
  if(w===75||w===86)bad('snow',{});
  if(r.temp>=LIMITS.hot||r.feels>=LIMITS.feels)bad('heat',{});
  if(r.feels<=LIMITS.cold)bad('cold',{});
  if(x>=LIMITS.wind&&x<LIMITS.gale)bad('wind',{g:Math.round(x/5)*5,when:g>=LIMITS.wind?'':' are on the way'});
  /* ---- what kind is it? */
  x=c.cloud_cover;
  r.sky=w<=1&&!(x>70)?'sun':w===2||(w<=3&&x<70)?'part':'cloud';
  if(!r.day)r.sky=r.sky==='sun'||(r.sky==='part'&&x<50)?'clearnight':'cloudnight';
  if(r.snowing)r.k=['snow'];
  else if(r.raining){
    r.k=[rate>=4||w===65||w===82?'heavy':w>=80&&w<=82?'shower':(w>=51&&w<=55)||(rate>0&&rate<.6&&w<51)?'drizzle':'rain'];
  }else if(r.damp)r.k=['damp'];
  else if(w===45||w===48)r.k=['fog'];
  else if(r.windy)r.k=['wind'];
  else{
    r.k=[r.sky];
    if(r.day&&(r.temp>=26||r.feels>=27))r.k=['hot'].concat(r.sky==='sun'?['sun']:[]);
    else if(r.temp<=2)r.k=['frost','cold'];
    else if(r.temp<9)r.k.push('cold');
    else if(r.temp>=21&&c.relative_humidity_2m>=85)r.k.push('muggy');
    if(r.breezy&&r.day&&r.temp>=9)r.k.push('breeze');
  }
  if(!r.raining&&!r.damp&&!r.snowing){
    if(top(h.w,k-2,k)>=95)r.k=['afterstorm'].concat(r.k);
    if(sum(h.r,k-3,k)>=1)r.k.push('after');
  }
  /* ---- the words that lines can ask for */
  r.on=[[ 'sum','sum','aut','aut','aut','win','win','win','spr','spr','spr','sum'][m],r.day?'day':'night'];
  if(hr>=5&&hr<8)r.on.push('dawn');
  if(hr>=5&&hr<12)r.on.push('am');if(hr>=12&&hr<17)r.on.push('pm');if(hr>=17&&hr<21)r.on.push('eve');if(hr>=21||hr<5)r.on.push('late');
  if(r.temp>=18)r.on.push('warm');if(r.temp>=9&&r.temp<=24)r.on.push('mild');if(r.temp<13)r.on.push('cool');
  if(tod>=5)r.on.push('wet');
  if(r.windy)r.on.push('blowy');
  x=(Date.UTC(+day.slice(0,4),+day.slice(5,7)-1,+day.slice(8,10),+d.down[di].slice(11,13),+d.down[di].slice(14,16))-n.getTime())/3600000;
  if(r.day&&x>=3&&next6<.1&&top(h.w,k+1,k+5)<51&&!r.raining&&!r.damp)r.on.push('dry');
  for(i=di-1,x=0;i>=0&&d.rain[i]<1;i--)x++;
  if(i>=0&&x>=4&&tod>=1){r.on.push('spell');r.dryDays=x}
  /* ---- one useful extra, if there is one */
  r.x='';
  if(r.bad.length>1)r.x='Also: '+r.bad[1].t.charAt(0).toLowerCase()+r.bad[1].t.slice(1)+'.';
  if(r.bad.length)r.x=(r.x?r.x+' ':'')+D.CHECK;
  else if(r.temp<=2)r.x='Watch for ice on the road.';
  else{
    if(!r.raining&&!r.damp)for(i=k+2;i<=k+7&&i<h.r.length;i++)if(h.r[i]>=.3){r.x='It may rain from about '+hour(h.t[i-1])+'.';break}
    if(!r.x&&r.day&&hr>=8&&hr<16&&d.uv[di]>=6&&!r.raining)r.x='Hats and sunscreen: the UV gets to '+Math.round(d.uv[di])+' today.';
    if(!r.x&&(r.raining||r.damp))for(i=k+2;i<=k+9&&i+1<h.r.length;i++)if(h.r[i]<.1&&h.r[i+1]<.1){r.x='It should ease off by about '+hour(h.t[i-1])+'.';break}
  }
  r.name=name(r,rate);return r;
}
function hour(t){var h=+t.slice(11,13);return (h%12||12)+(h<12?' am':' pm')}
function name(r,rate){
  var k=r.k[0];if(k==='afterstorm')k=r.k[1];
  if(r.bad.length)return r.bad[0].t;
  if(k==='wind')return r.day?'Windy':'A windy night';
  if((k==='rain'||k==='heavy')&&r.windy)return 'Wet and windy';
  return {rain:'Raining',drizzle:'Drizzling',shower:'Showers',heavy:'Pouring',damp:'Rain on and off',snow:'Snowing',fog:'Foggy',hot:'Hot',frost:'Frosty',sun:'Sunny',part:'Sun and cloud',cloud:'Cloudy',clearnight:'A clear night',cloudnight:'A cloudy night'}[k]||'';
}

/* ============================== WORDS ============================== */
function hash(s){var h=5381,i;for(i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return h.toString(36)}
var line={key:'',at:0,t:''};
function suits(r){
  var L=D.LINES,i,j,a,ok,o=[];
  for(i=0;i<L.length;i++){
    a=L[i][0].split(' ');ok=false;for(j=0;j<a.length;j++)if(has(r.k,a[j]))ok=true;if(!ok)continue;
    if(L[i][1]){a=L[i][1].split(' ');for(j=0;j<a.length;j++)if(!has(r.on,a[j]))ok=false}
    if(ok)o.push(L[i]);
  }
  return o;
}
/* the line stays for a while, then gives way to one not seen lately */
function words(r){
  var key=r.k.join(' ')+(r.day?'d':'n'),swap=demo?6000:sets().swap*60000,seen,all,pool,i,x,first;
  if(line.key===key&&now()-line.at<swap&&line.t)return line.t;
  seen=demo?demo.seen:lsg(NK)||[];if(!(seen instanceof Array))seen=[];all=suits(r);pool=[];first=[];
  for(i=0;i<all.length;i++){x=seen.indexOf(hash(all[i][2]));if(x<0){pool.push(all[i]);if(/spell/.test(all[i][1]))first.push(all[i])}}
  if(first.length)pool=first;
  if(!pool.length){all.sort(function(a,b){return seen.indexOf(hash(a[2]))-seen.indexOf(hash(b[2]))});pool=all.slice(0,Math.max(1,Math.ceil(all.length/3)))}
  if(!pool.length)return '';
  x=pool[Math.floor(Math.random()*pool.length)][2];i=hash(x);
  if(has(seen,i))seen.splice(seen.indexOf(i),1);seen.push(i);while(seen.length>220)seen.shift();
  if(demo)demo.seen=seen;else lss(NK,seen);
  if(r.dryDays)x=x.replace(/first proper rain in \{n\}/,'first proper rain in '+(r.dryDays+1)).replace('{n}',r.dryDays);
  line={key:key,at:now(),t:x};return x;
}

/* ============================== DRAWING ==============================
   Everything that moves is one flat layer sliding, swaying or fading, so
   an old screen can hand it to its graphics chip. No flashing lightning. */
function svg(vb,s,c,par){return '<svg'+(c?' class="'+c+'"':'')+' xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'"'+(par?' preserveAspectRatio="'+par+'"':'')+' aria-hidden="true">'+s+'</svg>'}
function uri(s){return "url('data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s).replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29')+"')"}
var CL='M10 70 Q4 46 34 44 Q44 16 84 22 Q112 -4 150 18 Q196 8 206 40 Q246 40 250 70 Z';
function cloud(x,y,s,f,o){return '<path d="'+CL+'" transform="translate('+x+' '+y+') scale('+s+')" fill="'+f+'"'+(o?' opacity="'+o+'"':'')+'/>'}
function leaf(x,y,l,w,a,f){return '<path fill="'+f+'" transform="translate('+x+' '+y+') rotate('+a+')" d="M0 0Q'+(-w)+' '+(-l*.5)+' 0 '+(-l)+'Q'+w+' '+(-l*.5)+' 0 0Z"/>'}
/* the big picture, top right */
function sunny(hot){
  var i,s='';for(i=0;i<12;i++)s+='<path d="M0 -92L0 -'+(i%2?112:122)+'" transform="rotate('+i*30+')"/>';
  return '<div class="bs-e bs-turn">'+svg('-130 -130 260 260','<g fill="none" stroke="'+(hot?'#ff9f45':'#ffd166')+'" stroke-width="11" stroke-linecap="round">'+s+'</g>')+'</div>'
    +'<div class="bs-e">'+svg('-130 -130 260 260','<circle r="126" fill="#ffd166" opacity=".10"/><circle r="104" fill="#ffd166" opacity=".14"/><circle r="70" fill="'+(hot?'#ff9f45':'#ffd166')+'"/><circle r="70" fill="#fff3c4" opacity=".35" cx="-10" cy="-10"/>')+'</div>';
}
var CROSS=[[-8,-88,7.5],[18,72,8.5],[-62,2,7.5],[52,-22,6.5],[34,20,3.6]];
function emblem(r){
  var k=r.k[0],s='',i,wet=r.raining||r.damp,dry=!r.bad.length||r.bad[0].id==='heat'||r.bad[0].id==='cold',dark=wet||!dry,a=dark?'#9fb3c2':'#eef4f7',b=dark?'#7f95a6':'#cfdde5';
  if(r.k[0]==='afterstorm')k=r.sky;
  if(!r.day&&!wet&&!r.snowing&&k!=='fog'&&r.sky==='clearnight'){
    for(i=0;i<5;i++)s+='<circle cx="'+CROSS[i][0]+'" cy="'+CROSS[i][1]+'" r="'+CROSS[i][2]*2.6+'" fill="#dfe9ff" opacity=".14"/><circle cx="'+CROSS[i][0]+'" cy="'+CROSS[i][1]+'" r="'+CROSS[i][2]+'" fill="#ffffff"/>';
    return '<div class="bs-e bs-breathe">'+svg('-130 -130 260 260',s)+'</div>';
  }
  if(!r.day){a=dark?'#7d8fa3':'#a9b8c9';b=dark?'#64778c':'#8798ab'}
  if(r.day&&!dark&&(r.sky==='sun'||k==='hot'))return sunny(k==='hot'||r.temp>=26);
  if(r.day&&(r.sky==='part'&&!dark||k==='shower'))s='<div class="bs-e bs-peek">'+sunny(false)+'</div>';
  s+='<div class="bs-e bs-bob">'+svg('-130 -130 260 260',cloud(-104,-60,.62,b)+cloud(-122,-34,.95,a))+'</div>';
  if(k==='fog')s+='<div class="bs-e bs-bob2">'+svg('-130 -130 260 260','<g stroke="'+a+'" stroke-width="13" stroke-linecap="round" opacity=".85"><path d="M-100 58H70M-70 86H104M-104 114H40"/></g>')+'</div>';
  else if(r.snowing){for(k='',i=0;i<6;i++)k+='<circle cx="'+(-80+i*32)+'" cy="'+(62+(i%2)*32)+'" r="9" fill="#ffffff"/>';s+='<div class="bs-e bs-bob2">'+svg('-130 -130 260 260',k)+'</div>'}
  else if(wet){for(k='',i=0;i<5;i++)k+='<path d="M'+(-78+i*38)+' '+(56+(i%2)*26)+'q-13 24 0 30q13 -6 0 -30z"/>';s+='<div class="bs-e bs-drip">'+svg('-130 -130 260 260','<g fill="#8fd3ff">'+k+'</g>')+'</div>'}
  else if(r.windy)s+='<div class="bs-e bs-bob2">'+svg('-130 -130 260 260','<g fill="none" stroke="#dbe9f1" stroke-width="10" stroke-linecap="round"><path d="M-118 58H52q26 0 26 -20q0 -16 -16 -16M-90 86H92q24 0 24 18q0 16 -18 16M-60 112H20"/></g>')+'</div>';
  return s;
}
/* the garden: each plant is its own little picture, swaying from its foot */
var G1='#3f8f4f',G2='#2f7340',G3='#66b35a',G4='#8fcf6b';
function P(c,l,w,vb,s,sway){return '<div class="bs-p '+(sway||'')+' '+c+'" style="left:'+l+'%;width:'+w+'%">'+svg(vb,s,'','xMidYMax meet')+'</div>'}
function flax(){var s='',A=[-58,-44,-31,-20,-9,3,14,26,39,53],i;for(i=0;i<A.length;i++)s+=leaf(100+A[i]*.25,200,120+((i*37)%50),7,A[i],i%3?G2:G1);
  return s+'<path d="M104 190Q112 90 132 26" stroke="#5a2b2b" stroke-width="4" fill="none"/><g fill="#b5402f"><ellipse cx="140" cy="36" rx="9" ry="4" transform="rotate(-38 140 36)"/><ellipse cx="121" cy="50" rx="9" ry="4" transform="rotate(38 121 50)"/><ellipse cx="136" cy="62" rx="9" ry="4" transform="rotate(-38 136 62)"/><ellipse cx="117" cy="78" rx="8" ry="4" transform="rotate(38 117 78)"/></g>'}
function sunflower(){var s='<path d="M60 220Q56 130 60 62" stroke="'+G2+'" stroke-width="8" fill="none"/>'+leaf(58,170,58,17,-62,G1)+leaf(60,140,58,17,60,G3),i;for(i=0;i<14;i++)s+='<ellipse cx="60" cy="24" rx="8" ry="19" fill="'+(i%2?'#ffc233':'#ffb000')+'" transform="rotate('+i*25.7+' 60 54)"/>';return s+'<circle cx="60" cy="54" r="19" fill="#5b3a1e"/><circle cx="60" cy="54" r="11" fill="#7a5230"/>'}
function tomato(){return '<path d="M50 200V40" stroke="#8a6a45" stroke-width="5"/><path d="M50 196Q40 120 52 52" stroke="'+G2+'" stroke-width="5" fill="none"/>'+leaf(48,160,46,14,-70,G1)+leaf(47,128,46,14,66,G1)+leaf(48,100,42,13,-62,G3)+leaf(50,76,38,12,58,G3)+leaf(52,56,30,10,-20,G4)+'<g fill="#d63b2f"><circle cx="28" cy="156" r="11"/><circle cx="70" cy="142" r="12"/><circle cx="32" cy="112" r="9"/></g><circle cx="68" cy="104" r="8" fill="#e98a2b"/>'}
function daffs(){var s='',X=[30,58,88],i;for(i=0;i<3;i++){s+='<path d="M'+X[i]+' 130V'+(58-i%2*16)+'" stroke="'+G1+'" stroke-width="5"/>'+leaf(X[i]-4,130,62,6,-12,G2)+leaf(X[i]+4,130,56,6,14,G1);for(var j=0;j<6;j++)s+='<ellipse cx="'+X[i]+'" cy="'+(40-i%2*16)+'" rx="6" ry="11" fill="#ffd84d" transform="rotate('+j*60+' '+X[i]+' '+(52-i%2*16)+')"/>';s+='<circle cx="'+X[i]+'" cy="'+(52-i%2*16)+'" r="7" fill="#f39a1d"/>'}return s}
function pumpkin(){return leaf(40,96,54,20,-40,G2)+leaf(92,96,54,20,44,G1)+'<g fill="#e07b1f"><ellipse cx="46" cy="76" rx="24" ry="27"/><ellipse cx="86" cy="76" rx="24" ry="27"/></g><ellipse cx="66" cy="76" rx="22" ry="29" fill="#f39233"/><path d="M66 48q-2 -12 8 -18" stroke="#5f7a35" stroke-width="7" fill="none" stroke-linecap="round"/>'}
function beet(){var s='',A=[-36,-20,-4,12,28],i;for(i=0;i<5;i++)s+=leaf(60+A[i]*.4,120,92-Math.abs(A[i])*.5,19,A[i],i%2?G1:G2)+'<path d="M'+(60+A[i]*.4)+' 120l0 -70" transform="rotate('+A[i]+' '+(60+A[i]*.4)+' 120)" stroke="#e24a6a" stroke-width="4"/>';return s}
function lettuce(){var s='',i,j;for(i=0;i<3;i++){for(j=0;j<5;j++)s+='<circle cx="'+(34+i*66+(j-2)*9)+'" cy="'+(44-(2-Math.abs(j-2))*8)+'" r="13" fill="'+(j%2?G3:G4)+'"/>';s+='<circle cx="'+(34+i*66)+'" cy="42" r="12" fill="#b9e58c"/>'}return s}
var TED='<g fill="#c27a35"><g class="bs-tail"><circle cx="30" cy="36" r="14"/><circle cx="42" cy="28" r="13"/><circle cx="24" cy="48" r="10"/><circle cx="53" cy="33" r="10"/></g><rect x="44" y="66" width="8" height="27" rx="4"/><rect x="82" y="66" width="8" height="27" rx="4"/><circle cx="46" cy="56" r="19"/><circle cx="62" cy="54" r="19"/><circle cx="78" cy="54" r="20"/><circle cx="88" cy="48" r="17"/><circle cx="82" cy="66" r="13"/><circle cx="54" cy="66" r="13"/><circle cx="96" cy="34" r="16"/><circle cx="86" cy="38" r="13"/><path d="M84 24L86 8L97 19ZM98 18L108 7L108 24Z"/><path d="M106 30Q118 32 121 38Q119 44 106 43Z"/></g><circle cx="84" cy="60" r="14" fill="#e2a864"/><circle cx="120" cy="37" r="3.4" fill="#22170f"/><circle cx="103" cy="30" r="3" fill="#22170f"/>';
var COAT='<path d="M36 44Q62 28 92 40L98 68Q66 82 34 70Z" fill="#ffd13b"/><path d="M66 33V78" stroke="#e0ac12" stroke-width="3"/>';
var RURU='<path d="M30 140V96" stroke="#6b5138" stroke-width="12"/><ellipse cx="30" cy="62" rx="24" ry="36" fill="#5d4632"/><ellipse cx="30" cy="72" rx="15" ry="22" fill="#8a6d4e"/><circle cx="30" cy="38" r="22" fill="#5d4632"/>';
var EYES='<g fill="#ffd94a"><circle cx="21" cy="37" r="8"/><circle cx="39" cy="37" r="8"/></g><circle cx="21" cy="37" r="4" fill="#1a120b"/><circle cx="39" cy="37" r="4" fill="#1a120b"/><path d="M27 44h6l-3 7z" fill="#d9c7a0"/>';
var SNAIL='<path d="M8 50Q30 52 66 50Q80 48 80 32" stroke="#d7b98a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M78 30l-4 -12M83 30l4 -12" stroke="#d7b98a" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="30" r="20" fill="#a8643a"/><path d="M38 30m-12 0a12 12 0 1 1 12 12a8 8 0 1 1 6 -13" stroke="#e8b27d" stroke-width="4" fill="none"/>';
var GAZEBO='<path d="M10 44L70 8L130 44Z" fill="#e4574c"/><path d="M50 44L70 8L90 44Z" fill="#fff4e6"/><path d="M18 44V112M122 44V112M52 44V104M88 44V104" stroke="#e8edf1" stroke-width="5"/>';
function wash(){var s='<path d="M12 12Q160 34 308 12" stroke="#f4f7f9" stroke-width="3" fill="none"/>',A=[['#ef6f5e','M0 0H44V50H0Z'],['#fff4e6','M8 0H46L58 16L48 24V54H6V24L-4 16Z'],['#4fa3d8','M0 0H56V40H0Z'],['#f6c445','M0 0H18V34L30 44H12L0 34Z']],X=[34,100,180,256],i,o='<div class="bs-p" style="left:0;width:100%">'+svg('0 0 320 130','<path d="M12 8V130M308 8V130" stroke="#7a6047" stroke-width="7"/>'+s,'','none')+'</div>';
  for(i=0;i<4;i++)o+='<div class="bs-cl bs-c'+i%2+'" style="left:'+X[i]/3.2+'%">'+svg('-6 0 66 58','<path d="'+A[i][1]+'" fill="'+A[i][0]+'"/>')+'</div>';return '<div class="bs-wash">'+o+'</div>'}
function garden(r){
  var se=r.on[0],h='',wet=r.raining||r.damp,cold=r.temp<=2||r.snowing,pud=wet||has(r.k,'after');
  h+='<div class="bs-hill">'+svg('0 0 100 30','<path d="M0 12Q22 2 48 9T100 5V30H0Z" fill="'+(cold?'#c9d8e0':'#3c6b39')+'"/><path d="M0 18Q30 9 60 15T100 13V30H0Z" fill="'+(cold?'#6f8a9a':'#2c5530')+'"/>','','none')+'</div>';
  if(r.day&&!wet&&!r.snowing&&!r.bad.length&&r.temp>2&&(has(r.on,'dry')||r.windy))h+=wash();
  h+=P('',1,15,'0 0 200 200',flax(),'bs-s1');
  h+=P('',17,16,'0 0 200 62',lettuce(),'bs-s3');
  if(se==='sum')h+=P('',88,9,'0 0 120 220',sunflower(),'bs-s2')+P('',80,8,'0 0 100 200',tomato(),'bs-s1');
  else if(se==='spr')h+=P('',84,13,'0 0 120 130',daffs(),'bs-s2');
  else if(se==='aut')h+=P('',84,12,'0 0 132 104',pumpkin(),'bs-s3');
  else h+=P('',85,11,'0 0 120 120',beet(),'bs-s2');
  if(pud)h+='<div class="bs-pud">'+svg('0 0 200 40','<ellipse cx="100" cy="20" rx="98" ry="17" fill="#6fa9c9"/><ellipse cx="86" cy="16" rx="60" ry="8" fill="#a9d4ea" opacity=".6"/>')+(wet?'<i class="bs-rip"></i><i class="bs-rip b"></i>':'')+'</div>';
  if(r.bad.length)return h;
  if(r.day)h+='<div class="bs-ted">'+svg('0 0 130 100',TED+(r.raining?COAT:''))+'</div>';
  else if(!wet&&!r.windy)h+='<div class="bs-ruru">'+svg('0 0 60 140',RURU)+'<div class="bs-eyes">'+svg('0 0 60 140',EYES)+'</div></div>';
  if(wet)h+='<div class="bs-snail">'+svg('0 0 96 58',SNAIL)+'</div>';
  if(r.windy&&r.day)h+='<div class="bs-gaz"><div class="bs-roll">'+svg('0 0 140 120',GAZEBO)+'</div></div>';
  return h;
}
function scene(r,photo){
  var h='',i,s,wet=r&&(r.raining||r.damp),n,mood;
  if(!r)return {sky:'none',h:'',g:''};
  mood=r.bad.length&&r.bad[0].id!=='heat'&&r.bad[0].id!=='cold'?'grim':wet?'rain':r.snowing||r.temp<=2?'ice':r.k[0]==='fog'?'fog':r.day?(r.k[0]==='hot'||r.temp>=30?'hot':r.sky==='cloud'||(r.k[0]==='wind'&&r.sky!=='sun')?'cloud':'sun'):r.sky==='clearnight'?'night':'dim';
  if(!r.day)mood+=' dark';
  if(!r.day&&r.sky==='clearnight'&&!wet&&!r.snowing){for(s='',i=0;i<46;i++)s+='<circle cx="'+(i*197%1000)+'" cy="'+(i*331%700)+'" r="'+(1.6+i%4*.8)+'" fill="#fff" opacity="'+(.35+i%5*.13)+'"/>';h+='<div class="bs-l">'+svg('0 0 1000 1000',s,'','xMidYMin slice')+'</div>'}
  n=wet||r.sky==='cloud'||r.sky==='cloudnight'?3:r.sky==='part'?2:0;
  for(i=0;i<n;i++)h+='<div class="bs-fly bs-f'+i+'">'+svg('0 0 250 72','<path d="'+CL+'" fill="#fff"/>')+'</div>';
  if(wet)h+='<div class="bs-rain'+(r.windy?' slant':'')+'"><i class="a"></i>'+(r.k[0]==='drizzle'||r.damp?'':'<i class="b"></i>')+'</div>';
  if(r.snowing)h+='<div class="bs-rain snow"><i class="a"></i><i class="b"></i></div>';
  if(r.k[0]==='fog')h+='<i class="bs-mist"></i><i class="bs-mist b"></i>';
  if(r.windy)h+='<div class="bs-gust">'+svg('0 0 600 200','<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"><path d="M10 60H420q40 0 40 -26q0 -20 -20 -20M120 100H540q36 0 36 24q0 20 -22 20M40 140H300"/></g>')+'</div>';
  return {sky:mood,h:h,g:sets().garden?garden(r):''};
}
var STREAK='<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><g stroke="#dff1ff" stroke-width="3" stroke-linecap="round">'+(function(){var s='',i;for(i=0;i<9;i++){var x=(i*67+13)%200,y=(i*113+9)%160;s+='<path d="M'+x+' '+y+'v'+(20+i%3*9)+'"/>'}return s})()+'</g></svg>';
var FLAKE='<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><g fill="#fff">'+(function(){var s='',i;for(i=0;i<9;i++)s+='<circle cx="'+((i*67+13)%190+5)+'" cy="'+((i*113+9)%190+5)+'" r="'+(3+i%3*1.6)+'"/>';return s})()+'</g></svg>';

/* each rule that starts with ~ is written twice, once with -webkit- */
function css(){
  var c=[],A='#rest ';
  function r(s){c.push(s)}
  function kf(n,b){c.push('@-webkit-keyframes '+n+'{'+b.replace(/transform/g,'-webkit-transform')+'}');c.push('@keyframes '+n+'{'+b+'}')}
  function an(sel,v){r(A+sel+'{-webkit-animation:'+v+';animation:'+v+'}')}
  function pre(sel,p,v){r(A+sel+'{-webkit-'+p+':'+v+';'+p+':'+v+'}')}
  /* layers: sky, then the screen's own shade, then the garden, then the words */
  r(A+'#bsky,'+A+'#bgard{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none}');
  r(A+'#bsky svg,'+A+'#bgard svg{display:block;width:100%;height:100%;overflow:visible}');
  r(A+'#bsky .bs-l,'+A+'#bsky .bs-e{position:absolute;left:0;top:0;width:100%;height:100%}');
  r('#rest.bright.nophoto .bs-bg{position:absolute;left:0;top:0;right:0;bottom:0}');
  [['sun','#1a6a99','#3f93b3','#79b7a8'],['hot','#236f96','#a8743f','#dba253'],['cloud','#3d5a6e','#5b7889','#7d9592'],['rain','#24404f','#35596a','#4f7a7c'],['fog','#55666f','#76868c','#8c9a97'],['ice','#33566e','#5a7f95','#8fa9b4'],['grim','#1d2a35','#2f3f4b','#46535a'],['night','#070d22','#14204a','#2a3767'],['dim','#131c2e','#22304a','#35455f'],['none','#16233a','#2b4766','#c9765a']].forEach(function(m){
    r('#rest.bright.nophoto .bs-bg.'+m[0]+'{background:'+m[1]+';background:-webkit-linear-gradient(top,'+m[1]+','+m[2]+' 55%,'+m[3]+');background:linear-gradient(to bottom,'+m[1]+','+m[2]+' 55%,'+m[3]+')}')});
  r('#rest.bright.nophoto .bs-bg.dark{background:#0d1626;background:-webkit-linear-gradient(top,#0a1122,#16233a 60%,#24364c);background:linear-gradient(to bottom,#0a1122,#16233a 60%,#24364c)}');
  r('#rest.bright .bs-shade{position:absolute;left:0;right:0;top:0;height:62%;background:-webkit-linear-gradient(top,rgba(6,14,26,.56),rgba(6,14,26,.36) 60%,rgba(6,14,26,0));background:linear-gradient(to bottom,rgba(6,14,26,.56),rgba(6,14,26,.36) 60%,rgba(6,14,26,0))}#rest.bright.nophoto .bs-shade{display:none}');
  r(A+'.bs-fly{position:absolute;left:-60%;width:60%;opacity:.13;height:17%}'+A+'.bs-f0{top:3%}'+A+'.bs-f1{top:22%;width:46%}'+A+'.bs-f2{top:12%;width:70%}');
  kf('bsfly','from{transform:translate3d(0,0,0)}to{transform:translate3d(330%,0,0)}');
  an('.bs-f0','bsfly 170s linear -40s infinite');an('.bs-f1','bsfly 230s linear -150s infinite');an('.bs-f2','bsfly 290s linear -90s infinite');
  /* rain and snow: two tall sheets of streaks sliding down by one tile */
  r(A+'.bs-rain{position:absolute;left:-8%;right:-8%;top:0;bottom:0}'+A+'.bs-rain.slant{left:-28%;right:-28%}');pre('.bs-rain','transform','skewX(-4deg)');pre('.bs-rain.slant','transform','skewX(-17deg)');
  r(A+'.bs-rain i{position:absolute;left:0;right:0;top:-420px;bottom:0;opacity:.34;background-image:'+uri(STREAK)+';background-size:260px 260px}'+A+'.bs-rain .b{opacity:.2;background-size:400px 400px}');
  r(A+'.bs-rain.snow i{opacity:.7;background-image:'+uri(FLAKE)+'}'+A+'.bs-rain.snow .b{opacity:.4}');
  kf('bsra','from{transform:translate3d(0,0,0)}to{transform:translate3d(0,260px,0)}');kf('bsrb','from{transform:translate3d(0,0,0)}to{transform:translate3d(0,400px,0)}');
  an('.bs-rain .a','bsra .95s linear infinite');an('.bs-rain .b','bsrb 1.1s linear infinite');an('.bs-rain.snow .a','bsra 11s linear infinite');an('.bs-rain.snow .b','bsrb 13s linear infinite');
  r(A+'.bs-mist{position:absolute;left:-40%;width:180%;top:22%;height:26%;background:-webkit-linear-gradient(top,rgba(255,255,255,0),rgba(255,255,255,.3),rgba(255,255,255,0));background:linear-gradient(to bottom,rgba(255,255,255,0),rgba(255,255,255,.3),rgba(255,255,255,0))}'+A+'.bs-mist.b{top:58%;height:34%}');
  kf('bsmist','0%,100%{transform:translate3d(-8%,0,0)}50%{transform:translate3d(8%,18%,0)}');an('.bs-mist','bsmist 60s ease-in-out infinite');
  r(A+'.bs-gust{position:absolute;left:-70%;top:30%;width:60%;height:16%}');kf('bsgust','0%{transform:translate3d(0,0,0)}35%,100%{transform:translate3d(330%,20%,0)}');an('.bs-gust','bsgust 11s ease-in infinite');
  /* the big picture, top right */
  r(A+'#bemb{position:absolute;pointer-events:none}'+A+'#bemb .bs-e{position:absolute;left:0;top:0;width:100%;height:100%}'+A+'#bemb svg{display:block;width:100%;height:100%;overflow:visible}');
  r(A+'#bemb .bs-peek{left:28%;top:-5%;width:76%;height:76%}');
  kf('bsturn','from{transform:rotate(0)}to{transform:rotate(360deg)}');an('.bs-turn','bsturn 160s linear infinite');
  kf('bsbob','0%,100%{transform:translate3d(-2%,0,0)}50%{transform:translate3d(3%,-3%,0)}');an('.bs-bob','bsbob 14s ease-in-out infinite');an('.bs-bob2','bsbob 9s ease-in-out infinite');
  kf('bsdrip','0%{transform:translate3d(0,-10%,0);opacity:0}30%{opacity:1}80%{opacity:1}100%{transform:translate3d(0,10%,0);opacity:0}');an('.bs-drip','bsdrip 2.6s linear infinite');
  kf('bsbr','0%,100%{opacity:1}50%{opacity:.6}');an('.bs-breathe','bsbr 7s ease-in-out infinite');
  /* the garden */
  r(A+'#bgard{top:auto;height:15%}'+A+'.bs-hill{position:absolute;left:-2%;right:-2%;bottom:0;height:42%}');
  r(A+'.bs-p{position:absolute;bottom:26%;height:74%}');
  ['.bs-s1','.bs-s2','.bs-s3'].forEach(function(s){pre(s,'transform-origin','50% 100%')});
  kf('bssw','0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(2deg)}');kf('bsblow','0%,100%{transform:rotate(7deg)}45%{transform:rotate(17deg)}60%{transform:rotate(12deg)}');
  an('.bs-s1','bssw 7s ease-in-out infinite');an('.bs-s2','bssw 9s ease-in-out -3s infinite');an('.bs-s3','bssw 11s ease-in-out -5s infinite');
  an('.gale .bs-s1','bsblow 2.8s ease-in-out infinite');an('.gale .bs-s2','bsblow 3.4s ease-in-out -1s infinite');
  r(A+'.bs-wash{position:absolute;right:23%;width:36%;bottom:30%;height:66%;max-width:520px}'+A+'.bs-wash .bs-p{bottom:0;height:100%}'+A+'.bs-cl{position:absolute;top:13%;width:17%;height:44%}');
  pre('.bs-cl','transform-origin','50% 0');kf('bscl','0%,100%{transform:rotate(-3deg)}50%{transform:rotate(5deg)}');kf('bsflap','0%,100%{transform:rotate(-52deg)}50%{transform:rotate(-74deg)}');
  an('.bs-c0','bscl 5s ease-in-out infinite');an('.bs-c1','bscl 6s ease-in-out -2s infinite');an('.gale .bs-cl','bsflap 1.5s ease-in-out infinite');
  r(A+'.bs-ted{position:absolute;right:21%;width:13%;height:54%;bottom:13%;max-width:180px}'+A+'.bs-pud{position:absolute;right:9%;width:26%;height:13%;bottom:10%;max-width:340px}');
  r(A+'.bs-rip{position:absolute;left:38%;top:20%;width:24%;height:56%;border:3px solid rgba(255,255,255,.85);border-radius:50%}'+A+'.bs-rip.b{left:62%;top:34%}');
  kf('bsrip','0%{transform:scale(.1);opacity:1}100%{transform:scale(1.5);opacity:0}');an('.bs-rip','bsrip 2.4s ease-out infinite');an('.bs-rip.b','bsrip 2.4s ease-out -1.1s infinite');
  r(A+'.bs-snail{position:absolute;left:0;width:7%;height:20%;bottom:6%;max-width:84px}');kf('bssnail','from{transform:translate3d(-110%,0,0)}to{transform:translate3d(1150%,0,0)}');an('.bs-snail','bssnail 900s linear -200s infinite');
  r(A+'.bs-ruru{position:absolute;right:22%;width:7%;height:72%;bottom:24%;max-width:74px}'+A+'.bs-eyes{position:absolute;left:0;top:0;width:100%;height:100%}');
  kf('bsblink','0%,46%,48%,94%,96%,100%{opacity:1}47%,95%{opacity:0}');an('.bs-eyes','bsblink 13s linear infinite');
  r(A+'.bs-gaz{position:absolute;left:-22%;width:16%;height:54%;bottom:22%;max-width:190px}'+A+'.bs-roll{width:100%;height:100%}');
  kf('bsgaz','0%,55%{transform:translate3d(0,0,0)}100%{transform:translate3d(800%,0,0)}');an('.bs-gaz','bsgaz 48s linear -20s infinite');
  kf('bsroll','from{transform:rotate(0)}to{transform:rotate(360deg)}');an('.bs-roll','bsroll 3.6s linear infinite');
  /* the words */
  r(A+'#bwords{position:absolute;left:6%;right:5%;top:5%;text-shadow:0 2px 12px rgba(0,0,0,.55)}#rest.night #bwords,#rest.night #bemb{opacity:.85}#rest.night #bgard{opacity:.5}');
  r(A+'#bemb{right:5%;top:4%;width:128px;height:128px}');
  r(A+'.bw-t{font-size:76px;font-weight:900;line-height:1;letter-spacing:-.03em}'+A+'.bw-n{font-size:28px;font-weight:900;line-height:1.2;margin-top:2px}'+A+'.bw-l{font-size:26px;font-weight:800;line-height:1.28;margin-top:10px}'+A+'.bw-x{font-size:19px;font-weight:700;line-height:1.3;margin-top:8px;opacity:.95}'+A+'.bw-s{font-size:14px;font-weight:700;margin-top:6px;opacity:.75}');
  r(A+'#bwords.plain .bw-b{background:#ffc53d;color:#1c1406;text-shadow:none;border-radius:20px;padding:12px 18px;margin-top:12px}'+A+'#bwords.plain .bw-l{margin-top:0}');
  r('@media (min-width:700px){'+A+'#bemb{width:210px;height:210px}'+A+'.bw-t{font-size:120px}'+A+'.bw-n{font-size:42px}'+A+'.bw-l{font-size:36px}'+A+'.bw-x{font-size:26px}'+A+'.bw-s{font-size:18px}}');
  r('html.fit #rest #bemb{width:330px;height:330px;top:3%}html.fit #rest .bw-t{font-size:200px}html.fit #rest .bw-n{font-size:60px}html.fit #rest .bw-l{font-size:54px;margin-top:16px}html.fit #rest .bw-x{font-size:36px}html.fit #rest .bw-s{font-size:24px}html.fit #rest #bwords.plain .bw-b{border-radius:32px;padding:22px 32px}');
  /* sideways screens: the weather has the right half */
  r('@media (min-width:900px) and (orientation:landscape){'+A+'#bwords{left:54%;right:4%;top:9%}#rest.bright .rcard{right:50%}}');
  /* both blocks of words drift together, so nothing sits still on the screen */
  kf('bsdrift','0%,100%{transform:translate(0,0)}25%{transform:translate(16px,-10px)}50%{transform:translate(-14px,-30px)}75%{transform:translate(12px,-18px)}');
  r('#rest.bright .rcard{bottom:14%;-webkit-animation:bsdrift 120s ease-in-out infinite;animation:bsdrift 120s ease-in-out infinite}');an('#bwords','bsdrift 120s ease-in-out infinite');an('#bemb','bsdrift 120s ease-in-out infinite');
  /* the letters of the word clock make room for the line above them */
  r('html.fit #rest.bright .wclk{font-size:33px;margin-bottom:4px}');
  /* when there isn't room, things step aside one at a time (see fit) */
  r('#rest.b-x .bw-x{display:none}#rest.b-m .rmoon{display:none}#rest.b-k .rkupu{display:none}');
  r('#rest.b-s .bw-t{font-size:64px}#rest.b-s .bw-n{font-size:24px}#rest.b-s .bw-l{font-size:21px}#rest.b-s #bemb{width:100px;height:100px}html.fit #rest.b-s .bw-t{font-size:140px}html.fit #rest.b-s .bw-n{font-size:48px}html.fit #rest.b-s .bw-l{font-size:42px;margin-top:8px}html.fit #rest.b-s #bemb{width:220px;height:220px}');
  r('#rest.b-t .bw-t,#rest.b-t .bw-n{display:inline-block;margin:0 .3em 0 0}#rest.b-t #bemb,#rest.b-t .bw-s{display:none}#rest.b-t #bwords{top:3%}#rest.b-t .bw-t{font-size:44px}html.fit #rest.b-t .bw-t{font-size:84px}');
  r('#rest.b-o .bw-l{display:none}#rest.b-o #bwords.plain .bw-l{display:block}');
  r('#rest.still #bsky *,#rest.still #bgard *,#rest.still #bemb *{-webkit-animation:none!important;animation:none!important}#rest.still .bs-gust,#rest.still .bs-gaz{display:none}#rest.still .bs-fly{left:0}#rest.still .bs-f1{left:55%}#rest.still .bs-snail{left:42%}');
  var e=doc.createElement('style');e.id='brightcss';e.appendChild(doc.createTextNode(c.join('\n')));(doc.head||doc.documentElement).appendChild(e);
}

/* ============================== ON SCREEN ============================== */
var rest=$('rest'),card=$('rcard'),els=null,drawn='',shown='',demo=null,slow=false,timed=false;
function build(){
  var a,b;if(els)return;css();
  function add(id,before){var e=doc.createElement('div');e.id=id;rest.insertBefore(e,before);return e}
  a=rest.firstChild;                              /* the screen's own shade */
  els={sky:add('bsky',a),gard:null,emb:null,words:null};b=a.nextSibling;
  els.gard=add('bgard',b);els.emb=add('bemb',b);els.words=add('bwords',b);
}
function resting(){return !rest.hidden}
function clear(){if(!els)return;els.sky.innerHTML=els.gard.innerHTML=els.emb.innerHTML=els.words.innerHTML='';drawn=shown='';cls(rest,'bright',false)}
function at(t){var d=new Date(t),h=d.getHours();return (h%12||12)+':'+two(d.getMinutes())+(h<12?' am':' pm')}
function show(){
  var s=sets(),o,r=null,w,sc,sig,h='',photo;
  if(!s.on&&!demo){clear();return}
  build();
  o=demo?demo.o:good();if(o)r=read(o);
  if(!r&&!demo&&!tried&&busy){clear();return}        /* first look: nothing to say until the answer comes */
  photo=!/(^| )nophoto( |$)/.test(rest.className);
  sig=r?[r.k.join(' '),r.day,r.sky,r.raining,r.damp,r.windy,r.temp<=2,r.temp>=26,r.on[0],has(r.on,'dry'),r.bad.length?r.bad[0].id:'',s.garden].join('|'):'none';
  if(sig!==drawn){
    drawn=sig;sc=scene(r,photo);
    els.sky.innerHTML='<div class="bs-bg '+sc.sky+'"></div>'+sc.h+'<div class="bs-shade"></div>';
    els.gard.innerHTML=sc.g;els.gard.className=r&&r.windy?'gale':'';els.emb.innerHTML=r?emblem(r):'';
  }
  if(r){
    w=r.bad.length?r.bad[0].s:words(r);
    h='<div class="bw-t">'+r.temp+'&#176;</div><div class="bw-n">'+r.name+(demo?'':' in '+TOWNS[town()][0])+'</div><div class="bw-b"><div class="bw-l">'+w+'</div>'+(r.x?'<div class="bw-x">'+r.x+'</div>':'')+'</div>'
      +'<div class="bw-s">'+(demo?'Just a preview. This isn\u2019t the real weather.':'Forecast from Open-Meteo.com, '+at(o.at))+'</div>';
  }else{
    w=Math.floor(now()/(s.swap*60000))%D.NONE.length;if(nz(null).getUTCHours()<6&&w===3)w=0;o=lsg(K);
    h='<div class="bw-b"><div class="bw-l">'+D.NONE[w]+'</div></div>'+(o&&o.at&&now()-o.at<864e5&&now()>o.at?'<div class="bw-s">The last forecast came at '+at(o.at)+'.</div>':'');
  }
  if(h!==shown){shown=h;els.words.innerHTML=h;els.words.className=r&&r.bad.length?'plain':''}
  cls(rest,'still',s.move==='still'||slow||calm());
  cls(rest,'bright',true);
  /* a danger has just come in under the word clock: ask for the big clock, to make room */
  if(r&&r.bad.length&&card.innerHTML.indexOf('wclk')>-1&&win.FridgeHome&&win.FridgeHome.restPaint){win.FridgeHome.restPaint();return}
  setTimeout(fit,30);setTimeout(fit,600);
}
function calm(){try{return !!(win.matchMedia&&win.matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
/* the words above must not run into the clock below */
function fit(){
  if(!els||!resting())return;
  var clock=card.getElementsByTagName('div')[0],spell=clock&&/wclk/.test(clock.className),turn=new Date().getMinutes()%4===1,   /* the word clock's minutes take turns: the line, then the moon and the word of the day */
      L=spell?(turn?['b-x','b-s','b-t','b-m','b-k','b-o']:['b-x','b-s','b-t','b-o','b-m','b-k']):['b-m','b-k','b-x','b-s','b-t','b-o'],i,w=els.words;
  for(i=0;i<L.length;i++)cls(rest,L[i],false);
  function clash(){
    var a=card.offsetTop,l=card.offsetLeft;
    if(l+card.offsetWidth<=w.offsetLeft)return w.offsetTop+w.offsetHeight>rest.clientHeight*.86||a<4;
    return w.offsetTop+w.offsetHeight+14>a;
  }
  for(i=0;i<L.length&&clash();i++)cls(rest,L[i],true);
}
/* a slow screen holds still: count the frames once, a few seconds in */
function pace(){
  if(timed||!win.requestAnimationFrame||sets().move!=='auto')return;timed=true;
  setTimeout(function(){
    var n=0,t0=now();if(!resting()||doc.hidden){timed=false;return}
    function f(){n++;if(doc.hidden||!resting()){timed=false;return}if(now()-t0<4000)win.requestAnimationFrame(f);else if(n/4<14){slow=true;show();panel()}}
    win.requestAnimationFrame(f);
  },6000);
}
/* index.html calls this each time the resting screen paints its words */
var Bright={
  on:function(){return !!sets().on},
  /* true when there's a danger to spell out: the word clock waits, so the words always have room */
  plain:function(){var o=demo?demo.o:sets().on?good():null,r=o?read(o):null;return !!(r&&r.bad.length)},
  paint:function(){get();show();pace()},
  demo:function(id,h,back){demo={o:sample(id,h),seen:[],back:back};line.key='';drawn='';var A=win.FridgeHome;if(A&&A.restNow)A.restNow();show()},
  read:read,suits:suits,sets:sets,LIMITS:LIMITS
};
win.Bright=Bright;
/* a tap ends a preview straight away, and goes back to the settings it came from */
var toSets=false;
rest.addEventListener('click',function(){
  var b=toSets||(demo&&demo.back);demo=null;toSets=false;line.key='';clear();
  if(b)setTimeout(function(){location.hash='roster';setTimeout(function(){var e=$('brightsec');if(e&&e.scrollIntoView)e.scrollIntoView()},150)},50);
},false);
setInterval(function(){
  if(!resting()){if(demo){demo=null;line.key='';drawn=''}return}
  if(demo)show();else get();
},demoEvery());
function demoEvery(){return 7000}
win.addEventListener('resize',function(){setTimeout(fit,200)},false);

/* ============================== SAMPLES ==============================
   Made-up weather for the preview buttons and for ?wx= in the address. */
var S={ /* temperature, code, cloud, wind, gusts, rain now, rain each hour before, rain each hour after */
  rain:['Rain',17,61,100,14,30,.5,1.2,.9],drizzle:['Drizzle',18,51,100,9,20,.1,.2,.2],shower:['Showers',19,80,60,16,34,.3,.4,.5],damp:['On and off',20,3,100,14,32,0,.4,.1],heavy:['Pouring',18,65,100,18,38,1.5,2,2],
  after:['Just after rain',19,2,55,10,20,0,.9,0],sun:['Sun',22,0,5,9,18,0,0,0],part:['Sun and cloud',21,2,50,10,22,0,0,0],cloud:['Cloud',19,3,100,10,22,0,0,0],hot:['Hot',27,0,8,8,16,0,0,0],
  wind:['Wind',19,2,55,38,64,0,0,0],wetwind:['Wet and windy',16,63,100,40,66,.6,1,1],fog:['Fog',12,45,100,3,8,0,0,0],cold:['Cold',7,1,10,8,16,0,0,0],frost:['Frost',1,0,0,2,5,0,0,0],snow:['Snow',0,73,100,8,18,.2,.3,.3],
  gale:['Strong wind',17,3,100,55,88,0,0,0],flood:['Heavy rain',17,65,100,30,55,2,6,6],thunder:['Thunder',19,95,100,22,48,.6,1,1],heat:['Very hot',31,0,5,8,16,0,0,0]
};
function sample(id,h){
  var a=S[id]||S.rain,t=nz(null),day,i,x,o={at:now(),town:town(),d:{c:{temperature_2m:a[1],apparent_temperature:a[1]-(id==='cold'||id==='frost'?2:0),relative_humidity_2m:70,precipitation:a[6],weather_code:a[2],cloud_cover:a[3],wind_speed_10m:a[4],wind_gusts_10m:a[5]},h:{t:[],r:[],g:[],w:[]},rain:[],up:[],down:[],uv:[],days:[]}};
  o.off=-new Date().getTimezoneOffset()*60;
  if(typeof h!=='number'||h!==h)h=id==='frost'?7:13;
  o.off+=Math.round((h-t.getUTCHours())*3600);
  if(id==='frost'||id==='cold'||id==='snow'){x=new Date(now()+o.off*1000);o.off+=Math.round((Date.UTC(x.getUTCFullYear(),6,15)-Date.UTC(x.getUTCFullYear(),x.getUTCMonth(),x.getUTCDate()))/1000)}
  t=new Date(now()+o.off*1000);t.setUTCMinutes(0);
  for(i=-24;i<=25;i++){x=new Date(t.getTime()+i*3600000).toISOString().slice(0,16);o.d.h.t.push(x);o.d.h.r.push(id==='after'?(i>-4&&i<0?a[7]:0):i<=0?(i>-6?a[7]:0):a[8]);o.d.h.g.push(a[5]);o.d.h.w.push(i<=0&&!a[7]?1:a[2]>=51||!a[8]?a[2]:3)}
  if(id==='after')for(i=0;i<o.d.h.w.length;i++)o.d.h.w[i]=2;
  for(i=-10;i<=1;i++){day=new Date(t.getTime()+i*864e5).toISOString().slice(0,10);o.d.days.push(day);o.d.rain.push(i===-2?4:0);o.d.up.push(day+'T06:10');o.d.down.push(day+(id==='frost'||id==='cold'||id==='snow'?'T17:20':'T20:40'));o.d.uv.push(id==='sun'||id==='hot'||id==='heat'?11:4)}
  return o;
}
(function(){
  var q=/[?&]wx=(\w+)/.exec(location.search),h=/[?&]at=(\d+)/.exec(location.search);
  if(q&&S[q[1]])setTimeout(function(){Bright.demo(q[1],h?+h[1]:NaN)},400);
  else if(/[?&]wx=now/.test(location.search))setTimeout(function(){if(win.FridgeHome)win.FridgeHome.restNow()},400);
})();

/* ============================== SETTINGS PANEL ==============================
   In the roster's Edit panel, so a grown-up's PIN is needed. */
function panel(){
  var el=$('brightui'),s=sets(),h='',k;if(!el)return;
  function row(l,k,o){var i,x='<div class="small"><b>'+l+'</b> ';for(i=0;i<o.length;i++)x+='<button type="button" class="btn'+(String(s[k])===String(o[i][0])?' on':'')+'" data-bs="'+k+'" data-v="'+o[i][0]+'">'+o[i][1]+'</button>';return x+'</div>'}
  h+=row('Weather','on',[[1,'On'],[0,'Off']])+row('Garden','garden',[[1,'On'],[0,'Off']])
    +row('Movement','move',[['auto','Choose for me'],['on','Moving'],['still','Still']])+(slow?'<p class="hint">This screen was a bit slow, so the picture is holding still.</p>':'')
    +row('New line every','swap',[[10,'10 minutes'],[20,'20 minutes'],[60,'Hour']])+row('Check the forecast every','every',[[15,'15 minutes'],[30,'30 minutes'],[60,'Hour']])
    +'<div class="small"><b>Town</b> '+TOWNS[town()][0]+' <a class="btn" href="weather.html" style="display:inline-block;text-decoration:none;color:inherit;line-height:32px">Change it on the Weather page</a></div>'
    +'<p class="hint">See it now. Tap the screen to come back.</p><div class="small"><button type="button" class="btn" data-bd="now">Today&#8217;s real weather</button>';
  for(k in S)h+='<button type="button" class="btn" data-bd="'+k+'">'+S[k][0]+'</button>';
  h+='<button type="button" class="btn" data-bd="clear22">A clear night</button><button type="button" class="btn" data-bd="rain22">A wet night</button></div>';
  if(el.innerHTML!==h)el.innerHTML=h;
}
if($('brightui')){
  $('brightui').addEventListener('click',function(e){
    var b=e.target,o,k,v,A=win.FridgeHome;while(b&&b!==this&&!(b.getAttribute&&(b.getAttribute('data-bs')||b.getAttribute('data-bd'))))b=b.parentNode;if(!b||b===this)return;
    k=b.getAttribute('data-bs');
    if(k){v=b.getAttribute('data-v');o=lsg(SK)||{};o[k]=k==='move'?v:+v;lss(SK,o);if(k==='move'){slow=false;timed=false}panel();return}
    k=b.getAttribute('data-bd');
    if(k==='now'){demo=null;toSets=true;if(A&&A.restNow)A.restNow()}
    else if(k==='clear22')Bright.demo('sun',22,1);else if(k==='rain22')Bright.demo('rain',22,1);else Bright.demo(k,NaN,1);
  },false);
  panel();
}
})();
