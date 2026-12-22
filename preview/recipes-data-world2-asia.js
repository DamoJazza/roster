var RECIPES=window.RECIPES||[];
RECIPES.push(
/* CHICKEN SATAY: Malaysian satay with peanut sauce, from Rasa Malaysia
   (Bee Yinn Low), in our own words. */
{
  id:'chicken-satay',
  title:'Chicken satay with peanut sauce',
  cuisine:'Malaysian',
  meals:['Dinner','Snacks'],
  credit:'Based on Rasa Malaysia\u2019s chicken satay and peanut sauce by Bee Yinn Low, a Malaysian cook and cookbook writer.',
  link:'https://rasamalaysia.com/recipe-chicken-satay/',
  why:'Satay: 4.57 stars from 366 ratings; its peanut sauce (rasamalaysia.com/peanut-sauce): 4.56 stars from 136 ratings. Read 22 Dec 2026. Of about 45 satay comments read, about 17 were from people who had cooked it; of about 37 peanut sauce comments, about 12 had cooked it. They call the satay authentic, better than restaurant satay, and a hit with children (one 4-year-old ate two skewers). It worked baked in the oven, and with lemon zest or red onion when cooks had no lemongrass or shallots. Sauce cooks say it tastes like the satay sauce they ate in Kuala Lumpur and Singapore. Problems: one cook found the sauce too hot with very hot chillies, one found it too thick (Bee: stir in water), one found it not red enough, and one cook\u2019s oil never separated (Bee: carry on anyway). One cook found the lemongrass a little stringy; Bee suggested blending it longer, which nobody else has tried yet.',
  fix:'Nothing changed in the amounts. Cup amounts are converted to metric. The full peanut sauce recipe is included (it makes about 8 serves of sauce, a little more than the satay needs). The oven, air fryer and grill pan times come from Bee\u2019s own notes on the page.',
  blurb:'Little skewers of turmeric and lemongrass chicken, charred on the BBQ and dipped in a sweet, tangy peanut sauce. Kids can thread the skewers.',
  serves:6,
  each:'a handful of skewers each',
  colour:'#a16207',
  allergens:[['peanuts',['pnut']],['soy',['kecap']],['wheat (gluten) (in most kecap manis)',['kecap']]],
  groups:[
    ['Satay',[[1000,'g','chicken-thigh','chicken','or breast, or a mix'],[null,'','skewer','skew','bamboo, soaked in cold water for 2 hours'],[null,'','vegetable-oil','boil','for brushing']]],
    ['Marinade',[[3,'tbsp','vegetable-oil','moil'],[2,'','lemongrass','lg','white parts only'],[2,'','garlic','garlic','peeled'],[6,'','shallot','shal','small|peeled'],[2,'tsp','turmeric','tur'],[1,'tsp','ground-coriander','cor'],[1,'tsp','chilli-powder','chp'],[1.5,'tsp','salt','salt'],[2,'tbsp','white-sugar','sugar','or honey']]],
    ['Peanut sauce',[[145,'g','roasted-peanut','pnut','unsalted'],[1,'tbsp','tamarind','tam'],[60,'ml','water','twater','warm, for the tamarind'],[60,'ml','vegetable-oil','soil'],[240,'ml','water','water'],[0.5,'tsp','salt','ssalt'],[2.5,'tbsp','white-sugar','ssugar','or palm sugar'],[1,'tsp','ground-coriander','scor'],[1,'tbsp','kecap-manis','kecap']]],
    ['Spice paste for the sauce',[[8,'','dried-red-chilli','chilli'],[3,'','garlic','sgarlic','peeled'],[4,'','shallot','sshal','small|peeled'],[1,'','lemongrass','slg'],[5,'g','galangal','gal','about a 1 cm piece']]],
    ['To serve',[[1,'','telegraph-cucumber','cuc'],[1,'','brown-onion','onion','small']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the satay.',swaps:[{n:'beef, lamb, pork or firm tofu',r:1,u:'g',note:'Bee says pork needs a few minutes more. A cook made it with tofu and said it worked very well.',src:'Rasa Malaysia'}]},
    lg:{must:'It\u2019s the main flavour of the marinade.',swaps:[{n:'lemongrass paste',r:1,u:'tbsp',note:'Bee\u2019s suggestion to a reader: about 1 tbsp for each stalk.',src:'Rasa Malaysia'}]},
    chp:{skip:'Milder satay. Bee calls it optional but recommended.'},
    chilli:{skip:'A mild sauce. Bee says fewer chillies (or none) make the sauce brown instead of red.'},
    gal:{skip:'Bee says it can be left out.'},
    tam:{must:'It gives the sauce its tang.',swaps:[{n:'tamarind concentrate',r:0.5,u:'tsp',note:'Bee says \u00bd to \u00be tsp of concentrate for each tbsp of pulp, to taste. No soaking needed.',src:'Rasa Malaysia'},{n:'lime juice, to taste',note:'Bee\u2019s suggestion to a reader; no cook has reported trying it.',src:'Rasa Malaysia'}]},
    pnut:{must:'It\u2019s a peanut sauce. Bee doesn\u2019t recommend peanut butter instead.'},
    skew:{must:'You need something to thread the chicken on.'}
  },
  prep:[
    {t:'Soak the skewers',who:'kid',kid:'Lay the skewers in a tray of cold water to soak for 2 hours, so they don\u2019t burn.',use:[['skew',1]]},
    {t:'Measure the marinade spices',who:'kid',kid:'Measure the turmeric, ground coriander, chilli powder, salt and sugar for the marinade into a small bowl.',use:[['tur',1],['cor',1],['chp',1],['salt',1],['sugar',1]]},
    {t:'Peel the shallots and garlic',who:'kid',kid:'Peel the shallots and garlic, keeping the ones for the marinade and the ones for the sauce in two piles.',use:[['shal',1],['garlic',1],['sshal',1],['sgarlic',1]]}
  ],
  steps:[
    {t:'Cut the chicken',who:'grown',lv:4,why:'raw meat and a sharp knife',kid:'The chicken gets cut into small cubes.',
     d:'Cut the chicken into small, even cubes so they all cook at the same speed. A mix of thigh and breast works well.',use:[['chicken',1]]},
    {t:'Blend the marinade',who:'both',why:'sharp blender blades',kid:'Tip everything into the blender and press the button with a grown-up.',
     d:'Trim the lemongrass to its white part, bash it with the back of a knife and slice it. Blend it with the oil, garlic, shallots, turmeric, ground coriander, chilli powder, salt and sugar until very fine, adding a little water if the blender needs help.',
     use:[['moil',1],['lg',1],['garlic',1],['shal',1],['tur',1],['cor',1],['chp',1],['salt',1],['sugar',1]]},
    {t:'Marinate the chicken',who:'both',why:'raw meat',kid:'Mix the chicken and marinade with a spoon, then wash your hands.',
     d:'Mix the chicken with the marinade until every piece is coated. Cover and refrigerate for at least 6 hours, or overnight.',use:[['Chicken (from step 1)'],['Marinade (from step 2)']]},
    {t:'Thread the skewers',who:'both',why:'raw meat',kid:'Push a few pieces of chicken onto each skewer, packed close together. Wash your hands after.',
     d:'Thread 3 to 4 pieces of chicken onto each soaked skewer, pushing them close together so the edges don\u2019t dry out.',use:[['skew',1],['Chicken (from step 3)']]},
    {t:'Soak the chillies and crush the peanuts',who:'both',why:'chilli seeds sting, and the blades are sharp',kid:'Pulse the peanuts in the food processor with a grown-up until crumbly, not pasty.',
     d:'Cut the dried chillies open, shake out the seeds and soak the chillies in warm water. Meanwhile grind the peanuts in a food processor, or crush them with a mortar and pestle, until fine. Stop before they turn pasty, or the sauce will be pasty too.',use:[['pnut',1],['Dried chillies (used in step 7)']]},
    {t:'Make the tamarind juice',who:'kid',kid:'Soak the tamarind in the warm water, then squish it with your fingers and squeeze out the juice. Throw away the seeds.',
     d:'Soak the tamarind in the warm water for about 15 minutes. Squeeze it to get the juice out, then strain it and throw away the pulp and seeds.',use:[['tam',1],['twater',1]]},
    {t:'Blend the spice paste',who:'both',why:'sharp blender blades',kid:'Press the blender button with a grown-up until the paste is smooth.',
     d:'Cut the lemongrass for the sauce into 3 long strips. Drain the chillies. Roughly chop the chillies, garlic, shallots, galangal and one strip of lemongrass, then blend until very fine with a few spoonfuls of water. Keep the other two strips of lemongrass.',
     use:[['chilli',1],['sgarlic',1],['sshal',1],['gal',1],['slg',1,'cut into 3 strips: 1 for the paste, 2 kept for the sauce']]},
    {t:'Cook the peanut sauce',who:'grown',lv:5,why:'hot oil spits',kid:'The paste sizzles in oil, then the peanuts and tamarind go in and it thickens.',
     d:'Heat the oil in a saucepan over a medium heat. Fry the spice paste with the two strips of lemongrass, stirring, until it smells fragrant and spicy. Stir in the peanuts, water, tamarind juice, salt, sugar, ground coriander and kecap manis. Turn the heat to medium-low and keep stirring for 5 to 10 minutes, until it thickens and the oil starts to separate. Let it cool to room temperature. If it\u2019s too thick, stir in a little more water.',
     use:[['soil',1],['slg',0,'the 2 strips kept from step 7'],['water',1],['ssalt',1],['ssugar',1],['scor',1],['kecap',1],['Spice paste (from step 7)'],['Peanuts and tamarind juice (from steps 5 and 6)']]},
    {t:'Cut the cucumber and onion',who:'grown',lv:4,why:'a sharp knife',kid:'The cucumber gets cut into chunks and the onion into quarters.',
     d:'Cut the cucumber into small pieces and the onion into quarters.',use:[['cuc',1],['onion',1]]},
    {t:'Grill the satay',who:'grown',lv:6,why:'a hot BBQ',kid:'The skewers sizzle on the BBQ, getting brushed with oil as they cook.',
     d:'Grill the skewers on a hot BBQ or over charcoal for 2 to 3 minutes a side, until cooked through and a little charred, brushing them with oil as they cook. No BBQ? Bake them on a tray at 200\u00b0C for 15 to 20 minutes, turning halfway; air fry them at 200\u00b0C for 10 to 12 minutes, turning halfway; or cook them in an oiled grill pan over a medium-high heat for 3 to 4 minutes a side. Trim off any burnt bits.',
     use:[['boil',null,'for brushing'],['Skewers (from step 4)']]}
  ],
  topping:{who:'kid',t:'Serve hot with the peanut sauce, cucumber and onion.',kid:'Pour the peanut sauce into a bowl and put the cucumber and onion on the side.',use:[['Peanut sauce (from step 8)'],['Cucumber and onion (from step 9)']]},
  ahead:[['The night before','Marinate the chicken overnight for the most flavour.'],['Peanut sauce','Bee says it keeps in the fridge for a week, or freeze it. Warm it in the microwave.']],
  leave:'For little ones, use fewer dried chillies in the sauce and less chilli powder in the marinade: one cook found the sauce too hot with very hot chillies.',
  notes:'Bee brushes the satay with oil that has had a bashed lemongrass stalk soaked in it. Pack the chicken tightly on the skewers so the edges stay juicy.'
},
/* SRI LANKAN CHICKEN CURRY: from The Flavor Bender (Dini Kodippili),
   in our own words. */
{
  id:'sri-lankan-chicken-curry',
  title:'Sri Lankan chicken curry',
  cuisine:'Sri Lankan',
  meals:['Dinner'],
  credit:'From The Flavor Bender (Dini Kodippili), who was born in Sri Lanka and grew up in New Zealand.',
  link:'https://www.theflavorbender.com/sri-lankan-chicken-curry/',
  why:'4.96 stars from 264 ratings (501 comments and replies). Read 22 Dec 2026. Of about 45 comments read, about 30 were from people who had cooked it. Many make it every week or month, some for years, and call it the best curry they\u2019ve made at home. It worked with drumsticks, boneless thighs, carton coconut milk, in a slow cooker and an Instant Pot, and without curry leaves. Two cooks found it spicy (one said too spicy for their kids), and one cook who slow-cooked it needed a little more sugar to balance the lime. Nobody reported a mistake in the recipe.',
  fix:'Nothing changed. Dini\u2019s card puts about half the sugar in while cooking and keeps the rest for tasting at the end, so we do the same. Ginger is written as about 1 tbsp minced, from a 2.5 cm (1-inch) piece.',
  blurb:'Bone-in chicken simmered in roasted curry powder, cinnamon, curry leaves, tomato and a splash of coconut milk. Even better the next day.',
  serves:6,
  each:'a ladle of curry over rice each',
  colour:'#9a3412',
  allergens:[],
  groups:[
    ['Curry',[[2,'tbsp','vegetable-oil','oil','or coconut oil (up to 3 tbsp)'],[0.5,'','brown-onion','onion','diced'],[4,'','garlic','garlic','minced'],[1,'tbsp','ginger','ginger','minced'],[7,'','curry-leaf','cl'],[2.5,'tbsp','sri-lankan-curry-powder','cp','roasted or unroasted'],[1,'','cinnamon-stick','cin','Ceylon if you can get it'],[0.5,'tsp','salt','salt'],[1,'tsp','cayenne','cay','or Kashmiri chilli powder'],[1,'tbsp','paprika','pap','not smoked'],[900,'g','chicken-pieces','chicken'],[2,'','green-chilli','gch'],[200,'g','roma-tomato','tom','about 3 small'],[2,'tsp','brown-sugar','sugar'],[2,'tsp','lime-juice','acid','or apple cider vinegar'],[120,'ml','coconut-milk','cm','full-fat'],[120,'ml','water','water']]]
  ],
  alt:{
    cp:{must:'It\u2019s the heart of the curry.',swaps:[{n:'Madras curry powder',r:1,u:'tbsp',note:'Dini says it works but tastes different. Start with half the sugar and add more at the end. Avoid blends that are mostly turmeric, garlic powder or onion powder.',src:'The Flavor Bender'}]},
    cl:{skip:'A little less fragrant. A cook made it without them and said it still tasted great.',swaps:[{n:'dried curry leaves',src:'The Flavor Bender'},{n:'bay leaves',note:'2 bay leaves instead of the curry leaves.',src:'The Flavor Bender'},{n:'a pandan leaf',src:'The Flavor Bender'}]},
    cin:{must:'It\u2019s part of the Sri Lankan flavour.',swaps:[{n:'ground cinnamon',r:0.5,u:'tsp',src:'The Flavor Bender'}]},
    cay:{skip:'Much milder; the paprika still gives the colour.',swaps:[{n:'less cayenne, with a little more paprika',r:0.5,u:'tsp',note:'Dini\u2019s milder version: a quarter to a half of the cayenne.',src:'The Flavor Bender'}]},
    gch:{skip:'Milder.'},
    chicken:{must:'It\u2019s a chicken curry.',swaps:[{n:'boneless chicken thighs',r:1,u:'g',note:'Quicker, but Dini says the bones give the gravy more flavour.',src:'The Flavor Bender'}]},
    cm:{must:'It softens the heat.',swaps:[{n:'water',r:1,u:'ml',note:'Dini says this makes a spicier curry.',src:'The Flavor Bender'}]},
    acid:{must:'It balances the sweetness.',swaps:[{n:'apple cider vinegar',r:1,u:'tsp',src:'The Flavor Bender'}]}
  },
  prep:[
    {t:'Measure the spices',who:'kid',kid:'Measure the curry powder, cayenne and paprika into a small bowl, and pull the curry leaves off their stalk. Add the cinnamon stick.',use:[['cp',1],['cay',1],['pap',1],['cl',1],['cin',1]]},
    {t:'Measure the liquids',who:'kid',kid:'Measure the coconut milk, water and lime juice into a jug.',use:[['cm',1],['water',1],['acid',1]]},
    {t:'Wash the tomatoes and chillies',who:'kid',kid:'Wash the tomatoes and green chillies under cool water.',use:[['tom',1],['gch',1]]}
  ],
  steps:[
    {t:'Cut the chicken',who:'grown',lv:4,why:'raw meat and a heavy knife',kid:'The chicken gets cut into small pieces.',
     d:'Cut the chicken into fairly small pieces of a similar size: halve big thighs, and cut breasts into 3 or more pieces. A butcher can chop bone-in pieces for you.',use:[['chicken',1]]},
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The onion gets diced, the garlic and ginger chopped fine, and the tomatoes cubed.',
     d:'Dice the onion, mince the garlic and ginger, cut the tomatoes into cubes and slit the chillies.',use:[['onion',1],['garlic',1],['ginger',1],['tom',1],['gch',1]]},
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The onion, garlic and ginger soften in the oil.',
     d:'Heat the oil in a large saucepan over a medium heat and cook the onion until it starts to soften. Add the garlic and ginger and cook until the garlic is soft, without letting it burn.',use:[['oil',1],['Onion, garlic and ginger (from step 2)']]},
    {t:'Toast the spices',who:'grown',lv:5,why:'the pot is hot',kid:'Tip in your bowl of spices. Smell how good it gets!',
     d:'Add the curry powder, cayenne, paprika, cinnamon and curry leaves, and stir for a few minutes until they smell fragrant.',use:[['cp',1],['cay',1],['pap',1],['cin',1],['cl',1]]},
    {t:'Coat the chicken',who:'grown',lv:5,why:'the pot is hot',kid:'The chicken and tomatoes get stirred through the spices.',
     d:'Add the chicken, tomatoes, chillies, salt and half the sugar. Stir to coat, then cook with the lid off over a medium-high heat for 10 minutes, stirring often.',use:[['salt',1],['sugar',0.5],['Chicken (from step 1)'],['Tomatoes and chillies (from step 2)']]},
    {t:'Simmer',who:'grown',lv:5,why:'the pot is hot',kid:'Pour in your jug. Then the curry bubbles gently with the lid on.',
     d:'Pour in the coconut milk, water and lime juice and bring to the boil. Cover, turn the heat down and simmer for about 20 minutes, stirring now and then. Use a little less water if you like a thicker gravy.',use:[['cm',1],['water',1],['acid',1]]},
    {t:'Check and taste',who:'both',why:'the pot is hot',kid:'Taste with a grown-up: does it need a little more sugar or salt?',
     d:'Check the chicken is cooked right through. Taste, and add the rest of the sugar or a little more salt if it needs it. If the gravy is thin, simmer with the lid off for 10 minutes or more. Let it cool a little before serving.',use:[['sugar',0.5,'only if it needs it']]}
  ],
  topping:{who:'kid',t:'Serve with rice or roti.',kid:'Scoop rice into the bowls.',use:[['Rice or roti']]},
  ahead:[['The night before','Dini says it tastes even better the next day: cool it, keep it in the fridge overnight and reheat it.']],
  leave:'For children, Dini suggests using a quarter to a half of the cayenne and a little more paprika. One cook found the full amount too hot for their kids.',
  notes:'Dini makes a roasted Sri Lankan curry powder too, and the recipe is on The Flavor Bender. Serve with rice, a dhal and a vegetable curry for a Sri Lankan spread.'
},
/* MANGO STICKY RICE: Thai khao niao mamuang, from Hot Thai Kitchen
   (Pailin Chongchitnant), in our own words. */
{
  id:'mango-sticky-rice',
  title:'Mango sticky rice (khao niao mamuang)',
  cuisine:'Thai',
  meals:['Desserts','Snacks'],
  credit:'Based on Hot Thai Kitchen\u2019s mango sticky rice (\u0e02\u0e49\u0e32\u0e27\u0e40\u0e2b\u0e19\u0e35\u0e22\u0e27\u0e21\u0e30\u0e21\u0e48\u0e27\u0e07) by Pailin Chongchitnant.',
  link:'https://hot-thai-kitchen.com/mango-sticky-rice',
  why:'The page has no star rating. Read 22 Dec 2026. Pailin grew up in Thailand and trained as a chef. Of about 26 reader comments read, around 11 were from people who had cooked it. They say it came out well and tasted authentic, including one cook who made it twice for a kindergarten class and one whose first-ever sticky rice it was. One cook adds makrut lime leaves to the sauce. One cook said the rice often goes mushy; the site team said to rinse it 4 to 5 times, soak it overnight and steam it for 20 to 23 minutes, but that cook didn\u2019t report back. Another found mangoes outside Thailand less sweet.',
  fix:'Nothing changed. The page gives cup amounts and no number of serves, so we converted to grams and millilitres and guessed it feeds 4. The coloured-rice options are left out.',
  blurb:'Chewy sticky rice soaked in sweet coconut milk, with a salty coconut sauce, crunchy mung beans and ripe mango. Thailand\u2019s favourite dessert.',
  serves:4,
  each:'a mound of rice and half a mango or more',
  colour:'#ca8a04',
  allergens:[],
  groups:[
    ['Sticky rice',[[200,'g','glutinous-rice','rice','long grain'],[160,'ml','coconut-milk','rcm'],[100,'g','white-sugar','sugar'],[0.5,'tsp','salt','rsalt'],[1,'','pandan-leaf','pandan','tied in a knot (optional)'],[null,'','Steamer and a thin, damp cloth','gear']]],
    ['Salty coconut sauce',[[120,'ml','coconut-milk','scm'],[0.25,'tsp','salt','ssalt'],[1,'tsp','rice-flour','flour'],[1,'tbsp','water','water']]],
    ['Crunchy topping and fruit',[[2,'tbsp','split-mung-bean','mung'],[480,'ml','water','mwater','for the beans'],[null,'','vegetable-oil','oil','a little, for the pan'],[3,'','mango','mango','ripe|sweet and fragrant']]]
  ],
  alt:{
    rice:{must:'Only glutinous rice goes sticky like this.'},
    pandan:{skip:'Pailin says it\u2019s optional.'},
    mung:{skip:'No crunch on top. Pailin says they\u2019re optional.'},
    flour:{must:'It thickens the sauce.',swaps:[{n:'cornflour',r:0.75,u:'tsp',note:'Pailin says use a little less than the rice flour.',src:'Hot Thai Kitchen'}]},
    mango:{must:'It\u2019s the other half of the dish.'}
  },
  prep:[
    {t:'Rinse the rice',who:'kid',kid:'Rinse the rice in a bowl of water, swishing it with your hand, until the water is nearly clear (4 or 5 changes of water).',use:[['rice',1]]},
    {t:'Rinse the mung beans',who:'kid',kid:'Rinse the mung beans in a sieve under cool water.',use:[['mung',1]]},
    {t:'Mix the sauce',who:'kid',kid:'Whisk the rice flour and water for the sauce until smooth, then stir in the coconut milk and salt for the sauce.',use:[['flour',1],['water',1],['scm',1],['ssalt',1]]}
  ],
  steps:[
    {t:'Soak the rice',who:'kid',kid:'Cover the rice with fresh water and leave it to soak for at least 4 hours.',
     d:'Cover the rinsed rice with room-temperature water and soak for at least 4 hours, or overnight.',use:[['rice',1]]},
    {t:'Steam the rice',who:'grown',lv:5,why:'steam burns',kid:'The rice gets wrapped in a cloth and steamed until soft.',
     d:'Drain the rice very well. Lay a damp (not dripping) muslin or thin tea towel in the steamer basket, spread the rice on it and fold the cloth over, leaving gaps for the steam. Steam over boiling water for 20 to 25 minutes, until soft and see-through.',use:[['Rice (from step 1)']]},
    {t:'Warm the sweet coconut milk',who:'grown',lv:5,why:'the pan is hot',kid:'The coconut milk, sugar and salt warm up until they just bubble.',
     d:'While the rice steams, heat the coconut milk, sugar, salt and pandan leaf for the rice in a small pan over a medium heat until it just starts to bubble. Turn off the heat and cover it. Don\u2019t let it boil down.',use:[['rcm',1],['sugar',1],['rsalt',1],['pandan',1]]},
    {t:'Soak the rice in the syrup',who:'grown',lv:5,why:'hot rice and syrup',kid:'The hot rice drinks up the sweet coconut milk while it rests.',
     d:'Reheat the sweet coconut milk until steaming. Tip the hot rice into a bowl, pour the hot coconut milk over straight away and stir to break up any lumps. Cover and rest for 20 minutes, then gently fold the rice from the bottom up and rest it for at least 20 minutes more.',use:[['Rice (from step 2)'],['Sweet coconut milk (from step 3)']]},
    {t:'Cook the salty sauce',who:'grown',lv:5,why:'the pan is hot',kid:'The sauce gets stirred until it bubbles and thickens.',
     d:'Pour the sauce mix into a small pan and heat it over a medium-high heat, stirring all the time, until it boils and thickens. Let it cool completely; it thickens more as it cools.',use:[['flour',1],['water',1],['scm',1],['ssalt',1]]},
    {t:'Toast the mung beans',who:'grown',lv:5,why:'the pan is hot',kid:'The mung beans soften, then get toasted until crunchy and golden.',
     d:'Put the mung beans in a pot with the water, bring to a simmer, then take it off the heat, cover and leave for 10 minutes. Drain, rinse and pat dry on paper towels. Toast them in a lightly oiled frying pan over a medium-high heat, stirring, until dry, crunchy and lightly golden. Let them cool.',use:[['mung',1],['mwater',1],['oil',null,'a little']]},
    {t:'Cut the mangoes',who:'grown',lv:4,why:'a sharp knife and a slippery stone',kid:'The mangoes get peeled and sliced.',
     d:'Peel the mangoes just before serving and slice the flesh off the stones.',use:[['mango',1]]}
  ],
  topping:{who:'kid',t:'Serve the rice with the sauce, mung beans and mango.',kid:'Spoon rice onto each plate, drizzle on the sauce, sprinkle the crunchy beans on top and lay the mango beside it.',use:[['Rice, sauce, mung beans and mango']]},
  ahead:[['Crunchy beans','Pailin says the toasted mung beans keep for a month in an airtight jar.'],['Leftovers','Best eaten the same day. Pailin says the rice keeps 3 days in the fridge, well wrapped: reheat it until steaming (in the microwave under a damp paper towel) to soften it again. Keep the sauce in the fridge, and don\u2019t peel the mangoes until you serve.']],
  notes:'Pailin likes carton coconut milk here rather than canned, and not coconut cream. Pick small, golden, sweet mangoes (Ataulfo or honey types) and let them ripen until a little wrinkly; Pailin says to avoid big, round, red-skinned ones.'
},
/* BIBIMBAP: Korean mixed rice, from Maangchi, made with the quick-version
   toppings and cooked options, in our own words. */
{
  id:'bibimbap',
  title:'Bibimbap (Korean mixed rice bowls)',
  cuisine:'Korean',
  meals:['Dinner','Lunch'],
  credit:'Based on Maangchi\u2019s bibimbap (\ube44\ube54\ubc25). Maangchi (Emily Kim) is a Korean cook and cookbook writer.',
  link:'https://www.maangchi.com/recipe/bibimbap',
  why:'4.9 stars from 1,143 ratings (428 comments). Read 22 Dec 2026. Of about 52 comments read, about 37 were from people who had cooked it. They call it worth the effort and a family favourite, for birthdays, Easter and weekly meal prep. Many left out the fernbrake and bellflower root because they couldn\u2019t find them, swapped in mushrooms or tofu, or used a fried egg instead of a raw yolk; one cooked the beef lightly. One cook\u2019s bowl tasted bitter, which another cook put down to under-soaked fernbrake or old sprouts. Nobody reported a mistake in the recipe.',
  fix:'We left out the fernbrake (gosari) and bellflower root (doraji): they\u2019re hard to find in NZ and need a day of soaking, Maangchi\u2019s quick version doesn\u2019t need them, and many cooks left them out. For children we use Maangchi\u2019s cooked options: the beef is pan-fried and the egg is fried sunny side up, instead of raw. Cup and ounce amounts converted to metric.',
  blurb:'Warm rice topped with little piles of seasoned vegetables, beef and a fried egg, then mixed with gochujang and sesame oil. Kids can season the vegetables.',
  serves:4,
  each:'one big bowl each',
  colour:'#be123c',
  allergens:[['egg',['egg']],['soy',['spr','soy','gochu']],['wheat (gluten) (in most soy sauce and gochujang)',['soy','gochu']],['sesame',['spro','spino','spinss','zuco','cuco','beefo','beefss','topo','topss']]],
  groups:[
    ['Rice',[[400,'g','short-grain-rice','rice'],[480,'ml','water','water']]],
    ['Soybean sprouts and soup',[[340,'g','soybean-sprouts','spr'],[960,'ml','water','swater','for cooking'],[2.5,'tsp','kosher-salt','sprsalt','for the cooking water'],[0.5,'tsp','kosher-salt','sprs2'],[1,'tsp','garlic','sprg','minced'],[2,'tsp','sesame-oil','spro'],[null,'','spring-onion','son','chopped, for the soup']]],
    ['Spinach',[[225,'g','spinach','spin'],[1,'tsp','garlic','sping','minced'],[1,'tsp','sesame-oil','spino'],[0.5,'tsp','kosher-salt','spins'],[1,'tsp','sesame-seed','spinss']]],
    ['Carrot and capsicum',[[1,'','carrot','car','large'],[null,'','salt','cars','a pinch'],[1,'','capsicum','cap','large red|'],[null,'','salt','caps','a pinch']]],
    ['Courgette',[[1,'','courgette','zuc','large'],[0.5,'tsp','kosher-salt','zucs'],[1,'tsp','garlic','zucg','minced'],[1,'tbsp','spring-onion','zucon','chopped'],[null,'','sesame-oil','zuco','a drop']]],
    ['Cucumber',[[1,'','telegraph-cucumber','cuc'],[0.25,'tsp','kosher-salt','cucs'],[0.5,'tsp','garlic','cucg','minced'],[null,'','sesame-oil','cuco','a few drops']]],
    ['Beef',[[225,'g','eye-fillet','beef','or flank steak'],[1,'tbsp','garlic','beefg','minced'],[1,'tbsp','light-soy','soy'],[1,'tbsp','honey','honey'],[2,'tsp','sesame-oil','beefo'],[1,'tsp','sesame-seed','beefss']]],
    ['To cook and serve',[[null,'','vegetable-oil','oil','for the pan'],[4,'','egg','egg'],[null,'','gochujang','gochu','about 1 tbsp a bowl'],[null,'','sesame-oil','topo','to drizzle'],[null,'','sesame-seed','topss','to sprinkle']]]
  ],
  alt:{
    spr:{must:'Maangchi counts the sprouts as a must-have.'},
    spin:{must:'Maangchi counts the spinach as a must-have.'},
    car:{skip:'Maangchi says carrot or capsicum, or both.'},
    cap:{skip:'Maangchi says carrot or capsicum, or both.'},
    zuc:{skip:'One less topping. Maangchi\u2019s quick version leaves it out.'},
    cuc:{skip:'One less topping. Maangchi\u2019s quick version leaves it out.'},
    beef:{skip:'Many cooks made it without beef.',swaps:[{n:'mushrooms or firm tofu',r:1,u:'g',note:'Cooks on Maangchi\u2019s page did this and liked it.',src:'Cooks on Maangchi\u2019s page'}]},
    egg:{must:'Maangchi calls it unskippable.'},
    gochu:{must:'Maangchi calls it unskippable. Children can add just a little.'}
  },
  prep:[
    {t:'Rinse the rice',who:'kid',kid:'Rinse the rice in a bowl, rubbing it between your hands, until the water runs fairly clear.',use:[['rice',1]]},
    {t:'Wash the sprouts and spinach',who:'kid',kid:'Rinse the soybean sprouts and spinach in cool water and pick out any brown bits.',use:[['spr',1],['spin',1]]},
    {t:'Mix the beef seasoning',who:'kid',kid:'Measure the garlic, soy sauce, honey, sesame oil and sesame seeds for the beef into a bowl and stir.',use:[['beefg',1],['soy',1],['honey',1],['beefo',1],['beefss',1]]}
  ],
  steps:[
    {t:'Cook the rice',who:'grown',lv:5,why:'a boiling pot',kid:'The rice soaks, then bubbles and steams in a covered pot.',
     d:'Put the rinsed rice and the water in a heavy pot and leave it to soak for 30 minutes. Cook over a medium-high heat for 7 to 8 minutes, until the top bubbles hard. Stir once or twice, cover, turn the heat to very low and cook for about 10 minutes more. Take it off the heat, fluff it up and keep it covered.',use:[['rice',1],['water',1]]},
    {t:'Cook the sprouts and soup',who:'grown',lv:5,why:'a boiling pot',kid:'The sprouts cook in salty water, which becomes the soup.',
     d:'Put the sprouts, water and salt in a pot, cover and cook over a medium-high heat for 20 minutes. Lift most of the sprouts out with tongs, leaving a small handful in the pot: that pot is your soup.',use:[['spr',1],['swater',1],['sprsalt',1]]},
    {t:'Season the sprouts',who:'kid',kid:'When the sprouts are cool enough to touch, mix in the salt, garlic and sesame oil for the sprouts.',
     d:'Mix the drained sprouts with the salt, garlic and sesame oil.',use:[['sprs2',1],['sprg',1],['spro',1]]},
    {t:'Blanch the spinach',who:'grown',lv:5,why:'boiling water',kid:'The spinach wilts in boiling water, then gets cooled and squeezed.',
     d:'Blanch the spinach in boiling water until just wilted, rinse it in cold water and squeeze out the water with your hands. Chop it.',use:[['spin',1]]},
    {t:'Season the spinach',who:'kid',kid:'Mix the spinach with the garlic, sesame oil, salt and sesame seeds for the spinach.',
     d:'Mix the chopped spinach with the garlic, sesame oil, salt and sesame seeds.',use:[['sping',1],['spino',1],['spins',1],['spinss',1]]},
    {t:'Cut and salt the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The carrot, capsicum, courgette and cucumber get cut thin, and some get a sprinkle of salt.',
     d:'Cut the carrot into matchsticks and toss with a pinch of salt. Cut the capsicum into strips. Cut the courgette into matchsticks and toss with its salt. Halve the cucumber lengthwise, slice it thinly and toss with its salt. Leave the salted vegetables for 5 to 10 minutes to give up their water.',
     use:[['car',1],['cars',null,'a pinch'],['cap',1],['zuc',1],['zucs',1],['cuc',1],['cucs',1]]},
    {t:'Season the beef',who:'grown',lv:4,why:'raw meat and a sharp knife',kid:'The beef gets cut into thin strips and mixed with your seasoning.',
     d:'Cut the beef into matchsticks and mix it with the seasoning. Keep it in the fridge until you cook it.',use:[['beef',1],['beefg',1],['soy',1],['honey',1],['beefo',1],['beefss',1]]},
    {t:'Fry the vegetables',who:'grown',lv:5,why:'the pan is hot',kid:'Each vegetable sizzles on its own for a minute.',
     d:'Heat a little oil in a frying pan over a medium-high heat and cook each vegetable on its own, wiping the pan between them. Carrot: squeeze it dry and cook for about 1 minute. Cucumber: squeeze it dry and cook for 30 seconds with its garlic and sesame oil. Capsicum: cook for 30 seconds with a pinch of salt. Courgette: squeeze it dry and cook for about 1 minute with its garlic, spring onion and sesame oil, until a little soft.',
     use:[['oil',null,'a little for each'],['cucg',1],['cuco',null,'a few drops'],['caps',null,'a pinch'],['zucg',1],['zucon',1],['zuco',null,'a drop'],['Vegetables (from step 6)']]},
    {t:'Cook the beef and eggs',who:'grown',lv:5,why:'the pan is hot',kid:'The beef browns, then the eggs fry sunny side up.',
     d:'In the same pan, fry the beef until browned and just cooked. Then fry the eggs sunny side up.',use:[['egg',1],['Beef (from step 7)']]},
    {t:'Heat the soup',who:'grown',lv:5,why:'hot soup',kid:'The sprout soup gets warmed up with spring onion.',
     d:'Reheat the sprout soup and add the chopped spring onion.',use:[['son',null,'to taste']]}
  ],
  topping:{who:'kid',t:'Build the bowls and mix.',kid:'Put rice in each bowl, arrange the vegetables and beef on top in a circle, and finish with an egg, a little gochujang, a drizzle of sesame oil and some sesame seeds. Mix it all up with a spoon to eat.',use:[['gochu',null,'about 1 tbsp a bowl'],['topo',null,'a drizzle'],['topss',null,'a sprinkle'],['Rice, vegetables, beef and eggs']]},
  notes:'Serve with kimchi on the side. Maangchi says to mix everything well with a spoon before eating.'
}
);
