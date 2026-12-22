/* =====================================================================
   KITCHEN SKILLS: the ladder behind kitchen.html, shared with the Recipes
   page (which jobs a young cook can do) and Hero tales (a small perk).
   Written in our own words from these sources (newest first):
     - NSW Health, "Involving kids in the kitchen" (2025, reviewed 2026):
       tasks by age, supervision, knives on a board, oven mitts.
     - Academy of Nutrition and Dietetics, "Teaching kids to cook"
       (2022, reviewed 2026): scissors before knives, peelers at 7 to 9,
       stove and knives at 9 to 12 only with supervision and once they've
       shown they can; handwashing for 20 seconds; raw meat kept apart;
       leftovers in the fridge within two hours.
     - British Dietetic Association, peeling and chopping (current page):
       the bridge hold, the claw grip, "if it rocks, it's wrong", scissors
       for young children, peel away from yourself.
     - Ministry for Primary Industries NZ, clean, cook, chill: separate
       utensils for raw meat, chicken cooked right through (75 C).
     - KidsHealth NZ (Paediatric Society of NZ): a burn goes under cool
       running water for 20 minutes.
     - Scouting America cooking badge (2024): the shape of a ladder that
       covers safety, planning, cooking methods, clean-up and first aid.
   Where these differ on when something is safe, the careful one wins:
   levels are earned by showing the skill to a grown-up, never by age, and
   knives, heat and the BBQ stay side by side with a grown-up.
   To change the ladder: edit the levels below. Each skill has an id (its
   sign-off is saved under it), the words, and a short source tag.
   ===================================================================== */
var KITCHEN={
  levels:[
    {n:1,title:'Kitchen Helper',sign:'\u2728',colour:'#16a34a',
     what:'Clean hands, clean bench, a good helper.',
     skills:[
       ['k1hands','Wash my hands with soap for 20 seconds before cooking and after touching raw meat or eggs','AND'],
       ['k1hair','Tie my hair back and put an apron on','AND'],
       ['k1wash','Wash fruit and veges under cool water','NSW Health'],
       ['k1tear','Tear lettuce and herbs','NSW Health'],
       ['k1wipe','Wipe the bench and put things away','AND']]},
    {n:2,title:'Measure Keeper',sign:'\u2696',colour:'#0891b2',
     what:'Reads a recipe and gets the amounts right.',
     skills:[
       ['k2read','Read a recipe step out loud and follow it','Scouting cooking badge'],
       ['k2dry','Measure dry things with spoons, cups and the scales','NSW Health'],
       ['k2wet','Measure liquids in a jug at eye level','NSW Health'],
       ['k2egg','Crack an egg into a bowl, then wash my hands','AND'],
       ['k2mix','Mix, stir and mash in a bowl','NSW Health']]},
    {n:3,title:'Tool Squire',sign:'\u2702',colour:'#7c3aed',
     what:'Safe with scissors, peelers and graters, and knows raw meat rules.',
     skills:[
       ['k3snip','Snip herbs and spring onions with kitchen scissors','AND; BDA'],
       ['k3peel','Peel on a board, pushing the peeler away from me','BDA'],
       ['k3grate','Grate and stop before my fingers get close, leaving the end','BDA'],
       ['k3can','Open a can and keep fingers off the sharp lid','AND'],
       ['k3raw','Keep raw meat away from other food: its own board and plate, and wash hands after','MPI; AND']]},
    {n:4,title:'Blade Apprentice',sign:'\u2694',colour:'#b45309',
     what:'Knife work, side by side with a grown-up.',
     skills:[
       ['k4carry','Carry a knife pointing down, and put it down flat, never in a sink of water','BDA'],
       ['k4flat','Cut a flat side first so the food doesn\u2019t rock (if it rocks, it\u2019s wrong)','BDA'],
       ['k4bridge','Cut with the bridge hold: my hand makes a bridge and the knife goes under it','BDA'],
       ['k4claw','Slice with the claw grip: fingertips curled in, thumb tucked back','BDA'],
       ['k4clean','Wash a knife carefully and put it away','BDA']]},
    {n:5,title:'Flame Keeper',sign:'\u2668',colour:'#dc2626',
     what:'Stove and oven, side by side with a grown-up.',
     skills:[
       ['k5handle','Turn pan handles in, away from the bench edge','AND'],
       ['k5mitts','Use oven mitts for anything hot, and set the oven shelves before it heats','NSW Health'],
       ['k5simmer','Stir and simmer a pot on the stove with a grown-up beside me','AND'],
       ['k5cooked','Check chicken is cooked right through, with a thermometer if we have one','MPI; AND'],
       ['k5burn','Know what to do for a burn: cool running water for 20 minutes, and tell a grown-up','KidsHealth NZ'],
       ['k5off','Turn everything off at the end and get leftovers into the fridge within two hours','AND']]},
    {n:6,title:'Fire Ranger',sign:'\u2605',colour:'#1c1917',
     what:'Cooks a whole meal, and helps at the BBQ.',
     skills:[
       ['k6plan','Plan a meal and write the shopping list','Scouting cooking badge'],
       ['k6bbq','Cook on the BBQ side by side with a grown-up','Scouting cooking badge'],
       ['k6whole','Cook a whole recipe with a grown-up nearby','NSW Health'],
       ['k6time','Get two dishes ready at the same time','Scouting cooking badge'],
       ['k6clean','Clean up the whole cooking area afterwards','Scouting cooking badge']]}
  ],
  sources:{
    'NSW Health':'NSW Health, Involving kids in the kitchen (2025)',
    'AND':'Academy of Nutrition and Dietetics, Teaching kids to cook (2022, reviewed 2026)',
    'BDA':'British Dietetic Association, peeling and chopping techniques',
    'MPI':'Ministry for Primary Industries NZ, clean, cook, chill',
    'KidsHealth NZ':'KidsHealth NZ, first aid for burns and scalds',
    'Scouting cooking badge':'The shape of a scouting cooking badge (2024): safety, planning, cooking, clean-up'
  }
};
/* a young cook's level: the highest level whose skills, and every level
   before it, are all signed off. Saved on this screen only. */
function kitchenLevel(pid){
  var o,s,i,j,L=KITCHEN.levels,lv=0;
  try{o=JSON.parse(localStorage.getItem('family-kitchen')||'null')}catch(e){}
  s=o&&o[pid]&&o[pid].signed||{};
  for(i=0;i<L.length;i++){for(j=0;j<L[i].skills.length;j++)if(!s[L[i].skills[j][0]])return lv;lv=L[i].n}
  return lv;
}
function kitchenTitle(n){var i;for(i=0;i<KITCHEN.levels.length;i++)if(KITCHEN.levels[i].n===n)return KITCHEN.levels[i].title;return 'Just starting'}
