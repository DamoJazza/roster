var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'chicken-long-rice',
  title:'Chicken long rice',
  cuisine:'Hawaiian',
  meals:['Dinner','Lunch'],
  credit:'From Ono Hawaiian Recipes (Tani Nakamitsu, who grew up on Maui).',
  link:'https://onohawaiianrecipes.com/recipes/chicken-long-rice/',
  why:'The recipe card says \u201cno ratings yet\u201d, but 17 comments carry stars: fifteen 5-star, one 4-star and one 3-star (about 4.8). Read 22 Dec 2026. Of about 27 reader comments, around 18 were from people who had cooked it. Several said it tasted like their family\u2019s or the l\u016b\u02bbau version and was a hit at home. Changes cooks made: extra ginger, a little lemongrass, baby bok choy and carrot, and serving it a bit soupier over rice. One cook wanted more salt, more ginger and a thicker broth; nobody reported a mistake in the recipe. A cook who used boneless chicken said bone-in thighs give more flavour, which is what the recipe uses.',
  fix:'US amounts converted: 32 oz broth to 950 ml and 10.5 oz noodles to 300 g. \u00bc cup sliced spring onion is written as 2 spring onions.',
  blurb:'Tender shredded chicken and slippery glass noodles in a gingery broth. A l\u016b\u02bbau favourite in Hawai\u02bbi, and gentle enough for little ones.',
  serves:4,
  each:'a big bowl',
  colour:'#0f766e',
  allergens:[['soy',['soy']],['wheat (gluten) (most soy sauces, and some stocks)',['soy','stock']]],
  groups:[
    ['Broth',[[950,'ml','chicken-stock','stock','low-salt if you can'],[3,'tbsp','japanese-soy','soy'],[1,'tsp','white-sugar','sugar'],[2,'','garlic','garlic','minced'],[2,'tbsp','ginger','ginger','grated'],[4,'','chicken-thigh-bone-in','chicken','skin on']]],
    ['Noodles',[[300,'g','glass-noodle','noodle']]],
    ['To serve',[[2,'','spring-onion','spo','thinly sliced']]]
  ],
  alt:{
    chicken:{must:'It\u2019s the heart of the dish.',swaps:[{n:'chicken breast',note:'Tani says it works for a lighter dish but dries out faster; a cook agreed, and said the skin adds flavour.',src:'Ono Hawaiian Recipes'}]},
    soy:{must:'It seasons the broth.',swaps:[{n:'tamari, for gluten-free',r:1,u:'tbsp',note:'Check the stock is gluten-free too.',src:'Ono Hawaiian Recipes'}]},
    noodle:{must:'The noodles are the \u201clong rice\u201d.'},
    ginger:{must:'It\u2019s the main flavour.'},
    spo:{skip:'No green on top. One cook left it out.'}
  },
  prep:[
    {t:'Soak the noodles',who:'kid',kid:'Put the noodles in a big bowl and cover them with cold water. Leave them to soak.',use:[['noodle',1]]},
    {t:'Measure the broth things',who:'kid',kid:'Measure the soy sauce and sugar into a cup.',use:[['soy',1],['sugar',1]]},
    {t:'Snip the spring onions',who:'kid',kid:'Wash the spring onions, then snip them thinly with kitchen scissors.',use:[['spo',1]]}
  ],
  steps:[
    {t:'Grate the ginger',who:'grown',lv:3,why:'a sharp grater',kid:'The ginger gets grated and the garlic crushed.',
     d:'Peel and finely grate the ginger, and mince the garlic.',use:[['ginger',1],['garlic',1]]},
    {t:'Simmer the chicken',who:'grown',lv:5,why:'raw chicken and a hot pot',kid:'Tip in your cup of soy sauce and sugar. The chicken bubbles gently for 30 minutes.',
     d:'Put the stock, soy sauce, sugar, garlic and ginger in a medium pot over medium heat. Add the chicken thighs and bring to the boil. Turn down to a low simmer, cover and cook for 30 minutes, until the chicken is very tender.',
     use:[['stock',1],['soy',1],['sugar',1],['garlic',0,'from step 1'],['ginger',0,'from step 1'],['chicken',1]]},
    {t:'Shred the chicken',who:'both',kid:'When it has cooled a little, pull the chicken into shreds with two forks.',
     d:'Lift the chicken out onto a board and let it cool a little. Throw away the skin and bones, shred the meat with two forks and put it back in the pot.',use:[]},
    {t:'Cook the noodles',who:'grown',lv:5,why:'the pot is hot',kid:'The soaked noodles go in. Watch them turn clear!',
     d:'Drain the noodles and add them to the pot. Cook uncovered for 5 minutes, stirring, until they turn clear and soak up some of the broth. Tani\u2019s version is on the dry side: for a soupier bowl, add more stock at the end. Taste and add salt and pepper if it needs it.',
     use:[['Soaked noodles (from getting ready)'],['Shredded chicken (from step 3)']]}
  ],
  topping:{who:'kid',t:'Scatter the spring onions on top.',kid:'Sprinkle your snipped spring onions on each bowl.',use:[['spo',1]]},
  ahead:[['Day before','Make the broth and chicken ahead. When you reheat it, add freshly soaked noodles and simmer for 5 minutes. Tani says to freeze the noodles separately from the broth.']],
  notes:'Don\u2019t skip the soak: dry noodles drink up all the broth. Tani also gives a pressure cooker method: 10 minutes at high pressure for the chicken, then 2 minutes more once the noodles go in.'
},
{
  id:'otai',
  title:'\u02bbOtai (Tongan watermelon drink)',
  cuisine:'Tongan',
  meals:['Snacks','Desserts'],
  credit:'Based on the Polynesian Cultural Center\u2019s \u02bbotai, checked against The Coconet\u2019s Tongan \u02bbotai (from I Love Coconut Cream).',
  link:'https://www.polynesia.com/blog/watermelon-otai-recipe',
  why:'No ratings or comments to read. Read 22 Dec 2026. Two Pacific sources agree closely: the Polynesian Cultural Center in Hawai\u02bbi and The Coconet (the NZ Pacific food and culture site) both mix shredded watermelon with a can of crushed pineapple and its juice, a 400 ml can of coconut milk and about 3 cups of cold water, sweeten it lightly to taste and serve it over ice. A second Coconet video, The Tongan Taste, makes the same drink with a little grated coconut. The evidence is thinner than a recipe with cooks\u2019 comments, but the sources are independent and the recipe is the same.',
  fix:'\u201cA can\u201d of crushed pineapple is written as an NZ 440 g can, and 3 cups of water as 750 ml. Neither source says how many it serves (\u201ca large punch bowl\u201d); we have set it at 10 glasses.',
  blurb:'Sweet watermelon shredded into coconut milk and pineapple, poured over ice. You drink the first half and eat the rest with a spoon. Kids can make nearly all of it.',
  serves:10,
  each:'a tall glass',
  colour:'#e11d48',
  allergens:[],
  groups:[
    ['Drink',[[0.5,'','watermelon','melon','large|seedless if you can'],[440,'g','crushed-pineapple','pine','with its juice'],[400,'ml','coconut-milk','cmilk'],[750,'ml','water','wat','cold'],[null,'','white-sugar','sugar','only if needed']]],
    ['To serve',[[null,'','crushed ice','ice']]]
  ],
  alt:{
    melon:{must:'It\u2019s the heart of the drink.',swaps:[{n:'grated apple or mango, for some or all of it',note:'The Polynesian Cultural Center suggests Fuji or Granny Smith apples.',src:'Polynesian Cultural Center'}]},
    pine:{skip:'Less tang.',swaps:[{n:'canned mixed fruit, passionfruit or mango',src:'Polynesian Cultural Center'}]},
    cmilk:{must:'It makes it creamy.'},
    sugar:{skip:'Ripe watermelon is often sweet enough on its own.'}
  },
  prep:[
    {t:'Wash the melon',who:'kid',kid:'Wash the outside of the watermelon under cool water and dry it.',use:[['melon',1]]},
    {t:'Chill the water',who:'kid',kid:'Measure the cold water into a jug and put it in the fridge.',use:[['wat',1]]}
  ],
  steps:[
    {t:'Cut the watermelon',who:'grown',lv:4,why:'a big sharp knife',kid:'A grown-up cuts the watermelon into big chunks and cuts off the skin.',
     d:'Cut the watermelon into large chunks and cut away the rind.',use:[]},
    {t:'Shred it',who:'kid',kid:'Scrape the watermelon into a big bowl with a fork, or grate it on the big holes. Don\u2019t grate the skin, and pick out any black seeds.',
     d:'Shred the flesh into a large bowl with a fork, or grate it on the large holes of a grater. Don\u2019t grate the rind, and pick out any black seeds. Shred it rather than blending it: the drink should have bits in it.',use:[['melon',1]]},
    {t:'Open the cans',who:'grown',lv:3,why:'sharp can lids',kid:'The cans get opened.',
     d:'Open the pineapple and coconut milk.',use:[]},
    {t:'Mix it',who:'kid',kid:'Tip in the pineapple and its juice, the coconut milk and the cold water. Stir!',
     d:'Add the crushed pineapple with its juice, the coconut milk and the cold water, and stir well.',use:[['pine',1],['cmilk',1],['wat',1]]},
    {t:'Taste first',who:'kid',kid:'Have a taste. Only add a little sugar if it isn\u2019t sweet enough.',
     d:'Taste before adding any sugar, and add only a little if it needs it. Chill until serving.',use:[['sugar',null,'a little, only if needed']]}
  ],
  topping:{who:'kid',t:'Serve over plenty of crushed ice, with a spoon.',kid:'Fill each glass about a third with crushed ice, pour the \u02bbotai over and add a spoon.',use:[['ice',null,'about a third of each glass']]},
  ahead:[['Same day','Keep it in the fridge and stir well before pouring, as it settles.']],
  notes:'In Tonga \u02bbotai is often served near the end of a meal or at family gatherings. The Coconet suggests cream crackers on the side.'
},
{
  id:'poke-banana',
  title:'Poke (Cook Islands banana pudding)',
  cuisine:'Cook Islands',
  meals:['Desserts','Sides'],
  credit:'From the Heart Foundation NZ\u2019s Pacific recipes (the page names no cook), checked against Maine Andrews (RNZ) and Keri Teavae (Otago Daily Times).',
  link:'https://heartfoundation.org.nz/wellbeing/healthy-recipes/poke-pumpkin-or-banana',
  why:'No ratings or comments to read. Read 22 Dec 2026. Checked against two Cook Islands cooks: Maine Andrews, born on Aitutaki, on RNZ, and Keri Teavae, who learned it from Cook Islands aunties and a grandmother, in the Otago Daily Times. All three cook very ripe mashed banana, stir in arrowroot or tapioca starch, bake it until it sets clear, and serve it with coconut cream. The Heart Foundation and Maine Andrews use the same mix of 2 parts mashed banana to 1 part starch. The oven differs: 150\u00b0C for 2 hours here, 180\u00b0C until the middle turns clear for Maine Andrews, and about 50 minutes at 200\u00b0C for Keri Teavae. The evidence is thinner than a recipe with cooks\u2019 comments, but the method is the same in every source.',
  fix:'3 cups of cooked, mashed banana is written as about 7 bananas, and 1\u00bd cups tapioca as about 200 g. \u2153 cup coconut cream is 80 ml and \u00be cup water 185 ml.',
  blurb:'Very ripe bananas cooked down, set with tapioca and baked into a soft, sticky pudding, served with warm coconut sauce. A Cook Islands favourite for Christmas and birthdays.',
  serves:6,
  each:'a few squares with sauce',
  colour:'#7c2d12',
  allergens:[],
  groups:[
    ['Poke',[[7,'','banana','banana','very|peeled (about 3 cups once mashed)'],[200,'g','tapioca-starch','starch','about 1\u00bd cups'],[null,'','vegetable-oil','oil','for the tin']]],
    ['Coconut sauce',[[80,'ml','coconut-cream','ccream'],[185,'ml','water','swat'],[1,'tbsp','cornflour','cflour']]]
  ],
  alt:{
    banana:{must:'It\u2019s the pudding.',swaps:[{n:'cooked mashed pumpkin',note:'Use about 3 cups of mash. The Heart Foundation gives it as the other way to make poke; Keri Teavae also uses pumpkin or taro.',src:'Heart Foundation NZ; Keri Teavae (ODT)'}]},
    starch:{must:'It sets the poke.',swaps:[{n:'arrowroot',r:1,u:'g',note:'Pacific recipes use the two names for the same job.',src:'Heart Foundation NZ; Keri Teavae (ODT)'}]},
    cflour:{skip:'Maine Andrews makes the sauce with coconut cream alone, heated slowly until it thickens.'}
  },
  prep:[
    {t:'Peel the bananas',who:'kid',kid:'Peel the bananas into a pot and pull off any stringy bits. Cut out any bad spots with a butter knife.',use:[['banana',1]]},
    {t:'Weigh the tapioca',who:'kid',kid:'Weigh the tapioca starch into a bowl.',use:[['starch',1]]},
    {t:'Oil the tin',who:'kid',kid:'Brush a loaf tin or baking dish all over with a little oil.',use:[['oil',null]]}
  ],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven gets hot',kid:'A grown-up turns the oven on.',
     d:'Heat the oven to 150\u00b0C.',use:[]},
    {t:'Mash the bananas',who:'kid',kid:'Mash the bananas in the pot with a potato masher until they are mushy.',
     d:'Mash the bananas in the pot.',use:[['banana',1]]},
    {t:'Cook the mash',who:'grown',lv:5,why:'it bubbles and spits',kid:'The banana cooks into a thick, dark paste. It goes almost purple!',
     d:'Cook the banana over medium heat, stirring, until it is a thick paste and comes to the boil. It turns almost purple when it\u2019s ready. It can spit as it thickens, so stir with a long spoon. Take it off the heat and let it cool.',use:[]},
    {t:'Mix in the tapioca',who:'kid',kid:'When the banana is cool, mix in the tapioca until it\u2019s smooth with no lumps.',
     d:'Once the banana has cooled, mix in the tapioca starch until smooth and lump-free.',use:[['starch',1]]},
    {t:'Fill the tin',who:'kid',kid:'Spread it in the oiled tin, about as thick as your finger is long. Cover it with foil.',
     d:'Spread the mixture 2 to 3 cm thick in the oiled tin and cover with foil.',use:[['oil',null,'from getting ready']]},
    {t:'Bake',who:'grown',lv:5,why:'the oven is hot',kid:'It bakes for about 2 hours, until the top is smooth and shiny.',
     d:'Bake for about 2 hours, until a smooth skin forms on top and it looks clear rather than cloudy. Let it cool a little, then cut into small squares.',use:[]},
    {t:'Make the sauce',who:'grown',lv:5,why:'the pot is hot',kid:'Stir the coconut cream, water and cornflour together. It thickens as it warms.',
     d:'Put the coconut cream, water and cornflour in a small pot and heat gently, stirring all the time, until it thickens. Take it off the heat.',use:[['ccream',1],['swat',1],['cflour',1]]}
  ],
  topping:{who:'kid',t:'Spoon the coconut sauce over the poke.',kid:'Put a few squares in each bowl and spoon the sauce over.',use:[['Coconut sauce (from step 7)']]},
  ahead:[['Day before','Keri Teavae says cold poke sets very firm: cut it into pieces and pour on more coconut cream.']],
  notes:'Not the Hawaiian raw fish poke: this is a pudding. In the Cook Islands it is also made with pawpaw, pumpkin or taro, and some cooks sweeten the coconut cream with a little sugar.'
},
{
  id:'afghan-biscuits',
  title:'Afghan biscuits',
  cuisine:'Kiwi and Aussie',
  meals:['Baking','Snacks'],
  credit:'From Chelsea Sugar\u2019s Afghan biscuits.',
  link:'https://www.chelsea.co.nz/browse-recipes/afghan-biscuits',
  why:'4.5 stars from 381 reviews, read 22 Dec 2026. Of about 39 reviews read, around 30 were from people who had baked them. Many call it their go-to: easy enough for an 8-year-old and a 10-year-old who baked a batch for their class, and one cook said they hold together better than the Edmonds version. Several swap crushed Weet-Bix for the cornflakes; others use a little less sugar or cocoa, or less butter. A few found the dough crumbly; one cook put it down to cold butter, another to Weet-Bix, and Chelsea\u2019s own tips say the same about cold butter, so the butter must be really soft. One cook found the mix wet and one got only 14 biscuits.',
  fix:'Cups are written as the page\u2019s own grams, rounded (113 g sugar to 115 g, 188 g flour to 190 g); 1\u00bd cups cornflakes is about 45 g.',
  blurb:'New Zealand\u2019s favourite chocolate biscuit: crunchy with cornflakes, topped with chocolate icing and a walnut. Kids can make almost all of it.',
  serves:24,
  each:'1 biscuit',
  colour:'#78350f',
  allergens:[['wheat (gluten) (cornflakes have barley malt)',['flour','flakes']],['dairy',['butter','ibutter']],['tree nuts (walnuts)',['walnut']]],
  groups:[
    ['Biscuits',[[200,'g','butter','butter','really soft'],[115,'g','caster-sugar','sugar'],[1,'tsp','vanilla','vanilla'],[190,'g','plain-flour','flour'],[20,'g','cocoa','cocoa'],[45,'g','cornflakes','flakes','about 1\u00bd cups']]],
    ['Icing',[[225,'g','icing-sugar','isugar'],[1,'tbsp','cocoa','icocoa'],[1,'tbsp','butter','ibutter','soft'],[3,'tbsp','water','iwat','boiling (you may not need it all)']]],
    ['To finish',[[null,'','walnut','walnut','optional']]]
  ],
  alt:{
    flakes:{must:'They give the crunch.',swaps:[{n:'crushed Weet-Bix, the same cupful',note:'Several cooks prefer it. One found the dough crumblier and added a little more butter.',src:'Chelsea Sugar; cooks in the reviews'}]},
    sugar:{must:'It sweetens the biscuits and helps them crisp.',swaps:[{n:'raw sugar',r:1,u:'g',src:'Chelsea Sugar'}]},
    cocoa:{must:'It\u2019s the chocolate.'},
    walnut:{skip:'No nuts on top, and no tree nuts.'}
  },
  prep:[
    {t:'Soften the butter',who:'kid',kid:'Take the butter out of the fridge early so it\u2019s really soft. Line two trays with baking paper.',use:[['butter',1]]},
    {t:'Weigh the dry things',who:'kid',kid:'Weigh the sugar, flour, cocoa and cornflakes into separate bowls.',use:[['sugar',1],['flour',1],['cocoa',1],['flakes',1]]}
  ],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven gets hot',kid:'A grown-up heats the oven.',
     d:'Heat the oven to 180\u00b0C (bake, not fan) and line two large trays with baking paper.',use:[]},
    {t:'Cream the butter',who:'both',kid:'Beat the soft butter, sugar and vanilla until pale and fluffy.',
     d:'Beat the butter, sugar and vanilla until light and fluffy. The butter needs to be soft at room temperature: cold butter is the usual reason the dough turns crumbly.',use:[['butter',1],['sugar',1],['vanilla',1]]},
    {t:'Add the dry things',who:'kid',kid:'Sift in the flour and cocoa and mix. Then gently stir in the cornflakes.',
     d:'Sift in the flour and cocoa and mix until mostly combined, then stir in the cornflakes. Keep the cornflakes whole: they give the crunch.',use:[['flour',1],['cocoa',1],['flakes',1]]},
    {t:'Roll the balls',who:'kid',kid:'Roll spoonfuls into balls, put them on the trays and press each one gently with a fork.',
     d:'Roll level tablespoons of the mix into balls, set them on the trays and press each one lightly with a fork.',use:[]},
    {t:'Bake',who:'grown',lv:5,why:'the oven is hot',kid:'They bake until just firm. Then they cool on a rack.',
     d:'Bake for 15 to 20 minutes until just firm. Leave them on the trays for a few minutes, then cool completely on a wire rack.',use:[]},
    {t:'Make the icing',who:'both',kid:'Sift the icing sugar and cocoa, add the butter. A grown-up adds hot water a little at a time while you stir.',
     d:'Sift the icing sugar and cocoa into a bowl and add the butter. Stir in the boiling water a tablespoon at a time until the icing spreads easily.',use:[['isugar',1],['icocoa',1],['ibutter',1],['iwat',1]]}
  ],
  topping:{who:'kid',t:'Ice the cooled biscuits and press a walnut on each.',kid:'Spread icing on each cool biscuit and press a walnut half on top.',use:[['walnut',null,'one on each, if you like']]},
  ahead:[['Up to 5 days','Chelsea says they keep 5 days in an airtight tin, or 3 months in the freezer, wrapped.']],
  notes:'Why \u201cAfghan\u201d? Nobody really knows: it\u2019s a New Zealand biscuit, not an Afghan one.'
},
{
  id:'cheese-scones',
  title:'Cheese scones',
  cuisine:'Kiwi and Aussie',
  meals:['Lunch','Baking','Snacks'],
  credit:'From Edmonds Cooking\u2019s cheese scones.',
  link:'https://www.edmondscooking.co.nz/recipes/scones-and-scrolls/cheese-scones/',
  why:'No star average shown; the page shows 99 beside the recipe, probably the number of ratings. Read 22 Dec 2026. Of 29 reviews read, about 22 were from people who had baked them. Cooks call it a Kiwi classic that turns out every time: one has made it with a parent and now with their own child; others say they come out soft and fluffy. Changes cooks made: stronger (vintage) cheese, extra cheese or ham, onion, and two left out the mustard powder and still loved them. One cook used gluten-free flour with excellent results. One found the dough sometimes too sticky and added a little flour, and one needed 14 minutes, not 10. Nobody reported flat or hard scones.',
  fix:'Cups converted: 3 cups flour to 450 g, \u00be cup grated cheese to 75 g, 1\u00bc cups milk to 310 ml.',
  blurb:'Soft, cheesy scones that take 10 minutes in the oven. A Kiwi lunchbox classic, and great for kids to make.',
  serves:12,
  each:'1 scone',
  colour:'#ca8a04',
  allergens:[['wheat (gluten)',['flour']],['dairy',['cheese','tcheese','butter','milk','gmilk']]],
  groups:[
    ['Scones',[[450,'g','plain-flour','flour'],[3,'tsp','baking-powder','bp'],[0.25,'tsp','salt','salt'],[75,'g','tasty-cheese','cheese','grated'],[0.25,'tsp','cayenne','cayenne'],[0.25,'tsp','mustard-powder','mustard'],[75,'g','butter','butter','cold, in small cubes'],[310,'ml','milk','milk']]],
    ['Topping',[[null,'','milk','gmilk','for brushing'],[null,'','tasty-cheese','tcheese','grated, a little extra']]]
  ],
  alt:{
    flour:{must:'It\u2019s the scone.',swaps:[{n:'gluten-free plain flour',r:1,u:'g',note:'One cook used Edmonds gluten-free plain flour and said the scones were excellent.',src:'a cook in the reviews'}]},
    butter:{must:'It makes them tender.',swaps:[{n:'Olivani spread',r:1,u:'g',src:'Edmonds Cooking'}]},
    mustard:{skip:'Two cooks left it out and still loved them.'},
    cayenne:{skip:'Less of a tingle.'},
    bp:{must:'It makes them rise. If they don\u2019t rise, one cook says, your baking powder is probably too old.'}
  },
  leave:'The cayenne and mustard are only a pinch each. Leave them out for a milder scone.',
  prep:[
    {t:'Flour the tray',who:'kid',kid:'Grease a baking tray or dust it with flour.',use:[]},
    {t:'Grate the cheese',who:'kid',kid:'Grate the cheese. Stop before your fingers get close, and leave the end.',use:[['cheese',1],['tcheese',null]]},
    {t:'Measure the dry things',who:'kid',kid:'Measure the baking powder, salt, cayenne and mustard into a small bowl.',use:[['bp',1],['salt',1],['cayenne',1],['mustard',1]]}
  ],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'a very hot oven',kid:'A grown-up heats the oven nice and hot.',
     d:'Heat the oven to 220\u00b0C and grease or flour a baking tray.',use:[]},
    {t:'Mix the dry things',who:'kid',kid:'Sift the flour, baking powder and salt into a big bowl. Add the cheese, cayenne and mustard.',
     d:'Sift the flour, baking powder and salt into a bowl, then add the grated cheese, cayenne and mustard powder.',use:[['flour',1],['bp',1],['salt',1],['cheese',1],['cayenne',1],['mustard',1]]},
    {t:'Rub in the butter',who:'kid',kid:'Rub the butter into the flour with your fingertips until it looks like breadcrumbs.',
     d:'Rub in the butter with your fingertips until the mix looks like fine breadcrumbs.',use:[['butter',1]]},
    {t:'Add the milk',who:'kid',kid:'Pour in the milk and stir with a table knife until it makes a soft, sticky dough. Don\u2019t over-mix.',
     d:'Add the milk and mix quickly with a round-bladed knife to a soft, slightly sticky dough. If it is very sticky, a cook suggests a little more flour.',use:[['milk',1]]},
    {t:'Pat and cut',who:'both',kid:'Pat the dough flat on the tray. A grown-up helps cut it into squares.',
     d:'Tip the dough onto the floured tray, dust the top with flour and quickly pat it out 2 cm thick. Cut into {12:} even pieces with a floured knife and space them about 2 cm apart.',use:[]},
    {t:'Top with cheese',who:'kid',kid:'Brush the tops with milk and sprinkle on a little cheese.',
     d:'Brush the tops with milk and sprinkle each with a little extra cheese.',use:[['gmilk',null,'a little'],['tcheese',null,'a little on each']]},
    {t:'Bake',who:'grown',lv:5,why:'a very hot oven',kid:'They bake for about 10 minutes until golden.',
     d:'Bake for about 10 minutes, until golden. One cook needed 14 minutes, so check them. Cool on a wire rack wrapped in a clean tea towel to keep them soft.',use:[]}
  ],
  notes:'Best eaten warm with butter on the day they are made.'
}
);
