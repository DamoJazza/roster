/* =====================================================================
   BIRDS DATA: native birds for Bird of the day (bird.html) and the home
   tile. One bird a day, the same on every screen, starting with the tūī on
   15 December 2026. Each bird: English name, te reo Māori name, a few
   kid-friendly facts, its drawing colours and its call.
   Calls: Department of Conservation (NZ) bird song recordings, Crown
   Copyright, free to reuse with credit to the Department of Conservation.
   They play from DOC's own website, so they need the internet.
   Drawings: simple pictures made for this page (no photos).
   To add a bird: add an entry to LIST. To remove the feature: delete this
   file, bird.html, the bird tile in index.html and the Bird calls card in
   games.html.
   ===================================================================== */
var Birds=(function(){
  var DOC='https://www.doc.govt.nz/globalassets/documents/conservation/native-animals/birds/bird-song/';
  var CREDIT='Bird calls: Department of Conservation (NZ), Crown Copyright.';
  /* d: drawing. b body, w wing, u belly, h head, k beak colour, kl beak length,
     kc beak curve down, hook parrot beak, e eye size, ei eye colour, t tail,
     leg leg colour, x extras. s shape: perch (default), ground, kiwi, penguin, duck. */
  var LIST=[
    {id:'tui',en:'T&#363;&#299;',reo:'T&#363;&#299;',call:'tui-song-42.mp3',what:'T&#363;&#299; calls',
     facts:['A t&#363;&#299; can sing two notes at the same time, because it has two voice boxes.',
            'Look for the two little tufts of white feathers at its throat.',
            'It drinks nectar from flax and k&#333;whai flowers and carries their pollen from flower to flower.',
            'T&#363;&#299; are great copycats. Some learn to copy other birds, phones and even people talking.'],
     d:{b:'#1f2d38',w:'#2f5f66',u:'#26394a',h:'#1b2833',k:'#111',kl:20,kc:4,e:4,t:'long',x:['tufts','sheen']}},
    {id:'korimako',en:'Bellbird',reo:'Korimako',call:'bellbird-56.mp3',what:'A male bellbird singing',
     facts:['Its song sounds like little bells ringing.',
            'Bellbirds are mostly olive green, with a curved beak for reaching into flowers.',
            'Like the t&#363;&#299;, it drinks nectar and helps flowers make seeds.'],
     d:{b:'#6b7d2c',w:'#4f5d20',u:'#a9aa5c',h:'#5a6b38',k:'#222',kl:18,kc:4,e:4,ei:'#b3262c',t:'long'}},
    {id:'ruru',en:'Morepork',reo:'Ruru',call:'morepork-song.mp3',what:'Ruru calling at night',
     facts:['Ruru is New Zealand&#8217;s only native owl still alive today.',
            'It hunts at night and can fly almost without a sound.',
            'Its call sounds like it is saying &#8220;more-pork&#8221;.',
            'Big yellow eyes help it see in the dark.'],
     d:{b:'#6d4c2f',w:'#5a3d25',u:'#a37a52',h:'#6d4c2f',k:'#3a3a3a',kl:8,hook:1,e:9,ei:'#f2c230',t:'short',x:['face','spots','streaks']}},
    {id:'kereru',en:'Wood pigeon',reo:'Kerer&#363;',call:'nz-pigeon-song.mp3',what:'Kerer&#363; calling, with whooshing wings',
     facts:['Kerer&#363; are big, heavy pigeons. You can hear their wings go whoosh as they fly.',
            'They are the only birds left that can swallow big berries like taraire and karaka whole, then spread the seeds around the forest.',
            'Look for its white chest, like a singlet.'],
     d:{b:'#4b6a52',w:'#6a5476',u:'#f6f5ef',h:'#3d6e50',k:'#d32f2f',kl:12,e:4.5,ei:'#c62828',t:'long',leg:'#d32f2f',x:['chest']}},
    {id:'kiwi',en:'Brown kiwi',reo:'Kiwi',call:'male-ni-brown-kiwi.mp3',what:'A male kiwi calling to his mate',
     facts:['Kiwi can&#8217;t fly. Their wings are tiny and hidden under their feathers.',
            'A kiwi&#8217;s nostrils are at the very tip of its long beak, so it can sniff out worms in the ground.',
            'For its size, a kiwi lays one of the biggest eggs of any bird.',
            'This is a male calling at night. The female&#8217;s call is lower.'],
     d:{s:'kiwi',b:'#7a5a3a',u:'#8a6a48',h:'#6e5135',k:'#e0cfa6',e:3,leg:'#8a7a5a'}},
    {id:'piwakawaka',en:'Fantail',reo:'P&#299;wakawaka',call:'fantail-02.mp3',what:'A fantail flitting and calling',
     facts:['It opens its tail like a fan as it flits about.',
            'Fantails often follow people on a walk, to catch the insects we stir up.',
            'It catches most of its food in the air.'],
     d:{b:'#6a5d50',w:'#54493f',u:'#dcb886',h:'#463d35',k:'#222',kl:9,e:4,t:'fan',x:['brow']}},
    {id:'kea',en:'Kea',reo:'Kea',call:'kea-song.mp3',what:'Kea calling to each other',
     facts:['Kea are the world&#8217;s only alpine parrot. They live high in the mountains of the South Island.',
            'Kea are very curious and clever, and love pulling things apart, sometimes even car wipers!',
            'Under its wings is bright orange, which you see when it flies.',
            'Its name sounds like its call: &#8220;keee-aa&#8221;.'],
     d:{b:'#5f7d3a',w:'#4b682b',u:'#6f8a45',h:'#6b7f45',k:'#4a4a4a',kl:20,hook:1,e:4,t:'long',x:['orange']}},
    {id:'kakapo',en:'K&#257;k&#257;p&#333;',reo:'K&#257;k&#257;p&#333;',call:'kakapo-18.mp3',what:'A male k&#257;k&#257;p&#333; booming',
     facts:['K&#257;k&#257;p&#333; are the heaviest parrots in the world, and they can&#8217;t fly.',
            'They come out at night.',
            'Males make deep booming sounds that travel a long way, to call to females.',
            'There are only a few hundred k&#257;k&#257;p&#333;, and every one of them has a name.'],
     d:{s:'ground',b:'#86983a',w:'#6f822c',u:'#b9b64e',h:'#9aa648',k:'#cfcabb',kl:14,hook:1,e:4,t:'short',leg:'#9a9a8a',x:['mottle','face']}},
    {id:'kokako',en:'K&#333;kako',reo:'K&#333;kako',call:'kokako-song.mp3',what:'K&#333;kako singing',
     facts:['K&#333;kako have blue wattles, little flaps of skin under the beak.',
            'Their song is slow and beautiful, a bit like an organ playing.',
            'They would rather hop and glide through the trees than fly far.'],
     d:{b:'#5f7180',w:'#4e5f6c',u:'#7a8a97',h:'#5f7180',k:'#111',kl:14,e:4,t:'long',x:['mask','wattle:#2f6fd6']}},
    {id:'takahe',en:'Takah&#275;',reo:'Takah&#275;',call:'takahe-song-10.mp3',what:'Takah&#275; calling',
     facts:['People thought takah&#275; had died out, until they were found again in Fiordland in 1948.',
            'Takah&#275; can&#8217;t fly. They walk about eating tussock grass.',
            'They have a big red beak and bright blue and green feathers.'],
     d:{s:'ground',b:'#2d5a8c',w:'#2f7a5c',u:'#2a4f86',h:'#264a88',k:'#d32f2f',kl:20,e:4,ei:'#c62828',t:'short',leg:'#d84315',x:['shield']}},
    {id:'toutouwai',en:'North Island robin',reo:'Toutouwai',call:'north-island-robin-song.mp3',what:'A robin singing',
     facts:['Robins are friendly and often hop right up close to people in the forest.',
            'They hide spare food to eat later, and remember where they put it.',
            'Long legs help it hop about on the forest floor.'],
     d:{b:'#4a4a4c',w:'#3a3a3c',u:'#e6e1d2',h:'#3f3f42',k:'#111',kl:10,e:4.5,t:'short',leg:'#3a3a3a',x:['tall']}},
    {id:'hoiho',en:'Yellow-eyed penguin',reo:'Hoiho',call:'yellow-eyed-penguin.mp3',what:'Hoiho calling near their nest',
     facts:['Hoiho are one of the rarest penguins in the world.',
            'They have yellow eyes and a band of yellow feathers around the head.',
            'They live on the coast of the South Island and on islands further south.'],
     d:{s:'penguin',b:'#3b4a5a',u:'#f6f6f2',h:'#c9b25a',k:'#c78a8a',e:3.5,ei:'#f2c230',leg:'#f1b8a8'}},
    {id:'whio',en:'Blue duck',reo:'Whio',call:'blue-duck.mp3',what:'A pair of whio talking to each other',
     facts:['Whio live in fast, rushing mountain rivers.',
            'The male&#8217;s call sounds like its name: &#8220;whio&#8221;.',
            'You can see a whio on the New Zealand $10 note.'],
     d:{s:'duck',b:'#5e7488',w:'#50657a',u:'#6d7f90',h:'#5e7488',k:'#efe7de',e:4,ei:'#e8c33a',x:['speckle']}},
    {id:'tieke',en:'Saddleback',reo:'T&#299;eke',call:'north-island-saddleback-song.mp3',what:'T&#299;eke singing',
     facts:['T&#299;eke have a chestnut-brown &#8220;saddle&#8221; across their back, like a horse&#8217;s saddle.',
            'Look for the orange wattles at the corner of its beak.',
            'They are noisy, busy birds that hunt for insects in leaves and bark.'],
     d:{b:'#1d1d1f',w:'#8b4513',u:'#252527',h:'#1d1d1f',k:'#111',kl:16,e:4,t:'long',x:['wattle:#f08a24']}},
    {id:'tauhou',en:'Silvereye',reo:'Tauhou',call:'silvereye-song-22sy.mp3',what:'Silvereyes singing',
     facts:['It has a ring of tiny white feathers around each eye.',
            'Its M&#257;ori name, tauhou, means &#8220;stranger&#8221;, because it flew here from Australia by itself in the 1800s.',
            'Silvereyes love fruit, nectar and insects, and visit gardens in winter.'],
     d:{b:'#7a8a3e',w:'#6c7a36',u:'#e9d5b5',h:'#7c903c',k:'#333',kl:10,e:4,t:'long',x:['ring']}},
    {id:'riroriro',en:'Grey warbler',reo:'Riroriro',call:'grey-warbler-song.mp3',what:'A grey warbler singing',
     facts:['It is one of New Zealand&#8217;s smallest birds.',
            'It builds a hanging, pear-shaped nest with a little door in the side.',
            'Its long, trilling song is one of the most common sounds in the bush.'],
     d:{b:'#878d84',w:'#767c73',u:'#ecebe2',h:'#80867d',k:'#333',kl:9,e:4,ei:'#b3262c',t:'long',x:['tips']}}
  ];
  var START=Date.UTC(2026,11,15)/86400000;
  function dayNo(n){n=n||new Date();return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/86400000)}
  function today(n){var i=(dayNo(n)-START)%LIST.length;if(i<0)i+=LIST.length;return LIST[i]}
  function find(id){for(var i=0;i<LIST.length;i++)if(LIST[i].id===id)return i;return -1}
  function url(b){return DOC+b.call}

  /* ---- drawing: returns an SVG string (viewBox 0 0 200 160), bird faces right ---- */
  function has(d,x){var l=d.x||[],i;for(i=0;i<l.length;i++)if(l[i]===x||l[i].indexOf(x+':')===0)return l[i];return ''}
  function beak(d,x,y){
    var L=d.kl||12,c=d.kc||0,k=d.k;
    if(d.hook)return '<path d="M'+x+' '+(y-7)+' Q'+(x+L)+' '+(y-8)+' '+(x+L)+' '+(y+4)+' Q'+(x+L*0.6)+' '+(y+1)+' '+x+' '+(y+6)+' Z" fill="'+k+'"/>';
    return '<path d="M'+x+' '+(y-5)+' Q'+(x+L*0.6)+' '+(y-3+c*0.3)+' '+(x+L)+' '+(y+c)+' Q'+(x+L*0.5)+' '+(y+2+c*0.6)+' '+x+' '+(y+5)+' Z" fill="'+k+'"/>';
  }
  function eye(d,x,y){
    var r=d.e||4,s='';
    if(has(d,'ring'))s+='<circle cx="'+x+'" cy="'+y+'" r="'+(r+3.5)+'" fill="#ffffff"/>';
    if(d.ei)s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+d.ei+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*0.5)+'" fill="#111"/>';
    else s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#111"/>';
    return s+'<circle cx="'+(x+r*0.35)+'" cy="'+(y-r*0.4)+'" r="'+Math.max(1.2,r*0.28)+'" fill="#ffffff"/>';
  }
  function legs(c,x1,x2,y1,y2){
    c=c||'#3a3a3a';
    return '<g stroke="'+c+'" stroke-width="3.5" stroke-linecap="round" fill="none">'
      +'<path d="M'+x1+' '+y1+' L'+(x1-2)+' '+y2+' M'+(x1-9)+' '+y2+' L'+(x1+6)+' '+y2+'"/>'
      +'<path d="M'+x2+' '+y1+' L'+(x2-2)+' '+y2+' M'+(x2-9)+' '+y2+' L'+(x2+6)+' '+y2+'"/></g>';
  }
  function plain(t){return String(t).replace(/&#(\d+);/g,function(m,n){return String.fromCharCode(+n)}).replace(/&[^;]+;/g,'')}
  /* hide: 1 when a label beside the drawing already names the bird */
  function svg(b,hide){
    var d=b.d,s=d.s||'perch',o='',w,i;
    o+='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160" '+(hide?'aria-hidden="true"':'role="img" aria-label="A drawing of '+(b.reo===b.en?'a '+plain(b.en):'a '+plain(b.reo)+', or '+plain(b.en))+'"')+'>';
    if(s==='perch')o+='<path d="M4 134 Q100 124 196 136" stroke="#6d4c2f" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M150 131 q14 -14 30 -12 q-12 10 -30 12z" fill="#5b8f3a"/>';
    else if(s==='duck')o+='<path d="M0 122 q12 -6 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V160 H0z" fill="#4fa3d1" opacity=".85"/>';
    else o+='<path d="M0 146 Q100 138 200 148 V160 H0z" fill="#7a9a4a"/>';
    if(s==='kiwi'){
      o+=legs(d.leg,80,104,128,146);
      o+='<ellipse cx="88" cy="96" rx="58" ry="40" fill="'+d.b+'"/>';
      for(i=0;i<14;i++)o+='<path d="M'+(44+i*6)+' '+(74+(i%3)*14)+' q3 8 0 14" stroke="'+d.u+'" stroke-width="2" fill="none" opacity=".7"/>';
      o+='<circle cx="140" cy="80" r="17" fill="'+d.h+'"/>';
      o+='<path d="M152 82 Q178 96 196 124" stroke="'+d.k+'" stroke-width="5" stroke-linecap="round" fill="none"/>';
      o+=eye(d,146,76);
      return o+'</svg>';
    }
    if(s==='penguin'){
      o+=legs(d.leg,90,110,140,148);
      o+='<ellipse cx="100" cy="92" rx="34" ry="52" fill="'+d.b+'"/>';
      o+='<ellipse cx="106" cy="100" rx="22" ry="42" fill="'+d.u+'"/>';
      o+='<path d="M72 78 Q58 108 68 128 Q76 110 80 90z" fill="'+d.b+'"/>';
      o+='<circle cx="104" cy="40" r="22" fill="'+d.b+'"/>';
      o+='<path d="M86 32 Q104 22 124 34 Q120 40 104 36 Q94 36 86 40z" fill="'+d.h+'"/>';
      o+=beak({k:d.k,kl:18,kc:3},124,44);
      o+=eye(d,113,38);
      return o+'</svg>';
    }
    if(s==='duck'){
      o+='<ellipse cx="90" cy="104" rx="56" ry="24" fill="'+d.b+'"/>';
      o+='<path d="M36 100 L18 92 L30 106z" fill="'+d.w+'"/>';
      o+='<ellipse cx="86" cy="98" rx="38" ry="14" fill="'+d.w+'"/>';
      if(has(d,'speckle'))for(i=0;i<9;i++)o+='<circle cx="'+(118+(i%3)*6)+'" cy="'+(98+Math.floor(i/3)*6)+'" r="2.2" fill="#8c5a3c"/>';
      o+='<path d="M128 100 Q134 70 140 60" stroke="'+d.h+'" stroke-width="16" stroke-linecap="round" fill="none"/>';
      o+='<circle cx="142" cy="56" r="16" fill="'+d.h+'"/>';
      o+='<path d="M154 54 Q176 54 178 62 Q166 66 154 63z" fill="'+d.k+'"/>';
      o+=eye(d,146,52);
      return o+'</svg>';
    }
    var tall=s==='ground'||has(d,'tall'),by=tall?96:92,ly=tall?146:131;
    /* tail */
    if(d.t==='long')o+='<path d="M60 100 L10 120 L16 130 L66 112z" fill="'+(d.w||d.b)+'"/>'+(has(d,'tips')?'<path d="M10 120 L16 130 L20 128 L14 118z" fill="#ffffff"/>':'');
    else if(d.t==='short')o+='<path d="M58 102 L30 116 L36 124 L64 112z" fill="'+(d.w||d.b)+'"/>';
    else if(d.t==='fan'){for(i=0;i<7;i++){w=-60+i*12;o+='<g transform="rotate('+w+' 60 104)"><path d="M60 104 L8 96 Q4 104 8 112z" fill="'+(i%2?d.w:d.b)+'"/><path d="M8 96 Q4 104 8 112 L12 111 Q9 104 12 97z" fill="#ffffff"/></g>'}}
    /* legs */
    o+=legs(d.leg,92,108,by+20,ly);
    /* body, belly, wing */
    o+='<ellipse cx="92" cy="'+by+'" rx="46" ry="31" transform="rotate(-14 92 '+by+')" fill="'+d.b+'"/>';
    o+='<ellipse cx="104" cy="'+(by+9)+'" rx="34" ry="20" transform="rotate(-14 104 '+(by+9)+')" fill="'+d.u+'"/>';
    if(has(d,'streaks'))for(i=0;i<6;i++)o+='<path d="M'+(92+i*7)+' '+(by+2)+' l2 10" stroke="'+d.b+'" stroke-width="2.4" stroke-linecap="round"/>';
    if(has(d,'mottle'))for(i=0;i<10;i++)o+='<path d="M'+(64+(i%5)*12)+' '+(by-14+Math.floor(i/5)*12)+' q4 -3 8 0" stroke="#e3d24a" stroke-width="2" fill="none"/>';
    o+='<ellipse cx="84" cy="'+(by-4)+'" rx="34" ry="18" transform="rotate(-10 84 '+(by-4)+')" fill="'+(d.w||d.b)+'"/>';
    if(has(d,'orange'))o+='<path d="M58 '+(by+4)+' Q84 '+(by+16)+' 112 '+(by+2)+' Q86 '+(by+8)+' 58 '+(by+4)+'z" fill="#e8641b"/>';
    if(has(d,'sheen'))o+='<path d="M62 '+(by-8)+' Q86 '+(by-22)+' 112 '+(by-10)+'" stroke="#4fb3a5" stroke-width="3" fill="none" opacity=".7"/>';
    if(has(d,'spots'))for(i=0;i<6;i++)o+='<circle cx="'+(66+i*8)+'" cy="'+(by-6+(i%2)*6)+'" r="2.4" fill="#e9d8b8"/>';
    if(has(d,'chest'))o+='<ellipse cx="122" cy="'+(by+2)+'" rx="18" ry="22" fill="'+d.u+'"/>';
    /* head */
    var hx=136,hy=by-34;
    o+='<circle cx="'+hx+'" cy="'+hy+'" r="'+(has(d,'face')?24:21)+'" fill="'+d.h+'"/>';
    if(has(d,'face'))o+='<circle cx="'+(hx+8)+'" cy="'+(hy+1)+'" r="15" fill="'+d.u+'" opacity=".55"/>';
    if(has(d,'mask'))o+='<path d="M'+(hx+2)+' '+(hy-4)+' L'+(hx+22)+' '+(hy-2)+' L'+(hx+22)+' '+(hy+7)+' L'+(hx+4)+' '+(hy+4)+'z" fill="#111"/>';
    if(has(d,'brow'))o+='<path d="M'+(hx+3)+' '+(hy-9)+' q8 -4 16 0" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if(has(d,'shield'))o+='<path d="M'+(hx+12)+' '+(hy-12)+' Q'+(hx+20)+' '+(hy-14)+' '+(hx+22)+' '+(hy-4)+' L'+(hx+14)+' '+(hy-2)+'z" fill="'+d.k+'"/>';
    w=has(d,'wattle');if(w)o+='<ellipse cx="'+(hx+19)+'" cy="'+(hy+11)+'" rx="5" ry="6.5" fill="'+w.split(':')[1]+'"/>';
    if(has(d,'tufts'))o+='<path d="M'+(hx+2)+' '+(hy+19)+' q7 -8 14 0 q-7 8 -14 0z M'+(hx+2)+' '+(hy+27)+' q7 -8 14 0 q-7 8 -14 0z" fill="#ffffff" stroke="#cfcfcf" stroke-width=".8"/>';
    o+=beak(d,hx+18,hy+3);
    o+=eye(d,hx+8,hy-2);
    return o+'</svg>';
  }
  return {LIST:LIST,today:today,find:find,url:url,svg:svg,dayNo:dayNo,CREDIT:CREDIT};
})();
