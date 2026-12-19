/* =====================================================================
   HERO TALES: THE FABLES (heroes/fables.js)

   Each day, every hero in the family steps into the same old tale. The
   tale keeps its ending and its lesson; the dice decide how the hero
   gets there. Mostly European folk tales and fables (Aesop, Grimm,
   Andersen, Perrault, Norse, Celtic, Dutch, Russian), plus a tale from
   further away where its lesson matches. All of them are hundreds or
   thousands of years old and free for anyone to retell. These are our
   own retellings, written for kids.

   TO ADD A TALE: add one { } block at the END of LIST. Day order is the
   list order, so adding never reshuffles past days.
     id      short name, never changed once in use
     t       title
     from    where it comes from, as the page shows it
     age     roughly how old
     scene   the opening background (see SCENES in art.js)
     moral   the lesson, in one line
     means   what the lesson means, for kids, two or three sentences
     ask     a question to talk about at dinner
     keep    the keepsake the hero takes home: name, and the ability it
             adds 1 to (once, whatever the dice)
     beats   the panels. Each one:
               s   background
               w   who else is in the panel (see CRITTERS in art.js)
               n   what happens
               r   the ability rolled ('might','quick','tough','clever',
                   'wise','heart'); leave out for no roll
               dc  the number to reach on d20 + bonus (10 easy, 12, 14 hard)
               ok  what happens on a success
               no  what happens on a miss (the tale still moves on)
               fx  the comic sound word shown with a success
             pet:1 marks the sidekick's panel (it adds the pet's trick).
     end     the last panel, how the tale ends
   Words in braces are filled in: {hero} the hero's name, {pet} the
   sidekick, {he} {him} {his} (and {He} {His}) for the hero.
   ===================================================================== */
