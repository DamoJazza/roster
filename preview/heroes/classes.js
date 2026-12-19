/* =====================================================================
   HERO TALES: HEROES (heroes/classes.js)

   The six abilities, the hero classes, the questions that make a hero,
   and how heroes grow. Adapted from classic tabletop role-playing basics
   (six abilities from 3 to 18, a modifier of (score - 10) / 2, a d20 roll
   plus modifier against a target number, advantage = roll twice and keep
   the better), simplified for kids.

   To add a class: add a line to CLASSES and an answer to the first
   question that points at it. To add a question: add it to QUESTIONS.
   Old heroes keep working; a new question is just skipped for them.
   ===================================================================== */
window.HeroRules=(function(){
var STATS=[
  {id:'might', name:'Mighty',  old:'Strength',     c:'#d84315', what:'lifting, pushing, holding on'},
  {id:'quick', name:'Quick',   old:'Dexterity',    c:'#f9a825', what:'running, dodging, sneaking, catching'},
  {id:'tough', name:'Tough',   old:'Constitution', c:'#6d4c41', what:'keeping going, cold, long nights'},
  {id:'clever',name:'Clever',  old:'Intelligence', c:'#1565c0', what:'puzzles, plans, tricks'},
  {id:'wise',  name:'Wise',    old:'Wisdom',       c:'#2e7d32', what:'noticing, listening, good sense'},
  {id:'heart', name:'Heart',   old:'Charisma',     c:'#ad1457', what:'kindness, making friends, being brave in front of others'}
];
/* hat: the drawing on the hero's head. thing: what they carry. */
var CLASSES=[
  {id:'knight',  name:'Knight',      main:'might', second:'tough', hat:'helmet', thing:'shield', c:'#c62828',
   about:'Strong and brave. Charges in to help.', titles:['the Brave','the Bold','Lionheart','the Unstoppable']},
  {id:'ranger',  name:'Map Ranger',  main:'wise',  second:'quick', hat:'hood',   thing:'map',    c:'#2e7d32',
   about:'Finds the way anywhere. Never lost, always curious.', titles:['the Wayfinder','the Cartographer','Far-Walker','the Explorer']},
  {id:'wizard',  name:'Wizard',      main:'clever',second:'wise',  hat:'pointy', thing:'staff',  c:'#4527a0',
   about:'Knows a spell or a fact for everything.', titles:['the Wise','Starcaller','the Spellbinder','the Bookish']},
  {id:'bard',    name:'Bard',        main:'heart', second:'quick', hat:'feather',thing:'lute',   c:'#ef6c00',
   about:'Music, jokes and stories. Makes friends of foes.', titles:['the Merry','Songsmith','the Funny','Silvertongue']},
  {id:'trickster',name:'Trickster',  main:'quick', second:'clever',hat:'mask',   thing:'rope',   c:'#37474f',
   about:'Sneaky, speedy and full of surprises.', titles:['the Sly','Shadowstep','the Sneaky','Quickfingers']},
  {id:'beastfriend',name:'Beast-friend',main:'wise',second:'heart',hat:'leaves', thing:'acorn',  c:'#558b2f',
   about:'Talks with animals. Every creature is a friend.', titles:['Friend of Beasts','the Gentle','Leafheart','the Wild']},
  {id:'tinkerer',name:'Tinkerer',    main:'clever',second:'might', hat:'goggles',thing:'spanner',c:'#00838f',
   about:'Builds gadgets out of anything lying around.', titles:['the Inventor','Cogsworthy','the Fixer','Sparkplug']},
  {id:'inkweaver',name:'Inkweaver',  main:'heart', second:'clever',hat:'beret',  thing:'brush',  c:'#d81b60',
   about:'An artist whose drawings come to life.', titles:['the Artist','Brushwild','the Colourful','Dreampainter']},
  {id:'guardian',name:'Guardian',    main:'tough', second:'wise',  hat:'crown',  thing:'lantern',c:'#6a1b9a',
   about:'Steady and caring. Keeps everyone safe.', titles:['the Steadfast','the Kind','Lightkeeper','the Unshakeable']}
];
/* Each answer: text, and what it does. cls sets the class; st adds 2 to
   an ability. The answer list shows in the order written. */
var QUESTIONS=[
  {id:'love', q:'What do you love doing most?', a:[
    {t:'Sport, running and climbing', cls:'knight'},
    {t:'Maps, places and exploring', cls:'ranger'},
    {t:'Reading, facts and puzzles', cls:'wizard'},
    {t:'Music, jokes and stories', cls:'bard'},
    {t:'Games, tricks and surprises', cls:'trickster'},
    {t:'Animals and being outside', cls:'beastfriend'},
    {t:'Building and fixing things', cls:'tinkerer'},
    {t:'Drawing, painting and making', cls:'inkweaver'},
    {t:'Looking after people', cls:'guardian'}]},
  {id:'trouble', q:'When trouble shows up, you\u2026', a:[
    {t:'Charge right in', st:'might'},
    {t:'Dodge it, quick as a flash', st:'quick'},
    {t:'Stand firm and don\u2019t give up', st:'tough'},
    {t:'Think up a clever plan', st:'clever'},
    {t:'Watch carefully first', st:'wise'},
    {t:'Try to make friends with it', st:'heart'}]},
  {id:'friends', q:'Your friends would say you are\u2026', a:[
    {t:'Strong', st:'might'},
    {t:'Fast', st:'quick'},
    {t:'Never a quitter', st:'tough'},
    {t:'Smart', st:'clever'},
    {t:'Sensible', st:'wise'},
    {t:'Kind or funny', st:'heart'}]},
  {id:'weak', q:'Every hero has a funny weakness. Yours?', a:[
    {t:'Can\u2019t say no to cake', w:'could never say no to cake'},
    {t:'Gets the hiccups when nervous', w:'always got the hiccups when nervous'},
    {t:'Sneezes at feathers', w:'sneezed at anything with feathers'},
    {t:'Scared of moths', w:'was secretly scared of moths'},
    {t:'Talks in their sleep', w:'talked in {his} sleep'},
    {t:'Trips over their own feet', w:'tripped over {his} own feet at the worst moments'},
    {t:'Sings when bored', w:'sang loudly whenever things got boring'}]},
  {id:'pro', q:'How should the tales talk about your hero?', a:[
    {t:'He and his', pro:'he'},
    {t:'She and her', pro:'she'},
    {t:'They and their', pro:'they'}]}
];
var PRONOUNS={
  he:  {he:'he',  him:'him', his:'his'},
  she: {he:'she', him:'her', his:'her'},
  they:{he:'they',him:'them',his:'their'}
};
var CAPES=['#c62828','#ef6c00','#f9a825','#2e7d32','#00838f','#1565c0','#4527a0','#ad1457','#37474f','#6d4c41'];
var SKIN=['#f6d2b8','#e8b48f','#c98a5e','#9a6240','#6b4228'];
var HAIR=['#2b1d14','#5a3825','#a0522d','#d9a441','#e7d6a8','#b0b0b0','#c0392b'];

/* growing up: XP needed for each level, the rank that comes with it, and
   the d20 bonus (2, then +1 every 4 levels, as in the classic rules) */
var MAXLV=20;
function need(l){return 50*l*(l-1)}
function levelOf(xp){var l=1;while(l<MAXLV&&xp>=need(l+1))l++;return l}
function prof(l){return 2+Math.floor((l-1)/4)}
var RANKS=[[1,'Rookie'],[3,'Adventurer'],[5,'Hero'],[8,'Champion'],[12,'Famous'],[16,'Legend']];
function rank(l){var r=RANKS[0][1],i;for(i=0;i<RANKS.length;i++)if(l>=RANKS[i][0])r=RANKS[i][1];return r}
function mod(score){return Math.floor((score-10)/2)}

function stats(cls,answers){
  var s={},i,c=byId(CLASSES,cls)||CLASSES[0],q,a;
  for(i=0;i<STATS.length;i++)s[STATS[i].id]=10;
  s[c.main]+=4;s[c.second]+=2;
  for(i=0;i<QUESTIONS.length;i++){q=QUESTIONS[i];a=q.a[answers[q.id]];if(a&&a.st)s[a.st]=Math.min(18,s[a.st]+2)}
  return s;
}
function byId(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return null}

return {STATS:STATS,CLASSES:CLASSES,QUESTIONS:QUESTIONS,PRONOUNS:PRONOUNS,CAPES:CAPES,SKIN:SKIN,HAIR:HAIR,
  MAXLV:MAXLV,need:need,levelOf:levelOf,prof:prof,rank:rank,mod:mod,stats:stats,byId:byId,
  cls:function(id){return byId(CLASSES,id)||CLASSES[0]},stat:function(id){return byId(STATS,id)}};
})();
