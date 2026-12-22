var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'mercimek-corbasi',
  title:'Turkish red lentil soup (mercimek \u00e7orbas\u0131)',
  cuisine:'Turkish',
  meals:['Lunch','Dinner'],
  credit:'From Zerrin and Yusuf (Give Recipe), a Turkish couple who write about Turkish home cooking.',
  link:'https://www.giverecipe.com/red-lentil-soup-ramadan-5/',
  why:'5 stars from 10 ratings, read 22 Dec 2026. We read about 30 comments over two pages; about 10 were from people who had made it. Cooks call it easy, better than other lentil soups they had tried, and good to freeze; one made it in a pressure cooker. The one common trouble was heat: four cooks found the full teaspoon of chilli flakes too spicy. Rebecca halved them and found it just right, another cook advised the same, and the authors agreed, since flakes vary by brand. One cook found it plain on the first day but better after a rest, and skims the froth for a cleaner taste.',
  fix:'We use half the chilli flakes, as Rebecca did with success and the authors advised. Cups converted by us: 1 cup of red lentils is about 200 g and 6 cups of water about 1.4 litres.',
  blurb:'A smooth, golden soup that Turkish families eat all year round. Everything goes in one pot, then a quick red oil goes on top.',
  serves:6,
  each:'a big bowl each',
  colour:'#ea580c',
  allergens:[],
  groups:[
    ['Soup',[[200,'g','red-lentil','lent','rinsed well'],[1,'','brown-onion','onion','medium|diced'],[1,'','garlic','garlic','peeled'],[1,'','carrot','carrot','medium|chopped'],[1,'','potato','potato','small|chopped'],[0.5,'tsp','chilli-flakes','chilli','Turkish pul biber if you have it'],[1,'tsp','ground-cumin','cumin'],[1,'tsp','black-pepper','pep'],[2,'tsp','dried-mint','mint1'],[1.5,'tsp','salt','salt','or to taste'],[1400,'ml','water','water'],[null,'','water','water2','hot, only if it\u2019s too thick']]],
    ['Red oil',[[2,'tbsp','olive-oil','oil'],[1,'tbsp','tomato-paste','paste'],[1,'tsp','paprika','paprika'],[1,'tsp','dried-mint','mint2']]],
    ['To serve',[[null,'','lemon','lemon','cut into wedges']]]
  ],
  alt:{
    lent:{must:'They are the soup.'},
    chilli:{skip:'A milder soup: good for little ones.',swaps:[{n:'paprika, chilli powder or cayenne',src:'Give Recipe'}]},
    mint1:{must:'Give Recipe say dried mint is essential to the taste.'},
    oil:{skip:'Leave out the whole red oil if you like: the authors call it optional, but recommended.'},
    paste:{skip:'The authors call the red oil optional.'},
    paprika:{skip:'The authors call the red oil optional.'},
    mint2:{skip:'A little less minty on top.'},
    lemon:{skip:'No squeeze of lemon at the table.'}
  },
  prep:[
    {t:'Rinse and measure',who:'kid',kid:'Rinse the lentils in a sieve under cold water until it runs clear. Measure the cumin, pepper, salt and the mint for the soup into a little bowl.',use:[['lent',1],['cumin',1],['pep',1],['salt',1],['mint1',1]]},
    {t:'Wash the vegetables',who:'kid',kid:'Wash the carrot and potato under cool water.',use:[['carrot',1],['potato',1]]}
  ],
  steps:[
    {t:'Chop the vegetables',who:'grown',lv:4,why:'a sharp knife',kid:'The onion, carrot and potato get chopped small.',
     d:'Dice the onion and chop the carrot and potato into small pieces. Peel the garlic.',use:[['The onion, carrot, potato and garlic']]},
    {t:'Into the pot',who:'grown',lv:5,why:'boiling water',kid:'Tip everything into the pot with a grown-up, then the water goes in.',
     d:'Put the lentils, onion, garlic, carrot, potato, chilli flakes, cumin, pepper, mint and salt into a large pot. Pour in {1400:ml} of water and bring to the boil over medium-high heat with the lid off. Skim off any froth that rises.',
     use:[['lent',1],['onion',1],['garlic',1],['carrot',1],['potato',1],['chilli',1],['cumin',1],['pep',1],['mint1',1],['salt',1],['water',1]]},
    {t:'Simmer',who:'grown',lv:5,why:'the pot is hot',kid:'It bubbles gently until everything is soft. Set a timer for 15 minutes.',
     d:'Turn the heat down to medium-low and simmer for 15 to 20 minutes, stirring now and then, until the lentils and vegetables are soft.',use:[['The soup (from step 2)']]},
    {t:'Blend',who:'grown',why:'very hot soup in a blender',kid:'It gets whizzed until smooth. Grown-ups only: the soup is very hot.',
     d:'Blend until smooth with a stick blender, or let it cool a little and blend in batches. Put it back on the lowest heat for about 5 minutes. The soup shouldn\u2019t be very thick: if it is, stir in a little hot water.',use:[['water2',null,'only if it\u2019s too thick']]},
    {t:'Make the red oil',who:'grown',lv:5,why:'hot oil',kid:'The oil, paste, paprika and mint sizzle for 30 seconds. Sniff!',
     d:'Warm the olive oil in a small pan, stir in the tomato paste, paprika and the rest of the mint, and cook for about 30 seconds.',use:[['oil',1],['paste',1],['paprika',1],['mint2',1]]},
    {t:'Finish',who:'both',kid:'Drizzle a little red oil over each bowl.',
     d:'Stir the red oil into the soup, or drizzle a little over each bowl.',use:[['The red oil (from step 5)']]}
  ],
  topping:{who:'kid',t:'Serve with lemon wedges to squeeze over.',kid:'Put a lemon wedge on each bowl.',use:[['lemon',1]]},
  ahead:[['Freezing','The authors say it freezes well: cool it, then freeze in a sealed container or bag. It thickens, so add a little water when you reheat.'],['Next day','One cook found it tastes even better after a day in the fridge.']],
  notes:'Use spearmint, not peppermint: the authors say peppermint tastes like mint lollies. Great with crusty bread.'
},
{
  id:'red-red',
  title:'Red red (Ghanaian bean stew)',
  cuisine:'Ghanaian',
  meals:['Dinner','Lunch'],
  credit:'From Afia (Eat with Afia), who writes about Ghanaian food and grew up eating red red at home.',
  link:'https://eatwithafia.com/ghanaian-beans-stew-red-red/',
  why:'The page has a rating box but shows no score or count, read 22 Dec 2026. We read all 23 comments shown; about 17 were from people who had made it. Cooks call it filling, cheap and good for meal prep, and most served it with fried or baked plantain, rice or both. Some used red palm oil, others vegetable or olive oil, and all were happy. One cook leaves out the Scotch bonnet for a 4-year-old. Nobody reported a mistake; one cook asked when the garlic goes in, and it goes in the blender with the tomatoes.',
  fix:'Nothing changed. Converted by us: 2 cups of dried beans is about 350 g, \u00bc cup is 60 ml (4 tbsp), a thumb of ginger is about 1 tbsp, and the 398 ml can of US tomato sauce is written as 400 g passata, NZ\u2019s nearest match. The recipe says \u201c1 tsp clove\u201d with the ground spices; we read it as ground cloves.',
  blurb:'Black-eyed beans simmered in a rich tomato sauce, served with sweet plantain. Ghana\u2019s favourite comfort food, and it\u2019s vegan.',
  serves:8,
  each:'a big scoop each, with plantain or rice',
  colour:'#be123c',
  allergens:[['wheat (gluten) in some stock powders',['stockp']]],
  groups:[
    ['Beans',[[350,'g','black-eyed-bean','beans','dried, soaked overnight']]],
    ['Blended sauce',[[0.5,'','red-onion','onion1','medium|roughly chopped'],[3,'','tomato','tom','roughly chopped'],[0.5,'','capsicum','cap','red|roughly chopped'],[2,'','garlic','garlic','peeled'],[1,'tbsp','ginger','ginger','chopped (a thumb-sized piece)'],[1,'','scotch-bonnet','scotch','seeds out for less heat'],[70,'ml','water','water','about, to help it blend']]],
    ['Stew',[[0.5,'','red-onion','onion2','medium|finely chopped'],[60,'ml','vegetable-oil','oil','or red palm oil'],[4,'tbsp','tomato-paste','paste'],[60,'ml','water','water2','only if the pot gets dry'],[1,'tbsp','curry-powder','curry'],[1,'tbsp','ground-cumin','cumin'],[1,'tsp','ground-cloves','clove'],[2,'','bay-leaf','bay'],[1,'tbsp','vegetable-stock-powder','stockp'],[400,'g','passata','passata']]],
    ['To serve',[[null,'','plantain','plantain','fried or baked'],[null,'','long-grain-rice','rice','cooked']]]
  ],
  alt:{
    beans:{must:'They are the stew.'},
    scotch:{skip:'Mild enough for little ones: one cook leaves it out for a 4-year-old.'},
    oil:{must:'You need it to cook the onion.',swaps:[{n:'red palm oil',r:1,u:'ml',note:'Afia gives it as an option; cooks who used it loved it.',src:'Eat with Afia'}]},
    passata:{must:'It makes the sauce.'},
    stockp:{skip:'Less savoury: taste, and add salt if it needs it.'},
    clove:{skip:'A little less warm spice.'},
    bay:{skip:'Hardly any change.'},
    plantain:{skip:'Serve it with rice instead.'},
    rice:{skip:'Serve it with plantain instead.'}
  },
  prep:[
    {t:'Soak the beans',who:'kid',kid:'The night before, put the beans in a big bowl and cover them with lots of cold water.',use:[['beans',1]]},
    {t:'Wash and measure',who:'kid',kid:'Wash the tomatoes and capsicum. Measure the curry powder, cumin, cloves and stock powder into a little bowl.',use:[['tom',1],['cap',1],['curry',1],['cumin',1],['clove',1],['stockp',1]]}
  ],
  steps:[
    {t:'Cook the beans',who:'grown',lv:5,why:'boiling water',kid:'The beans bubble until soft. Set a timer for 45 minutes.',
     d:'Drain and rinse the soaked beans. Put them in a pot, cover with water and cook over medium-high heat for 45 to 50 minutes, until soft. Drain.',use:[['beans',1],['water to cover the beans']]},
    {t:'Blend the sauce',who:'both',kid:'Press the blender button with a grown-up. Don\u2019t touch the hot chilli.',
     d:'While the beans cook, blend half the onion with the tomatoes, capsicum, garlic, ginger, Scotch bonnet and about {70:ml} of water until smooth.',use:[['onion1',1],['tom',1],['cap',1],['garlic',1],['ginger',1],['scotch',1],['water',1]]},
    {t:'Soften the onion',who:'grown',lv:5,why:'hot oil',kid:'The chopped onion sizzles until soft.',
     d:'Heat the oil in a large pot over medium heat and cook the finely chopped onion until soft.',use:[['oil',1],['onion2',1]]},
    {t:'Fry the paste',who:'grown',lv:5,why:'the pot is hot',kid:'The tomato paste gets stirred in.',
     d:'Stir in the tomato paste until it is well mixed. If the pot gets dry, add {60:ml} of water.',use:[['paste',1],['water2',1,'only if the pot gets dry']]},
    {t:'Simmer the sauce',who:'grown',lv:5,why:'the sauce spits',kid:'Tip in your bowl of spices. Lid on: it bubbles and spits!',
     d:'Add the blended sauce, your bowl of spices, the bay leaves and the passata. Cover and simmer for about 30 minutes, stirring often as it spits, until the sauce is thick and starts to catch on the bottom.',
     use:[['The blended sauce (from step 2)'],['curry',1],['cumin',1],['clove',1],['stockp',1],['bay',1],['passata',1]]},
    {t:'Add the beans',who:'grown',lv:5,why:'the pot is hot',kid:'In go the beans for 10 more minutes.',
     d:'Stir in the cooked beans and simmer for 10 minutes more.',use:[['The cooked beans (from step 1)']]}
  ],
  topping:{who:'kid',t:'Serve with fried or baked plantain, rice, or both.',kid:'Spoon it next to the plantain or rice.',use:[['plantain',1],['rice',1]]},
  ahead:[['The night before','Soak the beans.'],['Keeping','Cooks make a pot for lunches through the week.']],
  notes:'Afia says there is no red red without plantains. A whole Scotch bonnet makes it hot: take the seeds out, or leave it out for little ones.'
},
{
  id:'koshari',
  title:'Koshari',
  cuisine:'Egyptian',
  meals:['Dinner'],
  credit:'From Suzy Karadsheh (The Mediterranean Dish), who was born in Port Said, Egypt.',
  link:'https://www.themediterraneandish.com/egyptian-koshari-recipe/',
  why:'4.9 stars from 52 ratings, read 22 Dec 2026. The page has about 170 comments; we read about 50 of them (three pages), and about 21 were from people who had made it. Cooks call it easy to follow, and say kids and guests asked for seconds; one made it with a 13-year-old for a cooking-around-the-world project. The most common advice is to make extra crispy onions, as they go fast. Others cooked the rice and lentils separately, or took the lentils off while still firm, and both worked. A few found it makes a lot (more like 8 serves) and uses several pans. Nobody reported a mistake in the recipe.',
  fix:'Nothing changed. The \u201ctomato sauce\u201d is plain tomato pur\u00e9e (Suzy\u2019s team told a reader so), so we use passata: the 28 oz can is about 800 g. Cups converted by us: 1\u00bd cups of brown lentils about 285 g, 1\u00bd cups of rice about 300 g, 2 cups of elbow macaroni about 200 g, \u2153 cup of flour about 40 g, \u00bd cup of oil 125 ml, and 4 cups of water 1 litre.',
  blurb:'Egypt\u2019s favourite street food: rice, lentils and pasta, layered with a tangy tomato sauce, chickpeas and crispy onions.',
  serves:6,
  each:'a big plateful each',
  colour:'#92400e',
  allergens:[['wheat (gluten)',['flour','pasta']]],
  groups:[
    ['Crispy onions',[[1,'','brown-onion','fonion','large|sliced into thin rings'],[null,'','salt','fsalt','a sprinkle'],[40,'g','plain-flour','flour'],[125,'ml','vegetable-oil','foil','for frying']]],
    ['Tomato sauce',[[1,'tbsp','vegetable-oil','soil'],[1,'','brown-onion','sonion','small|grated'],[4,'','garlic','garlic','minced'],[1,'tsp','ground-coriander','scor'],[0.5,'tsp','chilli-flakes','chilli','optional, up to 1 tsp'],[800,'g','passata','passata'],[null,'','salt','ssalt','a pinch'],[null,'','black-pepper','spep','a pinch'],[1,'tbsp','white-vinegar','vinegar','up to 2 tbsp']]],
    ['Rice and lentils',[[285,'g','brown-lentil','lent','picked over and rinsed'],[1000,'ml','water','lwater','for the lentils'],[300,'g','medium-grain-rice','rice','rinsed, soaked 15 minutes, drained'],[1,'tbsp','vegetable-oil','roil'],[0.5,'tsp','salt','rsalt'],[0.5,'tsp','black-pepper','rpep'],[0.5,'tsp','ground-coriander','rcor'],[720,'ml','water','rwater','warm, about']]],
    ['Pasta and chickpeas',[[200,'g','macaroni','pasta'],[400,'g','chickpea','chick','1 can, rinsed and drained']]]
  ],
  alt:{
    lent:{must:'They are half of the koshari.',swaps:[{n:'canned lentils, drained and rinsed',note:'Suzy\u2019s team suggest starting with about 2 cups. They are already cooked, so skip step 5 and stir them in with the rice.',src:'The Mediterranean Dish'}]},
    rice:{must:'It is the base of the dish.'},
    pasta:{skip:'Suzy says the pasta can be left out, for example to make it gluten-free.',swaps:[{n:'gluten-free pasta',r:1,u:'g',note:'Suzy says it has worked, but it can go mushy.',contains:[],src:'The Mediterranean Dish'}]},
    flour:{must:'It makes the onions crisp.',swaps:[{n:'gluten-free flour',r:1,u:'g',note:'Suzy says it has worked.',contains:[],src:'The Mediterranean Dish'}]},
    chilli:{skip:'A milder sauce: the recipe makes it optional.'},
    vinegar:{skip:'A flatter sauce: the vinegar gives it its tang.'},
    chick:{skip:'One less layer.'},
    fonion:{must:'Cooks say the crispy onions are the best part.'}
  },
  prep:[
    {t:'Rinse and soak the rice',who:'kid',kid:'Rinse the rice in a sieve until the water runs clear, then leave it in a bowl of water for 15 minutes.',use:[['rice',1]]},
    {t:'Measure and rinse',who:'kid',kid:'Measure the coriander for the sauce and for the rice into two little bowls. Rinse the lentils and drain the chickpeas.',use:[['scor',1],['rcor',1],['lent',1],['chick',1]]}
  ],
  steps:[
    {t:'Slice the onions',who:'grown',lv:4,why:'a sharp knife',kid:'The big onion gets sliced into rings and the small one grated.',
     d:'Slice the large onion into thin rings. Grate the small onion for the sauce.',use:[['The two onions']]},
    {t:'Flour the onion rings',who:'kid',kid:'Sprinkle salt on the onion rings, toss them in the flour, and shake off the extra.',
     d:'Sprinkle the onion rings with salt, toss them in the flour and shake off the extra.',use:[['fonion',1],['fsalt',1],['flour',1]]},
    {t:'Fry the crispy onions',who:'grown',why:'frying in hot oil',kid:'The onions fry until crispy and brown. Stand back!',
     d:'Heat the oil in a frying pan over medium-high heat. Fry the onion rings, stirring often, for 15 to 20 minutes until deep brown and crisp but not burnt. Lift them onto paper towels.',use:[['foil',1],['The floured onion rings (from step 2)']]},
    {t:'Make the tomato sauce',who:'grown',lv:5,why:'the pan is hot',kid:'The sauce bubbles until thick, then the vinegar goes in.',
     d:'Heat {1:tbsp} of oil in a saucepan over medium-high heat and cook the grated onion until see-through and golden, not brown. Add the garlic, coriander and chilli flakes and stir for 30 to 45 seconds. Pour in the passata with a pinch of salt and pepper and simmer for about 15 minutes until thickened. Stir in the vinegar, turn the heat to low, cover and keep warm.',
     use:[['soil',1],['sonion',1],['garlic',1],['scor',1],['chilli',1],['passata',1],['ssalt',1],['spep',1],['vinegar',1]]},
    {t:'Part-cook the lentils',who:'grown',lv:5,why:'boiling water',kid:'The lentils boil until just soft. Set a timer for 15 minutes.',
     d:'Bring the lentils and {1000:ml} of water to the boil over high heat, then turn to low and cook for 15 to 17 minutes, until just tender but still firm. Drain and sprinkle with a little salt. They finish cooking with the rice.',use:[['lent',1],['lwater',1],['a little salt']]},
    {t:'Cook the rice and lentils',who:'grown',lv:5,why:'the pot is hot',kid:'Rice and lentils cook together with the lid on. No peeking!',
     d:'In a saucepan over medium-high heat, stir the drained rice and the lentils with the oil, salt, pepper and coriander for 3 minutes. Pour in warm water to cover by about 4 cm (about {720:ml}). Let it boil until the water drops a little, then cover, turn the heat to low and cook for about 20 minutes, until the water is gone and both are soft. Leave it covered for 5 minutes.',
     use:[['rice',1],['roil',1],['rsalt',1],['rpep',1],['rcor',1],['rwater',1],['The lentils (from step 5)']]},
    {t:'Cook the pasta',who:'grown',lv:5,why:'boiling water',kid:'The macaroni boils until just soft.',
     d:'Cook the macaroni in boiling salted water with a dash of oil until just tender, then drain.',use:[['pasta',1],['a dash of oil']]},
    {t:'Warm the chickpeas',who:'both',kid:'Warm the chickpeas in the microwave with a grown-up.',
     d:'Warm the chickpeas briefly in a covered bowl in the microwave.',use:[['chick',1]]},
    {t:'Build the koshari',who:'both',kid:'Layer it up: rice, pasta, sauce, chickpeas, then crispy onions on top.',
     d:'Fluff the rice and lentils with a fork and spread them on a big platter. Top with the macaroni, half the tomato sauce, the chickpeas and half the crispy onions. Put the rest of the sauce and onions on the table for everyone to add.',use:[['Everything from the steps above']]}
  ],
  notes:'Koshari is served family-style, with extra sauce and onions passed round. Suzy suggests a simple tomato and cucumber salad on the side.'
},
{
  id:'basbousa',
  title:'Basbousa (Egyptian semolina cake)',
  cuisine:'Egyptian',
  meals:['Baking','Desserts'],
  credit:'From Amira Ibrahim (Amira\u2019s Pantry), an Egyptian cook who shares family recipes.',
  link:'https://amiraspantry.com/basbousa/',
  why:'4.73 stars from 180 ratings, read 22 Dec 2026. We read about 100 comments; about 60 were from people who had baked it. Most say it tastes like the basbousa they know from Egypt, and Egyptian husbands, mothers and friends approved. The trouble a few bakers had was a cake that crumbled or wouldn\u2019t hold together. Amira\u2019s answers were to use coarse semolina (farina) rather than fine, pour the syrup on while hot, and let it cool and set before cutting; one baker whose cake crumbled came back to say chilling it fixed it. A couple wanted more syrup, and one found the vanilla strong.',
  fix:'Nothing changed in the method. The oven is 180\u00b0C (the page says 350\u00b0F). The grams are the page\u2019s own; \u00bd cup of ghee is written as 120 ml and 1 cup of syrup sugar as 200 g. We stress letting it set before cutting, as Amira advises and one baker confirmed.',
  blurb:'A soft, golden semolina cake soaked in honey syrup, sold on every corner in Egypt. Little hands can do most of the mixing.',
  serves:12,
  each:'a diamond or square each',
  colour:'#ca8a04',
  allergens:[['wheat (gluten)',['semo']],['dairy',['ghee','ghee2','yog']],['sesame',['tahini']],['tree nuts (almonds)',['nuts']]],
  groups:[
    ['Cake',[[306,'g','coarse-semolina','semo'],[116,'g','white-sugar','sugar'],[0.5,'tbsp','baking-powder','bp'],[45,'g','desiccated-coconut','coconut','optional'],[120,'ml','ghee','ghee'],[1,'tbsp','honey','honey'],[97,'g','plain-yoghurt','yog','regular, not Greek']]],
    ['For the tin',[[0.5,'tbsp','tahini','tahini'],[1,'tbsp','ghee','ghee2']]],
    ['Topping',[[null,'','blanched-almond','nuts','or other nuts']]],
    ['Syrup',[[200,'g','white-sugar','ssugar'],[240,'ml','water','swater'],[1,'tsp','lemon-juice','lemon'],[2,'tbsp','honey','shoney'],[0.5,'tsp','vanilla','van']]]
  ],
  alt:{
    semo:{must:'It is the cake.',swaps:[{n:'farina (Cream of Wheat)',r:1,u:'g',note:'What Amira uses; bakers overseas found Cream of Wheat works.',src:'Amira\u2019s Pantry'},{n:'fine semolina',r:1,u:'g',note:'Amira says it comes out more cake-like; Amira suggests leaving out the baking powder with it.',src:'Amira\u2019s Pantry'}]},
    ghee:{must:'Amira says ghee makes a real difference to the flavour.'},
    honey:{must:'Amira says the honey helps the cake hold together.'},
    coconut:{skip:'It\u2019s optional in the recipe.'},
    tahini:{skip:'Brush the tin with ghee only. Amira has dropped the tahini herself for allergies, and it takes the sesame out.'},
    nuts:{skip:'No nuts on top, and no tree nuts.'},
    van:{skip:'One baker found the vanilla strong and would leave it out.'}
  },
  prep:[
    {t:'Weigh the dry things',who:'kid',kid:'Weigh the semolina, the sugar for the cake, the baking powder and the coconut into a deep bowl and stir with a spoon.',use:[['semo',1],['sugar',1],['bp',1],['coconut',1]]},
    {t:'Measure the syrup',who:'kid',kid:'Measure the sugar for the syrup, the water, lemon juice, honey and vanilla into a saucepan. Leave it off the heat.',use:[['ssugar',1],['swater',1],['lemon',1],['shoney',1],['van',1]]}
  ],
  steps:[
    {t:'Heat the oven',who:'grown',lv:5,why:'the oven',kid:'A grown-up heats the oven.',
     d:'Heat the oven to 180\u00b0C, with one shelf in the middle and one near the top.',use:[['The oven']]},
    {t:'Melt the ghee',who:'grown',lv:5,why:'hot ghee',kid:'The ghee melts and the honey gets stirred in.',
     d:'Melt the ghee in the microwave or a small pan, then stir in the honey until it dissolves.',use:[['ghee',1],['honey',1]]},
    {t:'Mix the batter',who:'both',kid:'Pour in the ghee and mix. Then stir in the yoghurt, just until it disappears.',
     d:'Pour the ghee and honey into the dry ingredients and mix well. Add the yoghurt and mix only until it disappears: don\u2019t over-mix.',
     use:[['semo',1],['sugar',1],['bp',1],['coconut',1],['The ghee and honey (from step 2)'],['yog',1]]},
    {t:'Fill the tin',who:'kid',kid:'Brush the tin, spread the batter flat, and press nuts on top.',
     d:'Brush a 30 cm round tin with the tahini and ghee; don\u2019t overdo the tahini or it tastes like halva. Spread the batter in evenly and scatter the nuts on top.',use:[['tahini',1],['ghee2',1],['nuts',1]]},
    {t:'Bake',who:'grown',lv:5,why:'a hot oven',kid:'Into the oven. Set a timer for 10 minutes.',
     d:'Bake on the middle shelf for about 10 minutes, until the edges brown, then move it to the top shelf for 15 to 20 minutes more, until golden. Don\u2019t bake it for more than 30 to 35 minutes in all.',use:[['The cake (from step 4)']]},
    {t:'Make the syrup',who:'grown',why:'hot sugar syrup',kid:'The syrup bubbles. Grown-ups only: hot sugar burns.',
     d:'When the cake moves up a shelf, bring the syrup to the boil over medium heat, then simmer for 10 minutes. Turn off the heat and keep it warm.',use:[['ssugar',1],['swater',1],['lemon',1],['shoney',1],['van',1]]},
    {t:'Soak the cake',who:'grown',why:'hot syrup and a hot tin',kid:'Watch the syrup soak in. Foil on!',
     d:'When the cake is golden, turn off the oven. Pour the hot syrup evenly over the hot cake, cover with foil straight away, and put it back in the switched-off oven for 5 to 10 minutes.',use:[['The syrup (from step 6)']]},
    {t:'Cool and cut',who:'both',kid:'Wait until it\u2019s cool, then cut diamonds with a grown-up.',
     d:'Let it cool and set before cutting into diamonds or squares: it holds together better once set, and a baker whose cake crumbled found chilling it fixed it.',use:[['The basbousa']]}
  ],
  ahead:[['The day before','Amira says it\u2019s best soaked overnight.'],['Keeping','3 to 4 days covered on the bench, or up to 2 months in the freezer (Amira).']],
  notes:'A 30 cm tin gives a thin cake, just over 1 cm. For a thicker one, use a smaller tin; one baker used a 23 x 33 cm tin.'
},
{
  id:'arabic-bread',
  title:'Arabic bread (khubz kmaj)',
  cuisine:'Palestinian',
  meals:['Baking','Sides'],
  credit:'From Wafa Shami (Palestine in a Dish), who grew up in Palestine and shares the recipes Wafa grew up eating.',
  link:'https://palestineinadish.com/recipes/pita-bread-%D8%AE%D8%A8%D8%B2-%D9%83%D9%85%D8%A7%D8%AC/',
  why:'4.4 stars from 7 ratings, read 22 Dec 2026. We read all 11 comments; about 8 were from people who had baked it. Bakers call it delicious and say it gets better each time; one doubled it, another kneaded it in a big zip bag, and families liked it. One baker\u2019s dough was too dry with only the first cup of water; Wafa\u2019s answer is to keep adding the last of the water a little at a time, since flour varies, and to rest the dough longer. One baker over-baked a few, so watch them closely. Nobody else reported trouble, but this recipe has fewer reviews than our other picks.',
  fix:'Nothing changed. Converted by us: 3\u00bc cups of plain flour is about 400 g and each \u00bd cup of water 120 ml. The oven is as hot as yours goes, 250 to 260\u00b0C (the page says 500\u00b0F).',
  blurb:'Soft pocket bread that puffs up like a balloon in a very hot oven. Kids can do nearly all of it.',
  serves:7,
  each:'one bread each',
  colour:'#9a3412',
  allergens:[['wheat (gluten)',['flour']]],
  groups:[
    ['Dough',[[400,'g','plain-flour','flour'],[0.5,'tsp','salt','salt'],[2,'tbsp','dried-yeast','yeast','instant'],[1,'tsp','white-sugar','sugar'],[120,'ml','water','water1','warm'],[120,'ml','water','water2','warm'],[120,'ml','water','water3','warm, only as much as it needs'],[0.5,'tbsp','olive-oil','oil']]]
  ],
  alt:{
    flour:{must:'It is the bread.'},
    yeast:{must:'It makes the bread rise and puff.'}
  },
  prep:[
    {t:'Measure',who:'kid',kid:'Weigh the flour and measure the salt into a big bowl. Fill a jug with warm water: warm like a bath, not hot.',use:[['flour',1],['salt',1],['water1',1]]}
  ],
  steps:[
    {t:'Wake the yeast',who:'kid',kid:'Stir the yeast and sugar into the first lot of warm water. Wait 2 minutes.',
     d:'Stir the yeast into {120:ml} of warm water, add the sugar and leave for 2 minutes.',use:[['yeast',1],['water1',1],['sugar',1]]},
    {t:'Make the dough',who:'kid',kid:'Pour the yeast water and the second lot of water into the flour.',
     d:'Mix the flour and salt in a large bowl. Add the yeast mixture and another {120:ml} of warm water.',use:[['flour',1],['salt',1],['water2',1]]},
    {t:'Knead',who:'kid',kid:'Push and fold the dough until it is smooth and stretchy. Too dry? Add a splash more water.',
     d:'Knead until smooth and elastic. If it\u2019s dry, add the last of the water a tablespoon or two at a time; if it\u2019s sticky, add a little flour. Flour varies, so go by feel.',use:[['water3',null,'as much as the dough needs'],['a little extra flour, if sticky']]},
    {t:'Let it rise',who:'kid',kid:'Rub oil on the dough, cover it up warm, and wait an hour.',
     d:'Rub the oil over the dough and the bowl, cover, wrap in a towel or blanket and leave to rise for 1 hour.',use:[['oil',1]]},
    {t:'Heat the oven',who:'grown',lv:5,why:'a very hot oven',kid:'A grown-up turns the oven up high.',
     d:'Heat the oven as hot as it goes, 250 to 260\u00b0C.',use:[['The oven']]},
    {t:'Shape the balls',who:'kid',kid:'Cut the dough into 7 pieces and roll each into a ball. Cover and wait 10 minutes.',
     d:'Divide the dough into 6 or 7 equal balls, cover and rest for 10 minutes.',use:[['The risen dough (from step 4)']]},
    {t:'Roll them flat',who:'kid',kid:'Roll each ball flat with a rolling pin and lay it on the tray. Wait 10 minutes.',
     d:'Roll each ball flat with a rolling pin, lay them on a baking tray and rest for 10 minutes.',use:[['The dough balls (from step 6)']]},
    {t:'Bake',who:'grown',lv:5,why:'a very hot oven',kid:'Watch through the oven door: they puff up like balloons!',
     d:'Bake for 5 to 7 minutes, until puffed. Watch closely: they burn quickly at this heat.',use:[['The flat breads (from step 7)']]},
    {t:'Cool',who:'kid',kid:'Let them cool, then pop them in a bag.',
     d:'Let them cool completely, then keep them in a zip bag.',use:[['The breads']]}
  ],
  ahead:[['Freezing','Wafa keeps them in a zip bag in the freezer.']],
  notes:'Great with hummus, or for scooping up red red or koshari.'
}
);
