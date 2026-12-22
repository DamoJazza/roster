var RECIPES=window.RECIPES||[];
RECIPES.push(
{
  id:'panipopo',
  title:'Panipopo (Samoan coconut buns)',
  cuisine:'Samoan',
  meals:['Baking','Desserts','Snacks'],
  credit:'From Tara\u2019s Multicultural Table, adapted from a Samoan recipe site (Samoa Food) that is no longer online.',
  link:'https://tarasmulticulturaltable.com/panipopo-samoan-sweet-coconut-buns/',
  why:'5 stars from 5 ratings, read 22 Dec 2026. Of the 11 comment threads read, about 7 were from people who had baked them. Two cooks served them to Samoan family, who said they were as good as back home or better than a Samoan vendor\u2019s; a Cook Islands cook said the texture and sauce were just right; another said they tasted like the original, softer than the newer cake-like versions. Nobody reported a mistake. One cook used more coconut cream and less sugar in the sauce to taste. Tara is not Samoan, so we also checked the ingredients against Destiny Momoisea\u2019s family recipe on The Coconet, which uses the same simple dough and the same coconut milk, water and sugar sauce.',
  fix:'Cups are converted to grams and ml from the page\u2019s own metric amounts.',
  blurb:'Soft, sweet bread rolls baked in a coconut sauce that turns sticky underneath. Kids roll and cut them.',
  serves:12,
  each:'1 bun with some sauce',
  colour:'#a16207',
  allergens:[['wheat (gluten)',['flour']],['dairy',['butter','gbutter']]],
  groups:[
    ['Dough',[[7,'g','dried-yeast','yeast','active dried'],[240,'ml','water','wat','lukewarm (about 40\u00b0C)'],[375,'g','plain-flour','flour'],[50,'g','white-sugar','sugar'],[1,'tsp','salt','salt'],[42,'g','butter','butter','softened'],[null,'','butter','gbutter','extra, for greasing']]],
    ['Coconut sauce',[[240,'ml','coconut-milk','cmilk'],[240,'ml','water','swat'],[100,'g','white-sugar','ssugar']]]
  ],
  alt:{
    cmilk:{must:'It\u2019s the popo (coconut) in panipopo.'},
    yeast:{must:'It makes the buns rise.'},
    butter:{must:'It makes the dough soft.'}
  },
  prep:[
    {t:'Weigh the dough things',who:'kid',kid:'Weigh the flour, sugar and salt into a big bowl. Leave the butter out to soften.',use:[['flour',1],['sugar',1],['salt',1],['butter',1]]},
    {t:'Grease the dish',who:'kid',kid:'Rub butter all over the inside of a 23 x 33 cm baking dish.',use:[['gbutter',null]]}
  ],
  steps:[
    {t:'Wake the yeast',who:'both',kid:'Sprinkle the yeast on the warm water and stir. Wait 10 minutes for it to go frothy.',
     d:'Sprinkle the yeast over the lukewarm water and stir. Leave it about 10 minutes until frothy. Water hotter than about 40\u00b0C can kill the yeast.',use:[['yeast',1],['wat',1]]},
    {t:'Mix the dry',who:'kid',kid:'Stir the flour, sugar and salt together in the big bowl.',
     d:'Mix the flour, sugar and salt in a large bowl or a stand mixer with a dough hook.',use:[['flour',1],['sugar',1],['salt',1]]},
    {t:'Make the dough',who:'kid',kid:'Add the soft butter and the frothy yeast. Mix until it makes a soft dough.',
     d:'Add the softened butter and the yeast water and mix to a soft dough. If it is crumbly, add up to {60:ml} more lukewarm water; if it is sticky, add just enough flour to handle it.',use:[['butter',1],['Frothy yeast (from step 1)'],['A little more water or flour, if needed']]},
    {t:'Knead',who:'kid',kid:'Push and fold the dough on a floured bench until it is smooth and stretchy.',
     d:'Knead on a lightly floured bench until smooth and elastic. Put it in a lightly greased bowl and turn it to coat.',use:[]},
    {t:'First rise',who:'kid',kid:'Cover the bowl. Leave it about 2 hours until it is twice as big.',
     d:'Cover and leave at room temperature until doubled, about 2 hours.',use:[]},
    {t:'Roll and cut',who:'both',kid:'Roll the dough into a long rectangle, then roll it up like a log. A grown-up helps cut 12 rolls.',
     d:'Roll the dough into a long rectangle, then roll it up tightly from a long side. Cut the log into 12 even rolls and sit them in one layer in the greased dish. (Round balls, seam side down, work too.)',use:[]},
    {t:'Second rise',who:'grown',lv:5,why:'the oven gets hot',kid:'Cover the buns and let them puff up for 30 minutes. A grown-up heats the oven.',
     d:'Cover and leave about 30 minutes until doubled. Meanwhile heat the oven to 200\u00b0C.',use:[]},
    {t:'Make the sauce',who:'kid',kid:'Whisk the coconut milk, water and sugar together in a jug.',
     d:'Whisk the coconut milk, water and sugar together until the sugar is mixed through.',use:[['cmilk',1],['swat',1],['ssugar',1]]},
    {t:'Pour and bake',who:'grown',lv:5,why:'the oven is hot',kid:'Pour the sauce over the buns. A grown-up puts them in the oven.',
     d:'Pour the sauce evenly over the buns. Bake 25 to 30 minutes until golden brown and the sauce is bubbling.',use:[['Coconut sauce (from step 8)']]},
    {t:'Rest',who:'grown',lv:5,why:'the dish is very hot',kid:'The buns rest under foil while the sauce soaks in. Wait!',
     d:'Cover the dish with foil and leave 30 minutes to 1 hour before serving, so the buns soak up the sauce.',use:[]}
  ],
  ahead:[['Same day','Tara says they keep fine covered from morning to evening. For longer, keep them in an airtight container in the fridge and warm one in the microwave for about 20 seconds.']],
  notes:'Some versions thicken the sauce with about 1 tbsp cornflour or flour, Tara says. For more coconut flavour, cooks scatter toasted coconut on top.'
},
{
  id:'sapasui',
  title:'Sapasui (Samoan chop suey)',
  cuisine:'Samoan',
  meals:['Dinner','Lunch'],
  credit:'From Food.com (cookingpompom), who learned it from a Samoan family cook.',
  link:'https://www.food.com/recipe/traditional-sapa-sui-samoan-chop-suey-459380',
  why:'8 reviews and no star rating shown, read 22 Dec 2026. Of the 5 reviews we could read, 3 were from people who had cooked it: one has made it again and again since first tasting it in \u014ct\u0101huhu 50 years ago; one said it won over in-laws who are fussy about sapasui; one called it the best online and close to an aunt\u2019s from New Zealand, using rump steak and doubling it. Nobody reported a mistake. We checked the method against The Coconet\u2019s family video recipe, which also fries the meat with onion, garlic and ginger, adds soy and soaked glass noodles with 1 to 2 cups of water, and simmers briefly.',
  fix:'The page doesn\u2019t say how many it feeds; with 250 g noodles, 500 g meat and 5 cups of vegetables we have set it at 6. Rump steak is used because a reviewer did and it suits the short cooking time. 5 cups of vegetables is written as about 650 g frozen mixed vegetables.',
  blurb:'Slippery glass noodles, tender beef and vegetables in a salty-sweet soy broth. A Samoan family favourite, often eaten with rice.',
  serves:6,
  each:'a big scoop',
  colour:'#9a3412',
  allergens:[['soy',['soy1','soy2','kecap']],['wheat (gluten) (most soy sauces and some stock powders)',['soy1','soy2','kecap','stock']]],
  groups:[
    ['Noodles',[[250,'g','glass-noodle','noodle']]],
    ['Stir-fry',[[2,'tbsp','vegetable-oil','oil'],[1,'','brown-onion','onion','large, diced'],[3,'','garlic','garlic','crushed (2 to 4)'],[1,'tbsp','ginger','ginger','grated'],[500,'g','rump-steak','beef','cut into small pieces'],[2,'tbsp','light-soy','soy1'],[500,'ml','water','wat']]],
    ['To finish',[[125,'ml','light-soy','soy2'],[2,'tbsp','kecap-manis','kecap'],[650,'g','mixed-vegetables','veg','about 5 cups'],[1,'tsp','chicken-stock-powder','stock','or beef']]]
  ],
  alt:{
    beef:{must:'It\u2019s the heart of the dish.',swaps:[{n:'chicken or pork, chopped',r:1,u:'g',src:'Food.com (cookingpompom)'},{n:'beef mince',r:0.6,u:'g',note:'The source uses 300 g mince in place of 500 g chopped meat.',src:'Food.com (cookingpompom)'}]},
    noodle:{must:'Sapasui is a noodle dish.'},
    kecap:{skip:'A little less sweet. The Coconet\u2019s version uses only soy sauce.'},
    veg:{skip:'The Coconet\u2019s version has no vegetables: just meat and noodles.'},
    stock:{skip:'A little less savoury.'}
  },
  prep:[
    {t:'Measure the sauces',who:'kid',kid:'Measure the soy sauce, kecap manis and stock powder into a jug.',use:[['soy2',1],['kecap',1],['stock',1]]},
    {t:'Get the vegetables ready',who:'kid',kid:'Measure out the frozen vegetables, or wash the fresh ones.',use:[['veg',1]]}
  ],
  steps:[
    {t:'Soak the noodles',who:'both',kid:'A grown-up pours hot water over the noodles. Wait until they go soft and clear.',
     d:'Soak the noodles in hot water as the packet says, until soft and bendy. Drain, keeping {250:ml} of the soaking water.',use:[['noodle',1]]},
    {t:'Snip the noodles',who:'kid',kid:'Snip the soft noodles into shorter pieces with kitchen scissors.',
     d:'Cut the noodles into short lengths with kitchen scissors.',use:[]},
    {t:'Fry the onion',who:'grown',lv:5,why:'hot oil',kid:'The onion, garlic and ginger sizzle until the onion goes see-through.',
     d:'Heat the oil in a large pot or electric frying pan over medium-high heat. Fry the onion, garlic and ginger until the onion is translucent.',use:[['oil',1],['onion',1],['garlic',1],['ginger',1]]},
    {t:'Sear the beef',who:'grown',lv:5,why:'the pan is hot',kid:'The beef cooks for just 2 minutes. Stir so it doesn\u2019t burn.',
     d:'Add the beef and fry for no more than 2 minutes, stirring, just until it is seared on the outside.',use:[['beef',1]]},
    {t:'Simmer the beef',who:'grown',lv:5,why:'the pot is hot',kid:'In go the soy sauce and water. It bubbles for 5 minutes.',
     d:'Add the 2 tbsp soy sauce and the water, so the meat is nearly covered. Simmer over medium heat for about 5 minutes.',use:[['soy1',1],['wat',1]]},
    {t:'Add everything else',who:'grown',lv:5,why:'the pot is hot',kid:'Tip in the noodles, your jug of sauces and the vegetables. It looks soupy, and that\u2019s right!',
     d:'Add the noodles and the saved soaking water, then the soy sauce, kecap manis, vegetables and stock powder. It will look soupy, which is how it should be. Stir and simmer over medium heat for 10 to 15 minutes, until the noodles have soaked up most of the liquid. Taste before adding any salt: it is salty already.',
     use:[['Noodles and their soaking water (from steps 1 and 2)'],['soy2',1],['kecap',1],['veg',1],['stock',1]]}
  ],
  notes:'Samoan families often serve sapasui with a scoop of white rice. Leftovers thicken in the fridge; loosen with a splash of water when you reheat them.'
},
{
  id:'kokoda',
  title:'Kokoda (Fijian fish in lime and coconut)',
  cuisine:'Fijian',
  meals:['Lunch','Sides'],
  credit:'From Robert Oliver, a chef raised in Fiji, in the book Me\u2019a Kai (with Tracy Berno and Shiri Ram), as shared by RNZ.',
  link:'https://www.rnz.co.nz/collections/recipes/kokoda',
  why:'No ratings or comments to read; checked against Tourism Fiji\u2019s own kokoda recipe, which agrees. Read 22 Dec 2026. Both cut very fresh firm fish (walu or snapper) into 1 cm cubes, cover it with lime or lemon juice and chill it for about 2 hours until it turns white all through, drain off the juice, then mix in coconut milk, onion, tomato, chilli, herbs and salt. The evidence is thinner than a recipe with cooks\u2019 comments, but these are two trusted Fijian sources and the method is the same.',
  fix:'2 cups of finely chopped tomato is written as about 3 tomatoes, 4 cups of coconut milk as 1 litre, \u00bd tbsp sea salt as 1\u00bd tsp, and \u201cseveral\u201d spring onions as 4.',
  blurb:'Cubes of fresh fish turned white in lime juice, then stirred through coconut milk with tomato, onion and chilli. Cool and tangy.',
  serves:8,
  each:'a small bowl',
  colour:'#0e7490',
  allergens:[['fish',['fish']]],
  groups:[
    ['Fish',[[1000,'g','white-fish','fish','very fresh, skinned'],[10,'','lime','lime','juiced'],[3,'','lemon','lemon','juiced']]],
    ['To finish',[[2,'','brown-onion','onion','medium, finely diced'],[3,'','red-chilli','chilli','minced'],[3,'','tomato','tom','finely chopped (about 2 cups)'],[4,'','spring-onion','spo','thinly sliced'],[null,'','coriander','cor','a few stems and leaves, chopped'],[1000,'ml','coconut-milk','cmilk'],[1.5,'tsp','salt','salt','sea salt']]],
    ['To serve',[[null,'','lime','wedge','cut in wedges']]]
  ],
  alt:{
    fish:{must:'It\u2019s the whole dish.',swaps:[{n:'walu (Spanish mackerel) or mahimahi',r:1,u:'g',note:'Walu is what Fijian cooks use most.',src:'Robert Oliver (RNZ); Tourism Fiji'}]},
    lemon:{skip:'Use more limes instead.',swaps:[{n:'more lime juice',note:'Tourism Fiji uses lime or lemon juice, either one.',src:'Tourism Fiji'}]},
    chilli:{skip:'No heat. Tourism Fiji uses just one chilli for a milder bowl.'},
    cor:{skip:'A little less fresh.',swaps:[{n:'parsley',note:'Robert Oliver gives it as a swap.',src:'Robert Oliver (RNZ)'}]},
    spo:{skip:'A little less fresh and green.'},
    cmilk:{must:'It makes it kokoda.'}
  },
  prep:[
    {t:'Squeeze the juice',who:'kid',kid:'Roll the limes and lemons on the bench, then squeeze all their juice into a jug. Catch the pips!',use:[['lime',1],['lemon',1]]},
    {t:'Snip the greens',who:'kid',kid:'Wash the coriander and spring onions. Snip them small with kitchen scissors.',use:[['cor',null],['spo',1]]}
  ],
  steps:[
    {t:'Dice the fish',who:'grown',lv:4,why:'a sharp knife and raw fish',kid:'A grown-up cuts the fish into little cubes on its own board.',
     d:'Cut the fish into 1 cm cubes, trimming off any dark, bloody bits. Use a board kept for raw fish.',use:[['fish',1]]},
    {t:'Soak in juice',who:'both',kid:'Pour your juice over the fish. A grown-up stirs it, then it goes in the fridge for 2 hours.',
     d:'Pour the citrus juice over the fish and mix so every piece is coated. Cover and chill for 2 to 3 hours, until the fish is white (opaque) all the way through.',use:[['lime',1],['lemon',1]]},
    {t:'Chop the veges',who:'grown',lv:4,why:'a sharp knife and chilli',kid:'The onion, chilli and tomato get chopped very small.',
     d:'Finely dice the onion, mince the chillies and finely chop the tomatoes. Wash hands after the chilli.',use:[['onion',1],['chilli',1],['tom',1]]},
    {t:'Drain the fish',who:'grown',lv:3,why:'raw fish juice',kid:'A grown-up tips off the juice.',
     d:'Drain the fish well and throw the juice away.',use:[]},
    {t:'Mix it up',who:'both',kid:'Gently stir in the coconut milk, the chopped veges, your greens and the salt.',
     d:'Add the onion, chilli, tomato, spring onion, coriander, coconut milk and salt to the fish. Mix well and chill until serving.',use:[['Chopped veges (from step 3)'],['spo',1],['cor',null,'a few stems and leaves'],['cmilk',1],['salt',1]]}
  ],
  topping:{who:'kid',t:'Serve with lime wedges.',kid:'Put a lime wedge on each bowl.',use:[['wedge',null,'a few']]},
  ahead:[['Morning of','Tourism Fiji leaves the fish in the juice from 2 hours up to overnight in the fridge. Then drain it and finish as in step 5.']],
  notes:'Lime juice turns the fish white, but it doesn\u2019t make it safe the way cooking with heat does. Buy the freshest fish you can, keep it cold, and eat it the same day. Raw fish isn\u2019t recommended in pregnancy.'
},
{
  id:'boil-up',
  title:'Boil-up with dough boys',
  cuisine:'M\u0101ori',
  meals:['Dinner'],
  credit:'From Woolworths NZ, \u201cThe H\u0101ngi Master\u2019s Matariki boil up with dough boys\u201d (the page names no cook).',
  link:'https://www.woolworths.co.nz/recipe/the-hangi-masters-matariki-boil-up-with-dough-boys',
  why:'No ratings or comments to read; checked against Liam R\u0101tana (Ng\u0101ti Wairupe, Ng\u0101ti Kur\u012b) in The Spinoff, Cameron Petley\u2019s family boil-up on RNZ, and Anika\u2019s go-to boil up from New World, which all agree. Read 22 Dec 2026. Every version simmers pork or bacon bones in water for 1 to 2 hours, adds big chunks of potato and k\u016bmara, lays the greens on top, and steams dough boys of flour, baking powder, salt and water on the greens for 15 to 20 minutes. The evidence is thinner than a recipe with cooks\u2019 comments, but the method is the same in every source.',
  fix:'The page doesn\u2019t say how many it feeds; 3 kg of bones and a big pot of vegetables feeds about 8, so we have set it at 8. 3 cups of flour is written as 450 g.',
  blurb:'A big pot of bones, potato, k\u016bmara and watercress, with soft dough boys steamed on top. Kids make the dough boys.',
  serves:8,
  each:'a big bowl with broth and 2 or 3 dough boys',
  colour:'#166534',
  allergens:[['wheat (gluten)',['flour']],['dairy',['butter']]],
  groups:[
    ['Boil-up',[[3000,'g','bacon-bones','bones'],[3,'','potato','pot','large, quartered'],[3,'','kumara','kum','washed, unpeeled, quartered'],[1,'','taro','taro','medium, peeled and quartered'],[1000,'g','watercress','cress','washed']]],
    ['Dough boys',[[450,'g','plain-flour','flour'],[1,'tsp','baking-powder','bp'],[0.5,'tsp','salt','salt'],[2,'tbsp','butter','butter'],[250,'ml','hot broth from the pot','broth']]]
  ],
  alt:{
    bones:{must:'They make the broth.',swaps:[{n:'pork bones',r:1,u:'g',note:'Pork bones aren\u2019t salty like bacon bones, so salt the water well.',src:'The Spinoff (Liam R\u0101tana); New World'}]},
    cress:{must:'Something green goes on top for the dough boys to sit on.',swaps:[{n:'cabbage, chopped',r:1,u:'g',src:'Woolworths NZ'},{n:'bok choy, chopped',r:1,u:'g',src:'Woolworths NZ'},{n:'p\u016bh\u0101',r:1,u:'g',note:'Hard to buy; pick out prickly bits and tough stems.',src:'The Spinoff (Liam R\u0101tana)'}]},
    taro:{skip:'Most other versions we checked leave it out; add another potato or k\u016bmara.'}
  },
  prep:[
    {t:'Wash the greens and k\u016bmara',who:'kid',kid:'Wash the watercress well in a sink of cold water. Scrub the k\u016bmara clean.',use:[['cress',1],['kum',1]]},
    {t:'Measure the dough boys',who:'kid',kid:'Weigh the flour, and measure the baking powder and salt into a big bowl.',use:[['flour',1],['bp',1],['salt',1]]}
  ],
  steps:[
    {t:'Simmer the bones',who:'grown',lv:5,why:'a big pot of boiling water',kid:'The bones go in a big pot of water. Set a timer for 1 hour!',
     d:'Put the bones in a large pot and just cover with water. Bring to the boil on high, then turn down to medium and simmer for 1 hour.',use:[['bones',1],['Water to cover the bones']]},
    {t:'Cut the veges',who:'grown',lv:4,why:'a sharp knife',kid:'The potatoes, k\u016bmara and taro get cut into big chunks.',
     d:'Quarter the potatoes and k\u016bmara (leave the k\u016bmara skins on). Peel and quarter the taro; wear gloves if raw taro makes your hands itch.',use:[]},
    {t:'Add the veges',who:'grown',lv:5,why:'the pot is hot',kid:'Skim off the scum, then in go the veges.',
     d:'Skim any scum off the top of the pot, then add the potato, k\u016bmara and taro.',use:[['pot',1],['kum',1],['taro',1]]},
    {t:'Mix the dough',who:'both',kid:'Mix the flour, baking powder and salt with a fork. Make a hole in the middle and drop in the butter. A grown-up pours on hot broth, then you stir.',
     d:'Mix the flour, baking powder and salt with a fork. Make a well in the middle, add the butter and pour over about {250:ml} of hot broth from the pot so the butter melts. Mix with a wooden spoon until it forms a dough. If it is too wet, add a little more flour.',use:[['flour',1],['bp',1],['salt',1],['butter',1],['broth',1]]},
    {t:'Shape the dough boys',who:'kid',kid:'Roll the dough into a long sausage on a floured bench. Cut it into 5 cm pieces, roll each into a ball and squash it flat.',
     d:'Roll the dough into a ball, then into a long sausage on a floured bench. Cut it into pieces about 5 cm long, roll each into a ball and flatten it a little.',use:[]},
    {t:'Greens and dough boys',who:'grown',lv:5,why:'steam and a hot pot',kid:'The watercress goes on top, then the dough boys sit on it. Lid on, timer for 20 minutes!',
     d:'Add the watercress and push it down with a wooden spoon. Sit the dough boys on top, spaced so they don\u2019t stick together, and boil for 20 minutes more.',use:[['cress',1],['Dough boys (from step 5)']]}
  ],
  notes:'Serve in big bowls with a ladle of broth. R\u0113wena or fried bread is the classic side. For lighter dough boys, Liam R\u0101tana in The Spinoff uses 3 tsp baking powder for 3 cups of flour and doesn\u2019t press them down.'
}
);
