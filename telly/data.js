/* =====================================================================
   TELLY DATA (telly/data.js): what the TV home screen starts with.

   This is the defaults layer. Everything that is ours (which tiles, the
   screen's name, Ted's names) is here, so telly.html itself holds no
   family details. Changes made on the TV are kept in that browser only,
   in 'family-telly' (the tiles) and 'family-telly-set' (the settings),
   and win over what is here.

   A tile: id    a short name of its own
           name  what it says
           go    the address: https://..., one of our own pages, or an app
                 link such as spotify: (the app must be on that computer)
           pic   a picture from telly/art.js
           col   a colour from INKS
           tab   1 opens it in a tab of its own, so it carries on playing
                 when you go back to the home screen
           say   the line shown while the tile is chosen
   To add a tile for everyone: add it to SHELF, then to ROWS if it should
   be there from the start.
   ===================================================================== */
var TellyData=(function(){
'use strict';
var INKS={red:'#a93a2f',clay:'#b3622f',gold:'#a87412',bush:'#2f6a45',sea:'#1f7a78',harbour:'#1f5f91',night:'#2c3a78',plum:'#74406f',slate:'#46525f'};
var SHELF=[
  {g:'Films and shows',L:[
    {id:'netflix',name:'Netflix',go:'https://www.netflix.com/browse',pic:'cinema',col:'red'},
    {id:'youtube',name:'YouTube',go:'https://www.youtube.com/',pic:'telly',col:'clay'},
    {id:'disney',name:'Disney+',go:'https://www.disneyplus.com/',pic:'popcorn',col:'night'},
    {id:'prime',name:'Prime Video',go:'https://www.primevideo.com/',pic:'reel',col:'harbour'},
    {id:'appletv',name:'Apple TV',go:'https://tv.apple.com/',pic:'cinema',col:'slate'},
    {id:'hbomax',name:'HBO Max',go:'https://www.hbomax.com/',pic:'reel',col:'plum'},
    {id:'docplay',name:'DocPlay',go:'https://www.docplay.com/',pic:'hills',col:'gold'},
    {id:'kanopy',name:'Kanopy',go:'https://www.kanopy.com/en',pic:'reel',col:'clay',say:'Free films with a library card, at libraries that offer it.'}]},
  {g:'New Zealand',L:[
    {id:'tvnz',name:'TVNZ+',go:'https://www.tvnz.co.nz/',pic:'telly',col:'harbour'},
    {id:'three',name:'ThreeNow',go:'https://www.threenow.co.nz/',pic:'telly',col:'bush'},
    {id:'neon',name:'Neon',go:'https://www.neontv.co.nz/',pic:'cinema',col:'plum'},
    {id:'skygo',name:'Sky Go',go:'https://www.skygo.co.nz/',pic:'telly',col:'night'},
    {id:'skysport',name:'Sky Sport Now',go:'https://www.skysportnow.co.nz/',pic:'posts',col:'bush'},
    {id:'maoriplus',name:'Māori+',go:'https://www.maoriplus.co.nz/',pic:'hills',col:'red'},
    {id:'nzos',name:'NZ On Screen',go:'https://www.nzonscreen.com/',pic:'reel',col:'sea',say:'Old New Zealand television and film, free to watch.'},
    {id:'rnz',name:'RNZ',go:'https://www.rnz.co.nz/',pic:'radio',col:'red',tab:1}]},
  {g:'Music and games',L:[
    {id:'spotify',name:'Spotify',go:'https://open.spotify.com/',pic:'record',col:'bush',tab:1},
    {id:'spotifyapp',name:'Spotify app',go:'spotify:',pic:'record',col:'sea',say:'Opens the Spotify app, if it is on this computer. Alt + Tab brings you back.'},
    {id:'ytmusic',name:'YouTube Music',go:'https://music.youtube.com/',pic:'record',col:'clay',tab:1},
    {id:'steam',name:'Steam',go:'steam://open/bigpicture',pic:'pad',col:'slate',say:'Opens Steam’s big screen view, if Steam is on this computer. Leave it from Steam’s own menu.'}]},
  {g:'Our own pages',L:[
    {id:'roster',name:'Whose turn',go:'./#roster',pic:'house',col:'plum',say:'Turns come from the date, so they’re right. Ticks and swaps made on the fridge don’t show on this screen.'},
    {id:'calendar',name:'Calendar',go:'calendar.html',pic:'calendar',col:'gold',say:'Holidays, school terms and whose day. Events added on the fridge don’t show on this screen.'},
    {id:'move',name:'Get moving',go:'move.html',pic:'move',col:'sea',say:'Warm-ups, stretches and animal moves, made for a big screen.'},
    {id:'games',name:'Games',go:'games.html',pic:'dice',col:'harbour',say:'Quizzes, pets, maps and more.'},
    {id:'couch',name:'Games night',go:'tv.html',pic:'sofa',col:'clay',say:'Buzzers, a scoreboard and visitors, with game controllers.'},
    {id:'stars',name:'Tonight’s stars',go:'stars.html',pic:'stars',col:'night',say:'What to look for in the sky tonight, and which way to face.'},
    {id:'weather',name:'Weather',go:'weather.html',pic:'weather',col:'harbour',say:'Today, tomorrow and what to wear.'},
    {id:'recipes',name:'Recipes',go:'recipes.html',pic:'pot',col:'bush',say:'Everyday meals and special ones, step by step.'},
    {id:'bird',name:'Bird of the day',go:'bird.html',pic:'hills',col:'bush',say:'A native bird and its call.'},
    {id:'heroes',name:'Hero tales',go:'heroes/',pic:'hills',col:'plum',say:'Heroes made on the fridge stay on the fridge. This screen starts its own.'},
    {id:'home',name:'Family home page',go:'./',pic:'house',col:'sea',say:'Everything else we’ve made.'}]}
];
var ROWS=[
  {name:'Watch and listen',L:['netflix','youtube','spotify']},
  {name:'Family',L:['roster','calendar','move','games','couch','stars','weather','recipes']}
];
/* settings, with their defaults (all can be changed on the screen itself) */
var SET={
  title:'Our TV',  /* the screen's name */
  rest:3,          /* quiet minutes before the resting view (0 = never) */
  dark:20,         /* minutes of resting before it goes nearly black (0 = never) */
  card:2.5,        /* seconds the "how to get back" card shows (0 = off) */
  sky:'real',      /* 'real': the sky outside right now. 'night': always night, the kindest to the screen */
  wx:1,            /* ask Open-Meteo for the weather, and show it in the sky */
  lapse:1,         /* the sky races round to now when the screen first opens */
  dog:1,           /* the dog trots along the shore while the screen rests */
  today:1,         /* show whose day it is */
  size:1,          /* words on this screen: 1 or 1.12 */
  pages:1.5        /* how much bigger our own pages open on the TV: 1, 1.25 or 1.5 */
};
/* the dog, and who walks the dog when the youngest has the day (the poo week's person) */
var DOG=['Ted','Teddle','Teddle Doggle Woggle','Woggly Boy','Wogs','Woggle'];
var NOWALK='p5';
return {INKS:INKS,SHELF:SHELF,ROWS:ROWS,SET:SET,DOG:DOG,NOWALK:NOWALK};
})();
