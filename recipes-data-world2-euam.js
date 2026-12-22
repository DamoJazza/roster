var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'schnitzel',
  title:'German pork schnitzel (Schweineschnitzel)',
  cuisine:'German',
  meals:['Dinner'],
  credit:'From The Daring Gourmet (Kimberly Killebrew).',
  link:'https://www.daringgourmet.com/traditional-german-pork-schnitzel/',
  why:'4.98 stars from 349 ratings, read 22 Dec 2026. Kimberly Killebrew was born in Germany and learned this from family: a mother and grandmother. The page has about 530 comments; we read about 60 across five comment pages, and about 17 were from people who had cooked it. Most say it came out crisp and just like the schnitzel they remember from Germany, and several make it often; one cook used panko and liked it. Three cooks found the crumbs burned before the meat cooked. Kimberly\u2019s answer is to pound the meat no thicker than 6 mm so it cooks fast, and Kimberly says oil that is too hot burns the crust; two of those cooks suggested a gentler heat, but didn\u2019t report back.',
  fix:'None to the method. Cups are converted to grams by us (about 65 g flour, 80 g breadcrumbs), and 330\u00b0F is given as 165\u00b0C.',
  blurb:'Thin pork, crumbed and fried until deep golden and crisp, with a squeeze of lemon. Kids run the crumbing line.',
  serves:4,
  each:'one schnitzel each',
  colour:'#a16207',
  allergens:[['wheat (gluten)',['flour','crumbs']],['egg',['egg']]],
  groups:[
    ['Schnitzel',[[4,'','pork-loin-steak','pork'],[null,'','salt','salt','for the meat'],[null,'','black-pepper','pep','freshly ground'],[65,'g','plain-flour','flour'],[1,'tsp','salt','fsalt','for the flour'],[2,'','egg','egg','large|lightly beaten'],[80,'g','dried-breadcrumbs','crumbs'],[null,'','vegetable-oil','oil','or another high-heat oil, enough for the schnitzel to float']]],
    ['To serve',[[null,'','lemon','lemon','cut in wedges'],[null,'','parsley','parsley','chopped']]]
  ],
  alt:{
    pork:{must:'It\u2019s the heart of the dish.',swaps:[{n:'veal steaks',r:1,u:'',note:'This makes Wiener Schnitzel. Kimberly says the method is the same.',src:'The Daring Gourmet (Kimberly Killebrew)'}]},
    crumbs:{must:'They make the crisp coat.',swaps:[{n:'panko crumbs',r:1,u:'g',note:'A cook used panko and liked it; they planned to blitz it finer next time.'}]},
    egg:{must:'It glues the crumbs on.'},
    flour:{must:'It helps the egg stick.'},
    oil:{must:'The schnitzel fries in it.'},
    lemon:{skip:'A little less fresh, but still good.'},parsley:{skip:'No green on top.'},pep:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Set up the crumbing line',who:'kid',kid:'Mix the flour and the salt for the flour in one shallow dish. Pour the breadcrumbs into another.',use:[['flour',1],['fsalt',1],['crumbs',1]]},
    {t:'Beat the eggs',who:'both',kid:'With a grown-up close by, crack the eggs into a third dish and beat them with a fork. Wash your hands after.',use:[['egg',1]]},
    {t:'Wash the parsley',who:'kid',kid:'Wash the parsley, shake it dry and pull the leaves off.',use:[['parsley',1]]}
  ],
  steps:[
    {t:'Pound the pork thin',who:'grown',lv:3,why:'raw meat',kid:'The pork gets bashed thin between plastic wrap. Wash hands after!',
     d:'Lay each steak between two sheets of plastic wrap and pound it with the flat side of a meat mallet until it is about 6 mm thick, and no thicker, so the middle cooks before the crumbs burn. Season both sides lightly with salt and pepper.',use:[['pork',1],['salt',null,'a little'],['pep',null,'a little']]},
    {t:'Crumb the schnitzels',who:'grown',lv:3,why:'raw meat and raw egg',kid:'Flour, then egg, then crumbs: one dip each. Wash your hands after!',
     d:'Coat each piece in the seasoned flour, then the egg, then the breadcrumbs, covering both sides and the edges. Press the crumbs on lightly rather than pushing them in, and shake off the extra. Do this just before frying, so the coating doesn\u2019t go soggy.',use:[['flour',1],['fsalt',1],['egg',1],['crumbs',1]]},
    {t:'Fry until golden',who:'grown',why:'a pan of hot oil',kid:'The schnitzels fry until deep golden. Stand well back!',
     d:'Heat the oil in a large frying pan to about 165\u00b0C (a cooking thermometer helps). Use enough oil for the schnitzel to float. Fry one or two at a time for 2 to 3 minutes a side, until deep golden brown. Oil that is too hot burns the crumbs before the meat is cooked; oil that is too cool makes them greasy. Drain briefly on paper towels.',use:[['oil',null,'enough to float the schnitzel']]}
  ],
  topping:{who:'kid',t:'Serve straight away with lemon wedges and parsley.',kid:'Put a lemon wedge and some parsley on each plate.',use:[['lemon',1],['parsley',1]]},
  ahead:[['Not ahead','Kimberly says the crumbs won\u2019t stay crisp if you fry them ahead, so cook them just before eating.']],
  notes:'Kimberly serves it with chips, Sp\u00e4tzle or German potato salad, and a green salad.'
},
{
  id:'picadillo',
  title:'Cuban picadillo',
  cuisine:'Cuban',
  meals:['Dinner'],
  credit:'From A Sassy Spoon (Jamie Silva).',
  link:'https://asassyspoon.com/cuban-picadillo/',
  why:'4.72 stars from 107 ratings, read 22 Dec 2026. Jamie Silva is a first-generation Cuban-American from Miami. We read about 50 of the 101 comments, across both comment pages; about 35 were from people who had cooked it. They call it quick, full of flavour and a family favourite, and several say it tastes like home or like a well-known Cuban restaurant\u2019s. Some leave out the raisins or olives, or add potatoes. Nobody reported a mistake in the recipe. One cook\u2019s came out dry with the heat too high, and one who swapped out the tomato sauce also found it dry; Jamie says the sauce is what keeps it moist.',
  fix:'The US \u201ctomato sauce\u201d (6 oz) is given as 170 g of passata, the closest NZ match; that conversion is ours. Half a cup each of diced onion and capsicum is shown as a small onion and half a capsicum.',
  blurb:'Cuban savoury mince with cumin, oregano, olives and a few raisins, ready in half an hour. Serve it over rice.',
  serves:6,
  each:'a scoop over rice',
  colour:'#9a3412',
  allergens:[],
  groups:[
    ['Picadillo',[[2,'tbsp','olive-oil','oil'],[1,'','brown-onion','onion','small|diced (about \u00bd cup)'],[0.5,'','capsicum','cap','green|diced (about \u00bd cup)'],[3,'','garlic','garlic','minced'],[450,'g','beef-mince','mince'],[80,'ml','vino-seco','wine'],[170,'g','passata','sauce','or US-style canned tomato sauce'],[1,'tsp','ground-cumin','cumin'],[1,'tsp','dried-oregano','oregano'],[0.25,'tsp','salt','salt','to start, then to taste'],[null,'','black-pepper','pep','to taste'],[40,'g','green-olives','olives','Spanish pimento-stuffed, halved (about \u00bc cup)'],[2,'tbsp','raisins','raisins','optional']]],
    ['To serve',[[null,'','long-grain-rice','rice','cooked']]]
  ],
  alt:{
    wine:{must:'It adds the tang. Use the swap if you can\u2019t get it.',swaps:[{n:'chicken or beef stock, plus 1 tbsp white wine vinegar',r:1,u:'ml',note:'Jamie\u2019s own swap: the same amount of stock, with the vinegar added.',src:'A Sassy Spoon (Jamie Silva), in the comments'}]},
    sauce:{must:'Jamie says it keeps the picadillo from drying out.'},
    mince:{must:'It\u2019s the heart of the dish.'},
    olives:{skip:'Jamie says to just leave them out if you don\u2019t like them.'},
    raisins:{skip:'They\u2019re optional, and plenty of cooks leave them out.'},
    cap:{skip:'A little less flavour.'},
    rice:{skip:'Cooks also serve it with black beans, fried plantains or tortillas.'},
    pep:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Measure the flavourings',who:'kid',kid:'Measure the cumin, oregano and salt into a little bowl, and the raisins into another.',use:[['cumin',1],['oregano',1],['salt',1],['raisins',1]]},
    {t:'Wash the capsicum',who:'kid',kid:'Wash the capsicum under cool water and dry it.',use:[['cap',1]]}
  ],
  steps:[
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The onion and capsicum get diced small.',
     d:'Dice the onion and green capsicum, mince the garlic and halve the olives.',use:[]},
    {t:'Soften the vegetables',who:'grown',lv:5,why:'hot oil',kid:'The onion and capsicum sizzle until soft, then the garlic goes in.',
     d:'Heat the oil in a large frying pan over medium heat. Cook the onion and capsicum for 2 to 3 minutes until soft, then add the garlic and cook for 30 seconds.',use:[['oil',1],['onion',1],['cap',1],['garlic',1]]},
    {t:'Brown the mince',who:'grown',lv:5,why:'the pan is hot',kid:'Break up the mince as it browns.',
     d:'Add the mince and break it up. Cook for about 5 minutes, until it is no longer pink. Only drain it if there is a lot of fat or liquid. Turn the heat down to medium-low.',use:[['mince',1]]},
    {t:'Simmer the sauce',who:'grown',lv:5,why:'the pan is hot',kid:'Tip in your bowl of spices, the wine and the sauce. It bubbles until saucy.',
     d:'Stir in the vino seco, passata, cumin, oregano, salt and a little pepper. Simmer for 10 to 12 minutes, until it smells good and looks saucy. Keep the heat low so it doesn\u2019t dry out.',use:[['wine',1],['sauce',1],['cumin',1],['oregano',1],['salt',1],['pep',null,'a little']]},
    {t:'Stir in the olives and raisins',who:'both',kid:'Off the heat, tip in the olives and raisins and stir. Taste with a grown-up.',
     d:'Take the pan off the heat and stir in the olives and raisins. Taste, and add more salt and pepper if it needs it.',use:[['olives',1],['raisins',1],['pep',null,'to taste']]}
  ],
  topping:{who:'kid',t:'Serve over white rice.',kid:'Scoop rice into the bowls, then the picadillo on top.',use:[['rice',1]]},
  ahead:[['Next day','A cook says it\u2019s even better the second day, and another froze leftovers and found they reheated well.']],
  notes:'Leftovers make a good filling for empanadas, stuffed capsicums or a toasted sandwich, as cooks and Jamie suggest.'
},
{
  id:'brigadeiros',
  title:'Brigadeiros (Brazilian chocolate fudge balls)',
  cuisine:'Brazilian',
  meals:['Desserts','Snacks'],
  credit:'From Easy and Delish (Valentina Dimitrova).',
  link:'https://www.easyanddelish.com/brigadeiro-brazil-chocolate-fudge-truffles/',
  why:'5 stars from 100 ratings, read 22 Dec 2026. Valentina Dimitrova is from north-eastern Brazil. The page has 182 comments; we read about 150 of them, and around 30 were from people who had made them. Most say they came out right first time and vanished at parties and birthdays. The problems were about cooking time: a few batches were too soft to roll (undercooked) and one was chewy (overcooked). Valentina\u2019s test of dragging a spoon to see the bottom of the pan is the fix, and two cooks said Valentina\u2019s tips sorted out earlier failures. One cook who used hot chocolate mix and lots of butter got flat discs; Valentina says use cocoa and keep to the small amount of butter.',
  fix:'We put Valentina\u2019s doneness test (seeing the pan bottom for a few seconds) in the cooking step, since cooks confirmed it fixed soft or chewy batches. A 14 oz can is the NZ 395 g can.',
  blurb:'Brazil\u2019s party sweet: condensed milk and cocoa cooked into a soft fudge, rolled into balls and covered in chocolate sprinkles.',
  serves:14,
  each:'2 little balls each (about 28 in all)',
  colour:'#78350f',
  allergens:[['dairy',['cmilk','butter','gbutter']],['soy, in some sprinkles: check the label',['sprinkles']]],
  groups:[
    ['Brigadeiros',[[395,'g','condensed-milk','cmilk','one 395 g can for 14 people'],[2,'tbsp','cocoa','cocoa','unsweetened'],[0.5,'tbsp','butter','butter','unsalted, soft'],[1,'tsp','vanilla','vanilla','optional'],[null,'','butter','gbutter','extra, for the plate and your hands'],[null,'','chocolate-sprinkles','sprinkles','to coat']]]
  ],
  alt:{
    cmilk:{must:'It\u2019s the whole fudge.'},
    cocoa:{must:'It\u2019s what makes them chocolate. Valentina says you can use up to \u00bc cup for a richer taste. Don\u2019t use hot chocolate mix: it\u2019s too sweet.'},
    butter:{must:'A little helps the texture. Don\u2019t add more: Valentina says extra butter makes them spread flat.'},
    vanilla:{skip:'It\u2019s optional.'},
    gbutter:{skip:'They may stick to the plate and your hands.'},
    sprinkles:{skip:'They keep the balls from sticking together.',swaps:[{n:'cocoa powder, to roll them in',note:'A cook rolled theirs in cocoa and liked it.'}]}
  },
  prep:[
    {t:'Get the plate and cases ready',who:'kid',kid:'Rub a little butter over a plate. Pour the sprinkles into a small bowl and set out paper cases.',use:[['gbutter',null,'some, for the plate']]},
    {t:'Open the can',who:'both',kid:'Open the condensed milk with a grown-up. Keep your fingers away from the sharp lid.',use:[['cmilk',1]]}
  ],
  steps:[
    {t:'Whisk it smooth',who:'kid',kid:'Whisk the condensed milk, cocoa and the soft butter in the pan until smooth. No heat yet!',
     d:'In a wide non-stick saucepan, off the heat, whisk the condensed milk, cocoa and the soft butter until smooth. Add the cocoa a little at a time so it doesn\u2019t go lumpy.',use:[['cmilk',1],['cocoa',1],['butter',1]]},
    {t:'Cook until it pulls away',who:'grown',why:'very hot, thick sugar mixture',kid:'Stir, stir, stir! It\u2019s ready when the spoon shows the bottom of the pan.',
     d:'Cook over medium to medium-low heat, stirring all the time with a wooden spoon and scraping the bottom, for about 5 to 8 minutes. It\u2019s ready when it thickens and pulls away from the pan: drag the spoon across and you should see the bottom of the pan for a few seconds before it closes up. Go by this, not the clock: undercooked, it won\u2019t roll; overcooked, it goes chewy. Take it off the heat and stir in the vanilla.',use:[['Chocolate mixture (from step 1)'],['vanilla',1]]},
    {t:'Let it cool',who:'both',kid:'A grown-up scrapes it onto the buttered plate. Wait at least 30 minutes!',
     d:'Scrape it onto the buttered plate and leave it at room temperature for at least 30 minutes, until cool enough to handle. If it\u2019s still too soft to roll, chill it for about 30 minutes.',use:[['Fudge (from step 2)']]},
    {t:'Roll and coat',who:'kid',kid:'Butter your hands, roll little balls, and roll each one in sprinkles. Pop them into paper cases.',
     d:'Rub a little butter on your hands. Scoop level half-tablespoons of the fudge, roll them into balls, then roll each in the sprinkles until covered. Put them in paper cases.',use:[['gbutter',null,'a little, for your hands'],['sprinkles',1]]}
  ],
  ahead:[['Keeping','Valentina keeps them airtight at room temperature for 2 days, in the fridge for up to a week, or frozen for a month.'],['Freezing','Freeze the fudge before rolling, then roll and coat once it has thawed, as Valentina told a reader.']],
  notes:'Too soft to roll? Valentina says serve it in little cups with spoons: in Brazil that\u2019s brigadeiro de colher (spoon brigadeiro). To make a double batch, use a wider pan; it takes a little longer, not twice as long. Valentina also gives a microwave way: about 6 minutes on full power (900 W) in a deep bowl, stirring every 2 minutes. It bubbles up a lot, so use a big bowl.'
},
{
  id:'brown-soda-bread',
  title:'Irish brown soda bread',
  cuisine:'Irish',
  meals:['Baking','Breakfast'],
  credit:'From Bigger Bolder Baking (Gemma Stafford), a family recipe from Gemma\u2019s mum, Patricia.',
  link:'https://biggerbolderbaking.com/irish-soda-bread',
  why:'4.67 stars from 770 ratings, read 22 Dec 2026. Gemma Stafford is an Irish chef, and this is Gemma\u2019s mum\u2019s brown bread. The page says it has about 1,200 comments, but only the newest 10 load, plus 3 reviews quoted in the post; we read all 13, and 8 were from people who had baked it. They call it the easiest bread they\u2019ve made; one bakes it every week and one said it took them back to baking it at school in Ireland. One baker\u2019s loaf came out low and dense, and didn\u2019t report back; Gemma\u2019s own tips put a dense loaf down to overmixing. We could read fewer comments than we\u2019d like, but the rating count is large.',
  fix:'None to the method. The recipe card says a round about 7 inches across and 1 inch thick, but Gemma\u2019s step photo says 8 inches and about 1\u00bd inches (4 cm); we give 18 to 20 cm across and 3 to 4 cm thick.',
  blurb:'A quick brown loaf with no yeast and no kneading, mixed by hand and baked in 45 minutes. Lovely warm with butter.',
  serves:6,
  each:'a thick slice or two',
  colour:'#854d0e',
  allergens:[['wheat (gluten)',['wflour','flour','dust','oats']],['dairy',['butter','bmilk']],['egg',['egg']]],
  groups:[
    ['Bread',[[260,'g','wholemeal-flour','wflour','fine'],[260,'g','plain-flour','flour'],[1,'tsp','baking-soda','soda','level'],[1,'tsp','salt','salt'],[28,'g','butter','butter','cold, cubed'],[1,'','egg','egg','large|at room temperature'],[400,'ml','buttermilk','bmilk'],[1,'tbsp','rolled-oats','oats'],[null,'','plain-flour','dust','extra, for the bench']]]
  ],
  alt:{
    bmilk:{must:'It reacts with the baking soda to make the bread rise.',swaps:[{n:'milk soured with lemon juice',r:1,u:'ml',note:'Stir 2 tbsp lemon juice (or white vinegar) into each 240 ml of milk and leave it 30 minutes to curdle.',src:'Bigger Bolder Baking (Gemma Stafford)'}]},
    wflour:{must:'It\u2019s what makes it brown bread.'},
    soda:{must:'It\u2019s what makes it rise.'},
    egg:{must:'It\u2019s part of the recipe, and we found no tested way without it.'},
    butter:{must:'It keeps the crumb tender.'},
    oats:{skip:'Just a plain top.'}
  },
  prep:[
    {t:'Weigh the dry things',who:'kid',kid:'Weigh both flours into a big bowl. Add the salt and a level spoon of baking soda.',use:[['wflour',1],['flour',1],['soda',1],['salt',1]]},
    {t:'Cube the butter',who:'kid',kid:'Cut the cold butter into small cubes with a table knife.',use:[['butter',1]]},
    {t:'Crack the egg',who:'both',kid:'With a grown-up close by, crack the egg into a jug. Fish out any shell, then wash your hands.',use:[['egg',1]]}
  ],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'a hot oven',kid:'A grown-up heats the oven. You line a tray with baking paper.',
     d:'Heat the oven to 215\u00b0C and line a baking tray with baking paper.',use:[]},
    {t:'Rub in the butter',who:'kid',kid:'Rub the butter into the flour with your fingertips until it looks like crumbs.',
     d:'Mix the wholemeal flour, plain flour, baking soda and salt in a large bowl. Level the spoon of soda exactly: too much makes the bread taste sharp and turn greenish. Rub in the cold butter with your fingertips until it looks like coarse crumbs.',use:[['wflour',1],['flour',1],['soda',1],['salt',1],['butter',1]]},
    {t:'Whisk the wet things',who:'both',kid:'Whisk the buttermilk into the egg. Save a little buttermilk for the top.',
     d:'Whisk the egg with the buttermilk in a jug, keeping back a couple of spoonfuls of buttermilk for the top.',use:[['egg',1],['bmilk',1,'keep a little back for the top']]},
    {t:'Bring it together',who:'both',kid:'Pour it in and mix with one open hand, like a claw. Stop as soon as it comes together!',
     d:'Make a well in the middle, pour in the liquid and bring it together with one open hand into a soft, loose, slightly sticky dough. If there are dry bits, add a splash of the saved buttermilk. Mix as little as you can: overmixing makes it dense.',use:[['Flour mix (from step 2)'],['Egg and buttermilk (from step 3)']]},
    {t:'Shape and cross',who:'both',kid:'Pat it into a round. A grown-up cuts a deep cross. You brush on buttermilk and sprinkle the oats.',
     d:'Tip the dough onto a lightly floured bench, shape it gently into a ball and flatten it into a round about 18 to 20 cm across and 3 to 4 cm thick. Lift it onto the tray. Cut a deep cross over the top and poke a hole in each of the four quarters. Brush with the saved buttermilk and scatter over the oats.',use:[['dust',null,'a little, for the bench'],['bmilk',0,'the bit saved in step 3'],['oats',1]]},
    {t:'Bake',who:'grown',lv:5,why:'a hot oven',kid:'In it goes! Set a timer for 15 minutes, then 30 more.',
     d:'Bake for 15 minutes, then turn the oven down to 200\u00b0C and bake 30 minutes more, keeping the door shut. It\u2019s done when the bottom sounds hollow when you tap it. Cool on a wire rack.',use:[]}
  ],
  topping:{who:'kid',t:'Slice once it has cooled, and spread with butter.',kid:'Spread butter on your slice.',use:[['Butter, to serve']]},
  ahead:[['Keeping','Covered, it keeps 3 days at room temperature, Gemma says.']],
  notes:'Gemma keeps wholemeal flour in the freezer so it doesn\u2019t go stale.'
},
{
  id:'caldo-verde',
  title:'Caldo verde (Portuguese green soup)',
  cuisine:'Portuguese',
  meals:['Lunch','Dinner'],
  credit:'From Leite\u2019s Culinaria (David Leite).',
  link:'https://leitesculinaria.com/7580/recipes-portuguese-kale-soup-caldo-verde.html',
  why:'4.87 stars from 129 ratings, read 22 Dec 2026. David Leite\u2019s family is from the Azores and David has lived in Portugal; every recipe on the site is tested by home cooks. We read the four testers\u2019 notes, a featured review and the 8 comments that loaded (of about 200); 9 were from people who had cooked it. They found it simple, filling and better the next day, and kids and teenagers liked it. Two cooks found it flat until they salted the onion and potatoes as they went, and David rewrote the recipe that way. One cook\u2019s collard greens stayed crunchy, so they simmered them much longer, and one tester used only half the greens, finding the full amount a lot.',
  fix:'None to the method: salting as you go is already in David\u2019s rewritten recipe. We use kale, since collard greens are hard to find in NZ; David lists them as equal choices. Cups and ounces are converted by us (60 ml oil, 280 g sausage, 1.9 litres water, 450 g greens).',
  blurb:'Portugal\u2019s favourite soup: potatoes blended smooth, ribbons of kale, and a few slices of browned chorizo on top.',
  serves:6,
  each:'2 cups (about 480 ml) each',
  colour:'#15803d',
  allergens:[['wheat (gluten) or dairy, in some sausages: check the label',['chorizo']]],
  groups:[
    ['Soup',[[60,'ml','ev-olive-oil','oil'],[280,'g','chorizo','chorizo','sliced into 6 mm coins'],[1,'','brown-onion','onion','large|diced'],[null,'','salt','salt','to taste'],[2,'','garlic','garlic','sliced'],[6,'','potato','pot','medium|peeled and roughly chopped'],[1900,'ml','water','water','cold, or half water and half chicken stock'],[450,'g','kale','kale','stems removed (or collard greens)'],[null,'','black-pepper','pep','or white pepper']]]
  ],
  alt:{
    chorizo:{skip:'A plainer soup, but still good.',swaps:[{n:'loose chorizo, browned and blended into the soup',note:'A tester could only find loose chorizo and did this, and called it a do-again.'},{n:'spicy salami',note:'A cook used it for a family Christmas dinner and found it delicious.'}]},
    kale:{must:'It\u2019s the green in green soup.',swaps:[{n:'cavolo nero',r:1,u:'g',note:'A tester and a cook both used it and liked it.'}]},
    water:{must:'It\u2019s the soup.',swaps:[{n:'chicken stock, for half or all of it',r:1,u:'ml',note:'Cooks found homemade stock made it much richer. Taste before salting.',src:'Leite\u2019s Culinaria (David Leite)'}]},
    pot:{must:'They thicken the soup.'},
    onion:{must:'It\u2019s the soup\u2019s base.'},
    garlic:{skip:'A little less flavour.'},pep:{skip:'Hardly any change.'}
  },
  prep:[
    {t:'Strip the kale',who:'kid',kid:'Wash the kale, then pull the leaves off the tough stems.',use:[['kale',1]]},
    {t:'Peel the potatoes',who:'both',kid:'Peel the potatoes with a grown-up close by, pushing the peeler away from you.',use:[['pot',1]]}
  ],
  steps:[
    {t:'Chop everything',who:'grown',lv:4,why:'a sharp knife',kid:'The chorizo, onion and potatoes get chopped, and the kale gets cut into thin ribbons.',
     d:'Slice the chorizo into 6 mm coins. Dice the onion, slice the garlic and roughly chop the potatoes. Roll the kale leaves up tightly and slice them as thinly as you can into fine ribbons.',use:[]},
    {t:'Brown the chorizo',who:'grown',lv:5,why:'hot oil',kid:'The chorizo coins sizzle until browned, then come out.',
     d:'Warm the oil in a large pot over medium heat. Brown the chorizo lightly on both sides, 3 to 5 minutes. Lift it out with a slotted spoon, leaving the oil in the pot, and set it aside.',use:[['oil',1],['chorizo',1]]},
    {t:'Soften the onion',who:'grown',lv:5,why:'the pot is hot',kid:'The onion cooks until soft, then the garlic goes in.',
     d:'Add the onion and a pinch of salt and cook for 5 to 7 minutes until soft and see-through. Add the garlic and cook 2 minutes more.',use:[['onion',1],['salt',null,'a pinch'],['garlic',1]]},
    {t:'Simmer the potatoes',who:'grown',lv:5,why:'a big pot of boiling water',kid:'In go the potatoes and water. They bubble until nearly soft.',
     d:'Add the potatoes and the {1900:ml} of cold water (or water and stock). Bring to the boil, then simmer for 10 to 20 minutes, until the potatoes are almost tender. Season with a little salt as it cooks. Take it off the heat and let it cool a little.',use:[['pot',1],['water',1],['salt',null,'a little']]},
    {t:'Blend it smooth',who:'grown',why:'hot soup in a blender',kid:'A grown-up blends the soup smooth.',
     d:'Pur\u00e9e the soup with a stick blender until smooth, or in batches in a food processor. You can blend in half the chorizo if you like.',use:[['Soup (from step 4)']]},
    {t:'Cook the greens',who:'grown',lv:5,why:'the pot is hot',kid:'In go the kale ribbons. Then taste with a grown-up.',
     d:'Stir in the kale, bring back to the boil and simmer for 2 to 5 minutes, until tender. Tougher greens like collards may need much longer. Taste, and season with salt and pepper.',use:[['kale',1],['salt',null,'to taste'],['pep',1]]}
  ],
  topping:{who:'kid',t:'Ladle into bowls and top with the chorizo.',kid:'Put a few chorizo coins on each bowl.',use:[['chorizo',0,'browned in step 2']]},
  ahead:[['Next day','A tester found it better the next day. It thickens as it cools.'],['Freezing','Cool it, then freeze in portions for up to 3 months, David says.']],
  notes:'In Portugal it\u2019s often just one slice of sausage per bowl. A tester used only half the kale for a soupier bowl.'
}
);
