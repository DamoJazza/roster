/* =====================================================================
   AESOP'S FABLES, the short part (fables/index.js): the list of fables in
   book order, and today's fable. Home loads this file for the line on the
   Aesop's fables tile; the book (fables.html) loads it too.

     id   short name, used in the address: fables.html#lion-mouse
     t    title      v  which of Our virtues it speaks to
     m    the moral, as the 1919 book gives it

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
var LIST=[
 {id:"lion-mouse",t:"The Lion and the Mouse",v:["kind"],m:"A kindness is never wasted."},
 {id:"hare-tortoise",t:"The Hare and the Tortoise",v:["keep", "control"],m:"The race is not always to the swift."},
 {id:"boy-wolf",t:"The Shepherd Boy and the Wolf",v:["wisdom"],m:"Liars are not believed even when they speak the truth."},
 {id:"fox-grapes",t:"The Fox and the Grapes",v:["wisdom"],m:"There are many who pretend to despise and belittle that which is beyond their reach."},
 {id:"crow-pitcher",t:"The Crow and the Pitcher",v:["wisdom", "keep"],m:"In a pinch a good use of our wits may help us out."},
 {id:"wind-sun",t:"The North Wind and the Sun",v:["kind", "control"],m:"Gentleness and kind persuasion win where force and bluster fail."},
 {id:"town-mouse",t:"The Town Mouse and the Country Mouse",v:["wisdom"],m:"Poverty with security is better than plenty in the midst of fear and uncertainty."},
 {id:"ants-grasshopper",t:"The Ants and the Grasshopper",v:["control", "kind"],m:"There\u2019s a time for work and a time for play."},
 {id:"golden-goose",t:"The Goose and the Golden Egg",v:["control"],m:"Those who have plenty want more and so lose all they have."},
 {id:"dog-reflection",t:"The Dog and His Reflection",v:["control"],m:"It is very foolish to be greedy."},
 {id:"fox-crow",t:"The Fox and the Crow",v:["wisdom"],m:"The flatterer lives at the expense of those who will listen to him."},
 {id:"fox-stork",t:"The Fox and the Stork",v:["fair"],m:"Do not play tricks on your neighbours unless you can stand the same treatment yourself."},
 {id:"bell-cat",t:"Belling the Cat",v:["courage"],m:"It is one thing to say that something should be done, but quite a different matter to do it."},
 {id:"oak-reeds",t:"The Oak and the Reeds",v:["wisdom"],m:"Better to yield when it is folly to resist, than to resist stubbornly and be destroyed."},
 {id:"bear-travellers",t:"Two Travellers and a Bear",v:["courage"],m:"Misfortune is the test of true friendship."},
 {id:"golden-axe",t:"Mercury and the Woodman",v:["wisdom", "fair"],m:"Honesty is the best policy."},
 {id:"miller-donkey",t:"The Miller, His Son, and the Donkey",v:["wisdom", "courage"],m:"If you try to please all, you please none."},
 {id:"milkmaid",t:"The Milkmaid and Her Pail",v:["wisdom"],m:"Do not count your chickens before they are hatched."},
 {id:"wolf-sheepskin",t:"The Wolf in Sheep\u2019s Clothing",v:["wisdom"],m:"The evil doer often comes to harm through his own deceit."},
 {id:"dog-manger",t:"The Dog in the Manger",v:["fair", "kind"],m:"Do not grudge others what you cannot enjoy yourself."},
 {id:"ant-dove",t:"The Ant and the Dove",v:["kind"],m:"A kindness is never wasted."},
 {id:"two-goats",t:"The Two Goats",v:["control"],m:"It is better to yield than to come to misfortune through stubbornness."},
 {id:"bear-bees",t:"The Bear and the Bees",v:["control"],m:"It is wiser to bear a single injury in silence than to provoke a thousand by flying into a rage."},
 {id:"three-bullocks",t:"Three Bullocks and a Lion",v:["kind"],m:"In unity is strength."},
 {id:"wolf-dog",t:"The Wolf and the House Dog",v:["courage"],m:"There is nothing worth so much as liberty."},
 {id:"frogs-king",t:"The Frogs Who Wished for a King",v:["wisdom"],m:"Be sure you can better your condition before you seek to change."},
 {id:"crab-mother",t:"The Young Crab and His Mother",v:["fair"],m:"Do not tell others how to act unless you can set a good example."},
 {id:"farmer-sons",t:"The Farmer and His Sons",v:["keep"],m:"Industry is itself a treasure."},
 {id:"fox-goat",t:"The Fox and the Goat",v:["wisdom"],m:"Look before you leap."},
 {id:"stag-reflection",t:"The Stag and His Reflection",v:["wisdom"],m:"We often make much of the ornamental and despise the useful."},
 {id:"miser",t:"The Miser",v:["wisdom", "kind"],m:"A possession is worth no more than the use we make of it."},
 {id:"plane-tree",t:"The Plane Tree",v:["fair"],m:"Our best blessings are often the least appreciated."},
 {id:"lark",t:"The Lark and Her Young Ones",v:["keep", "wisdom"],m:"Self-help is the best help."},
 {id:"boys-frogs",t:"The Boys and the Frogs",v:["kind"],m:"Always stop to think whether your fun may not be the cause of another\u2019s unhappiness."},
 {id:"cat-cock-mouse",t:"The Cat, the Cock, and the Young Mouse",v:["wisdom", "fair"],m:"Do not trust alone to outward appearances."},
 {id:"travellers-purse",t:"The Travellers and the Purse",v:["fair"],m:"We cannot expect any one to share our misfortunes unless we are willing to share our good fortune also."},
 {id:"fox-tail",t:"The Fox Without a Tail",v:["courage", "wisdom"],m:"Do not listen to the advice of him who seeks to lower you to his own level."},
 {id:"astrologer",t:"The Astrologer",v:["wisdom"],m:"Take care of the little things and the big things will take care of themselves."},
 {id:"bees-wasps",t:"The Bees and Wasps, and the Hornet",v:["fair"],m:"Ability proves itself by deeds."},
 {id:"monkey-dolphin",t:"The Monkey and the Dolphin",v:["wisdom"],m:"One falsehood leads to another."},
 {id:"cock-fox",t:"The Cock and the Fox",v:["control", "wisdom"],m:"The trickster is easily tricked."}
];
var START=[2026,11,29],STEP=17,KEY='family-fables';   /* STEP must share no factor with the number of fables */
function gcd(a,b){return b?gcd(b,a%b):a}
function sets(){try{return JSON.parse(localStorage.getItem(KEY)||'null')||{}}catch(e){return {}}}
function days(d){return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(START[0],START[1],START[2]))/86400000)}
function todayIndex(d){var n=LIST.length,s=STEP,i;while(gcd(s,n)!==1)s++;i=(days(d||new Date())*s)%n;return i<0?i+n:i}
function find(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return i;return -1}
function tileText(){return sets().home===0?LIST.length+' fables to read, and a show for dinner':'Today: '+LIST[todayIndex()].t}
/* the tile on Home keeps up when the day turns over */
if(typeof document!=='undefined'&&document.getElementById)setInterval(function(){var e=document.getElementById('tsub_fables');if(e&&e.innerHTML!==tileText())e.innerHTML=tileText()},60000);
return {LIST:LIST,KEY:KEY,sets:sets,find:find,todayIndex:todayIndex,tileText:tileText};
})();