window.Fables=(function(){
var LIST=[
{id:'lionmouse',t:'The Lion and the Mouse',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'savanna',
 moral:'No act of kindness is ever wasted, however small.',
 means:'The lion thought a mouse could never help him, but one day it did. Being kind to someone small costs you nothing, and you never know when they might be the one who helps you.',
 ask:'Who is someone small who helped you this week?',
 keep:{name:'A tiny mouse-made knot',r:'heart'},
 beats:[
  {s:'savanna',w:'lion',n:'{hero} and {pet} found a huge lion asleep in the long grass. A tiny mouse had run right over his nose, and the lion woke up and caught it under one big paw.',r:'heart',dc:12,ok:'{hero} stepped forward and asked the lion, very politely, to let the mouse go. \u201cOne day I might help you,\u201d squeaked the mouse. The lion laughed so hard that he lifted his paw.',no:'{hero} tried to speak, but out came a squeak almost as small as the mouse\u2019s. Still, the lion laughed at the mouse\u2019s promise and let it go.',fx:'PHEW!'},
  {s:'savanna',w:'mouse',n:'A few days later, a terrible roar rolled across the plain. The lion was tangled in an old net left in the grass.',r:'quick',dc:12,ok:'{hero} raced across the plain, leaping rocks all the way, and got there first.',no:'{hero} tripped twice on the way, but the roars kept {him} heading the right way.',fx:'ZOOM!'},
  {s:'savanna',w:'lion',pet:1,n:'The ropes were thick, and the lion thrashed about, which only made it worse.'},
  {s:'savanna',w:'mouse',n:'Then the little mouse arrived and began to nibble. {hero} helped by holding the ropes still.',r:'tough',dc:12,ok:'{hero} held on tight while the mouse chewed through rope after rope, until the net fell away.',no:'The ropes slipped from {his} hands once or twice, but the mouse kept nibbling until the net fell away.',fx:'SNIP SNIP!'}],
 end:'The lion bowed his great head to the mouse. \u201cYou were right,\u201d he said. From then on, the lion and the mouse were the best of friends, and {hero} was invited to every picnic on the plain.'},

{id:'tortoisehare',t:'The Tortoise and the Hare',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'meadow',
 moral:'Slow and steady wins the race.',
 means:'The hare was much faster, but he showed off and stopped for a nap. The tortoise just kept going and won. Keeping at something, a little at a time, often beats being fast but giving up.',
 ask:'What are you getting better at, a little at a time?',
 keep:{name:'A tortoise-shell medal',r:'tough'},
 beats:[
  {s:'meadow',w:'hare',n:'The hare was boasting again. \u201cNobody can beat me!\u201d The tortoise said, \u201cI\u2019ll race you.\u201d Everyone laughed, and {hero} was asked to be the starter.',r:'heart',dc:10,ok:'{hero} stood on a stump and shouted \u201cReady, steady, GO!\u201d so well that the whole meadow cheered.',no:'{hero}\u2019s \u201cGO!\u201d came out as a hiccup, but both racers set off anyway.',fx:'GO!'},
  {s:'meadow',w:'hare',n:'The hare shot off and was soon far ahead. He looked back, laughed, and lay down under a tree for a nap.',r:'wise',dc:12,ok:'{hero} noticed the hare snoring and quietly told the tortoise, \u201cJust keep going.\u201d',no:'{hero} was busy watching a butterfly and missed it, but the tortoise just kept plodding.',fx:'ZZZ\u2026'},
  {s:'meadow',w:'tortoise',pet:1,n:'Halfway along, a gang of crows tried to tease the tortoise into giving up.'},
  {s:'meadow',w:'tortoise',n:'The finish line was close. The hare woke with a jump and sprinted with all his might.',r:'quick',dc:12,ok:'{hero} dashed to the finish line to hold the ribbon just in time.',no:'{hero} got tangled in the ribbon, but untangled it just in time.',fx:'WHOOSH!'}],
 end:'The tortoise stepped over the line one whisker ahead of the hare. The hare never boasted again, and {hero} gave the tortoise a medal made of a shiny shell.'},

{id:'antgrass',t:'The Ant and the Grasshopper',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'farm',
 moral:'Work today, and you\u2019ll be glad of it tomorrow.',
 means:'All summer the ants worked and the grasshopper played. When winter came, the ants had food and the grasshopper had none. It\u2019s good to have fun, but it\u2019s smart to get ready for what\u2019s coming too.',
 ask:'What could you do today that you\u2019ll be glad about next week?',
 keep:{name:'A golden grain of wheat',r:'wise'},
 beats:[
  {s:'farm',w:'ant',n:'It was a hot summer\u2019s day. The ants were carrying grain to their nest, one heavy seed at a time, and they asked {hero} to help.',r:'might',dc:12,ok:'{hero} carried three seeds at once, and the ants gave {him} a tiny cheer.',no:'{hero} dropped a seed down a crack, but carried plenty more.',fx:'HEAVE!'},
  {s:'farm',w:'grasshopper',n:'Nearby, the grasshopper played his fiddle all day. \u201cWhy work?\u201d he sang. \u201cThere\u2019s food everywhere!\u201d',r:'clever',dc:12,ok:'{hero} explained that winter was coming, but the grasshopper just played louder.',no:'{hero} tried to warn him, but got the words muddled, and the grasshopper just played louder.',fx:'TWANG!'},
  {s:'winter',w:'grasshopper',n:'Winter came. Snow covered the fields. The grasshopper sat shivering, cold and hungry.',r:'tough',dc:12,ok:'{hero} trudged through the snow to find him and led him to the ants\u2019 door.',no:'{hero} got lost in the snow for a while, but found the grasshopper in the end.',fx:'CRUNCH CRUNCH'},
  {s:'winter',w:'ant',pet:1,n:'The ants\u2019 door was frozen shut.'}],
 end:'The ants let the grasshopper in. They shared their food, and he played his fiddle for them all winter long. Next summer, the grasshopper worked alongside the ants, and played in the evenings.'},

{id:'wolf',t:'The Boy Who Cried Wolf',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'hills',
 moral:'If you tell fibs, people won\u2019t believe you even when you tell the truth.',
 means:'The boy shouted \u201cWolf!\u201d as a joke, again and again. When a real wolf came, nobody believed him. Being honest means people will trust you when it really matters.',
 ask:'Why does it matter that people can trust what you say?',
 keep:{name:'A shepherd\u2019s whistle',r:'wise'},
 beats:[
  {s:'hills',w:'sheep',n:'A bored shepherd boy shouted, \u201cWolf! Wolf!\u201d The villagers came running up the hill, but there was no wolf. The boy just laughed.',r:'wise',dc:10,ok:'{hero} told the boy that it wasn\u2019t a good joke. The boy shrugged.',no:'{hero} laughed too, before {he} saw the villagers\u2019 cross faces.',fx:'HA HA!'},
  {s:'hills',w:'sheep',n:'The boy did it again the next day. This time fewer people came, and they were very cross.',r:'heart',dc:12,ok:'{hero} said sorry to the villagers for the trouble, and they smiled a little.',no:'{hero} tried to calm everyone down, but the villagers grumbled all the way home.',fx:'GRUMBLE'},
  {s:'hills',w:'wolf',n:'Then a real wolf crept out of the trees! The boy shouted, \u201cWolf! Wolf!\u201d but nobody came.',r:'quick',dc:14,ok:'{hero} ran around the flock and kept the sheep together in a tight huddle.',no:'The sheep scattered in every direction, and {hero} ran in circles trying to round them up.',fx:'BAA!'},
  {s:'hills',w:'wolf',pet:1,n:'The wolf crept closer to the smallest lamb.'}],
 end:'The wolf ran off into the woods, and every sheep came home safe. The boy hung his head. \u201cI\u2019ll never tell a fib like that again,\u201d he said. And he never did.'},

{id:'foxcrow',t:'The Fox and the Crow',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'forest',
 moral:'Watch out for people who flatter you to get what they want.',
 means:'The fox told the crow she had a beautiful voice, just so she would open her beak and drop her cheese. When someone praises you a lot, it\u2019s worth asking what they want from you.',
 ask:'How can you tell a real compliment from a trick?',
 keep:{name:'A glossy black feather',r:'clever'},
 beats:[
  {s:'forest',w:'crow',n:'A crow sat high in a tree with a big piece of cheese in her beak. {hero} and {pet} were having lunch underneath.',r:'wise',dc:12,ok:'{hero} spotted a fox sneaking through the ferns, licking its lips.',no:'{hero} was too busy with lunch to notice the fox sneaking through the ferns.',fx:'SNIFF SNIFF'},
  {s:'forest',w:'fox',n:'\u201cWhat a beautiful bird!\u201d said the fox. \u201cI bet her singing is the loveliest in the forest.\u201d',r:'heart',dc:14,ok:'{hero} called up, \u201cDon\u2019t listen! He wants your cheese!\u201d The crow paused\u2026',no:'{hero} opened {his} mouth to warn the crow, but a sneeze came out instead.',fx:'PSST!'},
  {s:'forest',w:'crow',n:'But the crow loved compliments too much. She opened her beak to sing, \u201cCAAAW!\u201d, and the cheese fell down, down, down.',r:'quick',dc:12,ok:'{hero} dived and caught the cheese a moment before the fox could.',no:'{hero} dived, but the fox caught the cheese first and trotted off, very pleased.',fx:'CATCH!'},
  {s:'forest',w:'crow',pet:1,n:'The crow sat in the tree, embarrassed and hungry.'}],
 end:'The crow learned her lesson. \u201cNext time someone praises me too much,\u201d she said, \u201cI\u2019ll keep my beak shut and ask what they want.\u201d {hero} and the crow shared what was left of lunch.'},

{id:'windsun',t:'The North Wind and the Sun',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'hills',
 moral:'Gentleness often works better than force.',
 means:'The wind tried to blow a traveller\u2019s cloak off, but the harder it blew, the tighter the traveller held on. The sun just shone warmly, and the traveller took the cloak off by themselves. Being kind gets better results than being bossy.',
 ask:'When has being gentle worked better than being pushy?',
 keep:{name:'A warm sunstone',r:'heart'},
 beats:[
  {s:'hills',w:'wind',n:'High above the hills, the North Wind and the Sun were arguing about who was stronger. Then they spotted {hero}, walking along in {his} cape.',r:'wise',dc:10,ok:'{hero} heard them argue and smiled. {He} had a feeling that a test was about to begin.',no:'{hero} didn\u2019t notice a thing and kept on walking, humming a tune.',fx:'HMM?'},
  {s:'storm',w:'wind',n:'\u201cWhoever gets that cape off wins,\u201d said the Wind. He blew and blew, a howling, freezing gale.',r:'tough',dc:14,ok:'{hero} held on to {his} cape and stood firm, like a rock in the wind.',no:'{hero} was blown along like a leaf, but somehow kept hold of {his} cape.',fx:'WHOOOOSH!'},
  {s:'storm',w:'wind',pet:1,n:'The wind blew even harder. Hats, leaves and a very surprised duck flew past.'},
  {s:'hills',w:'sun',n:'Then it was the Sun\u2019s turn. The Sun just smiled and shone, gently and warmly.',r:'wise',dc:10,ok:'{hero} felt the warmth, smiled back at the sky and took off the cape all by {him}self.',no:'{hero} kept the cape on for a while, getting hotter and hotter, until {he} finally took it off.',fx:'AHHH!'}],
 end:'The Sun had won, without pushing at all. The Wind went off to sulk over the sea, and {hero} sat in the sunshine with {pet}, cape folded neatly on {his} lap.'},

{id:'townmouse',t:'The Town Mouse and the Country Mouse',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'farm',
 moral:'A simple life with peace is better than a fancy life full of fear.',
 means:'The town mouse had fancy food, but had to run from cats and dogs all the time. The country mouse had plain food, but could eat it in peace. Having lots of nice things isn\u2019t worth it if you\u2019re always worried.',
 ask:'What makes you feel safe and happy at home?',
 keep:{name:'A crumb of country cheese',r:'wise'},
 beats:[
  {s:'farm',w:'mouse',n:'The country mouse invited her cousin from town for dinner: barley, roots and corn. \u201cIs that all?\u201d sniffed the town mouse. \u201cCome to town and see how I live!\u201d',r:'heart',dc:10,ok:'{hero} thanked the country mouse for a delicious dinner, and she glowed with pride.',no:'{hero} accidentally said the barley was \u201ca bit boring\u201d, and the country mouse looked hurt.',fx:'YUM!'},
  {s:'town',w:'mouse',n:'In town, there was a feast on a grand table: cakes, cheese and jelly. Then the door burst open!',r:'quick',dc:12,ok:'{hero} scooped up both mice and ducked behind a teapot in a flash.',no:'{hero} knocked over a jelly, which wobbled everywhere, but everyone got behind the teapot in time.',fx:'WOBBLE!'},
  {s:'town',w:'dog',pet:1,n:'A big house dog came sniffing along the table, nose twitching.'},
  {s:'town',w:'mouse',n:'They had barely sat down again when the cook came in with a broom!',r:'clever',dc:12,ok:'{hero} made a quick plan: through the mouse hole, under the rug, out the back door.',no:'{hero}\u2019s plan went a bit wrong, and they ended up in the flour bin, but they got out.',fx:'SCURRY!'}],
 end:'The country mouse packed her bag. \u201cThank you,\u201d she said, \u201cbut I\u2019d rather eat barley in peace than cake in fear.\u201d {hero} walked her home, and they ate a plain, happy supper together.'},

{id:'crowpitcher',t:'The Crow and the Pitcher',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'meadow',
 moral:'Little by little does the trick.',
 means:'The thirsty crow couldn\u2019t reach the water, so she dropped in pebbles one by one until the water rose. A big problem can often be solved with lots of small steps and some clever thinking.',
 ask:'What big job could you do in small steps?',
 keep:{name:'A smooth thinking pebble',r:'clever'},
 beats:[
  {s:'meadow',w:'crow',n:'It hadn\u2019t rained for weeks. A thirsty crow found a tall jug with a little water at the bottom, but her beak couldn\u2019t reach it.',r:'might',dc:14,ok:'{hero} tried to tip the jug over, but it was stone, and far too heavy. A good try, though!',no:'{hero} pushed and pushed, but the stone jug didn\u2019t budge one bit.',fx:'NNNGH!'},
  {s:'meadow',w:'crow',n:'The crow looked at the jug, then at the pebbles on the ground. She had an idea.',r:'clever',dc:12,ok:'{hero} guessed it at once: \u201cPebbles push the water up!\u201d The crow nodded.',no:'{hero} was puzzled, until {he} watched the crow pick up the first pebble.',fx:'AHA!'},
  {s:'meadow',w:'crow',n:'Plop. Plop. Plop. One pebble at a time, the water crept up.',r:'tough',dc:12,ok:'{hero} helped fetch pebbles for ages without getting tired.',no:'{hero} got tired and sat down for a rest, but the crow kept going.',fx:'PLOP!'},
  {s:'meadow',w:'crow',pet:1,n:'They were running out of pebbles near the jug.'}],
 end:'At last the water reached the top. The crow drank and drank. \u201cWhen you can\u2019t do it all at once,\u201d she said, \u201cdo it one pebble at a time.\u201d'},

{id:'dogbone',t:'The Dog and Its Reflection',from:'Aesop\u2019s Fables, ancient Greece',age:'about 2,500 years old',scene:'river',
 moral:'If you\u2019re greedy, you can lose what you already have.',
 means:'A dog with a bone saw his reflection in the river and thought it was another dog with a bigger bone. He snapped at it and dropped his own bone in the water. It\u2019s good to be happy with what you have.',
 ask:'What are you happy to have right now?',
 keep:{name:'A lucky bone charm',r:'wise'},
 beats:[
  {s:'village',w:'dog',n:'A scruffy village dog trotted past with a big juicy bone. {pet} stared at it longingly.',r:'heart',dc:10,ok:'{hero} gave {pet} a scratch behind the ears and a biscuit instead.',no:'{hero} had nothing to give {pet} but a pat, which had to do.',fx:'CRUNCH!'},
  {s:'river',w:'dog',n:'The dog crossed a little bridge over a still river and looked down. There was another dog in the water, with an even bigger bone!',r:'wise',dc:12,ok:'{hero} called out, \u201cThat\u2019s just your reflection!\u201d The dog didn\u2019t listen.',no:'{hero} thought for a second that there really was another dog down there.',fx:'GRRR\u2026'},
  {s:'river',w:'dog',n:'The greedy dog snapped at the other dog\u2019s bone, and his own bone fell into the river.',r:'quick',dc:14,ok:'{hero} lay flat on the bridge and fished the bone out with a stick.',no:'{hero} reached for it, but the bone sank out of sight.',fx:'SPLOOSH!'},
  {s:'river',w:'dog',pet:1,n:'The dog sat on the bridge, sad and dripping.'}],
 end:'The dog learned that the bone in his mouth was worth more than any bone in a reflection. From then on, he carried his bones the long way round, far from the river.'},

{id:'goldengoose',t:'The Golden Goose',from:'Brothers Grimm, Germany',age:'written down about 200 years ago, and told for much longer',scene:'forest',
 moral:'Kindness and sharing bring good luck.',
 means:'Two proud brothers wouldn\u2019t share their lunch with a little old man, but the youngest did, and he was given a golden goose. Sharing what you have, even when it\u2019s not much, makes good things happen.',
 ask:'Who could you share something with tomorrow?',
 keep:{name:'A golden feather',r:'heart'},
 beats:[
  {s:'forest',w:'oldman',n:'Deep in the forest, a little grey man asked {hero} for a bite of lunch. All {hero} had was a dry crust and some water.',r:'heart',dc:10,ok:'{hero} shared it all with a smile, and the crust turned into a cake!',no:'{hero} hesitated for a moment, then shared it anyway, and the crust turned into a cake!',fx:'TA-DA!'},
  {s:'forest',w:'goose',n:'\u201cCut down that old tree,\u201d said the little man. Inside its roots sat a goose with feathers of pure gold.',r:'might',dc:12,ok:'{hero} swung the axe and the tree came down in one go.',no:'It took {hero} forty-three swings, but down came the tree.',fx:'TIMBER!'},
  {s:'village',w:'goose',n:'At the inn, a greedy girl grabbed a golden feather, and stuck fast! Her sister grabbed her and stuck too. Then a parson, a farmer and the sexton!',r:'quick',dc:12,ok:'{hero} led the whole wobbly, stuck-together line through the town at a perfect trot.',no:'{hero} stumbled, and the whole stuck-together line fell over like dominoes, then got up again.',fx:'BOING BOING!'},
  {s:'castle',w:'princess',pet:1,n:'In the castle lived a princess who had never once laughed. The king had promised a reward to anyone who could make her laugh.'}],
 end:'The princess saw the silly stuck-together parade and laughed so hard she cried. The whole kingdom laughed with her, and {hero} was made Royal Bringer of Giggles.'},

{id:'shoemaker',t:'The Elves and the Shoemaker',from:'Brothers Grimm, Germany',age:'written down about 200 years ago',scene:'workshop',
 moral:'When someone helps you, find a way to thank them.',
 means:'Tiny elves secretly made shoes for a poor shoemaker every night. When he found out, he and his wife made the elves tiny clothes to say thank you. Noticing kindness and saying thank you matters.',
 ask:'Who helped you lately that you could thank?',
 keep:{name:'A thimble-sized boot',r:'clever'},
 beats:[
  {s:'workshop',w:'shoemaker',n:'A poor shoemaker had leather for only one more pair of shoes. Each morning, he found beautiful shoes already made! He asked {hero} to help solve the mystery.',r:'tough',dc:12,ok:'{hero} hid behind the curtain and stayed awake all night without a single yawn.',no:'{hero} nodded off once, but woke up just in time.',fx:'YAWN!'},
  {s:'night',w:'elf',n:'At midnight, two tiny elves climbed in through the window and began to stitch and hammer, quick as anything.',r:'wise',dc:12,ok:'{hero} noticed they had no clothes at all, and were shivering.',no:'{hero} was so amazed by their stitching that {he} only noticed later that they were shivering.',fx:'TAP TAP TAP'},
  {s:'workshop',w:'shoemaker',n:'\u201cLet\u2019s make them clothes to say thank you,\u201d said the shoemaker\u2019s wife. {hero} helped sew tiny shirts, coats and boots.',r:'clever',dc:14,ok:'{hero} measured perfectly, guessing elf sizes from their footprints in the dust.',no:'{hero} made one coat far too big, so it became a sleeping bag instead.',fx:'SNIP!'},
  {s:'night',w:'elf',pet:1,n:'That night they laid the clothes out on the bench and hid.'}],
 end:'The elves put on their new clothes, danced about the workshop, and sang, \u201cNow we\u2019re dressed so fine and neat, we\u2019ll go dancing down the street!\u201d They never came back, but the shoemaker did well for the rest of his life.'},

{id:'bremen',t:'The Bremen Town Musicians',from:'Brothers Grimm, Germany',age:'written down about 200 years ago',scene:'forest',
 moral:'Together, we\u2019re stronger than we are alone.',
 means:'A donkey, a dog, a cat and a rooster were all too old to be wanted, so they set off together. As a team they scared away a gang of robbers and found a home. Everyone has something to offer, especially together.',
 ask:'What does each person in our family add to the team?',
 keep:{name:'A rooster\u2019s bell',r:'heart'},
 beats:[
  {s:'hills',w:'donkey',n:'An old donkey was heading to the town of Bremen to be a musician. On the way, he met an old dog, an old cat and a rooster, and they all joined in. So did {hero} and {pet}!',r:'heart',dc:10,ok:'{hero} got the whole band singing in tune. Well, nearly in tune.',no:'{hero}\u2019s first song sounded like a squeaky gate, but everyone sang along anyway.',fx:'HEE-HAW!'},
  {s:'night',w:'donkey',n:'Night fell in the deep forest. The rooster flew up a tree and saw a light: a cottage!',r:'quick',dc:12,ok:'{hero} crept to the window and peeked in. A gang of robbers was eating a feast.',no:'{hero} crept up so noisily that a robber looked up, but saw nothing.',fx:'PEEK!'},
  {s:'night',w:'robber',n:'\u201cWe need a plan,\u201d said the donkey. {hero} helped build a tower: donkey, dog on top, cat on top of that, and the rooster at the very top.',r:'clever',dc:12,ok:'{hero} planned the tower so well that it didn\u2019t even wobble.',no:'The tower wobbled terribly, but it held.',fx:'WOBBLE\u2026'},
  {s:'night',w:'robber',pet:1,n:'Then everyone made their loudest noise at once.'}],
 end:'The robbers ran off into the night, sure a monster had come. The animals and {hero} ate the feast, and the band liked the cottage so much they never reached Bremen at all.'},

{id:'duckling',t:'The Ugly Duckling',from:'Hans Christian Andersen, Denmark',age:'written in 1843',scene:'river',
 moral:'Don\u2019t judge anyone by how they look. Everyone grows in their own time.',
 means:'A little bird was teased for looking different from the ducklings. After a hard winter, he grew into a beautiful swan. Being different isn\u2019t being worse, and people change a lot as they grow.',
 ask:'What\u2019s something that makes you different, in a good way?',
 keep:{name:'A swan\u2019s white feather',r:'heart'},
 beats:[
  {s:'farm',w:'duckling',n:'In the farmyard, one duckling was big, grey and clumsy. The other ducks pecked at him and called him ugly.',r:'heart',dc:12,ok:'{hero} told the ducks, very firmly, that teasing is never OK. They waddled off in a huff.',no:'{hero} tried to stop the teasing, but the ducks just quacked louder. {hero} stayed by the duckling\u2019s side anyway.',fx:'QUACK!'},
  {s:'winter',w:'duckling',n:'The duckling ran away. Winter came, cold and long, and the pond froze around him.',r:'tough',dc:14,ok:'{hero} broke the ice and wrapped the duckling in {his} cape until morning.',no:'{hero} was freezing too, but stayed with the duckling through the long night.',fx:'CRACK!'},
  {s:'winter',w:'duckling',pet:1,n:'They needed somewhere warm to wait out the winter.'},
  {s:'river',w:'swan',n:'Spring came. Three beautiful swans glided down the river. The duckling looked into the water and saw\u2026',r:'wise',dc:10,ok:'{hero} had guessed it all along: \u201cYou\u2019re a swan!\u201d',no:'{hero} gasped, just as surprised as the duckling.',fx:'GASP!'}],
 end:'He wasn\u2019t an ugly duckling at all. He was a young swan. The other swans bowed their heads to welcome him, and he swam off with them, the happiest bird on the river.'},

{id:'emperor',t:'The Emperor\u2019s New Clothes',from:'Hans Christian Andersen, Denmark',age:'written in 1837',scene:'castle',
 moral:'Be brave enough to say what\u2019s true, even when nobody else will.',
 means:'Two tricksters sold the emperor invisible clothes and said only clever people could see them. Everyone pretended to see them so they wouldn\u2019t look silly, until a child said, \u201cHe\u2019s wearing nothing at all!\u201d Telling the truth takes courage.',
 ask:'When is it hard to say what you really think?',
 keep:{name:'A thread of invisible cloth',r:'heart'},
 beats:[
  {s:'castle',w:'emperor',n:'Two strangers came to the palace. \u201cWe weave magic cloth,\u201d they said, \u201cthat only clever people can see.\u201d The emperor ordered a whole outfit.',r:'clever',dc:12,ok:'{hero} peered at the empty loom and whispered to {pet}, \u201cThere\u2019s nothing there.\u201d',no:'{hero} squinted at the loom for ages, wondering if {he} needed glasses.',fx:'HMMM\u2026'},
  {s:'castle',w:'emperor',n:'Everyone at the palace pretended to see the cloth. \u201cMarvellous!\u201d \u201cSuch colours!\u201d',r:'wise',dc:12,ok:'{hero} noticed everyone was too scared of looking silly to tell the truth.',no:'{hero} nearly said \u201cMarvellous!\u201d too, then stopped.',fx:'OOOH!'},
  {s:'town',w:'emperor',pet:1,n:'The emperor marched through town in his \u201cnew clothes\u201d. The crowd clapped and cheered, but nobody said a word.'},
  {s:'town',w:'crowd',n:'{hero} stepped out of the crowd. It was time to say it.',r:'heart',dc:14,ok:'\u201cHe\u2019s wearing nothing but his undies!\u201d {hero} shouted, loud and clear.',no:'{hero}\u2019s voice came out small, but a little girl heard and shouted it for {him}.',fx:'GASP!'}],
 end:'The whole town burst out laughing. The emperor turned red, then laughed too. The tricksters were chased out of town, and from then on, the emperor always asked {hero} for an honest opinion.'},

{id:'stonesoup',t:'Stone Soup',from:'a folk tale told all over Europe',age:'at least 300 years old',scene:'village',
 moral:'When everyone gives a little, there\u2019s plenty for all.',
 means:'A hungry traveller said he could make soup from a stone. Bit by bit, each villager added something, and soon there was a delicious soup for everyone. Small gifts add up when everyone shares.',
 ask:'What could our family make together that none of us could alone?',
 keep:{name:'The magic soup stone',r:'clever'},
 beats:[
  {s:'village',w:'traveller',n:'A hungry traveller came to a village where nobody would share their food. \u201cNo matter,\u201d he said. \u201cI\u2019ll make soup from a stone!\u201d {hero} lent him a big pot.',r:'might',dc:10,ok:'{hero} carried the huge pot of water to the fire all by {him}self.',no:'{hero} sloshed half the water out and had to fill it again.',fx:'SLOSH!'},
  {s:'village',w:'villager',n:'The villagers came to watch. \u201cIt\u2019s lovely,\u201d said the traveller, tasting it, \u201cbut it would be even better with an onion.\u201d',r:'heart',dc:12,ok:'{hero} went door to door, and soon there were onions, carrots, potatoes and herbs.',no:'{hero} knocked on six doors before anyone answered, but soon the vegetables came.',fx:'PLONK!'},
  {s:'village',w:'traveller',pet:1,n:'The soup needed one more thing, but nobody could think what.'},
  {s:'village',w:'traveller',n:'The soup bubbled and smelled wonderful. Now it needed stirring, for a long, long time.',r:'tough',dc:12,ok:'{hero} stirred and stirred and never stopped once.',no:'{hero}\u2019s arm got tired, so the villagers took turns.',fx:'BUBBLE BUBBLE'}],
 end:'The whole village sat down together and ate the best soup they had ever tasted. \u201cAll from a stone!\u201d they said. The traveller winked at {hero}. They both knew the secret.'},

{id:'billygoats',t:'The Three Billy Goats Gruff',from:'Norwegian folk tale, collected by Asbj\u00f8rnsen and Moe',age:'written down about 180 years ago',scene:'river',
 moral:'Bullies can be beaten with brains and teamwork.',
 means:'A grumpy troll wouldn\u2019t let anyone cross his bridge. The goats worked together: the small ones kept him talking until the biggest goat came. Standing up to a bully works best when you\u2019re not alone.',
 ask:'What would you do if you saw someone being bullied?',
 keep:{name:'A goat\u2019s lucky horn',r:'might'},
 beats:[
  {s:'river',w:'troll',n:'Three billy goats wanted to cross a bridge to the green grass on the other side. But a grumpy troll lived under the bridge!',r:'clever',dc:12,ok:'{hero} made a plan: little goat first, then middle goat, then the biggest goat of all.',no:'{hero} scratched {his} head until the littlest goat came up with the plan himself.',fx:'TRIP TRAP!'},
  {s:'river',w:'troll',n:'\u201cWho\u2019s that trip-trapping over my bridge?\u201d roared the troll. The little goat trembled.',r:'heart',dc:14,ok:'{hero} stood beside the little goat. \u201cWait for my big brother,\u201d the goat said bravely. \u201cHe\u2019s much bigger.\u201d',no:'{hero}\u2019s knees knocked, but the little goat still said, \u201cWait for my big brother!\u201d',fx:'ROAR!'},
  {s:'river',w:'goat',pet:1,n:'The troll was getting hungry and impatient.'},
  {s:'river',w:'goat',n:'Then came the biggest billy goat gruff, TRIP TRAP, TRIP TRAP!',r:'might',dc:12,ok:'{hero} and the big goat charged together and bumped the troll right off the bridge.',no:'{hero} slipped on the bridge, but the big goat bumped the troll off anyway.',fx:'SPLASH!'}],
 end:'The troll floated off down the river and was never seen again. The goats ate so much green grass that they could hardly walk home, and they let {hero} and {pet} cross the bridge whenever they liked.'},

{id:'salmon',t:'The Salmon of Knowledge',from:'Irish legend of Fionn mac Cumhaill',age:'more than 1,000 years old',scene:'river',
 moral:'Wisdom comes to those who are patient and honest.',
 means:'An old poet waited seven years to catch a magic salmon. His helper Fionn cooked it, burned his thumb, and sucked it, so the wisdom went to him. Fionn told the truth about what happened, and grew up to be a great and wise leader.',
 ask:'Why is it good to own up when something goes wrong?',
 keep:{name:'A silver fish scale',r:'wise'},
 beats:[
  {s:'river',w:'poet',n:'By the river Boyne, an old poet called Finnegas had been trying to catch the Salmon of Knowledge for seven whole years. Whoever ate it would know everything.',r:'tough',dc:12,ok:'{hero} sat with him all day, as patient as a stone.',no:'{hero} got fidgety after ten minutes, then made {him}self sit still.',fx:'\u2026'},
  {s:'river',w:'salmon',n:'At last, a great silver salmon flashed in the water!',r:'quick',dc:14,ok:'{hero} helped land the fish in one swift scoop.',no:'{hero} fell in the river, but the poet caught the salmon anyway.',fx:'SPLASH!'},
  {s:'night',w:'boy',n:'Finnegas asked young Fionn to cook it, but not to taste a bite. {hero} helped watch the fire.',r:'wise',dc:12,ok:'{hero} noticed a blister on the salmon\u2019s skin, just as Fionn pressed it with his thumb.',no:'{hero} was busy with the fire, then heard a yelp: Fionn had burned his thumb on the fish.',fx:'OUCH!'},
  {s:'night',w:'boy',pet:1,n:'Fionn sucked his burned thumb, and suddenly he knew things. Lots of things. He looked worried.'}],
 end:'Fionn told Finnegas the truth, and the old poet smiled. \u201cThen the wisdom was meant for you.\u201d Fionn grew up to be a great leader, and whenever he needed to think, he put his thumb to his mouth. {hero} always remembered to be honest, like Fionn.'},

{id:'turnip',t:'The Giant Turnip',from:'Russian folk tale',age:'told for hundreds of years',scene:'farm',
 moral:'Every helper counts, even the smallest one.',
 means:'A turnip grew so huge that nobody could pull it out alone. Grandpa, Grandma, a girl, the dog and the cat all pulled, but it only came out when the tiny mouse joined in. Every bit of help makes a difference.',
 ask:'When did a small bit of help make a big difference for you?',
 keep:{name:'A turnip-leaf badge',r:'might'},
 beats:[
  {s:'farm',w:'grandpa',n:'An old man planted a turnip seed, and it grew and grew and GREW, until it was bigger than a house.',r:'might',dc:14,ok:'{hero} pulled with all {his} strength, and the turnip wobbled. Just a bit.',no:'{hero} pulled and pulled, but the turnip didn\u2019t move at all.',fx:'HEAVE!'},
  {s:'farm',w:'grandma',n:'Grandpa pulled, then Grandma pulled Grandpa, then a little girl pulled Grandma. Still it stuck.',r:'clever',dc:12,ok:'{hero} lined everyone up from biggest to smallest so they could all pull together.',no:'Everyone pulled at different times, and they all fell in a heap. Then they tried again together.',fx:'HO-HUP!'},
  {s:'farm',w:'grandpa',pet:1,n:'They still needed more pullers.'},
  {s:'farm',w:'mouse',n:'Last of all, a tiny mouse came and grabbed the end of the line.',r:'tough',dc:12,ok:'{hero} held the line steady while everyone gave one last, giant pull.',no:'{hero}\u2019s grip slipped, but the mouse held on tight.',fx:'POP!'}],
 end:'Out came the turnip, and everyone tumbled over in a heap! There was enough turnip soup for the whole village all winter. And the mouse? The mouse got the first bowl.'},

{id:'diamonds',t:'Diamonds and Toads',from:'Charles Perrault, France',age:'written in 1697',scene:'forest',
 moral:'Kind words are worth more than diamonds.',
 means:'A kind girl gave water to an old woman, who was really a fairy, and from then on flowers and jewels fell from her mouth when she spoke. Her rude sister was unkind to the same fairy, and toads fell from hers! How we speak to people matters.',
 ask:'What kind thing could you say to someone tomorrow?',
 keep:{name:'A tiny talking-flower',r:'heart'},
 beats:[
  {s:'forest',w:'girl',n:'A kind girl was fetching water from the well when an old woman asked for a drink. {hero} was there too.',r:'heart',dc:10,ok:'{hero} helped the girl fill a cup and hand it over with a smile.',no:'{hero} splashed the old woman by accident, but she just laughed.',fx:'SPLISH!'},
  {s:'forest',w:'fairy',n:'The old woman glowed and turned into a fairy! \u201cFor your kindness,\u201d she said, \u201cevery word you speak will bring a flower or a jewel.\u201d',r:'wise',dc:12,ok:'{hero} realised the fairy had been testing them all along.',no:'{hero} was so dazzled by the glow that {he} had to sit down.',fx:'SPARKLE!'},
  {s:'forest',w:'girl',n:'The girl\u2019s rude sister heard and rushed to the well. But this time the fairy came as a grand lady, and the sister said, \u201cGet your own water!\u201d',r:'clever',dc:12,ok:'{hero} tried to warn her to be polite, but she wouldn\u2019t listen.',no:'{hero} was too slow to say anything at all.',fx:'HMPH!'},
  {s:'forest',w:'toad',pet:1,n:'Now, every time the rude sister spoke, a toad hopped out! There were toads everywhere.'}],
 end:'The rude sister learned, slowly, to speak kindly, and her toads turned into butterflies one by one. And {hero} found that kind words really did feel like little jewels.'},

{id:'stavoren',t:'The Lady of Stavoren',from:'Dutch legend from Friesland',age:'told for about 600 years',scene:'sea',
 moral:'Don\u2019t waste good things, and don\u2019t let pride make you greedy.',
 means:'A very rich lady ordered her captain to bring back the most precious thing in the world. He brought wheat, and she was so angry that she threw it into the sea. The wheat grew into a sandbank that blocked the harbour, and the rich town became poor. In the Netherlands, the sandbank is still called the Lady\u2019s Sand.',
 ask:'What everyday things are actually really precious?',
 keep:{name:'A ship\u2019s brass compass',r:'wise'},
 beats:[
  {s:'sea',w:'lady',n:'In the rich old town of Stavoren lived a lady with more gold than anyone. \u201cBring me the most precious thing in the world,\u201d she told her captain.',r:'wise',dc:12,ok:'{hero} sailed with the captain and suggested: \u201cWhat\u2019s more precious than bread? Bring wheat!\u201d',no:'{hero} thought about it for days, until the captain decided on wheat.',fx:'AHOY!'},
  {s:'storm',w:'captain',n:'The ship came home through a wild storm, full of golden wheat.',r:'tough',dc:14,ok:'{hero} held the wheel steady through the storm alongside the captain.',no:'{hero} was terribly seasick, but the ship made it home.',fx:'CRASH!'},
  {s:'sea',w:'lady',n:'\u201cWheat?\u201d shouted the lady. \u201cThrow it all into the sea!\u201d',r:'heart',dc:14,ok:'{hero} begged her to give it to the hungry people of the town instead. She refused.',no:'{hero} was too shocked to speak.',fx:'NOOO!'},
  {s:'sea',w:'captain',pet:1,n:'The wheat was tipped into the harbour, sack after sack.'}],
 end:'The wheat sprouted on the seabed and grew into a huge sandbank. Ships couldn\u2019t get in, and the rich town grew poor. The sandbank is still there, and it\u2019s still called the Vrouwenzand: the Lady\u2019s Sand.'},

{id:'dike',t:'The Boy at the Dike',from:'a Dutch tale from the 1865 book Hans Brinker, or the Silver Skates',age:'about 160 years old',scene:'dike',
 moral:'One brave act, done at the right moment, can save a lot.',
 means:'A boy found a tiny leak in the wall that kept the sea out of his town. He kept his finger in it all night until help came. The tale was written by an American, Mary Mapes Dodge, but the Dutch loved it, and there are statues of the boy in the Netherlands.',
 ask:'What small thing could you fix before it becomes a big problem?',
 keep:{name:'A little Dutch clog',r:'tough'},
 beats:[
  {s:'dike',w:'boy',n:'Walking home along the dike, the big wall that keeps the sea out, {hero} heard a trickle. A tiny hole! Water was squirting through.',r:'wise',dc:12,ok:'{hero} knew right away: a tiny hole can become a big one, and the town was behind the wall.',no:'{hero} almost walked past, then heard the trickle getting louder.',fx:'TRICKLE\u2026'},
  {s:'dike',w:'boy',n:'A boy ran up, out of breath. \u201cPut your finger in it!\u201d he cried, and pushed his own finger in. {hero} helped him block it.',r:'might',dc:12,ok:'{hero} pressed hard, and the water stopped.',no:'{hero}\u2019s hand slipped and {he} got soaked, but they blocked the hole.',fx:'SQUISH!'},
  {s:'night',w:'boy',pet:1,n:'Night came. Someone needed to fetch help from the town.'},
  {s:'night',w:'boy',n:'It was cold and dark, and their arms ached. But they couldn\u2019t let go.',r:'tough',dc:14,ok:'{hero} told stories all night to keep them both going.',no:'{hero} shivered and yawned, but never let go.',fx:'BRRR!'}],
 end:'At sunrise, the townspeople came running with spades and clay and fixed the dike. The whole town cheered for the boy and {hero}. One small hole, blocked in time, had saved them all.'},

{id:'monkeycroc',t:'The Monkey and the Crocodile',from:'the Panchatantra, ancient India',age:'about 2,000 years old',scene:'river',
 moral:'Keep a cool head when you\u2019re in trouble.',
 means:'A crocodile tricked a monkey into riding on his back, then said he wanted the monkey\u2019s heart. The monkey stayed calm and said, \u201cI left it up in my tree!\u201d This tale is from India, and it teaches the same lesson as many of Aesop\u2019s: quick thinking can get you out of a fix.',
 ask:'What helps you stay calm when something goes wrong?',
 keep:{name:'A rose-apple seed',r:'clever'},
 beats:[
  {s:'river',w:'monkey',n:'A monkey lived in a rose-apple tree by the river. Every day he threw sweet fruit down to his friend, the crocodile. {hero} sat in the branches with him.',r:'quick',dc:10,ok:'{hero} caught every rose-apple the monkey threw, without dropping one.',no:'{hero} got bonked on the head by a rose-apple. Juicy!',fx:'BONK!'},
  {s:'river',w:'crocodile',n:'One day the crocodile said, \u201cCome to my island for dinner! Ride on my back.\u201d The monkey hopped on, and so did {hero}.',r:'wise',dc:14,ok:'{hero} noticed the crocodile had a sneaky look in his eye.',no:'{hero} enjoyed the ride and didn\u2019t notice a thing.',fx:'SPLOSH!'},
  {s:'river',w:'crocodile',n:'In the middle of the river, the crocodile said, \u201cMy wife wants to eat your heart!\u201d',r:'clever',dc:12,ok:'{hero} whispered the idea, and the monkey said, \u201cOh no! I left my heart up in my tree!\u201d',no:'{hero} panicked, but the monkey thought fast: \u201cOh no! I left my heart up in my tree!\u201d',fx:'GULP!'},
  {s:'river',w:'monkey',pet:1,n:'The silly crocodile swam back to fetch it.'}],
 end:'The monkey and {hero} sprang into the tree. \u201cA heart doesn\u2019t live in a tree!\u201d laughed the monkey. \u201cGo home, silly crocodile.\u201d And they ate rose-apples in the sunshine.'}
];
/* day 0 is 18 December 2026; each day after takes the next tale, round
   and round. Adding tales at the end only changes days after today. */
var START=Date.UTC(2026,11,18);
function dayNum(d){return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-START)/86400000)}
function forDay(d){var n=dayNum(d),L=LIST.length;return LIST[((n%L)+L)%L]}
function byId(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return LIST[i];return null}
return {LIST:LIST,forDay:forDay,byId:byId,dayNum:dayNum};
})();
