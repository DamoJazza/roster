/* LUDUS SOLVER (run: node tools/ludus-solve.js > ludus-data.js)
   Works out every position of the lost Roman game (four hunters, two prey,
   14 points) by going backwards from "both prey are trapped". The answer
   for a position is how many more hunter moves a perfect hunter needs when
   the prey hides perfectly. ludus.html uses it for hints and for playing
   against the fridge; the game for two people works without it. */
var E=[[0,1],[1,2],[2,3],[0,4],[4,6],[6,8],[8,10],[3,5],[5,7],[7,9],[9,13],[10,11],[11,12],[12,13],[1,4],[2,5],[8,11],[9,12],[6,7]];
var N=[],i,j,h,p,t;for(i=0;i<14;i++)N.push([]);
E.forEach(function(e){N[e[0]].push(e[1]);N[e[1]].push(e[0])});
function pc(x){var c=0;while(x){x&=x-1;c++}return c}
var H=[];for(h=0;h<16384;h++)if(pc(h)===4)H.push(h);
var st=[],id={};
/* order: hunter to move first (t=0), then prey (t=1); hunters by mask; prey pairs by mask */
var P=[];for(p=0;p<16384;p++)if(pc(p)===2)P.push(p);
for(t=0;t<2;t++)for(i=0;i<H.length;i++)for(j=0;j<P.length;j++){if(H[i]&P[j])continue;id[t+'/'+H[i]+'/'+P[j]]=st.length;st.push([H[i],P[j],t])}
function moves(m,occ){var r=[],a;for(a=0;a<14;a++)if(m>>a&1)N[a].forEach(function(b){if(!(occ>>b&1))r.push([a,b])});return r}
var val=[],S=st.map(function(s){return moves(s[2]?s[1]:s[0],s[0]|s[1]).map(function(m){var x=(1<<m[0])|(1<<m[1]);return s[2]?id['0/'+s[0]+'/'+(s[1]^x)]:id['1/'+(s[0]^x)+'/'+s[1]]})});
st.forEach(function(s,k){val[k]=moves(s[1],s[0]|s[1]).length?-1:0;
  /* a hunter with no move at all passes the turn */
  if(val[k]<0&&!s[2]&&!S[k].length)S[k]=[id['1/'+s[0]+'/'+s[1]]]});
var it,idle=0,ch;
for(it=1;it<300&&idle<2;it++){ch=0;
  st.forEach(function(s,k){if(val[k]>=0||s[2])return;for(var q=0;q<S[k].length;q++)if(val[S[k][q]]>=0&&val[S[k][q]]<it){val[k]=it;ch=1;return}});
  var u=[];st.forEach(function(s,k){if(val[k]>=0||!s[2])return;var m=0;for(var q=0;q<S[k].length;q++){if(val[S[k][q]]<0)return;m=Math.max(m,val[S[k][q]])}u.push([k,m])});
  u.forEach(function(x){val[x[0]]=x[1];ch=1});idle=ch?0:idle+1}
if(require.main===module){
  var str=val.map(function(v){return v<0?'-':String.fromCharCode(65+v)}).join('');
  process.stdout.write('/* Every position of the lost Roman game, worked out by tools/ludus-solve.js.\n   One letter each: how many hunter moves are left with perfect play (A = 0, B = 1 and so on). */\nvar LUDUS_TABLE="'+str+'";\n');
}
module.exports={val:val,st:st,id:id,S:S,N:N};
