// Run with: node tools/gen-schema.js
// Generates schema/genorae.schema.json and docs/SCHEMA.md from the option lists in js/options.js,
// so the schema, the docs and the dropdowns never drift apart.
const fs=require('fs'),vm=require('vm');const A=require('path').join(__dirname,'..')+'/';
const ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(A+'js/options.js','utf8')+';Object.assign(this,{O,GROUPS,PGROUPS,PIECES,RING_PIECES,POPT,NOSTONE,COSTS,ICONS,LABEL,ENGLOC,SIZEKEY,WHEN});',ctx);
const {O,GROUPS,PGROUPS,PIECES,RING_PIECES,POPT,NOSTONE,COSTS,ICONS,LABEL,ENGLOC}=ctx;
const SOURCING=[['source','Price from'],['jeweler','Where to buy'],['leadTime','Lead time'],['returns','Returns'],['resizing','Resizing'],['warranty','Warranty'],['appraisal','Appraisal'],['insurance','Insurance']];
// every value a field can hold, across all jewelry types
const values=k=>{const s=new Set(O[k]||[]);Object.values(POPT).forEach(p=>(p[k]||[]).forEach(v=>s.add(v)));if(k==='stoneType')NOSTONE.forEach(v=>s.add(v));return [...s]};
const en=(k,desc)=>({description:desc,enum:['',...values(k)]});
const groupsFor=p=>PGROUPS[p]||GROUPS;
const usedBy={};PIECES.forEach(p=>groupsFor(p).forEach(g=>g.f.forEach(([k,l])=>{(usedBy[k]=usedBy[k]||{label:l,group:g.t,pieces:[]}).pieces.push(p)})));
const fields={};Object.entries(usedBy).forEach(([k,u])=>{const who=u.pieces.length===PIECES.length?'all jewelry types':u.pieces.every(p=>RING_PIECES.includes(p))&&u.pieces.length===RING_PIECES.length?'rings':u.pieces.join(', ');
 fields[k]=k==='size'?{description:'Ring size (US size, quarter steps). Used by: rings',type:['number','string'],minimum:3,maximum:13}:en(k,`${u.group}: ${u.label}. Used by: ${who}`)});
