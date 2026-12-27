/* =====================================================================
   GET MOVING: the moves and routines behind move.html.

   WHERE THE MOVES COME FROM (all read 28 December 2026)
     NHS   National Health Service, UK: How to warm up before exercising;
           Strength exercises; Balance exercises; Flexibility exercises;
           How to stretch after exercising
     CSP   Chartered Society of Physiotherapy, UK: easy exercises for
           people who work at a desk
     BHF   British Heart Foundation: 10-minute workout; Stretching exercises
     CCC   Christchurch City Council, Tumbletimes at home: Animal antics
     OURS  our own playful version of a move from one of those
   Safety and how much to do: ACC (home workouts), Health New Zealand
   (Sit less, move more, sleep well; Eating and Activity Guidelines).
   The words are ours. The easier and harder versions come from the same
   pages where they give one; the rest are smaller, slower or steadier
   forms of the same move.

   EVERY MOVE IS DONE STANDING OR ON A CHAIR, so everyone can see the
   screen and nobody has to lie on a kitchen floor.

   A MOVE
     n      its name
     src    where it's from
     kind   'warm', 'puff', 'strong', 'steady' or 'stretch'
     how    two or three short lines
     easy   an easier way          ez  its own drawing (frames), if it differs
     more   a bit more of a challenge ('' for none)
     sides  1 if it's done on one side, then the other
     hold   1 for a stretch you hold still
     jump   1 if both feet leave the floor (the "no jumping" setting swaps
            in the easier way)
     v      's' seen from the side, facing right, or 'f' from the front
     prop   'wall', 'bench', 'chair' or '' ; hold2 'bottle' in both hands
     st     which pose to show in still pictures (0 if left out)
     top    1 draws the left arm in front of the body
     under  1 draws the right arm behind the head
     a      which foot stays put: 'l', 'r', 'toe' or 'hip' (the body stays)
     f      the drawing: [[milliseconds to get here, pose], ...], looping
   A POSE is a few angles in degrees. 0 hangs straight down, plus is
   towards the right of the picture. Anything left out stands still.
     t torso lean   h head tilt   ht head turn (-1 to 1)
     al ar arms [upper, lower]    ll lr legs [thigh, shin]
     fl fr feet (from the side: 90 flat, less is up on the toes, more is
           toes up; left out, a foot follows its leg)
     hl hr a hand's place [x, y] (the arm bends to reach it)
     ax (on the move) shifts where the feet stand
     x moves the body sideways    air lifts it off the floor
     sy lifts the shoulders       bl br which way an elbow bends (1 or -1)

   To add a move: copy one, give it a new id, and use the id in a routine.
   To remove: delete this file, move.html, and the Get moving tile lines
   in index.html.
   ===================================================================== */
