/* Builds stars-data.js from the d3-celestial data files (BSD licence, Olaf Frohn; positions from the
   Extended Hipparcos Compilation). Run: node tools/make-stars.js <d3-celestial data folder> > stars-data.js */
const fs=require('fs'),D=process.argv[2]+'/',rd=f=>JSON.parse(fs.readFileSync(D+f,'utf8'));
const LIM=4.7,r1=x=>Math.round((x<0?x+360:x)*100)/100,d1=x=>Math.round(x*100)/100;
const st=rd('stars.6.json').features.filter(f=>f.properties.mag<=LIM).sort((a,b)=>a.properties.mag-b.properties.mag);
const S=[],idx={};st.forEach((f,i)=>{idx[f.id]=i;const bv=+f.properties.bv||0;S.push(r1(f.geometry.coordinates[0]),d1(f.geometry.coordinates[1]),Math.round(f.properties.mag*10)/10,bv<0?0:bv<0.4?1:bv<0.9?2:bv<1.3?3:4)});
const cn={};rd('constellations.json').features.forEach(f=>cn[f.id]=[f.geometry.coordinates,f.properties.name]);
const L=[];rd('constellations.lines.json').features.forEach(f=>{L.push([f.id,f.geometry.coordinates.map(l=>[].concat(...l.map(p=>[r1(p[0]),d1(p[1])])))])});
const names=rd('starnames.json');const bright=st.slice(0,45).map((f,i)=>i+':'+(names[f.id]||{}).name+' '+f.properties.mag+' '+((names[f.id]||{}).c));
if(process.argv[3]==='list'){console.log(bright.join('\n'));console.log(Object.entries(cn).map(([k,v])=>k+' '+v[1]).join(', '));for(const h of [17702,26311,25930,26727,68702,71683,2081])console.log(h,idx[h],names[h]&&names[h].name)}
else{const C={};Object.entries(cn).forEach(([k,v])=>C[k]=[r1(v[0][0]),d1(v[0][1])]);
process.stdout.write('/* Star positions, brightness and colour, and constellation lines, for stars.html (J2000).\n   Made by tools/make-stars.js from d3-celestial by Olaf Frohn (BSD 3-Clause licence, see stars-licence.txt),\n   which uses the Extended Hipparcos Compilation (Anderson and Francis, 2012, VizieR V/137D).\n   S: right ascension, declination, magnitude, colour (0 blue to 4 orange), brightest first.\n   L: constellation lines. C: where each constellation\'s name goes. */\nvar STARS={S:'+JSON.stringify(S)+',\nL:'+JSON.stringify(L)+',\nC:'+JSON.stringify(C)+'};\n')}
