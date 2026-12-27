/* =====================================================================
   EVERYDAY OR SPECIAL OCCASION (recipes-when.js): sorts the Recipes page.
   Dad's rule: everyday recipes are healthy ones, and the rich ones are
   saved for birthdays, Christmas and other special days. "Moderation in
   all things." Nothing is ever removed: it's only a sorting.

   HOW EACH RECIPE WAS SORTED. From New Zealand's own guidance, checked
   28 December 2026:
   - Eating and Activity Guidelines for New Zealand Adults (Ministry of
     Health): plenty of vegetables and fruit; mostly whole grains; legumes,
     fish, eggs, poultry and lean meat; and mostly whole foods low in
     saturated fat, salt and added sugar.
   - Healthy Food and Drink Guidance: Schools (Ministry of Health, 2021),
     which gives cut-offs. Everyday dishes are built mostly on those foods.
     It leaves out deep-fried food, full-fat cream, full-fat coconut milk
     or cream, more than 10 g of butter a serve, visible meat fat, icing
     and confectionery.
   A recipe is a SPECIAL OCCASION one when, a serve, as written, it has:
     1. more than 10 g of butter or ghee, or any amount of cream
     2. full-fat coconut milk or cream as a main part (a splash thinned
        with water is fine)
     3. deep-fried or crumbed-and-fried food
     4. a fatty or cured meat as the main part
     5. more than a whole day's salt (2,000 mg of sodium), or
     6. it is a sweet: a pudding, sweet baking or a sweet drink.
   Otherwise it's EVERYDAY. Steps 5 and 6 are our own reading of "low in
   salt" and "little added sugar". Close calls are marked CLOSE below.

   Each line:  'recipe-id': ['every' or 'special', words, ordinary]
     words    every: what to put on the plate with it
              special: what makes it one to look forward to
     ordinary (special only, if there is one) how to make an everyday dish
              of it. Only changes that don't touch how the recipe works.
   WORDS RULE for this file: talk about taste, energy and eating together.
   No numbers, no weight, no "good" or "bad" food, no guilt. Kids read it.

   To move a recipe: change 'every' to 'special' or back. A new recipe
   needs a line here: tools/recipe-index.js stops and says so if not.
   To remove: delete this file and its script line in recipes.html. The
   page then shows every recipe together, as before.
   ===================================================================== */
