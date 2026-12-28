/* =====================================================================
   WHAT'S NEW: the list behind the What's new page (new.html) and the
   What's new tile on Home.
   To add something: add one line at the END of LIST, with the next number
   (n). Nothing else needs changing. Oldest first; the page shows the
   newest first.
     n     a number that only ever goes up (marks what's been seen)
     day   the day it arrived, 'YYYY-MM-DD' (NZ time)
     kind  'new' (a new game or page), 'better' (a change to a game) or
           'design' (a look or layout tidy-up: these only go on the Patch
           notes log, never in the walk-through or the sign-in offer)
     t     the name
     c     its colour
     i     a small drawing: the inside of a 24 x 24 SVG, drawn in lines
     where where to find it, in words
     go    the page to open with "Take me there" ('' for none)
     what  what it is, in a sentence or two
     how   how to play or use it, a few short steps (new things)
     notes the patch notes, one change to a line (changed things)
     idea  whose idea it was: a family nickname, 'Family' or 'Claude'
     next  a few things that could be added next, to spark ideas
   What has been seen is kept on this screen in 'family-news-seen'.
   To remove: delete this file, new.html, the What's new tile in
   index.html and its script line.
   ===================================================================== */
var News=(function(){
var STAR='<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
    PAW='<circle cx="7" cy="9" r="1.8"/><circle cx="12" cy="6.5" r="1.8"/><circle cx="17" cy="9" r="1.8"/><path d="M8 16c0-2.5 2-4.5 4-4.5s4 2 4 4.5c0 2-2 3-4 3s-4-1-4-3z"/>',
    TICK='<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.5 2.5 5.5-6"/>',
    BOOK='<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v13"/>',
    HOME='<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    CHECK='<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5 5-5.5"/>',
    PEN='<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    SUN='<path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',
    LOCK='<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    PEOPLE='<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5"/>',
    MOON='<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    FORK='<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1-3 4-3 8h3"/>',
    BELL='<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    BANK='<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M2 9h20M12 9v12M12 9c-2-4-6-5-6-2s6 2 6 2zM12 9c2-4 6-5 6-2s-6 2-6 2z"/>',
    CAL='<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    MIC='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    SPEAK='<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    GLOBE='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    BOLT='<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    QUIZ='<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r=".6"/>',
    UP='<path d="M4 18l5-5 4 4 7-8"/><path d="M15 9h5v5"/>',
    BRAIN='<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    BIRD='<path d="M4 14c2 4 7 6 12 4l4-2-2-1c1-3 0-6-3-7-2-1-4 0-5 2L4 14z"/><path d="M18 8.5l2.5 .5-2.3 1.2"/>',
    NOTE='<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    SPARK='<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3"/>';
var LIST=[
 {n:1,day:'2026-12-14',kind:'better',t:'Ted’s walk on the roster',c:'#8d5a2b',i:PAW,where:'Home, then Roster',go:'./#roster',idea:'Dad',
  what:'Ted’s walk has its own row and a tick on the top banner.',
  notes:['Ted’s walk row added to the roster.','A tick for the walk on the top banner.','Ted turns up under his fun names, like Woggly Boy and Teddle Doggle Woggle.','On Emi’s day, that week’s poo person walks Ted.'],
  next:['A paw print trail for every walk this week','A walk streak for Ted','Ted’s favourite walk of the week']},
 {n:2,day:'2026-12-14',kind:'better',t:'Word notes',c:'#ff5a36',i:BOOK,where:'Home, then Roster',go:'./#roster',idea:'Claude, with Reslyking from Eggy',
  what:'Some words on the roster have a dotted line under them. Tap one to see what it means.',
  notes:['Tap a dotted word to see what it means.','Reslyking (Eggy’s word for recycling) is now a family word with its own note.','Family words can be added under Edit.'],
  next:['A family dictionary page with all our own words','Where a word comes from, like Root of the day','A new family word each week']},
 {n:3,day:'2026-12-14',kind:'better',t:'Progress bars',c:'#2e7d32',i:TICK,where:'Home, then Roster',go:'./#roster',idea:'Dad',
  what:'Bars on the roster fill up as chores are ticked.',
  notes:['A bar for today and a bar for the whole week.','Day columns no longer change width as chores are ticked.','Long duty lists scroll with arrow buttons.'],
  next:['A little cheer when the day’s bar fills up','A weekly chore champion','Chore points that add up to treats']},
 {n:4,day:'2026-12-14',kind:'new',t:'The typing box',c:'#1f2a3a',i:PEN,where:'Every box you can type in',go:'',idea:'Dad',
  what:'When you type, a big copy of your words sits at the top of the screen, so the fridge keyboard can’t hide them. PINs are never shown.',
  how:['Tap any box you can type in.','Type on the fridge keyboard.','Read your words in the big box at the top, then tap Done.'],
  next:['Bigger letters for younger readers','A spell check hint','Emoji buttons for quick notes']},
 {n:5,day:'2026-12-15',kind:'new',t:'The Home page',c:'#ff5a36',i:HOME,where:'The first page',go:'./',idea:'Dad',
  what:'Big tiles for everything: Roster, Weather, Whiteboard, Games and more. When nobody has touched the fridge for a while, it rests with a calm screen.',
  how:['Tap a tile to open it.','Tap Home at the top of any page to come back.','When the screen is resting, tap it to wake it.'],
  next:['A shopping list tile','A To-do tile with lists to tick off','A weekly meal plan']},
 {n:6,day:'2026-12-15',kind:'new',t:'Fridge check',c:'#455a64',i:CHECK,where:'Home, at the very bottom',go:'check.html',idea:'Claude',
  what:'Quick tests of what this fridge can do, so we only build things that work on it.',
  how:['Open Fridge check from the bottom of Home.','Tap a test and follow what it says.','Tap Copy the results and send them to Dad.'],
  next:['A test for the fridge’s speakers at full volume','A speed test for animations','A test for how long the screen stays on']},
 {n:7,day:'2026-12-15',kind:'new',t:'Cat and dog games',c:'#ff7043',i:PAW,where:'Games, Cats and dogs',go:'games.html',idea:'Dad (the kids love cats and dogs)',
  what:'Four games: Cat or dog?, Pet pairs, Make a pet and World woofs.',
  how:['Cat or dog?: tap the right answer for each clue.','Pet pairs: turn over two cards at a time and find the matches.','World woofs: hear how dogs say woof around the world.'],
  next:['Spot the difference with two pets','Feed the pet before the timer runs out','A pet show where pets win ribbons']},
 {n:8,day:'2026-12-15',kind:'new',t:'School mornings',c:'#1565c0',i:LOCK,where:'Home, on school days. Set up under Roster, then Edit',go:'./',idea:'Dad',
  what:'On school mornings, the games lock after 5 minutes and the get-ready list and countdown take over.',
  how:['Tick things off the get-ready list on Home.','Watch the countdown to leaving time.','Saying “I know” doesn’t count as ready!'],
  next:['A gold star for being ready early','A packed-lunch checklist','Weather tips for what to wear to school']},
 {n:9,day:'2026-12-15',kind:'new',t:'Colour and create',c:'#00838f',i:PEN,where:'Whiteboard, then the pink Colour in button',go:'colour.html',idea:'Claude',
  what:'Colouring pictures, dot to dots, Finish it (half-drawn pictures to finish) and Pixel art.',
  how:['Pick a colour from the paint pots.','Tap a part of the picture to fill it.','For dot to dot, tap the dots in order.'],
  next:['Ted pictures to colour in','A colouring book you can save and finish later','Pixel art of every family pet']},
 {n:10,day:'2026-12-15',kind:'better',t:'Bring it back',c:'#00838f',i:PEN,where:'Whiteboard, Colour in and Pixel art',go:'board.html',idea:'Dad',
  what:'Wiped something by mistake? Bring it back straight after Clear.',
  notes:['A Bring it back button appears after Clear.','Works on the Whiteboard, Colour in and Pixel art.'],
  next:['An Undo button for the last line','Save a drawing to show on the resting screen','A gallery of family drawings']},
 {n:11,day:'2026-12-15',kind:'better',t:'Make a pet',c:'#43a047',i:PAW,where:'Games, Make a pet',go:'games.html#makepet',idea:'Dad and Emi',
  what:'Make a pet now has names and three ways to build it.',
  notes:['Give your pet its own name (Dad).','Draw it, describe it, or answer one question at a time (Emi).','Pets can be saved to the Pet pen.'],
  next:['Mix two pets into one','A pet ID card','Chores that earn your pet treats']},
 {n:12,day:'2026-12-15',kind:'new',t:'Pet pen',c:'#8d6e63',i:PAW,where:'Games, Pet pen',go:'games.html#pen',idea:'Dad',
  what:'Saved pets wander around their pen, meowing and woofing.',
  how:['Save a pet from Make a pet.','Open the Pet pen to see it wander.','Start a play date and watch the pets like a TV show.'],
  next:['Pets that get sleepy at night','A pet of the week','Pets that wear hats for birthdays']},
 {n:13,day:'2026-12-15',kind:'new',t:'Who’s here',c:'#6a1b9a',i:PEOPLE,where:'Home, tap your name',go:'./',idea:'Dad',
  what:'Each of us has a name and a PIN, so pets, pictures and scores stay our own. Guests can play too.',
  how:['Tap your name on Home.','Type your PIN.','Open My stuff to pick your colour.'],
  next:['Your own picture beside your name','A hello message just for you','Your favourite game on your profile']},
 {n:14,day:'2026-12-15',kind:'new',t:'My day',c:'#6a1b9a',i:SUN,where:'Home, your name, My stuff, My day',go:'./',idea:'Dad',
  what:'A fun forecast and a little story about your day, made from your chores and the day’s word.',
  how:['Sign in with your name and PIN.','Tap My stuff, then My day.','Read your forecast and story.'],
  next:['A lucky colour of the day','A tiny challenge for the day','A My week story on Sundays']},
 {n:15,day:'2026-12-15',kind:'new',t:'We’re eating',c:'#0277bd',i:FORK,where:'Home, We’re eating',go:'eat.html',idea:'Dad',
  what:'Dinner mode for 10, 20 or 30 minutes, with fish, pets and Dad jokes, and no taps needed.',
  how:['Tap We’re eating on Home.','Pick 10, 20 or 30 minutes.','Eat, chat and enjoy the show.'],
  next:['A table talk question for dinner','Whose turn to clear the table','A dessert countdown']},
 {n:16,day:'2026-12-15',kind:'new',t:'Keep awake',c:'#37474f',i:MOON,where:'Roster, then Edit',go:'./#roster',idea:'Dad',
  what:'Between the hours a grown-up picks, the screen stays awake while the roster is open. Off unless switched on.',
  how:['A grown-up taps Edit on the roster.','Switch on Keep awake.','Pick the From and Until times.'],
  next:['Different hours for weekends','A night-time dim mode']},
 {n:17,day:'2026-12-15',kind:'new',t:'Ted’s walk alarm',c:'#8d5a2b',i:BELL,where:'Roster, then Edit',go:'./#roster',idea:'Dad',
  what:'If Ted’s walk isn’t ticked by walk time, the fridge gives one klaxon, then calls the walker until someone taps I’m on it. Off unless switched on.',
  how:['A grown-up switches it on under Edit.','At walk time, the fridge calls the walker.','Tap I’m on it, then walk Ted!'],
  next:['Ted’s own bark as the alarm','A walk-time weather check','Snooze for rainy days']},
 {n:18,day:'2026-12-15',kind:'new',t:'Backwards talk',c:'#5e35b1',i:MIC,where:'Home, Backwards talk',go:'backwards.html',idea:'Dad',
  what:'Say a word and hear it backwards, then copy the backwards sound and the fridge flips it back. Nothing is saved.',
  how:['A grown-up switches on the microphone under Edit.','Player 1 says a word and hears it backwards.','Player 2 copies the backwards sound, and the fridge flips it back.'],
  next:['Backwards names for everyone','Slow and chipmunk voices','A backwards word of the day']},
 {n:19,day:'2026-12-15',kind:'better',t:'One volume for everything',c:'#5e35b1',i:SPEAK,where:'Home, the volume bar',go:'./',idea:'Dad',
  what:'One volume now covers every game and sound.',
  notes:['One volume bar on Home for every game and sound.','Ted’s walk alarm keeps its own volume.','A Microphone switch under Edit, off unless a grown-up turns it on.'],
  next:['Quiet hours when the fridge stays silent','A mute-for-now button on every page']},
 {n:20,day:'2026-12-15',kind:'new',t:'Geography quest',c:'#00838f',i:GLOBE,where:'Games, Geography quest',go:'geo.html',idea:'Eggy',
  what:'Name the country from its shape, then its capital, then find the capital on the map. It gets harder until you miss one.',
  how:['Look at the country’s shape and pick its name.','Pick its capital city.','Tap where the capital is on the map, and keep your run going.'],
  next:['A family leaderboard','Flags of the world','A New Zealand towns round']},
 {n:21,day:'2026-12-15',kind:'new',t:'Chaos games',c:'#e53935',i:BOLT,where:'Games, Chaos games',go:'chaos.html',idea:'Dad',
  what:'Pat the Woggle and Tap the fish: fast, silly tapping games. Gentle taps only, please!',
  how:['Pick a game.','Tap as fast as you can before the time runs out (gently!).','Beat your best score.'],
  next:['Catch the falling biscuits','Pop the bubbles','A two-player tap race']},
 {n:22,day:'2026-12-15',kind:'better',t:'Dinner noise meter',c:'#0277bd',i:SPEAK,where:'We’re eating, settings',go:'eat.html',idea:'Dad',
  what:'We’re eating can now tell when dinner gets too loud.',
  notes:['A noise meter, off unless switched on.','It only measures loudness, never what anyone says.','A My ears! screen when it gets too loud.','Dad jokes wait for a good moment.'],
  next:['A quiet-dinner trophy','A whisper challenge']},
 {n:23,day:'2026-12-15',kind:'new',t:'Topic trivia and School mode',c:'#8e24aa',i:QUIZ,where:'Games, Topic trivia or School mode',go:'quiz.html?trivia',idea:'Dad, for Emi',
  what:'Pick any topic and answer questions. School mode practises school subjects.',
  how:['Pick a topic or a mode, like Speed, Sudden death, Marathon, Head to head or Daily 10.','Tap your answer, then Lock it in before the timer runs out.','Missed ones go in the Again pile to try later.'],
  next:['A family trivia night with teams','Questions about our own family','A picture round']},
 {n:24,day:'2026-12-15',kind:'new',t:'Skill age',c:'#2e7d32',i:UP,where:'Every game, and the family box at the top of each page',go:'games.html',idea:'Dad',
  what:'Games get harder as you get better. Each player has a “playing like a 9-year-old” level for each game.',
  how:['Sign in with your name and PIN.','Play any game.','A run of right answers makes your skill age go up.'],
  next:['A skill badge collection','A family skill chart']},
 {n:25,day:'2026-12-15',kind:'new',t:'Great Minds',c:'#ef6c00',i:BRAIN,where:'Games, Great Minds',go:'minds.html',idea:'Dad',
  what:'A team guessing game: guess what the family said, and see if great minds really do think alike.',
  how:['Make 2 to 4 teams.','Read the prompt and guess the family’s top answers.','Score points for every answer you find.'],
  next:['Prompts the kids write themselves','A fast-money style quick round','A grown-ups against kids night']},
 {n:26,day:'2026-12-15',kind:'better',t:'More fridge tests',c:'#455a64',i:CHECK,where:'Fridge check, More tests',go:'check.html',idea:'Claude',
  what:'Fridge check has seven more one-tap tests.',
  notes:['New tests: swipes, fingers at once, video clips, a stress test, voices, storage and offline.','Copy the results in one tap.'],
  next:['A test for drawing smooth lines','A test for how loud the speakers go']},
 {n:27,day:'2026-12-15',kind:'new',t:'Bird of the day',c:'#2e7d32',i:BIRD,where:'Home, Bird of the day',go:'bird.html',idea:'Claude',
  what:'A new native bird every day, with its te reo name, fun facts and its real call. Whose call? in Games asks you to name the bird from its song.',
  how:['Tap Bird of the day on Home.','Tap Play the call and watch the bird sing.','In Whose call?, listen and pick who’s singing.'],
  next:['A bird you spotted today button','Bird of the day on the resting screen','A dawn chorus mix']},
 {n:28,day:'2026-12-15',kind:'new',t:'Fridge Talent Night',c:'#c2185b',i:STAR,where:'Games, Fridge Talent Night',go:'talent.html',idea:'Claude',
  what:'Our own talent show. Ted, Fridgey and Kiri the kiwi judge, the family votes with stars, and Ted’s Golden bone sends an act straight to the final.',
  how:['Sign up the acts with a family name or a silly stage name.','Open the curtain and perform before the clock runs out.','The judges score, the family adds stars, and the top acts go to the final.'],
  next:['A Ted act category','A talent trophy that shows on Home','A crowd cheer button']},
 {n:29,day:'2026-12-16',kind:'new',t:'What’s new',c:'#ff6f00',i:SPARK,where:'Home, What’s new',go:'',idea:'Dad',
  what:'This walk-through. Every new game or game change turns up here, and when you sign in the fridge offers the ones you haven’t seen. Look and layout changes go in the Patch notes log.',
  how:['Sign in on Home, then tap Show me (or Skip these).','Tap Next to walk through each new thing.','Tap Take me there to try it, or open the Patch notes log for every change.'],
  next:['Vote for the idea you like best','A card for the idea of the week']},
 {n:30,day:'2026-12-16',kind:'new',t:'Hold that note',c:'#00897b',i:NOTE,where:'Games, Hold that note',go:'note.html',idea:'Dad',
  what:'The fridge plays a note and you sing it back and hold it. A scale shows how close you are and how long you held it.',
  how:['A grown-up switches on the microphone under Edit.','Tap Play the note, then Sing it and hold the note.','Keep your dot in the yellow band until the bar fills up.'],
  next:['Sing a little tune, note by note','A family choir round','Guess the note with no singing']},
 {n:36,day:'2026-12-16',kind:'new',t:'Calendar',c:'#1e6fd9',i:CAL,where:'Home, Calendar',go:'calendar.html',idea:'Dad',
  what:'Our own family calendar, made right here on the fridge. Each day shows what’s on, public holidays, school terms and whose turn it is on the roster.',
  how:['Tap Calendar on Home to see this week. Month and Coming up are at the top.','Tap + Add, type what’s on or tap a quick pick, then tap the day, the time and who.','Tap a day to see it, and tap a thing to change it. Birthdays come round every year.'],
  next:['A reminder on Home the day before','The week’s dinners on the calendar','Countdown to the next birthday or holiday']},
 {n:38,day:'2026-12-18',kind:'new',t:'Hero tales',c:'#8e24aa',i:'<path d="M12 2l2 4 4 .5-3 3 .8 4.5L12 12l-3.8 2 .8-4.5-3-3 4-.5z"/><path d="M7 15l-3 6h16l-3-6"/>',where:'Home, Hero tales',go:'heroes/',idea:'Dad, Zez and Eggy',
  what:'Make a hero based on you, with Ted, Toons, Buck or Bandy as your sidekick. Every day your hero goes on an adventure from an old folk tale or fable, and after story time it plays as a comic starring your hero. You choose what your hero does, and the dice decide how it goes.',
  how:['Tap Make your hero and answer the questions, then pick your look, your sidekick and your name.','After story time, tap Today\u2019s tale and watch. When it stops, pick what your hero does.','At the end you find out what the tale means, where it comes from, and a question for dinner.','Tick a chore on the Roster first for chore power: one roll made twice, keeping the best.'],
  next:['More tales from around the world','Heroes teaming up on adventures','Printable hero cards']},
 {n:37,day:'2026-12-16',kind:'new',t:'Family bank',c:'#0b6b4f',i:BANK,where:'Home, Family bank',go:'wallet.html',idea:'Dad',
  what:'Game credit for each kid, and swaps for Ted’s walks. Every yes needs a PIN, and everything goes in a log that nobody can rub out. No photos or recordings.',
  how:['A present waiting? Tap it, put in your PIN, then tap the present to open it.','To spend credit, tap Ask for a game, type its name and price, and put in your PIN. A grown-up says yes with theirs.','To swap a walk, tap Swap a walk day, pick the day and who takes it, and both put in your PINs.'],
  next:['Chores that earn a little credit','A savings goal with a progress bar','Walk streaks for Ted']},
 {n:39,day:'2026-12-19',kind:'new',t:'Spark a thread',c:'#ef6c00',i:'<path d="M12 3c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-4.5 3-6 0 2 1 3 2 3-.5-3.5 0-6.5 1-9z"/>',where:'Home, Spark a thread',go:'./',idea:'Dad',
  what:'Every day, a small idea for reaching out to someone: a grandparent, a cousin, a friend from school. Spark a thread and keep the fire burning. If they don\u2019t reply straight away, don\u2019t be disheartened. People get busy.',
  how:['Read today\u2019s idea on Home, then message, call, wave or draw for that person.','Tap I sparked one! (sign in first, or tap your name).','The week\u2019s fire grows from a spark to a bonfire as the family sparks more.'],
  next:['A spark streak for each person','Ideas for different ways to reach out','A thank-you card maker on the whiteboard']},
 {n:40,day:'2026-12-19',kind:'new',t:'Colour and settings everywhere',c:'#455a64',i:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',where:'Every page, top right',go:'',idea:'Dad',
  what:'A Colour and settings button at the top of every page. Pick a colour for every screen, pick your own colour, set the volume, and find any page\u2019s settings from one place.',
  how:['Tap Colour and settings at the top of any page.','Tap a colour square to change every page\u2019s colour, or Each page\u2019s own to go back.','Signed in? Tap a colour under Your colour to make it yours everywhere.','Grown-up settings opens the roster settings, after the PIN.'],
  next:['Bigger text for everyone','A night colour that turns on by itself','Pick a colour for Ted']},
 {n:41,day:'2026-12-27',kind:'new',t:'Lost Roman game',c:'#a8481a',i:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M5 12h14M5 8l5-5M19 8l-5-5M5 16l5 5M19 16l-5 5"/>',where:'Games, Lost Roman game',go:'ludus.html',idea:'Claude',
  what:'A game from a worn Roman stone. This year researchers used AI to work out how it was probably played: four hunters try to trap two prey.',
  how:['The hunter goes first. Tap a dark piece, then a green spot.','The prey slide away along the lines.','The hunt ends when both prey are trapped, or when the hunter runs out of moves.','Swap jobs. Whoever traps the prey in fewer moves wins.'],
  next:['A record of the fastest hunts','Other old Roman games, like Nine Men\u2019s Morris','A wooden board to match']},
 {n:42,day:'2026-12-27',kind:'new',t:'Hex',c:'#4b3fae',i:'<path d="M12 2.5l4.5 2.6v5.2L12 12.9l-4.5-2.6V5.1z"/><path d="M7.5 10.3v5.2L12 18l4.5-2.5v-5.2"/><path d="M12 12.9V18"/>',where:'Games, Hex',go:'hex.html',idea:'Claude',
  what:'Two players race to join their two sides of a honeycomb board. It is quick to learn and it can never end in a draw.',
  how:['Orange joins the top to the bottom. Blue joins the left to the right.','Take turns to fill one empty cell.','After the first move, the second player may swap and take that move.','The first unbroken chain wins.'],
  next:['Hex puzzles: win in two moves','A family Hex ladder','A bigger board for Couch mode']},
 {n:43,day:'2026-12-27',kind:'new',t:'Tonight\u2019s stars',c:'#2f52b8',i:'<path d="M12 3l1.8 4.6 4.9.3-3.8 3.1 1.3 4.8L12 13l-4.2 2.8 1.3-4.8-3.8-3.1 4.9-.3z"/><path d="M3 20c5 1.6 13 1.6 18 0"/>',where:'Home, Tonight\u2019s stars',go:'stars.html',idea:'Claude',
  what:'A map of the whole southern sky for tonight, with the planets, M\u0101ori star names and when it gets dark.',
  how:['Pick the way you\u2019re facing. That side goes to the bottom of the map.','Tap something on the list and the map turns to face it.','Use the buttons to change the time, the day or the town.'],
  next:['A star of the week','Tick off what you\u2019ve spotted','When the space station flies over']},
 {n:44,day:'2026-12-28',kind:'new',t:'Get moving',c:'#14795f',i:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M5 5.5l7 3.5 7-3.5M12 14l-5 7M12 14l5 7"/>',where:'Home, Get moving',go:'move.html',idea:'Dad',
  what:'Warm-ups, stretches, strength, balance and animal moves to do together in front of the fridge. Someone on the screen shows you each move, and every move has an easier way.',
  how:['Pick Short, Regular or Long, then a routine.','Copy the moves until the clock runs out. Tap Easier or A bit more any time.','Before sport, choose Warm up. After it, choose Stretch and unwind.','If something hurts, stop.'],
  next:['Make your own routine','A move picked by rolling a dice','Copy Ted: a routine of dog stretches']},
 {n:45,day:'2026-12-28',kind:'better',t:'Everyday and special recipes',c:'#b45309',i:'<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z"/><path d="M2 11h20M9 4c-1 1.5 1 2.5 0 4M13 4c-1 1.5 1 2.5 0 4M17 4c-1 1.5 1 2.5 0 4"/>',where:'Home, Recipes',go:'recipes.html',idea:'Dad',
  what:'Recipes now opens on healthy everyday meals. The rich and sweet ones are under Special occasions, saved for birthdays, Christmas and other big days.',
  notes:['Tap Everyday, Special occasions or All at the top.','Ten new everyday recipes: bircher muesli, egg muffins, chickpea salad, slaw, baked fish, a chicken tray bake, a stir-fry, minestrone, bean chilli and spinach dal.','Special occasions counts down to the next big day, and to the next birthday on the Calendar.','Each recipe says what goes well on the plate with it.'],
  next:['Plan the week\u2019s dinners','Pick tonight\u2019s dinner by spinning a wheel']},
 {n:46,day:'2026-12-28',kind:'new',t:'Reach for the stars',c:'#3f3a94',i:'<path d="M14 2.5l2.2 4.7 5.1.6-3.8 3.5 1 5.1-4.5-2.6-4.5 2.6 1-5.1L6.7 7.8l5.1-.6z"/><path d="M8.5 15.5L3 21M12 18l-2.5 2.5M5.5 12.5L3 15"/>',where:'Home, Reach for the stars',go:'goals.html',idea:'Dad',
  what:'Choose something to aim for and give it a star picture. Every step you take lights the next star, until your goal star shines and the picture moves into our sky.',
  how:['Tap your star, then your name, then your PIN.','Pick a goal, or type your own. Choose how many stars it takes and which picture they make.','Each time you do a step, tap I lit a star.','You choose who can read your goal: everyone, or only you, Dad and Mum.'],
  next:['A star the whole family lights together','More star pictures, like a t\u016b\u012b','Your stars on the resting screen']},
 {n:47,day:'2026-12-28',kind:'new',t:'Our virtues',c:'#7a2f5c',i:'<path d="M4 21.5V10c0-4 4-6.5 8-8 4 1.5 8 4 8 8v11.5z"/><path d="M12 2v5.5M12 16.5v5M4 13h4.5M15.5 13H20M12 7.5l3.5 5.5-3.5 3.5L8.5 13z"/>',where:'Home, Our virtues',go:'virtues.html',idea:'Dad',
  what:'You have a stained glass window with six panes: courage, self-control, fairness, wisdom, kindness and perseverance. When Dad or Mum sees you using one, a piece of glass lights up.',
  how:['Tap your window, then tap a pane to see what it means and how to grow it.','Sign in with your PIN to see your levels, from Spark to Sunrise, and what each point was for.','If Home says somebody noticed, tap it to light up your window.','Your points never drop, and it\u2019s never a race. You choose whether everyone sees your levels.'],
  next:['Notice something good in someone else and tell Dad or Mum','A pane the whole family lights together']},
 {n:48,day:'2026-12-28',kind:'new',t:'Our own TV home screen',c:'#1d3f6e',i:'<rect x="3" y="4.5" width="18" height="12.5" rx="1.5"/><path d="M6 14l4-5 2 1.5 2-1 4 4.5M8.5 20.5h7"/>',where:'The computer plugged into the TV',go:'',idea:'Dad',
  what:'The TV has a front page of our own. It has the big clock, whose day it is, and tiles for what we watch, with Rangitoto and the real sky behind them.',
  how:['Arrows choose a tile and Enter opens it.','Alt and Home together bring you back from Netflix, or from anywhere.','Change tiles lets you add, move, rename or recolour them.','Leave it alone for a few minutes and the tiles go away. Watch the shore for Ted.'],
  next:['A tile for your own favourite show','Which bright stars can you find over the mountain?']},
 {n:31,day:'2026-12-14',kind:'design',t:'Full screen and background picture',c:'#455a64',i:SPARK,where:'Roster',go:'./#roster',idea:'Dad',
  notes:['A Full screen button on the top banner, beside Edit.','The roster can show a background picture picked under Edit. It stays on this screen only.']},
 {n:32,day:'2026-12-14',kind:'design',t:'Steadier roster',c:'#455a64',i:SPARK,where:'Roster',go:'./#roster',idea:'Dad',
  notes:['Day columns keep the same width as chores are ticked.','Long duty lists scroll inside their box.']},
 {n:33,day:'2026-12-15',kind:'design',t:'Tap arrows for scrolling',c:'#455a64',i:SPARK,where:'Every page',go:'',idea:'Claude',
  notes:['The fridge doesn’t pass on swipes, so anything that scrolls has arrow buttons.','Round arrows at the bottom right move a long page up and down.']},
 {n:34,day:'2026-12-15',kind:'design',t:'Home page polish',c:'#455a64',i:SPARK,where:'Home',go:'./',idea:'Dad',
  notes:['Tiles pop in with a little animation.','Coloured borders on every tile.','The resting screen is no longer see-through.']},
 {n:35,day:'2026-12-16',kind:'design',t:'Fit screen and tidier pages',c:'#455a64',i:SPARK,where:'Every page',go:'',idea:'Dad',
  notes:['A Fit screen button at the top left shrinks a long page so it all fits with no scrolling. Tap Normal size to go back.','The button only shows when a page is taller than the screen.','Settings boxes fold into one Settings button, so the useful part of each page comes first.','In Topic trivia, the topics now come before the wisdom board.','Fit screen choices are on Fridge check.']}
];var SK='family-news-seen',SET='family-news';
/* who is signed in now (Who's here), or null; guests count as nobody */
function who(){var o=null;try{o=JSON.parse(localStorage.getItem('family-who-now')||'null')}catch(e){}return o&&o.id&&!o.guest&&o.until>new Date().getTime()?o:null}
/* each person has their own "seen up to" mark; nobody signed in uses the screen's own */
function key(id){if(id===undefined){var w=who();id=w?w.id:''}return id?SK+'@'+id:SK}
function seen(id){var v=0;try{v=+(localStorage.getItem(key(id))||0)||0}catch(e){}return v}
/* single cards looked at above the "seen up to" mark (walking newest first) */
function ids(id){var o=null;try{o=JSON.parse(localStorage.getItem(key(id)+'-ids')||'null')}catch(e){}return o&&o.length?o:[]}
function isSeen(n,id){return n<=seen(id)||ids(id).indexOf(n)>-1}
function last(){var m=0,i;for(i=0;i<LIST.length;i++)if(LIST[i].n>m)m=LIST[i].n;return m}
function sets(){var o=null,d={ask:true,auto:0,order:'new'},k;try{o=JSON.parse(localStorage.getItem(SET)||'null')}catch(e){}if(o)for(k in d)if(o[k]!==undefined)d[k]=o[k];return d}
return {
  LIST:LIST,
  who:who,
  seen:seen,
  last:last,
  sets:sets,
  keepSets:function(o){try{localStorage.setItem(SET,JSON.stringify(o))}catch(e){}},
  isSeen:isSeen,
  markSeen:function(n,id){if(n===undefined||n===null)n=last();if(n>seen(id))try{localStorage.setItem(key(id),String(n))}catch(e){}},
  /* one card looked at: kept in a short list; once everything up to a
     number has been seen (or is a design note) the list folds into the mark */
  see:function(n,id){
    var s=seen(id),l=ids(id),i,L=LIST.slice(0).sort(function(a,b){return a.n-b.n}),top=s,k=key(id);
    if(n<=s)return;if(l.indexOf(n)<0)l.push(n);
    for(i=0;i<L.length;i++){if(L[i].n<=s)continue;if(l.indexOf(L[i].n)>-1||L[i].kind==='design')top=L[i].n;else break}
    var r=[];for(i=0;i<l.length;i++)if(l[i]>top)r.push(l[i]);
    try{if(top>s)localStorage.setItem(k,String(top));localStorage.setItem(k+'-ids',JSON.stringify(r))}catch(e){}
  },
  clear:function(id){var k=key(id);try{localStorage.removeItem(k);localStorage.removeItem(k+'-ids')}catch(e){}},
  /* the new things and game changes not yet seen (design tidy-ups don't count) */
  fresh:function(id){var r=[],i;for(i=0;i<LIST.length;i++)if(!isSeen(LIST[i].n,id)&&LIST[i].kind!=='design')r.push(LIST[i]);return r},
  unseen:function(id){return this.fresh(id).length}
};
})();
