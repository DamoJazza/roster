/* =====================================================================
   THE BRIGHT SIDE, words (bright-data.js): what the resting screen says
   about the weather. bright.js picks from these and draws the picture.

   Dad's idea: rain isn't miserable, it's good news for the plants. So each
   kind of weather gets told from its good side. Wind is Dad's least
   favourite, so the windy lines are grumpy and funny instead, and still own
   up to the one good thing it does.

   LINES: ['kind kind', 'when', 'the line']
     kind  which weather it suits (see KINDS in bright.js)
     when  words that must all be true, or '' for any time:
             sum aut win spr      the season
             dawn am pm eve late  5 to 8, 5 to 12, 12 to 5, 5 to 9, 9 to 5
             day night            the sun is up, or it isn't
             dry                  no rain due for four hours, with at least
                                  three hours of daylight left
             warm mild cool       18 degrees or more; 9 to 24; under 13
             wet                  5 mm or more of rain so far today
             spell                the first proper rain in four days or more
             blowy                windy as well (for rain)
           {n} is the number of dry days (only with spell).
   Keep a line under about 85 letters, true whenever its words are true, in
   good grammar. The page is public: no surnames, places or photos.
   To add a line, copy one and change it. Nothing else needs changing.

   PLAIN: what it says when the weather could hurt someone. No jokes there.
   The advice follows Get Ready and Civil Defence (getready.govt.nz/storms,
   civildefence.govt.nz) and Health New Zealand's page on heat.

   Checked facts: lightning leaves nitrogen plants can use (Walking
   Mountains, Oregon State University Extension); wind makes trees grow
   stronger (Frontiers in Forests and Global Change, 2020); "petrichor" was
   named by two Australian scientists in 1964.
   ===================================================================== */