var RECIPE_WHEN={
/* ---------------- EVERYDAY ---------------- */
/* breakfast */
'apple-bircher':['every','Oats and fruit keep you going until lunch. Add a spoonful of plain yoghurt.'],
'veggie-egg-muffins':['every','Have them with wholegrain toast, or pack two in a lunchbox with some fruit.'],
'gyeran-mari':['every','Good with rice and something green, like cucumber or steamed broccoli.'],
'shakshuka':['every','Wholegrain toast is just right for scooping. Stir in a handful of spinach at the end.'],
'arepas-de-queso':['every','Fill them with egg, tomato or avocado.'],
'brown-soda-bread':['every','Half the flour is wholemeal. Lovely with soup, or with egg and tomato.'],
/* dinners and lunches */
'tomato-egg-stir-fry':['every','Serve it on brown rice with a plate of steamed greens.'],
'oyakodon':['every','Put a big bowl of steamed greens in the middle of the table.'],
'goi-cuon':['every','Trim the fat off the pork, or use all prawns, and pack in plenty of lettuce and herbs.'],
'chicken-tinga':['every','Wholegrain wraps, lots of crunchy lettuce, tomato and avocado.'],
'jamaican-curry-chicken':['every','Take the skin off the chicken first. Serve with rice and a big helping of vegetables.'],
'tortilla-de-patatas':['every','A big tomato and lettuce salad on the side makes it dinner.'],
'hummus':['every','Dip in carrot, cucumber and capsicum sticks, or spread it on wholegrain toast.'],
'chicken-tagine':['every','Take the skin off the chicken first. Couscous and a green salad go with it.'],
'bobotie':['every','Use lean mince, and fill half the plate with vegetables or salad.'],
'jollof-rice':['every','Fill half the plate with vegetables, and add some chicken, fish or beans.'],
'sapasui':['every','Use salt-reduced soy sauce, and be generous with the vegetables.'],   /* CLOSE on salt */
'chicken-satay':['every','Dip lightly in the sauce, and pile up the cucumber and a big salad.'],
'sri-lankan-chicken-curry':['every','Take the skin off the chicken first. Good with brown rice and green beans.'],
'bibimbap':['every','A bowl full of vegetables already. Go gently with the salt and the sauce.'],   /* CLOSE on salt */
'picadillo':['every','Use lean mince. Serve with brown rice and a crunchy salad.'],
'caldo-verde':['every','Half the chorizo is plenty on an ordinary night. Extra kale is always welcome.'],   /* CLOSE: cured meat, but a small part */
'mercimek-corbasi':['every','Wholegrain bread for dipping makes it a meal.'],
'red-red':['every','Beans are the star. Serve with rice or plantain and some greens.'],
'koshari':['every','Lentils, rice and chickpeas give long-lasting energy. Go light on the crispy onions and add a salad.'],   /* CLOSE: the onions are fried, but only a topping */
'chicken-long-rice':['every','Use salt-reduced stock and soy sauce, and stir in some greens at the end.'],
'rogan-josh':['every','Trim the fat off the lamb first. Brown rice and a bowl of vegetables go with it.'],   /* CLOSE */
'bolognese':['every','Lean mince and wholemeal spaghetti, with a big salad. Grated carrot and courgette disappear into the sauce.'],
'beef-stew':['every','Trim the fat off the beef first. Extra carrots and peas are always welcome.'],
'souvlaki':['every','Wholemeal pita, lots of salad and a big spoonful of tzatziki.'],
'baked-fish-tomato-olive':['every','Brown rice underneath catches the juices. Add something green.'],
'greek-chicken-tray-bake':['every','The vegetables are on the tray already. Add brown rice or potatoes.'],
'rainbow-chicken-stir-fry':['every','Count the colours in your bowl. Brown rice goes well with it.'],
'minestrone':['every','A bowl full of vegetables and beans. Wholegrain bread on the side.'],
'bean-chilli':['every','Brown rice, a crunchy salad and a spoonful of plain yoghurt.'],
'dal-palak':['every','Brown rice or wholemeal roti, and sliced cucumber and tomato.'],
/* sides and bread */
'garden-salad':['every','Goes with everything. Swap in whatever vegetables are in season.'],
'crunchy-seed-slaw':['every','Goes with fish, chicken or anything from the barbecue.'],
'balela-chickpea-salad':['every','A lunch by itself, or a side for dinner.'],
'rice':['every','Brown rice is a whole grain and works too. It takes longer, so follow its packet.'],
'green-chutney':['every','A spoonful wakes up any dinner.'],
'pickled-onions':['every','A few bright pink ones on top are all you need.'],   /* CLOSE: sweet, but you eat a forkful and leave the liquid */
'arabic-bread':['every','Fill it with salad and hummus.'],
'cheese-scones':['every','One with a bowl of vegetable soup makes lunch.'],   /* CLOSE */

/* ---------------- SPECIAL OCCASIONS ---------------- */
/* mains */
'pad-see-ew':['special','Saucy, smoky noodles, like a night out at a Thai restaurant.'],                                   /* 5 */
'kokoda':['special','Fish in lime and creamy coconut, made for sharing on a hot day.','Use lite coconut milk.'],             /* 2 */
'boil-up':['special','A big pot for a houseful of people.','Use pork bones instead of bacon bones, skim the fat off the top, and fill the pot with greens.'], /* 4, 5 */
'schnitzel':['special','Golden, crunchy and worth waiting for.'],                                                          /* 3 */
'bbq-curry':['special','A smoky feast for a crowd, straight off the barbecue.'],                                           /* 1 */
'butter-chicken':['special','Silky, smoky and rich: a proper celebration curry.'],                                         /* 1 */
'pork-adobo':['special','Sticky, sweet and salty, and it feeds a party.'],                                                 /* 4 */
'honey-garlic-chicken':['special','Sweet, sticky and buttery. A great birthday dinner.'],                                  /* 1 */
/* sides and snacks */
'crackling':['special','The loudest crunch on the Christmas table.'],                                                      /* 3 */
'potato-salad':['special','Creamy, with bacon: a Christmas and barbecue classic.'],                                        /* 1 */
/* sweet things */
'speculaas':['special','Spiced biscuits that Dutch families bake for Sinterklaas in December.'],
'panipopo':['special','Soft buns in sweet coconut sauce, straight from the oven.'],
'mango-sticky-rice':['special','Sweet coconut rice with ripe mango: a summer treat.'],
'brigadeiros':['special','No birthday party in Brazil is complete without them.'],
'basbousa':['special','A soft, syrupy cake to cut up and share.'],
'otai':['special','A big, cold, fruity jug for a hot day with lots of people.'],
'poke-banana':['special','Banana pudding for a big family table.'],
'afghan-biscuits':['special','Chocolate, crunch and icing.'],
'banana-bread':['special','A warm slice to share when people come over.'],
'pancakes':['special','The best way to start a birthday, piled high with fruit.'],
'anzac-biscuits':['special','Baked for Anzac Day, and just as good on a long trip.'],
'pavlova':['special','It wouldn\u2019t be Christmas without one.'],
'trifle':['special','Layers and layers, made the day before the big day.']
};
