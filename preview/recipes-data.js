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
               lv   for grown-up steps a young cook can share: the Kitchen
                    skills level (kitchen.html) that makes it side by side.
                    No lv: it stays a grown-up job whatever the level.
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
     group     where it sits in the library: Mains, Sides, Snacks, ...
     credit    whose recipe it is based on, if anyone's
     ifswap    on a step: [[key, swap number, text]] uses that text instead
               of d when that swap is picked (a swap that changes a time)
     Amounts in d can scale too: {3:tsp} shows 3 tsp at the written Feed.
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
  group:'Mains',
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
    {t:'Blister the veges',use:[['roma',1],['palermo',1],['campari',1],['capsicum',1]],who:'grown',lv:6,why:'the BBQ is hot',kid:'The grown-up chars the veges on the BBQ.',
     d:'Do this before any meat goes on the grill. Char the Palermo until the skins are black in patches, and the Roma until soft and marked. Blister the Campari and capsicum quickly so they hold their shape, and keep them separate.'},
    {t:'Peel the Palermo',use:[['palermo',0,'from step 1']],who:'both',kid:'When they have cooled, help slip off the skins and pull out the seeds.',
     d:'Cover them in a bowl for 10 minutes, then slip off the skins and pull out the stalks and seeds. Leave a few charred bits for smoke.'},
    {t:'Blend the cashews',use:[['cashew',1],['water',1]],who:'both',kid:'Tip in the cashews and water. A grown-up runs the blender.',
     d:'Blitz them on their own with about {water} of water until smooth. If the paste feels grainy, let it sit for 10 minutes and blend again.'},
    {t:'Sizzle the whole spices',use:[['butter',1],['cardamom',1],['cloves',1],['cinnamon',1],['bay',1]],who:'grown',lv:5,why:'hot butter spits',kid:'The grown-up sizzles the whole spices in butter. Sniff the smell!',
     d:'Melt the butter with the oil over medium heat and cook the whole spices for about 30 seconds, until they smell good.'},
    {t:'Cook the onions',use:[['onion',1],['salt',1],['garlic',1],['ginger',1]],who:'grown',lv:5,why:'the pan is hot',kid:'The onions cook until soft and golden.',
     d:'Add the onions and salt and cook for 15 to 20 minutes until soft and golden. Add the garlic and ginger for 2 minutes.'},
    {t:'Fry the ground spices',use:[['chilli',2/3],['corpow',2/3],['cumin',2/3],['turmeric',2/3],['A splash of water, if the spices catch']],who:'grown',lv:5,why:'hot spices can sting',kid:'Hand the grown-up your bowl of ground spices.',
     d:'Turn the heat down, add about two thirds of the ground spices and stir for 1 minute. Add a splash of water if they start to catch.'},
    {t:'Add the Roma and Palermo',use:[['roma',0,'from step 1'],['palermo',0,'peeled, from step 2']],who:'grown',lv:5,why:'the pot is hot',kid:'In go the BBQ tomatoes and peppers.',
     d:'Simmer for about 15 minutes until everything is soft.'},
    {t:'Puree',use:[],who:'grown',why:'a hot blender can blow its lid',kid:'The grown-up blends the hot sauce. Stand back!',
     d:'Lift out the cinnamon, bay, cloves and cardamom. Blend in batches with the jug half full and the lid vented, because steam can blow it off.'},
    {t:'Thicken',use:[['cashew',0,'the paste from step 3'],['Hot water, if it needs loosening']],who:'grown',lv:5,why:'the sauce bubbles and spits',kid:'The sauce cooks until thick and shiny.',
     d:'Return the sauce to the pan and simmer until thick and glossy, about 15 to 20 minutes. Stir in the cashew paste and cook for 5 minutes, stirring the whole time so it doesn\u2019t stick. Loosen with hot water if you need to.'},
    {t:'Taste',use:[['chilli',1/3],['corpow',1/3],['cumin',1/3],['turmeric',1/3],['sugar',1],['Salt, to taste']],who:'both',kid:'Blow on a little spoonful and taste it. More spice? More salt?',
     d:'Add the last third of the ground spices if you want more, and cook for 2 minutes. Adjust the salt, and add the sugar only if it tastes sharp.'},
    {t:'Fold in the chunks',use:[['campari',0,'from step 1'],['capsicum',0,'from step 1']],who:'grown',lv:5,why:'the pot is hot',kid:'In go the Campari and capsicum chunks.',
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
  group:'Snacks',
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
    {t:'Boil',use:[['skin',1],['csalt',null,'some, for the water'],['pot',1]],who:'grown',lv:5,why:'boiling water',kid:'The grown-up simmers the skin in salty water. Set a timer for 20 minutes!',
     d:'Simmer the skin in salted water for 20 minutes, until it bends easily but isn\u2019t falling apart.'},
    {t:'Scrape',use:[['skin',0,'from step 1'],['scraper',1]],who:'grown',why:'the skin is hot',kid:'The grown-up scrapes off the fat underneath. Fat stays chewy, so most of it goes.',
     d:'While it\u2019s warm, scrape off most of the fat underneath with a spoon or the back of a knife. Thick fat stays chewy.'},
    {t:'Pat it dry',use:[['towels',1]],who:'both',kid:'When it\u2019s cool enough to touch, help pat the skin very dry with paper towels.',
     d:'Pat it very dry with paper towels. The drier it is, the better it crackles.'},
    {t:'Cut into strips',use:[['skin',0,'from step 3'],['rack',1]],who:'grown',lv:4,why:'a sharp knife',kid:'The grown-up cuts it into strips. Help lay them on the rack, skin side up.',
     d:'Cut it into strips and lay them skin side up on the rack over the tray.'},
    {t:'Dry it in a low oven',use:[],who:'grown',lv:5,why:'the oven is hot',kid:'Into a low oven for an hour or more. Feel it after: it should feel like leather.',
     d:'Put the tray in the oven at 100\u00b0C for 1 to 1\u00bd hours, until the surface feels leathery.'},
    {t:'Oil and salt',use:[['coil',1],['csalt',null,'the rest, for rubbing']],who:'both',kid:'Sprinkle the salt on from up high. Don\u2019t touch the tray, it\u2019s hot.',
     d:'Rub the strips with a little oil and salt.'},
    {t:'Crisp it',use:[],who:'grown',lv:5,why:'the oven is very hot',kid:'Watch through the oven window for bubbles, and shout when it puffs up! Don\u2019t touch the glass.',
     d:'Turn the oven up to 230\u00b0C for 15 to 25 minutes, until it bubbles all over. Watch the last few minutes, because it burns fast.'}
  ],
  notes:'From the pot to the plate takes about 2 to 2\u00bd hours, so start in good time.'
},
/* BUTTER CHICKEN: from Dad's lunch planner. Based on Saransh Goila's butter
   chicken, written in our own words. */
{
  id:'butter-chicken',
  title:'Smoky butter chicken',
  group:'Mains',
  credit:'Based on Saransh Goila\u2019s butter chicken.',
  blurb:'Charcoal-grilled tandoori chicken in a silky tomato and cashew sauce, smoked with a hot coal.',
  serves:4,
  each:'about 400 g each',
  colour:'#c2410c',
  allergens:[['cashews',['bcashew']],['dairy',['yog','bbutter','milk','bcream']]],
  groups:[
    ['Garam masala',[[0.5,'','cinnamon stick','gcin'],[2,'','bay leaves','gbay'],[2,'tbsp','cumin seeds','gcum'],[1.5,'tsp','coriander seeds','gcor'],[1,'tbsp','green cardamom pods','gcard'],[1,'tbsp','black peppercorns','gpep'],[2,'tsp','whole cloves','gclove'],[2,'','dried red chillies','gchil'],[0.5,'tsp','ground mace','gmace'],[2,'tsp','kasoori methi (dried fenugreek leaves)','gmethi'],[null,'','a pinch of freshly grated nutmeg','gnut']]],
    ['Tandoori chicken',[[4,'','chicken Marylands, deboned','chicken'],[50,'g','thick Greek yoghurt','yog'],[1.5,'tsp','mustard oil','mustoil'],[25,'g','ginger and garlic paste','ggpaste'],[1,'tbsp','Kashmiri red chilli paste','chpaste'],[0.5,'tsp','salt, for the marinade','msalt']]],
    ['Sauce, tadka and coal butter',[[1000,'g','Roma tomatoes, roughly chopped','tom'],[320,'g','onions, peeled','bonion'],[70,'g','garlic, peeled','bgarlic'],[60,'g','cashews','bcashew'],[160,'g','butter','bbutter'],[150,'ml','milk','milk'],[2,'tbsp','cream, plus a little to drizzle','bcream'],[1,'tsp','honey','honey'],[3,'tsp','ground coriander','scor'],[2,'tsp','Kashmiri chilli powder','kchilli'],[6,'tbsp','kasoori methi','smethi'],[null,'','whole spices to tie in muslin: 1 cinnamon stick, 1 bay leaf, 1 black and 4 green cardamom pods, 4 cloves and 1 blade of mace (for 4; add more for a bigger batch)','wsp'],[1.5,'tsp','vegetable oil','boil'],[1,'','lump of charcoal','coal']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the heart of the dish.'},
    tom:{must:'The sauce is built on them.',swaps:[{n:'canned tomatoes',r:0.9,u:'g',src:'Reluctant Gourmet: about one 410 g can for 450 g fresh'}]},
    bcashew:{skip:'The sauce is thinner and less creamy.',swaps:[{n:'blanched almonds',note:'Blend them the same way.',contains:['almonds (tree nuts)'],src:'Veg Recipes of India; Sinfully Spicy'}]},
    mustoil:{skip:'A little less sharp.',swaps:[{n:'neutral oil, such as canola'}]},
    coal:{skip:'No smoky flavour, but the sauce is still good.'},
    kchilli:{skip:'Paler and milder.',swaps:[{n:'paprika',r:1,u:'tsp',note:'Same amount.',src:'Piping Pot Curry'}]},
    smethi:{skip:'There is no real swap for it, so just leave it out.',src:'Indian Healthy Recipes; Veg Recipes of India'},
    gmethi:{skip:'There is no real swap for it, so just leave it out.',src:'Indian Healthy Recipes; Veg Recipes of India'},
    bcream:{skip:'A little less rich.',swaps:[{n:'coconut milk',r:1,u:'tbsp',note:'No dairy in this part.',src:'McCormick'}]},
    honey:{skip:'Slightly sharper.'},
    gmace:{skip:'Hardly any change.'},gnut:{skip:'Hardly any change.'},gchil:{skip:'Milder.'}
  },
  prep:[
    {t:'Measure the garam masala',who:'kid',kid:'Measure all the garam masala spices into one little bowl.',use:[['gcin',1],['gbay',1],['gcum',1],['gcor',1],['gcard',1],['gpep',1],['gclove',1],['gchil',1],['gmace',1],['gmethi',1],['gnut',1]]},
    {t:'Weigh the tomatoes',who:'kid',kid:'Weigh the tomatoes on the scales.',use:[['tom',1]]}
  ],
  steps:[
    {t:'Toast and grind the garam masala',who:'grown',lv:5,why:'the pan is hot',kid:'The grown-up toasts the spices. Smell them!',
     d:'Toast the garam masala spices in a dry pan until they smell toasty. Let them cool, then grind them fine.',
     use:[['gcin',1],['gbay',1],['gcum',1],['gcor',1],['gcard',1],['gpep',1],['gclove',1],['gchil',1],['gmace',1],['gmethi',1],['gnut',1],['The method doesn\u2019t say which later step the ground garam masala goes into']]},
    {t:'Marinate the chicken',who:'both',kid:'Mix the marinade in a bowl. A grown-up handles the raw chicken.',
     d:'Bone and score the chicken. Mix the yoghurt, mustard oil, ginger-garlic paste, chilli paste and salt, coat the chicken well and chill for at least 30 minutes, or overnight. Wash hands after touching raw chicken.',
     use:[['chicken',1],['yog',1],['mustoil',1],['ggpaste',1],['chpaste',1],['msalt',1]]},
    {t:'Cook the sauce base',who:'grown',why:'a pressure cooker is hot and full of steam',kid:'Everything goes in the pressure cooker. Stand back from the steam!',
     d:'Tie the whole spices in muslin. Pressure cook the tomatoes, the onions and garlic for the base, the cashews, honey, milk, ground coriander, the chilli powder and methi for the base, the butter for the base, salt and some water, on high for 25 minutes. Lift out the spice bag and blend until completely smooth.',
     use:[['wsp',1],['tom',1],['bonion',250/320,'for the base'],['bgarlic',50/70,'for the base'],['bcashew',1],['honey',1],['milk',1],['scor',1],['kchilli',0.75,'for the base'],['smethi',1/3,'for the base'],['bbutter',70/160,'for the base'],['Salt and water: the recipe doesn\u2019t give amounts']]},
    {t:'Make the tadka',who:'grown',lv:5,why:'hot butter and oil spit',kid:'The grown-up fries the onion and garlic until golden.',
     d:'Finely chop the rest of the onion and garlic and fry them in the tadka butter and the oil until golden. Add the rest of the chilli powder for a minute, then pour in the blended sauce and simmer for 10 to 12 minutes until deep orange.',
     use:[['bonion',70/320,'for the tadka'],['bgarlic',20/70,'for the tadka'],['bbutter',40/160,'for the tadka'],['boil',1],['kchilli',0.25,'for the tadka'],['Blended sauce (from step 3)']]},
    {t:'Smoke it with coal butter',who:'grown',why:'a burning coal',kid:'Crush the roasted methi between your hands. The grown-up does the hot coal.',
     d:'Put the rest of the butter in a small metal bowl sitting on the sauce, lay the lit coal on the butter and seal the pot with foil for 7 minutes. Strain the smoky butter and stir {3:tsp} of it into the sauce with the cream and the roasted, crushed methi.',
     use:[['coal',1],['bbutter',50/160,'for the coal butter'],['bcream',1],['smethi',2/3,'roasted and crushed']]},
    {t:'Grill and finish',who:'grown',lv:6,why:'the grill is hot',kid:'The grown-up grills the chicken. Then it goes into the sauce.',
     d:'Grill the chicken over hot charcoal for 15 to 20 minutes until charred and cooked right through. Shred it and simmer in the sauce for 2 to 3 minutes before serving.',
     use:[['Marinated chicken (from step 2)'],['Butter chicken sauce (from step 5)']]}
  ],
  ahead:[['Days before','Make the sauce up to the end of step 5, cool it quickly and chill or freeze it.'],['The day before','Marinate the chicken overnight.']],
  notes:'Serve with rice, the pickled onions and the coriander mint chutney, which are recipes of their own here.'
},
/* ROGAN JOSH: from Dad's lunch planner, written in our own words. Beef
   cheek is a swap that also changes the simmering time. */
{
  id:'rogan-josh',
  title:'Rogan josh',
  group:'Mains',
  credit:'A home-style rogan josh from Dad\u2019s lunch planner.',
  blurb:'Slow-cooked meat in a toasted spice and yoghurt gravy. Made with lamb, or beef cheek if you swap it.',
  serves:6,
  each:'about 250 g each',
  colour:'#9f1239',
  water:[125,'ml'],
  allergens:[['almonds (tree nuts)',['almond']],['dairy',['ghee','ryog']]],
  groups:[
    ['Paste',[[3,'','dried red chillies, seeded','rdch'],[7,'','garlic cloves','rgar'],[1,'tbsp','fresh ginger, finely chopped','rgin'],[2,'tbsp','desiccated coconut, toasted','coco'],[2,'tbsp','blanched almonds','almond']]],
    ['Toasted spices',[[1,'tbsp','ground coriander','rcor'],[1,'tsp','ground cumin','rcum'],[1,'tsp','poppy seeds','poppy'],[0.5,'tsp','ground fennel','fennel'],[0.5,'tsp','ground cardamom','rcard'],[0.25,'tsp','ground cloves','rclove'],[0.25,'tsp','ground mace','rmace'],[0.5,'tsp','ground black pepper','rpep']]],
    ['Curry',[[750,'g','lamb leg or shoulder, in 5 cm cubes','lamb'],[3,'tbsp','ghee or neutral oil','ghee'],[1,'','large onion, finely chopped','ronion'],[4,'','cardamom pods, bruised','pods'],[0.5,'tsp','turmeric','rturm'],[125,'g','plain yoghurt','ryog'],[2,'','ripe tomatoes, peeled and chopped','rtom'],[1,'tsp','garam masala','rgaram'],[2,'tbsp','fresh coriander, chopped','rcoriander']]]
  ],
  alt:{
    lamb:{must:'It\u2019s the main part of the dish.',swaps:[{n:'beef cheek, in big chunks',r:1,u:'g',note:'Simmer for 2\u00bd to 3 hours instead of 1 to 1\u00bd, until it falls apart.'}]},
    almond:{skip:'A little less rich.',swaps:[{n:'cashews',note:'Still tree nuts.',contains:['cashews (tree nuts)']}]},
    ryog:{must:'It makes the gravy.'},
    coco:{skip:'A little less rich.'},poppy:{skip:'Hardly any change.'},fennel:{skip:'A little less sweet.'},rmace:{skip:'Hardly any change.'},
    rcoriander:{skip:'No green on top.'},pods:{skip:'A little less fragrant.'}
  },
  prep:[
    {t:'Measure the spices',who:'kid',kid:'Measure the toasting spices into one bowl and the cardamom, cloves, mace and pepper into another.',use:[['rcor',1],['rcum',1],['poppy',1],['fennel',1],['rcard',1],['rclove',1],['rmace',1],['rpep',1]]},
    {t:'Tear the coriander',who:'kid',kid:'Pick the coriander leaves off and tear them small for the top.',use:[['rcoriander',1]]}
  ],
  steps:[
    {t:'Soak the chillies',who:'both',kid:'A grown-up pours the hot water. You drop in the chillies and set a 5 minute timer.',
     d:'Soak the chillies in {water} of hot water for 5 minutes. Drain them, keeping {2:tbsp} of the water.',use:[['rdch',1],['water',1]]},
    {t:'Make the paste',who:'both',kid:'Tip everything into the blender. A grown-up runs it.',
     d:'Blend the garlic, ginger, toasted coconut, almonds, soaked chillies and the saved water into a smooth paste.',use:[['rgar',1],['rgin',1],['coco',1],['almond',1],['Soaked chillies and their water (from step 1)']]},
    {t:'Toast the spices',who:'grown',lv:5,why:'the pan is hot',kid:'The grown-up toasts the spices. Then they go in the paste.',
     d:'Dry-toast the coriander, cumin, poppy seeds and fennel over a low heat until they smell good. Blend them into the paste, then stir in the ground cardamom, cloves, mace and pepper.',
     use:[['rcor',1],['rcum',1],['poppy',1],['fennel',1],['rcard',1],['rclove',1],['rmace',1],['rpep',1]]},
    {t:'Cook the onion and paste',who:'grown',lv:5,why:'hot ghee spits',kid:'The onion cooks slowly until golden brown.',
     d:'Cook the onion slowly in the ghee until golden brown. Add the bruised cardamom pods, turmeric and the paste, and cook until the ghee separates.',use:[['ronion',1],['ghee',1],['pods',1],['rturm',1],['Spice paste (from step 3)']]},
    {t:'Add the yoghurt, tomatoes and meat',who:'grown',lv:5,why:'the pot is hot',kid:'The yoghurt goes in one spoonful at a time.',
     d:'Stir in the yoghurt a spoonful at a time. Add the tomatoes and salt and cook for 5 minutes. Add the lamb and turn it over a high heat to coat it.',
     ifswap:[['lamb',0,'Stir in the yoghurt a spoonful at a time. Add the tomatoes and salt and cook for 5 minutes. Add the beef cheek and turn it over a high heat to coat it.']],
     use:[['ryog',1],['rtom',1],['lamb',1],['Salt: the recipe doesn\u2019t give an amount']]},
    {t:'Simmer',who:'grown',lv:5,why:'the pot is hot',kid:'It bubbles gently for a long time. Sprinkle the coriander at the end.',
     d:'Cover and simmer gently for 1 to 1\u00bd hours until the lamb is very tender. Stir in the garam masala for the last 5 minutes and scatter the coriander on top.',
     ifswap:[['lamb',0,'Cover and simmer gently for 2\u00bd to 3 hours until the beef cheek falls apart. Add a splash of water if it gets too thick. Stir in the garam masala for the last 5 minutes and scatter the coriander on top.']],
     use:[['rgaram',1],['rcoriander',1]]}
  ],
  ahead:[['Days before','It tastes even better the next day. Cool it quickly, chill it, and reheat until steaming hot.']]
},
/* PORK ADOBO: from Dad's lunch planner. Based on RecipeTin Eats' pork adobo,
   written in our own words. */
{
  id:'pork-adobo',
  title:'Pork adobo',
  group:'Mains',
  credit:'Based on RecipeTin Eats\u2019 pork adobo.',
  blurb:'Filipino braised pork in soy, vinegar and garlic, finished in a sticky glaze. Pineapple is optional.',
  serves:5,
  each:'about 270 g each',
  colour:'#78350f',
  water:[750,'ml'],
  allergens:[['soy',['lsoy','dsoy']],['wheat (in most soy sauce)',['lsoy','dsoy']]],
  groups:[
    ['Braise',[[1000,'g','pork shoulder, in 6 cm cubes','pork'],[2,'tbsp','vegetable oil','aoil'],[1,'','large onion, in wedges','aonion'],[8,'','garlic cloves, finely sliced','agarlic'],[125,'ml','light soy sauce','lsoy'],[1.5,'tsp','dark soy sauce','dsoy'],[60,'ml','rice vinegar or white vinegar','vin'],[35,'g','brown sugar','bsugar'],[1.5,'tsp','black peppercorns','pepc'],[5,'','bay leaves','abay'],[1,'','green onion, finely sliced','gonion']]],
    ['Pineapple, if you like',[[6,'','pineapple rings, canned in juice','pine'],[2,'tsp','vegetable oil','poil']]]
  ],
  alt:{
    pork:{must:'It\u2019s the heart of the dish.'},
    lsoy:{must:'It\u2019s the main flavour.'},
    vin:{must:'The vinegar is what makes it adobo.'},
    dsoy:{skip:'The colour is paler.'},bsugar:{skip:'The glaze is less sticky.'},pepc:{skip:'Milder.'},abay:{skip:'Hardly any change.'},
    pine:{skip:'It\u2019s optional anyway.'},poil:{skip:'Only needed for the pineapple.'},gonion:{skip:'No green on top.'}
  },
  prep:[
    {t:'Peel the garlic',who:'kid',kid:'Peel the garlic cloves for a grown-up to slice.',use:[['agarlic',1]]},
    {t:'Measure the sauce',who:'kid',kid:'Measure the soy sauces, vinegar and sugar into a jug.',use:[['lsoy',1],['dsoy',1],['vin',1],['bsugar',1]]}
  ],
  steps:[
    {t:'Brown the pork',who:'grown',lv:5,why:'hot oil spits',kid:'The grown-up browns the pork in batches.',
     d:'Brown the pork in batches in the oil in a heavy pot over a high heat, about 4 minutes a batch, then set it aside.',use:[['pork',1],['aoil',1],['The recipe doesn\u2019t say how to split the oil between steps 1 and 2']]},
    {t:'Soften the onion and garlic',who:'grown',lv:5,why:'the pot is hot',kid:'In go the onion and garlic.',
     d:'Turn the heat to medium. Cook the onion for 2 minutes, then the garlic for 1 minute until soft.',use:[['aonion',1],['agarlic',1],['The oil left in the pot (from step 1)']]},
    {t:'Add the liquids',who:'both',kid:'Hand the grown-up your jug of sauce to pour in.',
     d:'Add {water} of water, both soy sauces, the vinegar, sugar, peppercorns and bay leaves. Put the pork and its juices back in.',use:[['water',1],['lsoy',1],['dsoy',1],['vin',1],['bsugar',1],['pepc',1],['abay',1],['Browned pork (from step 1)']]},
    {t:'Simmer',who:'grown',lv:5,why:'the pot is hot',kid:'It bubbles very gently for an hour and a half.',
     d:'Bring it to the boil, cover with the lid open a crack, and simmer very gently for 1\u00bd hours until the pork falls apart.',use:[]},
    {t:'Fry the pineapple',who:'grown',lv:5,why:'the pan is hot',kid:'If we\u2019re having pineapple, it gets fried until golden.',
     d:'If you\u2019re using pineapple, fry it in the oil over a medium heat until golden, about 4 minutes a side.',use:[['pine',1],['poil',1]]},
    {t:'Reduce and glaze',who:'grown',why:'boiling syrup is very hot',kid:'The sauce boils down until shiny and sticky.',
     d:'Lift out the pork. Boil the liquid hard for 7 to 10 minutes until it\u2019s a thin, glossy syrup, about {375:ml}. Put the pork and pineapple back in to coat and warm through.',use:[['Pork and pineapple (from steps 4 and 5)']]}
  ],
  topping:{who:'kid',t:'Scatter the green onion over the top to serve.',kid:'Sprinkle the green onion on top.',use:[['gonion',1]]},
  ahead:[['Days before','Braise it, cool it quickly and chill it with the glaze. Reheat until steaming hot.']]
},
/* RICE: from Dad's lunch planner. */
{
  id:'rice',
  title:'Steamed rice',
  group:'Sides',
  blurb:'Basmati or jasmine rice for the curries.',
  serves:6,
  each:'about 175 g cooked each',
  colour:'#a8a29e',
  water:[675,'ml'],
  allergens:[['dairy',['rbutter']]],
  groups:[['Rice',[[450,'g','basmati or jasmine rice','rice'],[1,'tsp','salt, if you like','rsalt'],[15,'g','butter or ghee, if you like','rbutter']]]],
  alt:{rice:{must:'It\u2019s the rice!'},rsalt:{skip:'Plainer rice.'},rbutter:{skip:'Plainer rice, and no dairy.'}},
  prep:[{t:'Rinse the rice',who:'kid',kid:'Rinse the rice in cold water 3 or 4 times until the water is nearly clear. Basmati soaks for 20 minutes after.',use:[['rice',1]]}],
  steps:[
    {t:'Cook the rice',who:'grown',lv:5,why:'boiling water and steam',kid:'The grown-up starts the rice cooker.',
     d:'Cook it in a rice cooker or a heavy pot with {water} of water (1 part rice to 1\u00bd parts water) and the salt.',use:[['rice',1],['water',1],['rsalt',1]]},
    {t:'Rest and fluff',who:'both',kid:'Once a grown-up has opened the lid (the steam is hot), fluff the rice with a fork.',
     d:'Rest it covered for 10 minutes, fluff it with a fork, stir in the butter and keep it warm.',use:[['rbutter',1]]}
  ]
},
/* PICKLED ONIONS: from the butter chicken's sides in Dad's lunch planner. */
{
  id:'pickled-onions',
  title:'Pink pickled onions',
  group:'Sides',
  blurb:'Shallots pickled pink with beetroot. Make them a couple of days ahead.',
  serves:4,
  each:'a spoonful or two each',
  colour:'#be185d',
  allergens:[],
  groups:[['Pickle',[[100,'g','small shallots, peeled and quartered','shallot'],[150,'g','beetroot, peeled and chopped','beet'],[250,'ml','white vinegar','pvin'],[220,'g','caster sugar','psugar'],[null,'','pickling spices: 8 cloves, 3 star anise, 1 cinnamon stick, 2 bay leaves and some peppercorns (for one batch)','pspice']]]],
  alt:{shallot:{must:'They are the pickle.'},pvin:{must:'The vinegar does the pickling.'},beet:{skip:'They stay white instead of pink.'},pspice:{skip:'A plainer pickle.'}},
  prep:[{t:'Count the spices',who:'kid',kid:'Count out the cloves, star anise, cinnamon and bay leaves.',use:[['pspice',1]]}],
  steps:[
    {t:'Simmer the pickling liquid',who:'grown',lv:5,why:'hot vinegar and sugar',kid:'The grown-up simmers the vinegar with the beetroot. It turns bright pink!',
     d:'Simmer the vinegar, sugar, beetroot and spices for 15 minutes.',use:[['pvin',1],['psugar',1],['beet',1],['pspice',1]]},
    {t:'Pour over the shallots',who:'grown',why:'hot liquid',kid:'Watch the shallots turn pink in the jar.',
     d:'Strain the hot liquid over the shallots in a clean jar. Let it cool, then keep it in the fridge.',use:[['shallot',1]]}
  ]
},
/* CORIANDER MINT CHUTNEY: from the butter chicken's sides in Dad's lunch
   planner. */
{
  id:'green-chutney',
  title:'Coriander mint chutney',
  group:'Sides',
  blurb:'A bright green chutney with peanuts. Best made on the day.',
  serves:4,
  each:'a spoonful or two each',
  colour:'#15803d',
  allergens:[['peanuts',['pea']]],
  groups:[['Chutney',[[2,'','bunches of fresh coriander','cor'],[1,'','bunch of fresh mint','mint'],[80,'g','roasted peanuts','pea'],[2,'','green chillies','gch'],[null,'','a thumb of ginger (about 2.5 cm)','cgin'],[2,'','garlic cloves','cgar'],[25,'g','lemon juice','lem']]]],
  alt:{cor:{must:'It\u2019s the main green.'},pea:{skip:'Thinner, and no peanuts.'},mint:{skip:'Less fresh.'},gch:{skip:'Milder.'},cgin:{skip:'Hardly any change.'},cgar:{skip:'Milder.'}},
  prep:[{t:'Pick the leaves',who:'kid',kid:'Pick the coriander and mint leaves off their stalks.',use:[['cor',1],['mint',1]]}],
  steps:[
    {t:'Blitz it',who:'both',kid:'Tip it all into the blender. A grown-up runs it.',
     d:'Blend everything until smooth, adding a splash of water if it needs it. Taste for salt and lemon.',use:[['cor',1],['mint',1],['pea',1],['gch',1],['cgin',1],['cgar',1],['lem',1]]}
  ]
}
];
