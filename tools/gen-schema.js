// Run with: node tools/gen-schema.js
// Generates schema/banded.schema.json from the option lists in js/options.js so the two never drift.
const fs=require('fs'),vm=require('vm');const A=require('path').join(__dirname,'..')+'/';
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(A+'js/options.js','utf8')+';this.O=O;this.GROUPS=GROUPS;this.COSTS=COSTS;this.ICONS=ICONS;this.LABEL=LABEL;',ctx);
const {O,GROUPS,COSTS,ICONS,LABEL}=ctx;
const en=(k,desc)=>({description:desc,enum:['',...O[k]]});
const ringFields={};GROUPS.forEach(g=>g.f.forEach(([k,l])=>{ringFields[k]=k==='size'?{description:l+' (US size, quarter steps)',type:['number','string'],minimum:3,maximum:13}:en(k,`${g.t}: ${l}`)}));
[['source','Price from'],['jeweler','Where to buy'],['leadTime','Lead time'],['returns','Returns'],['resizing','Resizing'],['warranty','Warranty'],['appraisal','Appraisal'],['insurance','Insurance']].forEach(([k,l])=>ringFields[k]=en(k,'Sourcing: '+l));
const money={type:['number','string'],description:'US dollars, or "" when not entered'};
const schema={
 $schema:'https://json-schema.org/draft/2020-12/schema',$id:'banded.schema.json',title:'Banded data',
 description:'Everything Banded stores. Saved in the browser under localStorage key "banded-v1"; a backup file wraps the same data as { app, version, exported, data }. In every dropdown field an empty string means "not chosen yet".',
 type:'object',required:['people','designs','finds','stores'],
 properties:{
  sample:{type:'boolean',description:'True while the built-in example data is loaded.'},
  people:{type:'array',items:{$ref:'#/$defs/person'}},
  designs:{type:'array',items:{$ref:'#/$defs/design'}},
  finds:{type:'array',items:{$ref:'#/$defs/find'}},
  stores:{type:'array',items:{$ref:'#/$defs/store'}},
  photos:{type:'array',items:{$ref:'#/$defs/photo'},description:'Real photos attached to a design or a find. Image data for uploads is not in here: see the photo definition.'},
  ui:{type:'object',description:'View state only (open tab, filters, compare slots). Safe to discard.'}
 },
 $defs:{
  person:{type:'object',description:'Someone a ring is for. Their size prefills every ring they wear.',required:['id','name'],properties:{
   id:{type:'string'},name:{type:'string'},sex:en('sex','Male or female. Male limits new designs to band types'),relation:en('relation','Relationship'),
   size:{type:['number','string'],minimum:3,maximum:13,description:'US ring size, quarter steps'},
   sizeSource:en('sizeSource','How the size is known'),knuckle:en('knuckle','Knuckle and fit'),finger:en('finger','Worn on'),
   metals:{type:'array',maxItems:2,items:{enum:O.metals},description:'Favorite metal, then second choice'},
   stonePref:{type:'array',maxItems:2,items:{enum:O.stonePref}},stylePref:{type:'array',maxItems:2,items:{enum:O.stylePref}},
   undertone:en('undertone','Skin undertone'),lifestyle:en('lifestyle','Hands and lifestyle'),budget:en('budget','Budget'),allergy:en('allergy','Metal sensitivities'),birthMonth:en('birthMonth','Birthstone'),
   notes:{type:'string'}}},
  design:{type:'object',description:'One ring or a matched set.',required:['id','name','kind','recipient','rings'],properties:{
   id:{type:'string'},name:{type:'string'},kind:{enum:['single','set']},
   recipient:{type:'string',description:'person.id of the main wearer'},
   status:{enum:O.status},rating:{type:'integer',minimum:0,maximum:5},notes:{type:'string'},
   sharedKeys:{type:'array',items:{enum:Object.keys(LABEL)},description:'Sets only: ring fields that apply to every ring. Their values live in "shared", not on each ring.'},
   shared:{type:'object',description:'Values for the keys listed in sharedKeys.',properties:ringFields,additionalProperties:false},
   cover:{type:'string',description:'photo.id shown on the design card. Falls back to the first photo.'},
   takes:{type:'object',description:'What each person thinks, keyed by person.id',additionalProperties:{enum:O.take}},
   rings:{type:'array',minItems:1,items:{$ref:'#/$defs/ring'}}}},
  ring:{type:'object',required:['role','f','eng','cost'],properties:{
   role:{type:'string',description:'Label for the tab, e.g. Engagement ring, Wedding band, Partner band'},
   recipient:{type:'string',description:'person.id when this ring is worn by someone other than design.recipient. Such a ring always keeps its own size.'},
   f:{type:'object',description:'The ring\'s own field values. A key listed in design.sharedKeys is read from design.shared instead.',properties:ringFields,additionalProperties:false},
   eng:{type:'array',items:{$ref:'#/$defs/engraving'}},
   cost:{type:'object',properties:Object.fromEntries(COSTS.map(([k,l])=>[k,{...money,description:l+' (US dollars, or "")'}])),additionalProperties:false}}},
  engraving:{type:'object',required:['loc','kind'],properties:{
   loc:{enum:O.engLoc},kind:{enum:O.engKind},
   text:{type:'string',maxLength:40,description:'Words, date, initials, coordinates or verse reference'},
   font:{enum:O.engFont},icon:{enum:['',...Object.keys(ICONS).filter(n=>n!=='Fingerprint')],description:'Used when kind is Icon'}}},
  find:{type:'object',description:'A saved link to a ring seen elsewhere.',required:['id','url'],properties:{
   id:{type:'string'},url:{type:'string',format:'uri'},store:{type:'string'},desc:{type:'string'},tag:{type:'string',description:'What you like about it'},
   liked:{type:'boolean'},design:{type:'string',description:'design.id it is pinned to, or ""'},
   photo:{type:'string',description:'photo.id of this find\'s picture'},price:{type:'string',description:'Price text as the store showed it, when saved from in-app search'}}},
  photo:{type:'object',description:'One real photo. Uploads are shrunk to 1400px JPEG; their image data is kept in IndexedDB (database "banded", store "photos", keyed by id) or, when signed in, in Supabase Storage with the link in url.',required:['id','owner','src'],properties:{
   id:{type:'string'},owner:{type:'string',description:'design.id or find.id it belongs to'},src:{enum:['upload','web'],description:'upload = your own picture, web = a photo that lives on another website'},
   url:{type:'string',format:'uri',description:'Where the image loads from. Always set for web photos; set for uploads only once they are in shared storage.'},
   page:{type:'string',description:'Page the web photo came from'},note:{enum:['',...O.photoTag],description:'What the photo shows'},text:{type:'string',maxLength:500,description:'Free notes about the photo'}}},
  store:{type:'object',required:['id','name','domain'],properties:{id:{type:'string'},name:{type:'string'},domain:{type:'string',description:'Host only, e.g. example.com'},tags:{type:'array',items:{type:'string'}},fav:{type:'boolean'}}}
 }};
fs.writeFileSync(A+'schema/banded.schema.json',JSON.stringify(schema,null,2)+'\n');
console.log('Wrote schema/banded.schema.json with',Object.keys(ringFields).length,'ring fields');