SOURCING.forEach(([k,l])=>fields[k]=en(k,'Sourcing: '+l+'. Used by: all jewelry types'));
const money={type:['number','string'],description:'US dollars, or "" when not entered'};
const engLocs=[...new Set([...O.engLoc,...Object.values(ENGLOC).flat()])];
const schema={
 $schema:'https://json-schema.org/draft/2020-12/schema',$id:'genorae.schema.json',title:'Genorae data',
 description:'Everything Genorae stores. Saved in the browser under localStorage key "banded-v1" (the key keeps the app\'s first name so existing data carries over); a backup file wraps the same data as { app, version, exported, data }. In every dropdown field an empty string means "not chosen yet".',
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
  person:{type:'object',description:'Someone a piece is designed for. Their sizes prefill every piece they wear.',required:['id','name'],properties:{
   id:{type:'string'},name:{type:'string'},sex:en('sex','Her or Him. Sets the default for design.forWho'),
   size:{type:['number','string'],minimum:3,maximum:13,description:'US ring size, quarter steps'},
   sizeSource:en('sizeSource','How the ring size is known'),knuckle:en('knuckle','Knuckle and fit'),finger:en('finger','Ring worn on'),
   chainLength:en('chainLength','Favorite necklace length. Prefills new necklaces'),wristSize:en('wristSize','Wrist size. Prefills new bracelets'),ankleSize:en('ankleSize','Ankle size. Prefills new anklets'),
   metals:{type:'array',maxItems:2,items:{enum:O.metals},description:'Favorite metal, then second choice'},
   stonePref:{type:'array',maxItems:2,items:{enum:O.stonePref}},stylePref:{type:'array',maxItems:2,items:{enum:O.stylePref}},
   undertone:en('undertone','Skin undertone'),lifestyle:en('lifestyle','Hands and lifestyle'),budget:en('budget','Budget'),allergy:en('allergy','Metal sensitivities'),birthMonth:en('birthMonth','Birthstone'),
   notes:{type:'string'}}},
  design:{type:'object',description:'One piece of jewelry, or a matched set of rings.',required:['id','name','kind','recipient','rings'],properties:{
   id:{type:'string'},name:{type:'string'},
   piece:{enum:PIECES,description:'The jewelry type. It decides which sections and fields the design shows. Designs saved before jewelry types existed have no piece; the app reads them as a ring.'},
   forWho:{enum:['',...O.forWho],description:'Designed for myself, for her or for him. Limits the choices offered (for him: no engagement ring or ring set). Myself follows the wearer\'s own Her or Him.'},
   kind:{enum:['single','set'],description:'"set" only when piece is "Ring set".'},
   recipient:{type:'string',description:'person.id of the main wearer'},
   status:{enum:O.status},rating:{type:'integer',minimum:0,maximum:5},notes:{type:'string'},
   budget:{enum:['',...O.budget],description:'Budget for this design. Empty means use the wearer\'s budget'},
   due:{type:'string',description:'Needed-by date, YYYY-MM-DD or "". With the lead time it gives the order-by date'},
   quotes:{type:'array',description:'Private jeweler quotes. Never printed, never put in a share or brief link',items:{type:'object',properties:{id:{type:'string'},who:{type:'string',maxLength:60},price:{type:['number','string'],description:'US dollars, or ""'},lead:{enum:['',...O.leadTime]}}}},
   sharedKeys:{type:'array',items:{enum:Object.keys(LABEL)},description:'Ring sets only: fields that apply to every ring. Their values live in "shared", not on each ring.'},
   shared:{type:'object',description:'Values for the keys listed in sharedKeys.',properties:fields,additionalProperties:false},
   cover:{type:'string',description:'photo.id shown on the design card. Falls back to the first photo.'},
   takes:{type:'object',description:'What each person thinks, keyed by person.id',additionalProperties:{enum:O.take}},
   rings:{type:'array',minItems:1,items:{$ref:'#/$defs/item'},description:'The items in this design: one for every jewelry type except a ring set, which has one per ring. The key is named "rings" because the app began with rings.'}}},
  item:{type:'object',required:['role','f','eng','cost'],properties:{
   role:{type:'string',description:'Label for the item, e.g. Engagement ring, Wedding band, Partner band, Necklace'},
   recipient:{type:'string',description:'Ring sets only: person.id when this ring is worn by someone other than design.recipient. Such a ring always keeps its own size.'},
   f:{type:'object',description:'The item\'s field values. Which keys apply depends on design.piece (see docs/SCHEMA.md). A key listed in design.sharedKeys is read from design.shared instead.',properties:fields,additionalProperties:false},
   eng:{type:'array',items:{$ref:'#/$defs/engraving'}},
   cost:{type:'object',properties:Object.fromEntries(COSTS.map(([k,l])=>[k,{...money,description:l+' (US dollars, or "")'}])),additionalProperties:false}}},
  engraving:{type:'object',required:['loc','kind'],properties:{
   loc:{enum:engLocs},kind:{enum:O.engKind},
   text:{type:'string',maxLength:40,description:'Words, date, initials, coordinates or verse reference'},
   font:{enum:O.engFont},icon:{enum:['',...Object.keys(ICONS).filter(n=>n!=='Fingerprint')],description:'Used when kind is Icon'}}},
  find:{type:'object',description:'A saved link to a piece seen elsewhere.',required:['id','url'],properties:{
   id:{type:'string'},url:{type:'string',format:'uri'},store:{type:'string'},desc:{type:'string'},tag:{type:'string',description:'What you like about it'},
   liked:{type:'boolean'},design:{type:'string',description:'design.id it is pinned to, or ""'},
   photo:{type:'string',description:'photo.id of this find\'s picture'},price:{type:'string',description:'Price text as the store showed it, when saved from in-app search'}}},
  photo:{type:'object',description:'One real photo. Uploads are shrunk to 1400px JPEG; their image data is kept in IndexedDB (database "banded", store "photos", keyed by id) or, when signed in, in Supabase Storage with the link in url.',required:['id','owner','src'],properties:{
   id:{type:'string'},owner:{type:'string',description:'design.id or find.id it belongs to'},src:{enum:['upload','web'],description:'upload = your own picture, web = a photo that lives on another website'},
   url:{type:'string',format:'uri',description:'Where the image loads from. Always set for web photos; set for uploads only once they are in shared storage.'},
   page:{type:'string',description:'Page the web photo came from'},note:{enum:['',...O.photoTag],description:'What the photo shows'},text:{type:'string',maxLength:500,description:'Free notes about the photo'}}},
  store:{type:'object',required:['id','name','domain'],properties:{id:{type:'string'},name:{type:'string'},domain:{type:'string',description:'Host only, e.g. example.com'},tags:{type:'array',items:{type:'string'}},fav:{type:'boolean'}}},
  questionnaire:{type:'object',description:'Not part of the saved data set. One row of the Supabase table "asks": a short form sent to someone by link. See supabase/questionnaire.sql.',required:['id','space_id','about','piece'],properties:{
   id:{type:'string',format:'uuid',description:'Also the secret in the link'},space_id:{type:'string',format:'uuid'},about:{type:'string',maxLength:60,description:'Name of the person asked'},piece:{enum:PIECES},from_name:{type:'string'},
   answers:{type:['object','null'],description:'null until answered. Keys are field keys (size, metal, shape, ...) plus "notes". The app checks every value against its option list before using it.'},answered_at:{type:['string','null']}}}
 }};
