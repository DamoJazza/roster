var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'chicken-tinga',
  title:'Chicken tinga (tinga de pollo)',
  cuisine:'Mexican',
  meals:['Dinner','Lunch'],
  credit:'From Mexico in My Kitchen (Mely Mart\u00ednez).',
  link:'https://www.mexicoinmykitchen.com/chicken-tinga-recipe/',
  why:'4.94 stars from 61 ratings, read 22 Dec 2026. Mely is a Mexican home cook who writes about the food Mely grew up with. We read all 42 comments; about 17 were from people who had cooked it. They found it quick and full of flavour, and used it for tacos, tostadas, enchiladas and empanadas; a cook from Puebla said it tasted close to home. Nobody reported a mistake in the recipe. The only complaint was heat: a few found two chipotles too hot, and one cook who used a single chipotle said it suited the grown-ups but was still hot for a child.',
  fix:'We start with 1 chipotle, as Mely tells first-timers in the comments; add the second to taste. The canned tomato option is Mely\u2019s own, from a reply to a reader. Cups are converted to grams by us (about 180 g for a cup of diced tomato, 140 g for a cup of shredded chicken).',
  blurb:'Shredded chicken in a smoky tomato and chipotle sauce. Pile it into tortillas or onto tostadas.',
  serves:6,
  each:'about \u00bd cup of filling each',
  colour:'#c2410c',
  allergens:[['wheat (gluten)',['tort']]],
  groups:[
    ['Tinga',[[2,'tbsp','vegetable-oil','oil'],[1,'','white-onion','onion','medium|sliced'],[2,'','garlic','garlic','large|finely chopped'],[540,'g','tomato','tom','cut in small cubes (about 4 medium)'],[2,'tbsp','parsley','parsley','flat-leaf, chopped, plus a little extra to serve'],[2,'','chipotle-adobo','chip','chopped (start with 1)'],[420,'g','cooked-chicken','chicken','shredded (about 3 cups)'],[null,'','salt','salt','to taste'],[null,'','black-pepper','pep','to taste']]],
    ['To serve',[[null,'','flour-tortilla','tort','or tostadas, or rice'],[null,'','red-onion','ronion','thinly sliced, if you like']]]
  ],
  alt:{
    chip:{must:'It gives tinga its smoky heat.',swaps:[{n:'dried guajillo chillies, or a little dried ancho with chile de \u00e1rbol',note:'Mely\u2019s own suggestion in the comments, with no amounts. You lose the smoky taste, and these are just as hard to find in NZ.',src:'Mexico in My Kitchen (Mely Mart\u00ednez)'}]},
    tom:{must:'The sauce is built on them.',swaps:[{n:'canned diced tomatoes',r:0.74,u:'g',note:'One 400 g can for the fresh tomatoes.',src:'Mexico in My Kitchen (Mely Mart\u00ednez), in the comments'}]},
    chicken:{must:'It\u2019s the heart of the dish.'},
    onion:{must:'It gives the sauce its base.'},
    parsley:{skip:'A little less fresh. Mely says coriander is fine too.'},
    tort:{skip:'Serve it with rice and a salad instead, as Mely suggests.'},
    ronion:{skip:'No crunch on top.'},
    salt:{skip:'Taste first: the adobo sauce is already salty.'},pep:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Shred the chicken',who:'kid',kid:'Pull the cooked chicken into thin shreds with two forks or clean hands.',use:[['chicken',1]]},
    {t:'Wash the tomatoes and parsley',who:'kid',kid:'Wash the tomatoes and parsley, then pull the parsley leaves off the stalks.',use:[['tom',1],['parsley',1]]}
  ],
  steps:[
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The onion gets sliced and the tomatoes get cubed.',
     d:'Slice the onion, finely chop the garlic, cut the tomatoes into small cubes and chop the parsley. Chop the chipotle on its own board, and wash your hands after touching it.',use:[]},
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The onion sizzles until soft, then the garlic goes in.',
     d:'Heat the oil in a large frying pan over medium heat. Cook the onion for about 3 minutes, then add the garlic and cook about 2 minutes more, until it smells good.',use:[['oil',1],['onion',1],['garlic',1]]},
    {t:'Cook the tomatoes',who:'grown',lv:5,why:'the pan is hot',kid:'The tomatoes cook down until they\u2019re juicy.',
     d:'Stir in the tomatoes and parsley. Turn the heat down and cook for 6 to 7 minutes, until the tomatoes have let out their juice. If they aren\u2019t juicy, add a couple of tablespoons of water.',use:[['tom',1],['parsley',1]]},
    {t:'Add the chicken and chipotle',who:'grown',lv:5,why:'the pan is hot',kid:'In goes the chicken. Taste it with a grown-up: does it need salt?',
     d:'Add the chicken and the chopped chipotle. Simmer for about 8 minutes so the flavours come together. Taste, then season with salt and pepper. Cook a little longer if you like it drier. Add the second chipotle only if you want more heat.',use:[['chicken',1],['chip',1],['salt',1],['pep',1]]}
  ],
  topping:{who:'kid',t:'Pile it into warm tortillas or onto tostadas, with red onion and a little parsley.',kid:'Fill your tortilla and add the onion and parsley.',use:[['tort',1],['ronion',1],['Extra parsley']]},
  ahead:[['Freezing','Leftovers freeze for about a month, Mely says.'],['Leftover chicken','A good use for the Sunday roast.']],
  notes:'Chipotle peppers in adobo come in small cans. Leftover peppers keep in a jar in the fridge, or freeze them.'
},
{
  id:'jamaican-curry-chicken',
  title:'Jamaican curry chicken',
  cuisine:'Jamaican',
  meals:['Dinner'],
  credit:'From Jamaican Foods and Recipes (Lesa).',
  link:'https://jamaicanfoodsandrecipes.com/jamaican-curry-chicken-recipe/',
  why:'4.97 stars from 152 ratings, read 22 Dec 2026. Lesa writes about Jamaican home cooking from Jamaica. We read about 130 of the 238 comments; around 85 were from people who had cooked it. Most say it\u2019s easy, family-pleasing and tastes like the real thing, and many make it often. Problems: the method doesn\u2019t give an amount of water, and a few cooks ended up with thin gravy; three fixed it by simmering longer with the lid off. One found it salty (chicken seasonings vary), and two found it too hot.',
  fix:'If the gravy is thin, simmer it with the lid off at the end, as three cooks did with success. We leave out washing the chicken in lime or vinegar, which NZ food safety advice (MPI) says spreads germs; we pat it dry instead. We suggest lifting out the whole chilli before serving, so nobody bites it.',
  blurb:'Chicken simmered with toasted Jamaican curry, thyme and allspice until it makes its own gravy. Serve with rice.',
  serves:3,
  each:'a good bowl each, with rice',
  colour:'#ca8a04',
  allergens:[['wheat (gluten) or soy, in some chicken seasonings: check the label',['seas']]],
  groups:[
    ['Chicken and marinade',[[1130,'g','chicken-pieces','chicken','skin off, chopped small'],[4.5,'tsp','jamaican-curry-powder','curry'],[2,'tsp','chicken-seasoning','seas'],[0.5,'tsp','salt','salt'],[1,'tsp','ginger','ginger','grated'],[5,'','whole-allspice','pim'],[3,'','garlic','garlic','chopped'],[1,'','brown-onion','onion','small|chopped']]],
    ['In the pot',[[3,'tbsp','vegetable-oil','oil','or coconut oil'],[1,'','carrot','carrot','medium|chopped'],[1,'','potato','potato','small|chopped'],[1,'','scotch-bonnet','bonnet','whole'],[1,'','spring-onion','scal','chopped'],[3,'','thyme','thyme']]]
  ],
  alt:{
    curry:{must:'It\u2019s the dish.',swaps:[{n:'ordinary curry powder with a pinch of ground allspice',note:'Close, not the same. This was Charla\u2019s advice to a cook who couldn\u2019t get Jamaican curry powder.',src:'That Girl Cooks Healthy (Charla), in the comments'}]},
    pim:{skip:'A little less warm.',swaps:[{n:'ground allspice',r:0.05,u:'tsp',note:'About \u00bc tsp for the 5 berries.',src:'Jamaican Foods and Recipes (Lesa), in the comments'}]},
    chicken:{must:'It\u2019s the heart of the dish.',swaps:[{n:'boneless chicken thighs or breast',r:1,u:'g',note:'Lesa says boneless works; bones give more flavour.',src:'Jamaican Foods and Recipes (Lesa)'}]},
    bonnet:{skip:'Milder, which suits kids. The curry still has plenty of flavour.'},
    seas:{skip:'A little less savoury. Taste and add salt.'},
    carrot:{skip:'Less colour and sweetness.'},
    potato:{skip:'The potato helps thicken the gravy, so simmer a little longer.'},
    scal:{skip:'Hardly any change.'},thyme:{skip:'A little less fragrant.'},ginger:{skip:'A little less warmth.'},
    oil:{must:'You need it to toast the curry.'},onion:{must:'It gives the gravy its base.'},garlic:{must:'It\u2019s part of the base.'}
  },
  prep:[
    {t:'Measure the spices',who:'kid',kid:'Measure the curry powder, chicken seasoning and salt into little bowls, and count out 5 allspice berries.',use:[['curry',1],['seas',1],['salt',1],['pim',1]]},
    {t:'Wash the vegetables',who:'kid',kid:'Wash the carrot, potato, spring onion and thyme.',use:[['carrot',1],['potato',1],['scal',1],['thyme',1]]}
  ],
  steps:[
    {t:'Get the chicken ready',who:'grown',why:'raw chicken and a heavy knife through bone',kid:'A grown-up takes the skin off and chops the chicken small.',
     d:'Take the skin off the chicken, pat it dry with paper towels and chop it into small pieces. Chop the onion, garlic, carrot, potato and spring onion, and grate the ginger.',use:[['chicken',1]]},
    {t:'Season the chicken',who:'grown',lv:3,why:'raw chicken',kid:'The chicken gets rubbed with curry and spices. Wash your hands after!',
     d:'In a bowl, mix the chicken with {1:tsp} of the curry powder, the chicken seasoning, salt, ginger, allspice berries, garlic and half the onion. Leave it in the fridge to marinate for 30 minutes or longer if you have time (you can skip this).',use:[['chicken',0,'from step 1'],['curry',2/9],['seas',1],['salt',1],['ginger',1],['pim',1],['garlic',1],['onion',0.5]]},
    {t:'Toast the curry',who:'grown',lv:5,why:'hot oil',kid:'The curry powder sizzles in the oil and turns golden. Sniff!',
     d:'Heat the oil in a heavy pot over medium heat. Add the rest of the curry powder and stir until it turns golden. Don\u2019t let it go too dark.',use:[['oil',1],['curry',7/9]]},
    {t:'Brown the chicken',who:'grown',lv:5,why:'the pot is hot',kid:'The chicken goes in and browns all over.',
     d:'Add the seasoned chicken and stir to coat it in the curry. Brown it on all sides, adding a splash of water if the bottom starts to catch.',use:[['Seasoned chicken (from step 2)']]},
    {t:'Simmer into a gravy',who:'grown',lv:5,why:'boiling water and a hot pot',kid:'Everything simmers with the lid on. Then lift out the hot chilli.',
     d:'Add the carrot, potato, the whole chilli, the spring onion, the rest of the onion and the thyme. Pour in boiling water until the chicken is just about covered. Put the lid on and cook for 20 to 25 minutes, until the chicken is cooked through and the liquid has turned into a gravy. If it\u2019s still thin, take the lid off and simmer a few minutes more. Taste for salt. Lift out the chilli and the thyme stalks before serving.',
     use:[['carrot',1],['potato',1],['bonnet',1],['scal',1],['onion',0.5],['thyme',1],['Boiling water, to just cover']]}
  ],
  topping:{who:'kid',t:'Serve with plain rice, or rice and peas.',kid:'Scoop rice into the bowls, then the curry on top.',use:[['Cooked rice']]},
  ahead:[['Marinating','The chicken can sit in its seasoning in the fridge overnight; cooks say it tastes even better.']],
  notes:'Lesa says you can use coconut milk instead of some of the water: about half a can, added before the water. Bones in the pieces: warn the kids.'
},
{
  id:'tortilla-de-patatas',
  title:'Spanish potato omelette (tortilla de patatas)',
  cuisine:'Spanish',
  meals:['Lunch','Dinner','Snacks'],
  credit:'From Spain on a Fork (Albert Bevia).',
  link:'https://spainonafork.com/authentic-spanish-tortilla-de-patatas-potato-omelette',
  why:'4.72 stars from 14 ratings, read 22 Dec 2026. Albert was born in Valencia and lives in Spain again. We read all 42 comments (23 from readers); about 15 were from people who had made it. Most said it worked, including a cook who had failed with other recipes, and several have made it often, some with russet or red potatoes. Problems: one cook used a 30 cm pan and got a thin tortilla (Albert uses a 23 cm pan), one\u2019s first flip came out lopsided, and one wanted a softer centre.',
  fix:'We name the pan size (23 cm), from Albert\u2019s reply to the cook whose tortilla came out thin.',
  blurb:'Soft potatoes cooked slowly in olive oil, then set in egg and flipped. Good warm or cold, in wedges.',
  serves:4,
  each:'a thick wedge each',
  colour:'#ca8a04',
  allergens:[['egg',['egg']]],
  groups:[
    ['Tortilla',[[80,'ml','ev-olive-oil','oil'],[2,'','potato','pot','large|peeled'],[6,'','egg','egg','large'],[null,'','salt','salt','a generous amount'],[null,'','black-pepper','pep']]]
  ],
  alt:{
    pot:{must:'It\u2019s a potato omelette.',swaps:[{n:'russet or red potatoes',note:'Cooks used both and liked it.'}]},
    egg:{must:'They hold it together.'},
    oil:{must:'The potatoes cook gently in it.'},
    pep:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Rinse the potatoes',who:'kid',kid:'Rinse the peeled potatoes under cold water and dry them really well with a clean tea towel.',use:[['pot',1]]},
    {t:'Crack the eggs',who:'both',kid:'Crack the eggs into a big bowl. Fish out any shell, then wash your hands.',use:[['egg',1]]}
  ],
  steps:[
    {t:'Slice the potatoes',who:'grown',lv:4,why:'a sharp knife',kid:'The potatoes get cut into thin little slices.',
     d:'Cut each potato into quarters, cut each quarter into three, then slice thinly. Pat the slices dry.',use:[['pot',1]]},
    {t:'Beat the eggs',who:'both',kid:'Add a pinch of salt and pepper and whisk the eggs until smooth.',
     d:'Season the eggs with a little salt and pepper and beat until combined.',use:[['egg',1],['salt',null,'a pinch'],['pep',null,'a pinch']]},
    {t:'Cook the potatoes',who:'grown',lv:5,why:'hot oil',kid:'The potatoes cook slowly in olive oil. Set a timer for 25 minutes.',
     d:'Heat the oil in a 23 cm non-stick frying pan over medium heat for about 2 minutes. Add the potatoes and turn them in the oil. Cook for about 25 minutes, stirring now and then, until completely soft. After 15 minutes, season generously with salt and a little pepper.',use:[['oil',1],['pot',0,'from step 1'],['salt',null,'a generous amount'],['pep',null,'a little']]},
    {t:'Soak in the egg',who:'grown',lv:5,why:'hot potatoes',kid:'The hot potatoes go into the eggs. Stir them together gently.',
     d:'Turn off the heat. Lift the potatoes into the beaten eggs, leaving most of the oil behind, and mix well so every slice is coated.',use:[['Potatoes (from step 3)'],['Eggs (from step 2)']]},
    {t:'Cook the first side',who:'grown',lv:5,why:'the pan is hot',kid:'It cooks gently on low heat. Shake the pan so it doesn\u2019t stick.',
     d:'Put the same pan back on low heat (this matters). Pour in the egg and potato. Run a spatula round the edge and shake the pan now and then so it doesn\u2019t stick. Cook for 4 minutes.',use:[]},
    {t:'Flip it',who:'grown',why:'a hot pan full of runny egg',kid:'The big flip! Stand back and count down from 3.',
     d:'Put a plate bigger than the pan on top, hold it firmly and turn the pan over. Slide the tortilla back in, uncooked side down, and cook 4 more minutes. Tuck the edges in with the spatula to round them. Slide it onto a plate.',use:[]},
    {t:'Serve',who:'both',kid:'Cut it into wedges like a cake.',d:'Rest a few minutes, then cut into wedges. Serve warm or at room temperature.',use:[]}
  ],
  notes:'For tortilla espa\u00f1ola, the version with onion, Albert cooks a sliced onion for a couple of minutes before the potatoes go in. Leftovers keep in the fridge for lunch boxes.'
},
{
  id:'arepas-de-queso',
  title:'Cheese arepas (arepas de queso)',
  cuisine:'Colombian',
  meals:['Breakfast','Snacks'],
  credit:'From My Colombian Recipes (Erica Dinho).',
  link:'https://www.mycolombianrecipes.com/cheese-cornmeal-patties-arepas-de-queso/',
  why:'5 stars from 73 ratings, read 22 Dec 2026. Erica was born and raised in Colombia. We read about 65 of the 93 comments; about 17 were from people who had made them. They found them quick and easy, several made them with their kids, and an exchange student said they tasted like home. Problems: one cook\u2019s came out soft and floppy with fresh (wet) mozzarella, and Erica said to use ordinary mozzarella and cook a little longer; one baked them in the oven instead of the pan and found them dry; one tried another kind of cornmeal and found only P.A.N. masarepa worked.',
  fix:'Cups are converted by us: masarepa from the P.A.N. pack label (3 tbsp is 30 g), cheese at about 105 g a cup. Block mozzarella, as Erica advised the cook whose arepas went soft.',
  blurb:'Little Colombian corn cakes with cheese in the dough, crisp in butter outside and soft inside. Kids can make the dough.',
  serves:4,
  each:'1 arepa',
  colour:'#eab308',
  allergens:[['dairy',['cheese','butter']]],
  groups:[
    ['Arepas',[[160,'g','masarepa','masa','white or yellow'],[240,'ml','water','wat','lukewarm'],[35,'g','mozzarella','cheese','grated (block, not fresh)'],[2,'tbsp','butter','butter','soft'],[null,'','salt','salt','a pinch']]]
  ],
  alt:{
    masa:{must:'Nothing else works the same: cooks found other flours failed.'},
    cheese:{skip:'Plain arepas, still good: a cook made them with no cheese.',swaps:[{n:'any melting cheese, such as tasty cheese',r:1,u:'g',note:'Erica says any melting cheese works, but not feta.',src:'My Colombian Recipes (Erica Dinho)'}]},
    butter:{must:'It helps the dough and gives the crust.'},
    salt:{skip:'A little plainer.'}
  },
  prep:[
    {t:'Measure',who:'kid',kid:'Weigh the masarepa and measure the lukewarm water in a jug.',use:[['masa',1],['wat',1]]},
    {t:'Grate the cheese',who:'kid',kid:'Grate the mozzarella. Stop before your fingers get close.',use:[['cheese',1]]}
  ],
  steps:[
    {t:'Mix the dough',who:'kid',kid:'Mix the masarepa, water, cheese, the butter for the dough, and the salt. Wait 5 minutes.',
     d:'Mix the masarepa, water, cheese, {1:tbsp} of the butter and the salt well. Leave it to rest for 5 minutes.',use:[['masa',1],['wat',1],['cheese',1],['butter',0.5],['salt',1]]},
    {t:'Knead',who:'kid',kid:'Knead it with wet hands for 3 minutes until smooth.',
     d:'Knead by hand for about 3 minutes, wetting your hands with water as you go.',use:[]},
    {t:'Shape',who:'kid',kid:'Make 4 balls. Squash each one flat between two plastic bags with a pot lid.',
     d:'Divide the dough into 4 balls. Flatten each between two plastic bags with a flat pot lid until about 1 cm thick.',use:[]},
    {t:'Cook',who:'grown',lv:5,why:'the pan is hot',kid:'They cook in butter until golden on both sides.',
     d:'Melt the rest of the butter in a non-stick pan over medium heat. Cook the arepas about 3 minutes a side, until golden with a crust.',use:[['butter',0.5]]}
  ],
  topping:{who:'kid',t:'Eat them warm, on their own or with eggs for breakfast.',kid:'Eat them while they\u2019re warm!',use:[]},
  ahead:[['Keeping','Cooked arepas keep 5 days in the fridge or a month in the freezer, Erica says.']],
  notes:'Masarepa is made from maize, so these have no wheat in them. Check the packet if gluten matters.'
},
{
  id:'speculaas',
  title:'Dutch speculaas biscuits',
  cuisine:'Dutch',
  meals:['Baking','Snacks'],
  credit:'From Weekend Bakery (Ed and Marieke).',
  link:'https://www.weekendbakery.com/posts/quest-for-the-best-speculaas/',
  why:'No star ratings on the page, read 22 Dec 2026. Weekend Bakery is a Dutch home-baking site, and this recipe came out of their own search for the best speculaas. We read about 110 of the 177 comments; about 36 were from people who had baked them. Most loved them, and several bake them every December, including a Belgian baker and a cook from New Zealand who used biscuit cutters and said they finally tasted like the shop ones. Problems: two found the dough too dry and crumbly and fixed it with a little more milk; bakers using wooden moulds had trouble with sticking and spreading (not an issue with cutters); one found them too spicy, and the bakers say to use less spice mix.',
  fix:'Rolled and cut with biscuit cutters instead of wooden moulds, as the recipe allows (2 to 4 mm thick). If the dough won\u2019t come together, add milk a teaspoon at a time: two bakers needed more than 2 tbsp, and it fixed it. The spice mix grams are converted to teaspoons by us, using standard weights per teaspoon, so taste and adjust. Milk instead of buttermilk, which the recipe allows.',
  blurb:'Crisp, spiced Dutch biscuits, the kind eaten around Sinterklaas. Kids make the spice mix and cut the shapes.',
  serves:20,
  each:'1 biscuit',
  colour:'#92400e',
  allergens:[['wheat (gluten)',['flour']],['dairy',['butter','milk']],['tree nuts (almonds)',['alm']]],
  groups:[
    ['Spice mix (makes 2 to 3 batches)',[[2.5,'tsp','ground-cinnamon','cin'],[1,'tsp','ground-cloves','clove'],[0.75,'tsp','nutmeg','nut','ground or freshly grated'],[0.5,'tsp','white-pepper','wpep','ground'],[1,'tsp','ground-anise','anise'],[0.5,'tsp','ground-ginger','ging'],[0.25,'tsp','ground-cardamom','card']]],
    ['Dough',[[225,'g','plain-flour','flour'],[115,'g','butter','butter','at room temperature'],[130,'g','brown-sugar','sugar','soft'],[2,'tsp','baking-powder','bp'],[0.5,'tsp','baking-soda','soda','if you like'],[2,'tbsp','milk','milk','or buttermilk'],[null,'','salt','salt','a few pinches'],[null,'','flaked-almond','alm','to press on top, if you like']]]
  ],
  alt:{
    anise:{skip:'A little less of the classic speculaas taste.',swaps:[{n:'ground fennel',r:1,u:'tsp',note:'Two bakers used fennel; one liked it, one found it a little bitter.',src:'Weekend Bakery comments'}]},
    wpep:{skip:'The bakers say try it with little or none if you\u2019re not sure about pepper.'},
    card:{skip:'A little less fragrant.'},
    soda:{skip:'Crunchier and denser, the bakers say.'},
    alm:{skip:'Plain tops.'},
    milk:{must:'It brings the dough together.'},
    sugar:{must:'It makes them crisp and caramel-sweet.',swaps:[{n:'dark brown sugar or muscovado',r:1,u:'g',note:'Darker and stronger. The bakers say any of these work, each with its own taste.',src:'Weekend Bakery'}]}
  },
  prep:[
    {t:'Get the butter soft',who:'kid',kid:'Take the butter out of the fridge an hour early so it\u2019s soft.',use:[['butter',1]]}
  ],
  steps:[
    {t:'Make the spice mix',who:'kid',kid:'Measure all the spices into a jar, put the lid on and shake.',
     d:'Mix all the spices in a jar. You need about {3:tsp} for this batch; keep the rest for next time.',use:[['cin',1],['clove',1],['nut',1],['wpep',1],['anise',1],['ging',1],['card',1]]},
    {t:'Sift the dry things',who:'kid',kid:'Sift the flour, baking powder, baking soda, salt and the spice mix (the amount in the list) into a bowl.',
     d:'Sift the flour with the baking powder, baking soda (if using), salt and {3:tsp} of the spice mix.',use:[['flour',1],['bp',1],['soda',1],['salt',1],['Spice mix (from step 1)']]},
    {t:'Cream the butter',who:'kid',kid:'Beat the butter and sugar together, then beat in the milk until smooth.',
     d:'Beat the butter into the sugar, then beat in the milk until smooth.',use:[['butter',1],['sugar',1],['milk',1]]},
    {t:'Make the dough',who:'kid',kid:'Add the flour mix and squash it into a ball. Too crumbly? Add milk, 1 tsp at a time.',
     d:'Add the flour mix and knead quickly into a ball. If it\u2019s crumbly and won\u2019t hold together, add a little more milk, a teaspoon at a time, until it just holds but isn\u2019t sticky.',use:[['Flour mix (from step 2)'],['A little extra milk, if needed']]},
    {t:'Chill the dough',who:'kid',kid:'Flatten it into a disc, wrap it and put it in the fridge for 30 minutes.',
     d:'Flatten into a disc, cover and chill for at least 30 minutes. You can make it a day ahead.',use:[]},
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven gets hot',kid:'A grown-up heats the oven. You line 2 trays with baking paper.',
     d:'Heat the oven to 165\u00b0C (not fan bake). Line 2 trays with baking paper.',use:[]},
    {t:'Roll and cut',who:'kid',kid:'Roll the dough thin, cut out shapes and put them on the trays. Press almonds on top if you like.',
     d:'Roll the dough out on a lightly floured bench to 2 to 4 mm thick. Cut shapes with biscuit cutters and put them on the trays. Press flaked almonds onto the tops if you like.',use:[['alm',1]]},
    {t:'Bake',who:'grown',lv:5,why:'the oven is hot',kid:'Set a timer for 14 minutes, then check them with a grown-up.',
     d:'Bake for about 14 to 18 minutes. Watch them closely near the end so they don\u2019t get too dark and taste burnt.',use:[]},
    {t:'Cool',who:'kid',kid:'Leave them on the tray a few minutes, then move them to a rack. They go crunchy as they cool.',d:'Rest on the trays a few minutes, then cool on a rack. They only go crisp once completely cold.',use:[]}
  ],
  ahead:[['Dough','Make the dough a day ahead and keep it in the fridge.'],['Spice mix','Make the mix ahead; it keeps in a sealed jar.']],
  leave:'Too spicy for your family? The bakers suggest starting with just 1 tsp of the mix.',
  notes:'No time to make the spice mix? The bakers say pumpkin pie spice works instead. Keep the biscuits in an airtight tin; freeze them for longer.'
}
);
