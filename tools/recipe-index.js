/* Builds recipes-index.js: the short list of every recipe (name, cuisine,
   meals, colour, how many steps, which file holds it), so the Recipes
   library and Home load quickly and a recipe's full file loads only when
   it's opened. Run after changing any recipes-data*.js file:
     node tools/recipe-index.js
   Each file gets a version from its contents, so the fridge fetches a
   changed file and keeps a cached one that hasn't changed. */
var fs=require('fs'),path=require('path'),crypto=require('crypto');
var dir=path.join(__dirname,'..'),files=fs.readdirSync(dir).filter(function(f){return /^recipes-data.*\.js$/.test(f)}).sort();
var out=[],ids={},vers={};
files.forEach(function(f){
  var src=fs.readFileSync(path.join(dir,f),'utf8');vers[f]=crypto.createHash('md5').update(src).digest('hex').slice(0,8);
  var window={RECIPES:[]};new Function('window',src)(window);
  window.RECIPES.forEach(function(r){
    if(ids[r.id])throw new Error('Two recipes have the id '+r.id);ids[r.id]=1;
    out.push({id:r.id,title:r.title,cuisine:r.cuisine||'',meals:r.meals||[],colour:r.colour||'',serves:r.serves||0,file:f,pre:(r.prep||[]).length,steps:r.steps.length,top:r.topping?1:0});
  });
});
/* every recipe needs a line in recipes-when.js (everyday or special occasion) */
var wf=path.join(dir,'recipes-when.js');
if(fs.existsSync(wf)){
  var W=new Function(fs.readFileSync(wf,'utf8')+';return RECIPE_WHEN')(),miss=[],k,ne=0;
  out.forEach(function(o){var w=W[o.id];if(!w||(w[0]!=='every'&&w[0]!=='special')||!w[1])miss.push(o.id);else if(w[0]==='every')ne++});
  for(k in W)if(!ids[k])miss.push(k+' (no such recipe)');
  if(miss.length)throw new Error('Fix these in recipes-when.js: '+miss.join(', '));
  console.log(ne+' everyday, '+(out.length-ne)+' special occasion');
}
var js='/* Made by tools/recipe-index.js from the recipes-data*.js files. Don\'t edit by hand. */\n'
  +'var RECIPE_FILES='+JSON.stringify(vers)+';\nvar RECIPE_INDEX=[\n'+out.map(function(o){return JSON.stringify(o).replace(/[\u007f-\uffff]/g,function(c){return '\\u'+('000'+c.charCodeAt(0).toString(16)).slice(-4)})}).join(',\n')+'\n];\n';
fs.writeFileSync(path.join(dir,'recipes-index.js'),js);console.log(out.length+' recipes in '+files.length+' files');
