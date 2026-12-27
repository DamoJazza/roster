/* Everyday recipes, batch C: minestrone, bean chilli and spinach dal.
   The format is explained at the top of recipes-data.js. */
var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'minestrone',
  title:'Minestrone',
  cuisine:'Italian',
  meals:['Lunch','Dinner'],
  credit:'From Kathryne Taylor (Cookie and Kate), who writes about vegetarian home cooking.',
  link:'https://cookieandkate.com/classic-minestrone-soup-recipe/',
  why:'4.9 stars from 1,321 ratings, read 28 Dec 2026. We read about 150 comments over three pages; about 110 were from people who had made it, some every week and others for years. Cooks say it takes any vegetables they have, kids like it, and it is even better the next day. The one common trouble was the pasta: left in the pot it swells and drinks up the soup. More than ten cooks advise boiling it separately, and Kate does too when she wants leftovers. A few found it needed a little more water or salt, while others with salty stock added none.',
  fix:'We cook the pasta in its own pot, as so many cooks advised. We start with half the salt and reduced-salt stock, then taste at the end: cooks who used stock and tomatoes with no added salt were just as happy. Spinach goes in for the last few minutes, as some cooks do, because it nearly disappears if it simmers for 20. Converted by us: a 28 oz can of tomatoes is two 400 g cans, 4 cups of stock is 950 ml, 2 cups of water is about 500 ml, 2 cups of vegetables is about 300 g, 1 cup of small pasta is about 120 g and 2 cups of baby spinach is about 60 g.',
  blurb:'A big, chunky Italian soup of vegetables, beans and tomato. Use whatever vegetables are in the fridge.',
  serves:6,
  each:'a big bowl each',
  colour:'#dc2626',
  allergens:[['wheat (gluten)',['pasta']],['wheat (gluten) in some stocks',['stock']],['dairy',['parm']]],
  groups:[
    ['Soup',[[4,'tbsp','ev-olive-oil','oil'],[1,'','brown-onion','onion','medium|chopped'],[2,'','carrot','carrot','medium|peeled and chopped'],[2,'','celery','celery','chopped'],[4,'tbsp','tomato-paste','paste'],[1,'','courgette','courg','medium|chopped'],[120,'g','green-bean','gbean','in 2 cm pieces'],[4,'','garlic','garlic','crushed'],[0.5,'tsp','dried-oregano','oreg'],[0.5,'tsp','dried-thyme','thyme'],[800,'g','diced-tomatoes','tom','2 cans, with their juice'],[950,'ml','vegetable-stock','stock','reduced-salt'],[500,'ml','water','water'],[0.5,'tsp','salt','salt','then more to taste'],[2,'','bay-leaf','bay'],[null,'','chilli-flakes','chilli','a pinch, if you like'],[null,'','black-pepper','pep'],[400,'g','cannellini-bean','beans','1 can, rinsed and drained'],[60,'g','spinach','spin','baby leaves, about 2 big handfuls'],[2,'tsp','lemon-juice','lemon']]],
    ['Pasta',[[120,'g','macaroni','pasta','or other small pasta, wholemeal if you can find it']]],
    ['To serve',[[null,'','parmesan','parm','finely grated']]]
  ],
  alt:{
    oil:{must:'It softens the vegetables, and a spoonful at the end adds flavour.'},
    onion:{must:'It starts the flavour of the soup.'},
    carrot:{must:'Carrot, onion and celery are the base of the soup.'},
    celery:{must:'Carrot, onion and celery are the base of the soup.',swaps:[{n:'bok choy',note:'One cook used it in place of the celery and the greens.',src:'A cook at Cookie and Kate'}]},
    paste:{skip:'Lighter and less rich. Two cooks left it out and still liked the soup.'},
    courg:{skip:'Use about 300 g of any vegetables in all.',swaps:[{n:'k\u016bmara, potato, pumpkin or squash',note:'Cut it into 1 cm pieces so it goes soft in time.',src:'Cookie and Kate, and its cooks'}]},
    gbean:{skip:'Use about 300 g of any vegetables in all.',swaps:[{n:'peas, fresh or frozen',src:'Cookie and Kate'}]},
    garlic:{skip:'A little less savoury.'},
    tom:{must:'They make the broth.',swaps:[{n:'fresh tomatoes, chopped',src:'Cookie and Kate'}]},
    stock:{must:'It is the body of the soup.',swaps:[{n:'chicken stock',r:1,u:'ml',note:'Several cooks used it. No longer vegetarian.',src:'Cookie and Kate'}]},
    bay:{skip:'Hardly any change.'},
    chilli:{skip:'A milder soup: good for little ones.'},
    beans:{must:'They make the soup filling.',swaps:[{n:'canned red kidney beans, butter beans or chickpeas',r:1,u:'g',note:'Kate says to use any bean you like.',src:'Cookie and Kate'}]},
    spin:{skip:'A bit less green.',swaps:[{n:'kale or silverbeet, chopped',r:1,u:'g',note:'Tougher leaves go in with the beans at step 5.',src:'Cookie and Kate'}]},
    lemon:{skip:'A little less bright.'},
    pasta:{skip:'Some cooks leave it out and use the beans alone.',swaps:[{n:'gluten-free pasta',r:1,u:'g',note:'Pick a sturdy one.',contains:[],src:'Cookie and Kate'}]},
    parm:{skip:'No dairy, and still tasty.'}
  },
  prep:[
    {t:'Wash the vegetables',who:'kid',kid:'Wash the carrots, celery, courgette, green beans and spinach in cool water.',use:[['carrot',1],['celery',1],['courg',1],['gbean',1],['spin',1]]},
    {t:'Rinse and measure',who:'kid',kid:'Rinse the beans in a sieve. Measure the oregano, thyme and salt into a little bowl.',use:[['beans',1],['oreg',1],['thyme',1],['salt',1]]}
  ],
  steps:[
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The vegetables get chopped into small chunks. Snap the green beans with your fingers!',
     d:'Peel and chop the carrots. Chop the onion, celery and courgette into small chunks, snap or cut the green beans into 2 cm pieces, and crush the garlic.',use:[['The onion, carrots, celery, courgette, green beans and garlic']]},
    {t:'Soften the base',who:'grown',lv:5,why:'hot oil',kid:'The onion, carrot and celery sizzle until soft.',
     d:'Heat {3:tbsp} of the oil in a very large pot over medium heat. Cook the onion, carrots, celery and tomato paste for 7 to 10 minutes, stirring often, until the vegetables soften.',use:[['oil',0.75,'most of it'],['onion',1],['carrot',1],['celery',1],['paste',1]]},
    {t:'Add the rest of the vegetables',who:'grown',lv:5,why:'the pot is hot',kid:'In go the courgette, green beans, garlic and herbs. Smell that!',
     d:'Stir in the courgette, green beans, garlic, oregano and thyme and cook for about 2 minutes, until it smells good.',use:[['courg',1],['gbean',1],['garlic',1],['oreg',1],['thyme',1]]},
    {t:'Simmer',who:'grown',lv:5,why:'boiling soup',kid:'Tomatoes, stock and water go in. Set a timer for 15 minutes once it bubbles.',
     d:'Pour in the tomatoes with their juice, the stock and the water. Add the salt, bay leaves, chilli flakes and plenty of pepper. Bring to the boil, turn down to a gentle simmer, and cook for 15 minutes with the lid a little open.',use:[['tom',1],['stock',1],['water',1],['salt',1],['bay',1],['chilli',1],['pep',1]]},
    {t:'Add the beans',who:'grown',lv:5,why:'the pot is hot',kid:'In go the beans. Set a timer for 20 minutes.',
     d:'Stir in the beans, take the lid off and simmer for about 20 minutes more, until every vegetable is tender. If it gets too thick, add a splash of water.',use:[['beans',1]]},
    {t:'Cook the pasta',who:'grown',lv:5,why:'boiling water',kid:'The pasta cooks in its own pot, so it can\u2019t drink up all the soup.',
     d:'While the soup simmers, cook the pasta in a second pot of boiling water for the time on the packet. Drain it well.',use:[['pasta',1]]},
    {t:'Finish the soup',who:'both',kid:'A grown-up drops in the spinach and stirs. Squeeze in the lemon, then taste a cooled spoonful.',
     d:'Stir in the spinach for the last 2 to 3 minutes, until it wilts. Take the pot off the heat, lift out the bay leaves, and stir in the lemon juice and the last of the oil. Taste, and add a little more salt only if it needs it.',use:[['spin',1],['lemon',1],['oil',0.25,'the last of it']]}
  ],
  topping:{who:'both',t:'Spoon some pasta into each bowl, ladle the soup over and finish with a little parmesan.',kid:'Put a scoop of pasta in each bowl and sprinkle the parmesan on top.',use:[['parm',1],['The pasta (from step 6)'],['The soup (from step 7)']]},
  ahead:[['The day before','It tastes even better the next day. Chill it within 2 hours and keep it 3 to 4 days in the fridge, with the pasta in its own container.'],['Freezing','Freeze the soup without the pasta, and cook fresh pasta when you eat it.']],
  notes:'If you use potato, cut it small: tomato can slow it down, so one cook softens it in the stock before the tomatoes go in. For a creamier soup, some cooks blend about a third of it. Lovely with wholegrain bread.'
},
{
  id:'bean-chilli',
  title:'Mild beef and bean chilli',
  cuisine:'American',
  meals:['Dinner'],
  credit:'From Budget Bytes, where it is called classic homemade chili.',
  link:'https://www.budgetbytes.com/basic-chili/',
  why:'4.82 stars from 244 ratings, read 28 Dec 2026. We read about 35 comments over two pages; about 17 were from people who had made it, and some have cooked it for years. Cooks call it easy, and one, who says it\u2019s good for kids, makes it every 3 to 4 weeks. Nobody reported a mistake. One cook wanted another can of tomatoes and about twice the spices, while others made it just as written and loved it, so taste it at the end. A longer simmer makes it richer.',
  fix:'We add a capsicum and some sweetcorn: at least five cooks put in one or both and were happy. The cayenne moves to the table, so the pot is mild for kids and anyone can heat up their own bowl. We use lean mince. US cans are a little bigger than ours (about 410 to 440 g), so we use 400 g cans. Converted by us: 1 lb of mince is 450 g and a 6 oz can of tomato paste is 170 g.',
  blurb:'A thick, tomatoey pot of beans and beef with mild spices. Put the hot stuff on the table and let everyone choose.',
  serves:6,
  each:'about 1 heaped cup each, over rice',
  colour:'#9a3412',
  allergens:[['dairy',['yog']]],
  groups:[
    ['Chilli',[[2,'tbsp','olive-oil','oil'],[1,'','brown-onion','onion','large|finely diced'],[1,'','capsicum','cap','diced'],[2,'','garlic','garlic','crushed'],[450,'g','beef-mince','mince','lean'],[400,'g','kidney-bean','kid','1 can, rinsed and drained'],[400,'g','black-bean','black','1 can, rinsed and drained'],[400,'g','diced-tomatoes','tom','1 can, with the juice'],[170,'g','tomato-paste','paste'],[150,'g','sweetcorn','corn','frozen or canned, drained'],[250,'ml','water','water']]],
    ['Spice mix',[[1,'tbsp','mild-chilli-powder','chilli'],[1,'tsp','ground-cumin','cumin'],[0.25,'tsp','garlic-powder','garpow'],[0.5,'tsp','onion-powder','onpow'],[0.5,'tbsp','brown-sugar','sugar'],[1,'tsp','salt','salt'],[0.5,'tsp','black-pepper','pep']]],
    ['At the table',[[null,'','brown-rice','rice','cooked'],[null,'','plain-yoghurt','yog'],[null,'','coriander','cori','leaves picked'],[null,'','cayenne','cay','a tiny pinch, only for those who like heat']]]
  ],
  alt:{
    cap:{skip:'It isn\u2019t in the original recipe, but several cooks add it.',swaps:[{n:'2 sticks of celery, diced',note:'One cook added celery and loved it.',src:'A cook at Budget Bytes'}]},
    mince:{must:'It\u2019s a main part, unless you go meat-free.',swaps:[{n:'turkey mince',r:1,u:'g',src:'Budget Bytes'},{n:'a third can of beans, such as pinto',note:'Meat-free. The same site\u2019s vegetarian chilli uses three cans of beans with corn and capsicum.',src:'Budget Bytes'}]},
    kid:{must:'The beans make it a chilli.',swaps:[{n:'any other canned beans',r:1,u:'g',note:'Cooks mix and match pinto, black and white beans.',src:'Cooks at Budget Bytes'}]},
    black:{must:'The beans make it a chilli.',swaps:[{n:'any other canned beans',r:1,u:'g',note:'Cooks mix and match pinto, kidney and white beans.',src:'Cooks at Budget Bytes'}]},
    tom:{must:'It makes the sauce.',swaps:[{n:'canned crushed tomatoes',r:1,u:'g',note:'A smoother sauce.',src:'Budget Bytes'}]},
    paste:{skip:'Thinner and lighter. One cook always leaves it out.'},
    corn:{skip:'It isn\u2019t in the original recipe, but several cooks add it.'},
    chilli:{must:'It\u2019s the main flavour. Pick a mild one.'},
    sugar:{skip:'It only softens the sharpness of the tomato. The recipe says you can leave it out.',swaps:[{n:'honey or maple syrup',r:1,u:'tbsp',src:'Budget Bytes'}]},
    garpow:{skip:'Add one more clove of garlic instead.'},
    onpow:{skip:'A little less savoury.'},
    rice:{skip:'Have it with baked k\u016bmara or potatoes instead.'},
    yog:{skip:'No dairy. Yoghurt helps cool a bowl that\u2019s too hot.'},
    cori:{skip:'No green on top.'},
    cay:{skip:'Keep it mild.'}
  },
  prep:[
    {t:'Mix the spices',who:'kid',kid:'Measure the chilli powder, cumin, garlic powder, onion powder, brown sugar, salt and pepper into a little bowl and stir. Wash your hands after, and keep them away from your eyes.',use:[['chilli',1],['cumin',1],['garpow',1],['onpow',1],['sugar',1],['salt',1],['pep',1]]},
    {t:'Rinse the beans',who:'kid',kid:'A grown-up opens the cans. Tip the beans into a sieve and rinse them until the bubbles are gone.',use:[['kid',1],['black',1]]}
  ],
  steps:[
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The onion, capsicum and garlic get chopped small.',
     d:'Finely dice the onion, dice the capsicum and crush the garlic.',use:[['The onion, capsicum and garlic']]},
    {t:'Soften the vegetables',who:'grown',lv:5,why:'hot oil',kid:'Onion, capsicum and garlic sizzle until soft.',
     d:'Heat the oil in a large pot over medium heat. Cook the onion, capsicum and garlic, stirring, until soft and see-through, about 5 to 8 minutes.',use:[['oil',1],['onion',1],['cap',1],['garlic',1]]},
    {t:'Brown the mince',who:'grown',lv:5,why:'raw meat and a hot pot',kid:'The mince goes in and turns from pink to brown.',
     d:'Add the mince, break it up with a wooden spoon and cook until there is no pink left. Spoon off any extra fat.',use:[['mince',1]]},
    {t:'Add everything else',who:'both',kid:'Tip in the beans, corn and your bowl of spices, then stand back. A grown-up stirs.',
     d:'Add the beans, tomatoes, tomato paste, sweetcorn, water and the spice mix. Stir until the tomato paste has melted in.',use:[['kid',1],['black',1],['tom',1],['paste',1],['corn',1],['water',1],['chilli',1],['cumin',1],['garpow',1],['onpow',1],['sugar',1],['salt',1],['pep',1]]},
    {t:'Simmer',who:'grown',lv:5,why:'thick chilli spits when it\u2019s hot',kid:'Lid on. Set a timer for 30 minutes. Longer is even better.',
     d:'Bring it to a gentle simmer, put the lid on, turn the heat to low and cook for at least 30 minutes, stirring now and then so it doesn\u2019t stick. Add a splash of water if it gets too thick.',use:[['The chilli (from step 4)']]},
    {t:'Taste it',who:'both',kid:'Blow on a small spoonful and taste. Does it need more cumin?',
     d:'Taste, and add a little more cumin or mild chilli powder if you\u2019d like more flavour.',use:[['The chilli (from step 5)']]}
  ],
  topping:{who:'kid',t:'Serve over brown rice, with yoghurt, coriander and the cayenne on the table.',kid:'Scoop rice into the bowls and add a spoonful of yoghurt. The cayenne is hot, so ask a grown-up first!',use:[['rice',1],['yog',1],['cori',1],['cay',1]]},
  ahead:[['Leftovers','Chill it within 2 hours. It keeps 3 to 4 days in the fridge.'],['Freezing','It freezes for up to 3 months. Cool it first, and leave the toppings off. Reheat until steaming hot all the way through.']],
  notes:'US \u201cchili powder\u201d is a mild blend. If your jar is plain, hot chilli powder, start with a pinch. Canned beans and tomatoes with no added salt work well here.'
},
{
  id:'dal-palak',
  title:'Spinach dal (dal palak)',
  cuisine:'Indian',
  meals:['Dinner','Lunch'],
  credit:'From Swasthi Shreekanth (Swasthi\u2019s Recipes, also called Indian Healthy Recipes), who has cooked Indian food at home for about 20 years.',
  link:'https://www.indianhealthyrecipes.com/dal-palak-recipe/',
  why:'5 stars from 316 ratings, read 28 Dec 2026. The page has 241 comments but only shows the newest; we read all 21 we could see, and about 14 were from people who had made it. One cooks it every week. Red lentils worked for at least three of them, one in an ordinary saucepan like this version. One cook found the green chillies too hot, and one, using an electric pressure cooker, found the dal too thin and said to use less water. Nobody reported a mistake.',
  fix:'We put the green chilli on the table instead of in the pot, since it was too hot for one cook, and another left it out and still gave 5 stars. We leave out the dried red chilli and the pinch of asafoetida (hing), which the recipe marks as optional. We start with the smaller amount of water, as the thin-dal cook advised, and add more only if it\u2019s needed. The recipe gives no time for a saucepan, only \u201cuntil mushy\u201d: 15 to 20 minutes is ours, the same as our Turkish red lentil soup. Converted by us: \u00bd cup of lentils is about 100 g and 1\u00bc cups of water is 300 ml.',
  blurb:'Soft golden lentils with spinach, sizzled cumin and a squeeze of lemon. Everyday food in homes all over India.',
  serves:3,
  each:'a big scoop each, over rice',
  colour:'#ca8a04',
  allergens:[['dairy',['ghee']]],
  groups:[
    ['Dal',[[100,'g','red-lentil','lent','rinsed well'],[1,'','tomato','tom','small|chopped'],[300,'ml','water','water'],[null,'','water','water2','hot, as needed']]],
    ['Spinach and spices',[[1.5,'tbsp','ghee','ghee'],[0.75,'tsp','cumin-seed','cumin'],[1,'tsp','ginger','ginger','finely chopped'],[1,'','garlic','garlic','finely chopped'],[100,'g','spinach','spin','baby leaves, finely chopped'],[0.25,'tsp','turmeric','turm'],[0.5,'tsp','salt','salt','or to taste'],[0.5,'tsp','kasoori-methi','methi','if you have it']]],
    ['To finish',[[1,'tbsp','lemon-juice','lemon'],[null,'','brown-rice','rice','cooked'],[null,'','green-chilli','chilli','finely sliced, only for those who like heat']]]
  ],
  alt:{
    lent:{must:'They are the dal.',swaps:[{n:'split yellow mung beans (moong dal)',r:1,u:'g',note:'Thicker. Swasthi likes a half and half mix. Cook until mushy.',src:'Indian Healthy Recipes'},{n:'toor dal',r:1,u:'g',note:'The first choice in the recipe, but slower: soak it for up to an hour and cook until mushy, or use a pressure cooker.',src:'Indian Healthy Recipes'}]},
    tom:{skip:'The recipe says it\u2019s optional.'},
    ghee:{must:'You need some fat to sizzle the cumin.',swaps:[{n:'neutral oil, such as canola',r:1,u:'tbsp',note:'No dairy.',contains:[],src:'Indian Healthy Recipes'},{n:'butter',r:1,u:'tbsp',note:'Watch it, as it browns faster.',contains:['dairy'],src:'Indian Healthy Recipes'}]},
    cumin:{must:'The sizzled cumin is the main flavour.'},
    ginger:{skip:'The recipe lets you use ginger, garlic or both.'},
    garlic:{skip:'The recipe lets you use ginger, garlic or both.'},
    spin:{must:'It\u2019s half of the name: palak is spinach.',swaps:[{n:'kale, finely chopped',r:1,u:'g',note:'Takes longer to soften. Add a little extra lemon.',src:'Indian Healthy Recipes'}]},
    turm:{skip:'The colour is paler.'},
    methi:{skip:'The recipe says it\u2019s optional.'},
    lemon:{must:'The lemon wakes it all up.',swaps:[{n:'amchur (dry mango powder)',r:1/3,u:'tbsp',note:'That\u2019s 1 tsp for each tablespoon of lemon juice.',src:'Indian Healthy Recipes'}]},
    rice:{skip:'Have it with roti or other flatbread instead.'},
    chilli:{skip:'Leave it off and it stays mild.'}
  },
  prep:[
    {t:'Rinse and soak the lentils',who:'kid',kid:'Rinse the lentils in a sieve about three times, then leave them in a bowl of cool water for 15 minutes.',use:[['lent',1]]},
    {t:'Wash the spinach',who:'kid',kid:'Swish the spinach in a big bowl of cool water, then shake it dry.',use:[['spin',1]]},
    {t:'Squeeze and measure',who:'kid',kid:'Squeeze the lemon. Measure the cumin seeds into one little bowl, and the turmeric and salt into another.',use:[['lemon',1],['cumin',1],['turm',1],['salt',1]]}
  ],
  steps:[
    {t:'Chop',who:'grown',lv:4,why:'a sharp knife',kid:'The tomato, ginger, garlic and spinach get chopped.',
     d:'Chop the tomato. Finely chop the ginger, garlic and spinach, and slice the green chilli if you\u2019re using it.',use:[['The tomato, ginger, garlic, spinach and chilli']]},
    {t:'Cook the lentils',who:'grown',lv:5,why:'boiling water',kid:'The lentils bubble until they go soft and mushy. Set a timer for 15 minutes.',
     d:'Drain the lentils. Put them in a saucepan with the tomato and {300:ml} of water and bring to the boil. Turn the heat down and simmer for about 15 to 20 minutes, stirring now and then, until the lentils are completely soft. Top up with a little hot water if the pan gets dry. Mash or whisk until fairly smooth.',use:[['lent',1],['tom',1],['water',1],['water2',null,'only as needed']]},
    {t:'Sizzle the spices',who:'grown',lv:5,why:'hot ghee can spit',kid:'The cumin seeds sizzle and pop. Listen!',
     d:'Heat the ghee in a wide pan over medium heat. Add the cumin seeds. When they sizzle, add the ginger and garlic and fry for about a minute, without letting them burn.',use:[['ghee',1],['cumin',1],['ginger',1],['garlic',1]]},
    {t:'Wilt the spinach',who:'grown',lv:5,why:'the pan is hot',kid:'A giant pile of spinach shrinks to almost nothing!',
     d:'Add the spinach and stir for 3 to 4 minutes until soft.',use:[['spin',1]]},
    {t:'Bring it together',who:'grown',lv:5,why:'the dal is hot',kid:'The lentils go in and turn golden yellow.',
     d:'Stir in the cooked lentils, turmeric and salt and let it bubble gently for a minute or two. Add a little hot water if you\u2019d like it looser. Crush the kasoori methi between your fingers and stir it in.',use:[['The lentils (from step 2)'],['turm',1],['salt',1],['methi',1]]},
    {t:'Finish',who:'both',kid:'Off the heat, pour in the lemon juice and stir.',
     d:'Take the pan off the heat and stir in the lemon juice. Taste for salt.',use:[['lemon',1]]}
  ],
  topping:{who:'kid',t:'Spoon over rice, with sliced green chilli on the table for anyone who wants it.',kid:'Scoop rice into the bowls, then the dal on top. Don\u2019t touch the chilli.',use:[['rice',1],['chilli',1]]},
  ahead:[['Leftovers','Chill within 2 hours. Dal thickens as it sits, so add a splash of water when you reheat it, and heat it until steaming.']],
  notes:'Set Feed to 5 for a family pot, and use a bigger saucepan. Use baby spinach if you can: Swasthi says older leaves can taste bitter. Cooks stir in extra vegetables too, such as diced pumpkin, carrot or courgette.'
}
);
window.RECIPES=RECIPES;