var MOVES={
/* ------------------------------ WARM UP ------------------------------ */
march:{n:'March on the spot',src:'NHS',kind:'warm',v:'s',a:'hip',
  how:['March on the spot, nice and tall.','Swing your arms with bent elbows and soft fists.'],
  easy:'Take smaller steps, or keep one hand on the bench.',more:'Lift your knees higher, or march forwards and back.',
  f:[[380,{lr:[58,-8],ar:[-32,42],al:[34,98]}],[120,{lr:[58,-8],ar:[-32,42],al:[34,98]}],[380,{ll:[58,-8],al:[-32,42],ar:[34,98]}],[120,{ll:[58,-8],al:[-32,42],ar:[34,98]}]]},
heeldig:{n:'Heel digs',src:'NHS',kind:'warm',v:'s',a:'hip',
  how:['Put one heel out in front with your toes up, then swap.','Keep your standing leg a little bent.'],
  easy:'Go slower and tap the heel down gently.',more:'Add a punch forward with every heel.',
  f:[[300,{ll:[14,-14],lr:[34,30],fr:128,ar:[20,96],al:[-14,70]}],[160,{ll:[14,-14],lr:[34,30],fr:128,ar:[20,96],al:[-14,70]}],[240,{ll:[6,-6],lr:[6,-6],ar:[4,80],al:[4,80]}],[300,{lr:[14,-14],ll:[34,30],fl:128,al:[20,96],ar:[-14,70]}],[160,{lr:[14,-14],ll:[34,30],fl:128,al:[20,96],ar:[-14,70]}],[240,{ll:[6,-6],lr:[6,-6],ar:[4,80],al:[4,80]}]]},
kneelift:{n:'Knee lifts',src:'NHS',kind:'warm',v:'s',a:'hip',
  how:['Lift one knee to touch the opposite hand, then swap.','Stand tall and keep your tummy tight.'],
  easy:'Lift your knee only as high as is comfy.',more:'Slow it right down and hold each knee up for a second.',
  f:[[420,{lr:[84,-4],al:[52,66],ar:[-22,30],ll:[3,-3]}],[180,{lr:[84,-4],al:[52,66],ar:[-22,30],ll:[3,-3]}],[260,{al:[8,50],ar:[8,50]}],[420,{ll:[84,-4],ar:[52,66],al:[-22,30],lr:[3,-3]}],[180,{ll:[84,-4],ar:[52,66],al:[-22,30],lr:[3,-3]}],[260,{al:[8,50],ar:[8,50]}]]},
shroll:{n:'Shoulder rolls',src:'NHS',kind:'warm',v:'f',a:'hip',deco:'roll',
  how:['Roll your shoulders forwards five times, then backwards five times.','Let your arms hang loose.'],
  easy:'Make small circles, or do it sitting down.',more:'March on the spot while you roll.',
  f:[[420,{sy:9,al:[-10,-4],ar:[10,4]}],[420,{sy:3,al:[-16,-8],ar:[16,8]}],[420,{sy:-3,al:[-10,-6],ar:[10,6]}],[420,{sy:1,al:[-5,-2],ar:[5,2]}]]},
kneebend:{n:'Little knee bends',src:'NHS',kind:'warm',v:'s',a:'l',
  how:['Feet as wide as your shoulders, arms out in front.','Bend your knees a little way, then stand up tall.'],
  easy:'Hold the bench and bend just a tiny bit.',more:'Take three slow counts to go down.',
  f:[[750,{t:9,ll:[34,-22],lr:[34,-22],al:[82,84],ar:[86,88]}],[150,{t:9,ll:[34,-22],lr:[34,-22],al:[82,84],ar:[86,88]}],[750,{t:0,al:[82,84],ar:[86,88]}],[200,{t:0,al:[82,84],ar:[86,88]}]]},

/* ------------------------------ PUFF ------------------------------ */
punches:{n:'Punches',src:'BHF',kind:'puff',v:'s',a:'hip',
  how:['Make fists and tuck your elbows in.','Punch the air at shoulder height, one arm then the other.','Breathe out with every punch.'],
  easy:'Punch slowly, or do it sitting down.',more:'Punch faster, and bounce on your toes.',
  f:[[170,{t:4,ll:[16,-14],lr:[-10,-22],ar:[86,90],al:[-8,122]}],[130,{t:4,ll:[16,-14],lr:[-10,-22],ar:[86,90],al:[-8,122]}],[170,{t:2,ll:[16,-14],lr:[-10,-22],al:[86,90],ar:[-8,122]}],[130,{t:2,ll:[16,-14],lr:[-10,-22],al:[86,90],ar:[-8,122]}]]},
highknees:{n:'High knees',src:'BHF',kind:'puff',v:'s',a:'hip',jump:1,
  how:['Jog on the spot and lift your knees up high.','Keep your tummy tight to help you balance.'],
  easy:'March instead, with one foot always on the floor.',more:'Pump your arms and go quicker.',
  ez:[[380,{lr:[70,-8],ar:[-32,42],al:[34,98]}],[120,{lr:[70,-8],ar:[-32,42],al:[34,98]}],[380,{ll:[70,-8],al:[-32,42],ar:[34,98]}],[120,{ll:[70,-8],al:[-32,42],ar:[34,98]}]],
  f:[[190,{lr:[86,-14],ar:[-34,46],al:[36,104],fl:62}],[130,{lr:[50,-30],ll:[14,-20],air:7,ar:[-6,70],al:[8,80]}],[190,{ll:[86,-14],al:[-34,46],ar:[36,104],fr:62}],[130,{ll:[50,-30],lr:[14,-20],air:7,al:[-6,70],ar:[8,80]}]]},
star:{n:'Star jumps',src:'BHF',kind:'puff',v:'f',a:'hip',jump:1,st:3,
  how:['Jump your feet apart and swing your arms up like a star.','Jump back in. Land softly with bent knees.'],
  easy:'Step one foot out at a time instead of jumping.',more:'Jump a little higher and land like a cat.',
  ez:[[420,{ar:[150,158],al:[-150,-158],lr:[26,26],x:-9}],[160,{ar:[150,158],al:[-150,-158],lr:[26,26],x:-9}],[420,{}],[80,{}],[420,{ar:[150,158],al:[-150,-158],ll:[-26,-26],x:9}],[160,{ar:[150,158],al:[-150,-158],ll:[-26,-26],x:9}],[420,{}],[80,{}]],
  f:[[200,{ll:[-18,12],lr:[18,-12],al:[-20,-12],ar:[20,12]}],[220,{ll:[-20,-20],lr:[20,20],al:[-105,-112],ar:[105,112],air:13}],[190,{ll:[-28,-12],lr:[28,12],al:[-152,-162],ar:[152,162]}],[160,{ll:[-32,-8],lr:[32,8],al:[-152,-162],ar:[152,162]}],[220,{ll:[-12,-12],lr:[12,12],al:[-100,-104],ar:[100,104],air:13}],[190,{}],[80,{}]]},
squat:{n:'Squats',src:'BHF and NHS',kind:'puff',v:'s',a:'l',
  how:['Feet a bit wider than your shoulders, back straight.','Sit back as if there were a chair, then stand up.','Breathe in going down and out coming up.'],
  easy:'Hold the bench and go only a little way down.',more:'Go slowly, and pause at the bottom.',
  f:[[900,{t:28,ll:[72,-28],lr:[72,-28],al:[74,78],ar:[78,82]}],[180,{t:28,ll:[72,-28],lr:[72,-28],al:[74,78],ar:[78,82]}],[850,{al:[10,24],ar:[14,28]}],[220,{al:[10,24],ar:[14,28]}]]},

/* ------------------------------ STRONG ------------------------------ */
sitstand:{n:'Sit and stand',src:'NHS',kind:'strong',v:'s',a:'l',prop:'chair',
  how:['Use a solid chair with no wheels, and sit near the front.','Lean forward a little and stand up with your legs.','Sit back down slowly. Slow is what makes you strong.'],
  easy:'Use your hands to help you up.',more:'Take four counts to sit down.',
  f:[[700,{t:8,ll:[86,-4],lr:[86,-4],al:[36,70],ar:[40,74]}],[250,{t:8,ll:[86,-4],lr:[86,-4],al:[36,70],ar:[40,74]}],[500,{t:36,ll:[82,-14],lr:[82,-14],al:[44,74],ar:[48,78]}],[800,{al:[4,14],ar:[8,18]}],[350,{al:[4,14],ar:[8,18]}],[700,{t:34,ll:[66,-20],lr:[66,-20],al:[44,74],ar:[48,78]}]]},
wallpress:{n:'Wall press-ups',src:'NHS and CSP',kind:'strong',v:'s',a:'toe',ax:4,prop:'wall',
  how:['Hands flat on a wall at shoulder height, an arm\u2019s length away.','Bend your elbows to bring your chest to the wall, then push back.','Keep your body straight, like a plank.'],
  easy:'Stand closer to the wall.',more:'Take your feet further back.',
  f:[[900,{t:22,ll:[-22,-22],lr:[-22,-22],fl:76,fr:76,hl:[228,104],hr:[228,100],bl:1,br:1}],[200,{t:22,ll:[-22,-22],lr:[-22,-22],fl:76,fr:76,hl:[228,104],hr:[228,100],bl:1,br:1}],[850,{t:9,ll:[-9,-9],lr:[-9,-9],hl:[228,104],hr:[228,100],bl:1,br:1}],[200,{t:9,ll:[-9,-9],lr:[-9,-9],hl:[228,104],hr:[228,100],bl:1,br:1}]]},
calfraise:{n:'Heel raises',src:'NHS',kind:'strong',v:'s',a:'toe',ax:6,prop:'bench',
  how:['Rest your hands on the bench.','Rise up onto your toes, then lower your heels slowly.'],
  easy:'Lift your heels only a little.',more:'Let go of the bench.',
  f:[[700,{fl:42,fr:42,hl:[182,140],hr:[184,140],bl:1,br:1}],[300,{fl:42,fr:42,hl:[182,140],hr:[184,140],bl:1,br:1}],[900,{hl:[182,140],hr:[184,140],bl:1,br:1}],[250,{hl:[182,140],hr:[184,140],bl:1,br:1}]]},
sideleg:{n:'Side leg lifts',src:'NHS',kind:'strong',v:'f',a:'l',sides:1,prop:'benchl',
  how:['Hold the bench and stand tall.','Lift one leg out to the side, then lower it slowly.','Try not to lean.'],
  easy:'Lift your foot just off the floor.',more:'Pause for two counts at the top.',
  f:[[800,{lr:[36,36],hl:[92,138],bl:-1,ar:[12,26]}],[250,{lr:[36,36],hl:[92,138],bl:-1,ar:[12,26]}],[850,{lr:[4,4],hl:[92,138],bl:-1,ar:[12,26]}],[200,{lr:[4,4],hl:[92,138],bl:-1,ar:[12,26]}]]},
backleg:{n:'Leg reach back',src:'NHS',kind:'strong',v:'s',a:'l',ax:6,sides:1,prop:'bench',
  how:['Hold the bench and stand tall.','Reach one straight leg out behind you, and hold.','Keep your back straight. You\u2019ll feel it in your bottom.'],
  easy:'Keep your toes on the floor as you reach back.',more:'Hold it for five counts each time.',
  f:[[800,{t:5,lr:[-32,-32],fr:62,hl:[182,140],hr:[184,140],bl:1,br:1}],[900,{t:5,lr:[-32,-32],fr:62,hl:[182,140],hr:[184,140],bl:1,br:1}],[800,{t:2,hl:[182,140],hr:[184,140],bl:1,br:1}],[250,{t:2,hl:[182,140],hr:[184,140],bl:1,br:1}]]},
curls:{n:'Bottle curls',src:'NHS',kind:'strong',v:'s',a:'hip',hold2:'bottle',
  how:['Hold a small bottle of water in each hand.','Bend your arms to bring the bottles up to your shoulders.','Lower them slowly.'],
  easy:'Do it with empty hands, or sit down.',more:'Fill the bottles right up and go slower.',
  f:[[800,{al:[4,142],ar:[8,146]}],[200,{al:[4,142],ar:[8,146]}],[1000,{al:[0,8],ar:[4,12]}],[200,{al:[0,8],ar:[4,12]}]]},

/* ------------------------------ STEADY ------------------------------ */
sidewalk:{n:'Side steps',src:'NHS',kind:'steady',v:'f',a:'hip',
  how:['Knees a little bent. Step sideways, then bring your feet together.','Go slowly, a few steps one way, then back.'],
  easy:'Take small steps next to the bench.',more:'Bend your knees more and stay low.',
  f:[[380,{x:-32,lr:[20,20],ll:[-4,-4]}],[380,{x:-8,ll:[-3,-3],lr:[3,3]}],[380,{x:8,lr:[20,20],ll:[-4,-4]}],[380,{x:32,ll:[-3,-3],lr:[3,3]}],[250,{x:32,ll:[-3,-3],lr:[3,3]}],[380,{x:8,ll:[-20,-20],lr:[4,4]}],[380,{x:-8,ll:[-3,-3],lr:[3,3]}],[380,{x:-32,ll:[-20,-20],lr:[4,4]}],[380,{x:-40,ll:[-3,-3],lr:[3,3]}],[250,{x:-40,ll:[-3,-3],lr:[3,3]}]]},
heeltoe:{n:'Tightrope walk',src:'NHS',kind:'steady',v:'s',a:'hip',deco:'rope',
  how:['Put your heel right in front of your other toes.','Take slow steps in a line, looking straight ahead.','No room? Turn round after a few steps.'],
  easy:'Keep your fingertips on the wall or bench.',more:'Fold your arms, or walk backwards along the line.',
  f:[[600,{lr:[8,6],ll:[-7,-9],al:[-40,-44],ar:[40,48]}],[260,{lr:[8,6],ll:[-7,-9],al:[-40,-44],ar:[40,48]}],[420,{lr:[0,-2],ll:[26,-22],al:[-20,-20],ar:[20,24]}],[600,{ll:[8,6],lr:[-7,-9],ar:[-40,-44],al:[40,48]}],[260,{ll:[8,6],lr:[-7,-9],ar:[-40,-44],al:[40,48]}],[420,{ll:[0,-2],lr:[26,-22],ar:[-20,-20],al:[20,24]}]]},
oneleg:{n:'One-leg stand',src:'NHS',kind:'steady',v:'s',a:'l',ax:26,sides:1,prop:'wall',
  how:['Face a wall with your fingertips on it.','Lift one foot and hold for 5 to 10 seconds. Rest, then go again.','Keep your hips level and your standing knee soft.'],
  easy:'Keep your toes on the floor and lift only your heel.',more:'Take your hands off the wall, or hum a song.',
  f:[[700,{t:1,ll:[3,-3],lr:[42,-34],hl:[228,106],hr:[228,102],bl:1,br:1}],[2600,{t:3,ll:[4,-4],lr:[44,-32],hl:[228,106],hr:[228,102],bl:1,br:1}],[700,{hl:[228,106],hr:[228,102],bl:1,br:1}],[500,{hl:[228,106],hr:[228,102],bl:1,br:1}]]},

/* ------------------------------ STRETCH ------------------------------ */
calf:{n:'Calf stretch',src:'NHS and BHF',kind:'stretch',v:'s',a:'l',ax:36,sides:1,hold:1,prop:'wall',
  how:['Hands on the wall. Step one leg straight back.','Bend the front knee and press the back heel down.','You\u2019ll feel it in the lower part of your back leg.'],
  easy:'Step back a little less.',more:'Step back a little further.',
  f:[[1600,{t:10,ll:[36,-10],lr:[-26,-26],fr:90,hl:[228,112],hr:[228,108],bl:1,br:1}],[1600,{t:13,ll:[40,-7],lr:[-27,-27],fr:90,hl:[228,112],hr:[228,108],bl:1,br:1}]]},
ham:{n:'Back of the leg stretch',src:'BHF',kind:'stretch',v:'s',a:'l',sides:1,hold:1,
  how:['One leg straight out in front, heel down, toes up.','Bend the other knee and sit back, hands on your bent leg.','Keep your back long. Don\u2019t bounce.'],
  easy:'Hold the bench and lean less.',more:'Lift your toes a little higher.',
  f:[[1600,{t:34,ll:[22,-34],lr:[29,29],fr:132,hl:[170,168],hr:[172,166],bl:-1,br:-1}],[1600,{t:38,ll:[24,-34],lr:[30,30],fr:134,hl:[170,168],hr:[172,166],bl:-1,br:-1}]]},
thigh:{n:'Front of the leg stretch',src:'CSP and BHF',kind:'stretch',v:'s',a:'l',ax:6,sides:1,hold:1,prop:'bench',
  how:['Hold the bench with one hand.','Bring your heel up behind you and hold your foot.','Keep your knees close together.'],
  easy:'Hold your trouser leg, or rest your foot on a chair behind you.',more:'Stand taller and tuck your tail under.',
  f:[[1600,{t:2,ll:[2,-2],lr:[-3,-160],fr:-100,hl:[182,140],hr:'foot',bl:1,br:-1}],[1600,{t:0,ll:[2,-2],lr:[-5,-166],fr:-104,hl:[182,140],hr:'foot',bl:1,br:-1}]]},
chest:{n:'Open your chest',src:'CSP',kind:'stretch',v:'f',a:'hip',hold:1,
  how:['Sit or stand tall with your thumbs up.','Open your arms wide until you feel your chest stretch.','Shoulders down, shoulder blades gently together.'],
  easy:'Keep your elbows bent and your arms lower.',more:'Take a slow, deep breath in as you open.',
  f:[[1600,{al:[-76,-82],ar:[76,82]}],[1600,{al:[-84,-92],ar:[84,92]}]]},
shoulder:{n:'Arm across',src:'BHF',kind:'stretch',v:'f',a:'hip',top:1,sides:1,hold:1,
  how:['Bring one arm across your body.','Use your other hand, just above the elbow, to pull it in gently.','Keep your shoulders down.'],
  easy:'Pull less, or hold your arm lower.',more:'Turn your head to look over the stretching shoulder.',
  f:[[1600,{ar:[-74,-78],hl:'elbow',bl:-1}],[1600,{ar:[-79,-84],hl:'elbow',bl:-1}]]},
triceps:{n:'Reach behind your head',src:'BHF',kind:'stretch',v:'f',a:'hip',under:1,sides:1,hold:1,
  how:['Bend one arm behind your head, hand down your back.','Gently ease the elbow back with your other hand.','Never force it.'],
  easy:'Just reach your hand to the back of your neck.',more:'Reach a little further down your back.',
  f:[[1600,{ar:[164,-24],hl:'elbow',bl:-1}],[1600,{ar:[170,-20],hl:'elbow',bl:-1}]]},
sidebend:{n:'Side bend',src:'NHS',kind:'stretch',v:'f',a:'hip',sides:1,
  how:['Feet hip-width apart, arms by your sides.','Slide one hand down your leg, hold for two counts, then stand up.','You\u2019ll feel it down the other side.'],
  easy:'Slide only a little way down.',more:'Reach the other arm up over your head.',
  f:[[900,{t:-20,h:-8,ll:[-7,-7],lr:[7,7],al:[-6,-4],ar:[4,2]}],[1200,{t:-20,h:-8,ll:[-7,-7],lr:[7,7],al:[-6,-4],ar:[4,2]}],[900,{ll:[-7,-7],lr:[7,7]}],[350,{ll:[-7,-7],lr:[7,7]}]]},
neckturn:{n:'Look over your shoulder',src:'NHS',kind:'stretch',v:'f',a:'hip',
  how:['Shoulders loose. Slowly turn your head to one side.','Hold for five counts, come back to the middle, then swap.','Go only as far as is comfy.'],
  easy:'Turn just a little.',more:'Breathe out slowly as you turn.',
  f:[[900,{ht:1}],[2200,{ht:1}],[800,{ht:0}],[300,{ht:0}],[900,{ht:-1}],[2200,{ht:-1}],[800,{ht:0}],[300,{ht:0}]]},
necktilt:{n:'Ear to shoulder',src:'NHS',kind:'stretch',v:'f',a:'hip',top:1,sides:1,
  how:['Hold one shoulder down with your other hand.','Slowly tip your head away from it, and hold for five counts.','Come back up slowly.'],
  easy:'Tip just a little.',more:'Breathe out slowly as you tip.',
  f:[[900,{h:-22,al:[-8,-4],ar:[8,4],hl:'shoulder',bl:-1}],[2400,{h:-22,ar:[8,4],hl:'shoulder',bl:-1}],[900,{ar:[8,4],hl:'shoulder',bl:-1}],[350,{ar:[8,4],hl:'shoulder',bl:-1}]]},

/* ------------------------------ ANIMALS ------------------------------ */
elephant:{n:'Elephant stomp',src:'OURS, from the NHS march',kind:'warm',v:'s',a:'hip',
  how:['Lean forward and swing one arm like a trunk.','Stomp slowly. Big feet, soft landings.'],
  easy:'Stand up straighter and stomp smaller.',more:'Trumpet! Then lift your knees higher.',
  f:[[480,{t:30,lr:[62,-6],al:[52,30],ar:[-20,-24]}],[160,{t:30,lr:[62,-6],al:[56,34],ar:[-20,-24]}],[480,{t:30,ll:[62,-6],al:[4,-18],ar:[-20,-24]}],[160,{t:30,ll:[62,-6],al:[0,-22],ar:[-20,-24]}]]},
bunny:{n:'Bunny hops',src:'CCC',kind:'puff',v:'s',a:'hip',jump:1,
  how:['Hands up for ears.','Bend your knees, hop with both feet, and bend them again when you land.'],
  easy:'Do small bounces, or bob up and down without hopping.',more:'Hop side to side, or do three little hops and one big one.',
  ez:[[450,{t:14,ll:[42,-28],lr:[42,-28],al:[150,176],ar:[158,184]}],[450,{al:[150,176],ar:[158,184]}],[150,{al:[150,176],ar:[158,184]}]],
  f:[[330,{t:18,ll:[50,-32],lr:[50,-32],al:[150,176],ar:[158,184]}],[230,{ll:[6,-10],lr:[6,-10],air:18,fl:52,fr:52,al:[150,176],ar:[158,184]}],[210,{t:16,ll:[46,-30],lr:[46,-30],al:[150,176],ar:[158,184]}],[330,{al:[150,176],ar:[158,184]}],[160,{al:[150,176],ar:[158,184]}]]},
flamingo:{n:'Flamingo stand',src:'OURS, from the NHS one-leg stand',kind:'steady',v:'s',a:'l',sides:1,
  how:['Tuck one foot up and stand like a flamingo.','Pick a spot on the wall to look at.','Wobbled? Put your foot down and go again.'],
  easy:'Keep a hand on the bench.',more:'Flap your wings slowly.',
  f:[[700,{t:3,ll:[2,-2],lr:[34,-74],al:[-58,-50],ar:[58,66]}],[1100,{t:0,ll:[3,-3],lr:[34,-74],al:[-66,-60],ar:[66,76]}],[1100,{t:4,ll:[2,-2],lr:[34,-74],al:[-54,-46],ar:[54,62]}]]},
meerkat:{n:'Meerkat lookout',src:'OURS, from NHS heel raises',kind:'strong',v:'f',a:'toe',
  how:['Rise up onto your toes, as tall as you can.','Look left, look right, then sink down slowly.'],
  easy:'Hold the bench.',more:'Stay up while you count to five.',
  f:[[650,{fl:-20,fr:20,al:[-16,-118],ar:[16,118]}],[500,{fl:-20,fr:20,al:[-16,-118],ar:[16,118],ht:-1}],[350,{fl:-20,fr:20,al:[-16,-118],ar:[16,118],ht:-1}],[600,{fl:-20,fr:20,al:[-16,-118],ar:[16,118],ht:1}],[350,{fl:-20,fr:20,al:[-16,-118],ar:[16,118],ht:1}],[700,{al:[-16,-118],ar:[16,118]}],[300,{al:[-16,-118],ar:[16,118]}]]},
crab:{n:'Crab steps',src:'OURS, from NHS sideways walking',kind:'steady',v:'f',a:'hip',
  how:['Bend your knees and lift your pincers.','Step sideways, feet apart, then together. Snap snap!'],
  easy:'Stand up taller and take small steps.',more:'Stay low the whole time.',
  f:[[360,{x:-30,ll:[-30,4],lr:[40,8],al:[-74,-160],ar:[74,160]}],[360,{x:-6,ll:[-22,14],lr:[22,-14],al:[-74,-140],ar:[74,140]}],[360,{x:8,ll:[-30,4],lr:[40,8],al:[-74,-160],ar:[74,160]}],[360,{x:30,ll:[-22,14],lr:[22,-14],al:[-74,-140],ar:[74,140]}],[360,{x:8,ll:[-40,-8],lr:[30,-4],al:[-74,-160],ar:[74,160]}],[360,{x:-6,ll:[-22,14],lr:[22,-14],al:[-74,-140],ar:[74,140]}],[360,{x:-30,ll:[-40,-8],lr:[30,-4],al:[-74,-160],ar:[74,160]}]]},
gates:{n:'Farm gates',src:'CCC',kind:'warm',v:'f',a:'hip',
  how:['Open your arms wide to let the sheep out, then close them.','Step your feet wide to let the cows out, then close them.'],
  easy:'Do just the arms.',more:'Have someone call out \u201csheep\u201d or \u201ccows\u201d.',
  f:[[450,{al:[-88,-90],ar:[88,90]}],[250,{al:[-88,-90],ar:[88,90]}],[450,{al:[-24,34],ar:[24,-34]}],[250,{al:[-24,34],ar:[24,-34]}],[400,{ll:[-24,-24],lr:[24,24],al:[-24,34],ar:[24,-34]}],[250,{ll:[-24,-24],lr:[24,24],al:[-24,34],ar:[24,-34]}],[400,{al:[-24,34],ar:[24,-34]}],[200,{al:[-24,34],ar:[24,-34]}]]}
};

