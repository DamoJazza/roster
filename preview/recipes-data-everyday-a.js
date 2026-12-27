/* Recipes: everyday breakfasts, lunches and sides, set A. Same format as
   recipes-data.js (see the notes at the top of that file). */
var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'apple-bircher',
  title:'Apple bircher muesli',
  cuisine:'Everyday',
  meals:['Breakfast'],
  credit:'From Cookie and Kate (Kathryne Taylor).',
  link:'https://cookieandkate.com/homemade-bircher-muesli-recipe/',
  why:'4.8 stars from 32 reviews, read 28 Dec 2026. We read about 55 of the 82 comments; about 30 were from people who had made it. Cooks call it easy, filling and a family favourite: Alicia\u2019s 2-year-old loves it, and Rax made a week\u2019s worth at a time for months. Nobody found a mistake. Two found it sweet: Alice said the apple alone was enough, and Jaimee stirred hers into coconut yoghurt. The one low score came from a cook who used a sweet fruit spread instead of the fresh apple.',
  fix:'We use unsweetened apple pur\u00e9e (Americans call it applesauce) and leave the honey as an extra, since cooks found the apple sweet enough. Cups converted by us: \u2153 cup of oats is about 30 g and \u2153 cup of milk about 80 ml.',
  blurb:'Oats that soften in the fridge while you sleep, with apple two ways: grated through the middle and crunchy on top.',
  serves:1,
  each:'1 jar each',
  colour:'#a16207',
  allergens:[['oats (gluten)',['oats']],['peanuts',['pb']],['dairy',['milk']],['tree nuts (walnuts)',['nuts']]],
  groups:[
    ['The night before',[[30,'g','rolled-oats','oats'],[1,'tbsp','raisins','rais'],[0.25,'tsp','ground-cinnamon','cinn'],[1,'tbsp','peanut-butter','pb','no added sugar or salt'],[2,'tbsp','apple-puree','puree'],[80,'ml','milk','milk','any kind you like']]],
    ['Apple',[[1,'','granny-smith-apple','apple','medium|half for the oats, half for the top']]],
    ['In the morning',[[null,'','walnut','nuts','chopped, a small handful'],[null,'','honey','honey','a little drizzle, only if you like']]]
  ],
  alt:{
    oats:{must:'They are the muesli.',swaps:[{n:'certified gluten-free oats',r:1,u:'g',note:'Some people with coeliac disease can\u2019t eat any oats, so check first.',src:'Cookie and Kate'}]},
    rais:{skip:'Less chewy and a little less sweet.',swaps:[{n:'dried cranberries or cherries',r:1,u:'tbsp',src:'Cookie and Kate'}]},
    pb:{skip:'Less creamy. Two cooks leave the nut butter out.',swaps:[{n:'almond butter',r:1,u:'tbsp',contains:['tree nuts (almonds)'],src:'Cookie and Kate'},{n:'sunflower seed butter',r:1,u:'tbsp',note:'For a jar with no nuts, leave the walnuts off too.',src:'Cookie and Kate'}]},
    puree:{must:'It makes the oats soft and fruity.'},
    milk:{must:'The oats need it to soften.',swaps:[{n:'almond milk',r:1,u:'ml',contains:['tree nuts (almonds)'],src:'Cookie and Kate'},{n:'soy milk',r:1,u:'ml',contains:['soy'],note:'Sarah used it.',src:'a cook in the comments'}]},
    apple:{must:'It\u2019s the main flavour.',swaps:[{n:'pear',r:1,u:'',note:'Amanda sometimes uses pear.',src:'a cook in the comments'}]},
    nuts:{skip:'Less crunch.',swaps:[{n:'pumpkin or sunflower seeds',src:'Cookie and Kate'},{n:'chopped almonds',contains:['tree nuts (almonds)'],src:'Cookie and Kate'}]},
    honey:{skip:'The apple and raisins are already sweet.'}
  },
  prep:[
    {t:'Wash the apple',who:'kid',kid:'Wash and dry the apple, and find a jar with a lid. It needs to hold about 2 cups.',use:[['apple',1]]}
  ],
  steps:[
    {t:'Mix the jar',who:'kid',kid:'Put the oats, raisins, cinnamon, peanut butter and apple pur\u00e9e in the jar and stir. Pour in the milk and stir again.',
     d:'Stir the oats, raisins, cinnamon, peanut butter and apple pur\u00e9e together in a jar or bowl with a lid. Pour in {80:ml} of milk and stir again until there are no dry patches.',use:[['oats',1],['rais',1],['cinn',1],['pb',1],['puree',1],['milk',1]]},
    {t:'Grate the apple',who:'kid',kid:'Grate half the apple, skin and all. Stop before your fingers get close. Stir it into the jar.',
     d:'Grate half of each apple, skin on, and stir it through the oats. Making two jars? Grate one whole apple between them tonight and save the other for the morning.',use:[['apple',0.5,'grated']]},
    {t:'Leave it overnight',who:'kid',kid:'Lid on, into the fridge, off to bed!',
     d:'Put the lid on and chill overnight. It needs at least 30 minutes, if you forgot.',use:[['The jar (from step 2)']]},
    {t:'Cut the crunchy apple',who:'grown',lv:4,why:'a sharp knife',kid:'The rest of the apple gets cut into matchsticks.',
     d:'In the morning, cut the rest of the apple into matchsticks. Give the oats a stir, and add a splash more milk if they\u2019re thicker than you like.',use:[['apple',0.5,'in matchsticks']]}
  ],
  topping:{who:'kid',t:'Top with the apple sticks and chopped walnuts, and a little honey if you like.',kid:'Pile on the apple sticks and nuts.',use:[['nuts',null,'a small handful'],['honey',null,'only if you like']]},
  ahead:[['A few days\u2019 worth','Kate says the jars keep up to 5 days in the fridge. Cut the apple for the top on the morning you eat it, so it stays crisp.'],['Warm it up','For a cold morning, warm the oats in the microwave in a microwave-safe bowl, stirring often, then add the fresh apple.']],
  notes:'Whole and chopped nuts are a choking risk for under-fives, so use smooth peanut butter and leave the walnuts off theirs. Plain yoghurt goes well with it.'
},
{
  id:'veggie-egg-muffins',
  title:'Veggie egg muffins',
  cuisine:'Everyday',
  meals:['Breakfast','Lunch'],
  credit:'From Sally\u2019s Baking Addiction (Sally McKenney).',
  link:'https://sallysbakingaddiction.com/egg-muffins-recipe/',
  why:'4.8 stars from 56 reviews, read 28 Dec 2026. We read about 90 comments over all three pages; about 50 were from people who had made them. Several make them every week, freeze them for quick breakfasts, or let the kids choose their own fillings. The one common trouble was sticking: about ten cooks had muffins cling to the tin. The cooks who used silicone trays or cups nearly all said they popped straight out. One cook found the texture spongy; Sally says they are like a frittata, not a soft quiche.',
  fix:'We put the sticking fix in the method: use a silicone muffin tray if you have one, or oil a non-stick tin really well, wait 5 minutes and run a knife around each muffin. Paper cases aren\u2019t reliable: they worked for one cook and stuck badly for another. We scoop the wet seeds out of the tomatoes, because one cook\u2019s muffins came out watery and Sally\u2019s team said to get the extra water out of the vegetables. Sally\u2019s 191\u00b0C is 190\u00b0C bake, or about 170\u00b0C fan bake.',
  blurb:'Little baked omelettes full of capsicum, tomato and spinach. Hot for breakfast, cold in a lunchbox.',
  serves:6,
  each:'2 muffins each',
  colour:'#ca8a04',
  allergens:[['egg',['egg']],['dairy',['milk','feta']]],
  groups:[
    ['Egg mix',[[8,'','egg','egg','size 7'],[80,'ml','milk','milk'],[0.25,'tsp','salt','salt'],[0.25,'tsp','black-pepper','pep'],[0.25,'tsp','onion-powder','onp'],[0.25,'tsp','garlic-powder','garp']]],
    ['Fillings',[[120,'g','capsicum','cap','any colour, finely chopped (about 1)'],[75,'g','tomato','tom','seeds scooped out, finely chopped (about 1)'],[15,'g','spinach','spin','finely chopped (a small handful)'],[100,'g','feta','feta','crumbled']]],
    ['For the tin',[[null,'','olive-oil','oil','or cooking spray, plenty of it']]]
  ],
  alt:{
    egg:{must:'They hold everything together.'},
    milk:{must:'A cook who used water instead had them stick badly.',swaps:[{n:'reduced-fat milk',r:1,u:'ml',note:'Shirley used it and liked the texture.',contains:['dairy'],src:'a cook in the comments'},{n:'oat milk',r:1,u:'ml',note:'Catherine used it.',contains:['oats (gluten)'],src:'a cook in the comments'}]},
    salt:{skip:'The feta is salty already. Janice leaves the salt out.'},
    onp:{skip:'A little less savoury.'},garp:{skip:'A little less savoury.'},
    cap:{skip:'Use more of the other vegetables.',swaps:[{n:'mushrooms',r:1,u:'g',note:'Cook them first so they aren\u2019t watery.',src:'a cook in the comments'},{n:'broccoli',r:1,u:'g',note:'Chop it very small.',src:'Sally\u2019s Baking Addiction'}]},
    tom:{skip:'Use more capsicum.'},
    spin:{skip:'Less green.',swaps:[{n:'kale',r:1,u:'g',src:'Sally\u2019s Baking Addiction'}]},
    feta:{skip:'Milder. Sally\u2019s team say you can leave the cheese out.',swaps:[{n:'tasty cheese, grated',r:1,u:'g',contains:['dairy'],note:'Good for anyone who doesn\u2019t like feta.',src:'Sally\u2019s Baking Addiction'}]}
  },
  prep:[
    {t:'Crack the eggs',who:'both',kid:'With a grown-up close by, crack the eggs into a big jug or bowl. Fish out any shell, then wash your hands.',use:[['egg',1]]},
    {t:'Wash the vegetables',who:'kid',kid:'Wash the capsicum, tomato and spinach, and dry them really well.',use:[['cap',1],['tom',1],['spin',1]]},
    {t:'Crumble the feta',who:'kid',kid:'Crumble the feta into a bowl with clean fingers.',use:[['feta',1]]}
  ],
  steps:[
    {t:'Heat the oven and oil the tin',who:'both',why:'the oven gets hot',kid:'A grown-up turns the oven on. You brush oil all over the inside of each muffin hole.',
     d:'Heat the oven to 190\u00b0C bake, or 170\u00b0C fan bake. Oil a 12-hole muffin tray very well, right up the sides. Silicone is best, sitting on a baking tray; otherwise use non-stick.',use:[['oil',null,'plenty']]},
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The veges get chopped very small. You scoop the wet seeds out of the tomato with a teaspoon.',
     d:'Scoop the seeds out of the tomato. Chop the capsicum, tomato and spinach finely, and pat dry anything that looks wet.',use:[['The capsicum, tomato and spinach']]},
    {t:'Whisk the eggs',who:'kid',kid:'Add the milk, salt, pepper, onion powder and garlic powder. Whisk just until it\u2019s all one yellow.',
     d:'Whisk the eggs, milk, salt, pepper, onion powder and garlic powder until just mixed. Too much whisking adds air, and they puff up then sink.',use:[['egg',1],['milk',1],['salt',1],['pep',1],['onp',1],['garp',1]]},
    {t:'Fill the tray',who:'both',kid:'Share the veges between the holes, about 2 spoonfuls each. Sprinkle on the feta. A grown-up helps pour the egg.',
     d:'Share the vegetables between the 12 holes, about 2 tablespoons in each, and top with the feta. Pour in the egg until each hole is about three quarters full.',use:[['cap',1],['tom',1],['spin',1],['feta',1]]},
    {t:'Bake',who:'grown',lv:5,why:'the oven is hot',kid:'Set a timer for 18 minutes. Watch them puff up through the oven door!',
     d:'Bake for 18 to 20 minutes, until puffed, golden at the edges and set in the middle with no runny egg. Dark tins brown faster: a few cooks baked theirs at 175\u00b0C instead, for about 22 minutes.',use:[['The filled tray (from step 4)']]},
    {t:'Rest, then lift out',who:'grown',lv:5,why:'the tray is hot',kid:'Wait 5 minutes. They sink a bit, and that\u2019s fine.',
     d:'Leave in the tray for 5 minutes, then run a thin knife around each one and lift it out.',use:[['The muffins']]}
  ],
  ahead:[['Lunchbox','Cool them, chill them within 2 hours, and pack them cold with an ice pack or a frozen drink bottle. NZ food safety advice (MPI) is to eat cooked food you\u2019re having cold within 2 days, or within 4 days if you heat it until piping hot.'],['Freezing','They freeze for up to 3 months, Sally says. Thaw overnight in the fridge, then heat until piping hot. From frozen, microwave for 1 to 2 minutes.'],['The night before','You can mix the egg and keep it covered in the fridge, then bake in the morning.']],
  notes:'Use up to about 1\u00bd cups of any chopped vegetables you have. Squeeze the water out of courgette, and cook mushrooms first. Good with wholegrain toast.'
},
{
  id:'balela-chickpea-salad',
  title:'Chickpea salad (balela)',
  cuisine:'Egyptian',
  meals:['Lunch','Sides'],
  credit:'From The Mediterranean Dish (Suzy Karadsheh), who says it\u2019s like the balela sold in Alexandria, Egypt.',
  link:'https://www.themediterraneandish.com/balela-salad-recipe/',
  why:'4.97 stars from 80 ratings, read 28 Dec 2026. We read about 80 comments over five pages; about 40 were from people who had made it. Cooks love the lemony dressing, and several take it for lunch: Cynthia has made it about 20 times and splits it into four boxes. Joy says it\u2019s even better after a night in the fridge. Nobody found a mistake. Two cooks took over an hour with all the chopping, though another reckoned on 20 minutes, and one noticed the chickpea skins coming loose, which are fine to eat.',
  fix:'We use paprika instead of Aleppo pepper, which is hard to find here: Laura did the same and loved it. We leave out the fresh chilli and chilli flakes, which Suzy says are optional, so grown-ups can add their own. We allow 25 minutes, not the 10 on the page. Cups converted by us: 2\u00bd cups of cherry tomatoes is about 375 g, and \u00bd cup of parsley about 30 g.',
  blurb:'A bright, crunchy bowl of chickpeas, tomatoes and herbs with a lemon dressing. No cooking at all.',
  serves:6,
  each:'a good bowlful each',
  colour:'#c2410c',
  allergens:[],
  groups:[
    ['Salad',[[800,'g','chickpea','chick','2 cans, rinsed and drained'],[0.5,'','capsicum','cap','green|chopped'],[375,'g','cherry-tomato','ctom','halved'],[50,'g','sun-dried-tomato','sdt','drained, chopped'],[4,'','spring-onion','spo','chopped, white and green parts'],[45,'g','kalamata-olive','kala','halved'],[35,'g','green-olives','gol','pitted|halved'],[30,'g','parsley','pars','leaves, chopped (about \u00bd cup)'],[15,'g','mint','mint','leaves, chopped (about \u00bd cup), or fresh basil']]],
    ['Dressing',[[60,'ml','ev-olive-oil','oil'],[2,'tbsp','white-wine-vinegar','vin'],[2,'tbsp','lemon-juice','lem'],[1,'','garlic','garlic','minced'],[1,'tsp','sumac','sumac'],[0.5,'tsp','paprika','pap'],[null,'','salt','salt','a pinch, to taste'],[null,'','black-pepper','pep']]]
  ],
  alt:{
    chick:{must:'They are the salad.',swaps:[{n:'canned white beans',r:1,u:'g',src:'The Mediterranean Dish'},{n:'canned black-eyed beans',r:1,u:'g',note:'Lynda used them.',src:'a cook in the comments'}]},
    cap:{skip:'Less crunch.',swaps:[{n:'celery sticks',r:4,u:'',note:'One cook used celery instead.',src:'a cook in the comments'}]},
    sdt:{skip:'Less rich. Heather left them out and still loved it.'},
    kala:{skip:'Less salty. Suzy says the olives can be left out.'},gol:{skip:'Less salty. Suzy says the olives can be left out.'},
    pars:{skip:'Less fresh. The authors say you can leave it out.'},
    mint:{skip:'Less fresh.',swaps:[{n:'fresh basil',r:1,u:'g',src:'The Mediterranean Dish'}]},
    vin:{must:'It gives the dressing its tang.',swaps:[{n:'white balsamic vinegar',r:1,u:'tbsp',note:'Two cooks used it.',src:'cooks in the comments'}]},
    lem:{must:'It\u2019s the main flavour of the dressing.'},
    sumac:{skip:'Less tangy: add extra lemon.',swaps:[{n:'grated lemon zest',src:'The Mediterranean Dish'}]},
    pap:{skip:'A little less warm.',swaps:[{n:'Aleppo pepper',r:1,u:'tsp',note:'What the recipe was written with. Mildly spicy.',src:'The Mediterranean Dish'}]}
  },
  prep:[
    {t:'Rinse the chickpeas',who:'kid',kid:'Tip the chickpeas into a sieve, rinse them under cold water and shake them dry.',use:[['chick',1]]},
    {t:'Wash the vegetables and herbs',who:'kid',kid:'Wash the capsicum, tomatoes, spring onions, parsley and mint. Pull the leaves off the stalks.',use:[['cap',1],['ctom',1],['spo',1],['pars',1],['mint',1]]},
    {t:'Squeeze the lemon',who:'kid',kid:'Squeeze the lemon and fish out any pips.',use:[['lem',1]]}
  ],
  steps:[
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The veges get chopped. You can snip the spring onions and herbs with kitchen scissors.',
     d:'Halve the cherry tomatoes and olives, checking the olives for stones. Chop the capsicum, sun-dried tomatoes, spring onions, parsley and mint.',use:[['The capsicum, tomatoes, spring onions, olives and herbs']]},
    {t:'Fill the bowl',who:'kid',kid:'Put the chickpeas and everything that\u2019s chopped into your biggest bowl.',
     d:'Put the chickpeas, capsicum, both kinds of tomato, spring onions, olives and herbs in a big bowl.',use:[['chick',1],['cap',1],['ctom',1],['sdt',1],['spo',1],['kala',1],['gol',1],['pars',1],['mint',1]]},
    {t:'Shake the dressing',who:'kid',kid:'Put the oil, vinegar, lemon, garlic, sumac and paprika in a jar. Lid on tight, then shake!',
     d:'Put the oil, vinegar, lemon juice, garlic, sumac and paprika in a jar with a small pinch of salt and some pepper. Shake well. Go easy on the salt, as the olives bring plenty.',use:[['oil',1],['vin',1],['lem',1],['garlic',1],['sumac',1],['pap',1],['salt',null,'a small pinch'],['pep',null]]},
    {t:'Toss and rest',who:'both',kid:'Pour the dressing over and toss gently. Taste it: does it want more lemon?',
     d:'Pour the dressing over and toss gently. Leave it for 30 minutes if you can, so the flavours mix. Toss again and taste before serving.',use:[['The salad and the dressing (from steps 2 and 3)']]}
  ],
  ahead:[['Lunchbox','Several cooks pack it for lunch, and it holds up well overnight. Pack it with an ice pack.'],['Keeping','Suzy\u2019s team say it keeps up to 5 days in the fridge. NZ food safety advice (MPI) for cooked food you eat cold is 2 days, so we\u2019d finish it by then.']],
  notes:'Lovely in a wholemeal pita, over spinach, or next to anything from the BBQ. For under-fives, cut the tomatoes and olives into quarters and squash the chickpeas a little.'
},
{
  id:'crunchy-seed-slaw',
  title:'Crunchy rainbow slaw with toasted seeds',
  cuisine:'Everyday',
  meals:['Sides'],
  credit:'From Cookie and Kate (Kathryne Taylor), adapted from a Jane Hughes cookbook.',
  link:'https://cookieandkate.com/simple-healthy-coleslaw-recipe/',
  why:'4.9 stars from 180 reviews, read 28 Dec 2026. The page has 420 comments; we read about 150, and about 100 were from people who had made it. It\u2019s a regular at barbecues and in lunches, and cooks say it won over an 18-year-old, a 13-year-old and a toddler. Two things came up. Four cooks found it bland, while others added extra lemon and loved it. Two said it loses its zing after a few hours.',
  fix:'We use the full 3 tablespoons of lemon juice (the page says 2 to 3), because cooks who added more lemon were happy, and we taste it before serving. Dress it just before eating for the most zing. Cups converted by us: 2 cups of sliced cabbage is about 150 g, 2 cups of grated carrot about 220 g, and the seeds come to a little under \u00be cup.',
  blurb:'Red and green cabbage, orange carrot and warm toasted seeds in a lemon dressing. Crunchy, zingy and very colourful.',
  serves:5,
  each:'a side each',
  colour:'#be185d',
  allergens:[['sesame',['ses']]],
  groups:[
    ['Slaw',[[150,'g','red-cabbage','rcab','finely sliced (about 2 cups)'],[150,'g','cabbage','gcab','green|finely sliced (about 2 cups)'],[220,'g','carrot','carrot','grated (about 3 medium)'],[4,'tbsp','parsley','pars','chopped'],[45,'g','pumpkin-seed','pump'],[45,'g','sunflower-seed','sun'],[1,'tbsp','sesame-seed','ses']]],
    ['Lemon dressing',[[60,'ml','olive-oil','oil'],[3,'tbsp','lemon-juice','lem','plus more to taste'],[1,'','garlic','garlic','minced'],[0.5,'tsp','ground-cumin','cumin'],[0.5,'tsp','salt','salt']]]
  ],
  alt:{
    rcab:{skip:'Use all green cabbage: several cooks do.'},
    gcab:{must:'It\u2019s the main crunch.',swaps:[{n:'savoy cabbage',r:1,u:'g',src:'cooks in the comments'},{n:'a bag of ready-cut slaw mix, with no dressing',r:1,u:'g',note:'Lots of cooks use one to save time.',src:'cooks in the comments'}]},
    carrot:{skip:'Less sweet and less colourful.'},
    pars:{skip:'Less fresh. Cooks who left it out still liked it.',swaps:[{n:'fresh coriander',r:1,u:'tbsp',src:'cooks in the comments'}]},
    pump:{skip:'Use more sunflower seeds.',swaps:[{n:'sliced almonds',r:1,u:'g',contains:['tree nuts (almonds)'],src:'a cook in the comments'}]},
    sun:{skip:'Use more pumpkin seeds.'},
    ses:{skip:'Still plenty of crunch.',swaps:[{n:'poppy seeds',r:1,u:'tbsp',src:'Cookie and Kate'}]},
    lem:{must:'It\u2019s the zing.',swaps:[{n:'lime juice',r:1,u:'tbsp',src:'cooks in the comments'}]},
    garlic:{skip:'Milder.'},
    cumin:{skip:'Kate says to leave it out if you don\u2019t like it.'}
  },
  prep:[
    {t:'Wash the vegetables',who:'kid',kid:'Wash the cabbage, carrots and parsley, and pull off any tatty cabbage leaves.',use:[['rcab',1],['gcab',1],['carrot',1],['pars',1]]},
    {t:'Measure the seeds',who:'kid',kid:'Measure the pumpkin, sunflower and sesame seeds into a little bowl.',use:[['pump',1],['sun',1],['ses',1]]},
    {t:'Squeeze the lemon',who:'kid',kid:'Squeeze the lemon and fish out any pips.',use:[['lem',1]]}
  ],
  steps:[
    {t:'Slice the cabbage',who:'grown',lv:4,why:'a sharp knife',kid:'The cabbage gets sliced as thin as ribbons.',
     d:'Slice both cabbages as finely as you can and put them in a big bowl.',use:[['rcab',1],['gcab',1]]},
    {t:'Grate and snip',who:'kid',kid:'Grate the carrots, stopping before your fingers get close. Snip the parsley. Add both to the bowl.',
     d:'Grate the carrots and chop or snip the parsley, then toss them with the cabbage.',use:[['carrot',1],['pars',1]]},
    {t:'Toast the seeds',who:'grown',lv:5,why:'the pan is hot and seeds can jump',kid:'Listen: the pumpkin seeds start to pop when they\u2019re ready!',
     d:'Toast the seeds in a dry frying pan over medium heat, stirring often, for a few minutes until they smell nutty and the pumpkin seeds start to pop. Tip them straight into a cool bowl so they don\u2019t burn.',use:[['pump',1],['sun',1],['ses',1]]},
    {t:'Shake the dressing',who:'kid',kid:'Put the oil, lemon, garlic, cumin and salt in a jar. Lid on tight, then shake!',
     d:'Shake the oil, lemon juice, garlic, cumin and salt together in a jar.',use:[['oil',1],['lem',1],['garlic',1],['cumin',1],['salt',1]]},
    {t:'Toss and taste',who:'both',kid:'Pour it over and toss it all up. Taste it. More lemon?',
     d:'Just before eating, pour the dressing over the slaw, add the seeds and toss well. Taste it, and squeeze in more lemon if it needs a lift.',use:[['The slaw, seeds and dressing']]}
  ],
  ahead:[['For later','Keep the cut vegetables in the fridge, with the seeds and the dressing in their own jars, and toss them together when you\u2019re ready. One cook took it camping this way.'],['Leftovers','Kate says it keeps for several days covered in the fridge, but it\u2019s best on the day. A squeeze of fresh lemon wakes it up. The red cabbage turns everything pink.']],
  notes:'Great with fish, falafel, burgers or anything off the BBQ. Add a can of rinsed chickpeas and it\u2019s lunch, as a few cooks do. Leave whole seeds off for under-fives.'
}
);
window.RECIPES=RECIPES;
