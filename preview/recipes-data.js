/* =====================================================================
   RECIPES: the list behind the Recipes page (recipes.html).
   To add a recipe: copy one { ... } block, give it a new id, and change
   the words and amounts. Nothing else needs changing.
     id        a short name with no spaces (ticks are saved under it)
     title     the recipe's name
     blurb     a line or two about it
     serves    how many people the amounts below feed (0 for a recipe
               with no amounts: the Feed box is then left off)
     each      how much each person gets, in words
     contains  allergens, in words ('' for none)
     colour    the colour on its card
     groups    ingredients: [group name, [[amount, unit, what], ...]]
               amount: a number (it scales with Feed), or null for "to taste"
               unit:   'g', 'ml', 'tbsp', 'tsp', '' for a count
     prep      kid jobs before the cooking starts (not numbered)
     steps     the method, in order:
               t    the step's name
               d    the full step, for a grown-up
               kid  the same step in a few short words
               who  'grown' (a grown-up does it), 'kid' (a kid can do it)
                    or 'both' (a kid helps, a grown-up stays close)
               why  for grown-up steps: the reason, in a few words
               In d, {water} is replaced by that recipe's water, scaled.
     topping   an optional last line
     ahead     making it the day before: [[when, what], ...]
     leave     spices or things to leave out, and why
     notes     a closing note
   These are cooking notes for a family: amounts are a guide, so taste.
   ===================================================================== */
