/* Everyday recipes, batch b: a fish bake, a chicken tray bake and a stir-fry.
   Same format as recipes-data.js. */
var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'baked-fish-tomato-olive',
  title:'Baked fish with tomatoes and olives',
  cuisine:'Everyday',
  meals:['Dinner'],
  credit:'From Suzy Karadsheh (The Mediterranean Dish).',
  link:'https://www.themediterraneandish.com/baked-white-fish-recipe/',
  why:'4.87 stars from 307 ratings, read 28 Dec 2026. We read about 95 comments; about 55 were from people who had made it. Cooks call it quick, easy and good enough for guests, and many make it again and again with all sorts of fish: cod, snapper, haddock, basa, even catfish. One cook said it turned two people who don\u2019t eat fish into fish eaters. Nobody found a mistake in the recipe. Two were let down: one found it a bit plain, and one found the garlic still raw and bitter after 20 minutes. Thick fish can need the full time.',
  fix:'We doubled the tomatoes and onion so there are plenty of vegetables: one cook doubles the whole topping, and another makes three times the tomato and onion mix. The olives, oil, garlic and herbs stay as written. NZ fillets are often thin, so we added a tip from Maria, who softened the topping in a pan first and baked thin fillets for 15 minutes. It also takes the raw edge off the garlic. Converted by us: 1\u00bd lb of fish is about 700 g, 3 oz of olives is 85 g, and 425\u00b0F is 220\u00b0C.',
  blurb:'White fish under a pile of juicy tomatoes, olives, garlic and herbs. One dish, ten minutes of chopping, and the oven does the rest.',
  serves:6,
  each:'a piece of fish and a big spoonful of topping each',
  colour:'#0e7490',
  allergens:[['fish',['fish']]],
  groups:[
    ['Fish',[[700,'g','white-fish','fish','thick pieces if you can, thawed if frozen'],[null,'','salt','salt'],[null,'','black-pepper','pep'],[null,'','ev-olive-oil','doil','for the baking dish'],[1,'','lemon','lemon']]],
    ['Topping',[[450,'g','cherry-tomato','tom','halved'],[1,'','red-onion','onion','small|finely chopped'],[85,'g','kalamata-olive','olive','halved, or use half green olives'],[4,'','garlic','garlic','finely chopped'],[1,'tbsp','thyme','thyme','leaves only'],[2,'tsp','dried-oregano','oreg'],[3,'tbsp','ev-olive-oil','oil']]],
    ['To serve',[[null,'','brown-rice','rice','cooked, or couscous']]]
  ],
  alt:{
    fish:{must:'It\u2019s the main part.',swaps:[{n:'salmon',r:1,u:'g',note:'It works, but the taste is stronger.',src:'The Mediterranean Dish'}]},
    tom:{must:'The tomatoes make the sauce.'},
    olive:{skip:'Less salty. Add a few more tomatoes instead.',swaps:[{n:'capers',note:'Several cooks used these. They are salty, so start with a spoonful.',src:'Cooks\u2019 comments, The Mediterranean Dish'}]},
    thyme:{skip:'The oregano still gives plenty of flavour.'},
    oreg:{must:'It\u2019s the main herb.'},
    garlic:{skip:'A milder topping.'},
    onion:{skip:'A softer, sweeter topping.'},
    lemon:{must:'It wakes up the fish.'},
    rice:{skip:'Crusty bread or potatoes soak up the juices too.'}
  },
  prep:[
    {t:'Get the herbs and tomatoes ready',who:'kid',kid:'Wash the tomatoes. Slide the thyme leaves off their stalks and measure the oregano.',use:[['tom',1],['thyme',1],['oreg',1]]},
    {t:'Check the olives',who:'kid',kid:'Feel each olive to be sure there\u2019s no stone hiding inside.',use:[['olive',1]]}
  ],
  steps:[
    {t:'Heat the oven and start the rice',who:'grown',lv:5,why:'a hot oven and boiling water',kid:'The oven warms up and the rice goes on. Brown rice is slow, so it gets a head start.',
     d:'Heat the oven to 220\u00b0C bake (200\u00b0C fan bake). Start the rice now, following the packet, since brown rice takes longer than the fish.',use:[['rice',null,'as much as you need']]},
    {t:'Chop the topping',who:'grown',lv:4,why:'a sharp knife',kid:'The tomatoes and olives get cut in half. The onion and garlic get chopped very small.',
     d:'Halve the tomatoes and olives. Finely chop the onion and garlic. Small bits of garlic cook through better.',use:[['The tomatoes, olives, onion and garlic']]},
    {t:'Mix the topping',who:'kid',kid:'Put the tomatoes, onion, olives, garlic, thyme and oregano in a bowl. Pour in the oil and stir.',
     d:'Mix the tomatoes, onion, olives, garlic, thyme, oregano and olive oil in a bowl. The olives are salty, so it needs little or no extra salt.',use:[['tom',1],['onion',1],['olive',1],['garlic',1],['thyme',1],['oreg',1],['oil',1]]},
    {t:'Get the fish ready',who:'both',kid:'Brush the dish with oil. Pat the fish dry and squeeze half the lemon over. Wash your hands after.',
     d:'Brush a large baking dish (about 24 x 33 cm) with a little olive oil. Pat the fish dry with paper towels and feel for bones. Season both sides lightly with salt and pepper, lay it in the dish in one layer and squeeze half the lemon over it.',use:[['doil',null,'a little'],['fish',1],['salt',null,'a little'],['pep',null,'a little'],['lemon',0.5,'half']]},
    {t:'Pile on the topping and bake',who:'grown',lv:5,why:'a hot oven',kid:'Spoon the topping all over the fish. Then a grown-up slides it into the oven.',
     d:'Spoon the topping over the fish and bake for 15 to 20 minutes. If your fillets are thinner than about 2 cm, first soften the topping in a frying pan over medium heat for a few minutes, then spoon it over and check the fish from 10 minutes. It\u2019s ready when the thickest part is white all the way through and flakes easily with a fork.',use:[['The topping (from step 3)'],['The fish (from step 4)']]}
  ],
  topping:{who:'kid',t:'Serve on the rice with all the juices, and lemon wedges to squeeze over.',kid:'Put a lemon wedge on each plate.',use:[['lemon',0.5,'the other half, in wedges']]},
  ahead:[['The topping','Mix it earlier in the day and keep it in the fridge. Put it on the fish just before baking.'],['Leftovers','Chill them within 2 hours. The authors say fish is best cooked just before you eat, since it can lose its texture when you reheat it.']],
  notes:'Any firm white fish works, so buy what\u2019s fresh and well priced. A big green salad or some steamed greens finish it off.'
},
{
  id:'greek-chicken-tray-bake',
  title:'Greek-style chicken and vegetable tray bake',
  cuisine:'Everyday',
  meals:['Dinner'],
  credit:'From Lisa Bryan (Downshiftology).',
  link:'https://downshiftology.com/recipes/greek-sheet-pan-chicken/',
  why:'4.96 stars from 856 ratings, read 28 Dec 2026. We read about 190 comments over four pages; about 150 were from people who had made it. Cooks make it weekly, serve it to guests and pack the leftovers for lunch, and they love the lemony juices over rice or mash. Children and teenagers eat it happily. The few grumbles agree with each other: chicken breast dries out if it cooks as long as thighs, the tomatoes and courgette can go too soft, and two cooks wanted more flavour in the chicken. One person gave it 1 star for too much juice.',
  fix:'We use thigh fillets with no skin or bone. Boneless ones cook faster, so the vegetables get a 15 minute head start: two cooks did exactly this and were delighted, and the author gives similar advice. We add the tomatoes near the end, as three cooks advise, and cut the courgette thick, as the author suggests, so they don\u2019t go mushy. Converted by us: 6 thighs without bones is about 700 g, 1 pint of tomatoes about 300 g, \u00bd cup of olives about 75 g, \u00bc cup of feta about 35 g, \u00bd cup of oil 120 ml, 1 tsp of coarse US salt about \u00be tsp of ours, and 425\u00b0F is 220\u00b0C.',
  blurb:'Lemon and oregano chicken roasted with courgette, capsicum and tomatoes, then finished with olives and feta. Everything cooks on one tray.',
  serves:6,
  each:'1 piece of chicken and a pile of vegetables each',
  colour:'#a16207',
  allergens:[['dairy',['feta']]],
  groups:[
    ['Marinade',[[120,'ml','olive-oil','oil'],[3,'tbsp','lemon-juice','lem','about 1 lemon'],[4,'','garlic','garlic','finely chopped'],[2,'tsp','dried-oregano','oreg'],[1,'tsp','dried-thyme','thyme'],[1,'tsp','dijon-mustard','must'],[0.75,'tsp','salt','salt'],[0.5,'tsp','black-pepper','pep']]],
    ['Tray',[[700,'g','chicken-thigh','chicken','about 6'],[1,'','courgette','courg','medium|halved lengthways and thickly sliced'],[1,'','capsicum','cap','yellow or red|in 2.5 cm pieces'],[0.5,'','red-onion','onion','large|in thin wedges'],[300,'g','cherry-tomato','tom']]],
    ['To finish',[[75,'g','kalamata-olive','olive'],[35,'g','feta','feta','crumbled'],[2,'tbsp','parsley','pars','finely chopped']]],
    ['To serve',[[null,'','brown-rice','rice','cooked']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the main part.',swaps:[{n:'chicken breast',r:1,u:'g',note:'Dries out more easily, so start checking it after 20 minutes in the oven.',src:'Downshiftology'}]},
    lem:{must:'The lemon is the flavour.',swaps:[{n:'orange juice',r:1,u:'tbsp',note:'Sweeter, and it works well for cooks who aren\u2019t keen on lemon.',src:'Cooks\u2019 comments, Downshiftology'}]},
    oreg:{must:'The oregano is the flavour.'},
    thyme:{skip:'One cook found the thyme strong, so it\u2019s fine without.'},
    must:{skip:'A little less tang.'},
    courg:{skip:'Use more of the other vegetables.',swaps:[{n:'cauliflower florets',note:'Several cooks swapped to these.',src:'Cooks\u2019 comments, Downshiftology'}]},
    cap:{skip:'Use more of the other vegetables.'},
    olive:{skip:'Less salty. Plenty of cooks leave them out.',swaps:[{n:'artichoke hearts',r:1,u:'g',src:'Cooks\u2019 comments, Downshiftology'}]},
    feta:{skip:'No dairy, and still full of flavour.'},
    pars:{skip:'A little less fresh on top.'},
    rice:{skip:'Potatoes, couscous or bread soak up the juices too.'}
  },
  prep:[
    {t:'Make the marinade',who:'kid',kid:'Squeeze the lemon. Whisk the juice with the oil, oregano, thyme, mustard, salt and pepper in a jug.',use:[['lem',1],['oil',1],['oreg',1],['thyme',1],['must',1],['salt',1],['pep',1]]},
    {t:'Wash the vegetables',who:'kid',kid:'Wash the courgette, capsicum and tomatoes. Crumble the feta into a small bowl.',use:[['courg',1],['cap',1],['tom',1],['feta',1]]}
  ],
  steps:[
    {t:'Heat the oven and start the rice',who:'grown',lv:5,why:'a hot oven and boiling water',kid:'The oven warms up and the rice goes on.',
     d:'Heat the oven to 220\u00b0C bake (200\u00b0C fan bake). Start the rice, following the packet.',use:[['rice',null,'as much as you need']]},
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The vegetables get cut into big chunks. The garlic gets chopped small and goes in the marinade.',
     d:'Halve the courgette lengthways and cut it into slices about 2 cm thick. Cut the capsicum into 2.5 cm pieces and the onion into thin wedges. Finely chop the garlic and stir it into the marinade.',use:[['The courgette, capsicum and onion'],['garlic',1]]},
    {t:'Marinate the chicken',who:'both',kid:'A grown-up puts the chicken in a bowl. Pour in most of the marinade, but save some! Wash your hands after.',
     d:'Pour a third of the marinade into a cup for the vegetables. Toss the chicken in the rest and leave it for 15 minutes while the vegetables start. For more flavour, leave it in the fridge for a few hours or overnight.',use:[['chicken',1],['oil',2/3,'in the marinade'],['lem',2/3,'in the marinade'],['oreg',2/3,'in the marinade'],['thyme',2/3,'in the marinade'],['must',2/3,'in the marinade'],['salt',2/3,'in the marinade'],['pep',2/3,'in the marinade']]},
    {t:'Roast the vegetables',who:'grown',lv:5,why:'a hot oven',kid:'Toss the courgette, capsicum and onion with the saved marinade on the tray. They go in the oven first.',
     d:'On a very large oven tray, toss the courgette, capsicum and onion with the saved marinade. Spread them out in one layer and roast for 15 minutes.',use:[['courg',1],['cap',1],['onion',1],['oil',1/3,'in the marinade'],['lem',1/3,'in the marinade'],['oreg',1/3,'in the marinade'],['thyme',1/3,'in the marinade'],['must',1/3,'in the marinade'],['salt',1/3,'in the marinade'],['pep',1/3,'in the marinade']]},
    {t:'Add the chicken',who:'grown',lv:5,why:'a hot tray and raw chicken',kid:'The chicken goes in between the vegetables. Back in the oven for 15 minutes.',
     d:'Take the tray out, nestle the chicken in among the vegetables and roast for another 15 minutes.',use:[['The chicken (from step 3)']]},
    {t:'Add the tomatoes, olives and feta',who:'grown',lv:5,why:'a hot tray',kid:'Hand over the tomatoes, olives and feta to scatter on top. Set a timer for 10 minutes.',
     d:'Scatter over the tomatoes, olives and feta. Roast for 10 to 15 minutes more, until the chicken is cooked right through: the juices run clear and the middle of the thickest piece is 75\u00b0C.',use:[['tom',1],['olive',1],['feta',1]]}
  ],
  topping:{who:'kid',t:'Sprinkle with parsley and serve on the rice, with the lemony juices spooned over.',kid:'Sprinkle the parsley on top.',use:[['pars',1]]},
  ahead:[['The day before','Marinate the chicken and chop the vegetables, and keep them apart in the fridge.'],['Leftovers','Chill them within 2 hours. They keep 3 to 4 days in the fridge, or 3 months in the freezer. Lots of cooks take them for lunch.']],
  notes:'Juice on the tray is normal, and it\u2019s the best bit. Many cooks double the vegetables: use two trays so they roast instead of steaming, swap the trays over halfway, and allow a little longer.'
},
{
  id:'rainbow-chicken-stir-fry',
  title:'Rainbow chicken stir-fry',
  cuisine:'Everyday',
  meals:['Dinner'],
  credit:'From RecipeTin Eats (Nagi Maehashi).',
  link:'https://www.recipetineats.com/%f0%9f%8c%88-rainbow-chicken-stir-fry-%f0%9f%8c%88/',
  why:'5 stars from 45 ratings, read 28 Dec 2026. We read about 100 comments over five pages. Most were kind messages to the cook about something else; about 20 were from people who had made it. Families call it quick, easy and as good as a restaurant one, and children ate it up. Most cooks used whatever vegetables they had, and one put in eleven kinds. Nobody reported a mistake. Two cooks who added extra vegetables made more sauce to match, and one of them felt it still needed a little something. Another stirred in fresh ginger and loved it.',
  fix:'Nothing changed. We serve it with brown rice. Converted by us from cups: about 100 g of sugar snap peas, 110 g each of cashews and edamame beans, 120 g of red cabbage and 250 ml of water.',
  blurb:'Red, yellow, green and purple vegetables with juicy chicken and crunchy cashews, all in a glossy sauce. It cooks in about 8 minutes.',
  serves:5,
  each:'a big bowl each, with rice',
  colour:'#9f1239',
  allergens:[['soy',['soy','edam','oys']],['wheat (gluten) (in most soy sauce, oyster sauce and Shaoxing wine)',['soy','oys','wine1','wine2']],['shellfish (oyster sauce)',['oys']],['tree nuts (cashews)',['cashew']],['sesame',['ses']],['wheat, only if your cornflour is wheaten',['corn']]],
  groups:[
    ['Sauce',[[4,'tsp','cornflour','corn'],[250,'ml','water','water'],[1,'tbsp','oyster-sauce','oys'],[2,'tbsp','shaoxing-wine','wine1'],[2,'tbsp','light-soy','soy'],[null,'','white-pepper','pep1','a pinch']]],
    ['Chicken',[[350,'g','chicken-thigh','chicken','in 1 cm strips'],[1,'tbsp','shaoxing-wine','wine2'],[null,'','white-pepper','pep2','a pinch']]],
    ['Stir-fry',[[2,'tbsp','vegetable-oil','oil'],[4,'','garlic','garlic','finely chopped'],[3,'','spring-onion','spring','in 4 cm lengths'],[100,'g','sugar-snap-pea','snap','strings pulled off'],[1,'','capsicum','cap','in 1 cm strips (half red and half yellow looks great)'],[3,'','baby-bok-choy','bok','leaves and stems separated'],[110,'g','cashew','cashew','roasted, unsalted'],[110,'g','edamame','edam'],[120,'g','red-cabbage','cab','in short 1 cm strips'],[2,'tbsp','sesame-oil','ses','toasted']]],
    ['To serve',[[null,'','brown-rice','rice','cooked']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the main part.',swaps:[{n:'chicken breast',r:1,u:'g',note:'Less juicy, so slice it thinly and don\u2019t overcook it.',src:'RecipeTin Eats'}]},
    corn:{must:'It thickens the sauce.'},
    oys:{must:'It gives the sauce its depth.',swaps:[{n:'vegetarian oyster sauce',r:1,u:'tbsp',note:'No shellfish.',contains:['soy'],src:'RecipeTin Eats'}]},
    wine1:{swaps:[{n:'mirin or dry sherry',r:1,u:'tbsp',src:'RecipeTin Eats'},{n:'reduced-salt chicken stock',note:'No alcohol: leave out the wine and use stock in place of the water in the sauce.',src:'RecipeTin Eats'}]},
    wine2:{swaps:[{n:'mirin or dry sherry',r:1,u:'tbsp',src:'RecipeTin Eats'},{n:'light soy sauce',r:1,u:'tbsp',note:'No alcohol, but saltier.',contains:['soy','wheat (gluten)'],src:'RecipeTin Eats'}]},
    soy:{must:'It seasons the whole dish.',swaps:[{n:'tamari',r:1,u:'tbsp',note:'Check the label if you need it gluten-free. The sauce goes a little darker.',contains:['soy'],src:'RecipeTin Eats'}]},
    snap:{skip:'Use more of another vegetable.',swaps:[{n:'snow peas or broccoli',r:1,u:'g',note:'Cut broccoli small so it cooks in time.',src:'RecipeTin Eats'}]},
    cap:{skip:'Use more of another vegetable.'},
    bok:{skip:'Use more of another vegetable.'},
    edam:{skip:'Less of the bright green.',swaps:[{n:'frozen peas',r:1,u:'g',note:'One cook used peas and it worked well.',src:'Cooks\u2019 comments, RecipeTin Eats'}]},
    cab:{skip:'No purple in the rainbow.',swaps:[{n:'green cabbage, spinach or kale',r:1,u:'g',src:'RecipeTin Eats'}]},
    cashew:{skip:'No nuts, and less crunch.',swaps:[{n:'roasted almonds',r:1,u:'g',contains:['tree nuts (almonds)'],src:'RecipeTin Eats'}]},
    ses:{skip:'Less nutty at the end.'},
    rice:{skip:'Noodles work too.'}
  },
  prep:[
    {t:'Mix the sauce',who:'kid',kid:'Stir the cornflour and water in a jug until there are no lumps. Then stir in the oyster sauce, 2 tablespoons of the wine, the soy sauce and a pinch of pepper.',use:[['corn',1],['water',1],['oys',1],['wine1',1],['soy',1],['pep1',null,'a pinch']]},
    {t:'Get the greens ready',who:'kid',kid:'Snap the ends off the peas and pull away the strings. Pull the bok choy leaves apart and wash them well.',use:[['snap',1],['bok',1]]}
  ],
  steps:[
    {t:'Start the rice',who:'grown',lv:5,why:'boiling water',kid:'The rice goes on first, because brown rice is slow.',
     d:'Start the brown rice, following the packet. Get everything chopped while it cooks, since the stir-fry itself takes about 8 minutes.',use:[['rice',null,'as much as you need']]},
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'Lay the chopped vegetables out in a rainbow, in the order they go in the pan.',
     d:'Finely chop the garlic. Cut the spring onions into 4 cm lengths and keep the white and green parts apart. Slice the capsicum and cabbage into 1 cm strips. Cut the bok choy leaves from the stems, and slice any thick stems lengthways.',use:[['The garlic, spring onions, capsicum, cabbage and bok choy']]},
    {t:'Slice the chicken',who:'grown',lv:4,why:'a sharp knife and raw chicken',kid:'The chicken gets cut into strips and mixed with a spoonful of wine.',
     d:'On a separate board, cut the chicken into 1 cm strips. Mix it with the last tablespoon of wine and a pinch of white pepper. Wash your hands, the board and the knife with hot soapy water.',use:[['chicken',1],['wine2',1],['pep2',null,'a pinch']]},
    {t:'Cook the chicken',who:'grown',lv:5,why:'very hot oil',kid:'Sizzle! The chicken goes in first.',
     d:'Heat the vegetable oil in a very large frying pan (about 30 cm) over high heat. Stir-fry the chicken for about 2 minutes, until it\u2019s mostly cooked. Add the garlic and the white parts of the spring onion and cook for 1 minute. In a smaller pan or wok, cook in batches so it sizzles instead of stewing.',use:[['oil',1],['The chicken (from step 3)'],['garlic',1],['spring',0.5,'the white parts']]},
    {t:'Add the crunchy vegetables',who:'grown',lv:5,why:'a very hot pan',kid:'Pass over the crunchy ones: capsicum, peas, bok choy stems, edamame beans and cashews.',
     d:'Add the capsicum, sugar snap peas, bok choy stems, cashews and edamame beans. Stir-fry for 1 minute.',use:[['cap',1],['snap',1],['bok',0.5,'the stems'],['cashew',1],['edam',1]]},
    {t:'Add the leafy ones',who:'grown',lv:5,why:'a very hot pan',kid:'In go the leaves, the purple cabbage and the green onion tops.',
     d:'Add the bok choy leaves, cabbage and green parts of the spring onion. Toss for about 30 seconds, until they just start to wilt.',use:[['bok',0.5,'the leaves'],['cab',1],['spring',0.5,'the green parts']]},
    {t:'Pour in the sauce',who:'grown',lv:5,why:'hot bubbling sauce',kid:'Give your sauce one more stir, then hand it over. Watch it turn shiny!',
     d:'Stir the sauce again, because the cornflour sinks, and pour it in. Simmer for about 1 minute, stirring, until it\u2019s glossy and thick. Cut open the thickest piece of chicken: it should be white all the way through with no pink. Take the pan off the heat and toss the sesame oil through.',use:[['The sauce (from the prep)'],['corn',1,'in the sauce'],['water',1,'in the sauce'],['oys',1,'in the sauce'],['wine1',1,'in the sauce'],['soy',1,'in the sauce'],['pep1',null,'in the sauce'],['ses',1]]}
  ],
  topping:{who:'kid',t:'Serve straight away, spooned over the rice.',kid:'Scoop some rice into each bowl and count the colours.',use:[['The rice (from step 1)']]},
  ahead:[['Earlier in the day','Chop the vegetables and mix the sauce, and keep them in the fridge. Stir the sauce well before you use it.'],['Leftovers','Chill them within 2 hours and eat within 3 days. The sauce gets thinner. It doesn\u2019t freeze well.']],
  notes:'Swap in whatever vegetables you have: about 5 cups of firm ones like carrot, courgette or broccoli, or 7 to 8 cups if they are mostly leafy. Hard ones go in first. If you add lots more, make a little more sauce. For children under 5, chop the cashews finely or leave them out, since whole nuts can cause choking.'
}
);
window.RECIPES=RECIPES;
