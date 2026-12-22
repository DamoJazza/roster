var RECIPES=window.RECIPES||[];
RECIPES.push(
/* GYERAN-MARI: Korean rolled omelette. Based on Maangchi's recipe,
   written in our own words. */
{
  id:'gyeran-mari',
  title:'Korean rolled omelette (gyeran-mari)',
  cuisine:'Korean',
  meals:['Breakfast','Sides'],
  credit:'Based on Maangchi\u2019s rolled omelette (\uacc4\ub780\ub9d0\uc774).',
  link:'https://www.maangchi.com/recipe/gyeran-mari',
  why:'4.9 out of 5 from 293 votes, read 22 Dec 2026. Of about 90 comments read (three comment pages), around 21 were from people who had made this omelette; many others were about steamed egg. They say it tastes good and is easy, and several pack it in lunchboxes. The only trouble was the shape: a few got a round roll instead of a neat block, and one cook\u2019s egg stuck in a cast iron pan. Maangchi\u2019s answer was to use a non-stick pan, which the recipe already asks for, and to keep practising. Nobody said it was too salty. The page doesn\u2019t say how many it serves; 4 eggs make one roll, about 2 serves with rice.',
  fix:'Nothing changed.',
  blurb:'A soft, layered egg roll with tiny bits of onion and capsicum, sliced to show its spiral. Lovely for breakfast or in a lunchbox.',
  serves:2,
  each:'half a roll each',
  colour:'#ca8a04',
  allergens:[['egg',['egg']]],
  groups:[
    ['Omelette',[[4,'','egg','egg','large|'],[1,'tsp','kosher-salt','salt'],[0.5,'','brown-onion','onion','medium|finely minced'],[0.25,'tsp','black-pepper','pep','or white pepper'],[1,'tbsp','capsicum','gcap','green|finely minced, if you like'],[1,'tbsp','capsicum','rcap','red|finely minced, if you like'],[2,'tbsp','vegetable-oil','oil','you may not need it all']]]
  ],
  alt:{
    egg:{must:'It\u2019s an omelette!'},
    salt:{must:'Without it the egg tastes flat. If you only have fine salt, use a little less and taste, as it\u2019s saltier by the spoonful.'},
    onion:{skip:'A plainer, smoother roll.'},
    pep:{skip:'Milder.',swaps:[{n:'white pepper',r:1,u:'tsp',src:'Maangchi'}]},
    gcap:{skip:'Less colour inside.'},
    rcap:{skip:'Less colour inside.',swaps:[{n:'carrot, finely minced',r:1,u:'tbsp',src:'Maangchi'}]},
    oil:{must:'It stops the egg sticking.'}
  },
  prep:[
    {t:'Crack the eggs',who:'both',kid:'With a grown-up close by, crack the eggs into a bowl, then wash your hands.',use:[['egg',1]]},
    {t:'Measure the seasoning',who:'kid',kid:'Measure the salt and pepper, and pour the oil into a small bowl with a pastry brush.',use:[['salt',1],['pep',1],['oil',1]]},
    {t:'Wash the capsicum',who:'kid',kid:'Wash the capsicum under cool water and dry it.',use:[['gcap',1],['rcap',1]]}
  ],
  steps:[
    {t:'Mince the veges',who:'grown',lv:4,why:'a sharp knife',kid:'The onion and capsicum get chopped very, very small.',
     d:'Chop the onion and capsicum as finely as you can, so the bits don\u2019t tear the thin egg layers.',use:[['onion',1],['gcap',1],['rcap',1]]},
    {t:'Mix the eggs',who:'both',kid:'Beat the eggs with the salt, then stir in the veges and pepper.',
     d:'Add the salt to the eggs and beat well with a fork or whisk. Stir in the onion, capsicum and pepper.',use:[['egg',1],['salt',1],['pep',1],['Chopped veges (from step 1)']]},
    {t:'Pour the first layer',who:'grown',lv:5,why:'the pan is hot',kid:'A thin sheet of egg cooks in the pan.',
     d:'Heat a large non-stick frying pan over a medium heat, then turn it down to low. Brush it with oil. Pour in about a third of the egg and tip the pan to spread it into a thin rectangle. Cook for 1 to 2 minutes, until the bottom has set but the top is still a little runny.',use:[['oil',1/3],['Egg mix (from step 2)']]},
    {t:'Make the first roll',who:'grown',lv:5,why:'the pan is hot',kid:'Roll the egg up like a sleeping bag.',
     d:'Lift one short edge with a spatula and roll the egg up towards the other side. Brush oil on the empty part of the pan and slide the roll back to the start.',use:[['oil',1/3]]},
    {t:'Add a second layer',who:'grown',lv:5,why:'the pan is hot',kid:'More egg goes in and gets rolled up too.',
     d:'Pour in half of the egg that\u2019s left, letting it run under the roll. When the bottom has set and the top is still slightly runny, roll the whole thing back over the new layer. Brush the pan with the last of the oil and push the roll back to the start.',use:[['oil',1/3]]},
    {t:'Finish the roll',who:'grown',lv:5,why:'the pan is hot',kid:'The last egg goes in, then the roll gets browned on every side.',
     d:'Pour in the rest of the egg and roll it up again once it sets. Turn the heat to its lowest and cook the roll on each of its four sides for 3 to 4 minutes in all, so it holds a neat block shape.',use:[]},
    {t:'Shape and slice',who:'grown',lv:4,why:'a sharp knife',kid:'Once it\u2019s cool, it gets sliced to show the spiral.',
     d:'Move it to a board. If you have a bamboo sushi mat, wrap it and press it gently into a neater block. Leave it for 5 minutes, then cut it across into slices 1.5 to 2 cm thick. Serve with rice.',use:[]}
  ],
  ahead:[['Lunchbox','Cooks pack it in lunchboxes. Maangchi says keep it in the fridge for up to 2 days, and don\u2019t freeze it.']],
  notes:'A round roll tastes just as good: cooks say the neat shape comes with practice, and a non-stick pan helps most.'
},
/* TOMATO AND EGG STIR-FRY: from Red House Spice (Wei Guo), in our own words. */
{
  id:'tomato-egg-stir-fry',
  title:'Tomato and egg stir-fry',
  cuisine:'Chinese',
  meals:['Dinner','Lunch'],
  credit:'Based on Red House Spice\u2019s tomato egg stir-fry (\u756a\u8304\u7092\u86cb) by Wei Guo.',
  link:'https://redhousespice.com/tomato-egg-stir-fry/',
  why:'5 out of 5 from 107 votes, read 22 Dec 2026. Wei Guo grew up in China and writes about Chinese home cooking. Of about 31 comments read (the newest page and the oldest page), around 8 were from people who had cooked it. They call it quick and tasty with fluffy eggs, and say the pinch of sugar balances the sour tomato; one made it for breakfast and one said adding water to the eggs makes them more tender. One cook used cherry tomatoes and liked it. One household didn\u2019t take to it, without saying why. Nobody reported a mistake in the recipe. (The Woks of Life\u2019s version has a high rating too, but its comments wouldn\u2019t load to read.)',
  fix:'Nothing changed.',
  blurb:'China\u2019s favourite home-cooked dish: soft scrambled egg in a sweet-and-sour tomato sauce, ready in ten minutes. Spoon it over rice.',
  serves:2,
  each:'half each, over rice',
  colour:'#dc2626',
  allergens:[['egg',['egg']]],
  groups:[
    ['Stir-fry',[[4,'','tomato','tom','medium ripe|about 310 g'],[4,'','egg','egg'],[2,'tbsp','water','ewater','for the eggs'],[2,'tbsp','vegetable-oil','oil'],[3,'','garlic','garlic','sliced'],[60,'ml','water','twater','for the tomatoes'],[0.5,'tsp','salt','salt'],[null,'','white-sugar','sugar','a pinch'],[0.5,'','spring-onion','son','finely chopped']]],
    ['To serve',[[null,'','jasmine-rice','rice','steamed, or noodles']]]
  ],
  alt:{
    tom:{must:'They make the sauce.'},
    egg:{must:'It\u2019s half the dish.'},
    ewater:{skip:'The eggs are a little firmer.'},
    garlic:{skip:'A milder sauce.'},
    sugar:{skip:'A touch more sour.'},
    son:{skip:'No green flecks.'},
    rice:{skip:'Eat it on its own.'}
  },
  prep:[
    {t:'Wash the tomatoes',who:'kid',kid:'Wash the tomatoes under cool water.',use:[['tom',1]]},
    {t:'Crack the eggs',who:'both',kid:'With a grown-up close by, crack the eggs into a bowl, then wash your hands.',use:[['egg',1]]},
    {t:'Measure the rest',who:'kid',kid:'Measure the two lots of water, the salt and the pinch of sugar.',use:[['ewater',1],['twater',1],['salt',1],['sugar',1]]}
  ],
  steps:[
    {t:'Cut the tomatoes',who:'grown',lv:4,why:'a sharp knife',kid:'The tomatoes get cut into bite-size pieces.',
     d:'Cut out the stems and chop the tomatoes into bite-size pieces. Peeling is optional: score a cross in the bottom, sit them in very hot water, then cold water, and the skin slips off.',use:[['tom',1]]},
    {t:'Beat the eggs',who:'both',kid:'Add the water and beat the eggs until they\u2019re all one yellow.',
     d:'Add the water to the eggs and beat until the whites and yolks are fully mixed.',use:[['egg',1],['ewater',1]]},
    {t:'Scramble the eggs',who:'grown',lv:5,why:'hot oil',kid:'The eggs puff up in the hot pan.',
     d:'Heat {1.5:tbsp} of the oil in a frying pan or wok over a high heat until very hot. Pour in the eggs and let the bottom set, then push the cooked edges in so the runny egg reaches the pan. Break it into bite-size pieces and tip it onto a plate.',use:[['oil',0.75],['Beaten eggs (from step 2)']]},
    {t:'Cook the tomatoes',who:'grown',lv:5,why:'the pan is hot',kid:'Pour in your water. The tomatoes go soft and saucy.',
     d:'Add the rest of the oil and fry the garlic over a medium heat until it smells good, without letting it burn. Add the tomatoes and stir-fry for about 20 seconds, then add the water and cook until the tomatoes are soft and a little mushy. For more sauce, add a splash more water and cook a little longer.',use:[['oil',0.25],['garlic',1],['twater',1],['Tomatoes (from step 1)']]},
    {t:'Bring it together',who:'grown',lv:5,why:'the pan is hot',kid:'Tip in the salt and sugar, then the egg goes back in.',
     d:'Put the egg back in with the salt, sugar and spring onion. Stir briefly and serve straight away over rice or noodles. If you used a carbon steel wok, tip it out promptly, as the tomato\u2019s acid can strip the wok\u2019s seasoning.',use:[['salt',1],['sugar',null,'a pinch'],['son',1]]}
  ],
  topping:{who:'kid',t:'Serve over steamed rice.',kid:'Spoon it over the rice.',use:[['rice',null,'as much as you like']]},
  notes:'Ripe, juicy tomatoes make the best sauce. Wei says cherry tomatoes aren\u2019t ideal (too much skin), though one cook liked them.'
},
/* OYAKODON: from Just One Cookbook (Namiko Hirasawa Chen), in our own words. */
{
  id:'oyakodon',
  title:'Oyakodon (chicken and egg rice bowl)',
  cuisine:'Japanese',
  meals:['Dinner','Lunch'],
  credit:'Based on Just One Cookbook\u2019s oyakodon (\u89aa\u5b50\u4e3c) by Namiko Hirasawa Chen.',
  link:'https://www.justonecookbook.com/oyakodon/',
  why:'4.72 out of 5 from 659 votes, read 22 Dec 2026. Nami is a Japanese cook who writes about Japanese home cooking. Of about 40 comments read (three comment pages), around 24 were from people who had cooked it. They call it a quick, cheap weeknight dinner that families love, even a child who doesn\u2019t like onion; several have made it many times. Cooks used spring onion instead of mitsuba, and some added mushrooms. Nobody found it too salty or too sweet. One cook found the egg hard to get just right; the site\u2019s answer is that the egg keeps cooking after the heat goes off, so take it off a little early.',
  fix:'Nothing changed.',
  blurb:'Chicken and onion simmered in a sweet soy and dashi sauce, then wrapped in softly set egg and slid over rice. A one-pan dinner in 25 minutes.',
  serves:2,
  each:'one big bowl each',
  colour:'#b45309',
  allergens:[['egg',['egg']],['soy',['soy']],['wheat (gluten) (in most soy sauce)',['soy']],['fish (most dashi is made with bonito)',['dashi']],['sesame (most shichimi has sesame seeds)',['shichimi']]],
  groups:[
    ['Chicken and egg',[[0.5,'','brown-onion','onion','about 113 g, sliced 6 mm thick'],[280,'g','chicken-thigh','chicken','trimmed, in bite-size pieces'],[1,'tbsp','sake','sake'],[3,'','egg','egg','large|at room temperature (or 4 for more egg)']]],
    ['Sauce',[[120,'ml','dashi','dashi'],[2,'tbsp','japanese-soy','soy'],[2,'tbsp','mirin','mirin'],[2,'tsp','white-sugar','sugar']]],
    ['To serve',[[500,'g','short-grain-rice','rice','cooked (about 2 rice-cooker cups before cooking)'],[4,'','mitsuba','mitsuba','in 1 cm pieces, or spring onion'],[null,'','shichimi','shichimi','if you like']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the \u201coya\u201d (parent) in the name.',swaps:[{n:'plant-based chicken',r:1,u:'g',note:'For a vegetarian bowl; use vegan dashi too.',src:'Just One Cookbook'}]},
    egg:{must:'It\u2019s the \u201cko\u201d (child) in the name.'},
    onion:{must:'It sweetens the sauce.'},
    sake:{skip:'A little less depth.',swaps:[{n:'Shaoxing wine or dry sherry',r:1,u:'tbsp',src:'Just One Cookbook'}]},
    dashi:{must:'It\u2019s the flavour of the sauce.',swaps:[{n:'vegan (kombu) dashi',r:1,u:'ml',note:'No fish.',src:'Just One Cookbook'}]},
    soy:{must:'It seasons the sauce.'},
    mirin:{must:'It gives the sauce its sweet shine.'},
    sugar:{skip:'A less sweet sauce.'},
    rice:{must:'It\u2019s a rice bowl.'},
    mitsuba:{skip:'No green on top.',swaps:[{n:'spring onion',r:1,u:'',note:'One spring onion is plenty.',src:'Just One Cookbook'}]},
    shichimi:{skip:'It\u2019s optional anyway.'}
  },
  prep:[
    {t:'Mix the sauce',who:'kid',kid:'Measure the dashi, soy sauce, mirin and sugar into a jug and stir until the sugar disappears.',use:[['dashi',1],['soy',1],['mirin',1],['sugar',1]]},
    {t:'Snip the greens',who:'kid',kid:'Snip the mitsuba or spring onion into short pieces with kitchen scissors.',use:[['mitsuba',1]]}
  ],
  steps:[
    {t:'Slice the onion',who:'grown',lv:4,why:'a sharp knife',kid:'The onion gets sliced into thin strips.',
     d:'Slice the onion lengthwise, about 6 mm thick.',use:[['onion',1]]},
    {t:'Cut the chicken',who:'grown',lv:4,why:'raw meat and a sharp knife',kid:'The chicken gets cut into bite-size pieces.',
     d:'Trim off any extra fat. Cut the chicken into strips 2 to 2.5 cm wide, then slice them on an angle into bite-size pieces. Put them in a bowl, drizzle over the sake and leave for 5 minutes.',use:[['chicken',1],['sake',1]]},
    {t:'Loosen the eggs',who:'both',kid:'Cut through the eggs with chopsticks 5 or 6 times. Don\u2019t beat them!',
     d:'Crack the eggs into a bowl. Cut through the whites 5 or 6 times with chopsticks to break up the clumps, without beating. Gently break the yolks but leave them mostly separate, for a marbled look.',use:[['egg',1]]},
    {t:'Simmer the chicken',who:'grown',lv:5,why:'the pan is hot',kid:'Pour your sauce over the onion. The chicken simmers in it.',
     d:'With the heat off, spread the onion in one layer in a medium frying pan (about 28 cm). Pour the sauce over it: it should just cover the onion, so use a smaller pan if it doesn\u2019t. Bring it to a simmer over a medium heat, then spread the chicken over the onion. When it simmers again, turn it down to medium-low and cook uncovered for about 5 minutes, turning the chicken halfway, until the chicken is cooked right through and the onion is soft.',use:[['dashi',1],['soy',1],['mirin',1],['sugar',1],['Onion (from step 1)'],['Chicken (from step 2)']]},
    {t:'Add the egg',who:'grown',lv:5,why:'the pan is hot',kid:'The egg goes in, in two lots, then the greens.',
     d:'Turn the heat up to medium. Once the sauce is gently simmering, pour about two thirds of the egg (mostly the whites) in a circle over the chicken, keeping it away from the hot edges of the pan. Cover for a moment if the whites need help. When it starts to set, pour on the rest of the egg, scatter the greens over and cook on medium-low until the egg is as set as you like. The egg keeps cooking once it\u2019s off the heat, so take it off a little early for soft egg. For young children, cook it until the egg is fully set.',use:[['mitsuba',1],['Egg (from step 3)']]},
    {t:'Serve',who:'both',kid:'Fill the bowls with rice, then a grown-up slides the topping on.',
     d:'Divide the hot rice between two bowls. Slide half the chicken and egg onto each and spoon over some sauce. Serve straight away.',use:[['rice',1]]}
  ],
  topping:{who:'kid',t:'Shake on a little shichimi t\u014dgarashi, if you like.',kid:'Grown-ups can add a shake of spicy shichimi.',use:[['shichimi',null,'to taste']]},
  notes:'To make one bowl at a time, halve everything and use a 20 cm pan, watching that the sauce doesn\u2019t boil away (the site\u2019s advice to a cook).'
},
/* PAD SEE EW: from Hot Thai Kitchen (Pailin Chongchitnant), in our own words. */
{
  id:'pad-see-ew',
  title:'Pad see ew (Thai stir-fried noodles)',
  cuisine:'Thai',
  meals:['Dinner','Lunch'],
  credit:'Based on Hot Thai Kitchen\u2019s pad see ew (\u0e1c\u0e31\u0e14\u0e0b\u0e35\u0e2d\u0e34\u0e4a\u0e27) by Pailin Chongchitnant.',
  link:'https://hot-thai-kitchen.com/pad-see-ew-new',
  why:'The page has no star rating (it says the video has almost 2 million views). Read 22 Dec 2026. Pailin grew up in Thailand and trained as a chef. Of about 50 comments read, most were from people who had cooked it. They say it tastes like a good Thai restaurant\u2019s, and it worked with broccolini, prawns, leftover chicken and dried noodles. Problems were with the noodles, not the recipe: fresh noodles that had been frozen fell apart (Pailin says they can\u2019t be frozen), and one cook\u2019s noodles broke up. One cook liked it a little sweeter. Pailin\u2019s replies cleared up that the sauce is split between the two batches and the sugar goes in separately because it won\u2019t dissolve in the thick sauce.',
  fix:'Nothing changed.',
  blurb:'Wide, soft rice noodles charred in a hot wok with soy sauces, egg, chicken and Chinese broccoli. Cooked in two batches so the noodles brown instead of steaming.',
  serves:2,
  each:'one plate each',
  colour:'#78350f',
  allergens:[['egg',['egg']],['soy',['msoy','ssoy','gm','bsoy','oys']],['wheat (gluten) (in most soy and oyster sauces)',['msoy','ssoy','gm','bsoy','oys']],['fish',['fish']],['shellfish (oyster sauce)',['oys']]],
  groups:[
    ['Chicken',[[170,'g','chicken-thigh','chicken','or breast, thinly sliced'],[1,'tbsp','thai-soy','msoy'],[2,'tsp','vegetable-oil','moil']]],
    ['Sauce',[[2,'tbsp','oyster-sauce','oys'],[1,'tbsp','thai-soy','ssoy'],[1.5,'tsp','fish-sauce','fish'],[1.5,'tsp','golden-mountain','gm'],[2,'tsp','thai-black-soy','bsoy']]],
    ['Noodles',[[450,'g','fresh-wide-rice-noodle','noodle','pulled apart'],[150,'g','gai-lan','gailan','4 to 6 stalks, cut into bite-size pieces'],[4,'','garlic','garlic','chopped'],[2,'','egg','egg'],[1,'tbsp','vegetable-oil','soil','to sear the chicken'],[3,'tbsp','vegetable-oil','boil','for the noodles'],[4,'tsp','white-sugar','sugar','or brown sugar'],[null,'','white-pepper','wpep','to taste']]]
  ],
  alt:{
    noodle:{must:'It\u2019s a noodle dish.',swaps:[{n:'dried wide rice noodles',note:'Soak in just-boiled water for 15 minutes, drain and rinse in cold water. They finish cooking in the wok: add a splash of water if they\u2019re still firm. Fresh noodles are softer.',src:'Hot Thai Kitchen'}]},
    chicken:{must:'It\u2019s the protein.',swaps:[{n:'thinly sliced pork, beef, tofu or prawns',r:1,u:'g',note:'Pork is the most common in Thailand. Leave out the marinade soy sauce for tofu or prawns.',src:'Hot Thai Kitchen'}]},
    gailan:{must:'It\u2019s the green crunch.',swaps:[{n:'broccolini or broccoli',r:1,u:'g',note:'Pailin says bok choy doesn\u2019t suit it.',src:'Hot Thai Kitchen'}]},
    msoy:{skip:'Plainer chicken.',swaps:[{n:'Chinese light soy sauce or Kikkoman',r:1,u:'tbsp',note:'Less sweet than Thai soy sauce, so taste as you go.',contains:['soy','wheat (gluten)'],src:'Hot Thai Kitchen; The Woks of Life'}]},
    ssoy:{must:'It seasons the noodles.',swaps:[{n:'Chinese light soy sauce or Kikkoman',r:1,u:'tbsp',note:'Less sweet than Thai soy sauce, so taste as you go.',contains:['soy','wheat (gluten)'],src:'Hot Thai Kitchen; The Woks of Life'}]},
    gm:{skip:'A little less rich.',swaps:[{n:'Maggi seasoning or soy sauce',r:1,u:'tsp',contains:['soy','wheat (gluten)'],src:'Hot Thai Kitchen'}]},
    bsoy:{skip:'The noodles stay pale.',swaps:[{n:'Chinese dark soy sauce',r:1,u:'tsp',note:'Much saltier than Thai black soy, so go easy and taste.',contains:['soy','wheat (gluten)'],src:'Hot Thai Kitchen'}]},
    oys:{must:'It\u2019s the base of the sauce.'},
    fish:{skip:'A little less savoury, and no fish.'},
    egg:{skip:'No egg through the noodles.'},
    sugar:{skip:'Saltier and less balanced.'},
    wpep:{skip:'Milder.'}
  },
  prep:[
    {t:'Mix the sauce',who:'kid',kid:'Measure the oyster sauce, soy sauce, fish sauce, Golden Mountain sauce and black soy into a jug and stir.',use:[['oys',1],['ssoy',1],['fish',1],['gm',1],['bsoy',1]]},
    {t:'Wash the greens',who:'kid',kid:'Wash the Chinese broccoli under cool water and shake it dry.',use:[['gailan',1]]},
    {t:'Separate the noodles',who:'kid',kid:'Gently peel the noodles apart into single strips, and split them into two piles.',use:[['noodle',1]]}
  ],
  steps:[
    {t:'Marinate the chicken',who:'grown',lv:4,why:'raw meat and a sharp knife',kid:'The chicken gets sliced thin and mixed with soy sauce.',
     d:'Slice the chicken thinly. Mix it with the marinade soy sauce, then stir in the oil, which stops the slices sticking together.',use:[['chicken',1],['msoy',1],['moil',1]]},
    {t:'Chop the garlic and greens',who:'grown',lv:4,why:'a sharp knife',kid:'The garlic gets chopped and the greens cut into pieces.',
     d:'Chop the garlic. Cut the Chinese broccoli into bite-size pieces. Split the sauce into two equal lots (about {35:ml} each).',use:[['garlic',1],['gailan',1]]},
    {t:'Sear the chicken',who:'grown',lv:5,why:'the wok is very hot',kid:'The chicken cooks fast in the hot wok.',
     d:'Heat the oil in a wok or large non-stick pan over a high heat. Add all the chicken and toss until just cooked through, then set it aside.',use:[['soil',1],['Chicken (from step 1)']]},
    {t:'Cook the first batch',who:'grown',lv:5,why:'the wok is very hot',kid:'Egg, greens, noodles and sauce go in, then the noodles sit still to char.',
     d:'Add {1.5:tbsp} of oil and half the garlic, and cook over a medium-high heat until the garlic just starts to colour. Add one egg, break the yolk, and let it half set before scrambling it briefly. Add half the greens and toss for 10 to 15 seconds. Add half the noodles, half the sauce and {2:tsp} of sugar, turn the heat to high and toss gently to coat. Spread the noodles out and leave them for 15 to 30 seconds to char, then flip and do the same on the other side. Add half the chicken (leave its juices behind), toss briefly and turn off the heat. Tip it onto a plate.',
     use:[['boil',0.5],['egg',0.5],['noodle',0.5],['oys',0.5],['ssoy',0.5],['fish',0.5],['gm',0.5],['bsoy',0.5],['sugar',0.5],['Garlic and greens (from step 2)'],['Chicken (from step 3)']]},
    {t:'Cook the second batch',who:'grown',lv:5,why:'the wok is very hot',kid:'The wok gets wiped and the second plate cooks the same way.',
     d:'Wipe the wok with a paper towel and cook the second plate the same way, with the rest of the oil, garlic, egg, greens, noodles, sauce, sugar and chicken. Cooking one plate at a time keeps the noodles from going mushy.',
     use:[['boil',0.5],['egg',0.5],['noodle',0.5],['oys',0.5],['ssoy',0.5],['fish',0.5],['gm',0.5],['bsoy',0.5],['sugar',0.5],['The rest of the garlic, greens and chicken']]}
  ],
  topping:{who:'kid',t:'Season with white pepper at the table.',kid:'Add a little white pepper if you like.',use:[['wpep',null,'to taste']]},
  notes:'Grown-ups can add Thai chilli vinegar (prik nam som) at the table: sliced hot chillies steeped in white vinegar for 15 minutes. Pailin says to add it at the table, as it\u2019s easy to overdo.'
},
/* GOI CUON: Vietnamese fresh rice paper rolls, from Hungry Huy (Huy Vu),
   in our own words. */
{
  id:'goi-cuon',
  title:'Fresh rice paper rolls (g\u1ecfi cu\u1ed1n)',
  cuisine:'Vietnamese',
  meals:['Snacks','Lunch'],
  credit:'Based on Hungry Huy\u2019s g\u1ecfi cu\u1ed1n with peanut dipping sauce, by Huy Vu.',
  link:'https://www.hungryhuy.com/how-to-make-goi-cuon-vietnamese-spring-rolls/',
  why:'4.87 out of 5 from 23 votes, read 22 Dec 2026. Huy is a Vietnamese-American cook who writes about Vietnamese home food. Of about 40 comments read, around 6 were from people who had made them. They say the steps and photos are clear enough for a beginner, the dipping sauce is excellent, and the rolls were a hit with picky eaters; one makes them every week and one added avocado strips. Nobody reported a mistake. The author\u2019s replies say to roll them as close to eating as you can, because the fridge makes the rice paper hard, and the chilli paste is optional.',
  fix:'Nothing changed. The recipe makes 10 rolls; we count that as 5 people at 2 rolls each.',
  blurb:'Soft rice paper wrapped round prawns, pork, noodles, lettuce and mint, with a warm hoisin and peanut dipping sauce. Kids can roll their own.',
  serves:5,
  each:'2 rolls each',
  colour:'#15803d',
  allergens:[['shellfish',['prawn']],['peanuts',['pb','nuts']],['soy',['hoisin']],['wheat (gluten) (in most hoisin sauce)',['hoisin']],['sesame (in some hoisin sauce)',['hoisin']]],
  groups:[
    ['Pork',[[225,'g','pork-belly','pork','in one piece'],[1,'','brown-onion','onion','medium|halved'],[1,'tsp','white-sugar','psugar'],[1,'tsp','salt','psalt']]],
    ['Prawns',[[225,'g','prawn','prawn','raw, shell on, medium, thawed'],[0.25,'tsp','salt','prsalt']]],
    ['Rolls',[[10,'','rice-paper','paper','plus a few spare'],[null,'','rice-vermicelli','noodle','about a third of a packet'],[1,'','lettuce','lettuce','green or red leaf|'],[0.5,'','mint','mint'],[null,'','chives','chives','half a bunch']]],
    ['Peanut sauce',[[2,'tbsp','garlic','sgarlic','minced'],[2,'tbsp','vegetable-oil','soil'],[120,'ml','hoisin-sauce','hoisin'],[2.5,'tbsp','peanut-butter','pb','2 to 3 tbsp'],[125,'ml','water','swater'],[null,'','roasted-peanut','nuts','ground, to sprinkle'],[null,'','sambal-oelek','sambal','if you like']]]
  ],
  alt:{
    pork:{skip:'Prawn-only rolls.'},
    prawn:{skip:'Pork-only rolls, and no shellfish.'},
    paper:{must:'It\u2019s what holds the roll together.'},
    noodle:{skip:'A lighter roll.',swaps:[{n:'b\u00e1nh h\u1ecfi (fine woven rice noodle sheets)',note:'Cook as the packet says.',src:'Hungry Huy'}]},
    lettuce:{must:'It\u2019s the crunch.'},
    mint:{skip:'Less fresh.'},chives:{skip:'No green tail sticking out.'},
    onion:{skip:'Plainer pork.'},psugar:{skip:'Hardly any change.'},
    hoisin:{must:'It\u2019s the base of the sauce.'},
    pb:{skip:'A plain hoisin sauce, and no peanuts in the sauce.'},
    nuts:{skip:'No crunch on the sauce.'},sambal:{skip:'It\u2019s optional anyway.'}
  },
  prep:[
    {t:'Wash the greens',who:'kid',kid:'Wash the lettuce, mint and chives, dry them, and tear the lettuce into strips.',use:[['lettuce',1],['mint',1],['chives',1]]},
    {t:'Measure the sauce',who:'kid',kid:'Measure the hoisin, peanut butter and water into separate cups.',use:[['hoisin',1],['pb',1],['swater',1]]},
    {t:'Set up the rolling station',who:'kid',kid:'Put out a wide bowl of warm water, a damp tea towel or board, and the rice paper.',use:[['paper',1]]}
  ],
  steps:[
    {t:'Cook the pork',who:'grown',lv:5,why:'boiling water',kid:'The pork bubbles in a pot for half an hour.',
     d:'Put the pork, onion, sugar and salt in a small pot and cover with water by about 2.5 cm. Bring to the boil over a high heat, then turn it to medium and cook for 25 to 30 minutes, until the juices run clear (63\u00b0C in the thickest part). Let it cool in a covered bowl so it doesn\u2019t darken.',use:[['pork',1],['onion',1],['psugar',1],['psalt',1]]},
    {t:'Devein the prawns',who:'grown',lv:3,why:'raw seafood',kid:'The grown-up pulls the dark line out of each prawn with a toothpick.',
     d:'Make sure the prawns are fully thawed. Hold each one up to the light to find the dark vein, push a toothpick through the soft joint in the shell just below it, and lift gently to pull the vein out. If it breaks, try the next joint.',use:[['prawn',1]]},
    {t:'Boil the prawns',who:'grown',lv:5,why:'boiling water',kid:'The prawns turn pink in a minute or two.',
     d:'Put the prawns and salt in a small pot with just enough water to cover. Boil over a medium-high heat for 1\u00bd to 2\u00bd minutes, until they\u2019re no longer see-through. Drain and rinse under cold water. Peel, pull off the tails and cut each prawn in half lengthwise.',use:[['prsalt',1],['Prawns (from step 2)']]},
    {t:'Slice the pork',who:'grown',lv:4,why:'a sharp knife',kid:'The cooled pork gets sliced very thin.',
     d:'Slice the cooled pork as thinly as you can.',use:[['Pork (from step 1)']]},
    {t:'Cook the noodles',who:'grown',lv:5,why:'boiling water',kid:'The noodles cook, then get rinsed cool.',
     d:'Cook the noodles as the packet says (anywhere from 2 to 10 minutes). Drain and rinse under running water to cool them.',use:[['noodle',null,'about a third of a packet']]},
    {t:'Make the dipping sauce',who:'grown',lv:5,why:'hot oil',kid:'Hand over your cups. The sauce bubbles once, then thickens as it cools.',
     d:'Fry the garlic in the oil over a medium heat until it smells good. Stir in the hoisin, peanut butter and water until smooth. Bring to the boil, then take it off the heat straight away. Stir in chilli paste if you like and pour into small bowls. It thickens as it cools.',use:[['sgarlic',1],['soil',1],['hoisin',1],['pb',1],['swater',1],['sambal',null,'to taste']]},
    {t:'Soften the rice paper',who:'kid',kid:'Dip one sheet in the warm water for a few seconds, then lay it flat.',
     d:'Dip one sheet at a time in warm water for 3 to 6 seconds, just until it\u2019s all under, then lift it out and lay it flat. It keeps softening after it comes out, so it should be bendy but not sticky.',use:[['paper',1]]},
    {t:'Fill and roll',who:'kid',kid:'Noodles, lettuce, mint, pork, prawns. Fold in the sides, add a chive, and roll up tight.',
     d:'Lay some noodles across the lower part of the sheet, then lettuce and herbs, leaving 2.5 to 4 cm clear at each side. Don\u2019t overfill or it will tear. Put pork and prawn halves in the middle, with the pink side of the prawns facing down. Fold in the sides, lay a chive along it with one end poking out, then fold the bottom up over the filling, squeeze gently and roll it up tightly.',use:[['lettuce',1],['mint',1],['chives',null,'one per roll'],['Noodles, pork and prawns (from earlier)']]}
  ],
  topping:{who:'kid',t:'Sprinkle ground peanuts over the dipping sauce.',kid:'Sprinkle peanuts on the sauce.',use:[['nuts',null,'a sprinkle']]},
  ahead:[['Same day','Roll them no more than a few hours before eating. Don\u2019t put them in the fridge (the rice paper goes hard), and keep them apart with plastic wrap so they don\u2019t stick together.']],
  notes:'A good one for a crowd: set out the fillings and let everyone roll their own.'
}
);
