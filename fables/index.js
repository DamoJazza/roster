/* =====================================================================
   AESOP'S FABLES, the short part (fables/index.js): the list of fables in
   book order, and today's fable. Home loads this file for the line on the
   Aesop's fables tile; the book (fables.html) loads it too.

     each row is [id, title]; the id is used in the address: fables.html#lion-mouse

   THE WORDS come in parts (fables/text-1.js and so on, 16 fables each), so
   the fridge only loads the part it needs: Fables.need(ids, then) loads
   them, and FableText[id] holds a fable once it's in:
     v      which of Our virtues it speaks to     m  the moral
     im     pictures in fables/img: [file, width, height]
     alt    what each picture shows
     p      the story, a paragraph to a line
     ask    our question for everyone     argue  our question for arguing
     src    where the fable comes from. Numbers are from Ben Perry's index
            of the ancient fables
     vg     1 when the 1919 book had no picture, so a small sketch is
            borrowed from another of Milo Winter's pages
     note   made-up margin notes: [paragraph, whose hand, words]
     say    the narrator: [track, then tenths of a second: title, each
            caption, the moral, the end] (see fables/voice.js)

   THE EDITION: "The Aesop for Children, with pictures by Milo Winter",
   Rand McNally & Co., Chicago, 1919, from Project Gutenberg's copy
   (ebook 19994), checked 29 December 2026. All 147 fables are here.
   RIGHTS: Project Gutenberg and the Library of Congress both list it as
   public domain in the United States. In New Zealand copyright in a
   picture lasts for the artist's life plus 50 years, and Milo Winter died
   in 1956. The book doesn't name who retold the fables.
   WHAT WE CHANGED: New Zealand spelling, and three wordings. The Milkmaid's
   young men and the Butterfly go "courting" (the 1919 phrase means
   something else now), and the Hares hold a meeting about being afraid
   instead of planning to die. The pictures are brightened, not redrawn.

   TODAY'S FABLE: a new one each day, in an order that jumps around the
   book, starting with The Lion and the Mouse (Dad's pick) on START.
   Settings are kept on this screen in 'family-fables' (home: 0 takes
   today's fable off the tile).
   To remove the book: git revert the commit that added it, or delete
   fables.html and this folder, the FABLES lines in index.html, and the
   FABLES blocks in eat.html.
   ES5 for the 2016 fridge.
   ===================================================================== */