fs.writeFileSync(A+'schema/genorae.schema.json',JSON.stringify(schema,null,2)+'\n');
// ---- docs/SCHEMA.md ----
const opt=(p,k)=>k==='size'?'US 3 to 13 in quarter sizes':(()=>{const v=(POPT[p]&&POPT[p][k])||(k==='stoneType'&&!RING_PIECES.includes(p)?NOSTONE:O[k]);return v.length+' choices, e.g. '+v.slice(0,3).join(', ')})();
const table=(p,gs)=>gs.map(g=>`\n**${g.t}**\n\n| Key | Label | Options |\n|---|---|---|\n`+g.f.map(([k,l])=>`| \`${k}\` | ${l} | ${opt(p,k)} |`).join('\n')+'\n').join('');
let md=`# Data schema

This file is generated by \`node tools/gen-schema.js\`. Do not edit it by hand.

The machine-readable version is [\`schema/genorae.schema.json\`](../schema/genorae.schema.json) (JSON Schema 2020-12).
Both come from the option lists in \`js/options.js\`, so they always match the dropdowns in the app.

## Shape

\`\`\`
data
├─ people[]      who the jewelry is for: sizes, taste, budget
├─ designs[]     one piece of jewelry, or a matched set of rings
│  ├─ piece      the jewelry type: ${PIECES.join(', ')}
│  ├─ forWho     Myself, Her or Him
│  ├─ rings[]    the items in the design (one, or one per ring in a set)
│  │  ├─ f       field values; which keys apply depends on piece
│  │  ├─ eng[]   engravings
│  │  └─ cost    price breakdown
│  ├─ shared     ring sets only: values every ring shares
│  └─ takes      what each person thinks
├─ finds[]       saved links to pieces seen elsewhere
├─ photos[]      real photos attached to designs and finds
├─ stores[]      the store list
└─ ui            view state only
\`\`\`

Storage: the browser keeps this under localStorage key \`banded-v1\`. Signed in, the same object
(without \`ui\`) is one JSON row in the Supabase table \`spaces\`. The key and the \`rings\` name date from
when the app only handled rings; they are kept so existing data carries over untouched.

## Jewelry types

\`design.piece\` decides which sections and fields a design shows. A design saved before jewelry types
existed has no \`piece\`, and the app reads it as a ring (a set, an engagement ring, a wedding band or another ring).

| Piece | Sections | Fields |
|---|---|---|
${PIECES.map(p=>`| ${p} | ${groupsFor(p).map(g=>g.t).join(', ')} | ${groupsFor(p).reduce((a,g)=>a+g.f.length,0)} |`).join('\n')}

Every type also has engravings (except nose rings), a cost breakdown and the sourcing fields.

## Fields by jewelry type

### Rings (${RING_PIECES.join(', ')})
${table('Engagement ring',GROUPS)}
${PIECES.filter(p=>PGROUPS[p]).map(p=>`### ${p}\n${table(p,PGROUPS[p])}`).join('\n')}
### Sourcing (all types)

| Key | Label | Options |
|---|---|---|
${SOURCING.map(([k,l])=>`| \`${k}\` | ${l} | ${O[k].length} choices, e.g. ${O[k].slice(0,3).join(', ')} |`).join('\n')}

Some fields only appear when they apply, for example hoop size for hoops, or stone details once a stone is chosen.
A hidden field keeps whatever value it had.

## People

| Key | Meaning |
|---|---|
| \`name\`, \`sex\` | Who they are. \`sex\` is Her or Him and sets the default for a new design's \`forWho\` |
| \`size\`, \`sizeSource\`, \`knuckle\`, \`finger\` | Ring size and how it was found. A ring cannot be created without a size |
| \`chainLength\`, \`wristSize\`, \`ankleSize\` | Other sizes. They prefill new necklaces, bracelets and anklets |
| \`metals\`, \`stonePref\`, \`stylePref\` | Taste, first and second choice |
| \`undertone\`, \`lifestyle\`, \`allergy\`, \`budget\`, \`birthMonth\`, \`notes\` | Practical details. \`budget\` is checked against each design and sets the search price range |

## Partner questionnaire

A questionnaire is not part of the saved data. It is one row in the Supabase table \`asks\`
(see \`supabase/questionnaire.sql\`): who it is about, the jewelry type, and the answers once they arrive.
The person answering opens \`index.html#q=<id>\`, needs no account and can answer once.
In the app the answers are reviewed, then either ignored or turned into a new design and, if needed, a new person.
`;
fs.writeFileSync(A+'docs/SCHEMA.md',md);
console.log('Wrote schema and docs:',Object.keys(fields).length,'fields across',PIECES.length,'jewelry types');
