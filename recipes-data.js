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
     groups    ingredients: [group name, [[amount, unit, name, key, prep], ...]]
               name: an id from ingredients.js (one shared name for
               everything), or plain words for gear and mixes
               prep: how it's cut or used, e.g. 'finely chopped'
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
     cuisine   where it comes from (see CUISINES in recipes.html)
     meals     when you'd eat it: Breakfast, Lunch, Dinner, Sides, Baking,
               Desserts, Snacks (one or more)
     credit    whose recipe it is based on, if anyone's
     link      the source's own page
     why       why this one: rating, number of ratings, date read, and what
               the cooks said, in our own words
     fix       what was changed from the source, and why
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
var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'bbq-curry',
  cuisine:'Indian',
  meals:['Dinner'],
  title:'BBQ Palermo and cashew curry',
  blurb:'A smoky, creamy vegetarian curry, served with rice. Blistered Roma and Palermo make the sauce, and Campari and capsicum go in whole at the end.',
  serves:20,
  each:'about 250 to 300 g each',
  contains:'cashews and dairy',
  colour:'#b45309',
  water:[400,'ml'],
  groups:[
    ['Sauce, from the BBQ',[[2000,'g','roma-tomato','roma','halved'],[1000,'g','palermo-pepper','palermo','whole']]],
    ['Sauce, from the pan',[[150,'g','butter','butter','plus a splash of oil'],[800,'g','brown-onion','onion','sliced'],[60,'g','garlic','garlic','chopped'],[50,'g','ginger','ginger','chopped'],[250,'g','cashew','cashew','raw or plain roasted'],[400,'ml','cream','cream'],[1,'tbsp','salt','salt','to start'],[1,'tbsp','white-sugar','sugar','only if it needs it']]],
    ['Chunks, from the BBQ',[[1200,'g','campari-tomato','campari','whole'],[1200,'g','capsicum','capsicum','in big pieces']]],
    ['Whole spices',[[8,'','green-cardamom','cardamom'],[5,'','whole-clove','cloves'],[2,'','cinnamon-stick','cinnamon'],[3,'','bay-leaf','bay']]],
    ['Ground spices',[[2,'tbsp','kashmiri-chilli','chilli'],[1.5,'tbsp','ground-coriander','corpow'],[2,'tsp','ground-cumin','cumin'],[1,'tsp','turmeric','turmeric']]],
    ['To finish',[[2,'tbsp','kasoori-methi','methi'],[1,'tbsp','garam-masala','garam'],[null,'','coriander','coriander'],[null,'','dried-red-chilli','drychilli','a few, if you like']]]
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
  cuisine:'Kiwi and Aussie',
  meals:['Snacks'],
  title:'Pork crackling',
  blurb:'Crisp, bubbly crackling from pork skin. The trick is getting the skin really dry after the boil.',
  serves:0,
  each:'',
  contains:'',
  colour:'#be123c',
  groups:[
    ['You need',[[null,'','pork-skin','skin'],[null,'','salt','csalt','for the water and for rubbing'],[null,'','vegetable-oil','coil','a little']]],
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
  cuisine:'Indian',
  meals:['Dinner'],
  credit:'Based on Saransh Goila\u2019s butter chicken.',
  blurb:'Charcoal-grilled tandoori chicken in a silky tomato and cashew sauce, smoked with a hot coal.',
  serves:4,
  each:'about 400 g each',
  colour:'#c2410c',
  allergens:[['cashews',['bcashew']],['dairy',['yog','bbutter','milk','bcream']]],
  groups:[
    ['Garam masala',[[0.5,'','cinnamon-stick','gcin'],[2,'','bay-leaf','gbay'],[2,'tbsp','cumin-seed','gcum'],[1.5,'tsp','coriander-seed','gcor'],[1,'tbsp','green-cardamom','gcard'],[1,'tbsp','black-peppercorn','gpep'],[2,'tsp','whole-clove','gclove'],[2,'','dried-red-chilli','gchil'],[0.5,'tsp','ground-mace','gmace'],[2,'tsp','kasoori-methi','gmethi'],[null,'','nutmeg','gnut','a pinch, freshly grated']]],
    ['Tandoori chicken',[[4,'','chicken-maryland','chicken','deboned'],[50,'g','greek-yoghurt','yog','thick'],[1.5,'tsp','mustard-oil','mustoil'],[25,'g','ginger-garlic-paste','ggpaste'],[1,'tbsp','kashmiri-chilli-paste','chpaste'],[0.5,'tsp','salt','msalt','for the marinade']]],
    ['Sauce, tadka and coal butter',[[1000,'g','roma-tomato','tom','roughly chopped'],[320,'g','brown-onion','bonion','peeled'],[70,'g','garlic','bgarlic','peeled'],[60,'g','cashew','bcashew'],[160,'g','butter','bbutter'],[150,'ml','milk','milk'],[2,'tbsp','cream','bcream','plus a little to drizzle'],[1,'tsp','honey','honey'],[3,'tsp','ground-coriander','scor'],[2,'tsp','kashmiri-chilli','kchilli'],[6,'tbsp','kasoori-methi','smethi'],[null,'','whole spices to tie in muslin: 1 cinnamon stick, 1 bay leaf, 1 black and 4 green cardamom pods, 4 cloves and 1 blade of mace (for 4; add more for a bigger batch)','wsp'],[1.5,'tsp','vegetable-oil','boil'],[1,'','charcoal','coal']]]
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
  cuisine:'Indian',
  meals:['Dinner'],
  credit:'A home-style rogan josh from Dad\u2019s lunch planner.',
  blurb:'Slow-cooked meat in a toasted spice and yoghurt gravy. Made with lamb, or beef cheek if you swap it.',
  serves:6,
  each:'about 250 g each',
  colour:'#9f1239',
  water:[125,'ml'],
  allergens:[['almonds (tree nuts)',['almond']],['dairy',['ghee','ryog']]],
  groups:[
    ['Paste',[[3,'','dried-red-chilli','rdch','seeded'],[7,'','garlic','rgar'],[1,'tbsp','ginger','rgin','finely chopped'],[2,'tbsp','desiccated-coconut','coco','toasted'],[2,'tbsp','blanched-almond','almond']]],
    ['Toasted spices',[[1,'tbsp','ground-coriander','rcor'],[1,'tsp','ground-cumin','rcum'],[1,'tsp','poppy-seed','poppy'],[0.5,'tsp','ground-fennel','fennel'],[0.5,'tsp','ground-cardamom','rcard'],[0.25,'tsp','ground-cloves','rclove'],[0.25,'tsp','ground-mace','rmace'],[0.5,'tsp','black-pepper','rpep']]],
    ['Curry',[[750,'g','lamb','lamb','leg or shoulder, in 5 cm cubes'],[3,'tbsp','ghee','ghee','or a neutral oil'],[1,'','brown-onion','ronion','large|finely chopped'],[4,'','green-cardamom','pods','bruised'],[0.5,'tsp','turmeric','rturm'],[125,'g','plain-yoghurt','ryog'],[2,'','tomato','rtom','ripe|peeled and chopped'],[1,'tsp','garam-masala','rgaram'],[2,'tbsp','coriander','rcoriander','chopped']]]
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
  cuisine:'Filipino',
  meals:['Dinner'],
  credit:'Based on RecipeTin Eats\u2019 pork adobo.',
  blurb:'Filipino braised pork in soy, vinegar and garlic, finished in a sticky glaze. Pineapple is optional.',
  serves:5,
  each:'about 270 g each',
  colour:'#78350f',
  water:[750,'ml'],
  allergens:[['soy',['lsoy','dsoy']],['wheat (in most soy sauce)',['lsoy','dsoy']]],
  groups:[
    ['Braise',[[1000,'g','pork-shoulder','pork','in 6 cm cubes'],[2,'tbsp','vegetable-oil','aoil'],[1,'','brown-onion','aonion','large|in wedges'],[8,'','garlic','agarlic','finely sliced'],[125,'ml','light-soy','lsoy'],[1.5,'tsp','dark-soy','dsoy'],[60,'ml','rice-vinegar','vin','or white vinegar'],[35,'g','brown-sugar','bsugar'],[1.5,'tsp','black-peppercorn','pepc'],[5,'','bay-leaf','abay'],[1,'','spring-onion','gonion','finely sliced']]],
    ['Pineapple, if you like',[[6,'','pineapple-ring','pine','canned in juice'],[2,'tsp','vegetable-oil','poil']]]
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
  cuisine:'Everyday',
  meals:['Sides'],
  blurb:'Basmati or jasmine rice for the curries.',
  serves:6,
  each:'about 175 g cooked each',
  colour:'#a8a29e',
  water:[675,'ml'],
  allergens:[['dairy',['rbutter']]],
  groups:[['Rice',[[450,'g','basmati-rice','rice','or jasmine rice'],[1,'tsp','salt','rsalt','if you like'],[15,'g','butter','rbutter','or ghee, if you like']]]],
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
  cuisine:'Indian',
  meals:['Sides'],
  blurb:'Shallots pickled pink with beetroot. Make them a couple of days ahead.',
  serves:4,
  each:'a spoonful or two each',
  colour:'#be185d',
  allergens:[],
  groups:[['Pickle',[[100,'g','shallot','shallot','small|peeled and quartered'],[150,'g','beetroot','beet','peeled and chopped'],[250,'ml','white-vinegar','pvin'],[220,'g','caster-sugar','psugar'],[null,'','pickling spices: 8 cloves, 3 star anise, 1 cinnamon stick, 2 bay leaves and some peppercorns (for one batch)','pspice']]]],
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
  cuisine:'Indian',
  meals:['Sides'],
  blurb:'A bright green chutney with peanuts. Best made on the day.',
  serves:4,
  each:'a spoonful or two each',
  colour:'#15803d',
  allergens:[['peanuts',['pea']]],
  groups:[['Chutney',[[2,'','coriander','cor'],[1,'','mint','mint'],[80,'g','roasted-peanut','pea'],[2,'','green-chilli','gch'],[null,'','ginger','cgin','a thumb, about 2.5 cm'],[2,'','garlic','cgar'],[25,'g','lemon-juice','lem']]]],
  alt:{cor:{must:'It\u2019s the main green.'},pea:{skip:'Thinner, and no peanuts.'},mint:{skip:'Less fresh.'},gch:{skip:'Milder.'},cgin:{skip:'Hardly any change.'},cgar:{skip:'Milder.'}},
  prep:[{t:'Pick the leaves',who:'kid',kid:'Pick the coriander and mint leaves off their stalks.',use:[['cor',1],['mint',1]]}],
  steps:[
    {t:'Blitz it',who:'both',kid:'Tip it all into the blender. A grown-up runs it.',
     d:'Blend everything until smooth, adding a splash of water if it needs it. Taste for salt and lemon.',use:[['cor',1],['mint',1],['pea',1],['gch',1],['cgin',1],['cgar',1],['lem',1]]}
  ]
},
/* =====================================================================
   TRIED AND TRUE (Dad's ask, Dec 22): well-rated recipes whose cooks'
   comments were read. Methods in our own words; each credits its source
   with a link, and "why" says what the cooks said. Spoons: the sources
   don't agree on their own tablespoon size (an older reply says 20 ml,
   a newer one 15 ml), so amounts are as printed, in NZ 15 ml spoons.
   ===================================================================== */
{
  id:'bolognese',
  title:'Spaghetti bolognese',
  cuisine:'Italian',
  meals:['Dinner'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/spaghetti-bolognese/',
  why:'4.97 stars from 489 ratings, read 22 Dec 2026. Of about 80 comments read, around 55 were from people who had cooked it. They call it dependable and quick; many make it every week or double it to freeze, and the slow-simmer version gets the most praise. Nobody reported a mistake in the recipe. Two cooks found strong stock cubes made it salty, so taste before adding the salt.',
  blurb:'A rich, quick bolognese for a weeknight, with a slow-simmer option for the weekend.',
  serves:5,
  each:'a big bowl each',
  colour:'#b91c1c',
  allergens:[['wheat (gluten)',['pasta','stock']],['fish (most Worcestershire sauce has anchovy)',['worc']],['dairy',['parm']]],
  groups:[
    ['Sauce',[[1.5,'tbsp','olive-oil','oil'],[2,'','garlic','garlic','minced'],[1,'','brown-onion','onion','finely chopped'],[500,'g','beef-mince','mince'],[125,'ml','red-wine','wine','dry'],[2,'','beef-stock-cube','stock','crumbled'],[800,'g','crushed-tomatoes','tom'],[2,'tbsp','tomato-paste','paste'],[2,'tsp','white-sugar','sugar','only if it tastes sour'],[2,'tsp','worcestershire','worc'],[2,'','bay-leaf','bay'],[2,'','thyme','thyme'],[0.75,'tsp','salt','salt'],[0.5,'tsp','black-pepper','pep']]],
    ['To serve',[[400,'g','spaghetti','pasta'],[null,'','parmesan','parm','grated'],[null,'','parsley','parsley','chopped']]]
  ],
  alt:{
    mince:{must:'It\u2019s the heart of the sauce.',swaps:[{n:'half pork, half beef mince',r:1,u:'g',src:'RecipeTin Eats'}]},
    tom:{must:'The sauce is built on them.',swaps:[{n:'passata',r:1,u:'g',src:'RecipeTin Eats'}]},
    onion:{must:'It gives the sauce its base.'},
    stock:{must:'Cooks say it\u2019s what makes the flavour.',swaps:[{n:'beef stock powder',r:1,u:'tsp',note:'1 tsp for each cube.',src:'RecipeTin Eats'}]},
    wine:{skip:'A little less depth.',swaps:[{n:'beef stock or water',r:1,u:'ml',src:'RecipeTin Eats'}]},
    thyme:{skip:'Hardly any change.',swaps:[{n:'dried thyme or oregano',r:0.25,u:'tsp',note:'\u00bc tsp for each sprig.',src:'RecipeTin Eats'}]},
    sugar:{skip:'Only needed if the tomatoes taste sour.'},worc:{skip:'A little less savoury, and no fish.'},bay:{skip:'Hardly any change.'},
    pasta:{must:'You need something to put it on.',swaps:[{n:'gluten-free spaghetti',r:1,u:'g',note:'Use gluten-free stock and Worcestershire too. A cook did this and it worked.'}]},
    parm:{skip:'No cheese on top.'},parsley:{skip:'No green on top.'}
  },
  prep:[{t:'Measure the flavourings',who:'kid',kid:'Measure the Worcestershire, salt and pepper, and pull the leaves off the thyme.',use:[['worc',1],['salt',1],['pep',1],['thyme',1]]}],
  steps:[
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The onion and garlic sizzle until soft.',
     d:'Heat the oil in a large pot over medium-high heat. Cook the onion and garlic for about 3 minutes until soft and lightly golden.',use:[['oil',1],['onion',1],['garlic',1]]},
    {t:'Brown the mince',who:'grown',lv:5,why:'the pot is hot',kid:'Break up the mince as it browns.',
     d:'Turn the heat to high, add the mince and break it up as it browns. If you double the recipe, brown it in batches.',use:[['mince',1]]},
    {t:'Add the wine',who:'grown',lv:5,why:'the pot is hot',kid:'The wine bubbles until it stops smelling like wine.',
     d:'Pour in the wine and let it bubble for about a minute, scraping the bottom, until it no longer smells of alcohol.',use:[['wine',1]]},
    {t:'Simmer the sauce',who:'grown',lv:5,why:'the pot is hot',kid:'Tip in your bowl of flavourings. Then taste with a grown-up.',
     d:'Add the stock cubes, tomatoes, tomato paste, Worcestershire, bay leaves, thyme and pepper. Taste before adding the salt, since stock cubes vary. Simmer gently, uncovered, for 20 to 30 minutes, stirring now and then and adding a splash of water if it gets too thick. Stir in the sugar only if it tastes sour. Weekend version: add {185:ml} of water, cover and cook on the lowest heat for 2 to 2\u00bd hours, stirring every half hour, then uncover for 20 minutes.',
     use:[['stock',1],['tom',1],['paste',1],['worc',1],['bay',1],['thyme',1],['salt',1],['pep',1],['sugar',1]]},
    {t:'Cook the spaghetti',who:'grown',lv:5,why:'boiling water',kid:'The pasta cooks in a big pot of salty water.',
     d:'Cook the spaghetti in well-salted boiling water for 1 minute less than the packet says. Keep a mug of the cooking water, then drain.',use:[['pasta',1]]},
    {t:'Toss together',who:'grown',lv:5,why:'the pot is hot',kid:'The spaghetti gets tossed through the sauce.',
     d:'Toss the pasta through the sauce over medium heat with about {125:ml} of the pasta water for 1\u00bd to 2 minutes, until it coats the spaghetti.',use:[['Spaghetti (from step 5)'],['Sauce (from step 4)']]}
  ],
  topping:{who:'kid',t:'Serve with parmesan and parsley.',kid:'Sprinkle the parmesan and parsley on top.',use:[['parm',1],['parsley',1]]},
  ahead:[['Freezing','Cooks often double the sauce and freeze half.']]
},
{
  id:'beef-stew',
  title:'Slow cooker beef stew',
  cuisine:'Kiwi and Aussie',
  meals:['Dinner'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/slow-cooker-beef-stew/',
  why:'4.95 stars from 39 ratings, read 22 Dec 2026. Around 30 of the 64 comments read were from people who had cooked it: deep flavour, tender beef and a thick sauce, often better the next day. One cook gave 3 stars after 10 hours on LOW left theirs dry, so this page says to check at 8 hours the first time. It isn\u2019t made for a pressure cooker: one cook\u2019s flour scorched there.',
  blurb:'Tender beef and vegetables in a thick red wine gravy. Set it going in the morning.',
  serves:6,
  each:'a big ladleful each',
  colour:'#7c2d12',
  allergens:[['wheat (gluten)',['flour','cube']],['fish (most Worcestershire sauce has anchovy)',['worc']]],
  groups:[
    ['Gravy base',[[750,'ml','beef-stock','stock','low-salt'],[2,'tbsp','tomato-paste','paste'],[125,'ml','plain-flour','flour','about 70 g']]],
    ['Beef',[[1.5,'tbsp','olive-oil','oil'],[1250,'g','chuck-steak','beef','trimmed, in 4 cm cubes'],[1.25,'tsp','salt','salt'],[0.75,'tsp','black-pepper','pep'],[1,'','brown-onion','onion','large|halved and sliced'],[2,'','garlic','garlic','finely chopped'],[500,'ml','red-wine','wine']]],
    ['Stew',[[1,'','beef-stock-cube','cube','crumbled'],[2,'tsp','worcestershire','worc'],[2,'','bay-leaf','bay'],[3,'','thyme','thyme'],[3,'','carrot','carrot','peeled, in chunks'],[2,'','celery','celery','in 4 cm pieces'],[400,'g','baby-potato','pot','big ones halved'],[250,'ml','frozen-peas','peas']]]
  ],
  alt:{
    beef:{must:'You need a well-marbled braising cut like chuck.',swaps:[{n:'pork shoulder',r:1,u:'g',src:'RecipeTin Eats'}]},
    stock:{must:'It\u2019s the gravy.'},
    wine:{skip:'Use more stock instead.',swaps:[{n:'non-alcoholic red wine or more beef stock',r:1,u:'ml',src:'RecipeTin Eats'}]},
    flour:{skip:'For gluten-free: leave it out, then stir in 60 ml cornflour mixed with 60 ml water with the peas and cook 10 minutes on HIGH. About 8 hours is probably enough this way.',src:'RecipeTin Eats'},
    thyme:{skip:'Hardly any change.',swaps:[{n:'dried thyme',r:1/6,u:'tsp',note:'\u00bd tsp for the 3 sprigs.',src:'RecipeTin Eats'}]},
    peas:{skip:'Cooks who forgot them were still happy. Corn or green beans work too.'},
    celery:{skip:'A little less savoury.'},worc:{skip:'A little less savoury, and no fish.'},bay:{skip:'Hardly any change.'}
  },
  prep:[{t:'Wash the potatoes',who:'kid',kid:'Wash the baby potatoes and pick the leaves off the thyme.',use:[['pot',1],['thyme',1]]}],
  steps:[
    {t:'Mix the gravy base',who:'kid',kid:'In the slow cooker bowl, whisk a cup of the stock with the flour and tomato paste until smooth. Then stir in the rest of the stock.',
     d:'In the slow cooker bowl, whisk about a third of the stock with the flour and tomato paste until smooth, then stir in the rest.',use:[['stock',1],['flour',1],['paste',1]]},
    {t:'Season the beef',who:'both',kid:'Sprinkle the salt and pepper. A grown-up tosses the raw beef, then everyone washes their hands.',
     d:'Toss the beef with the salt and pepper for the beef.',use:[['beef',1],['salt',0.6,'for the beef'],['pep',2/3,'for the beef']]},
    {t:'Brown the beef',who:'grown',lv:5,why:'hot oil spits',kid:'The beef gets browned in batches.',
     d:'Heat the oil in a large pan over high heat. Brown the beef in 2 or 3 batches, 3 to 4 minutes each, without crowding. Move each batch into the slow cooker and leave the fat in the pan.',use:[['oil',1],['Seasoned beef (from step 2)']]},
    {t:'Soften the onion',who:'grown',lv:5,why:'the pan is hot',kid:'The onion cooks in the same pan.',
     d:'Cook the onion in the same pan until soft, then add the garlic for about 30 seconds.',use:[['onion',1],['garlic',1]]},
    {t:'Reduce the wine',who:'grown',lv:5,why:'boiling wine',kid:'The wine boils down until it\u2019s thick and syrupy.',
     d:'Add the wine and boil hard until there\u2019s only about a quarter left and it\u2019s syrupy. Tip the wine and onion into the slow cooker.',use:[['wine',1]]},
    {t:'Add the flavourings',who:'both',kid:'Drop in the stock cube, bay leaves and thyme. Stand back from the warm pot.',
     d:'Stir in the stock cube, Worcestershire, bay leaves, thyme and the rest of the salt and pepper.',use:[['cube',1],['worc',1],['bay',1],['thyme',1],['salt',0.4,'for the stew'],['pep',1/3,'for the stew']]},
    {t:'Add the vegetables',who:'both',kid:'Push the carrots, celery and potatoes down into the liquid.',
     d:'Add the carrots, celery and potatoes and push them under the liquid as far as you can.',use:[['carrot',1],['celery',1],['pot',1]]},
    {t:'Slow cook',who:'grown',why:'the cooker gets hot',kid:'Now we wait all day!',
     d:'Cook for 10 hours on LOW or 6 on HIGH. The first time, check it at about 8 hours on LOW, because slow cookers vary and one cook found it dry at 10.',use:[]},
    {t:'Add the peas',who:'both',kid:'Tip in the peas. A grown-up stirs gently.',
     d:'Stir in the peas and leave about 2 minutes to heat through. Stir gently so the beef doesn\u2019t break up. Serve with mash or crusty bread.',use:[['peas',1]]}
  ],
  ahead:[['The night before','Assemble it in the bowl, keep it in the fridge and switch it on in the morning. It keeps 4 days in the fridge or 3 months frozen.']]
},
{
  id:'souvlaki',
  title:'Chicken souvlaki with tzatziki',
  cuisine:'Greek',
  meals:['Lunch','Dinner'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/chicken-souvlaki/',
  why:'4.94 stars from 48 ratings, read 22 Dec 2026. Around 35 of the 82 comments read were from people who had cooked it: easy, cheap, good on the BBQ, and kids and teenagers ask for it again. Nobody reported a mistake. After 6 hours in the marinade the edges turn white from the lemon, which is harmless.',
  blurb:'Lemon and oregano chicken skewers for the BBQ, in flatbreads with cool garlicky yoghurt.',
  serves:4,
  each:'2 skewers each',
  colour:'#0369a1',
  allergens:[['dairy',['yog']],['wheat (gluten)',['bread']]],
  groups:[
    ['Marinade',[[750,'g','chicken-thigh','chicken','in 2.5 cm pieces'],[2,'tbsp','olive-oil','moil'],[60,'ml','lemon-juice','mlem'],[3,'','garlic','mgar','minced'],[2,'tbsp','dried-oregano','oreg'],[0.75,'tsp','salt','msalt'],[null,'','black-pepper','mpep']]],
    ['To cook',[[1,'tbsp','olive-oil','coil','if using a frying pan'],[8,'','skewer','skew']]],
    ['Tzatziki',[[2,'','lebanese-cucumber','cuc'],[300,'g','greek-yoghurt','yog'],[2,'tsp','white-wine-vinegar','vin'],[1,'tbsp','lemon-juice','tlem'],[0.5,'','garlic','tgar','minced'],[1,'tbsp','ev-olive-oil','toil'],[0.5,'tsp','salt','tsalt']]],
    ['To serve',[[null,'','pita-bread','bread','or other flatbreads'],[null,'','lettuce','lett'],[null,'','tomato','tomato','sliced']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the main part.',swaps:[{n:'chicken breast',r:1,u:'g',note:'Cooks faster and dries out more easily.',src:'RecipeTin Eats'},{n:'lamb or pork',r:1,u:'g',note:'Works, but the cooking time changes.',src:'RecipeTin Eats'}]},
    mlem:{must:'The lemon is the flavour.'},oreg:{must:'The oregano is the flavour.'},yog:{must:'It\u2019s the tzatziki.'},
    vin:{skip:'A little less tang.',swaps:[{n:'red wine or cider vinegar',r:1,u:'tsp',src:'RecipeTin Eats'}]},
    bread:{skip:'Serve it on rice or salad instead.',swaps:[{n:'gluten-free wraps',note:'A cook making it for coeliacs used these.'}]},
    lett:{skip:'Less crunch.'},tomato:{skip:'Less fresh.'}
  },
  prep:[{t:'Squeeze the lemons',who:'kid',kid:'Squeeze the lemons and measure the oregano.',use:[['mlem',1],['tlem',1],['oreg',1]]}],
  steps:[
    {t:'Marinate the chicken',who:'both',kid:'Mix the marinade. A grown-up adds the raw chicken, then everyone washes their hands.',
     d:'Mix the chicken with the oil, lemon juice, garlic, oregano, salt and pepper. Keep it in the fridge for at least 3 hours, or overnight. You can freeze it in the marinade; it marinates as it thaws.',use:[['chicken',1],['moil',1],['mlem',1],['mgar',1],['oreg',1],['msalt',1],['mpep',1]]},
    {t:'Make the tzatziki',who:'both',kid:'Grate the cucumber (stop before your fingers get close), then squeeze it dry in a tea towel and mix everything.',
     d:'Halve the cucumbers lengthways, scrape out the seeds, grate them and squeeze dry in a tea towel. Mix with the yoghurt, vinegar, lemon juice, garlic, oil and salt. Rest it at least 20 minutes; cooks say it\u2019s even better the day before.',use:[['cuc',1],['yog',1],['vin',1],['tlem',1],['tgar',1],['toil',1],['tsalt',1]]},
    {t:'Thread the skewers',who:'both',kid:'Thread the chicken onto the skewers, pointy end away from you. Wash your hands after.',
     d:'Thread the chicken onto the skewers.',use:[['skew',1],['Marinated chicken (from step 1)']]},
    {t:'Cook',who:'grown',lv:6,why:'the BBQ is hot',kid:'The skewers sizzle on the BBQ.',
     d:'Cook on a hot, oiled BBQ, or in a frying pan over high heat with the oil, for about 3 minutes a side until cooked right through. Chicken is safe at 75\u00b0C in the middle (MPI).',use:[['coil',1]]}
  ],
  topping:{who:'kid',t:'Serve in flatbreads with lettuce, tomato and tzatziki.',kid:'Build your own wrap!',use:[['bread',1],['lett',1],['tomato',1],['Tzatziki (from step 2)']]}
},
{
  id:'honey-garlic-chicken',
  title:'Honey garlic chicken',
  cuisine:'Kiwi and Aussie',
  meals:['Dinner'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/honey-garlic-chicken/',
  why:'4.97 stars from 849 ratings, read 22 Dec 2026. Around 45 of the 80 comments read were from people who had cooked it: quick, juicy, and a hit with fussy kids. Nobody reported a mistake. Honey burns fast, so stay at the pan, and trust the short times, since the steaks are thin. Two cooks who found it sweet used less honey with a spoonful of hoisin and liked it.',
  blurb:'Golden chicken in a sticky honey garlic sauce, on the table in 15 minutes.',
  serves:4,
  each:'1 thin steak each',
  colour:'#ca8a04',
  allergens:[['wheat (gluten)',['flour','soy']],['soy',['soy']],['dairy',['butter']]],
  groups:[
    ['Chicken',[[500,'g','chicken-breast','chicken','about 2'],[null,'','salt and pepper','sp'],[35,'g','plain-flour','flour'],[50,'g','butter','butter']]],
    ['Sauce',[[2,'','garlic','garlic','minced'],[1.5,'tbsp','cider-vinegar','vin'],[1,'tbsp','light-soy','soy'],[80,'ml','honey','honey','runny|']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the main part.',swaps:[{n:'chicken thighs',r:1,u:'g',note:'Cook on medium, about 4 minutes a side.',src:'RecipeTin Eats'}]},
    honey:{must:'It\u2019s the sauce.',swaps:[{n:'maple syrup',r:1,u:'ml',note:'Two cooks confirmed it works.',src:'RecipeTin Eats'}]},
    soy:{must:'It balances the honey.',swaps:[{n:'tamari',r:1,u:'tbsp',note:'Gluten-free.',src:'RecipeTin Eats'}]},
    vin:{must:'It balances the honey.',swaps:[{n:'white vinegar',r:1,u:'tbsp',src:'RecipeTin Eats'}]},
    flour:{skip:'A cook left it out and the sauce still thickened.',swaps:[{n:'cornflour',r:1,u:'g',note:'Gluten-free if it\u2019s maize cornflour. Browns less evenly.',src:'RecipeTin Eats'}]},
    butter:{must:'You need some fat in the pan.',swaps:[{n:'olive oil',r:0.05,u:'tbsp',note:'No dairy.',src:'RecipeTin Eats: 2\u00bd tbsp for 50 g'}]}
  },
  prep:[{t:'Measure the sauce',who:'kid',kid:'Measure the vinegar, soy sauce and honey into a jug.',use:[['vin',1],['soy',1],['honey',1]]}],
  steps:[
    {t:'Slice the chicken',who:'grown',lv:4,why:'a sharp knife and raw chicken',kid:'The grown-up slices each breast into two thin steaks.',
     d:'Slice each breast in half sideways to make thin steaks, and season both sides.',use:[['chicken',1],['sp',1]]},
    {t:'Flour the chicken',who:'both',kid:'Coat the steaks in flour and shake off the extra. Wash your hands after.',
     d:'Coat the steaks in flour and shake off the excess.',use:[['flour',1]]},
    {t:'Cook the chicken',who:'grown',lv:5,why:'hot butter',kid:'The chicken goes golden in the pan.',
     d:'Heat a large frying pan on high and melt most of the butter, keeping a teaspoon back. Cook the chicken 2 to 3 minutes until golden, turn it and cook 1 minute more.',use:[['butter',0.9,'most of it']]},
    {t:'Add the garlic',who:'grown',lv:5,why:'the pan is hot',kid:'In goes the garlic.',
     d:'Turn the heat to medium-high. Push the chicken aside and add the garlic and the last of the butter. Stir briefly once the butter melts.',use:[['garlic',1],['butter',0.1,'the last bit']]},
    {t:'Make the sauce',who:'grown',lv:5,why:'honey burns fast',kid:'Hand over your jug of sauce. It bubbles and thickens fast!',
     d:'Pour in the vinegar, soy sauce and honey. Let it simmer about 1 minute until slightly thick, turning the chicken through it. Add a splash of water if it gets too thick. Take it off the heat straight away and serve with the sauce poured over.',use:[['vin',1],['soy',1],['honey',1]]}
  ],
  notes:'For rice, cooks often double the sauce.'
},
{
  id:'potato-salad',
  title:'Creamy potato salad',
  cuisine:'American',
  meals:['Sides'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/potato-salad/',
  why:'4.99 stars from 143 ratings, read 22 Dec 2026. Around 30 of the 60 comments read were from people who had made it: soaking the hot potatoes in dressing wins over people who don\u2019t like potato salad, and the newest made it for a family Christmas. Three cooks had underdone potatoes after stopping at 4 minutes, so this page spells out to keep testing.',
  fix:'Changed from the original: the boiling step says plainly to keep testing every 30 seconds, because three cooks stopped at 4 minutes and found the potatoes underdone. Other readers pointed out the same.',
  blurb:'Potatoes soaked in a tangy dressing while hot, then tossed with a creamy one, bacon and crunchy vegetables.',
  serves:7,
  each:'a big spoonful each',
  colour:'#a16207',
  allergens:[['egg',['mayo']],['dairy',['sour']]],
  groups:[
    ['Salad',[[1000,'g','floury-potato','pot','such as Agria, peeled, in 2 cm cubes'],[2,'tsp','salt','psalt','for the water'],[250,'g','streaky-bacon','bacon'],[1,'','telegraph-cucumber','cuc','about 15 cm of it, seeds scraped out, finely diced'],[2,'','celery','celery','finely sliced'],[0.5,'','white-onion','onion','very finely chopped']]],
    ['Tangy dressing',[[1,'tbsp','dijon-mustard','dij'],[2,'tbsp','white-wine-vinegar','wvin'],[60,'ml','ev-olive-oil','eoil'],[1,'tbsp','water','wat'],[0.5,'tsp','white-sugar','sug'],[0.5,'','garlic','fgar','grated'],[0.5,'tsp','salt','fsalt'],[0.25,'tsp','black-pepper','fpep']]],
    ['Creamy dressing',[[80,'ml','mayonnaise','mayo'],[80,'ml','sour-cream','sour'],[1,'tbsp','horseradish-cream','horse'],[0.5,'tsp','salt','csalt'],[0.25,'tsp','black-pepper','cpep']]]
  ],
  alt:{
    pot:{must:'It\u2019s the salad. Floury or all-rounder potatoes soak up the dressing best.'},
    mayo:{must:'It\u2019s the creamy base.'},
    sour:{skip:'Less creamy.',swaps:[{n:'yoghurt',r:1,u:'ml',note:'One cook found Greek yoghurt a little watery.',src:'RecipeTin Eats'}]},
    bacon:{skip:'It\u2019s vegetarian without it.'},
    horse:{skip:'Add 2 tsp apple cider vinegar instead.',src:'RecipeTin Eats'},
    wvin:{must:'It\u2019s the tang.',swaps:[{n:'apple cider vinegar',r:1,u:'tbsp',src:'RecipeTin Eats'}]},
    celery:{skip:'Less crunch.',swaps:[{n:'another cucumber, deseeded and finely sliced',src:'RecipeTin Eats'}]},
    onion:{skip:'Milder.',swaps:[{n:'1 large shallot or some red onion',src:'RecipeTin Eats'}]}
  },
  prep:[],
  steps:[
    {t:'Shake the tangy dressing',who:'kid',kid:'Put everything for the tangy dressing in a jar, screw the lid on tight, and shake!',
     d:'Shake the tangy dressing ingredients together in a jar.',use:[['dij',1],['wvin',1],['eoil',1],['wat',1],['sug',1],['fgar',1],['fsalt',1],['fpep',1]]},
    {t:'Boil the potatoes',who:'grown',lv:5,why:'boiling water',kid:'The potatoes cook. Help test them with a knife, with a grown-up.',
     d:'Put the potatoes and salt in a big pot of cold water and bring to a simmer. Start testing at 4 minutes, then keep testing every 30 seconds until a knife goes in with just a little resistance. Drain gently.',use:[['pot',1],['psalt',1]]},
    {t:'Dress them while hot',who:'grown',lv:5,why:'the potatoes are hot',kid:'The hot potatoes soak up the dressing. Then they cool for 2 hours.',
     d:'Tip the hot potatoes into a large bowl, pour over all the tangy dressing and toss gently. Leave about 2 hours to cool and soak it up.',use:[['Tangy dressing (from step 1)']]},
    {t:'Cook the bacon',who:'grown',lv:5,why:'hot fat spits',kid:'The bacon goes crispy.',
     d:'Cook the bacon in two batches, starting in a cold non-stick pan over medium-high heat, until golden. Drain on paper towel, cool and chop small.',use:[['bacon',1]]},
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The cucumber, celery and onion get chopped small.',
     d:'Dice the cucumber, slice the celery and chop the onion very finely.',use:[['cuc',1],['celery',1],['onion',1]]},
    {t:'Mix the creamy dressing',who:'kid',kid:'Stir the mayonnaise, sour cream, horseradish, salt and pepper together.',
     d:'Mix the creamy dressing ingredients together.',use:[['mayo',1],['sour',1],['horse',1],['csalt',1],['cpep',1]]},
    {t:'Toss it all together',who:'kid',kid:'Once the potatoes are cool, gently fold in the creamy dressing, the vegetables and most of the bacon.',
     d:'Add the creamy dressing, the vegetables and most of the bacon to the cooled potatoes and toss gently. Scatter the rest of the bacon on top. Serve at room temperature.',use:[['Creamy dressing (from step 6)'],['Vegetables (from step 5)'],['Bacon (from step 4)']]}
  ],
  ahead:[['The day before','It tastes even better after a few hours or overnight, and keeps 4 to 5 days in the fridge.']],
  notes:'Check the labels on the bacon and horseradish cream: some contain gluten, milk or egg.'
},
{
  id:'garden-salad',
  title:'Garden salad',
  cuisine:'Everyday',
  meals:['Sides'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/garden-salad/',
  why:'4.98 stars from 45 ratings, read 22 Dec 2026. Only about 12 of the 40 comments read were from people who had made it, fewer than the others, but it\u2019s a very simple salad and nobody reported a problem. Three cooks added a pinch of sugar to the dressing, which one said won over picky eaters. Peel the cucumber if it tastes bitter.',
  blurb:'A crisp everyday salad with a simple shake-in-a-jar dressing.',
  serves:4,
  each:'a big handful each',
  colour:'#16a34a',
  allergens:[],
  groups:[
    ['Salad',[[1,'','iceberg-lettuce','lett','small|'],[125,'g','cherry-tomato','ctom'],[1,'','lebanese-cucumber','cuc'],[1,'','carrot','carrot'],[1,'tsp','parsley','herb','or chives, finely chopped (if you like)']]],
    ['Dressing',[[1,'tbsp','cider-vinegar','vin'],[3,'tbsp','ev-olive-oil','oil'],[0.5,'tsp','dijon-mustard','dij'],[0.25,'tsp','salt','salt'],[0.5,'tsp','black-pepper','pep']]]
  ],
  alt:{
    lett:{must:'It\u2019s the salad.',swaps:[{n:'any lettuce or leafy greens',src:'RecipeTin Eats'}]},
    vin:{must:'It\u2019s the tang.',swaps:[{n:'lemon juice',r:1,u:'tbsp',src:'RecipeTin Eats'}]},
    oil:{must:'It\u2019s the dressing.',swaps:[{n:'any neutral oil',r:1,u:'tbsp',src:'RecipeTin Eats'}]},
    ctom:{skip:'Less colour.'},cuc:{skip:'Less crunch.'},carrot:{skip:'Less colour.'},herb:{skip:'Hardly any change.'},dij:{skip:'A thinner dressing.'}
  },
  prep:[],
  steps:[
    {t:'Shake the dressing',who:'kid',kid:'Put the dressing in a jar, lid on tight, and shake. Taste: too sharp, add a little oil.',
     d:'Shake the dressing ingredients in a jar. Taste and adjust: more oil if it\u2019s too tangy, more vinegar for more bite, or a pinch of sugar.',use:[['vin',1],['oil',1],['dij',1],['salt',1],['pep',1]]},
    {t:'Tear the lettuce',who:'kid',kid:'Tear the lettuce into big bite-size pieces.',d:'Tear the lettuce into big bite-size pieces.',use:[['lett',1]]},
    {t:'Cut the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'Grate the carrot (stop before your fingers get close). The grown-up cuts the rest.',
     d:'Halve the tomatoes, slice the cucumber and grate the carrot.',use:[['ctom',1],['cuc',1],['carrot',1],['herb',1]]},
    {t:'Toss',who:'kid',kid:'Pour on the dressing and toss it all together. Eat it straight away!',
     d:'Pour the dressing over everything in a big bowl and toss well. Serve straight away; it isn\u2019t made to sit once dressed.',use:[['Dressing (from step 1)']]}
  ]
}
,
{
  id:'banana-bread',
  title:'Banana bread',
  cuisine:'American',
  meals:['Baking','Snacks'],
  credit:'From Sally\u2019s Baking Addiction (Sally McKenney).',
  link:'https://sallysbakingaddiction.com/best-banana-bread-recipe/',
  why:'4.8 stars from 1,856 reviews, read 22 Dec 2026. Around 15 of the 49 comments read were from people who had baked it: moist, and many call it their best banana bread. Three found it sweet, and one halved the sugar and loved it. Nobody reported a mistake in the recipe; covering the top with foil halfway and using the right tin size stop a raw middle.',
  blurb:'A moist, soft banana loaf. Kids can do nearly all of it.',
  serves:10,
  each:'a thick slice each',
  colour:'#92400e',
  allergens:[['wheat (gluten)',['flour']],['egg',['egg']],['dairy',['butter','yog']]],
  groups:[
    ['Dry',[[250,'g','plain-flour','flour'],[1,'tsp','baking-soda','soda'],[0.25,'tsp','salt','salt'],[0.5,'tsp','ground-cinnamon','cin']]],
    ['Wet',[[113,'g','butter','butter','softened'],[150,'g','brown-sugar','bsug'],[2,'','egg','egg','size 7, at room temperature'],[345,'g','banana','banana','mashed (3 or 4)'],[80,'g','greek-yoghurt','yog','or sour cream'],[1,'tsp','vanilla','van']]],
    ['If you like',[[null,'','chopped walnuts or chocolate chips (about 90 g nuts or 180 g chips for one loaf)','extra']]]
  ],
  alt:{
    banana:{must:'It\u2019s banana bread!'},flour:{must:'It holds it together.'},soda:{must:'It makes it rise.'},egg:{must:'It holds it together.'},
    yog:{skip:'Use something else moist instead.',swaps:[{n:'extra mashed banana or unsweetened apple sauce',r:1,u:'g',src:'Sally\u2019s Baking Addiction'}]},
    bsug:{must:'It needs some sugar.',swaps:[{n:'white sugar',r:1,u:'g',src:'Sally\u2019s Baking Addiction'}]},
    butter:{must:'It needs to be creamed with the sugar.',swaps:[{n:'solid coconut oil',note:'Vegetable oil doesn\u2019t work, because it won\u2019t cream with the sugar.',src:'Sally\u2019s Baking Addiction'}]},
    cin:{skip:'Hardly any change.'},extra:{skip:'It\u2019s optional.'}
  },
  prep:[{t:'Mash the bananas',who:'kid',kid:'Peel the bananas and mash them with a fork. Weigh them on the scales.',use:[['banana',1]]}],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven gets hot',kid:'A grown-up heats the oven. You grease the tin.',
     d:'Heat the oven to 175\u00b0C (about 160\u00b0C fan) with a shelf in the lower third. Grease a loaf tin. Many NZ tins are smaller than the recipe\u2019s 23 x 13 cm, so put any extra batter into a few muffin cases.',use:[]},
    {t:'Whisk the dry mix',who:'kid',kid:'Whisk the flour, baking soda, salt and cinnamon in a bowl.',d:'Whisk the dry ingredients together.',use:[['flour',1],['soda',1],['salt',1],['cin',1]]},
    {t:'Beat the wet mix',who:'kid',kid:'Beat the butter and brown sugar until pale. Crack in the eggs one at a time, then beat in the banana, yoghurt and vanilla.',
     d:'Beat the butter and brown sugar on medium-high for about 3 minutes until pale. Beat in the eggs one at a time, then the banana, yoghurt and vanilla.',use:[['butter',1],['bsug',1],['egg',1],['banana',1],['yog',1],['van',1]]},
    {t:'Fold it together',who:'kid',kid:'Stir the dry mix in gently, only until you can\u2019t see flour. The batter is thick.',
     d:'Add the dry mix and stir only until combined. Don\u2019t overmix. Fold in the nuts or chocolate chips if you\u2019re using them.',use:[['Dry mix (from step 2)'],['extra',1]]},
    {t:'Bake',who:'grown',lv:5,why:'the oven is hot',kid:'A grown-up puts it in. Set a timer for 30 minutes, then the foil goes on top.',
     d:'Spread the batter in the tin and bake for 60 to 65 minutes. Halfway through, lay foil loosely over the top so it doesn\u2019t brown too much. It\u2019s done when a skewer comes out with a few moist crumbs.',use:[]},
    {t:'Cool',who:'kid',kid:'Wait an hour (the hardest part!), then help turn it out.',d:'Cool 1 hour in the tin, then turn out and cool completely before slicing.',use:[]}
  ],
  notes:'Keeps 3 days wrapped, or a week in the fridge.'
},
{
  id:'pancakes',
  title:'Fluffy pancakes',
  cuisine:'American',
  meals:['Breakfast'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/pancake-recipe/',
  why:'4.90 stars from 239 ratings, read 22 Dec 2026. Around 18 of the 42 comments read were from people who had made them: fluffy, quick, and for many their first fluffy pancakes. One cook rated them 2 stars for thick, gummy batter, and other readers asked whether baking soda had gone in by mistake. Nobody reported a mistake in the recipe. The flour in grams is converted from cups.',
  blurb:'Quick, fluffy, no-fail pancakes. About 13 from this amount.',
  serves:4,
  each:'about 3 pancakes each',
  colour:'#d97706',
  allergens:[['wheat (gluten)',['flour']],['egg',['egg']],['dairy',['milk','butter']]],
  groups:[
    ['Batter',[[300,'g','plain-flour','flour','2 cups'],[4,'tsp','baking-powder','bp'],[55,'g','caster-sugar','sugar'],[null,'','salt','salt','a pinch'],[1,'','egg','egg'],[440,'ml','milk','milk'],[1,'tsp','vanilla','van']]],
    ['For the pan',[[4,'tsp','butter','butter']]]
  ],
  alt:{
    flour:{must:'It\u2019s the batter.'},bp:{must:'It makes them fluffy. Baking soda won\u2019t work instead.'},
    milk:{must:'It\u2019s the batter.',swaps:[{n:'almond milk',r:1,u:'ml',note:'Two cooks used it.'}]},
    egg:{skip:'Two cooks went egg-free with a little oil or a flax egg.'},
    sugar:{skip:'Less sweet.'},van:{skip:'Plainer.'}
  },
  prep:[],
  steps:[
    {t:'Whisk the dry mix',who:'kid',kid:'Whisk the flour, baking powder, sugar and salt in a big bowl.',d:'Whisk the dry ingredients in a bowl.',use:[['flour',1],['bp',1],['sugar',1],['salt',1]]},
    {t:'Add the wet',who:'kid',kid:'Crack in the egg, pour in the milk and vanilla, and whisk until smooth. No more than 30 seconds!',
     d:'Add the egg, milk and vanilla and whisk until smooth, no more than 30 seconds.',use:[['egg',1],['milk',1],['van',1]]},
    {t:'Cook',who:'grown',lv:5,why:'the pan is hot',kid:'Watch for bubbles on top. That\u2019s when it\u2019s time to flip!',
     d:'Heat a non-stick pan over medium heat. Melt a little butter and wipe most of it off with paper towel. Pour in about 60 ml of batter and spread it gently. Flip when bubbles appear (about 30 seconds), then cook 30 to 45 seconds more until golden. Add a little more butter every 2 or 3 pancakes, and keep them warm in a low oven.',use:[['butter',1]]}
  ],
  notes:'Cooked pancakes freeze well. The batter doesn\u2019t keep.'
},
{
  id:'anzac-biscuits',
  title:'ANZAC biscuits',
  cuisine:'Kiwi and Aussie',
  meals:['Baking','Snacks'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/anzac-biscuits-golden-oatmeal-cookies/',
  why:'4.91 stars from 289 ratings, read 22 Dec 2026. Around 45 of the 85 comments read were from people who had baked them: easy, and just like they remember. Three found the dough too sticky and fixed it with a little more flour; two found it too crumbly and fixed it with a little more melted butter. Both fixes are in the method here. Grams are converted from cups.',
  fix:'The golden syrup is 4 NZ tablespoons (60 ml), because the source doesn\u2019t say which spoon it uses. The dough check in step 5 covers the difference, as cooks confirmed.',
  blurb:'Golden, chewy-crisp oat biscuits. Kids roll them; a grown-up does the hot syrup.',
  serves:17,
  each:'1 biscuit',
  colour:'#b45309',
  allergens:[['wheat and oats (gluten)',['flour','oats']],['dairy',['butter']]],
  groups:[
    ['Dry',[[150,'g','plain-flour','flour'],[90,'g','rolled-oats','oats'],[80,'g','desiccated-coconut','coco'],[165,'g','caster-sugar','sugar']]],
    ['Wet',[[150,'g','butter','butter'],[4,'tbsp','golden-syrup','syrup'],[1,'tsp','baking-soda','soda']]]
  ],
  alt:{
    syrup:{must:'It\u2019s what makes them ANZACs.',swaps:[{n:'treacle and honey',note:'1 tbsp treacle with 3 tbsp honey for 4 tbsp golden syrup.',src:'RecipeTin Eats'}]},
    soda:{must:'It makes them crisp and golden.'},butter:{must:'It binds the dough.'},oats:{must:'They\u2019re the main part.'},
    coco:{skip:'A cook left it out and they were still good.'},
    sugar:{must:'Less sugar makes them crumbly.',swaps:[{n:'brown sugar',r:1,u:'g',note:'A cook tried it and it worked.'}]}
  },
  prep:[],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven gets hot',kid:'A grown-up heats the oven. You line 2 trays with baking paper.',
     d:'Heat the oven to 180\u00b0C (160\u00b0C fan). Line 2 trays with baking paper.',use:[]},
    {t:'Mix the dry',who:'kid',kid:'Mix the flour, oats, coconut and sugar in a big bowl.',d:'Mix the dry ingredients in a bowl.',use:[['flour',1],['oats',1],['coco',1],['sugar',1]]},
    {t:'Melt the butter and syrup',who:'grown',lv:5,why:'the pot is hot',kid:'The butter and golden syrup melt together.',
     d:'Melt the butter and golden syrup in a saucepan over medium-high heat.',use:[['butter',1],['syrup',1]]},
    {t:'Add the baking soda',who:'grown',why:'very hot foaming syrup',kid:'Watch it foam up! The grown-up does this one.',
     d:'Stir in the baking soda. It foams. Take it off the heat straight away.',use:[['soda',1]]},
    {t:'Mix the dough',who:'both',kid:'Once the grown-up pours it in, stir. Squeeze some in your hand: it should hold together.',
     d:'Pour the hot mixture into the dry mix and stir until just combined. Squeeze a little: it should hold together. Too crumbly: add a little more melted butter. Too sticky: add a little more flour.',use:[['Hot syrup mix (from step 4)']]},
    {t:'Roll the biscuits',who:'kid',kid:'Roll level tablespoons into balls, then squash them flat. Leave space between them.',
     d:'Roll level tablespoons of dough into balls and flatten them. Space them 2.5 cm apart.',use:[]},
    {t:'Bake',who:'grown',lv:5,why:'the oven is hot',kid:'Set a timer. Swap the trays halfway with a grown-up.',
     d:'Bake about 15 minutes until deep golden, swapping the trays halfway. For chewier biscuits, make them thicker and bake about 12 minutes.',use:[]},
    {t:'Cool',who:'kid',kid:'Leave them 5 minutes, then move them to a rack. They go crisp as they cool.',d:'Leave 5 minutes on the trays, then cool on a rack.',use:[]}
  ],
  notes:'They keep crisp about a week in an airtight tin. Re-crisp 5 minutes at 180\u00b0C.'
},
{
  id:'pavlova',
  title:'Pavlova',
  cuisine:'Kiwi and Aussie',
  meals:['Desserts'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/pavlova-recipe/',
  why:'4.97 stars from 228 ratings, read 22 Dec 2026. Around 21 of the 40 comments read were from people who had made it, many after other recipes had failed. Three had syrup weeping underneath, which stops if you beat until there\u2019s no sugar grit; one struggled on a hot, humid day. The video once gave a different oven temperature from the recipe card, and Nagi confirmed the card is right; those are the temperatures here.',
  blurb:'Crisp outside, marshmallow inside, piled with cream and summer fruit. Bake it the night before.',
  serves:11,
  each:'a generous slice each',
  colour:'#db2777',
  allergens:[['egg',['whites']],['dairy',['cream']],['wheat, only if your cornflour is wheaten',['corn']]],
  groups:[
    ['Meringue',[[160,'ml','egg-white','whites','from about 5 eggs, measured, at room temperature'],[270,'g','caster-sugar','csug'],[1,'tbsp','cornflour','corn'],[1,'tsp','white-vinegar','vin','or lemon juice']]],
    ['Cream',[[500,'ml','cream','cream','cold'],[2,'tbsp','caster-sugar','ccsug'],[1,'tsp','vanilla','van']]],
    ['Topping',[[null,'','berries, kiwifruit, mango or passionfruit','fruit'],[null,'','icing-sugar','icing','to dust, if you like']]]
  ],
  alt:{
    whites:{must:'Fresh whites only: Nagi says carton whites don\u2019t work.'},
    csug:{must:'Don\u2019t cut it or swap ordinary sugar: Nagi says it needs the full amount of caster sugar.'},
    vin:{must:'It keeps the meringue stable.',swaps:[{n:'lemon juice',r:1,u:'tsp',src:'RecipeTin Eats'}]},
    corn:{must:'It gives the marshmallow middle. Use maize cornflour for gluten-free.'},
    fruit:{skip:'Cream alone is still lovely.'},icing:{skip:'It\u2019s optional.'}
  },
  prep:[{t:'Draw the circle',who:'kid',kid:'Draw a 20 cm circle on baking paper, then flip it over onto the tray.',use:[]}],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven gets hot',kid:'A grown-up heats the oven.',
     d:'Heat the oven to 180\u00b0C (160\u00b0C fan) with a shelf in the lowest third. Stick the paper to the tray with dabs of meringue later.',use:[]},
    {t:'Separate the eggs',who:'grown',why:'even a speck of yolk stops it whipping',kid:'Watch carefully. Not one drop of yolk!',
     d:'Separate the eggs and measure 160 ml of whites. Five eggs can give anywhere from 100 to 180 ml.',use:[['whites',1]]},
    {t:'Whip to soft peaks',who:'both',kid:'Run the beater on medium-high until the whites go white and fluffy.',
     d:'Beat the whites to soft peaks, about 1\u00bd minutes on medium-high.',use:[['Egg whites (from step 2)']]},
    {t:'Add the sugar slowly',who:'both',kid:'With the beater running, add the sugar one spoonful at a time.',
     d:'With the beater running, add the caster sugar a tablespoon at a time over about 2 minutes.',use:[['csug',1]]},
    {t:'Beat for 10 minutes',who:'kid',kid:'Keep beating! Rub a little between your fingers: it\u2019s ready when there\u2019s no grit.',
     d:'Beat 10 minutes more, until a little rubbed between your fingers has no sugar grit. This stops it weeping syrup.',use:[]},
    {t:'Add cornflour and vinegar',who:'kid',kid:'Sift in the cornflour, add the vinegar, and beat 2 more minutes.',
     d:'Sift in the cornflour, add the vinegar and beat 2 minutes more.',use:[['corn',1],['vin',1]]},
    {t:'Shape it',who:'both',kid:'Pile it in the circle, no taller than 5 cm, with sloping sides.',
     d:'Pile the meringue in the circle, no taller than 5 cm, with sloping sides. On a hot or humid day, swirl the top.',use:[]},
    {t:'Bake low and slow',who:'grown',lv:5,why:'the oven is hot',kid:'Into the oven. No opening the door!',
     d:'Put it on the low shelf and turn the oven down to 110\u00b0C (100\u00b0C fan) straight away. Bake 1\u00bd hours without opening the door.',use:[]},
    {t:'Cool in the oven',who:'kid',kid:'Turn the oven off and leave it inside for at least 3 hours, or overnight. Don\u2019t peek!',
     d:'Turn the oven off and leave the pavlova inside at least 3 hours, or overnight, without moving it.',use:[]}
  ],
  topping:{who:'kid',t:'Just before serving, whip the cream with the sugar and vanilla, spread it on and pile on the fruit.',kid:'Whip the cream, spread it on and decorate with fruit!',use:[['cream',1],['ccsug',1],['van',1],['fruit',1],['icing',1]]},
  ahead:[['The night before','Bake it and leave it in the oven overnight. Keep it airtight in a cool, dry place (in the fridge under paper towel on a hot day). The cream and fruit go on just before serving.']],
  notes:'Best eaten the day it\u2019s made. NZ cream comes in 300 ml bottles, so 500 ml is about 1\u2154 bottles. To lift it off the paper, peel the paper away or slide a knife underneath.'
},
{
  id:'trifle',
  title:'Christmas trifle',
  cuisine:'British',
  meals:['Desserts'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/christmas-trifle/',
  why:'4.87 stars from 68 ratings, read 22 Dec 2026. Around 15 of the 41 comments read were from people who had made it, several for two or three Christmases running. Three said the jelly took longer to set than the page says, so start the day before. The store custard it suggests is an Australian brand that readers say is off the shelves, so this page uses the homemade custard, which cooks called easy.',
  fix:'Changed from the original: homemade custard only, and the timing is set for making it the day before. The page\u2019s total time leaves out about 7 hours of chilling, as three cooks found.',
  blurb:'Cake, ruby cranberry jelly, homemade custard, cream and berries. Make it the day before.',
  serves:12,
  each:'a big scoop each',
  colour:'#9f1239',
  allergens:[['wheat (gluten)',['cake']],['egg',['yolk','cake']],['dairy',['milk','cream','cake']]],
  groups:[
    ['Base',[[450,'g','madeira-cake','cake','or pound cake, in 2 cm cubes'],[80,'ml','orange-juice','juice','or apple juice (or orange liqueur for grown-ups)']]],
    ['Jelly',[[7,'tsp','gelatine-powder','gel','about 21 g'],[1500,'ml','cranberry-juice','cran','sweetened']]],
    ['Custard',[[750,'ml','milk','milk'],[110,'g','caster-sugar','sug'],[1,'tsp','vanilla','van'],[4,'','egg-yolk','yolk'],[65,'g','cornflour','corn']]],
    ['Fruit and cream',[[625,'g','strawberry','straw','halved'],[1,'','raspberry','rasp'],[1,'','blueberry','blue'],[625,'ml','cream','cream'],[3,'tbsp','caster-sugar','csug'],[1.5,'tsp','vanilla','cvan'],[null,'','icing-sugar','icing','to dust']]]
  ],
  alt:{
    gel:{must:'It sets the jelly.'},
    cran:{must:'It\u2019s the jelly.',swaps:[{n:'unsweetened cranberry juice with sugar',note:'Dissolve about 110 g sugar in the hot half.',src:'RecipeTin Eats'},{n:'pomegranate juice',note:'A cook used it and it worked.'}]},
    cake:{must:'It\u2019s the base.',swaps:[{n:'any cake, even leftover Christmas cake',src:'RecipeTin Eats'}]},
    yolk:{must:'They set the custard.'},corn:{must:'It thickens the custard.'},
    rasp:{skip:'Use more strawberries.'},blue:{skip:'Use more strawberries.'},juice:{skip:'The cake is a little drier.'},icing:{skip:'It\u2019s optional.'}
  },
  prep:[{t:'Hull the strawberries',who:'kid',kid:'Pull the green tops off the strawberries.',use:[['straw',1]]}],
  steps:[
    {t:'Warm the milk',who:'grown',lv:5,why:'hot milk',kid:'The milk, sugar and vanilla warm up. Not boiling!',
     d:'Bring the milk, half the sugar and the vanilla to a simmer. Don\u2019t let it boil.',use:[['milk',1],['sug',0.5,'half'],['van',1]]},
    {t:'Whisk the yolks',who:'both',kid:'A grown-up separates the eggs. You whisk the yolks, sugar and cornflour until smooth.',
     d:'Whisk the yolks with the other half of the sugar, then whisk in the cornflour until smooth.',use:[['yolk',1],['sug',0.5,'the other half'],['corn',1]]},
    {t:'Thicken the custard',who:'grown',lv:5,why:'hot custard',kid:'Watch it go thick really fast!',
     d:'Whisk a little hot milk into the yolks, then the rest. Pour it back into the pan and whisk over low heat for about 45 seconds, until thick. Press cling film onto the surface and cool.',use:[['Warm milk (from step 1)'],['Yolk mix (from step 2)']]},
    {t:'Layer the cake',who:'kid',kid:'Cover the bottom of the bowl with cake cubes and sprinkle on the juice.',
     d:'Cover the bottom of a 3.5 litre bowl with cake cubes (you may not need it all) and sprinkle with the juice. Scatter about a third of the strawberries on top if you like.',use:[['cake',1],['juice',1],['straw',1/3,'about a third']]},
    {t:'Make the jelly',who:'grown',lv:5,why:'hot juice',kid:'Sprinkle the gelatine over the cold juice. A grown-up adds the hot juice.',
     d:'Heat half the cranberry juice to a simmer, then turn it off. Put the other half, cold, in a big bowl, sprinkle the gelatine evenly over it and whisk. Add the hot juice and whisk until the gelatine dissolves.',use:[['cran',1],['gel',1]]},
    {t:'First jelly layer',who:'both',kid:'Pour gently down the side of the bowl. Into the fridge!',
     d:'Slowly pour half the jelly down the side of the bowl over the cake. Chill uncovered about 1\u00bd hours, until a strawberry half sits on top without sinking. Leave the rest of the jelly on the bench.',use:[['Half the jelly (from step 5)']]},
    {t:'Custard layer',who:'kid',kid:'Whisk the cool custard smooth, then spread it over the jelly right to the glass.',
     d:'Whisk the cooled custard smooth and spread it over the jelly, sealing it against the glass. Chill about 1 hour until firm.',use:[['Custard (from step 3)']]},
    {t:'Second jelly layer',who:'kid',kid:'Spoon the half-set jelly over the custard and add berries. Back in the fridge!',
     d:'Chill the rest of the jelly about an hour, checking at 30 minutes, until it\u2019s sloppy but spoonable. Spoon it over the custard and scatter on another third of the strawberries and half the raspberries. Chill at least 3 hours, or overnight.',use:[['Rest of the jelly (from step 5)'],['straw',1/3,'another third'],['rasp',0.5,'half']]}
  ],
  topping:{who:'kid',t:'To serve, whip the cream with the sugar and vanilla to soft peaks, spread it on top, pile on the rest of the berries and dust with icing sugar.',kid:'Whip the cream, spread it on, and pile on the berries!',
     use:[['cream',1],['csug',1],['cvan',1],['straw',1/3,'the rest'],['rasp',0.5,'the rest'],['blue',1],['icing',1]]},
  ahead:[['The day before','Make it up to the end of step 8. Nagi says it keeps up to 48 hours before the cream goes on.']],
  notes:'NZ cream comes in 300 ml bottles, so 625 ml is about 2 bottles. Check the cake label for allergens.'
}
);