/* =====================================================================
   ROUTINES. s, m and l are the short, regular and long lists. 'march*2'
   does march for twice as long. soft:1 means no rests, only time to
   change over.
   ===================================================================== */
var ROUTINES=[
  {id:'warm',n:'Warm up',c:'#e65100',soft:1,d:'Before sport, a run or a big walk with the dog. It wakes up your muscles bit by bit.',
    s:['march*2','heeldig','kneelift','kneebend'],m:['march*4','heeldig*2','kneelift','shroll','kneebend'],l:['march*6','heeldig*2','kneelift*2','shroll*2','kneebend*2']},
  {id:'stretch',n:'Stretch and unwind',c:'#00838f',soft:1,d:'After you\u2019ve been moving, when your muscles are warm. Slow, calm and lovely before bed.',
    s:['march','calf','thigh','shoulder'],m:['march*2','calf','ham','thigh','chest','shoulder','sidebend'],l:['march*2','calf','ham','thigh','chest','shoulder','triceps','sidebend','necktilt','neckturn']},
  {id:'strong',n:'Get strong',c:'#6a1b9a',d:'Legs, arms and middle, with a chair, a wall and the bench. Good on two or three days a week.',
    s:['march','sitstand','wallpress','calfraise'],m:['march*2','sitstand','wallpress','sideleg','calfraise','backleg','curls'],l:['march*2','sitstand','wallpress','sideleg','calfraise','backleg','curls','sitstand','wallpress','sideleg','calfraise','backleg','curls']},
  {id:'puff',n:'Huff and puff',c:'#c2185b',d:'Short bursts that get your heart going, with a breather after each one.',
    s:['march','punches','star','march'],m:['march*2','punches','highknees','star','squat','sidewalk','march'],l:['march*2','punches','highknees','star','squat','sidewalk','punches','highknees','star','squat','march*2']},
  {id:'animals',n:'Animal moves',c:'#2e7d32',soft:1,d:'Stomp, hop and snap your pincers. Made for kids, and funnier with a grown-up.',
    s:['elephant','bunny','flamingo'],m:['elephant','bunny','flamingo','meerkat','crab','gates'],l:['elephant','bunny','flamingo','meerkat','crab','gates','elephant','bunny','flamingo','meerkat','crab','gates']},
  {id:'steady',n:'Steady as',c:'#1565c0',soft:1,d:'Balance practice. Harder than it looks, and useful at every age.',
    s:['sidewalk','heeltoe','oneleg'],m:['march','sidewalk','heeltoe','oneleg','calfraise'],l:['march*2','sidewalk','heeltoe','oneleg','calfraise','sidewalk','heeltoe','oneleg','flamingo']},
  {id:'screen',n:'Screen break',c:'#5d4037',soft:1,d:'For shoulders, necks and backs that have been sitting at a desk or a game.',
    s:['shroll','chest','neckturn'],m:['shroll','chest','neckturn','shoulder','sidebend','sitstand'],l:['shroll','chest','neckturn','shoulder','sidebend','necktilt','sitstand','calf','march*2']},
  {id:'wake',n:'Wake-up shake-up',c:'#a15c00',soft:1,d:'A gentle start while the toast is on.',
    s:['march','shroll','sidebend'],m:['march*2','shroll','sidebend','neckturn','kneebend','calfraise'],l:['march*2','shroll','sidebend','neckturn','kneebend','calfraise','chest','oneleg','march']}
];
