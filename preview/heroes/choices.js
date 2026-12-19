/* =====================================================================
   HERO TALES: CHOICES (heroes/choices.js)

   Each tale stops once and lets the kid decide what their hero does.
   Choices nudge the hero's ALIGNMENT, shown as a compass:
     good  +1 doing right by others     -1 doing it for yourself
     bold  +1 charging in, using force  -1 gentle, careful, clever
   Playing good is the way (Dad's rule). Bold force is fine against real
   trouble, as a means to an end, never for its own sake, so good+bold
   choices are as welcome as good+gentle ones. Selfish choices are never
   cruel; they get a funny result and less XP, and a hero can always
   change course. Good choices earn a little extra XP.

   One line per tale, by the tale's id:
     at   the choice comes after this panel (0 = after the first)
     q    the question
     a    the answers: [what it says, good, bold, what happens]
   A tale with no line here gets the general choice at the bottom.
   If nobody picks by bedtime, the hero chooses by their own compass.
   ===================================================================== */
window.HeroChoices=(function(){
var BY={
 lionmouse:{at:0,q:'\u201cLet me go, and one day I\u2019ll help you!\u201d squeaks the mouse. The lion just laughs. What does {hero} do?',a:[
  ['Ask the lion kindly to let it go',1,-1,'The lion smiled. \u201cSince you asked so nicely\u2026\u201d'],
  ['Stand tall and tell the lion to let go, right now',1,1,'The lion blinked at such a brave little hero, and lifted his paw.'],
  ['Keep quiet and hope nobody notices you',-1,-1,'{hero} hid behind {pet}, who was not very good at hiding.']]},
 tortoisehare:{at:1,q:'The hare is asleep under a tree. What does {hero} do?',a:[
  ['Cheer the tortoise on, quietly',1,-1,'\u201cKeep going!\u201d {hero} whispered. The tortoise plodded on with a grin.'],
  ['Shout so the race is fair, and wake the hare',1,1,'The hare woke with a start and said thank you. It was still a fair race.'],
  ['Have a nap under the tree as well',-1,-1,'{hero} woke up with a leaf on {his} nose, just in time to see the finish.']]},
 antgrass:{at:2,q:'The grasshopper is cold and hungry. What does {hero} do?',a:[
  ['Share {his} own lunch with him',1,-1,'The grasshopper ate gratefully. \u201cThank you, friend.\u201d'],
  ['March to the ants\u2019 door and ask them to let him in',1,1,'{hero} knocked hard on the ants\u2019 door until somebody came.'],
  ['Tell him \u201cI told you so\u201d',-1,1,'The grasshopper looked so sad that {hero} felt a bit silly for saying it.']]},
 wolf:{at:1,q:'The boy wants {hero} to help trick the villagers again. What does {hero} say?',a:[
  ['\u201cNo. Fibs hurt people\u2019s trust.\u201d',1,-1,'The boy went quiet and thought about it.'],
  ['\u201cNo, and I\u2019ll stay and guard the sheep with you.\u201d',1,1,'{hero} sat on a rock on wolf watch, ready for anything.'],
  ['\u201cOK, it\u2019s pretty funny\u2026\u201d',-1,1,'The villagers came puffing up the hill and were cross with {hero} too.']]},
 foxcrow:{at:1,q:'The fox is flattering the crow. What does {hero} do?',a:[
  ['Warn the crow, gently',1,-1,'\u201cHe\u2019s only saying that for your cheese,\u201d {hero} called up softly.'],
  ['Step in front of the fox and tell him to stop',1,1,'The fox stepped back. \u201cAll right, all right!\u201d'],
  ['Flatter the crow too, to get some cheese',-1,-1,'The crow looked from the fox to {hero}, very confused.']]},
 windsun:{at:1,q:'The wind is howling. What does {hero} do?',a:[
  ['Help a little bird find shelter',1,-1,'{hero} tucked the bird into {his} cape, safe and warm.'],
  ['Shout back at the wind to stop being a bully',1,1,'The wind was so surprised it nearly stopped blowing.'],
  ['Find shelter and leave everyone else to it',-1,-1,'{hero} was cosy, but the shelter felt very lonely.']]},
 townmouse:{at:0,q:'The town mouse sniffs at the country food. What does {hero} do?',a:[
  ['Say how good the simple food is',1,-1,'The country mouse beamed with pride.'],
  ['Tell the town mouse that\u2019s rude',1,1,'The town mouse went pink and said sorry.'],
  ['Agree that town food sounds much better',-1,-1,'The country mouse\u2019s whiskers drooped a little.']]},
 crowpitcher:{at:1,q:'The crow is too tired to fetch more pebbles. What does {hero} do?',a:[
  ['Keep bringing pebbles, one by one',1,-1,'Pebble by pebble, the water crept up.'],
  ['Find a big rock and heave it in',1,1,'SPLOSH! The water jumped right up the jug.'],
  ['Drink some water first',-1,1,'{hero} couldn\u2019t reach it either. Back to pebbles!']]},
 dogbone:{at:1,q:'The dog is about to snap at his reflection. What does {hero} do?',a:[
  ['Gently show him it\u2019s only a reflection',1,-1,'{hero} waved at the water. The water waved back.'],
  ['Grab the dog\u2019s collar to stop him',1,1,'{hero} held on, but the dog wriggled free.'],
  ['Wait and see if {pet} gets the bone',-1,-1,'{pet} looked up at {hero}, clearly not impressed.']]},
 goldengoose:{at:0,q:'The little grey man is hungry. What does {hero} do?',a:[
  ['Share the whole lunch',1,-1,'The little man\u2019s eyes twinkled.'],
  ['Share, and offer to carry his heavy sack too',1,1,'He laughed. \u201cStrong and kind! A rare mix.\u201d'],
  ['Keep the lunch, it\u2019s only a crust',-1,-1,'The little man shrugged and gave {hero} a second chance.']]},
 shoemaker:{at:1,q:'The elves are cold. What does {hero} do?',a:[
  ['Make them clothes as a thank-you',1,-1,'{hero} started cutting cloth at once.'],
  ['Leap out to say hello and thank them',1,1,'The elves squeaked and hid, then peeked out, smiling.'],
  ['Keep quiet so they keep making free shoes',-1,-1,'The elves kept shivering, and {hero} felt bad about it.']]},
 bremen:{at:1,q:'There\u2019s a gang of robbers in the cottage. What does {hero} do?',a:[
  ['Make a clever plan to scare them off',1,-1,'Everyone huddled round to hear the plan.'],
  ['Charge in with everyone, making a racket',1,1,'The band got ready for the biggest charge of their lives.'],
  ['Sneak in and take the food for {him}self',-1,-1,'{pet} barked, and {hero} had to hide under a table.']]},
 duckling:{at:0,q:'The ducks are teasing the grey duckling. What does {hero} do?',a:[
  ['Sit with the duckling so he\u2019s not alone',1,-1,'The duckling stopped shaking.'],
  ['Stand in front of him and tell the ducks to stop',1,1,'The ducks waddled off, grumbling.'],
  ['Laugh along so the ducks like {him}',-1,-1,'The ducks didn\u2019t like {hero} any more for it, and the duckling looked sad.']]},
 emperor:{at:1,q:'Everyone pretends to see the clothes. What does {hero} do?',a:[
  ['Quietly tell the emperor the truth',1,-1,'The emperor frowned. He didn\u2019t want to hear it. Not yet.'],
  ['Say it out loud for everyone',1,1,'A few people gasped. A few people giggled.'],
  ['Pretend too, so nobody laughs',-1,-1,'{hero} said \u201cMarvellous!\u201d and felt very silly anyway.']]},
 stonesoup:{at:0,q:'The villagers won\u2019t share. What does {hero} do?',a:[
  ['Add {his} own food to the pot first',1,-1,'Seeing that, a villager fetched an onion.'],
  ['Bang on every door and call everyone out',1,1,'Doors opened all down the street.'],
  ['Wait to see if there\u2019s soup for {him}',-1,-1,'{hero}\u2019s tummy rumbled loudly while {he} waited.']]},
 billygoats:{at:1,q:'The troll blocks the bridge. What does {hero} do?',a:[
  ['Help the little goat keep the troll talking',1,-1,'The troll got so busy talking that he forgot to be scary.'],
  ['Stand up to the troll beside the goats',1,1,'The troll glared, but {hero} didn\u2019t budge.'],
  ['Find another way across, alone',-1,-1,'There wasn\u2019t one, so {hero} came back.']]},
 salmon:{at:2,q:'Fionn burned his thumb on the salmon. What should he do?',a:[
  ['Tell Finnegas the truth',1,-1,'Fionn took a deep breath and went to tell him.'],
  ['Tell him, and offer to catch another salmon',1,1,'Fionn stood tall to say it.'],
  ['Keep it a secret',-1,-1,'Fionn felt so uneasy that he couldn\u2019t keep it in.']]},
 turnip:{at:1,q:'The turnip won\u2019t budge. What does {hero} do?',a:[
  ['Ask everyone to help, even the smallest',1,-1,'Grandpa, Grandma, the girl and more joined the line.'],
  ['Grab hold and pull with all {his} might',1,1,'{hero} heaved until {his} face went pink.'],
  ['Go home. It\u2019s not {his} turnip',-1,-1,'{hero} got halfway home and came back. It looked too fun.']]},
 diamonds:{at:0,q:'The old woman asks for a drink. What does {hero} do?',a:[
  ['Fetch it with a smile',1,-1,'The old woman smiled back, a very knowing smile.'],
  ['Fetch it, and carry her basket home too',1,1,'\u201cWell, well,\u201d she said. \u201cKind and strong.\u201d'],
  ['Say \u201cSorry, too busy!\u201d',-1,-1,'A small toad hopped past {hero}\u2019s boot. Strange\u2026']]},
 stavoren:{at:2,q:'The lady wants the wheat thrown away. What does {hero} do?',a:[
  ['Ask her kindly to give it to hungry people',1,-1,'For one moment, the lady paused.'],
  ['Stand in front of the sacks to stop the sailors',1,1,'The sailors stopped. They didn\u2019t want to waste it either.'],
  ['Help throw it in. Orders are orders',-1,1,'Splash after splash. It didn\u2019t feel right.']]},
 dike:{at:0,q:'There\u2019s a tiny leak in the dike. What does {hero} do?',a:[
  ['Stay and block it, whatever happens',1,-1,'{hero} pressed {his} hand to the wall.'],
  ['Plug it, and shout for help at the top of {his} voice',1,1,'{hero}\u2019s shout rang out over the fields.'],
  ['Hope someone else notices',-1,-1,'The trickle got louder, and {hero} ran back.']]},
 monkeycroc:{at:2,q:'The crocodile wants the monkey\u2019s heart. What does {hero} do?',a:[
  ['Stay calm and think of a trick',1,-1,'{hero} whispered an idea in the monkey\u2019s ear.'],
  ['Tell the crocodile off, loudly',1,1,'The crocodile was so startled he nearly sank.'],
  ['Jump off and swim for it alone',-1,1,'{hero} splashed about, then climbed back on. The water was full of fish.']]}
};
var GENERAL={at:1,q:'Trouble ahead! What does {hero} do?',a:[
  ['Help someone who needs it',1,-1,'Someone smiled, very grateful.'],
  ['Charge in and sort it out',1,1,'{hero} rushed in to save the day.'],
  ['Look after {him}self first',-1,-1,'{hero} was safe, but not very proud of it.']]};
/* where a hero sits on the compass, and what it's called */
function name(al){
  var gd=al.good||0,bd=al.bold||0;
  if(gd>=2&&bd>=2)return 'Shining Champion';
  if(gd>=2&&bd<=-2)return 'Gentle Guardian';
  if(gd>=2)return 'True Hero';
  if(gd<=-2&&bd>=2)return 'Wild Spark';
  if(gd<=-2&&bd<=-2)return 'Sly Fox';
  if(gd<=-2)return 'Lone Wolf';
  if(bd>=2)return 'Bold Spirit';
  if(bd<=-2)return 'Quiet Thinker';
  return 'Finding the Way';
}
function about(n){
  return ({'Shining Champion':'Brave and good. Charges in to help others.',
    'Gentle Guardian':'Kind and careful. Helps with a gentle hand.',
    'True Hero':'Always does right by others.',
    'Wild Spark':'Bold and does things {his} own way. Could become a great hero.',
    'Sly Fox':'Careful and clever, mostly for {him}self. Every fox can change.',
    'Lone Wolf':'Looks after {him}self first. A good deed or two will change that.',
    'Bold Spirit':'Charges in first and thinks later.',
    'Quiet Thinker':'Thinks before acting.',
    'Finding the Way':'Still choosing what kind of hero to be.'})[n]||'';
}
return {get:function(id){return BY[id]||GENERAL},name:name,about:about};
})();
