/* =====================================================================
   GUESTS ARE HERE (guests.js): the visit, for Couch mode and the games.

   A grown-up starts it on the Couch screen with their own PIN (it runs
   inside a supervised session from trust.js, with the party code if they
   want one). Visitors join in a tap or two: a fun nickname (no typing, so
   no real names) and an animal. Family can join by their name too.
   Games hand in who came where (Guests.result), and the visit's board
   adds it up: 3 points for first, 2 for second, 1 for everyone else who
   played. The Couch screen shows the board and the finale.
   EVERYTHING HERE IS FORGOTTEN when the session ends, by time or by End:
   nicknames, animals and points. No photos, no sound, no real names, and
   nothing is sent anywhere or put in Copy backup.
   Pages: Guests.on() (is a visit running), list(), join(), leave(),
   result(game, namesInOrder), board(), quickFill(box) (puts the players
   as tap-to-fill chips above the name boxes in box), finish(), clear().
   To remove: delete this file and its script lines. Self-contained ES5.
   ===================================================================== */
(function(){
var K='family-guests',SSK='family-trust-session';
var ADJ=['Speedy','Sneaky','Bouncy','Brave','Giggly','Sparkly','Mighty','Fuzzy','Zippy','Clever','Jolly','Dizzy','Sunny','Cosmic','Wobbly','Turbo','Super','Happy','Snappy','Fluffy'];
var ANI=[['🐶','Pup'],['🐱','Cat'],['🐰','Bunny'],['🦊','Fox'],['🐼','Panda'],['🐨','Koala'],['🐯','Tiger'],['🦁','Lion'],['🐸','Frog'],['🐧','Penguin'],['🐢','Turtle'],['🐬','Dolphin'],['🦉','Owl'],['🐙','Octopus'],['🦄','Unicorn'],['🐝','Bee'],['🦖','Dino'],['🐳','Whale']];
var COL=['#e53935','#1e88e5','#43a047','#8e24aa','#ef6c00','#00897b','#d81b60','#5e35b1','#6d4c41','#3949ab','#c0ca33','#00acc1'];
function now(){return new Date().getTime()}
function lsg(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsd(k){try{localStorage.removeItem(k)}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function sess(){var s=lsg(SSK,null);return s&&s.by&&s.until>now()?s:null}
/* the visit, only while the session that started it still runs */
function get(){var v=lsg(K,null),s=sess();if(!v)return null;if(!s||v.sid!==s.start){lsd(K);return null}return v}
function put(v){lss(K,v)}
function begin(){var s=sess();if(!s)return null;var v=get();if(v)return v;v={sid:s.start,at:now(),ps:[],games:0};put(v);return v}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function nick(av){var v=get(),used={},i,n,t=0,a=ANI[av]||ANI[0];if(v)for(i=0;i<v.ps.length;i++)used[v.ps[i].nick]=1;
  do{n=rnd(ADJ)+' '+a[1];t++}while(used[n]&&t<40);return n}
function join(name,av,fam){var v=get()||begin(),i,p;if(!v)return null;name=String(name).slice(0,24);
  for(i=0;i<v.ps.length;i++)if(v.ps[i].nick.toLowerCase()===name.toLowerCase())return v.ps[i];
  if(v.ps.length>=12)return null;
  p={id:'g'+now().toString(36)+v.ps.length,nick:name,av:+av||0,col:COL[v.ps.length%COL.length],pts:0,played:0,wins:0,fam:fam?1:0};
  v.ps.push(p);put(v);return p}
function leave(id){var v=get(),i;if(!v)return;for(i=0;i<v.ps.length;i++)if(v.ps[i].id===id){v.ps.splice(i,1);break}put(v)}
function find(v,name){var i,n=String(name||'').toLowerCase().replace(/^\s+|\s+$/g,'');for(i=0;i<v.ps.length;i++)if(v.ps[i].nick.toLowerCase()===n)return v.ps[i];return null}
/* names: best first; ties can be passed as [['A','B'],'C'] */
function result(game,names){
  var v=get(),i,j,g,p,place=0,hit=0;if(!v||!names||!names.length)return 0;
  for(i=0;i<names.length;i++){g=names[i] instanceof Array?names[i]:[names[i]];
    for(j=0;j<g.length;j++){p=find(v,g[j]);if(!p)continue;hit++;p.played++;p.pts+=place===0?3:place===1?2:1;if(place===0)p.wins++}
    place++}
  if(hit){v.games++;v.last=game;put(v)}
  return hit;
}
function board(){var v=get();if(!v)return [];return v.ps.slice().sort(function(a,b){return b.pts-a.pts||b.wins-a.wins||a.nick.localeCompare(b.nick)})}
function avatar(p){return (ANI[p.av]||ANI[0])[0]}
function clear(){lsd(K)}

/* tap-to-fill: chips above the name boxes in box */
function quickFill(box){
  var v=get(),ins,i,h,row,old;if(!box)return;old=box.querySelector('.gqf');if(old)old.parentNode.removeChild(old);
  if(!v||!v.ps.length)return;
  ins=box.querySelectorAll('input[type=text]');if(!ins.length)return;
  if(!document.getElementById('gqfcss')){var st=document.createElement('style');st.id='gqfcss';
    st.appendChild(document.createTextNode('.gqf{margin:8px 0 12px}.gqf p{margin:0 0 6px;font-weight:800}.gqf button{border:0;border-radius:999px;padding:8px 16px;margin:0 8px 8px 0;font:inherit;font-size:20px;font-weight:800;color:#fff;min-height:48px}.gqf button.used{opacity:.4}'));
    (document.head||document.documentElement).appendChild(st)}
  row=document.createElement('div');row.className='gqf';
  h='<p>Tonight&#8217;s players: tap to fill a name</p>';
  for(i=0;i<v.ps.length;i++)h+='<button type="button" data-gq="'+i+'" style="background:'+v.ps[i].col+'">'+avatar(v.ps[i])+' '+esc(v.ps[i].nick)+'</button>';
  row.innerHTML=h;var at=/\bnrow\b/.test(ins[0].parentNode.className)?ins[0].parentNode:ins[0];at.parentNode.insertBefore(row,at);
  function mark(){var bs=row.getElementsByTagName('button'),k,j,u;for(k=0;k<bs.length;k++){u=0;for(j=0;j<ins.length;j++)if(ins[j].value===v.ps[+bs[k].getAttribute('data-gq')].nick)u=1;bs[k].className=u?'used':''}}
  row.addEventListener('click',function(e){
    var b=e.target;while(b&&b!==row&&!b.getAttribute('data-gq'))b=b.parentNode;if(!b||b===row)return;
    var p=v.ps[+b.getAttribute('data-gq')],j,a=document.activeElement,tgt=null;
    for(j=0;j<ins.length;j++)if(ins[j].value===p.nick)return;
    for(j=0;j<ins.length;j++)if(ins[j]===a)tgt=a;
    if(!tgt)for(j=0;j<ins.length;j++)if(!ins[j].getAttribute('data-gfill')){tgt=ins[j];break}
    if(!tgt)tgt=ins[ins.length-1];
    tgt.value=p.nick;tgt.setAttribute('data-gfill','1');mark();
  },false);
  mark();
}

window.Guests={on:function(){return !!get()},get:get,begin:begin,list:function(){var v=get();return v?v.ps:[]},
  join:join,leave:leave,nick:nick,result:result,board:board,avatar:avatar,clear:clear,quickFill:quickFill,ANI:ANI,sess:sess};
})();
