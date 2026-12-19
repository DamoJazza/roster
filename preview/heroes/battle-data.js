/* =====================================================================
   DINNER BATTLE: THE TEAMS AND THE WORDS (heroes/battle-data.js)

   Everything here is words and numbers, so it can grow without touching
   the game. To add an enemy team: copy one block in FACTIONS. To add a
   team that fights with the heroes: copy one block in ALLIES. To add a
   joke: add a line. Lines are short so a speech bubble fits.

   Numbers on a foe (hp, atk, mv) are "times the usual": 1 is normal.
   role: 'melee' (walks up close) or 'ranged' (throws from further back).
   art: what battle.js draws. 'critter' uses the Hero tales drawings.

   Nothing is ever hurt: enemies are bonked (they fly off home to think
   about what they did) or befriended. Heroes only get dizzy.
   ===================================================================== */
window.BattleData=(function(){
'use strict';

/* ---------- enemy teams ---------- */
var FACTIONS=[
  {id:'socks',name:'Sock Goblins',scene:'town',col:'#8e24aa',
   tag:'They steal one sock from every pair. Every single pair.',
   from:'Made up for us. Where else do the odd socks go?',
   foes:[{name:'Sock Goblin',art:{t:'sock',col:'#ab47bc',col2:'#f3e5f5'},role:'melee',hp:1,atk:1,mv:1},
         {name:'Sock Slinger',art:{t:'sock',col:'#26a69a',col2:'#e0f2f1'},role:'ranged',hp:.75,atk:.9,mv:.8,pj:'sock'},
         {name:'Toe Sock Goblin',art:{t:'sock',col:'#ff7043',col2:'#fff3e0',toes:1},role:'melee',hp:.8,atk:.9,mv:1.3}],
   boss:{name:'The Sock Goblin King',art:{t:'sock',col:'#6a1b9a',col2:'#fff59d',crown:1},role:'melee',sp:'stomp',spName:'Sock storm!'},
   enter:['Your left socks are ours!','Smells like victory. And feet.','Odd socks forever!','We only want ONE of each pair.','Nobody needs two socks!'],
   bonk:['Not my favourite sock!','Back to the laundry!','I&#8217;ll be back, in the wash.','Whoosh! Into the sock drawer!'],
   friend:['Fine. You can keep your socks.','I&#8217;ll pair up with you instead!','Matching socks are actually nice.'],
   bossIn:'The Sock Goblin King wants every left sock in the land!'},

  {id:'gulls',name:'Seagull Snatchers',scene:'sea',col:'#0277bd',
   tag:'They want your chips. They will always want your chips.',
   from:'Any New Zealand beach on a sunny day.',
   foes:[{name:'Chip Gull',art:{t:'critter',id:'gull'},role:'melee',hp:.85,atk:1,mv:1.4},
         {name:'Squawker',art:{t:'critter',id:'squawker'},role:'ranged',hp:.7,atk:.9,mv:1.1,pj:'chip'}],
   boss:{name:'Mega Gull',art:{t:'critter',id:'megagull'},role:'melee',sp:'gust',spName:'Flappy gust!'},
   enter:['Mine?','Mine! Mine!','Is that a chip?','MINE!','Share? What is share?'],
   bonk:['Squawwwk!','Not the chips!','I&#8217;ll get the next chip!','Flap flap flap!'],
   friend:['Okay, we can share the chips.','One chip each? Deal!','Sharing is weirdly nice.'],
   bossIn:'Mega Gull has spotted the biggest bag of chips ever!'},

  {id:'puds',name:'Pudding Slimes',scene:'meadow',col:'#c62828',
   tag:'Wobbly, wiggly desserts that got out of the fridge.',
   from:'Made up for us, just in time for Christmas.',
   foes:[{name:'Jelly Slime',art:{t:'pud',col:'#e53935'},role:'melee',hp:1.1,atk:.9,mv:.8},
         {name:'Custard Blob',art:{t:'pud',col:'#ffd54f',flat:1},role:'ranged',hp:.8,atk:.9,mv:.7,pj:'custard'},
         {name:'Lime Wobbler',art:{t:'pud',col:'#9ccc65'},role:'melee',hp:1,atk:1,mv:1}],
   boss:{name:'The Great Christmas Pudding',art:{t:'pud',col:'#6d4c41',holly:1,dome:1},role:'melee',sp:'summon',spName:'Pudding party!'},
   enter:['Wobble wobble!','You can&#8217;t bonk dessert!','We&#8217;re pudding up a fight!','Jiggle attack!'],
   bonk:['SPLAT!','Wibble!','I&#8217;ve been served!','Wobbled off!'],
   friend:['I&#8217;m a nice pudding now. With custard.','Dessert is better shared!','Jelly friends forever!'],
   bossIn:'The Great Christmas Pudding rolls in. It has holly on top!'},

  {id:'bots',name:'Dust Bots',scene:'workshop',col:'#455a64',
   tag:'Robot vacuums that want ALL the crumbs. Even the ones on you.',
   from:'Made up for us. Watch out under the couch.',
   foes:[{name:'Vroombot',art:{t:'bot',col:'#90a4ae'},role:'melee',hp:1,atk:1,mv:1.2},
         {name:'Beeper',art:{t:'bot',col:'#4fc3f7',small:1},role:'ranged',hp:.7,atk:.9,mv:1,pj:'beep'}],
   boss:{name:'Vacuum 9000',art:{t:'vac',col:'#d32f2f'},role:'melee',sp:'suck',spName:'Big suck!'},
   enter:['BEEP. YOUR CRUMBS ARE MINE.','Cleaning mode: ON.','Error: too much fluff.','Vroom vroom. Beep.'],
   bonk:['Powering down. Zzz.','Error 404: bonk.','Beep boop. Ow.','Going back to my charger!'],
   friend:['Friendship mode: ON.','I will only clean up messes now.','Beep! That means thank you.'],
   bossIn:'Vacuum 9000 has woken up. It sounds very, very loud!'},

  {id:'wolves',name:'Woolly Wolves',scene:'forest',col:'#546e7a',
   tag:'Wolves in woolly jumpers, pretending to be sheep. Badly.',
   from:'Aesop&#8217;s fable The Wolf in Sheep&#8217;s Clothing, and the wolf from Little Red Riding Hood.',
   foes:[{name:'Woolly Wolf',art:{t:'critter',id:'wolf',over:'jumper',col:'#e53935'},role:'melee',hp:1,atk:1.05,mv:1},
         {name:'Knitting Fox',art:{t:'critter',id:'fox',over:'jumper',col:'#1e88e5'},role:'ranged',hp:.75,atk:.9,mv:1.1,pj:'yarn'}],
   boss:{name:'The Big Bad Wolf, in Grandma&#8217;s nightie',art:{t:'critter',id:'bigwolf',over:'nightie'},role:'melee',sp:'huff',spName:'Huff and puff!'},
   enter:['Baa. We are sheep. Baaa?','What big bonks you have!','Nothing to see here. Just sheep.','I knitted this myself!'],
   bonk:['Huff! Puff! Ow!','My jumper!','Back to the woods!','Not the knitting!'],
   friend:['Okay, I&#8217;ll knit you a jumper too.','Being nice is easier than pretending!','No more fibs. Promise.'],
   bossIn:'Here comes the Big Bad Wolf, wearing Grandma&#8217;s nightie. Nobody is fooled.'},

  {id:'trolls',name:'Troll Bridge Gang',scene:'river',col:'#558b2f',
   tag:'Grumpy trolls who charge a toll to cross. The toll is a sandwich.',
   from:'The Norwegian tale The Three Billy Goats Gruff.',
   foes:[{name:'Bridge Troll',art:{t:'critter',id:'trollkid'},role:'melee',hp:1.15,atk:1,mv:.8},
         {name:'Turnip Troll',art:{t:'critter',id:'trollpal'},role:'ranged',hp:.8,atk:.95,mv:.8,pj:'turnip'}],
   boss:{name:'Great Grumbletroll',art:{t:'critter',id:'bigtroll'},role:'melee',sp:'stomp',spName:'Grumble stomp!'},
   enter:['Who&#8217;s that trip-trapping on my bridge?','Pay the toll! It&#8217;s one sandwich.','Grumble grumble.','No crossing without a sandwich!'],
   bonk:['Grumble!','Splash! Into the river!','My bridge!','Not fair! Grumble!'],
   friend:['Fine, you can cross. Bring a sandwich next time.','I like company, actually.','Free crossing for friends!'],
   bossIn:'The Great Grumbletroll stomps out from under the bridge!'}
];
/* "Everyone at once" mixes all of the teams above. */
var MIXED={id:'mixed',name:'Everyone at once',scene:'hills',col:'#5d4037',tag:'Every team at the same time. Total chaos.',from:'All of the above.'};

/* ---------- teams that fight WITH the heroes ---------- */
var ALLIES=[
  {id:'bremen',name:'Bremen Town Band',from:'The Grimm brothers&#8217; tale The Town Musicians of Bremen. Their noise scared off a whole gang of robbers.',
   units:[{name:'Donkey',art:'donkey',role:'melee',sp:'kick',hp:1.2,lines:['Hee-haw! The band is here!','One, two, three, KICK!']},
          {name:'Old Dog',art:'dog',role:'melee',sp:'band',lines:['We scared off robbers once, you know.','Arf! Band practice!']},
          {name:'Rooster',art:'rooster',role:'ranged',sp:'crow',pj:'note',lines:['Cock-a-doodle-BONK!','Wake up and run away!']}]},
  {id:'goats',name:'Billy Goats Gruff',from:'The Norwegian tale The Three Billy Goats Gruff. Trolls beware.',
   units:[{name:'Little Billy Goat',art:'kid',role:'melee',sp:'butt',hp:.8,lines:['Trip, trap! Head-butt time!','Wait for my big brother!']},
          {name:'Middle Billy Goat',art:'goat',role:'melee',sp:'butt',lines:['Trip, trap, BONK!','Mind the horns!']},
          {name:'Big Billy Goat',art:'biggoat',role:'melee',sp:'butt',hp:1.4,lines:['TRIP! TRAP!','Who wants a ride on my horns?']}]},
  {id:'village',name:'Village Helpers',from:'Folk tales everywhere, like The Elves and the Shoemaker from the Grimm brothers.',
   units:[{name:'Shoemaker',art:'shoemaker',role:'ranged',sp:'shoes',pj:'shoe',lines:['Shoes for everyone! Flying ones!','Mind your feet!']},
          {name:'Grandma',art:'grandma',role:'ranged',sp:'heal',pj:'scone',lines:['Have a scone, dear.','Sit up straight and bonk properly.']}]},
  {id:'forest',name:'Forest Friends',from:'Aesop&#8217;s fables, like The Tortoise and the Hare.',
   units:[{name:'Tortoise',art:'tortoise',role:'melee',sp:'steady',hp:1.8,atk:.7,lines:['Slow and steady bonks the baddie.','I&#8217;ll get there.']},
          {name:'Hare',art:'hare',role:'melee',sp:'zoomies',atk:.9,lines:['Too fast! Too fast!','Race you!']},
          {name:'Fox',art:'fox',role:'melee',sp:'trick',lines:['Clever plan incoming.','Look over there!']}]},
  {id:'fairy',name:'Fairy Folk',from:'Fairy tales from all over Europe.',
   units:[{name:'Fairy',art:'fairy',role:'ranged',sp:'heal',pj:'spark',lines:['Sparkles for that scraped knee!','A wish for you!']},
          {name:'Elf',art:'elf',role:'ranged',sp:'shoes',pj:'shoe',lines:['Elf-made shoes, coming through!','Tiny but mighty!']}]}
];

/* ---------- twists: silly rules for a round (like a party game card) ---------- */
var TWISTS=[
  {id:'hiccups',name:'Hiccups',what:'Everyone on our side has the hiccups.'},
  {id:'giant',name:'Giant mode',what:'Everybody is huge.'},
  {id:'tiny',name:'Tiny mode',what:'Everybody is teeny tiny.'},
  {id:'banana',name:'Banana peels',what:'Banana peels keep landing. Watch your step!'},
  {id:'pudding',name:'Pudding rain',what:'Puddings fall from the sky and cheer up our heroes.'},
  {id:'sleepy',name:'Sleepy enemies',what:'The enemies keep nodding off.'},
  {id:'pets',name:'Pet parade',what:'The pets are extra strong and do their tricks more.'},
  {id:'squeaky',name:'Squeaky bonks',what:'Every bonk squeaks like a dog toy.'},
  {id:'moon',name:'Moon bounce',what:'Bonked enemies float away like on the moon.'},
  {id:'turbo',name:'Turbo',what:'Everything goes faster.'}
];

/* ---------- what each hero class does in a battle ----------
   role 'melee' stands at the front, 'ranged' at the back (like the front
   and back ranks in Darkest Dungeon). sp: the class's special move. */
var ROLES={
  knight:{role:'melee',sp:'bash',spName:'Shield bonk!',pj:null},
  ranger:{role:'ranged',sp:'volley',spName:'Paper plane maps!',pj:'plane'},
  wizard:{role:'ranged',sp:'splash',spName:'Sparkle splash!',pj:'spark'},
  bard:{role:'ranged',sp:'song',spName:'Silly song!',pj:'note'},
  trickster:{role:'melee',sp:'banana',spName:'Banana peel!',pj:null},
  beastfriend:{role:'ranged',sp:'call',spName:'Call of the wild!',pj:'acorn'},
  tinkerer:{role:'ranged',sp:'catapult',spName:'Cog catapult!',pj:'cog'},
  inkweaver:{role:'ranged',sp:'ink',spName:'Ink puddle!',pj:'ink'},
  guardian:{role:'melee',sp:'bubble',spName:'Bubble shields!',pj:null}
};
/* a pet's special move, by the pet's id, or by kind for other pets */
var PETS={
  ted:{sp:'woggle',spName:'WOGGLE BARK!',lines:['Woggle!','WOOF. That means bonk.','Who&#8217;s a good boy? Me.','I am a lion. A small one.']},
  toons:{sp:'squeeze',spName:'Squeezes through!',lines:['Mrrp.','I fit through ANY gap.','Snack after this?']},
  buck:{sp:'blink',spName:'Slow blink...',lines:['Everyone, calm down.','Blink. Blink.','I&#8217;m very relaxed about this.']},
  bandy:{sp:'pounce',spName:'Perfect pounce!',lines:['Pounce!','Right on time.','Got it!']},
  dog:{sp:'woggle',spName:'Big bark!',lines:['Woof!','Bark bark!']},
  cat:{sp:'pounce',spName:'Pounce!',lines:['Mrrp.','Meow!']}
};

/* ---------- jokes and one-liners ---------- */
var LINES={
  hit:['Bonk-tastic!','Is that all you&#8217;ve got?','I&#8217;m a hero, not a snack!','Pass the peas, I&#8217;m busy!','Nobody touches my pudding.','Manners, please!','Go home and have a think!','Sorry! Not sorry. Bit sorry.','Elbows off the table!','That&#8217;s for my sock!','Hero coming through!','Eat your veggies and bonk!'],
  special:['Watch this!','Ta-da!','Big move time!','Stand back!'],
  dizzy:['I&#8217;m fine! Just looking at the stars.','Five more minutes...','Who turned the world sideways?','Ooh, pretty birdies.','I meant to do that.'],
  up:['I&#8217;m up! I&#8217;m up!','Back for seconds!','Did I miss anything?','Ready again!'],
  friendMade:['Hooray, a new friend!','Friends are better than bonks.','Welcome to the team!'],
  friendBye:['Bye, friend!','See you at dinner!','Thanks for the help!'],
  cheer:['Thanks! I feel AMAZING!','You cheered! Power up!','The crowd goes wild!','For the family!'],
  waveIn:['Here they come!','Another wave!','Positions, everyone!','Plates down, heads up!'],
  clear:['Wave bonked! Pass the potatoes.','That&#8217;s another one!','Easy peasy, lemon squeezy.','Who&#8217;s still eating their peas?','Too easy. Next!','High fives all round!'],
  march:['Onward!','Mind the puddles.','Are we there yet?','Left, right, left, right!','Keep up, everyone!','Who packed the snacks?'],
  big:'A huge wave is coming!',
  snack:'Tactical snack break! The heroes have a biscuit and try again.',
  bossFriend:'Kindness wins! The boss wants to be friends.',
  timeUp:'Dinner&#8217;s nearly done. One last boss!',
  win:'Victory! The heroes saved dinner!'
};

return {FACTIONS:FACTIONS,MIXED:MIXED,ALLIES:ALLIES,TWISTS:TWISTS,ROLES:ROLES,PETS:PETS,LINES:LINES};
})();
