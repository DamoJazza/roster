/* =====================================================================
   RECIPES: the list behind the Recipes page (recipes.html).
   To add a recipe: copy one { ... } block, give it a new id, and change
   the words and amounts. Nothing else needs changing.
     id        a short name with no spaces (ticks are saved under it)
     title     the recipe's name
     blurb     a line or two about it
     serves    how many people the amounts below feed (0 for a recipe
               with no amounts: the Feed box is then left off)
     each      how much each person gets, in words
     contains  allergens, in words ('' for none)
     colour    the colour on its card
     groups    ingredients: [group name, [[amount, unit, what, key], ...]]
               key: a short name the steps use to point at it
               amount: a number (it scales with Feed), or null for "to taste"
               unit:   'g', 'ml', 'tbsp', 'tsp', '' for a count
     prep      kid jobs before the cooking starts (not numbered)
     steps     the method, in order:
               t    the step's name
               d    the full step, for a grown-up
               kid  the same step in a few short words
               who  'grown' (a grown-up does it), 'kid' (a kid can do it)
                    or 'both' (a kid helps, a grown-up stays close)
               why  for grown-up steps: the reason, in a few words
               use  what the step needs: [[key, share, note], ...]
                    share: how much of that ingredient this step uses
                    (1 = all of it, 2/3 = two thirds). The shares across
                    the steps and topping add up to 1. Share 0 means
                    it was used earlier: the note says where from.
                    Share null means the recipe doesn't say how much:
                    the note says so. ['some words'] alone is a thing
                    that isn't in the ingredient list.
                    'water' is the recipe's water. prep jobs list
                    things to get ready, so they aren't counted.
               In d, {water} is replaced by that recipe's water, scaled.
     topping   an optional last line
     ahead     making it the day before: [[when, what], ...]
     leave     spices or things to leave out, and why
     notes     a closing note
     allergens [[name, [keys]], ...]: which ingredients carry each allergen,
               so the allergen line follows swaps and skips
     alt       "Haven't got it?" for an ingredient, by its key:
                 skip  what changes if you leave it out (it can be skipped)
                 must  why it can't be skipped (no Skip offered)
                 swaps [{n: what to use, r: amount per 1 of the original
                        (leave out for no amount), u: its unit, note,
                        contains: [allergens it brings], src: where the
                        swap comes from}]
   These are cooking notes for a family: amounts are a guide, so taste.
   ===================================================================== */
