/* QUIZ DATA for Topic trivia and School mode (quiz.html).
   The content layer, kept apart from the engine so packs can be added,
   changed or swapped without touching quiz.html. All questions here were
   written for this page (kid-friendly, NZ spelling).
   A pack: {id, t: title, k: words that find it in the topic search,
   c: colour, o: Open Trivia DB category number (optional; only used when
   "Internet questions" is on), q: [[question, right, wrong, wrong, wrong,
   why], ...]}. "why" is shown after a wrong answer.
   To add a pack: add one object to QUIZ.packs. To add a school subject or
   topic: QUIZ.school lists them; maths, capitals and te reo numbers are made
   by code in quiz.html (generators named by "gen").
   Reading passages: QUIZ.reading. Wordlists: QUIZ.words. */
var QUIZ={packs:[
{id:'animals',t:'Animals',c:'#43a047',o:27,k:'animal animals wildlife zoo creature creatures mammal mammals birds bird insect insects bugs farm',q:[
['What is the biggest animal that has ever lived?','Blue whale','African elephant','Giraffe','T. rex','Blue whales can be about 30 metres long. That is bigger than any dinosaur.'],
['Which animal is the tallest?','Giraffe','Elephant','Camel','Ostrich','A giraffe can be more than 5 metres tall.'],
['How many legs does a spider have?','8','6','10','12','Spiders have eight legs. Insects have six.'],
['What is a baby kangaroo called?','A joey','A cub','A kid','A calf','Baby kangaroos are joeys, and they grow up in their mum&#8217;s pouch.'],
['Which of these birds can&#8217;t fly?','Kiwi','Tūī','Seagull','Eagle','Kiwi have tiny wings and live on the ground.'],
['What do caterpillars turn into?','Butterflies or moths','Bees','Beetles','Dragonflies','A caterpillar makes a chrysalis or cocoon, then comes out as a butterfly or moth.'],
['How many hearts does an octopus have?','3','1','2','8','Two hearts pump blood to the gills, and one pumps it around the body.'],
['What is the fastest land animal?','Cheetah','Lion','Horse','Greyhound','A cheetah can sprint at over 100 km an hour, but only for a short time.'],
['Which animal sleeps hanging upside down?','Bat','Owl','Parrot','Squirrel','Bats hang by their feet, so they can drop straight into flight.'],
['What is a group of lions called?','A pride','A pack','A herd','A flock','Lions live together in a pride.'],
['Baby frogs start life as&#8230;?','Tadpoles','Caterpillars','Chicks','Grubs','Tadpoles live in water and slowly grow legs.'],
['What do bees make?','Honey','Milk','Silk','Jam','Bees make honey from the nectar in flowers.'],
['How do fish breathe underwater?','With gills','With lungs','Through their tails','They hold their breath','Gills take oxygen out of the water.'],
['Which mammal lays eggs?','Platypus','Kangaroo','Koala','Dolphin','The platypus and the echidna are the only mammals that lay eggs.'],
['What is the largest bird alive today?','Ostrich','Emu','Eagle','Albatross','The ostrich is the tallest and heaviest bird.'],
['Which animal has a trunk?','Elephant','Rhino','Hippo','Giraffe','An elephant uses its trunk to breathe, smell, drink and pick things up.'],
['What do we call an animal that eats only plants?','A herbivore','A carnivore','An omnivore','A predator','Carnivores eat meat, and omnivores eat both.']
]},
{id:'pets',t:'Dogs and cats',c:'#ef6c00',k:'dog dogs cat cats puppy puppies kitten kittens pet pets woggle ted',q:[
['What is a baby cat called?','A kitten','A puppy','A cub','A foal','Kittens grow into cats in about a year.'],
['What is a baby dog called?','A puppy','A kitten','A calf','A kit','Puppies are born with their eyes shut.'],
['What sound does a happy cat often make?','Purr','Bark','Neigh','Oink','Cats often purr when they&#8217;re relaxed and happy.'],
['Which sense is a dog&#8217;s best?','Smell','Taste','Sight','Touch','A dog&#8217;s nose is many thousands of times better than ours.'],
['Which dog breed is famous for being very small?','Chihuahua','Great Dane','Saint Bernard','Labrador','Chihuahuas are one of the smallest dog breeds.'],
['Which of these is one of the tallest dog breeds?','Great Dane','Pug','Dachshund','Corgi','A Great Dane standing on its back legs can be taller than a person.'],
['Which dog has a long body and short legs, and is called the sausage dog?','Dachshund','Poodle','Beagle','Husky','Dachshunds were bred to dig after badgers.'],
['Which dog breed is famous for pulling sleds in the snow?','Siberian Husky','Pug','Chihuahua','Poodle','Huskies have thick coats and lots of energy.'],
['Cats are well known for landing on their&#8230;?','Feet','Backs','Heads','Tails','Cats twist in the air to land on their feet, but falls can still hurt them.'],
['Which is the biggest wild cat?','Tiger','Lion','Leopard','Cheetah','Tigers are the biggest cats in the world.'],
['Which of these foods is poisonous to dogs?','Chocolate','Carrots','Plain rice','Cooked chicken','Chocolate has something in it called theobromine that dogs can&#8217;t handle.'],
['What is a group of puppies born together called?','A litter','A herd','A pride','A school','A litter can have one puppy or more than ten.'],
['A cat&#8217;s rough tongue helps it&#8230;?','Clean its fur','Swim','Purr','See in the dark','Tiny hooks on the tongue work like a comb.'],
['Which cat breed has almost no fur?','Sphynx','Siamese','Persian','Maine Coon','The Sphynx looks bald, but it often has very fine fuzz.'],
['Dogs mostly cool down by&#8230;?','Panting','Sweating all over','Rolling in mud','Wagging their tails','Dogs only sweat a little, through their paw pads.'],
['What do you call a small house for a dog?','A kennel','A stable','A hutch','A nest','Horses live in stables and rabbits in hutches.']
]},
{id:'space',t:'Space',c:'#3949ab',k:'space planet planets star stars moon sun solar system astronaut astronauts rocket galaxy universe',q:[
['What is the biggest planet in our solar system?','Jupiter','Saturn','Earth','Neptune','More than 1,000 Earths could fit inside Jupiter.'],
['Which planet is called the red planet?','Mars','Venus','Mercury','Saturn','Mars looks red because of rusty dust.'],
['Which planet is closest to the Sun?','Mercury','Venus','Earth','Mars','Mercury goes around the Sun in just 88 days.'],
['How many planets are in our solar system?','8','9','7','10','Pluto was called a dwarf planet in 2006, so there are eight.'],
['Which planet has big bright rings?','Saturn','Mars','Mercury','Venus','Jupiter, Uranus and Neptune have faint rings too, but Saturn&#8217;s are the easiest to see.'],
['What is the Sun?','A star','A planet','A moon','A comet','The Sun is the closest star to Earth.'],
['Who was the first person to walk on the Moon?','Neil Armstrong','Buzz Aldrin','Yuri Gagarin','James Cook','Neil Armstrong stepped onto the Moon in 1969. Buzz Aldrin was second.'],
['How long does it take Earth to go once around the Sun?','A year','A day','A month','A week','That trip around the Sun is what makes a year.'],
['How long does Earth take to spin around once?','A day','A year','An hour','A week','One spin takes about 24 hours, which gives us day and night.'],
['Which force pulls things down towards the ground?','Gravity','Magnetism','Wind','Light','Gravity also keeps the Moon going around Earth.'],
['What is the name of the galaxy we live in?','The Milky Way','Andromeda','Orion','The Big Dipper','On a dark night you can see the Milky Way as a cloudy band of stars.'],
['Which planet is the hottest?','Venus','Mercury','Mars','Jupiter','Venus isn&#8217;t the closest to the Sun, but its thick clouds trap the heat.'],
['What is a shooting star really?','A space rock burning up in the air','A star falling down','A plane','A firework','Most are tiny bits of rock or dust, smaller than a grain of sand.'],
['Which group of stars is on New Zealand&#8217;s flag?','The Southern Cross','The Big Dipper','Orion&#8217;s Belt','The Seven Sisters','The four red stars on our flag are the Southern Cross.'],
['Matariki is the Māori name for which group of stars?','The Pleiades','The Southern Cross','Orion&#8217;s Belt','The Milky Way','When Matariki rises in midwinter, it marks the Māori new year.']
]},
{id:'nz',t:'New Zealand',c:'#00897b',k:'new zealand nz aotearoa kiwi kiwis maori māori wellington auckland',q:[
['What is the capital of New Zealand?','Wellington','Auckland','Christchurch','Hamilton','Auckland is the biggest city, but the government meets in Wellington.'],
['What is New Zealand&#8217;s biggest city?','Auckland','Wellington','Christchurch','Dunedin','About a third of all New Zealanders live in Auckland.'],
['What is the Māori name for New Zealand?','Aotearoa','Aroha','Whānau','Kai','Aotearoa is often said to mean &#8220;land of the long white cloud&#8221;.'],
['What is New Zealand&#8217;s highest mountain?','Aoraki / Mount Cook','Mount Ruapehu','Mount Taranaki','Mount Tongariro','Aoraki is in the Southern Alps and is over 3,700 metres high.'],
['What is the longest river in New Zealand?','Waikato River','Clutha River','Whanganui River','Avon River','The Waikato runs from Lake Taupō out to the sea.'],
['What is New Zealand&#8217;s men&#8217;s rugby team called?','The All Blacks','The Black Caps','The Silver Ferns','The Black Sticks','The Black Ferns are the women&#8217;s team, the Black Caps play cricket and the Silver Ferns play netball.'],
['Which bird is on New Zealand&#8217;s $1 coin?','Kiwi','Tūī','Kākāpō','Kea','The $2 coin has a kōtuku, the white heron.'],
['What is a kea?','A mountain parrot','A fish','A tree','A volcano','Kea are clever, cheeky parrots from the South Island mountains.'],
['Which is the largest lake in New Zealand?','Lake Taupō','Lake Wakatipu','Lake Tekapo','Lake Rotorua','Lake Taupō fills a huge old volcano crater.'],
['What does &#8220;kia ora&#8221; mean?','Hello','Goodbye','Good night','See you tomorrow','Kia ora means &#8220;be well&#8221;. People also use it to say thanks.'],
['New Zealand&#8217;s two biggest islands are the North Island and the&#8230;?','South Island','Stewart Island','Great Barrier Island','Waiheke Island','Stewart Island, or Rakiura, is the third biggest.'],
['Which tree is called New Zealand&#8217;s Christmas tree?','Pōhutukawa','Kauri','Kōwhai','Rimu','Pōhutukawa flowers bright red in December.'],
['What kind of tree is Tāne Mahuta?','A kauri','A pōhutukawa','A cabbage tree','A pine','Tāne Mahuta, in Waipoua Forest, is the biggest kauri still alive.'],
['Which dessert made of meringue do Kiwis love?','Pavlova','Lamington','Trifle','Pikelet','It was named after a ballet dancer, Anna Pavlova.'],
['What do Kiwis call flip-flops?','Jandals','Gumboots','Togs','Sneakers','Jandals were first sold in New Zealand in the 1950s.'],
['What is a chilly bin?','A box that keeps food cold','A rubbish bin','A freezer','A snow sled','Australians call it an esky.'],
['Which sea lies between New Zealand and Australia?','The Tasman Sea','The Coral Sea','The Red Sea','The Black Sea','It is named after Abel Tasman, a Dutch explorer.']
]},
{id:'world',t:'World geography',c:'#0277bd',o:22,k:'world geography countries country continent continents map maps ocean oceans mountains rivers earth',q:[
['Which is the largest continent?','Asia','Africa','Europe','Antarctica','More than half of all people live in Asia.'],
['What is the highest mountain in the world?','Mount Everest','K2','Aoraki','Kilimanjaro','Mount Everest is about 8,850 metres high.'],
['Which continent is Egypt in?','Africa','Asia','Europe','South America','A small part of Egypt reaches into Asia, but most of it is in Africa.'],
['How many continents are there?','7','5','6','9','Africa, Antarctica, Asia, Australia (Oceania), Europe, North America and South America.'],
['Which country has the most people?','India','China','The United States','Russia','India passed China in 2023.'],
['Which is the biggest country by area?','Russia','Canada','China','The United States','Russia stretches across Europe and Asia.'],
['Which is the coldest continent?','Antarctica','Europe','Asia','North America','Antarctica is covered in ice that is kilometres thick in places.'],
['What is the imaginary line around the middle of the Earth called?','The equator','The horizon','The date line','The coastline','Places near the equator are warm all year.'],
['What is the largest ocean?','The Pacific Ocean','The Atlantic Ocean','The Indian Ocean','The Arctic Ocean','New Zealand is in the Pacific Ocean.'],
['In which country are the pyramids of Giza?','Egypt','Mexico','India','Greece','They were built more than 4,000 years ago.'],
['Which country is shaped like a boot?','Italy','Spain','Chile','Japan','Look at a map of Europe: Italy even has a heel and a toe.'],
['Which is New Zealand&#8217;s closest big neighbour?','Australia','Japan','Fiji','Chile','Australia is about three hours away by plane.']
]},
{id:'food',t:'Food',c:'#c0392b',k:'food foods fruit fruits vegetable vegetables veggies cooking baking dessert snacks lunch dinner kai',q:[
['What is the main ingredient in guacamole?','Avocado','Tomato','Cucumber','Pea','Guacamole comes from Mexico.'],
['Which country did pizza first come from?','Italy','France','The United States','China','Pizza as we know it began in Naples, in Italy.'],
['What is a kūmara?','A sweet potato','A type of fish','A berry','A cheese','Kūmara were brought to New Zealand by Polynesian voyagers.'],
['Sushi comes from which country?','Japan','Mexico','India','Italy','Sushi is rice with vinegar, often with fish or vegetables.'],
['Popcorn is made from which plant?','Corn','Rice','Wheat','Potato','The water inside each kernel turns to steam and pops it open.'],
['What is used to make peanut butter?','Peanuts','Almonds','Walnuts','Cashews','Peanuts grow under the ground and are really a kind of bean.'],
['What are chips made from?','Potatoes','Carrots','Apples','Bread','Potatoes are cut, then fried or baked.'],
['Which fruit has its seeds on the outside?','Strawberry','Banana','Orange','Watermelon','A strawberry has about 200 tiny seeds on its skin.'],
['What is the main ingredient in bread?','Flour','Sugar','Rice','Butter','Flour is made by grinding grains, usually wheat.'],
['What is cheese made from?','Milk','Eggs','Flour','Water','Cheese can be made from cow, goat or sheep milk.'],
['What was the kiwifruit called before it got its new name?','Chinese gooseberry','Hairy apple','Brown plum','Jungle grape','New Zealand growers renamed it kiwifruit in 1959.'],
['Which of these is a vegetable?','Broccoli','Apple','Banana','Grape','Broccoli looks like a tiny tree.'],
['Which food do we get from chickens?','Eggs','Milk','Honey','Wool','A hen can lay about one egg a day.'],
['What colour is a ripe banana?','Yellow','Purple','Blue','Red','Bananas start green and turn yellow as they ripen.']
]},
{id:'sport',t:'Sport',c:'#6d4c41',o:21,k:'sport sports rugby cricket netball football soccer tennis olympics swimming basketball golf games',q:[
['How many players does a rugby union team have on the field?','15','11','13','7','Rugby league has 13, and rugby sevens has 7.'],
['How many players does a football (soccer) team have on the field?','11','15','9','6','That includes the goalkeeper.'],
['How many players are on a netball team on the court?','7','5','11','9','Each player has a position, shown by letters on their bib.'],
['In which sport do you hit a shuttlecock?','Badminton','Tennis','Squash','Golf','A shuttlecock is often made with feathers.'],
['In cricket, how many balls are in an over?','6','4','8','10','After six balls, a different bowler bowls from the other end.'],
['How many rings are on the Olympic flag?','5','4','6','7','The rings stand for the five parts of the world that take part.'],
['In which sport can you score a try?','Rugby','Netball','Basketball','Tennis','A try is worth 5 points in rugby union.'],
['In basketball, how many points is a shot from behind the long arc?','3','2','1','5','Most shots are worth 2, and free throws are worth 1.'],
['How long is a marathon?','About 42 km','About 10 km','About 100 km','About 5 km','It is exactly 42.195 km.'],
['In tennis, what is a score of zero called?','Love','Nil','Duck','Zip','In cricket, getting out for zero is a duck.'],
['In which sport can you get a hole in one?','Golf','Tennis','Rugby','Swimming','It means getting the ball in the hole with your first hit.'],
['In golf, what is one shot under par called?','A birdie','An eagle','A bogey','A par','An eagle is two under, and a bogey is one over.'],
['How often are the Summer Olympics usually held?','Every 4 years','Every year','Every 2 years','Every 10 years','The Winter Olympics are every 4 years too, two years apart from the summer ones.']
]},
{id:'music',t:'Music',c:'#8e24aa',o:12,k:'music song songs instrument instruments band singing sing piano guitar drums orchestra',q:[
['How many strings does a standard guitar have?','6','4','5','12','Bass guitars usually have 4.'],
['Which instrument has black and white keys?','Piano','Violin','Drum','Trumpet','A full piano has 88 keys.'],
['Which of these is a brass instrument?','Trumpet','Flute','Violin','Drum','A flute is made of metal, but it belongs to the woodwind family.'],
['How many lines are on a music staff?','5','4','6','3','Notes sit on the lines and in the spaces between them.'],
['What do you call a big group of musicians with lots of violins?','An orchestra','A choir','A team','A crew','A choir is a group of singers.'],
['Which instrument do you play with a bow?','Violin','Guitar','Piano','Trumpet','Cellos and double basses use a bow too.'],
['What does &#8220;forte&#8221; mean in music?','Loud','Soft','Fast','Slow','It is the Italian word for strong.'],
['What does &#8220;piano&#8221; mean in music?','Soft','Loud','Fast','High','The piano got its name because it can play soft and loud.'],
['Which is the biggest instrument in the string family?','Double bass','Violin','Viola','Cello','It is so tall that players often stand or sit on a high stool.'],
['What is a kōauau?','A small Māori flute','A drum','A dance','A song','It can be played with the mouth or the nose.'],
['Drums belong to which family of instruments?','Percussion','Brass','Strings','Woodwind','Percussion instruments are hit, shaken or scraped.'],
['Music notes are named with letters from&#8230;?','A to G','A to Z','A to K','M to Z','After G, the letters start again at A.'],
['What is the speed of a piece of music called?','Tempo','Volume','Pitch','Key','Volume is how loud it is, and pitch is how high or low.']
]},
{id:'movies',t:'Movies and cartoons',c:'#d81b60',o:32,k:'movie movies film films cartoon cartoons tv disney pixar bluey frozen paw patrol shows animation',q:[
['In Frozen, what is the snowman called?','Olaf','Sven','Kristoff','Hans','Sven is the reindeer, and Kristoff is his friend.'],
['In Toy Story, what is the cowboy&#8217;s name?','Woody','Buzz','Rex','Andy','Buzz Lightyear is the space ranger.'],
['What kind of fish is Nemo?','A clownfish','A goldfish','A shark','A tuna','Clownfish live among the stinging arms of sea anemones.'],
['In Finding Nemo, which forgetful fish helps Marlin?','Dory','Bruce','Squirt','Gill','Dory is a blue tang.'],
['In Moana, who is the demigod?','Maui','Hercules','Thor','Tamatoa','Tamatoa is the giant crab.'],
['What is Shrek?','An ogre','A troll','A giant','A goblin','He lives in a swamp with Donkey nearby.'],
['In The Lion King, who is Simba&#8217;s dad?','Mufasa','Scar','Timon','Rafiki','Scar is Simba&#8217;s uncle.'],
['In Paw Patrol, which pup is the firefighter?','Marshall','Chase','Skye','Rubble','Chase is the police pup, Skye flies, and Rubble does building work.'],
['What kind of dog is Bluey?','A Blue Heeler','A Labrador','A Poodle','A Husky','Her sister Bingo is a Red Heeler.'],
['What is Bluey&#8217;s little sister called?','Bingo','Muffin','Socks','Coco','Muffin and Socks are their cousins.'],
['Buzz Lightyear says &#8220;To infinity and&#8230;&#8221;?','beyond!','the Moon!','the stars!','back!','It is one of the most famous lines in Toy Story.'],
['In Despicable Me, what are the little yellow helpers called?','Minions','Smurfs','Gremlins','Oompa-Loompas','The Minions love bananas.'],
['What colour are the Smurfs?','Blue','Green','Yellow','Purple','They live in mushroom houses.'],
['In Harry Potter, what game is played on broomsticks?','Quidditch','Cricket','Netball','Polo','The Golden Snitch is a tiny flying ball.'],
['In Encanto, what is the family&#8217;s name?','Madrigal','Rivera','Pérez','Álvarez','Mirabel is the one without a magic gift.'],
['What is Pikachu?','A Pokémon','A Digimon','A Minion','A Muppet','Pikachu is an electric mouse.']
]},
{id:'science',t:'Science',c:'#1e88e5',o:17,k:'science experiment experiments chemistry physics materials forces magnets electricity light sound weather water',q:[
['What gas do plants take in from the air?','Carbon dioxide','Oxygen','Helium','Steam','Plants use it with sunlight to make food, and give out oxygen.'],
['What gas do we need to breathe?','Oxygen','Carbon dioxide','Helium','Steam','Our lungs take oxygen from the air.'],
['At what temperature does water freeze?','0°C','10°C','100°C','−50°C','Below 0°C, water turns into ice.'],
['At what temperature does water boil at sea level?','100°C','50°C','0°C','200°C','High up a mountain it boils at a lower temperature.'],
['What are the three main states of matter?','Solid, liquid and gas','Hot, warm and cold','Big, medium and small','Rock, paper and scissors','Ice, water and steam are all water in its three states.'],
['Which of these does a magnet pull?','An iron nail','A wooden spoon','A plastic cup','A glass marble','Magnets pull things with iron in them, like steel.'],
['Which part of a plant takes in water from the soil?','The roots','The petals','The flowers','The seeds','Roots also hold the plant in the ground.'],
['What is H₂O?','Water','Salt','Air','Sugar','Two hydrogen atoms and one oxygen atom make a water molecule.'],
['What colour do you get when you mix blue and yellow paint?','Green','Purple','Orange','Brown','Blue and red make purple, and red and yellow make orange.'],
['What makes a rainbow?','Sunlight shining through raindrops','Paint in the sky','The wind','Thunder','Raindrops split sunlight into its colours.'],
['What is the hardest natural material?','Diamond','Gold','Iron','Granite','Diamonds are made of carbon squeezed deep underground.'],
['Which force slows down something sliding across the floor?','Friction','Magnetism','Sound','Light','Friction is why rough surfaces are harder to slide on.'],
['Why do you see lightning before you hear thunder?','Light travels faster than sound','Thunder is lazy','Lightning happens first','Your eyes are closer than your ears','Sound takes about 3 seconds to travel 1 kilometre.'],
['What do we call something that lets electricity flow through it?','A conductor','An insulator','A battery','A magnet','Metals are good conductors, and plastic is an insulator.'],
['Where does rain come from?','Clouds','The sea floor','Trees','The Moon','Water evaporates, makes clouds, and falls as rain.']
]},
{id:'history',t:'History',c:'#795548',k:'history past old olden times explorers kings queens romans egypt vikings inventions',q:[
['Which Dutch explorer reached New Zealand in 1642?','Abel Tasman','James Cook','Christopher Columbus','Marco Polo','The Tasman Sea is named after him.'],
['Which explorer sailed around New Zealand on the Endeavour in 1769?','James Cook','Abel Tasman','Ferdinand Magellan','Christopher Columbus','Cook made the first detailed maps of New Zealand&#8217;s coast.'],
['In which year was Te Tiriti o Waitangi first signed?','1840','1769','1900','1642','It was first signed on 6 February 1840, now Waitangi Day.'],
['In Māori tradition, which great navigator discovered Aotearoa?','Kupe','Tāne','Rangi','Hone Heke','Kupe is said to have sailed here from Hawaiki.'],
['New Zealand was the first country where women could vote in national elections. In which year?','1893','1950','1800','1999','Kate Sheppard led the campaign. She is on the $10 note.'],
['Who built the pyramids of Giza?','The ancient Egyptians','The Romans','The Vikings','The Aztecs','They were tombs for the kings, called pharaohs.'],
['Who were the famous sailors from Scandinavia with longships?','The Vikings','The Romans','The Samurai','The Knights','Vikings sailed as far as North America.'],
['What did the Romans build to carry water to their towns?','Aqueducts','Castles','Pyramids','Lighthouses','Some Roman aqueducts are still standing today.'],
['Who was the first person in space?','Yuri Gagarin','Neil Armstrong','Buzz Aldrin','John Glenn','He went around the Earth in 1961.'],
['Which famous ship sank in 1912 after hitting an iceberg?','Titanic','Endeavour','Mayflower','Bounty','Titanic was on its first trip, from England to New York.'],
['Which New Zealander was one of the first two people to climb Mount Everest?','Edmund Hillary','Ernest Rutherford','Kate Sheppard','Richie McCaw','He and Tenzing Norgay reached the top in 1953. Hillary is on the $5 note.'],
['Which New Zealand scientist is famous for splitting the atom?','Ernest Rutherford','Edmund Hillary','Kate Sheppard','Peter Jackson','Rutherford is on the $100 note.'],
['The Great Wall is in which country?','China','India','Egypt','Peru','It was built over hundreds of years.']
]},
{id:'body',t:'The human body',c:'#e91e63',k:'body human bodies bones skeleton heart brain health muscles teeth senses',q:[
['About how many bones does an adult have?','206','150','412','50','Babies are born with about 300, and some join together as they grow.'],
['What is the biggest organ of the body?','Skin','Liver','Heart','Brain','Your skin keeps germs out and helps keep you at the right temperature.'],
['How many teeth does an adult usually have?','32','20','50','12','Children have 20 baby teeth.'],
['Which part of the body controls everything you do?','The brain','The heart','The stomach','The knee','Your brain sends messages along your nerves.'],
['What do your lungs do?','Help you breathe','Pump blood','Digest food','Help you hear','Lungs take in oxygen and breathe out carbon dioxide.'],
['Where is the smallest bone in your body?','In your ear','In your toe','In your finger','In your nose','It is called the stapes and is about 3 mm long.'],
['Which sense uses your tongue?','Taste','Smell','Hearing','Sight','Your nose helps with taste too.'],
['Where is your femur?','In your thigh','In your arm','In your head','In your foot','The femur is the longest bone in your body.'],
['What does your heart pump around your body?','Blood','Air','Food','Water','Your heart beats about 100,000 times a day.'],
['How many lungs do you have?','2','1','3','4','The left one is a bit smaller, to make room for your heart.'],
['What protects your brain?','Your skull','Your ribs','Your hair','Your spine','Your ribs protect your heart and lungs.'],
['What does your stomach do?','Breaks down food','Pumps blood','Helps you breathe','Holds your bones together','Juices in your stomach help digest food.']
]},
{id:'dinos',t:'Dinosaurs',c:'#558b2f',k:'dinosaur dinosaurs dino dinos fossil fossils t rex prehistoric jurassic',q:[
['What does the word &#8220;dinosaur&#8221; mean?','Terrible lizard','Big bird','Old dragon','Giant rock','It comes from two Greek words.'],
['Which dinosaur had three horns on its face?','Triceratops','Stegosaurus','T. rex','Velociraptor','Tri means three, so Triceratops means three-horned face.'],
['Which dinosaur had plates on its back and spikes on its tail?','Stegosaurus','Triceratops','Brachiosaurus','T. rex','Its brain was about the size of a walnut.'],
['T. rex had very small&#8230;?','Arms','Teeth','Legs','Heads','Its teeth were as big as bananas.'],
['What do we call scientists who study dinosaur fossils?','Palaeontologists','Astronauts','Archaeologists','Chefs','Archaeologists study things that people left behind.'],
['Which dinosaur had a very long neck and ate plants?','Brachiosaurus','T. rex','Velociraptor','Ankylosaurus','Its long neck helped it reach leaves high up in trees.'],
['Which animals alive today are related to dinosaurs?','Birds','Cats','Fish','Frogs','Birds come from small feathered dinosaurs.'],
['What probably wiped out most dinosaurs?','A huge asteroid','A big flood','Cavemen','Too much snow','It hit Earth about 66 million years ago.'],
['Did people live at the same time as T. rex?','No, millions of years apart','Yes','Only in New Zealand','Only on Saturdays','The first people lived about 66 million years after T. rex.'],
['Which dinosaur had a club on the end of its tail?','Ankylosaurus','Stegosaurus','Brachiosaurus','Diplodocus','It was covered in bony armour, like a tank.'],
['What are dinosaur bones that have turned to stone called?','Fossils','Crystals','Pebbles','Statues','Fossils take millions of years to form.'],
['Were the flying reptiles, the pterosaurs, dinosaurs?','No, they were close cousins','Yes','They were birds','They were bats','Pterosaurs lived at the same time, but they were a different group.']
]},
{id:'ocean',t:'Ocean',c:'#0097a7',k:'ocean oceans sea seas fish whale whales sharks shark beach dolphins marine underwater',q:[
['How many arms does an octopus have?','8','6','10','4','Each arm has suckers that can taste what they touch.'],
['Which of these is a mammal?','Dolphin','Shark','Tuna','Octopus','Dolphins breathe air and feed their babies milk.'],
['What do whales breathe through?','A blowhole','Gills','Only their mouth','Their tail','The spout you see is warm breath hitting the cold air.'],
['Which sea creature is see-through and can sting?','Jellyfish','Crab','Seahorse','Turtle','Jellyfish have no bones and no brain.'],
['In which sea animal does the dad carry the babies?','Seahorse','Shark','Dolphin','Octopus','The male seahorse has a pouch for the eggs.'],
['Which tiny dolphin lives only around New Zealand?','Hector&#8217;s dolphin','Bottlenose dolphin','Orca','Dusky dolphin','The even rarer Māui dolphin is a kind of Hector&#8217;s dolphin.'],
['What is another name for an orca?','Killer whale','Blue whale','Sperm whale','Humpback whale','Orcas are really the biggest kind of dolphin.'],
['What makes the ocean tides go in and out?','The Moon&#8217;s pull','The wind','Whales swimming','Boats','The Moon&#8217;s gravity pulls on the sea.'],
['What are coral reefs made by?','Tiny animals','Rocks only','Seaweed','Sharks','Corals are tiny animals that build hard skeletons.'],
['What is a better name for a starfish?','A sea star','A sea fish','A sky fish','A sea moon','They aren&#8217;t fish at all.'],
['Why is the sea salty?','Salt washed from rocks over a very long time','Fish cry','People add it','Seaweed makes it','Rivers carry tiny bits of salt from rocks into the sea.'],
['What is the largest ocean?','The Pacific Ocean','The Atlantic Ocean','The Indian Ocean','The Arctic Ocean','It covers about a third of the Earth.']
]}
],
/* Open Trivia DB categories for topics with no pack of their own
   (only kid-friendly ones; questions are easy and are checked against a
   list of words that aren't kid-friendly before they are shown). */
otdb:[
{o:9,t:'General knowledge',k:'general knowledge anything everything random mixed'},
{o:10,t:'Books',k:'books book reading stories authors'},
{o:15,t:'Video games',k:'video games gaming games minecraft mario nintendo'},
{o:16,t:'Board games',k:'board games chess monopoly cards'},
{o:18,t:'Computers',k:'computers computer coding technology tech internet'},
{o:19,t:'Maths trivia',k:'maths math numbers'},
{o:20,t:'Myths and legends',k:'myths mythology legends gods greek'},
{o:25,t:'Art',k:'art painting artists drawing'},
{o:28,t:'Cars and vehicles',k:'cars car vehicles trucks planes trains transport'},
{o:29,t:'Comics',k:'comics superheroes superhero marvel batman'},
{o:30,t:'Gadgets',k:'gadgets phones inventions'}
],
reading:[
{t:'Pip the kea',p:'Pip the kea lived high in the mountains of the South Island. Every morning she flew down to the car park to watch the visitors. One cold morning, Pip saw a shiny red backpack left on a bench. She hopped over, pulled the zip open with her curved beak and found a bag of crackers. Just as she grabbed one, a ranger walked past and laughed. &#8220;Pip,&#8221; he said, &#8220;crackers aren&#8217;t good for you. Go and find some berries!&#8221; Pip dropped the cracker and flew off to a bush covered in bright berries.',q:[
['Where did Pip live?','In the mountains of the South Island','By the sea','In a city','In a zoo','The first sentence says she lived high in the mountains of the South Island.'],
['What colour was the backpack?','Red','Blue','Green','Yellow','It was a shiny red backpack.'],
['How did Pip open the zip?','With her beak','With her feet','With her wings','With a stick','She pulled the zip open with her curved beak.'],
['Why did the ranger tell Pip to find berries?','Crackers aren&#8217;t good for her','He wanted the crackers','Berries are shiny','It was lunchtime','He said crackers aren&#8217;t good for you.'],
['What kind of bird is Pip?','A kea','A kiwi','A tūī','A seagull','The story starts &#8220;Pip the kea&#8221;.']]},
{t:'The rainy day fort',p:'It rained all Saturday, so Mia and her brother Leo built a fort in the lounge. They used four chairs, two blankets and every cushion they could find. Leo brought a torch, and Mia brought a book about sharks. Inside the fort it was dark and cosy. They read about a shark that can live for hundreds of years. When Dad called them for lunch, they asked if they could eat inside the fort. Dad said yes, as long as they didn&#8217;t spill any soup.',q:[
['Why did Mia and Leo build a fort inside?','It was raining','It was too hot','It was a birthday','School was closed','It rained all Saturday, so they stayed in.'],
['How many chairs did they use?','Four','Two','Six','Three','They used four chairs and two blankets.'],
['What was Mia&#8217;s book about?','Sharks','Dinosaurs','Space','Horses','Mia brought a book about sharks.'],
['What did Leo bring?','A torch','A book','A ball','A camera','Leo brought a torch, because the fort was dark.'],
['What did Dad say about eating lunch in the fort?','Yes, if they didn&#8217;t spill','No, never','Only on Sunday','Only if they tidied first','Dad said yes, as long as they didn&#8217;t spill any soup.']]},
{t:'The kūmara garden',p:'In spring, Grandma showed Ari how to plant kūmara. First they made little mounds of soil in a sunny spot. Then they pushed a sprout into each mound and watered them gently. &#8220;Kūmara like warm weather,&#8221; said Grandma, &#8220;so we plant them after the last frost.&#8221; All summer Ari pulled out weeds and watched the leafy vines spread across the garden. In autumn they dug carefully with their hands and found purple-skinned kūmara hiding under the soil. That night they roasted them for dinner.',q:[
['When did they plant the kūmara?','In spring','In winter','In autumn','In summer','The first words are &#8220;In spring&#8221;.'],
['Why did they wait until after the last frost?','Kūmara like warm weather','Frost makes kūmara purple','Grandma was busy','The soil is softer in winter','Grandma said kūmara like warm weather.'],
['What did Ari do all summer?','Pulled out weeds','Went swimming','Planted more kūmara','Picked apples','All summer Ari pulled out weeds.'],
['What colour was the kūmara skin?','Purple','Orange','Green','White','They found purple-skinned kūmara.'],
['What did they do with the kūmara?','Roasted them for dinner','Sold them','Planted them again','Gave them to the birds','That night they roasted them for dinner.']]}
],
words:{
/* spelling: [right, wrong, wrong, wrong]; level 1 to 4 */
spell:[
[1,'friend','freind','frend','frennd'],[1,'because','becuase','becos','beacause'],[1,'said','sed','siad','sayd'],[1,'they','thay','tey','thei'],
[1,'people','peple','peopel','pepole'],[1,'school','skool','shcool','scool'],[1,'house','hous','howse','huose'],[1,'again','agen','agian','agane'],
[1,'could','cood','coud','culd'],[1,'was','wos','waz','wuz'],
[2,'beautiful','beutiful','beautifull','beatiful'],[2,'different','diffrent','diferent','differant'],[2,'believe','beleive','belive','beleave'],
[2,'library','libary','liberry','librery'],[2,'tomorrow','tommorow','tomorow','tommorrow'],[2,'Wednesday','Wensday','Wednsday','Wedensday'],
[2,'colour','colur','coulor','collour'],[2,'favourite','favourit','favoruite','faverite'],
[3,'separate','seperate','separete','seprate'],[3,'necessary','neccessary','necesary','neccesary'],[3,'February','Febuary','Feburary','Februry'],
[3,'receive','recieve','receeve','resieve'],[3,'definitely','definately','definitly','defenitely'],[3,'surprise','suprise','surprice','serprise'],
[3,'knowledge','knowlege','nowledge','knowlage'],
[4,'rhythm','rythm','rhythem','rhthym'],[4,'restaurant','restraunt','resturant','restaurent'],[4,'embarrass','embarass','embaress','embarras'],
[4,'environment','enviroment','envirnoment','environmant'],[4,'government','goverment','govenment','governmant'],[4,'accommodation','accomodation','acommodation','accommadation']
],
/* word meanings: [level, word, meaning, wrong, wrong, wrong] */
mean:[
[1,'enormous','very big','very small','very fast','very old'],[1,'tiny','very small','very big','very loud','very wet'],
[1,'furious','very angry','very happy','very sleepy','very hungry'],[1,'exhausted','very tired','very excited','very clean','very rich'],
[1,'delicious','tastes very good','smells bad','looks scary','feels soft'],[1,'hilarious','very funny','very sad','very boring','very quiet'],
[2,'ancient','very old','brand new','very loud','very wet'],[2,'cautious','careful','careless','noisy','speedy'],
[2,'generous','happy to share','greedy','grumpy','forgetful'],[2,'fragile','easily broken','very strong','very heavy','very sticky'],
[2,'vanish','disappear suddenly','shout loudly','jump high','grow slowly'],[2,'curious','wanting to know things','bored','afraid','sleepy'],
[3,'transparent','you can see through it','very shiny','very dark','very bumpy'],[3,'nocturnal','awake at night','lives in water','eats only plants','lives in trees'],
[3,'timid','shy and easily scared','loud and bold','very tall','very fast'],[3,'reluctant','not wanting to do something','very keen','very late','very early'],
[3,'predict','say what will happen','forget','repair','whisper'],[3,'ascend','go up','go down','go around','go home'],
[4,'abundant','more than enough','not enough','very expensive','very rare'],[4,'persuade','get someone to agree','tell a secret','make a mistake','run away'],
[4,'obstacle','something in the way','a kind of race','a tall building','a big prize'],[4,'compassion','caring about others&#8217; troubles','being proud','being bored','being in a hurry']
],
/* opposites: pairs */
opp:[['hot','cold'],['big','small'],['fast','slow'],['happy','sad'],['open','closed'],['full','empty'],['early','late'],['young','old'],['wet','dry'],
['loud','quiet'],['push','pull'],['before','after'],['rough','smooth'],['ancient','modern'],['always','never'],['arrive','leave'],['inside','outside'],
['borrow','lend'],['top','bottom'],['day','night'],['win','lose'],['float','sink'],['brave','scared'],['shallow','deep'],['huge','tiny']],
/* plurals: [one, right, wrong, wrong, wrong] */
plural:[['child','children','childs','childes','childrens'],['mouse','mice','mouses','meese','mices'],['tooth','teeth','tooths','teeths','toothes'],
['foot','feet','foots','feets','footes'],['sheep','sheep','sheeps','shoop','sheepes'],['baby','babies','babys','babyes','babbies'],
['knife','knives','knifes','knifs','knivs'],['box','boxes','boxs','boxies','boxen'],['goose','geese','gooses','geeses','goosies'],
['leaf','leaves','leafs','leafes','leeves'],['potato','potatoes','potatos','potatoe','potatoz'],['woman','women','womans','womens','womanes'],
['wolf','wolves','wolfs','wolfes','wolvs'],['person','people','peoples','persones','personies']],
/* sound-alike words: [sentence with ___, right, wrong(s)...] */
homo:[
['___ going to the beach today.','They&#8217;re','There','Their'],['Put the bag over ___.','there','their','they&#8217;re'],['The kids packed ___ lunches.','their','there','they&#8217;re'],
['I want ___ go to the park.','to','too','two'],['I have ___ dogs.','two','to','too'],['That pizza is ___ hot to eat.','too','to','two'],
['___ are my jandals?','Where','Wear','Were'],['I will ___ my new hat.','wear','where','were'],['We ___ late for school.','were','where','wear'],
['The dog wagged ___ tail.','its','it&#8217;s'],['___ raining again.','It&#8217;s','Its'],['Can you ___ the birds singing?','hear','here'],
['Come over ___!','here','hear'],['I ___ the whole sandwich.','ate','eight'],['The wind ___ my hat away.','blew','blue'],
['I ___ the answer!','knew','new'],['I got a ___ bike.','new','knew'],['Is that ___ ball?','your','you&#8217;re'],['___ my best friend.','You&#8217;re','Your']]
},
/* te reo Māori (taught at school in Aotearoa). [English, te reo] */
reo:{
colours:[['red','whero'],['green','kākāriki'],['yellow','kōwhai'],['blue','kahurangi'],['white','mā'],['black','pango'],['orange','karaka'],['pink','māwhero'],['brown','parauri'],['purple','waiporoporo'],['grey','kiwikiwi']],
greet:[['Hello (be well)','Kia ora'],['Good morning','Mōrena'],['Good night','Pō mārie'],['See you again','Ka kite anō'],['Goodbye, to someone leaving','Haere rā'],['Goodbye, to someone staying','E noho rā'],['Hello, to one person','Tēnā koe'],['Hello, to three or more people','Tēnā koutou'],['How are you?','Kei te pēhea koe?'],['Good, great','Ka pai']],
body:[['head','upoko'],['hand or arm','ringa'],['leg or foot','waewae'],['face','kanohi'],['ear','taringa'],['nose','ihu'],['mouth','waha'],['hair','makawe'],['teeth','niho'],['tummy','puku']],
words:[['family','whānau'],['food','kai'],['water','wai'],['house','whare'],['school','kura'],['sea','moana'],['mountain','maunga'],['river','awa'],['sun or day','rā'],['moon','marama'],['love','aroha'],['children','tamariki'],['dog','kurī'],['cat','ngeru']],
nums:['','tahi','rua','toru','whā','rima','ono','whitu','waru','iwa','tekau']
}
};