var Fables=(function(){
'use strict';
var ROWS=[
 ["wolf-kid","The Wolf and the Kid"],
 ["tortoise-ducks","The Tortoise and the Ducks"],
 ["crab-mother","The Young Crab and His Mother"],
 ["frogs-ox","The Frogs and the Ox"],
 ["dog-cock-fox","The Dog, the Cock, and the Fox"],
 ["bell-cat","Belling the Cat"],
 ["eagle-jackdaw","The Eagle and the Jackdaw"],
 ["boy-filberts","The Boy and the Filberts"],
 ["hercules-wagoner","Hercules and the Wagoner"],
 ["kid-wolf-roof","The Kid and the Wolf"],
 ["town-mouse","The Town Mouse and the Country Mouse"],
 ["fox-grapes","The Fox and the Grapes"],
 ["bundle-sticks","The Bundle of Sticks"],
 ["wolf-crane","The Wolf and the Crane"],
 ["ass-driver","The Ass and his Driver"],
 ["oxen-wheels","The Oxen and the Wheels"],
 ["lion-mouse","The Lion and the Mouse"],
 ["boy-wolf","The Shepherd Boy and the Wolf"],
 ["gnat-bull","The Gnat and the Bull"],
 ["plane-tree","The Plane Tree"],
 ["farmer-stork","The Farmer and the Stork"],
 ["sheep-pig","The Sheep and the Pig"],
 ["travellers-purse","The Travellers and the Purse"],
 ["lion-ass-insult","The Lion and the Ass"],
 ["frogs-king","The Frogs Who Wished for a King"],
 ["owl-grasshopper","The Owl and the Grasshopper"],
 ["wolf-shadow","The Wolf and his Shadow"],
 ["oak-reeds","The Oak and the Reeds"],
 ["rat-elephant","The Rat and the Elephant"],
 ["boys-frogs","The Boys and the Frogs"],
 ["crow-pitcher","The Crow and the Pitcher"],
 ["ants-grasshopper","The Ants and the Grasshopper"],
 ["ass-image","The Ass Carrying the Image"],
 ["raven-swan","A Raven and a Swan"],
 ["two-goats","The Two Goats"],
 ["ass-salt","The Ass and the Load of Salt"],
 ["lion-gnat","The Lion and the Gnat"],
 ["leap-rhodes","The Leap at Rhodes"],
 ["cock-jewel","The Cock and the Jewel"],
 ["monkey-camel","The Monkey and the Camel"],
 ["boar-fox","The Wild Boar and the Fox"],
 ["ass-fox-lion","The Ass, the Fox, and the Lion"],
 ["birds-beasts-bat","The Birds, the Beasts, and the Bat"],
 ["lion-bear-fox","The Lion, the Bear, and the Fox"],
 ["wolf-lamb","The Wolf and the Lamb"],
 ["wolf-sheep-water","The Wolf and the Sheep"],
 ["hares-frogs","The Hares and the Frogs"],
 ["fox-stork","The Fox and the Stork"],
 ["travellers-sea","The Travellers and the Sea"],
 ["wolf-lion","The Wolf and the Lion"],
 ["stag-reflection","The Stag and His Reflection"],
 ["peacock","The Peacock"],
 ["mice-weasels","The Mice and the Weasels"],
 ["wolf-lean-dog","The Wolf and the Lean Dog"],
 ["fox-lion","The Fox and the Lion"],
 ["lion-ass-hunt","The Lion and the Ass"],
 ["dog-dinner","The Dog and his Master\u2019s Dinner"],
 ["jackdaw-feathers","The Vain Jackdaw and his Borrowed Feathers"],
 ["monkey-dolphin","The Monkey and the Dolphin"],
 ["wolf-ass-thorn","The Wolf and the Ass"],
 ["monkey-cat","The Monkey and the Cat"],
 ["dogs-fox","The Dogs and the Fox"],
 ["dogs-hides","The Dogs and the Hides"],
 ["rabbit-weasel-cat","The Rabbit, the Weasel, and the Cat"],
 ["bear-bees","The Bear and the Bees"],
 ["fox-leopard","The Fox and the Leopard"],
 ["heron","The Heron"],
 ["cock-fox","The Cock and the Fox"],
 ["dog-manger","The Dog in the Manger"],
 ["wolf-goat-cliff","The Wolf and the Goat"],
 ["ass-grasshoppers","The Ass and the Grasshoppers"],
 ["mule","The Mule"],
 ["fox-goat","The Fox and the Goat"],
 ["cat-cock-mouse","The Cat, the Cock, and the Young Mouse"],
 ["wolf-shepherd","The Wolf and the Shepherd"],
 ["peacock-crane","The Peacock and the Crane"],
 ["farmer-cranes","The Farmer and the Cranes"],
 ["farmer-sons","The Farmer and His Sons"],
 ["two-pots","The Two Pots"],
 ["golden-goose","The Goose and the Golden Egg"],
 ["bulls-frog","The Fighting Bulls and the Frog"],
 ["mouse-weasel","The Mouse and the Weasel"],
 ["farmer-snake","The Farmer and the Snake"],
 ["sick-stag","The Sick Stag"],
 ["goatherd-goats","The Goatherd and the Wild Goats"],
 ["spendthrift-swallow","The Spendthrift and the Swallow"],
 ["cat-birds","The Cat and the Birds"],
 ["dog-oyster","The Dog and the Oyster"],
 ["astrologer","The Astrologer"],
 ["three-bullocks","Three Bullocks and a Lion"],
 ["golden-axe","Mercury and the Woodman"],
 ["frog-mouse","The Frog and the Mouse"],
 ["fox-crab","The Fox and the Crab"],
 ["serpent-eagle","The Serpent and the Eagle"],
 ["wolf-sheepskin","The Wolf in Sheep\u2019s Clothing"],
 ["bull-goat","The Bull and the Goat"],
 ["eagle-beetle","The Eagle and the Beetle"],
 ["old-lion-fox","The Old Lion and the Fox"],
 ["man-lion","The Man and the Lion"],
 ["ass-lapdog","The Ass and the Lap Dog"],
 ["milkmaid","The Milkmaid and Her Pail"],
 ["wolf-hut","The Wolf and the Shepherd"],
 ["goatherd-horn","The Goatherd and the Goat"],
 ["miser","The Miser"],
 ["wolf-dog","The Wolf and the House Dog"],
 ["fox-hedgehog","The Fox and the Hedgehog"],
 ["bat-weasels","The Bat and the Weasels"],
 ["quack-toad","The Quack Toad"],
 ["fox-tail","The Fox Without a Tail"],
 ["mischievous-dog","The Mischievous Dog"],
 ["rose-butterfly","The Rose and the Butterfly"],
 ["cat-fox","The Cat and the Fox"],
 ["boy-nettle","The Boy and the Nettle"],
 ["old-lion","The Old Lion"],
 ["fox-pheasants","The Fox and the Pheasants"],
 ["bear-travellers","Two Travellers and a Bear"],
 ["porcupine-snakes","The Porcupine and the Snakes"],
 ["fox-monkey","The Fox and the Monkey"],
 ["mother-wolf","The Mother and the Wolf"],
 ["flies-honey","The Flies and the Honey"],
 ["eagle-kite","The Eagle and the Kite"],
 ["stag-sheep-wolf","The Stag, the Sheep, and the Wolf"],
 ["animals-plague","The Animals and the Plague"],
 ["shepherd-lion","The Shepherd and the Lion"],
 ["dog-reflection","The Dog and His Reflection"],
 ["hare-tortoise","The Hare and the Tortoise"],
 ["bees-wasps","The Bees and Wasps, and the Hornet"],
 ["lark","The Lark and Her Young Ones"],
 ["cat-old-rat","The Cat and the Old Rat"],
 ["fox-crow","The Fox and the Crow"],
 ["ass-shadow","The Ass and its Shadow"],
 ["miller-donkey","The Miller, His Son and the Ass"],
 ["ant-dove","The Ant and the Dove"],
 ["man-satyr","The Man and the Satyr"],
 ["wolf-kid-goat","The Wolf, the Kid, and the Goat"],
 ["swallow-crow","The Swallow and the Crow"],
 ["jupiter-monkey","Jupiter and the Monkey"],
 ["lion-ass-fox-share","The Lion, the Ass, and the Fox"],
 ["lions-share","The Lion\u2019s Share"],
 ["mole-mother","The Mole and his Mother"],
 ["wind-sun","The North Wind and the Sun"],
 ["hare-ears","The Hare and his Ears"],
 ["wolves-sheep","The Wolves and the Sheep"],
 ["cock-fox-trap","The Cock and the Fox"],
 ["ass-lionskin","The Ass in the Lion\u2019s Skin"],
 ["fisherman-fish","The Fisherman and the Little Fish"],
 ["fighting-cocks","The Fighting Cocks and the Eagle"]
],LIST=[],PER=16,V=1,i0;
for(i0=0;i0<ROWS.length;i0++)LIST.push({id:ROWS[i0][0],t:ROWS[i0][1]});
/* the well-known ones, told first at dinner */
var FIRST='lion-mouse hare-tortoise boy-wolf fox-grapes crow-pitcher wind-sun town-mouse ants-grasshopper golden-goose dog-reflection fox-crow fox-stork bell-cat oak-reeds bear-travellers golden-axe miller-donkey milkmaid wolf-sheepskin dog-manger ant-dove two-goats bear-bees three-bullocks wolf-dog frogs-king crab-mother farmer-sons fox-goat stag-reflection miser plane-tree lark boys-frogs cat-cock-mouse travellers-purse fox-tail astrologer bees-wasps monkey-dolphin cock-fox'.split(' ');
var START=[2026,11,29],STEP=17,KEY='family-fables';   /* STEP must share no factor with the number of fables */
function gcd(a,b){return b?gcd(b,a%b):a}
function sets(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function days(d){return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(START[0],START[1],START[2]))/86400000)}
function todayIndex(d){var n=LIST.length,s=STEP,i;while(gcd(s,n)!==1)s++;i=(days(d||new Date())*s+find('lion-mouse'))%n;return i<0?i+n:i}
function find(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return i;return -1}
function tileText(){return sets().home===0?LIST.length+' fables to read, and a show for dinner':'Today: '+LIST[todayIndex()].t}
/* the parts: load the ones these fables are in, then call back (with false if one didn't come) */
var here={};
function add(o){for(var k in o)if(o.hasOwnProperty(k))window.FableText[k]=o[k]}
function part(i){return Math.floor(i/PER)+1}
function need(ids,then){
  var list=[],i,p,left,ok=true;ids=typeof ids==='string'?[ids]:ids;
  for(i=0;i<ids.length;i++){p=find(ids[i]);if(p<0||window.FableText[ids[i]])continue;p=part(p);if(list.indexOf(p)<0)list.push(p)}
  left=list.length;if(!left){if(then)then(true);return}
  function done(good){if(!good)ok=false;if(--left===0&&then)then(ok)}
  for(i=0;i<list.length;i++)get(list[i],done,0);
}
function get(p,done,n){
  var h=here[p],s,j;
  if(h){if(h.ok)done(true);else h.w.push(done);return}
  h=here[p]={w:[done]};s=document.createElement('script');s.src='fables/text-'+p+'.js?v='+V;
  function end(good){var w=h.w;if(good)h.ok=1;else here[p]=null;h.w=[];for(j=0;j<w.length;j++)w[j](good)}
  s.onload=function(){end(true)};
  s.onerror=function(){if(n<1){var w=h.w;here[p]=null;setTimeout(function(){for(j=0;j<w.length;j++)get(p,w[j],1)},1500)}else end(false)};
  document.getElementsByTagName('head')[0].appendChild(s);
}
/* the words a caption at a time: sentences, short ones joined, long ones cut at
   a comma. The narrator's times (say) go with these cuts, so if they change,
   the times have to be worked out again. */
function capt(par){
  var out=[],s=par.replace(/([.!?:][\u201d\u2019"']?) (?=[\u201c\u2018"'A-Z])/g,'$1\n').split('\n'),j,cur='',n,q=[];
  function cnt(x){return x.split(' ').length}
  function cut(x){
    var w=x.split(' '),b=-1,i,d;if(w.length<=26){q.push(x);return}
    for(i=6;i<w.length-6;i++)if(/[,;\u2014]["\u201d]?$/.test(w[i])){d=Math.abs(i+1-w.length/2)-(/;/.test(w[i])?4:0);if(b<0||d<b.d)b={i:i,d:d}}
    if(b===-1){q.push(x);return}cut(w.slice(0,b.i+1).join(' '));cut(w.slice(b.i+1).join(' '))}
  for(j=0;j<s.length;j++)cut(s[j]);
  for(j=0;j<q.length;j++){n=(cur?cur+' ':'')+q[j];if(cur&&cnt(n)>24){out.push(cur);cur=q[j]}else cur=n}
  if(cur)out.push(cur);return out;
}
function lines(id){var t=window.FableText[id],out=[],i;if(t)for(i=0;i<t.p.length;i++)out=out.concat(capt(t.p[i]));return out}
if(typeof window!=='undefined'&&!window.FableText)window.FableText={};
/* the tile on Home keeps up when the day turns over */
if(typeof document!=='undefined'&&document.getElementById)setInterval(function(){var e=document.getElementById('tsub_fables');if(e&&e.innerHTML!==tileText())e.innerHTML=tileText()},60000);
return {LIST:LIST,FIRST:FIRST,need:need,add:add,capt:capt,lines:lines,KEY:KEY,sets:sets,find:find,todayIndex:todayIndex,tileText:tileText};
})();