var RECIPES=[
{
  id:'bbq-curry',
  title:'BBQ Palermo and cashew curry',
  blurb:'A smoky, creamy vegetarian curry, served with rice. Blistered Roma and Palermo make the sauce, and Campari and capsicum go in whole at the end.',
  serves:20,
  each:'about 250 to 300 g each',
  contains:'cashews and dairy',
  colour:'#b45309',
  water:[400,'ml'],
  groups:[
    ['Sauce, from the BBQ',[[2000,'g','Roma tomatoes, halved','roma'],[1000,'g','Palermo peppers, whole','palermo']]],
    ['Sauce, from the pan',[[150,'g','butter, plus a splash of oil','butter'],[800,'g','onions, sliced','onion'],[60,'g','garlic, chopped','garlic'],[50,'g','ginger, chopped','ginger'],[250,'g','cashews, raw or plain roasted','cashew'],[400,'ml','cream','cream'],[1,'tbsp','salt, to start','salt'],[1,'tbsp','sugar, only if it needs it','sugar']]],
    ['Chunks, from the BBQ',[[1200,'g','Campari tomatoes, whole','campari'],[1200,'g','capsicum, in big pieces','capsicum']]],
    ['Whole spices',[[8,'','green cardamom pods','cardamom'],[5,'','cloves','cloves'],[2,'','cinnamon sticks','cinnamon'],[3,'','bay leaves','bay']]],
    ['Ground spices',[[2,'tbsp','Kashmiri chilli powder','chilli'],[1.5,'tbsp','ground coriander','corpow'],[2,'tsp','ground cumin','cumin'],[1,'tsp','turmeric','turmeric']]],
    ['To finish',[[2,'tbsp','kasuri methi (dried fenugreek leaves)','methi'],[1,'tbsp','garam masala','garam'],[null,'','Fresh coriander','coriander'],[null,'','A few dried chillies, if you like','drychilli']]]
  ],
  allergens:[['cashews',['cashew']],['dairy',['butter','cream']]],
  alt:{
    roma:{must:'The sauce is built on them.',swaps:[{n:'canned tomatoes',r:0.9,u:'g',note:'Add them at step 7 instead of grilling them. You lose some of the BBQ char.',src:'Reluctant Gourmet: about one 410 g can for 450 g fresh'}]},
    palermo:{must:'They make the sweet, smoky base of the sauce.',swaps:[{n:'red capsicum, blistered the same way',note:'Same job, a little less sweet.'}]},
    butter:{must:'You need some fat to cook the spices and onions.',swaps:[{n:'ghee',note:'Still dairy.',contains:['dairy']},{n:'neutral oil, such as canola',note:'No dairy, a little less rich.'}]},
    onion:{must:'The onions give the sauce its body.'},
    garlic:{skip:'The sauce tastes a little flatter.',swaps:[{n:'garlic powder',note:'Use \u215b tsp for each clove you would have used.',src:'McCormick'}]},
    ginger:{skip:'The sauce loses a little warmth.',swaps:[{n:'ground ginger',note:'Use \u00bc tsp for each tablespoon of grated ginger. Start with less, since sources differ.',src:'US VA spice table; McCormick'}]},
    cashew:{skip:'The sauce is thinner. To keep it creamy without nuts, add more cream.',swaps:[{n:'blanched almonds',note:'Soak and blend them the same way.',contains:['almonds (tree nuts)'],src:'Veg Recipes of India; Sinfully Spicy'}]},
    cream:{skip:'The sauce is less rich.',swaps:[{n:'coconut milk',r:1,u:'ml',note:'No dairy in this part.',src:'McCormick: coconut milk swaps 1 for 1 in curries'}]},
    salt:{must:'Salt is what makes the spices taste right. Season to taste.'},
    sugar:{skip:'Only needed if the sauce tastes sharp.'},
    campari:{skip:'Fewer chunks in the curry.',swaps:[{n:'cherry tomatoes, blistered whole'}]},
    capsicum:{skip:'Fewer chunks in the curry.',swaps:[{n:'capsicum of any colour'}]},
    cardamom:{skip:'A little less fragrant.',swaps:[{n:'ground cardamom',r:1/12,u:'tsp',note:'Stir it in with the ground spices at step 6.',src:'McCormick; US VA spice table: 12 pods make 1 tsp'}]},
    cloves:{skip:'A little less warm.',swaps:[{n:'ground cloves',r:1/12,u:'tsp',note:'Stir it in with the ground spices at step 6.',src:'McCormick: 3 cloves make \u00bc tsp'}]},
    cinnamon:{skip:'A little less warm.',swaps:[{n:'ground cinnamon',r:1,u:'tsp',note:'Stir it in with the ground spices at step 6.',src:'McCormick; US VA spice table: a 4 cm stick makes 1 tsp'}]},
    bay:{skip:'Hardly any change.'},
    chilli:{skip:'The curry is paler and milder.',swaps:[{n:'paprika',r:1,u:'tbsp',note:'Same amount. Gentle heat, good colour.',src:'Piping Pot Curry'}]},
    corpow:{skip:'The sauce tastes flatter.'},
    cumin:{skip:'A little less earthy.'},
    turmeric:{skip:'The colour is paler.'},
    methi:{skip:'There is no real swap for it, so just leave it out.',src:'Indian Healthy Recipes; Veg Recipes of India'},
    garam:{skip:'A little less fragrant at the end.'},
    coriander:{skip:'No green on top.'},
    drychilli:{skip:'No crunchy chilli on top.'}
  },
  prep:[
    {t:'Measure the spices',use:[['cardamom',1],['cloves',1],['cinnamon',1],['bay',1],['chilli',1],['corpow',1],['cumin',1],['turmeric',1],['methi',1],['garam',1]],kid:'Put the whole spices in one bowl, the ground spices in another, and the finishing spices in a third. Use the list for the amounts.',who:'kid'},
    {t:'Pick the coriander',use:[['coriander',1]],kid:'Wash the coriander and pick off the leaves. Put them in a little bowl for the top.',who:'kid'},
    {t:'Count the chunks',use:[['campari',1],['capsicum',1]],kid:'Check the Campari tomatoes and capsicum are ready for the BBQ.',who:'kid'}
  ],
  steps:[
    {t:'Blister the veges',use:[['roma',1],['palermo',1],['campari',1],['capsicum',1]],who:'grown',why:'the BBQ is hot',kid:'The grown-up chars the veges on the BBQ.',
     d:'Do this before any meat goes on the grill. Char the Palermo until the skins are black in patches, and the Roma until soft and marked. Blister the Campari and capsicum quickly so they hold their shape, and keep them separate.'},
    {t:'Peel the Palermo',use:[['palermo',0,'from step 1']],who:'both',kid:'When they have cooled, help slip off the skins and pull out the seeds.',
     d:'Cover them in a bowl for 10 minutes, then slip off the skins and pull out the stalks and seeds. Leave a few charred bits for smoke.'},
    {t:'Blend the cashews',use:[['cashew',1],['water',1]],who:'both',kid:'Tip in the cashews and water. A grown-up runs the blender.',
     d:'Blitz them on their own with about {water} of water until smooth. If the paste feels grainy, let it sit for 10 minutes and blend again.'},
    {t:'Sizzle the whole spices',use:[['butter',1],['cardamom',1],['cloves',1],['cinnamon',1],['bay',1]],who:'grown',why:'hot butter spits',kid:'The grown-up sizzles the whole spices in butter. Sniff the smell!',
     d:'Melt the butter with the oil over medium heat and cook the whole spices for about 30 seconds, until they smell good.'},
    {t:'Cook the onions',use:[['onion',1],['salt',1],['garlic',1],['ginger',1]],who:'grown',why:'the pan is hot',kid:'The onions cook until soft and golden.',
     d:'Add the onions and salt and cook for 15 to 20 minutes until soft and golden. Add the garlic and ginger for 2 minutes.'},
    {t:'Fry the ground spices',use:[['chilli',2/3],['corpow',2/3],['cumin',2/3],['turmeric',2/3],['A splash of water, if the spices catch']],who:'grown',why:'hot spices can sting',kid:'Hand the grown-up your bowl of ground spices.',
     d:'Turn the heat down, add about two thirds of the ground spices and stir for 1 minute. Add a splash of water if they start to catch.'},
    {t:'Add the Roma and Palermo',use:[['roma',0,'from step 1'],['palermo',0,'peeled, from step 2']],who:'grown',why:'the pot is hot',kid:'In go the BBQ tomatoes and peppers.',
     d:'Simmer for about 15 minutes until everything is soft.'},
    {t:'Puree',use:[],who:'grown',why:'a hot blender can blow its lid',kid:'The grown-up blends the hot sauce. Stand back!',
     d:'Lift out the cinnamon, bay, cloves and cardamom. Blend in batches with the jug half full and the lid vented, because steam can blow it off.'},
    {t:'Thicken',use:[['cashew',0,'the paste from step 3'],['Hot water, if it needs loosening']],who:'grown',why:'the sauce bubbles and spits',kid:'The sauce cooks until thick and shiny.',
     d:'Return the sauce to the pan and simmer until thick and glossy, about 15 to 20 minutes. Stir in the cashew paste and cook for 5 minutes, stirring the whole time so it doesn\u2019t stick. Loosen with hot water if you need to.'},
    {t:'Taste',use:[['chilli',1/3],['corpow',1/3],['cumin',1/3],['turmeric',1/3],['sugar',1],['Salt, to taste']],who:'both',kid:'Blow on a little spoonful and taste it. More spice? More salt?',
     d:'Add the last third of the ground spices if you want more, and cook for 2 minutes. Adjust the salt, and add the sugar only if it tastes sharp.'},
    {t:'Fold in the chunks',use:[['campari',0,'from step 1'],['capsicum',0,'from step 1']],who:'grown',why:'the pot is hot',kid:'In go the Campari and capsicum chunks.',
     d:'Add the Campari and capsicum and warm them through for a few minutes.'},
    {t:'Finish off the heat',use:[['methi',1],['garam',1],['cream',1]],who:'both',kid:'Crush the kasuri methi between your hands and sprinkle it in.',
     d:'Crush the kasuri methi between your palms and stir it in with the garam masala and cream. Don\u2019t boil it again, because the cream can split.'}
  ],
  topping:{use:[['drychilli',1],['coriander',1],['A little butter (the recipe doesn\u2019t say how much)']],who:'grown',why:'chillies and hot butter',t:'To top it, sizzle a few dried chillies in butter for 10 to 20 seconds and pour it all over with the fresh coriander.',kid:'Sprinkle the coriander leaves on top.'},
  ahead:[['Tonight','Cook up to the end of step 10. Cool the sauce in shallow trays and get it into the fridge within two hours. Chill the blistered chunks separately.'],
         ['On the day','Reheat until it\u2019s steaming hot all the way through, then carry on from step 11.']],
  leave:'Mustard seeds, curry leaves, star anise, tamarind and amchur would fight the cream or make it sour. Skip smoked paprika too, since the BBQ already gives you the smoke.',
  notes:'The amounts are scaled up from smaller recipes for similar sauces, so trust your tasting over the numbers.'
},
/* PORK CRACKLING: Dad's ask, Dec 22. No amounts were given, so it has no
   Feed box: use whatever skin you have. Remove this block to take it away. */
{
  id:'crackling',
  title:'Pork crackling',
  blurb:'Crisp, bubbly crackling from pork skin. The trick is getting the skin really dry after the boil.',
  serves:0,
  each:'',
  contains:'',
  colour:'#be123c',
  groups:[
    ['You need',[[null,'','Pork skin','skin'],[null,'','Salt, for the water and for rubbing','csalt'],[null,'','A little oil','coil']]],
    ['Gear',[[null,'','A big pot','pot'],[null,'','A cooling rack on a baking tray','rack'],[null,'','Paper towels','towels'],[null,'','A spoon or a blunt knife for scraping','scraper']]]
  ],
  alt:{
    skin:{must:'The crackling is the skin.'},
    csalt:{must:'The salt draws out moisture and seasons it.'},
    coil:{skip:'It may bubble a little less evenly.'}
  },
  prep:[
    {t:'Set up the rack',use:[['rack',1]],kid:'Find a cooling rack and a baking tray, and sit the rack on the tray.',who:'kid'},
    {t:'Get the salt and oil ready',use:[['csalt',1],['coil',1]],kid:'Put some salt and a little oil in two small bowls, ready for later.',who:'kid'}
  ],
  steps:[
    {t:'Boil',use:[['skin',1],['csalt',null,'some, for the water'],['pot',1]],who:'grown',why:'boiling water',kid:'The grown-up simmers the skin in salty water. Set a timer for 20 minutes!',
     d:'Simmer the skin in salted water for 20 minutes, until it bends easily but isn\u2019t falling apart.'},
    {t:'Scrape',use:[['skin',0,'from step 1'],['scraper',1]],who:'grown',why:'the skin is hot',kid:'The grown-up scrapes off the fat underneath. Fat stays chewy, so most of it goes.',
     d:'While it\u2019s warm, scrape off most of the fat underneath with a spoon or the back of a knife. Thick fat stays chewy.'},
    {t:'Pat it dry',use:[['towels',1]],who:'both',kid:'When it\u2019s cool enough to touch, help pat the skin very dry with paper towels.',
     d:'Pat it very dry with paper towels. The drier it is, the better it crackles.'},
    {t:'Cut into strips',use:[['skin',0,'from step 3'],['rack',1]],who:'grown',why:'a sharp knife',kid:'The grown-up cuts it into strips. Help lay them on the rack, skin side up.',
     d:'Cut it into strips and lay them skin side up on the rack over the tray.'},
    {t:'Dry it in a low oven',use:[],who:'grown',why:'the oven is hot',kid:'Into a low oven for an hour or more. Feel it after: it should feel like leather.',
     d:'Put the tray in the oven at 100\u00b0C for 1 to 1\u00bd hours, until the surface feels leathery.'},
    {t:'Oil and salt',use:[['coil',1],['csalt',null,'the rest, for rubbing']],who:'both',kid:'Sprinkle the salt on from up high. Don\u2019t touch the tray, it\u2019s hot.',
     d:'Rub the strips with a little oil and salt.'},
    {t:'Crisp it',use:[],who:'grown',why:'the oven is very hot',kid:'Watch through the oven window for bubbles, and shout when it puffs up! Don\u2019t touch the glass.',
     d:'Turn the oven up to 230\u00b0C for 15 to 25 minutes, until it bubbles all over. Watch the last few minutes, because it burns fast.'}
  ],
  notes:'From the pot to the plate takes about 2 to 2\u00bd hours, so start in good time.'
}
];
