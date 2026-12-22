/* =====================================================================
   HERO TALES: OUR FAMILY'S DEFAULTS (heroes/home-defaults.js)

   This is the only file in heroes/ that knows about our family. Every
   other file is the game itself, so a family edition can reuse the game
   and swap just this file.

   SIDEKICKS: the pets a hero can pick. Each hero picks one; the others
   turn up now and then for a cameo.
     id      a short name used in saved data (never change it once in use)
     name    the name the tales use
     kind    'dog' or 'cat' (picks the drawing)
     fur     the main colour of the drawing
     fur2    the second colour (ears, tail tip, patches)
     size    1 = small, 1.2 = bigger
     trick   what the pet does when it helps. It finishes the sentence
             "<pet> ..."
     nick    fun names the tales sometimes use instead of the name
   The cats' colours are guesses. Change fur and fur2 to match.

   PEOPLE: names and colours come from the roster on Home (Who's here),
   so nothing about the people is kept here.

   To remove: this file can't be removed on its own. The game falls back
   to a single made-up dog called Biscuit.
   ===================================================================== */
window.HeroHome={
  family:'our family',
  pets:[
    {id:'ted',name:'Ted',kind:'dog',fur:'#e8a33d',fur2:'#fff3dc',size:1,
     trick:'puffed up like a little lion and let out a mighty Woggle bark',
     nick:['Ted','Teddle','the Woggle','Woggly Boy','Wogs','Teddle Doggle Woggle']},
    {id:'toons',name:'Toons',kind:'cat',fur:'#f08a3a',fur2:'#ffffff',size:1,
     trick:'slipped through a gap nobody else could fit through',
     nick:['Toons']},
    {id:'buck',name:'Buck',kind:'cat',fur:'#3b3b46',fur2:'#ffffff',size:1.1,
     trick:'gave one slow, calm blink, and somehow everyone settled down',
     nick:['Buck']},
    {id:'bandy',name:'Bandy',kind:'cat',fur:'#8d8f99',fur2:'#d7d9e0',size:1,
     trick:'pounced on the exact thing that mattered, right on time',
     nick:['Bandy']}
  ]
};