var RECIPES=[
{
  id:'bbq-curry',
  title:'BBQ Palermo and cashew curry',
  blurb:'A smoky, creamy vegetarian curry, served with rice. Blistered Roma and Palermo make the sauce, and Campari and capsicum go in whole at the end.',
  serves:20,
  each:'about 250 to 300 g each',
  contains:'cashews and dairy',
  colour:'#b45309',
  water:[400,'ml'],
  groups:[
    ['Sauce, from the BBQ',[[2000,'g','Roma tomatoes, halved'],[1000,'g','Palermo peppers, whole']]],
    ['Sauce, from the pan',[[150,'g','butter, plus a splash of oil'],[800,'g','onions, sliced'],[60,'g','garlic, chopped'],[50,'g','ginger, chopped'],[250,'g','cashews, raw or plain roasted'],[400,'ml','cream'],[1,'tbsp','salt, to start'],[1,'tbsp','sugar, only if it needs it']]],
    ['Chunks, from the BBQ',[[1200,'g','Campari tomatoes, whole'],[1200,'g','capsicum, in big pieces']]],
    ['Whole spices',[[8,'','green cardamom pods'],[5,'','cloves'],[2,'','cinnamon sticks'],[3,'','bay leaves']]],
    ['Ground spices',[[2,'tbsp','Kashmiri chilli powder'],[1.5,'tbsp','ground coriander'],[2,'tsp','ground cumin'],[1,'tsp','turmeric']]],
    ['To finish',[[2,'tbsp','kasuri methi (dried fenugreek leaves)'],[1,'tbsp','garam masala'],[null,'','Fresh coriander'],[null,'','A few dried chillies, if you like']]]
  ],
  prep:[
    {t:'Measure the spices',kid:'Put the whole spices in one bowl, the ground spices in another, and the finishing spices in a third. Use the list for the amounts.',who:'kid'},
    {t:'Pick the coriander',kid:'Wash the coriander and pick off the leaves. Put them in a little bowl for the top.',who:'kid'},
    {t:'Count the chunks',kid:'Check the Campari tomatoes and capsicum are ready for the BBQ.',who:'kid'}
  ],
  steps:[
    {t:'Blister the veges',who:'grown',why:'the BBQ is hot',kid:'The grown-up chars the veges on the BBQ.',
     d:'Do this before any meat goes on the grill. Char the Palermo until the skins are black in patches, and the Roma until soft and marked. Blister the Campari and capsicum quickly so they hold their shape, and keep them separate.'},
    {t:'Peel the Palermo',who:'both',kid:'When they have cooled, help slip off the skins and pull out the seeds.',
     d:'Cover them in a bowl for 10 minutes, then slip off the skins and pull out the stalks and seeds. Leave a few charred bits for smoke.'},
    {t:'Blend the cashews',who:'both',kid:'Tip in the cashews and water. A grown-up runs the blender.',
     d:'Blitz them on their own with about {water} of water until smooth. If the paste feels grainy, let it sit for 10 minutes and blend again.'},
    {t:'Sizzle the whole spices',who:'grown',why:'hot butter spits',kid:'The grown-up sizzles the whole spices in butter. Sniff the smell!',
     d:'Melt the butter with the oil over medium heat and cook the whole spices for about 30 seconds, until they smell good.'},
    {t:'Cook the onions',who:'grown',why:'the pan is hot',kid:'The onions cook until soft and golden.',
     d:'Add the onions and salt and cook for 15 to 20 minutes until soft and golden. Add the garlic and ginger for 2 minutes.'},
    {t:'Fry the ground spices',who:'grown',why:'hot spices can sting',kid:'Hand the grown-up your bowl of ground spices.',
     d:'Turn the heat down, add about two thirds of the ground spices and stir for 1 minute. Add a splash of water if they start to catch.'},
    {t:'Add the Roma and Palermo',who:'grown',why:'the pot is hot',kid:'In go the BBQ tomatoes and peppers.',
     d:'Simmer for about 15 minutes until everything is soft.'},
    {t:'Puree',who:'grown',why:'a hot blender can blow its lid',kid:'The grown-up blends the hot sauce. Stand back!',
     d:'Lift out the cinnamon, bay, cloves and cardamom. Blend in batches with the jug half full and the lid vented, because steam can blow it off.'},
    {t:'Thicken',who:'grown',why:'the sauce bubbles and spits',kid:'The sauce cooks until thick and shiny.',
     d:'Return the sauce to the pan and simmer until thick and glossy, about 15 to 20 minutes. Stir in the cashew paste and cook for 5 minutes, stirring the whole time so it doesn\u2019t stick. Loosen with hot water if you need to.'},
    {t:'Taste',who:'both',kid:'Blow on a little spoonful and taste it. More spice? More salt?',
     d:'Add the last third of the ground spices if you want more, and cook for 2 minutes. Adjust the salt, and add the sugar only if it tastes sharp.'},
    {t:'Fold in the chunks',who:'grown',why:'the pot is hot',kid:'In go the Campari and capsicum chunks.',
     d:'Add the Campari and capsicum and warm them through for a few minutes.'},
    {t:'Finish off the heat',who:'both',kid:'Crush the kasuri methi between your hands and sprinkle it in.',
     d:'Crush the kasuri methi between your palms and stir it in with the garam masala and cream. Don\u2019t boil it again, because the cream can split.'}
  ],
  topping:{who:'grown',why:'chillies and hot butter',t:'To top it, sizzle a few dried chillies in butter for 10 to 20 seconds and pour it all over with the fresh coriander.',kid:'Sprinkle the coriander leaves on top.'},
  ahead:[['Tonight','Cook up to the end of step 10. Cool the sauce in shallow trays and get it into the fridge within two hours. Chill the blistered chunks separately.'],
         ['On the day','Reheat until it\u2019s steaming hot all the way through, then carry on from step 11.']],
  leave:'Mustard seeds, curry leaves, star anise, tamarind and amchur would fight the cream or make it sour. Skip smoked paprika too, since the BBQ already gives you the smoke.',
  notes:'The amounts are scaled up from smaller recipes for similar sauces, so trust your tasting over the numbers.'
},
/* PORK CRACKLING: Dad's ask, Dec 22. No amounts were given, so it has no
   Feed box: use whatever skin you have. Remove this block to take it away. */
{
  id:'crackling',
  title:'Pork crackling',
  blurb:'Crisp, bubbly crackling from pork skin. The trick is getting the skin really dry after the boil.',
  serves:0,
  each:'',
  contains:'',
  colour:'#be123c',
  groups:[
    ['You need',[[null,'','Pork skin'],[null,'','Salt, for the water and for rubbing'],[null,'','A little oil']]],
    ['Gear',[[null,'','A big pot'],[null,'','A cooling rack on a baking tray'],[null,'','Paper towels'],[null,'','A spoon or a blunt knife for scraping']]]
  ],
  prep:[
    {t:'Set up the rack',kid:'Find a cooling rack and a baking tray, and sit the rack on the tray.',who:'kid'},
    {t:'Get the salt and oil ready',kid:'Put some salt and a little oil in two small bowls, ready for later.',who:'kid'}
  ],
  steps:[
    {t:'Boil',who:'grown',why:'boiling water',kid:'The grown-up simmers the skin in salty water. Set a timer for 20 minutes!',
     d:'Simmer the skin in salted water for 20 minutes, until it bends easily but isn\u2019t falling apart.'},
    {t:'Scrape',who:'grown',why:'the skin is hot',kid:'The grown-up scrapes off the fat underneath. Fat stays chewy, so most of it goes.',
     d:'While it\u2019s warm, scrape off most of the fat underneath with a spoon or the back of a knife. Thick fat stays chewy.'},
    {t:'Pat it dry',who:'both',kid:'When it\u2019s cool enough to touch, help pat the skin very dry with paper towels.',
     d:'Pat it very dry with paper towels. The drier it is, the better it crackles.'},
    {t:'Cut into strips',who:'grown',why:'a sharp knife',kid:'The grown-up cuts it into strips. Help lay them on the rack, skin side up.',
     d:'Cut it into strips and lay them skin side up on the rack over the tray.'},
    {t:'Dry it in a low oven',who:'grown',why:'the oven is hot',kid:'Into a low oven for an hour or more. Feel it after: it should feel like leather.',
     d:'Put the tray in the oven at 100\u00b0C for 1 to 1\u00bd hours, until the surface feels leathery.'},
    {t:'Oil and salt',who:'both',kid:'Sprinkle the salt on from up high. Don\u2019t touch the tray, it\u2019s hot.',
     d:'Rub the strips with a little oil and salt.'},
    {t:'Crisp it',who:'grown',why:'the oven is very hot',kid:'Watch through the oven window for bubbles, and shout when it puffs up! Don\u2019t touch the glass.',
     d:'Turn the oven up to 230\u00b0C for 15 to 25 minutes, until it bubbles all over. Watch the last few minutes, because it burns fast.'}
  ],
  notes:'From the pot to the plate takes about 2 to 2\u00bd hours, so start in good time.'
}
];