var BrightData={
LINES:[
/* ------------------------------ RAIN ------------------------------ */
['rain drizzle shower damp','','It’s good news for the plants. Dinner is served.'],
['rain shower','','The garden is having a good long drink.'],
['rain shower drizzle','','Every leaf out there is getting a wash.'],
['rain shower damp','spell','That’s the first proper rain in {n} days. The garden noticed.'],
['rain shower damp','spell','After {n} dry days, the plants have been waiting for this.'],
['rain shower damp','wet','No need to water anything today. It’s all taken care of.'],
['rain shower damp','wet','The streams and rivers are topping up.'],
['rain shower','','Somewhere a water tank is filling up, one roof at a time.'],
['rain shower damp drizzle','','The worms have come up to see what’s going on.'],
['rain shower damp drizzle','day','If you’re a snail, this is a perfect day.'],
['rain shower','day','The ducks wouldn’t change a thing.'],
['rain shower damp','day','The puddles are ready when you are. Bring gumboots.'],
['rain shower','','Ted won’t need a bath. He may need a towel.'],
['rain shower drizzle damp','cool day','It’s a good day for soup.'],
['rain shower drizzle damp','cool eve','It’s a good evening for soup.'],
['rain shower','','The rain is playing on the roof, and the concert is free.'],
['rain shower','day','It’s perfect weather for a book, a blanket and a cat.'],
['rain shower drizzle','','Rain now means greens later. That’s your salad out there.'],
['rain shower','','Kererū take showers in the rain. They even lift a wing.'],
['rain shower damp','day','The washing can stay in the basket. What a shame.'],
['rain shower damp','wet day','The birdbath is full again, and nobody had to do a thing.'],
['rain shower drizzle damp','','This is how the sky waters everybody’s garden at once.'],
['rain shower drizzle damp','','The lettuces are having the time of their lives.'],
['rain shower damp','sum','The tomatoes would like to thank the clouds.'],
['rain shower drizzle damp','sum','Summer rain is the best kind. The lawn thinks so too.'],
['rain shower','sum day warm','It’s warm rain. You’re allowed to stand in it.'],
['rain shower damp','aut','Autumn rain brings up the mushrooms. Look, but don’t eat.'],
['rain shower damp','win','Winter rain soaks right down to the roots, ready for spring.'],
['rain shower drizzle damp','spr','Stand still and you can nearly hear things growing.'],
['rain shower drizzle','night','Rain on the roof is the best bedtime music there is.'],
['rain shower drizzle damp','late','The garden is being watered while you sleep.'],
['rain shower drizzle damp','late','The plants are having a midnight feast.'],
['rain shower','night','Everything will be a little bit greener in the morning.'],
['drizzle','','It’s only drizzle. The ferns think it’s lovely.'],
['drizzle','','It’s fine, soft rain, and the moss has never looked better.'],
['drizzle damp','day','There’s just enough wet to make the spider webs sparkle.'],
['shower','day','If the sun peeks out, turn your back to it and look for a rainbow.'],
['damp','','The rain keeps coming back, and the plants are taking every drop.'],
['damp','','The rain is coming and going. The garden would like it to stay.'],
['heavy','','Now that’s what the garden calls a proper drink.'],
['heavy','','The gutters are busy and the tanks are filling.'],
['heavy','','Ted has asked if the walk can be a short one.'],
['heavy','','The ducks are telling all their friends.'],
['heavy','night','It’s bucketing down, and you’re warm and dry inside. Lucky you.'],
['rain shower drizzle heavy','blowy','The garden says thanks for the water, and no thanks for the wind.'],
['rain shower drizzle heavy','blowy','It’s raining sideways. Even the front door is getting a drink.'],
/* --------------------------- JUST AFTER RAIN --------------------------- */
['after','','The smell of rain on dry ground has its own word: petrichor.'],
['after','','Everything out there has just had a wash.'],
['after','day','The puddles won’t last. Jump in them while you can.'],
['after','day','The plants have had their drink. Now they’d like some sun.'],
['after','am','The birds are out early for the worms.'],
['after','night','The rain has done its job, and the garden is sleeping on it.'],
['afterstorm','','The thunder has moved on. Lightning leaves plant food in the rain.'],
/* ------------------------------ SUN ------------------------------ */
['sun part','dry','It’s washing weather. Get it out there.'],
['sun part','day','The leaves are busy turning sunshine into food.'],
['sun','am','Every plant out there is making its own lunch.'],
['sun part','day','There’s a sunny patch somewhere, and a cat has found it.'],
['sun part','day warm','The bees are out doing their shopping.'],
['sun part','day mild','It’s a good day for a walk. Ted has already voted.'],
['sun','sum day','The tomatoes are working on their colour.'],
['sun part','dry warm','It’s a picnic sort of day.'],
['sun part','eve dry warm','It’s a good evening to eat outside.'],
['sun part','eve day','The day has some sun left in it. Go and use it up.'],
['sun','win day','Open the curtains. The sun is heating the house for free.'],
['sun part','sum day warm','Somewhere a skink is lying on a warm rock with no plans at all.'],
['sun part','spr day','The buds have noticed the sunshine.'],
['sun part','aut day','Autumn sun is the gentle kind. Go and stand in it.'],
['sun part','pm warm','Eat outside. The ants have saved you a seat.'],
['sun','day','That sunlight left the sun eight minutes ago. Go out and meet it.'],
['sun part','dawn','The birds have been up for ages. You should hear them.'],
['sun part','am','Everything outside is facing the sun. Try it yourself.'],
['sun part','day dry warm','Bikes, balls or the beach: take your pick.'],
['sun part','sum day','Monarchs like it warm. See if you can spot one.'],
['hot','day','The basil has never been happier.'],
['hot','day','It’s ice block weather.'],
['hot','day','Find some shade and do nothing for a while. It’s allowed.'],
['hot','dry','The towels will be dry before you’ve found all the pegs.'],
['hot','eve','Give the pots a drink this evening and they’ll love you for it.'],
['hot','day','The cats have gone flat. It’s how they stay cool.'],
['hot','day','Ted would like a cool floor and a bowl of water, please.'],
/* ------------------------------ CLOUD ------------------------------ */
['part','day','That cloud looks like Ted. So does that one.'],
['part','day','It’s a good sky for spotting shapes.'],
['part','day','The plants get sun, and you get shade now and then. Everyone wins.'],
['part','day','The clouds are only passing through.'],
['cloud','day','Soft light like this reaches leaves that never see the sun.'],
['cloud','day','It’s the best light there is for taking photos.'],
['cloud','day','It’s good gardening weather. Nothing wilts while you work.'],
['cloud','day','The sky has gone grey so that everything else can look greener.'],
['cloud','day dry','It’s dry, and there’s no sun in your eyes. Find a ball.'],
['cloud','day','It’s a good day for baking. The oven doesn’t mind.'],
['cloud','day','Those clouds are carrying a drink for somebody’s garden.'],
['cloud','day','The ferns like it like this. They never did care for the sun.'],
['cloud','day','There’s no glare and no squinting. It’s a kind sort of sky.'],
['cloud','day cool','The kettle, a book and a grey sky go very well together.'],
['cloud part','eve day','Keep an eye out for the sunset. Clouds make the best ones.'],
['muggy','','It’s sticky for us, and perfect for the ferns.'],
['muggy','','This is what a greenhouse feels like. The plants are delighted.'],
['muggy','day','Move slowly, drink something cold and let the garden show off.'],
['fog','','The clouds have come down to say hello.'],
['fog','day','Fog hangs a drop of water on every spider web. Go and look.'],
['fog','','Everything has gone quiet and mysterious. Enjoy it.'],
['fog','am','Morning fog often lifts to show off a fine day.'],
['fog','','The moss is drinking the air. You can’t say that every day.'],
/* ------------------------------ WIND ------------------------------ */
['wind','dry','Fine. The wind dries the washing. That’s all it gets.'],
['wind','dry','Nobody invited the wind, but the towels will be dry in no time.'],
['wind','day','Somewhere a gazebo is making a run for it. Hooray for good walls.'],
['wind','','Huff and puff all you like, wind. This house is well built.'],
['wind','day','Nothing would stay down at the beach today. Houses are underrated.'],
['wind','','The wind is still nobody’s favourite, except at the wind farm.'],
['wind','day','Kites love this. Kites are wrong, but they love it.'],
['wind','','Trees grow stronger when the wind pushes them. We’ll take their word for it.'],
['wind','day','Free haircuts are available outside. There are no refunds.'],
['wind','','The wind has one good point. It takes the clouds with it when it goes.'],
['wind','','Dandelions need the wind to move house. So that’s one fan.'],
['wind','day','Ted’s fluff is pointing every way at once. At least he looks good.'],
['wind','','The wind is sweeping the path. It’s doing it badly, but it’s trying.'],
['wind','','Yes, it’s windy. No, we didn’t order it. Blame the sailors.'],
['wind','day','On the bright side, the flies can’t land.'],
['wind','day','Hold on to your hat. The wind collects them.'],
['wind','night','The wind is making spooky noises for attention. Don’t give it any.'],
['wind','late','It can howl all it likes. You’re in a well-built house.'],
['breeze','day','There’s a light breeze. That’s wind with manners.'],
['breeze','dry','It’s just enough breeze for the washing. Stop there, please.'],
/* ------------------------------ COLD ------------------------------ */
['cold','','The air is cold and the kitchen is warm. Pop the kettle on.'],
['cold','win','Apple and cherry trees need the cold to blossom well in spring.'],
['cold','day','It’s jumper weather. Find the good one.'],
['cold','','The cats have found the warmest chair. Good luck getting it back.'],
['cold','eve','It’s a night for soup, socks and an early bed.'],
['cold','day','Ted is wearing his own coat. He looks very pleased about it.'],
['frost','','Frost makes the carrots and parsnips sweeter.'],
['frost','am','Frosty grass crunches. Go and try it.'],
['frost','am','Jack Frost has been drawing on the windows.'],
['snow','','Snow tucks the plants in like a blanket.'],
['snow','day','The first one out gets the good snow.'],
['snow','day','Ted is about to disappear into it.'],
/* ------------------------------ NIGHT ------------------------------ */
['clearnight','','There’s hardly a cloud. Go out and look up.'],
['clearnight','','The Southern Cross is up every night of the year. Can you find it?'],
['clearnight','eve','Count three stars before bed.'],
['clearnight','','Clear nights bring dew, and dew is a free drink for the grass.'],
['clearnight','','The ruru has a good view tonight.'],
['clearnight','','Give your eyes ten minutes in the dark, and more stars turn up.'],
['clearnight','late','The night sky is putting on a show for anyone still up.'],
['cloudnight','','The clouds are keeping the warmth in, like a blanket.'],
['cloudnight','','The stars are still up there. They’re having a night in.'],
['cloudnight','late','The plants are resting. You could too.'],
['cloudnight','warm','It’s a mild night, and the moths have the garden to themselves.'],
['cloudnight','','It’s a cosy sort of dark. Sleep well when you get there.'],
['clearnight cloudnight','dawn','It’s early. The birds are only just warming up.']
],
/* ------------------------- WHEN IT CAN'T LOAD ------------------------- */
NONE:[
 'The weather hasn’t come through. What does it look like out the window?',
 'There’s no forecast just now. Luckily, the window still works.',
 'The internet isn’t saying, so go and ask the sky.',
 'There’s no weather news yet. Pop outside and tell us.'
],
/* ------------------------- PLAIN WORDS, NO JOKES ------------------------- */
PLAIN:{
 gale:['Dangerous wind','Gusts near {g} km/h{when}. Stay inside, and shut the doors and windows.'],
 wind:['Strong wind','Gusts near {g} km/h{when}. Bring in or tie down anything loose.'],
 rain:['Heavy rain','About {r} mm in the last {h} hours. Watch for flooding, and stay out of flood water.'],
 pour:['Heavy rain','It’s coming down hard. Watch for flooding, and stay out of flood water.'],
 come:['Heavy rain on the way','About {r} mm in the next {h} hours. Bring things in, and watch for flooding.'],
 soak:['A lot of rain has fallen','About {r} mm in a day. Stay away from flood water, streams and drains.'],
 thunder:['Thunderstorm','Come inside. Stay off taps, baths and showers until it passes.'],
 heat:['Very hot','Drink plenty of water and stay out of the sun. Keep Ted off hot paths.'],
 cold:['Bitterly cold','Keep warm inside. Watch for ice on paths and roads.'],
 ice:['Freezing rain','Paths and roads may be icy. Stay in if you can.'],
 snow:['Heavy snow','Stay home unless you really have to go out.']
},
CHECK:'Look at metservice.com for any warnings.'
};
