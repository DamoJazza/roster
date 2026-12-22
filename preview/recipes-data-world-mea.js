var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'hummus',
  title:'Hummus',
  cuisine:'Lebanese',
  meals:['Snacks','Sides'],
  credit:'From Maureen Abood (Rose Water & Orange Blossoms), a Lebanese-American cook and cookbook writer.',
  link:'https://maureenabood.com/best-homemade-hummus-recipe/',
  why:'5 stars from 12 ratings, read 22 Dec 2026. We read all 41 comments; about 10 were from people who had made it. They call it the simplest hummus they have found and say peeling the chickpeas is worth the effort. One cook used ice-cold water and called it the best hummus they had made. Two cooks found their hummus grainy or not silky; Maureen\u2019s answer was to blend longer and use cold liquid, and one cook got a smoother result in a better food processor. Two others used very strong garlic and found it harsh, so taste your garlic. Nobody reported a mistake in the recipe itself.',
  fix:'Nothing changed. Peeling the chickpeas is shown as optional, as the source treats it as the route to the smoothest hummus.',
  blurb:'Smooth, creamy hummus in 10 minutes. Peeling the chickpeas is the secret, and it\u2019s a great job for small hands.',
  serves:6,
  each:'a big scoop each, with bread or vegetables',
  colour:'#a16207',
  allergens:[['sesame',['tahini']]],
  groups:[
    ['Hummus',[[330,'g','chickpea','chick','drained'],[1,'','garlic','garlic','peeled'],[125,'ml','tahini','tahini','stirred well before measuring'],[0.5,'tsp','salt','salt','flaky or kosher'],[1,'','lemon','lemon','juiced'],[null,'','water','cold','ice-cold, or the chickpea liquid, as needed']]],
    ['To peel the skins (optional)',[[1,'tbsp','baking-soda','soda','rinsed away after']]],
    ['To finish',[[null,'','ev-olive-oil','oil'],[null,'','sumac','sumac']]]
  ],
  alt:{
    chick:{must:'They are the hummus.',swaps:[{n:'chickpeas cooked from dried',r:1,u:'g',note:'Cook them until very soft and save the cooking liquid.',src:'Maureen Abood'}]},
    tahini:{must:'It gives hummus its rich, nutty taste.'},
    lemon:{must:'It balances the tahini.'},
    garlic:{skip:'Milder hummus. Cooks found strong garlic too harsh, so one clove is plenty.'},
    soda:{skip:'Skins stay on: still good, a little less silky.'},
    sumac:{skip:'No tangy red sprinkle on top.'},
    oil:{skip:'A little less rich on top.'}
  },
  prep:[
    {t:'Squeeze and measure',who:'kid',kid:'Squeeze the lemon, then measure the tahini and salt.',use:[['lemon',1],['tahini',1],['salt',1]]},
    {t:'Ice water',who:'kid',kid:'Put a little water in a cup with an ice cube to get really cold.',use:[['cold',1]]}
  ],
  steps:[
    {t:'Loosen the skins (optional)',who:'grown',lv:5,why:'the pan is hot',kid:'The chickpeas warm in a pan with baking soda.',
     d:'Warm the drained chickpeas in a frying pan with the baking soda for a couple of minutes, stirring. Tip them into a large bowl of water.',use:[['chick',1],['soda',1]]},
    {t:'Pop off the skins',who:'kid',kid:'Rub the chickpeas between your fingers in the water. Skins float up: pour them off, rinse and do it again.',
     d:'Rub the chickpeas in the water so the thin skins slip off and float. Pour off the water and skins, rinse, and repeat until most are peeled. Drain well.',use:[['The warm chickpeas (from step 1)']]},
    {t:'Blend the chickpeas',who:'both',kid:'Press the button with a grown-up until it is a thick paste.',
     d:'Blend the chickpeas and garlic in a food processor to a thick paste. Scrape down the bowl, then keep blending for a couple more minutes until very smooth.',use:[['chick',0,'from step 1'],['garlic',1]]},
    {t:'Make it creamy',who:'both',kid:'Tip in the tahini, salt and lemon juice. Blend, taste, and add cold water a spoon at a time.',
     d:'Add the tahini, salt and lemon juice and blend until well mixed. Taste. To thin it, add the ice-cold water or chickpea liquid a tablespoon at a time until it is smooth and light but still holds its shape on a spoon.',use:[['tahini',1],['salt',1],['lemon',1],['cold',null,'as much as it needs']]}
  ],
  topping:{who:'kid',t:'Spread it on a plate, make a well with the back of a spoon, drizzle with olive oil and sprinkle with sumac.',kid:'Swirl a well with a spoon, drizzle the oil and sprinkle the sumac.',use:[['oil',1],['sumac',1]]},
  ahead:[['Keeping','Up to a week in a sealed container in the fridge. Bring it back to room temperature and stir in a little lemon juice or water. Maureen says hummus doesn\u2019t freeze well.']],
  notes:'330 g is about 1\u00bd cans of chickpeas, drained. Great with warm pita bread, cucumber, carrot and capsicum sticks.'
},
{
  id:'shakshuka',
  title:'Shakshuka',
  cuisine:'Israeli',
  meals:['Breakfast','Lunch'],
  credit:'From Tori Avey (The History Kitchen), a food writer who specialises in Jewish and Israeli cooking; Tori\u2019s version was inspired by Dr Shakshuka in Jaffa.',
  link:'https://toriavey.com/shakshuka/',
  why:'4.87 stars from 292 ratings, read 22 Dec 2026. The page has 612 comments; we read about 38 of them (the newest page and one older page), and about 20 were from people who had made it. Cooks call it easy, a family favourite and a regular light dinner; one has made it for ten years, and one cooked it for 20 people with the sauce made the night before. Some added eggplant, jalape\u00f1o or cheese. One cook found the eggs were firm well before the time given, so lift the lid and check. Nobody reported a mistake in the recipe.',
  fix:'Nothing changed. Two 400 g cans stand in for the two 14 oz cans.',
  blurb:'Eggs gently cooked in a spiced tomato and capsicum sauce, all in one pan. Mop it up with bread.',
  serves:6,
  each:'an egg and plenty of sauce each',
  colour:'#c2410c',
  allergens:[['egg',['egg']],['dairy',['feta']]],
  groups:[
    ['Sauce',[[1,'tbsp','olive-oil','oil'],[0.5,'','brown-onion','onion','diced'],[1,'','garlic','garlic','minced'],[1,'','capsicum','cap','red, seeds out, chopped'],[800,'g','diced-tomatoes','tom'],[2,'tbsp','tomato-paste','paste'],[1,'tsp','mild-chilli-powder','chilli'],[1,'tsp','ground-cumin','cumin'],[1,'tsp','paprika','paprika'],[null,'','cayenne','cayenne','a pinch, more to taste'],[null,'','white-sugar','sugar','a pinch, optional'],[null,'','salt','salt','to taste'],[null,'','black-pepper','pep','to taste']]],
    ['Eggs',[[6,'','egg','egg']]],
    ['To finish',[[0.5,'tbsp','parsley','herb','chopped, or fresh coriander'],[null,'','feta','feta','crumbled, optional']]]
  ],
  alt:{
    tom:{must:'The sauce is built on them.',swaps:[{n:'ripe fresh tomatoes, diced',note:'About 4 cups.',src:'Tori Avey'}]},
    cap:{skip:'A little less sweet. Some cooks leave it out.'},
    chilli:{skip:'A little less warmth.'},
    cayenne:{skip:'Milder: good for little ones.'},
    sugar:{skip:'Only needed if the tomatoes taste sour.'},
    egg:{must:'They\u2019re the heart of the dish.'},
    herb:{skip:'No green on top.'},
    feta:{skip:'No cheese, and no dairy.'}
  },
  prep:[
    {t:'Wash and measure',who:'kid',kid:'Wash the capsicum and parsley. Measure the chilli powder, cumin and paprika into a little bowl.',use:[['cap',1],['herb',1],['chilli',1],['cumin',1],['paprika',1]]}
  ],
  steps:[
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The onion and garlic sizzle until soft.',
     d:'Warm the oil in a large, deep frying pan over medium heat. Cook the onion for a few minutes until soft, then add the garlic and cook until it smells good.',use:[['oil',1],['onion',1],['garlic',1]]},
    {t:'Cook the capsicum',who:'grown',lv:5,why:'the pan is hot',kid:'The capsicum cooks until soft.',
     d:'Add the capsicum and cook over medium heat for 5 to 7 minutes until soft.',use:[['cap',1]]},
    {t:'Simmer the sauce',who:'grown',lv:5,why:'the pan is hot',kid:'Tip in your bowl of spices. Then taste with a grown-up.',
     d:'Stir in the tomatoes and tomato paste, then the spices and the pinch of sugar. Simmer over medium heat for 5 to 7 minutes until it starts to thicken. Taste, and add salt, pepper, sugar or more cayenne to your liking.',use:[['tom',1],['paste',1],['chilli',1],['cumin',1],['paprika',1],['cayenne',1],['sugar',1],['salt',1],['pep',1]]},
    {t:'Add the eggs',who:'both',kid:'Crack each egg into a cup and check for shell. Wash your hands. A grown-up slides them in.',
     d:'Crack each egg into a cup, then slide it into the sauce, spacing them out: five around the edge and one in the middle. For runnier yolks, let the sauce thicken a few minutes more before adding the eggs.',use:[['egg',1]]},
    {t:'Cover and cook',who:'grown',lv:5,why:'the pan is hot',kid:'Lid on. Wait until the whites are set.',
     d:'Cover and simmer for 10 to 15 minutes, until the whites are set and the yolks are as you like them. Lift the lid to check, as eggs can firm up quickly, and keep an eye on the sauce so it doesn\u2019t catch.',use:[['The eggs and sauce (from step 4)']]}
  ],
  topping:{who:'kid',t:'Scatter with parsley and, if you like, crumbled feta.',kid:'Sprinkle the parsley and feta on top.',use:[['herb',1],['feta',1]]},
  ahead:[['The day before','Make the sauce and keep it in the fridge. Reheat it until bubbling, then add the eggs.']],
  notes:'Serve straight from the pan with crusty bread or pita bread to mop up the sauce.'
},
{
  id:'chicken-tagine',
  title:'Moroccan chicken tagine with preserved lemon and olives',
  cuisine:'Moroccan',
  meals:['Dinner'],
  credit:'From Salima Benkhalti (Salima\u2019s Kitchen), a family recipe from Salima\u2019s Moroccan father.',
  link:'https://salimaskitchen.com/chicken-tajine/',
  why:'4.8 stars from 23 ratings, read 22 Dec 2026. We read all 51 comments; about 20 were from people who had made it. They call the chicken very tender and say the preserved lemon makes it; several cooked it in a cast-iron casserole or an ovenproof frying pan instead of a tagine and it worked, and one makes it every month. Some added dates, potatoes or artichokes. One cook found the olives and preserved lemon too strong for their taste. Nobody reported a mistake in the recipe.',
  fix:'Nothing changed. The oven is 180\u00b0C (the page says 350\u00b0F) and the chicken is done at 75\u00b0C (the page says 165\u00b0F). One cup of olives is about 150 g.',
  blurb:'Chicken baked on soft onions with ginger, paprika and saffron, topped with tangy preserved lemon and green olives.',
  serves:6,
  each:'a chicken thigh each, with the sauce and couscous',
  colour:'#ca8a04',
  allergens:[],
  groups:[
    ['Tagine',[[2,'tbsp','olive-oil','oil','used in two halves'],[6,'','garlic','garlic','minced'],[1,'','brown-onion','onion','thinly sliced'],[6,'','chicken-thigh-bone-in','chicken','skin on (4 to 6 is fine)'],[1,'tbsp','parsley','parsley','finely chopped'],[1,'tbsp','coriander','cori','finely chopped'],[null,'','saffron','saffron','5 or 6, optional'],[1,'tsp','salt','salt'],[2,'tsp','black-pepper','pep'],[2,'tsp','ground-ginger','ginger'],[2,'tsp','paprika','paprika'],[1,'tsp','ground-cumin','cumin'],[0.5,'tsp','turmeric','turmeric'],[1,'','preserved-lemon','plemon','thinly sliced'],[150,'g','green-olives','olives','about 1 cup'],[2,'tbsp','water','water']]],
    ['To serve',[[null,'','couscous','cous','or Moroccan bread (khobz)']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the main part of the dish.'},
    plemon:{must:'It\u2019s the main flavour, and cooks say it makes the dish.'},
    olives:{skip:'Less salty tang. One cook found them strong, so use fewer if you like.'},
    saffron:{skip:'Optional in the recipe: a little less colour and scent.'},
    cori:{skip:'Use all parsley.'},
    cous:{skip:'Serve it with bread or rice instead.'}
  },
  prep:[
    {t:'Snip the herbs',who:'kid',kid:'Wash the parsley and coriander and snip them small with kitchen scissors.',use:[['parsley',1],['cori',1]]},
    {t:'Measure the spices',who:'kid',kid:'Measure the salt, pepper, ginger, paprika, cumin and turmeric into a little bowl.',use:[['salt',1],['pep',1],['ginger',1],['paprika',1],['cumin',1],['turmeric',1]]},
    {t:'Soak the saffron',who:'kid',kid:'Put the saffron threads in a splash of water with an ice cube for 15 minutes.',use:[['saffron',1]]}
  ],
  steps:[
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The onion and garlic cook until soft.',
     d:'Heat the oven to 180\u00b0C. In the tagine (if it can go on the stove) or a heavy ovenproof casserole, cook the onion and garlic in half the oil over medium heat for about 5 minutes, until the onion is see-through.',use:[['oil',0.5],['onion',1],['garlic',1]]},
    {t:'Season the chicken',who:'both',kid:'Help rub the spices into the chicken with a grown-up. Wash your hands well after.',
     d:'Turn off the heat. Lay the chicken on the onions. Sprinkle with half the herbs, the rest of the oil, the saffron and its water, and all the spices, then rub them into the chicken. Wash hands well after touching raw chicken.',use:[['chicken',1],['parsley',0.5],['cori',0.5],['oil',0.5],['saffron',1],['salt',1],['pep',1],['ginger',1],['paprika',1],['cumin',1],['turmeric',1]]},
    {t:'Top and bake',who:'grown',lv:5,why:'hot oven',kid:'Lay the lemon and olives on top. Into the oven it goes.',
     d:'Spread the chicken out, lay the preserved lemon slices and olives over the top and drizzle over {2:tbsp} of water. Cover and bake for about 1 hour, checking at 30 minutes, until the thickest piece reaches 75\u00b0C.',use:[['plemon',1],['olives',1],['water',1]]},
    {t:'Crisp the skin (optional)',who:'grown',lv:5,why:'the grill is hot',kid:'The chicken goes under the grill to crisp up.',
     d:'For crisp skin, move the chicken skin side up onto an oven tray and grill for about 5 minutes.',use:[['The cooked chicken (from step 3)']]}
  ],
  topping:{who:'kid',t:'Serve the chicken with its sauce, lemon and olives on couscous, scattered with the rest of the herbs.',kid:'Sprinkle the rest of the herbs on top.',use:[['parsley',0.5],['cori',0.5],['cous',1]]},
  notes:'A cast-iron casserole or an ovenproof frying pan with a lid works as well as a tagine. If your clay tagine is unglazed or not made for the stove, cook the onion in a frying pan and move it across.'
},
{
  id:'bobotie',
  title:'Bobotie',
  cuisine:'South African',
  meals:['Dinner'],
  credit:'From Sam Linsell (Drizzle and Dip), a Cape Town food writer and stylist.',
  link:'https://drizzleanddip.com/2018/09/26/traditional-south-african-bobotie-with-fragrant-yellow-rice/',
  why:'The page has no overall rating (three commenters gave 5, 5 and 4 stars), read 22 Dec 2026. We read all 27 comments; 9 were from people who had made it. They say it was delicious, loved by the family, perfect on the first go, and like the bobotie they remember from South Africa; one doubled it with lamb and beef mince. One cook found the custard still runny after 30 minutes and baked it hotter and longer; Sam said the oven was likely off, as the thin custard sets in about 20 minutes, and nobody else had that problem.',
  fix:'Nothing changed in the method. The page gives no number of serves; we have set it at 4 for 500 g of mince with rice, so check that against your family.',
  blurb:'Cape Malay spiced mince with apple and a little sweetness, baked under a golden egg custard.',
  serves:4,
  each:'a good square each, with rice',
  colour:'#b45309',
  allergens:[['wheat (gluten)',['bread','stock']],['dairy',['milk','milk2']],['egg',['egg']],['tree nuts (cashews)',['cashew']]],
  groups:[
    ['Mince',[[500,'g','beef-mince','mince','lean'],[1,'','brown-onion','onion','large, coarsely grated or chopped'],[2,'','garlic','garlic','crushed'],[4,'tsp','curry-powder','curry','medium'],[1,'tsp','garam-masala','masala'],[0.5,'tsp','turmeric','turmeric'],[0.5,'tsp','ground-coriander','gcori'],[0.5,'tsp','ground-ginger','ginger'],[0.5,'tsp','mixed-herbs','herbs'],[null,'','cayenne','cayenne','a pinch'],[0.5,'','capsicum','cap','red or green, finely diced'],[1,'','granny-smith-apple','apple','large, unpeeled, finely diced or coarsely grated'],[2,'','white-bread','bread','crusts off'],[125,'ml','milk','milk'],[1,'tsp','salt','salt'],[1,'tsp','baking-powder','bp'],[2,'tbsp','apricot-jam','jam'],[1,'tbsp','white-vinegar','vinegar'],[1,'tsp','beef-stock-powder','stock']]],
    ['Topping',[[2,'','egg','egg'],[125,'ml','milk','milk2'],[0.25,'tsp','salt','salt2'],[null,'','cashew','cashew','6 to 8, roughly chopped, optional'],[null,'','bay-leaf','bay','a few, or lemon leaves, optional']]]
  ],
  alt:{
    mince:{must:'It\u2019s the heart of the dish.',swaps:[{n:'lamb mince',r:1,u:'g',src:'Drizzle and Dip'}]},
    masala:{skip:'A little less warmth.',swaps:[{n:'hot curry powder, or more medium curry powder',r:1,u:'tsp',src:'Drizzle and Dip'}]},
    jam:{must:'The touch of sweetness is what bobotie is known for.',swaps:[{n:'fruit chutney (such as Mrs Ball\u2019s)',r:1,u:'tbsp',src:'Drizzle and Dip'}]},
    cayenne:{skip:'Milder: good for little ones.'},
    cashew:{skip:'No crunch on top, and no nuts.'},
    bay:{skip:'Just for looks and a little scent.'},
    herbs:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Measure the spices',who:'kid',kid:'Measure the curry powder, garam masala, turmeric, coriander, ginger and mixed herbs into a little bowl.',use:[['curry',1],['masala',1],['turmeric',1],['gcori',1],['ginger',1],['herbs',1]]},
    {t:'Grate the apple',who:'kid',kid:'Wash the apple and grate it, stopping before your fingers get close.',use:[['apple',1]]}
  ],
  steps:[
    {t:'Soak the bread',who:'kid',kid:'Tear the bread into a bowl and pour the milk over it.',
     d:'Tear the bread into a bowl and pour over the {125:ml} of milk to soak.',use:[['bread',1],['milk',1]]},
    {t:'Cook the mince',who:'grown',lv:5,why:'the pan is hot',kid:'Tip in your bowl of spices. The mince cooks until crumbly.',
     d:'Heat the oven to 170\u00b0C. In a large non-stick frying pan over medium heat, stir-fry the mince, onion, garlic and all the spices for about 5 minutes, until the meat is loose and crumbly.',use:[['mince',1],['onion',1],['garlic',1],['curry',1],['masala',1],['turmeric',1],['gcori',1],['ginger',1],['herbs',1],['cayenne',1]]},
    {t:'Add the apple',who:'grown',lv:5,why:'the pan is hot',kid:'In go the capsicum and apple.',
     d:'Add the capsicum and apple and cook for 5 more minutes until the meat is lightly browned.',use:[['cap',1],['apple',1]]},
    {t:'Mix and fill the dish',who:'grown',lv:5,why:'the pan is hot',kid:'The soaked bread and the sweet and sour bits go in. Taste with a grown-up.',
     d:'Add the soaked bread and milk, the salt, baking powder, jam, vinegar and stock powder. Mix well and taste. Spoon into an ovenproof dish (or ramekins) and smooth the top.',use:[['Soaked bread (from step 1)'],['salt',1],['bp',1],['jam',1],['vinegar',1],['stock',1]]},
    {t:'Pour on the topping',who:'both',kid:'Whisk the eggs, milk and salt. Wash your hands. Pour it over and push in the leaves.',
     d:'Beat the eggs, milk and salt together and pour over the meat. Scatter on the cashews and push a few bay or lemon leaves into the top.',use:[['egg',1],['milk2',1],['salt2',1],['cashew',1],['bay',1]]},
    {t:'Bake',who:'grown',lv:5,why:'hot oven',kid:'Bake until the top is set and golden.',
     d:'Bake for about 30 minutes (about 20 for ramekins), until the topping is set and light golden. If the top browns too fast, cover it loosely with foil.',use:[['The bobotie (from step 5)']]}
  ],
  ahead:[['Keeping','Up to 3 days in a sealed container in the fridge; reheat in the microwave. Sam says it freezes well too.']],
  notes:'Serve with yellow rice with raisins, chutney and a green salad.'
},
{
  id:'jollof-rice',
  title:'Nigerian jollof rice',
  cuisine:'Nigerian',
  meals:['Dinner','Sides'],
  credit:'From Lola Osinkolu (Chef Lola\u2019s Kitchen), a Nigerian cook who writes about West African food.',
  link:'https://cheflolaskitchen.com/jollof-rice/',
  why:'4.72 stars from 155 ratings, read 22 Dec 2026. The page has 203 comments; we read about 75 of them (four of its six pages), and about 27 were from people who had made it. Most call it the best jollof they have made; one cooked it for a school practical and got top marks, another for Christmas dinner. The one trouble cooks had was the liquid: a few got mushy rice and a few got hard rice. Lola\u2019s answer was to cook the sauce down until thick, seal the pot well, keep the heat low and not stir, because the rice steams rather than boils. One cook did exactly that with the lower amount of stock (3 cups) and foil under the lid and it came out right, and another confirmed that not stirring fixed mushy rice.',
  fix:'We start with the lower amount of stock (720 ml, the recipe\u2019s 3 cups) and keep the rest hot to add only if the rice is still firm, with foil under the lid and no stirring. That is the fix Lola gave and two cooks confirmed. Lola\u2019s cup of rice is a US cup, which Lola says is about 185 g.',
  blurb:'West Africa\u2019s famous party rice, steamed in a rich, smoky tomato and capsicum sauce.',
  serves:8,
  each:'a good plateful each',
  colour:'#dc2626',
  allergens:[['dairy',['butter']],['wheat (gluten) in some stock powders',['stockp']]],
  groups:[
    ['Pepper blend',[[3,'','capsicum','cap','red (tatashe in Yoruba)'],[3,'','roma-tomato','tom'],[1,'','brown-onion','onion1'],[2,'','scotch-bonnet','scotch','use less for less heat'],[60,'ml','water','water','only if needed to blend']]],
    ['Jollof',[[120,'ml','vegetable-oil','oil'],[1,'','brown-onion','onion2','sliced'],[4,'tbsp','tomato-paste','paste'],[4,'','garlic','garlic','finely minced'],[1,'tbsp','ginger','ginger','grated'],[2,'','bay-leaf','bay'],[1,'tbsp','dried-thyme','thyme'],[1,'tbsp','curry-powder','curry'],[1,'tsp','salt','salt','or to taste'],[null,'','white-pepper','pep','or black pepper, to taste'],[1,'tbsp','chicken-stock-powder','stockp'],[740,'g','parboiled-rice','rice','rinsed and drained'],[720,'ml','chicken-stock','stock'],[240,'ml','chicken-stock','stock2','kept hot, only if needed']]],
    ['To finish',[[1,'','tomato','tom2','large, sliced'],[1,'','brown-onion','onion3','sliced'],[2,'tbsp','butter','butter','soft, optional']]]
  ],
  alt:{
    scotch:{skip:'Milder rice. Lola says to use less if you don\u2019t like heat, and one cook left them out and still loved it.',swaps:[{n:'habanero chillies',r:1,u:'',src:'Chef Lola\u2019s Kitchen'}]},
    ginger:{skip:'A little less warmth.',swaps:[{n:'ground ginger',r:0.5,u:'tsp',note:'\u00bd tsp for each tbsp of fresh.',src:'Chef Lola\u2019s Kitchen'}]},
    stockp:{skip:'Less savoury: taste and add salt.',swaps:[{n:'chicken stock cubes',r:3,u:'',note:'3 cubes for the tbsp of powder.',src:'Chef Lola\u2019s Kitchen'}]},
    rice:{must:'Parboiled rice is what the liquid amounts are for.'},
    butter:{skip:'Optional in the recipe: a little less rich, and no dairy.'},
    bay:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Wash the vegetables',who:'kid',kid:'Wash the capsicums and tomatoes.',use:[['cap',1],['tom',1],['tom2',1]]},
    {t:'Measure the seasonings',who:'kid',kid:'Measure the thyme, curry powder, stock powder and salt into a little bowl.',use:[['thyme',1],['curry',1],['stockp',1],['salt',1]]},
    {t:'Rinse the rice',who:'kid',kid:'Rinse the rice in a sieve under cold water, then leave it to drain.',use:[['rice',1]]}
  ],
  steps:[
    {t:'Blend the peppers',who:'both',kid:'Press the blender button with a grown-up. Don\u2019t touch the hot chillies.',
     d:'A grown-up cuts up the Scotch bonnets (gloves help). Blend the capsicums, tomatoes, one onion and the Scotch bonnets until smooth, adding the water only if it won\u2019t blend.',use:[['cap',1],['tom',1],['onion1',1],['scotch',1],['water',1]]},
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The sliced onion sizzles until soft.',
     d:'Heat the oil in a large heavy pot over medium heat and cook the sliced onion for about 3 minutes until soft.',use:[['oil',1],['onion2',1]]},
    {t:'Fry the tomato paste',who:'grown',lv:5,why:'it spits',kid:'The tomato paste fries, then the garlic and ginger go in.',
     d:'Add the tomato paste and fry for about 5 minutes, stirring. Add the garlic, ginger and bay leaves and cook for 2 more minutes.',use:[['paste',1],['garlic',1],['ginger',1],['bay',1]]},
    {t:'Cook the sauce down',who:'grown',lv:5,why:'it bubbles and spits',kid:'The pepper blend bubbles until thick.',
     d:'Pour in the pepper blend and simmer for 10 to 15 minutes, until the water has cooked off and the sauce is thick. This matters: a watery sauce makes mushy rice.',use:[['Pepper blend (from step 1)']]},
    {t:'Season',who:'grown',lv:5,why:'the pot is hot',kid:'Tip in your bowl of seasonings.',
     d:'Stir in the thyme, curry powder, stock powder, salt and pepper and cook for 2 to 5 minutes.',use:[['thyme',1],['curry',1],['stockp',1],['salt',1],['pep',1]]},
    {t:'Add the rice',who:'grown',lv:5,why:'the pot is hot',kid:'The rice goes in and gets coated red.',
     d:'Add the drained rice and stir until every grain is coated in sauce.',use:[['rice',1]]},
    {t:'Steam the rice',who:'grown',lv:5,why:'steam and a hot pot',kid:'Lid on tight. No peeking and no stirring!',
     d:'Pour in the {720:ml} of stock and stir once. Cover the pot with foil, then the lid, so it seals well. Bring to a boil over high heat for 3 to 5 minutes, then turn to low and leave it to steam for about 30 minutes without stirring. Take out the bay leaves when you see them. If the grains are still firm at the end, sprinkle over a little of the hot extra stock, cover again and give it 5 to 10 minutes more.',use:[['stock',1],['stock2',null,'only if the rice is still firm']]},
    {t:'Finish',who:'grown',lv:5,why:'steam and a hot pot',kid:'In go the tomato, onion and butter. Lid back on quickly.',
     d:'Stir in the butter, sliced tomato and sliced onion, turn off the heat and cover straight away so the steam softens them.',use:[['butter',1],['tom2',1],['onion3',1]]}
  ],
  leave:'Leave out the Scotch bonnets, or use less, for children who don\u2019t like heat.',
  notes:'Serve with fried plantain and roast or fried chicken, or a salad. A heavy pot with a tight lid works best; a thin pot can catch on the bottom.'
}
);
