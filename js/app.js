/* Genorae — app logic: sample data, state + saving, dropdown component, views, jeweler brief, partner questionnaire, photos, share links, optional account sync. No build step. */
/* ================= sample data ================= */
const APP='Genorae';
const uid=()=>Math.random().toString(36).slice(2,8);
function sample(){
 const her={id:'p1',name:'Anna',sex:'Her',chainLength:'18 in (princess)',wristSize:'6.5 in',size:6.5,sizeSource:'Borrowed one of their rings',knuckle:'Normal',finger:'Left ring finger',metals:['Yellow gold','Rose gold'],stonePref:['Lab diamond','Colored gemstone'],stylePref:['Classic','Vintage'],undertone:'Warm (gold flatters)',lifestyle:'Moderately active',budget:'$5,000–8,000',allergy:'None known',birthMonth:'September · Sapphire',notes:'Loves things that feel like they have a story behind them. Doesn\'t want it to snag on sweaters.'};
 const me={id:'p2',name:'James',sex:'Him',size:10,sizeSource:'Professionally sized',knuckle:'Larger knuckle (size up slightly)',finger:'Left ring finger',metals:['Yellow gold'],stonePref:['No stone'],stylePref:['Classic','Minimal'],undertone:'Warm (gold flatters)',lifestyle:'Very hands-on (sports, gardening)',budget:'$1,500–3,000',allergy:'None known',birthMonth:'',notes:''};
 const c=(o)=>Object.assign({center:'',setting:'',accents:'',band:'',engraving:'',other:''},o);
 const d1={id:'d1',name:'Oval halo in warm gold',kind:'set',recipient:'p1',status:'Finalist',rating:5,notes:'Leaning this way. Want to see the oval in person next to an elongated cushion.',
  sharedKeys:['metal','karat','finish','size','edge'],shared:{metal:'Yellow gold',karat:'14k',finish:'High polish',size:6.5,edge:'Plain'},
  rings:[
   {role:'Engagement ring',f:{ringType:'Engagement ring',fit:'Comfort fit',bandWidth:'1.8 mm',profile:'Tapered',style:'Hidden halo',pairing:'Curved / contour band',accentMetal:'White gold prongs',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Oval',carat:'2.00 ct',colorGrade:'F',clarity:'VS1',cut:'Excellent',origin:'Lab-grown',cert:'IGI',orientation:'North-south',settingType:'Prong',prongCount:'4 double-claw',prongStyle:'Claw',headHeight:'Medium',gallery:'Hidden halo',halo:'Hidden halo',sideStones:'None',accentStone:'Lab diamond',accentSetting:'Micro-pavé',accentCoverage:'Half way',accentCount:'24',accentSize:'1.2 mm',insideStones:'1 hidden stone',insideStoneType:'Sapphire',insideStonePos:'Inside of band, palm side',surprise:'Hidden heart in gallery'},
    eng:[{loc:'Inside band',kind:'Words',text:'Always & forever',font:'Script',icon:''},{loc:'Inside band',kind:'Icon',text:'',font:'Script',icon:'Infinity'}],cost:c({center:3400,setting:1450,accents:600,engraving:80,other:350})},
   {role:'Wedding band',f:{ringType:'Wedding band',fit:'Comfort fit',bandWidth:'2.0 mm',profile:'Half-round',style:'Pavé',pairing:'Curved / contour band',stoneType:'None (plain band)',accentStone:'Lab diamond',accentSetting:'French pavé',accentCoverage:'Half way',accentCount:'18',accentSize:'1.5 mm',insideStones:'None'},
    eng:[{loc:'Inside band',kind:'Date',text:'06 · 14 · 2014',font:'Roman serif',icon:''}],cost:c({band:950,accents:420,engraving:60})}
  ]};
 const d2={id:'d2',name:'Emerald-cut solitaire',kind:'single',recipient:'p1',status:'Shortlist',rating:4,notes:'Clean and timeless. Worried it may feel too formal for her.',
  sharedKeys:[],shared:{},
  rings:[{role:'Engagement ring',f:{ringType:'Engagement ring',size:6.5,fit:'Comfort fit',bandWidth:'2.0 mm',profile:'Knife-edge',style:'Solitaire',metal:'Platinum',karat:'Platinum 950',finish:'High polish',edge:'Plain',accentMetal:'Same as band',stoneType:'Natural diamond',stoneColor:'Colorless',shape:'Emerald',carat:'1.50 ct',colorGrade:'G',clarity:'VS2',cut:'Not graded (fancy shape)',origin:'Natural, mined',cert:'GIA',orientation:'North-south',settingType:'Prong',prongCount:'4 prongs',prongStyle:'Claw',headHeight:'Low profile',gallery:'Peekaboo side stones',halo:'None',sideStones:'None',accentCoverage:'None',insideStones:'None'},
   eng:[{loc:'Inside band',kind:'Bible verse reference',text:'Song of Songs 3:4',font:'Roman serif',icon:''}],cost:c({center:6200,setting:1300,engraving:80,other:400})}]};
 const d3={id:'d3',name:'Vintage cushion, rose gold',kind:'set',recipient:'p1',status:'Considering',rating:3,notes:'Morganite is softer than diamond. Ask about long-term wear.',
  sharedKeys:['metal','karat','size','finish','edge'],shared:{metal:'Rose gold',karat:'14k',size:6.5,finish:'High polish',edge:'Milgrain'},
  rings:[
   {role:'Engagement ring',f:{ringType:'Engagement ring',fit:'Standard fit',bandWidth:'1.8 mm',profile:'Cathedral shoulders',style:'Vintage / estate',stoneType:'Morganite',stoneColor:'Peach',shape:'Cushion',carat:'2.50 ct',colorGrade:'Fancy color',clarity:'Eye clean (not graded)',cut:'Very good',origin:'Natural, mined',cert:'None',orientation:'North-south',settingType:'Prong',prongCount:'4 prongs',prongStyle:'Petal',headHeight:'Medium',gallery:'Filigree',halo:'Single halo',accentStone:'Natural diamond',accentSetting:'Pavé',accentCoverage:'Three-quarter',accentCount:'30',accentSize:'1.0 mm',sideStones:'None',insideStones:'None',surprise:'Engraved scroll on shank sides'},
    eng:[{loc:'Inside band',kind:'Icon',text:'',font:'Script',icon:'Leaf'}],cost:c({center:900,setting:1600,accents:500,engraving:60})},
   {role:'Wedding band',f:{ringType:'Wedding band',fit:'Standard fit',bandWidth:'2.0 mm',profile:'Half-round',style:'Plain band',stoneType:'None (plain band)',accentCoverage:'None',pairing:'Notched band'},eng:[],cost:c({band:650})},
   {role:'Partner band',recipient:'p2',f:{ringType:'Wedding band',size:10,fit:'Comfort fit',bandWidth:'6.0 mm',profile:'Flat',style:'Plain band',stoneType:'None (plain band)',accentCoverage:'None',finish:'Satin / brushed'},eng:[{loc:'Inside band',kind:'Fingerprint',text:'',font:'Block sans',icon:''}],cost:c({band:1100,engraving:120})}
  ]};
 const finds=[
  {id:'f1',desc:'Elongated oval on a whisper-thin yellow gold band, hidden halo that only shows from the side',store:'Brilliant Earth',url:'https://www.brilliantearth.com/',tag:'Center stone shape',liked:true,design:'d1'},
  {id:'f2',desc:'Curved pavé band that hugs an oval without a gap',store:'Blue Nile',url:'https://www.bluenile.com/',tag:'Band style',liked:true,design:'d1'},
  {id:'f3',desc:'Emerald-cut solitaire in platinum, low profile, four claw prongs',store:'Tiffany & Co.',url:'https://www.tiffany.com/',tag:'Overall look',liked:false,design:'d2'},
  {id:'f4',desc:'Peach morganite cushion with a diamond halo and milgrain edges',store:'Etsy',url:'https://www.etsy.com/',tag:'Color',liked:true,design:'d3'},
  {id:'f5',desc:'Blue sapphire pear, a birthstone, set east-west on a rose gold band',store:'Taylor & Hart',url:'https://www.taylorandhart.com/',tag:'Center stone shape',liked:true,design:''},
 ];
  const d4={id:'d4',piece:'Necklace',forWho:'Her',name:'Sapphire pendant for her birthday',kind:'single',recipient:'p1',status:'Idea',rating:4,notes:'Her birthstone. Wants it short enough to sit above a crew neck.',sharedKeys:[],shared:{},
   rings:[{role:'Necklace',f:{necklaceType:'Solitaire pendant',chainLength:'18 in (princess)',chainStyle:'Cable',chainWidth:'1.0 mm',clasp:'Lobster',pendantSize:'Dainty (under 8 mm)',bail:'Hidden bail',metal:'Yellow gold',karat:'14k',finish:'High polish',stoneType:'Sapphire',stoneColor:'Blue',shape:'Oval',carat:'0.75 ct',origin:'Natural, mined',pSetting:'Bezel'},eng:[],cost:c({center:480,setting:260,band:310})}]};
  [d1,d3].forEach(x=>x.piece='Ring set');d2.piece='Engagement ring';
  return {sample:true,people:[her,me],designs:[d1,d2,d3,d4],finds,photos:[],stores:JSON.parse(JSON.stringify(STORES0)),ui:{person:'p1',design:'d1',ring:0,compare:['d1','d2','d3'],diffOnly:false,filter:'All',shop:'stores',open:{band:true}}};
}
const STORE_TAGS=['Fully custom','Build your own','Lab diamonds','Natural diamonds','Gemstones','Vintage / estate','Independent makers','Showrooms','Price comparison'];
const STORES0=[
 {id:'s-bn',name:'Blue Nile',domain:'bluenile.com',tags:['Build your own','Natural diamonds','Lab diamonds']},
 {id:'s-ja',name:'James Allen',domain:'jamesallen.com',tags:['Build your own','Natural diamonds','Lab diamonds']},
 {id:'s-be',name:'Brilliant Earth',domain:'brilliantearth.com',tags:['Fully custom','Build your own','Lab diamonds','Natural diamonds','Gemstones','Showrooms']},
 {id:'s-ri',name:'Ritani',domain:'ritani.com',tags:['Build your own','Natural diamonds','Lab diamonds']},
 {id:'s-vr',name:'VRAI',domain:'vrai.com',tags:['Build your own','Lab diamonds']},
 {id:'s-co',name:'Clean Origin',domain:'cleanorigin.com',tags:['Build your own','Lab diamonds']},
 {id:'s-fd',name:'Frank Darling',domain:'frankdarling.com',tags:['Fully custom','Build your own','Lab diamonds','Natural diamonds']},
 {id:'s-th',name:'Taylor & Hart',domain:'taylorandhart.com',tags:['Fully custom','Natural diamonds','Lab diamonds','Gemstones']},
 {id:'s-rc',name:'Rare Carat',domain:'rarecarat.com',tags:['Price comparison','Natural diamonds','Lab diamonds']},
 {id:'s-et',name:'Etsy',domain:'etsy.com',tags:['Fully custom','Independent makers','Gemstones','Vintage / estate']},
 {id:'s-jr',name:'Jared',domain:'jared.com',tags:['Fully custom','Showrooms','Natural diamonds','Lab diamonds']},
 {id:'s-ky',name:'Kay',domain:'kay.com',tags:['Build your own','Showrooms']},
 {id:'s-zl',name:'Zales',domain:'zales.com',tags:['Showrooms','Natural diamonds','Lab diamonds']},
 {id:'s-tf',name:'Tiffany & Co.',domain:'tiffany.com',tags:['Showrooms','Natural diamonds']},
 {id:'s-1d',name:'1stDibs',domain:'1stdibs.com',tags:['Vintage / estate','Independent makers']},
];
let S;
try{S=JSON.parse(localStorage.getItem('banded-v1'))}catch(e){}
if(!S||!S.designs)S=(window.BANDED_CONFIG&&window.BANDED_CONFIG.supabaseUrl)?blank():sample();
if(!S.stores)S.stores=JSON.parse(JSON.stringify(STORES0));if(!S.finds)S.finds=[];if(!S.photos)S.photos=[];
/* Optional sign-in and sync. Stays off until js/config.js holds a Supabase URL and key. */
const CFG=window.BANDED_CONFIG||{};
const CLOUD_ON=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey);
const RECOVER=/[#&]type=recovery/.test(location.hash),AUTH_ERR=/[#&]error_code=/.test(location.hash);
const cloud={sb:null,user:null,space:null,ready:false,t:0,last:''};
let saveWarned=false;
function localSave(){if(VIEW_ONLY)return;try{localStorage.setItem('banded-v1',JSON.stringify(S));saveWarned=false}catch(e){if(!saveWarned){saveWarned=true;toast('Could not save on this device. Storage may be full.')}}}
function save(){if(VIEW_ONLY)return;localSave();cloudPush()}
/* Uploaded photos live in IndexedDB (too large for localStorage). IMG is the in-memory copy: photo id -> data URL. */
const IMG={};
const idb={db:null,
 open(){return new Promise(res=>{try{const r=indexedDB.open('banded',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>{idb.db=r.result;res(true)};r.onerror=()=>res(false);r.onblocked=()=>res(false)}catch(e){res(false)}})},
 tx(fn){return new Promise(res=>{if(!idb.db)return res(false);try{const t=idb.db.transaction('photos','readwrite');fn(t.objectStore('photos'));t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>res(false)}catch(e){res(false)}})},
 put:(id,v)=>idb.tx(o=>o.put(v,id)),del:id=>idb.tx(o=>o.delete(id)),clear:()=>idb.tx(o=>o.clear()),
 async load(){if(!await idb.open())return;await new Promise(res=>{try{const c=idb.db.transaction('photos').objectStore('photos').openCursor();c.onsuccess=()=>{const k=c.result;if(k){IMG[k.key]=k.value;k.continue()}else res()};c.onerror=()=>res()}catch(e){res()}})}};

/* ================= helpers ================= */
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'$'+Math.round(n||0).toLocaleString('en-US');
const person=id=>S.people.find(p=>p.id===id);
const design=id=>S.designs.find(d=>d.id===id);
function resolve(d,i){const r=d.rings[i];const o={...r.f};d.sharedKeys.forEach(k=>{if(k==='size'&&r.recipient&&r.recipient!==d.recipient)return;o[k]=d.shared[k]});Object.defineProperty(o,'_p',{value:pieceOf(d),enumerable:false});Object.defineProperty(o,'_m',{value:designMale(d,i),enumerable:false});return o}
function getV(d,i,k){const r=d.rings[i];if(d.kind==='set'&&d.sharedKeys.includes(k)&&!(k==='size'&&r.recipient&&r.recipient!==d.recipient))return d.shared[k]??'';return r.f[k]??''}
function setV(d,i,k,v){if(d.kind==='set'&&d.sharedKeys.includes(k)&&!(k==='size'&&d.rings[i].recipient&&d.rings[i].recipient!==d.recipient))d.shared[k]=v;else d.rings[i].f[k]=v;save()}
const ringCost=r=>COSTS.reduce((a,[k])=>a+(+r.cost[k]||0),0);
const designCost=d=>d.rings.reduce((a,r)=>a+ringCost(r),0);
const hasStone=f=>!!f.stoneType&&!/^None/.test(f.stoneType);
const nonRing=f=>!!f._p&&!RING_PIECES.includes(f._p);
const stoneAmt=f=>f.carat||f.caratTotal||f.gemSize||'';
const short=x=>String(x||'').split(' (')[0];
function summary(f){const p=[];if(nonRing(f)){p.push(short(sty(f))||f._p);if(hasStone(f))p.push([stoneAmt(f),f.shape,f.stoneType].filter(Boolean).join(' '));if(f.metal||f.karat)p.push(metalLabel(f));return p.filter(Boolean).join(' · ')}if(hasStone(f)){p.push([f.carat,f.shape,f.stoneType].filter(Boolean).join(' '))}else p.push(f.ringType||'Band');if(f.metal||f.karat)p.push(metalLabel(f));if(f.halo&&f.halo!=='None')p.push(f.halo.toLowerCase());return p.filter(Boolean).join(' · ')}
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const el=document.createElement('div');el.setAttribute('role','status');el.className='toast';el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),2600)}
const iconSVG=(name,sz=18)=>{const i=ICONS[name];if(!i)return'';return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true"><path d="${i.d}" ${i.s?'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"':'fill="currentColor"'}/></svg>`};

/* ================= ring drawing ================= */
const METAL={'Yellow gold':['#fff1bf','#e0b85c','#9a7224'],'White gold':['#ffffff','#d7d9dc','#8d9196'],'Rose gold':['#ffe0d2','#e3a487','#9a5c43'],'Platinum':['#ffffff','#e2e4e6','#9a9ea3'],'Palladium':['#f6f6f6','#cfd1d3','#86898d'],'Two-tone (yellow + white)':['#fff1bf','#e0b85c','#9a7224'],'Two-tone (rose + white)':['#ffe0d2','#e3a487','#9a5c43'],'Tri-color gold':['#fff1bf','#e0b85c','#9a7224'],'Titanium':['#e8e8e6','#a9a9a6','#5e5f5d'],'Tungsten':['#c9cacc','#7d7f82','#3b3c3e'],'Sterling silver':['#ffffff','#dcdee0','#93979b']};
const SC={'Colorless':'#f4f8ff','Near colorless':'#fbf5e6','Champagne':'#f0d6a6','Yellow':'#ffe27a','Pink':'#f7b6c8','Peach':'#f6c2a2','Blue':'#4f7fd8','Teal':'#3fa3a0','Green':'#3fae6c','Red':'#cf3a4a','Purple':'#9466c9','Grey':'#b9bcc2','Black':'#2a2a2e'};
const STONE_DEFAULT={'Sapphire':'Blue','Ruby':'Red','Emerald':'Green','Morganite':'Peach','Aquamarine':'Teal','Alexandrite':'Teal','Opal':'Near colorless','Pearl':'Near colorless','Salt & pepper diamond':'Grey','Black diamond':'Black','Spinel':'Red','Tourmaline':'Pink','Garnet':'Red','Amethyst':'Purple','Peridot':'Green','Topaz':'Blue','Citrine':'Yellow','Tanzanite':'Purple','Turquoise':'Teal'};
const stoneColor=f=>SC[f.stoneColor]||SC[STONE_DEFAULT[f.stoneType]]||SC.Colorless;
const accentColor=f=>SC[STONE_DEFAULT[f.accentStone]]||'#f4f8ff';
function strip(f,engs){
 const items=(engs||[]).filter(e=>e.loc==='Inside band'||e.loc==='Outside band');
 const ff={'Script':'var(--f-script)','Roman serif':'var(--f-display)','Block sans':'var(--f-body)','Typewriter':'ui-monospace,Menlo,monospace','Handwritten':'var(--f-script)'};
 const parts=items.map(e=>{if(e.kind==='Icon'&&ICONS[e.icon])return `<span title="${esc(e.icon)}">${iconSVG(e.icon,20)}</span>`;
  if(e.kind==='Fingerprint')return `<span title="Fingerprint">${iconSVG('Fingerprint',22)}</span>`;
  const txt=e.text||(e.kind==='Coordinates'?'36.1627° N, 86.7816° W':e.kind==='Handwriting'?'love, you':'');if(!txt)return'';
  const script=e.font==='Script'||e.font==='Handwritten';
  return `<span class="w" style="font-family:${ff[e.font]||'var(--f-display)'};${script?'font-size:24px':'font-size:15px;letter-spacing:.14em;text-transform:'+(e.font==='Block sans'?'uppercase':'none')}">${esc(txt)}</span>`}).join('');
 return `<div class="engrave">${parts||'<span class="empty">No engraving on the band yet</span>'}</div>`}
const metalLabel=f=>{const k=f.karat&&!/Not/.test(f.karat)?f.karat:'';if(k&&f.metal&&k.startsWith(f.metal.split(' ')[0]))return k;return [k,f.metal].filter(Boolean).join(' ')||'Metal not chosen'};
const swatch=m=>{const c=METAL[m];return c?`<i class="sw" style="background:linear-gradient(135deg,${c[0]},${c[1]} 55%,${c[2]})"></i>`:''};
const MM1={Round:[6.5],Oval:[7.7,5.7],Emerald:[7,5],Princess:[5.5],Cushion:[5.5],Pear:[7.7,5.7],Marquise:[10,5],Radiant:[7,5],Asscher:[5.5],Heart:[6.5]};
function stoneMM(f){if(!/diamond/i.test(f.stoneType||''))return '';const b=MM1[f.shape];const c=parseFloat(f.carat);if(!b||!c)return '';const k=Math.cbrt(c);return 'About '+b.map(x=>(Math.round(x*k*10)/10).toFixed(1)).join(' × ')+' mm '+(b.length>1?'long and wide':'across')}
function headline(f){if(nonRing(f)){const big=stoneAmt(f)||short(f.chainLength||f.wristSize||f.hoopSize||f.gauge||f.ankleSize)||f._p;return {big,small:[short(sty(f))||(big===f._p?'':f._p),hasStone(f)?[f.shape,f.stoneType].filter(Boolean).join(' '):''].filter(Boolean).join(' · ')}}if(hasStone(f))return {big:f.carat||'—',small:[f.shape,f.stoneType].filter(Boolean).join(' · ')};return {big:f.bandWidth||'Band',small:[f.ringType,f.profile].filter(Boolean).join(' · ')}}
function glyph(d){if(!isRing(d)){const m=METAL[resolve(d,0).metal]||['','#b9bfc9','#b9bfc9'];return `<span class="glyph" style="display:grid;place-items:center">${picon(pieceOf(d),30,m[2],1.4)}</span>`}const n=d.rings.length;const w=22+(n-1)*13+4;let c='';d.rings.forEach((r,i)=>{const m=METAL[resolve(d,i).metal]||['','#b9bfc9','#b9bfc9'];c+=`<circle cx="${13+i*13}" cy="13" r="10" fill="none" stroke="${m[2]}" stroke-width="${/Men/.test(r.f.ringType||'')?2.6:1.7}"/>`});return `<svg class="glyph" width="${w}" height="26" viewBox="0 0 ${w} 26" aria-hidden="true">${c}</svg>`}
function plate(d){const f=resolve(d,0);const h=headline(f);const others=d.rings.slice(1).map(r=>r.role).join(' + ');
 return `${glyph(d)}<div class="carat">${esc(h.big)}</div><div class="cut">${esc(h.small)}</div>${stoneMM(f)?`<div class="mm">${stoneMM(f)}</div>`:''}<div class="metal">${swatch(f.metal)}${esc(metalLabel(f))}</div><div class="also">${others?'with '+esc(others.toLowerCase()):'&nbsp;'}</div>`}
function describe(f){const b=[];
 if(nonRing(f)){const lc=x=>String(x||'').toLowerCase();b.push(`${short(sty(f))||f._p}${f.metal||f.karat?' in '+metalLabel(f).replace(/ [A-Z]/g,m=>m.toLowerCase()):''}${f.finish?', '+lc(f.finish):''}.`);
  if(hasStone(f))b.push(`${[stoneAmt(f),f.stoneColor&&!/Colorless/.test(f.stoneColor)?lc(f.stoneColor):'',lc(f.shape),lc(f.stoneType)].filter(Boolean).join(' ')}${f.pSetting?', '+lc(f.pSetting)+' set':''}.`.replace(/^./,m=>m.toUpperCase()));
  const g=(PGROUPS[f._p]||[])[0];const ex=g?g.f.slice(1).filter(([k])=>f[k]&&!/^None/.test(f[k])&&(!WHEN[k]||WHEN[k](f))).map(([k,l])=>l+' '+lc(short(f[k]))):[];if(ex.length)b.push(ex.join(', ')+'.');
  if(f.halo&&f.halo!=='None')b.push(f.halo+'.');return b.join(' ')}
 if(hasStone(f))b.push(`A ${[f.carat,f.stoneColor&&!/Colorless/.test(f.stoneColor)?f.stoneColor.toLowerCase():'',(f.shape||'').toLowerCase(),f.stoneType.toLowerCase()].filter(Boolean).join(' ')}${f.orientation?' set '+f.orientation.toLowerCase():''}${f.settingType?' in a '+f.settingType.toLowerCase()+' setting':''}${f.prongCount&&!/Not/.test(f.prongCount)?' with '+f.prongCount:''}.`);
 else b.push(`A ${(f.ringType||'band').toLowerCase()}.`);
 const band=[f.bandWidth,f.profile&&f.profile.toLowerCase(),f.metal||f.karat?metalLabel(f):''].filter(Boolean);if(band.length)b.push(`${band.join(' ')} band${f.finish?', '+f.finish.toLowerCase():''}.`);
 if(f.halo&&f.halo!=='None')b.push(f.halo+'.');
 if(f.accentCoverage&&f.accentCoverage!=='None')b.push(`${f.accentSetting||'Pavé'} ${f.accentStone?f.accentStone.toLowerCase()+'s':'stones'} ${f.accentCoverage.toLowerCase()} around.`);
 if(f.insideStones&&f.insideStones!=='None')b.push(`Hidden ${(f.insideStoneType||'stone').toLowerCase()}, ${(f.insideStonePos||'').toLowerCase()}.`);
 return b.join(' ')}
const dFinds=d=>S.finds.filter(x=>x.design===d.id);

/* ================= meanings for a ring ================= */
function meaningsFor(f,engs){const out=[];
 if(M.metal[f.metal])out.push([f.metal,M.metal[f.metal]]);
 if(hasStone(f)&&M.stone[f.stoneType])out.push([f.stoneType,M.stone[f.stoneType]]);
 if(hasStone(f)&&f.stoneColor&&M.color[f.stoneColor]&&f.stoneColor!=='Colorless')out.push([f.stoneColor+' stone',M.color[f.stoneColor]]);
 if(hasStone(f)&&M.shape[f.shape])out.push([f.shape+' shape',M.shape[f.shape]]);
 if(/Three-stone/.test(f.style||''))out.push(['Three stones',M.count['3']]);
 if(/Toi et moi/.test(f.style||''))out.push(['Two stones',M.count['2']]);
 if(f.accentCoverage==='Full eternity')out.push(['Eternity',M.count.eternity]);
 if(f.halo==='Hidden halo')out.push(['Hidden halo',M.extra['Hidden halo']]);else if(f.halo&&f.halo!=='None')out.push(['Halo',M.extra.Halo]);
 if(f.edge==='Milgrain')out.push(['Milgrain',M.extra.Milgrain]);
 if(f.settingType==='Bezel')out.push(['Bezel setting',M.extra.Bezel]);
 if(f.insideStones&&f.insideStones!=='None'){out.push(['Hidden '+(f.insideStoneType||'stone'),(M.stone[f.insideStoneType]||'')+' '+M.extra['Hidden stone']])}
 (engs||[]).forEach(e=>{if(e.kind==='Icon'&&M.icon[e.icon])out.push([e.icon+' engraving',M.icon[e.icon]])});
 return out}

/* ================= dropdowns ================= */
const FINE=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
let ddOpen=null;
function closeDD(){if(ddOpen){ddOpen.pop.remove();ddOpen.btn.setAttribute('aria-expanded','false');ddOpen=null}}
function enhance(){if(!FINE)return;document.querySelectorAll('select:not([data-dd])').forEach(sel=>{sel.dataset.dd='1';
 const btn=document.createElement('button');btn.type='button';btn.className='ddb';if(sel.id)btn.id=sel.id+'-dd';
 const lab=sel.getAttribute('aria-label')||(sel.id&&document.querySelector('label[for="'+sel.id+'"] span,label[for="'+sel.id+'"]')?.firstChild?.textContent)||'';
 const sync=()=>{const o=sel.selectedOptions[0];btn.textContent=o?o.textContent:'';btn.classList.toggle('filled',!!o&&(o.value!==''||sel.classList.contains('filled')));if(lab)btn.setAttribute('aria-label',lab.trim()+': '+btn.textContent)};
 sync();btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
 if(sel.style.width==='auto')btn.style.width='auto';if(sel.style.flex)btn.style.flex=sel.style.flex;
 sel.classList.add('dd-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');sel.after(btn);
 sel.addEventListener('change',sync);sel.addEventListener('dd-sync',sync);
 btn.onclick=()=>ddOpen&&ddOpen.btn===btn?closeDD():openDD(sel,btn);
 btn.onkeydown=e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();openDD(sel,btn)}}})}
function openDD(sel,btn){closeDD();const pop=document.createElement('div');pop.className='dd-pop';pop.setAttribute('role','listbox');
 const item=o=>o.hidden?'':`<div class="dd-opt ${o.selected?'sel':''} ${o.value===''?'dd-ph':''}" role="option" aria-selected="${o.selected}" data-v="${esc(o.value)}" tabindex="-1">${esc(o.textContent).replace(STAR,'<span class="dd-star" title="Popular choice">★</span>')}</div>`;
 pop.innerHTML=[...sel.children].map(ch=>ch.tagName==='OPTGROUP'?`<div class="dd-grp">${esc(ch.label)}</div>`+[...ch.children].map(item).join(''):item(ch)).join('');
 document.body.appendChild(pop);
 const r=btn.getBoundingClientRect();const H=Math.min(pop.scrollHeight+14,320);const below=window.innerHeight-r.bottom-90;
 pop.style.minWidth=Math.max(r.width,160)+'px';pop.style.left=Math.max(12,Math.min(r.left,window.innerWidth-pop.offsetWidth-12))+'px';
 if(below<H&&r.top>below+90){pop.style.bottom=(window.innerHeight-r.top+6)+'px';pop.style.maxHeight=Math.min(320,r.top-80)+'px'}else{pop.style.top=(r.bottom+6)+'px';pop.style.maxHeight=Math.max(140,Math.min(320,below+70))+'px'}
 ddOpen={pop,btn};btn.setAttribute('aria-expanded','true');
 const opts=[...pop.querySelectorAll('.dd-opt')];let idx=Math.max(0,opts.findIndex(o=>o.classList.contains('sel')));
 const focus=n=>{idx=(n+opts.length)%opts.length;opts[idx].focus({preventScroll:true});opts[idx].scrollIntoView({block:'nearest'})};focus(idx);
 const pick=o=>{sel.value=o.dataset.v;closeDD();btn.focus({preventScroll:true});sel.dispatchEvent(new Event('change',{bubbles:true}))};
 pop.onclick=e=>{const o=e.target.closest('.dd-opt');if(o)pick(o)};
 let buf='',bt=0;
 pop.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();focus(idx+1)}else if(e.key==='ArrowUp'){e.preventDefault();focus(idx-1)}else if(e.key==='Home'){e.preventDefault();focus(0)}else if(e.key==='End'){e.preventDefault();focus(opts.length-1)}
  else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(opts[idx])}else if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();e.stopPropagation();closeDD();btn.focus({preventScroll:true})}
  else if(e.key.length===1){clearTimeout(bt);buf+=e.key.toLowerCase();bt=setTimeout(()=>buf='',700);const n=opts.findIndex(o=>o.textContent.toLowerCase().startsWith(buf));if(n>=0)focus(n)}}}
document.addEventListener('mousedown',e=>{if(ddOpen&&!ddOpen.pop.contains(e.target)&&e.target!==ddOpen.btn)closeDD()});
window.addEventListener('scroll',e=>{if(ddOpen&&e.target!==ddOpen.pop)closeDD()},true);
window.addEventListener('resize',closeDD);
new MutationObserver(()=>enhance()).observe(document.body,{childList:true,subtree:true});

/* ================= nav & routing ================= */
const NAV=[['designs','Designs','M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z'],['people','People','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6'],['compare','Compare','M8 4v16M16 4v16M3 8h5M16 16h5'],['shop','Shop','M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6']];
const VIEWS={designs:vDesigns,designer:vDesigner,people:vPeople,compare:vCompare,shop:vShop,settings:vSettings,meanings:vMeanings,brief:vBrief,similar:vSimilar};
function view(){const h=(location.hash||'#designs').slice(1);if(h.startsWith('design-'))return 'designer';return VIEWS[h]?h:'designs'}
function renderNav(){const v=view();const on=k=>v===k||(k==='designs'&&['designer','brief','meanings','similar'].includes(v));
 $('#nav').innerHTML=NAV.map(([k,l,d])=>`<a href="#${k}" class="${on(k)?'on':''}" ${on(k)?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>${l}</a>`).join('')}
function migrate(){S.people.forEach(p=>{if(p.sex==='Female')p.sex='Her';else if(p.sex==='Male')p.sex='Him';else if(!p.sex&&p.relation)p.sex=/^(Husband|Groom|Fiancé)$/.test(p.relation)?'Him':/^(Wife|Bride|Fiancée)$/.test(p.relation)?'Her':'';if('relation' in p)delete p.relation})}
function render(){migrate();renderNav();const g=$('#gear');if(g)g.classList.toggle('on',view()==='settings');VIEWS[view()]($('#view'))}
window.addEventListener('hashchange',()=>{if(VIEW_ONLY){location.reload();return}if(location.hash.startsWith('#b=')){briefPage();return}if(location.hash.startsWith('#q=')){askPage();return}if(location.hash.startsWith('#s=')){checkShare();return}closeDD();$('#layer').innerHTML='';render();window.scrollTo(0,0)});
const FRAMED=(()=>{try{return window.self!==window.top}catch(e){return true}})();
function confirmBox(title,text,ok,fn){const L=$('#layer');L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal" role="alertdialog" aria-label="${esc(title)}" style="width:min(440px,100%)"><div><h2>${esc(title)}</h2><p class="sub">${esc(text)}</p></div><div class="row" style="justify-content:flex-end"><button class="btn ghost" id="cb-no">Cancel</button><button class="btn gold" id="cb-yes">${esc(ok)}</button></div></div></div>`;
 $('#cb-no').onclick=()=>L.innerHTML='';$('#scrim').onclick=e=>{if(e.target.id==='scrim')L.innerHTML=''};$('#cb-yes').onclick=()=>{L.innerHTML='';fn()};$('#cb-no').focus()}
function blank(){return {people:[],designs:[],finds:[],photos:[],stores:JSON.parse(JSON.stringify(STORES0)),ui:{person:'',design:'',ring:0,compare:[],diffOnly:false,filter:'All',shop:'stores',open:{band:true}}}}
/* ================= Settings ================= */
function settingsDo(v){
 if(v==='guide')guideModal(false);
 if(v==='sample')confirmBox('Load the sample data?','This replaces everything here with the example designs.','Load sample',()=>{const th=S.ui.theme;wipePhotos();S=sample();S.ui.theme=th;save();location.hash='#designs';render();toast('Sample data loaded')});
 if(v==='fresh')confirmBox('Start fresh?','This removes every design, person and saved find so you can enter your own. Download a backup first if you want to keep them.','Start fresh',()=>{const th=S.ui.theme;wipePhotos();S=blank();S.ui.theme=th;save();location.hash='#people';render();toast('All clear. Add who you are designing for.')});
 if(v==='backup'){if(FRAMED){toast('Backups download in the installed app. This preview has downloads turned off.');return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'banded',version:1,exported:new Date().toISOString(),data:{people:S.people,designs:S.designs,finds:S.finds,stores:S.stores,photos:S.photos},images:Object.fromEntries(S.photos.filter(p=>!p.url&&IMG[p.id]).map(p=>[p.id,IMG[p.id]]))},null,2)],{type:'application/json'}));a.download='genorae-backup.json';a.click();toast('Backup downloaded')}
 if(v==='restore')$('#restore-file').click();
 if(v==='signin')authModal('in');if(v==='signup')authModal('up');if(v==='partner')partnerModal();if(v==='ask')askModal();if(v==='signout'||v==='switch')cloudSignOut()}
function settingsActions(){return ['guide',...(CLOUD_ON?(cloud.ready?['ask','partner','signout']:['signin','signup']):['sample']),'backup','restore','fresh']}
function vSettings(el){const u=cloud.user;const name=u&&u.user_metadata&&u.user_metadata.name||'';const since=u&&u.created_at&&!isNaN(new Date(u.created_at))?new Date(u.created_at).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'';
 const row=(t,d,act,label,cls='')=>`<div class="li srow"><div style="min-width:0"><div class="tt">${t}</div><div class="dd">${d}</div></div><button type="button" class="btn sm ${cls}" data-set="${act}">${label}</button></div>`;
 const has=a=>settingsActions().includes(a);
 el.innerHTML=`<div class="narrow settings"><div class="head"><div><div class="eyebrow">Settings</div><h1>${APP}</h1><p class="sub">Every heirloom begins with an idea.</p></div></div>
 ${CLOUD_ON?`<section class="panel block"><header><h2>Account</h2>${cloud.ready?`<span class="muted" style="font-size:13px">${esc($('#sync')&&$('#sync').textContent||'Synced')}</span>`:''}</header>
  ${cloud.ready?`<dl class="kv skv"><dt>Name</dt><dd>${esc(name||'Not set')}</dd><dt>Signed in as</dt><dd style="word-break:break-all">${esc(u.email||'')}</dd>${since?`<dt>Member since</dt><dd>${since}</dd>`:''}</dl>
  <div class="list">${row('Design together','Invite someone by email to share and edit the same designs.','partner','Invite')}${row('Partner questionnaire','Send a short form and get their answers back here.','ask','Open')}</div>`
  :`<div class="list">${row('Sign in','Open your saved designs on this device.','signin','Sign in','gold')}${row('Create an account','Keep designs on every device and share them.','signup','Create')}</div>`}</section>`:''}
 <section class="panel block"><header><h2>Help</h2></header><div class="list">${row('Jewelry guide','A short illustrated guide for every kind of jewelry.','guide','Open guide')}
  <div class="li srow"><div><div class="tt">About ${APP}</div><div class="dd">Design a piece, compare ideas, search for something similar and hand a jeweler a clear brief. Tap the small “i” beside any field for a quick explanation.</div></div></div></div></section>
 <section class="panel block"><header><h2>Your data</h2></header><div class="list">${row('Download a backup','Save a copy of every design, person and photo to this device.','backup','Download')}${row('Restore from a backup','Replace what is here with a backup file.','restore','Restore')}${has('sample')?row('Load sample data','Fill the app with example designs to explore.','sample','Load'):''}${row('Start fresh','Remove every design, person and saved find.','fresh','Start fresh')}</div></section>
 ${cloud.ready?`<div class="savebar"><span class="muted">Signed in as ${esc(u.email||name)}</span><button type="button" class="btn" data-set="signout" id="s-out">Sign out</button></div>`:''}</div>`;
 el.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>settingsDo(b.dataset.set))}
$('#restore-file').onchange=e=>{const file=e.target.files[0];if(!file)return;const fr=new FileReader();fr.onload=()=>{try{const j=JSON.parse(fr.result);const dta=j.data||j;if(!Array.isArray(dta.people)||!Array.isArray(dta.designs))throw 0;
  const b=blank();wipePhotos();S={...b,...dta,ui:{...b.ui,theme:S.ui.theme,person:dta.people[0]?.id||''}};if(!Array.isArray(S.photos))S.photos=[];
  Object.entries(j.images||{}).forEach(([k,v])=>{if(typeof v==='string'&&v.startsWith('data:image/')){IMG[k]=v;idb.put(k,v)}});save();location.hash='#designs';render();toast('Backup restored')}catch(x){toast('That file is not a Genorae backup.')}};fr.readAsText(file);e.target.value=''};


/* ================= Designs ================= */
function vDesigns(el){const FL=['All',...PIECES.filter(p=>S.designs.some(d=>pieceOf(d)===p)),...O.status];const fl=FL.includes(S.ui.filter)?S.ui.filter:'All';
 const list=S.designs.filter(d=>fl==='All'||d.status===fl||pieceOf(d)===fl);
 el.innerHTML=`<div class="head"><div><div class="eyebrow">Designs${S.sample?' · sample data':''}</div><h1>The collection</h1><p class="sub">Each card is one piece or a matched set. Open one to keep designing.</p></div>
 <div class="row hd-actions"><select id="flt" class="filled" style="width:auto" aria-label="Show">${FL.map(f=>`<option value="${f}" ${f===fl?'selected':''}>${f==='All'?'Show all':f}</option>`).join('')}</select><button class="btn" id="new">+ New design</button></div></div>
 ${askBanner()}<div class="grid">${list.map(d=>{const p=person(d.recipient);const f0=resolve(d,0);return `<article class="panel card" data-id="${d.id}" tabindex="0" role="link" aria-label="${esc(d.name)}">
  <div class="plate ${coverOf(d)?'photo':''}"><span class="pill kind">${esc(kindLabel(d))}</span><span class="pill stat st-${esc(d.status)}"><i></i>${esc(d.status)}</span>${coverOf(d)?ph(coverOf(d)):plate(d)}</div>
  <div class="body"><div class="name">${esc(d.name)}</div>${coverOf(d)?`<div class="specs">${esc(summary(f0))}</div>`:''}
  <div class="foot"><span class="muted" style="font-size:12.5px">For ${esc(forNames(d))}</span><span class="price mono">${money(designCost(d))}</span></div></div></article>`}).join('')}</div>
 ${list.length?'':`<div class="panel" style="padding:48px 24px;text-align:center"><h2>${S.designs.length?'Nothing in this view':'Start your first design'}</h2><p class="sub" style="margin:8px auto 0">${S.designs.length?'No designs match. Choose “Show all” to see everything.':'Add who it\'s for under People, then create your first piece.'}</p></div>`}`;
 $('#flt').onchange=e=>{S.ui.filter=e.target.value;save();render()};
 el.querySelectorAll('.card').forEach(c=>{c.onclick=()=>location.hash='#design-'+c.dataset.id;c.onkeydown=e=>{if(e.key==='Enter')location.hash='#design-'+c.dataset.id}});
 $('#new').onclick=()=>newModal();}

const SETS={'Engagement ring + wedding band':['Engagement ring','Wedding band'],'Engagement ring + two bands (sandwich)':['Engagement ring','Wedding band','Wedding band'],'Ring set + partner band':['Engagement ring','Wedding band','Partner band'],'Wedding band + eternity band':['Wedding band','Eternity band'],'Matching pair of bands':['Wedding band','Partner band']};
const TEMPLATES={'Blank':{},'Classic solitaire':{style:'Solitaire',stoneType:'Natural diamond',stoneColor:'Colorless',shape:'Round',carat:'1.00 ct',settingType:'Prong',prongCount:'6 prongs',prongStyle:'Round',headHeight:'Medium',halo:'None',accentCoverage:'None',bandWidth:'2.0 mm',metal:'Platinum',karat:'Platinum 950'},'Halo':{style:'Halo',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Cushion',carat:'1.50 ct',settingType:'Prong',prongCount:'4 prongs',halo:'Single halo',accentStone:'Lab diamond',accentSetting:'Micro-pavé',accentCoverage:'Half way',bandWidth:'1.8 mm',metal:'White gold',karat:'14k'},'Three-stone':{style:'Three-stone',stoneType:'Natural diamond',shape:'Oval',carat:'1.25 ct',sideStones:'Two pears',settingType:'Prong',prongCount:'4 prongs',bandWidth:'2.0 mm',metal:'Yellow gold',karat:'18k'},'Vintage':{style:'Vintage / estate',stoneType:'Natural diamond',shape:'Old mine',carat:'1.00 ct',edge:'Milgrain',gallery:'Filigree',halo:'Single halo',accentCoverage:'Half way',metal:'Yellow gold',karat:'18k',bandWidth:'1.8 mm'},'Simple band':{style:'Plain band',stoneType:'None (plain band)',bandWidth:'4.0 mm',profile:'Half-round',fit:'Comfort fit',metal:'Yellow gold',karat:'14k'}};
/* ================= Ring guide and field help ================= */
const HELP={
 ringType:'What the ring is for, such as an engagement ring or a wedding band. It decides which questions come next.',
 size:'The US size of the finger it will be worn on. Half a size off is noticeable, and some styles, like full eternity bands, cannot be resized later.',
 fit:'The shape of the inside of the band, where it touches the finger. Standard fit is flat inside: lighter, less metal, and it sits close. Comfort fit is rounded inside, so it slides over the knuckle more easily and feels smoother, and is the usual choice for wider bands. Light and heavy comfort fit are less or more rounded. A Euro shank has a squared base that stops a top-heavy ring from spinning. Low dome is a gentle curve on the outside. Sizing beads are two small bumps inside that hold the ring upright. An adjustable shank opens to pass a large knuckle. Comfort fit rings can run about a half size loose, so confirm the size with the jeweler.',
 bandWidth:'How wide the band looks from above, in millimetres. A thin band makes the center stone look larger. A wide band is sturdier and often needs a slightly bigger size.',
 profile:'The shape of the band if you sliced through it, or how it is built near the top. It changes how the ring catches light and how it feels between your fingers.',
 style:'The overall look in a word or two. It is the quickest way to tell a jeweler what you have in mind.',
 pairing:'How this ring sits beside its partner ring. A low setting can stop a straight band sitting flush, which is when a curved or notched band helps.',
 metal:'What the ring is made of. It sets the color, much of the price, how the ring wears over the years and whether it suits sensitive skin.',
 karat:'How much pure gold or platinum is in the mix. Higher purity is richer in color but softer. 14k is tougher for everyday wear, 18k is richer.',
 finish:'The surface texture. Polished is mirror bright. Matte and brushed finishes are softer looking and hide small scratches better.',
 accentMetal:'The metal of the prongs that hold the stone. White prongs make a diamond look whiter, even on a yellow or rose band.',
 edge:'A detail along the edges of the band. Milgrain is a row of tiny beads that gives a vintage look. A bevel gives a crisp, modern line.',
 stoneType:'The gem in the center. Diamond, moissanite and sapphire are hard enough for daily wear. Softer gems are beautiful but need more care.',
 stoneColor:'The body color of the stone, for gems that come in more than one.',
 shape:'The outline of the stone seen from above. Round sparkles the most. Long shapes like oval and pear look larger for their weight.',
 carat:'The weight of the stone, not its width. A one carat round is about 6.5 mm across. Prices jump at round numbers, so 0.90 can look the same as 1.00 for less.',
 colorGrade:'How colorless a diamond is, from D (icy white) down to Z (tinted). G to I looks white to most eyes once set and costs far less than D to F.',
 clarity:'How free the stone is from tiny natural marks inside. VS2 and SI1 usually look clean to the naked eye. Higher grades cost more without looking different.',
 cut:'How well the facets are angled, which decides how much the stone sparkles. Of the four Cs it is the one worth not compromising on.',
 origin:'Where the stone came from. Lab-grown stones are the same material as mined ones and cost much less. They cannot be told apart by eye. The grading report says which it is.',
 cert:'A report from an independent lab that confirms the grades. GIA and IGI are the most widely trusted. Ask for one on any significant stone.',
 orientation:'Which way a long stone points. North-south runs along the finger and is the classic look. East-west runs across it.',
 settingType:'How the stone is held. Prongs show the most stone and let in the most light. A bezel wraps the stone in metal and protects it best.',
 prongCount:'The number of claws holding the stone. Four shows more of the stone. Six is more secure and makes a round stone look rounder.',
 prongStyle:'The shape of the prong tips. A small detail, but it changes how the stone looks up close.',
 headHeight:'How high the stone sits above the finger. High settings catch more light. Low settings snag less and suit busy hands.',
 gallery:'The view from the side, under the stone. This is where quiet details like a hidden halo or filigree live. Pick one and a second field appears, so you can combine up to three.',
 gallery2:'A second detail in the gallery, combined with the first. For example a hidden halo with filigree.',
 gallery3:'A third detail in the gallery, if the design has one.',
 halo:'A ring of small stones around the center stone. It makes the center look larger and adds sparkle.',
 sideStones:'Larger stones set on either side of the center, as in a three stone ring.',
 accentCoverage:'How far small stones run along the band. A full eternity goes all the way around and cannot be resized.',
 accentStone:'What the small stones are. They usually match the center stone, but a colored accent adds character.',
 accentSetting:'How the small stones are held. Pavé uses tiny beads of metal for the most sparkle. Channel sets them between two walls of metal, which is smoother and more secure.',
 accentLayout:'The path the stones follow along the band. A straight row is the classic. Twisted winds two strands around each other, and double or triple rows add width and sparkle.',
 accentCount:'Roughly how many small stones there are. More stones mean more sparkle, more cost and a little more upkeep.',
 accentSize:'The size of each small stone. Smaller stones look delicate. Larger ones look bolder.',
 insideStones:'A stone set on the inside of the band, against the skin. Only the wearer knows it is there.',
 insideStoneType:'Which gem to hide inside the band. A birthstone is a popular choice.',
 insideStonePos:'Where the hidden stone sits.',
 surprise:'A small detail tucked out of sight, made to be discovered by the wearer.',
 source:'Where the prices above came from, so you can tell a firm quote from a rough guess later.',
 jeweler:'The store or jeweler you would buy this design from.',
 leadTime:'How long the ring takes to make. Custom rings usually take about four to six weeks, sometimes longer, so count back from the date you need it.',
 warranty:'What the seller covers after you buy, such as resizing, cleaning and tightening stones.',
 ratio:'The length of the stone divided by its width, for shapes that are not round. A higher number means a longer, slimmer stone. Ovals are most often 1.30 to 1.50.',
 fluorescence:'A glow some diamonds give off under ultraviolet light. It is listed on the grading report. Strong fluorescence can lower the price, and now and then makes a stone look hazy.',
 returns:'How long you have to send the ring back, and whether you get a refund or only an exchange. Custom rings often cannot be returned, so ask first.',
 resizing:'Whether the seller will resize the ring and what it costs. Worth knowing before a surprise proposal.',
 appraisal:'A written statement of what the ring is worth. You need one to insure it, and some sellers include it.',
 insurance:'Whether the ring is insured against loss or damage. Most insurers ask for the grading report and an appraisal.'};
let HELPK='';
const helpTile=k=>`<div class="help" id="h-${k}" role="note">${esc(HELP[k])}</div>`;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.info[data-help]');if(!b)return;e.preventDefault();e.stopPropagation();const k=b.dataset.help;
 document.querySelectorAll('.help').forEach(x=>x.remove());document.querySelectorAll('.info.on').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-expanded','false')});
 if(HELPK===k){HELPK='';return}HELPK=k;b.classList.add('on');b.setAttribute('aria-expanded','true');b.closest('.f').insertAdjacentHTML('beforeend',helpTile(k))},true);
function guideSeen(){try{return localStorage.getItem('banded-guide')==='1'}catch(e){return !!window.__guide}}
function guideDone(){window.__guide=true;try{localStorage.setItem('banded-guide','1')}catch(e){}}
function guideModal(toNew,piece,after){const first=!guideSeen();const L=$('#layer');let step=0;
 const lb=(t,x,y,a)=>`<text x="${x}" y="${y}" text-anchor="${a||'start'}" class="g-lb">${t}</text>`;
 const terms=a=>`<ul class="gs">${a.map(([t,x])=>`<li><b>${t}</b><span>${x}</span></li>`).join('')}</ul>`;
 const cost=n=>`<span class="g-cost" aria-label="Relative cost ${n} of 5">${[1,2,3,4,5].map(j=>`<i class="${j<=n?'on':''}"></i>`).join('')}</span>`;
 const rows=a=>`<ul class="gs">${a.map(([t,n,x])=>`<li><div class="g-row"><b>${t}</b>${cost(n)}</div><span>${x}</span></li>`).join('')}</ul>`;
 const tiles=a=>`<div class="g-tiles">${a.map(([t,svg,x])=>`<div class="g-tile"><svg viewBox="0 0 60 60" aria-hidden="true">${svg}</svg><b>${t}</b><span>${x}</span></div>`).join('')}</div>`;
 const T='transform="translate(30 30) scale(.52) translate(-30 -30)"',T2='transform="translate(30 30) scale(.76) translate(-30 -30)"';
 const sh=(d,step)=>`<path d="${d}" class="g-st"/>${step?`<path d="${d}" class="g-fc" ${T2}/>`:''}<path d="${d}" class="g-fc" ${T}/>`;
 const oct=(x,y,X,Y,c)=>`M${x+c} ${y}H${X-c}L${X} ${y+c}V${Y-c}L${X-c} ${Y}H${x+c}L${x} ${Y-c}V${y+c}Z`;
 const band='<rect x="3" y="25.5" width="54" height="9" rx="4.5" class="g-bd"/>';
 const dots=(xs,y,r)=>xs.map(x=>`<circle cx="${x}" cy="${y}" r="${r}" class="g-dt"/>`).join('');
 const gem=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" class="g-st"/><circle cx="${x}" cy="${y}" r="${(r*.5).toFixed(1)}" class="g-fc"/>`;
 const ringDots=(n,R,r)=>Array.from({length:n},(_,j)=>{const a=j/n*Math.PI*2;return `<circle cx="${(30+R*Math.cos(a)).toFixed(1)}" cy="${(30+R*Math.sin(a)).toFixed(1)}" r="${r}" class="g-dt"/>`}).join('');
 const ring=[
  ['The parts of a ring','Seen from the side. These are the words a jeweler will use.',
   `<svg viewBox="36 24 270 276" class="g-svg" role="img" aria-label="Side view of a ring with its parts labelled">
    <circle cx="160" cy="190" r="74" class="g-ln"/><circle cx="160" cy="190" r="63" class="g-ln"/>
    <path d="M130 102H151M169 102H190M133 111H155M165 111H187" class="g-ln"/>
    <path d="M136 120L122 77Q120 68 129 70M184 120L198 77Q200 68 191 70" class="g-ln g-pr"/>
    <path d="M142 62H178L194 77L160 111L126 77Z" class="g-st"/><path d="M126 77H194M142 62L148 77L160 111L172 77L178 62M160 62L148 77M160 62L172 77" class="g-fc"/>
    <path d="M160 46V59M100 63L120 72M100 103L140 102M206 66H212V120H206M212 93H224M218 142L236 137M234 200H248M98 206H116M136 272V278H184V272" class="g-ld"/>
    ${lb('Center stone',160,38,'middle')}${lb('Prong',96,66,'end')}${lb('Gallery',96,107,'end')}${lb('Head',228,97)}${lb('Shoulder',240,140)}${lb('Shank',252,204)}${lb('Engraving',120,210)}${lb('Sizing area',160,294,'middle')}</svg>`,
   terms([['Center stone','The main gem and the star of the ring.'],['Prong','A small metal claw that grips the stone. Most rings have four or six.'],['Head','Everything that holds the stone above the band. Also called the setting or basket.'],['Gallery','The open space under the stone, seen from the side. Hidden details go here.'],['Shoulder','Where the band rises to meet the head. Side stones and accent stones sit here.'],['Shank','The jeweler\'s word for the band, the circle around the finger.'],['Engraving','Words, dates or symbols cut into the inside of the band.'],['Sizing area','The plain bottom of the band, where a jeweler cuts in to resize it. Stones all the way around leave no room for that.']])],
  ['The parts of a stone','A cut stone from the side. The top gathers light and the bottom sends it back.',
   `<svg viewBox="-14 0 334 232" class="g-svg st" role="img" aria-label="Side view of a cut stone with its parts labelled">
    <path d="M118 50H202L242 88V94L160 196L78 94V88Z" class="g-st"/>
    <path d="M78 88H242M78 94H242M97 70L132 66L160 70L188 66L223 70M118 50L132 66L146 50L160 70L174 50L188 66L202 50M97 70L105 88L132 66L160 88L188 66L215 88L223 70M105 94L160 196L215 94M160 94L148 150L160 196L172 150L160 94M105 94L148 150M215 94L172 150" class="g-fc"/>
    <path d="M118 50H202L242 88V94L160 196L78 94V88Z" class="g-ln"/>
    <path d="M118 42V36H202V42M70 50H62V88H70M70 96H62V196H70M246 91H258M160 200V210" class="g-ld"/>
    ${lb('Table',160,28,'middle')}${lb('Crown',56,73,'end')}${lb('Pavilion',56,150,'end')}${lb('Girdle',262,95)}${lb('Culet',160,224,'middle')}</svg>`,
   terms([['Table','The flat top. It is the window into the stone.'],['Crown','The angled top section. It splits light into flashes of color.'],['Girdle','The widest edge, where the setting grips the stone.'],['Pavilion','The cone underneath. It reflects light back up through the top.'],['Culet','The tiny point at the very bottom.'],['Facets','The small flat faces cut all over the stone. Their angles decide the sparkle.']])
   +`<div class="help"><b>The four Cs.</b> Cut is the sparkle, color is how white the stone looks, clarity is how clean it is inside, and carat is its weight.</div>`],
  ['Stone shapes','The outline of the stone seen from above. These ten cover almost every ring you will see.',
   tiles([['Round',sh('M30 5A25 25 0 1 1 29.9 5Z'),'The classic. Most sparkle, highest price.'],['Oval',sh('M30 3C42 3 48 16 48 30S42 57 30 57S12 44 12 30S18 3 30 3Z'),'Looks larger and lengthens the finger.'],['Princess',sh('M8 8H52V52H8Z'),'Square with sharp corners. Modern.'],['Cushion',sh('M20 7H40Q53 7 53 20V40Q53 53 40 53H20Q7 53 7 40V20Q7 7 20 7Z'),'Soft, rounded square. Romantic.'],['Emerald',sh(oct(12,4,48,56,7),1),'Long steps like a hall of mirrors. Elegant.'],['Pear',sh('M30 3C42 20 49 30 49 38A19 19 0 0 1 11 38C11 30 18 20 30 3Z'),'A teardrop. Usually worn with the point toward the fingertip.'],['Marquise',sh('M30 2Q53 30 30 58Q7 30 30 2Z'),'Pointed at both ends. Looks the largest.'],['Radiant',sh(oct(11,5,49,55,8)),'Emerald outline with brilliant sparkle.'],['Asscher',sh(oct(7,7,53,53,11),1),'A square emerald cut. Art Deco.'],['Heart',sh('M30 55C6 37 5 20 15 12C23 6 30 13 30 19C30 13 37 6 45 12C55 20 54 37 30 55Z'),'Sentimental and unmistakable.']]),
   `<div class="help">Round costs the most per carat. Long shapes like oval, pear and marquise look bigger for the same weight and usually cost less.</div>`],
  ['Ring styles','The most popular builds, seen from above. A style is mostly about what surrounds the center stone.',
   tiles([['Solitaire',band+gem(30,30,11),'One stone, nothing else. Timeless.'],['Halo',band+ringDots(12,14.5,2.3)+gem(30,30,9.5),'Small stones circle the center so it looks larger.'],['Three stone',band+gem(12.5,30,6.5)+gem(47.5,30,6.5)+gem(30,30,10),'A center with a stone each side.'],['Pavé',band+dots([7,12,17,43,48,53],30,2)+gem(30,30,10),'Tiny stones along the band for extra sparkle.'],['Bezel',band+'<circle cx="30" cy="30" r="13" class="g-bd"/>'+gem(30,30,9.5),'Metal wraps the stone. Sleek and protective.'],['Toi et moi',band+gem(22,25,8.5)+`<path d="M38 24C44 30 46 35 46 38A8 8 0 0 1 30 38C30 35 32 30 38 24Z" class="g-st" transform="rotate(-25 38 34)"/>`,'Two stones side by side. "You and me".'],['Eternity band',band+dots([8,13.5,19,24.5,30,35.5,41,46.5,52],30,2.1),'Stones all the way around. Often a wedding band.'],['Plain band',band+'<path d="M8 30H52" class="g-fc"/>','Just metal. Classic for wedding bands.']]),
   `<div class="help">More small stones mean more sparkle, more cost and a little more upkeep. A solitaire puts the whole budget into one stone.</div>`],
  ['Metals and karat','Karat, with a k, says how pure the gold is, counted in parts out of 24.',
   `<div class="help">24k is pure gold. It is too soft to wear every day, so it is mixed with stronger metals. The number tells you how much is gold, and there is nothing above 24.</div>`+
   rows([['10k gold',1,'41.7% gold. The least expensive and the palest in color. Hard wearing.'],['14k gold',2,'58.3% gold. The everyday favorite: good color, and more durable than 18k.'],['18k gold',3,'75% gold. Richer color and a little softer.'],['Platinum',4,'95% platinum. Naturally white, heavy and kind to sensitive skin. A platinum ring usually costs more than the same ring in gold.'],['22k gold',4,'91.7% gold. Very rich and soft. Rare for rings that hold stones.']])+
   `<div class="help"><b>Color does not change the price.</b> Yellow, white and rose gold cost the same at the same karat. White gold has a bright rhodium coating that needs redoing every one to three years. Rose gold gets its color from copper.</div><p class="fnote" style="margin:0">Dots show cost compared with the others. Carat with a c is a different thing: it is the weight of a stone.</p>`],
  ['Stones and what they cost','Which gem you choose changes the price more than anything else on the ring.',
   rows([['Natural diamond',5,'Mined from the earth. The hardest gem and the most expensive.'],['Ruby',4,'The red gem. Very hard. Fine ones are rare and costly.'],['Emerald',4,'Rich green. Softer and chips more easily, so it needs a protective setting.'],['Sapphire',3,'Usually blue, but comes in most colors. Very hard, great for daily wear.'],['Lab diamond',2,'A real diamond grown in a lab. Looks identical and often costs around a quarter of the price.'],['Moissanite',1,'Looks like a diamond with more rainbow flashes. Nearly as hard, and far cheaper.'],['Morganite and aquamarine',1,'Soft pink and pale blue. Affordable, but they scratch more easily.']])+
   `<div class="help"><b>Within one kind of stone,</b> carat weight moves the price most, then cut, color and clarity. A lab diamond in place of a natural one is the single biggest saving.</div><p class="fnote" style="margin:0">A rough guide for stones of similar size and quality. Real prices vary.</p>`],
  ['Before you buy','Eight questions worth asking any jeweler. You can record the answers under Cost & sourcing in each design.',
   terms([['Is the stone certified?','Ask for a grading report from an independent lab such as GIA or IGI, and check you receive it with the ring.'],['What is the return policy?','How many days, and is it a refund or only an exchange? Custom rings often cannot be returned.'],['Can it be resized, and what does that cost?','Some designs, like full eternity bands, cannot be resized at all.'],['What does the warranty cover?','Ask about tightening stones, replacing lost accent stones, polishing and replating white gold.'],['Does it come with an appraisal?','You will need one to insure the ring.'],['How long will it take?','Custom rings usually take about four to six weeks, sometimes longer.'],['Has the stone been treated?','Some stones are treated to improve color or clarity. It should be disclosed and it lowers the value.'],['Can I see it first?','Ask for photos, a video or a drawing of a custom design before it is made.']])
   +`<div class="help">If you are guessing a ring size, guess slightly large. Making a ring smaller is easier than making it bigger.</div>`],
  ['What you will choose','A design is built in sections, top to bottom. Nothing is required, so skip anything you are not sure about yet.',
   terms([['Fit & band','Ring size, width and the shape of the band.'],['Metal','Color, purity and finish.'],['Center stone','The gem, its shape and size, and its quality grades.'],['Setting & head','How the stone is held and how high it sits.'],['Accent stones','A halo, side stones or stones along the band.'],['Hidden details','Stones and surprises only the wearer sees.'],['Engravings','Words, dates and symbols.'],['Cost & sourcing','The price breakdown, where to buy and how long it takes.']])+
   `<div class="help">Tap the <span class="info" aria-hidden="true" style="margin:0 3px;cursor:default;display:inline-grid;vertical-align:-3px">i</span> beside any field for a short explanation. This guide is always under Settings at the top, with a guide for every kind of jewelry.</div>`]];
 /* ---- other jewelry ---- */
 const el=(cx,cy,rx,ry,c='g-ln')=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="${c}"/>`;
 const ci=(cx,cy,r,c='g-ln')=>`<circle cx="${cx}" cy="${cy}" r="${r}" class="${c}"/>`;
 const ln=(d,c='g-ln')=>`<path d="${d}" class="${c}"/>`;
 const seq=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const eDots=(n,rx,ry,r,c='g-dt')=>seq(n,j=>{const a=j/n*Math.PI*2;return ci((30+rx*Math.cos(a)).toFixed(1),(30+ry*Math.sin(a)).toFixed(1),r,c)});
 const plated=['Solid, filled or plated','How much gold is really in the piece. This changes the price and how long it lasts more than the color does.',
  rows([['Solid gold',5,'Gold alloy all the way through. Lasts for generations and can be repaired and polished.'],['Gold filled',3,'A thick layer of gold bonded over brass, at least 5% of the weight. Lasts years with care.'],['Gold vermeil',2,'A layer of gold over sterling silver. Good value, but the gold wears thin with daily use.'],['Gold plated',1,'A very thin layer of gold over a base metal. It wears off and cannot be repaired well.'],['Sterling silver',1,'92.5% silver. Affordable and bright, but it tarnishes and needs polishing.']])+
  `<div class="help">For a piece worn every day, solid 14k gold or platinum is the safe choice. Hollow pieces are lighter and cheaper than solid ones of the same size, but they dent more easily.</div>`];
 const ask=(what)=>['Before you buy','Questions worth asking before you order. You can record the answers under Cost & sourcing in each design.',
  terms([['Is it solid, filled or plated?','Ask for the metal and the karat in writing.'],['Are the stones certified?','Larger diamonds should come with a report from a lab such as GIA or IGI. Small accent stones usually do not.'],['What is the return policy?','How many days, and is it a refund or only an exchange? Custom and engraved pieces often cannot be returned.'],['Can it be adjusted later?',what],['What does the warranty cover?','Ask about broken clasps, lost stones and polishing.'],['How long will it take?','Made to order pieces often take a few weeks.']])];
 const cable=seq(6,j=>el(5+j*10,30,j%2?4:6.5,j%2?1.6:4));
 const chains=tiles([['Cable',cable,'Plain oval links. The classic all-rounder.'],['Rolo',seq(6,j=>j%2?el(5+j*10,30,3.5,1.6):ci(5+j*10,30,6)),'Round links. A little bolder than cable.'],['Box',seq(6,j=>`<rect x="${1+j*10}" y="25.5" width="8" height="9" class="g-ln"/>`),'Square links. Strong, and good for pendants.'],['Curb',seq(6,j=>`<ellipse cx="${5+j*10}" cy="30" rx="7" ry="4" transform="rotate(-28 ${5+j*10} 30)" class="g-ln"/>`),'Flat, twisted links that lie smooth. Popular for men.'],['Figaro',el(4,30,3.2,2.6)+el(11,30,3.2,2.6)+el(18,30,3.2,2.6)+el(31,30,9,3.6)+el(44,30,3.2,2.6)+el(51,30,3.2,2.6)+el(58,30,3.2,2.6),'Three short links, then one long one.'],['Rope','<rect x="1" y="25" width="58" height="10" rx="5" class="g-ln"/>'+seq(8,j=>ln(`M${4+j*7} 35Q${7+j*7} 30 ${10+j*7} 25`,'g-fc')),'Twisted strands. Strong and catches the light.'],['Wheat',seq(7,j=>ln(`M${2+j*8} 24L${8+j*8} 30L${2+j*8} 36`)),'Braided links. Strong and smooth.'],['Snake','<rect x="1" y="26.5" width="58" height="7" rx="3.5" class="g-ln"/>'+seq(13,j=>ln(`M${6+j*4} 26.5V33.5`,'g-fc')),'A smooth tube. Sleek, but it can kink.'],['Paperclip',seq(3,j=>`<rect x="${1+j*20}" y="25.5" width="18" height="9" rx="4.5" class="g-ln"/>`)+ln('M17 30H23M37 30H43','g-ln'),'Long open links. Modern and light.'],['Herringbone','<rect x="1" y="24" width="58" height="12" rx="1.5" class="g-ln"/>'+seq(9,j=>ln(`M${4+j*6} 24L${8+j*6} 30L${4+j*6} 36`,'g-fc')),'Flat and liquid looking. Kinks easily, so store it flat.']]);
 const necklace=[
  ['Necklace lengths','Where each standard length sits on most women. Men usually wear 20 to 24 inches.',
   `<svg viewBox="20 0 260 236" class="g-svg nk" role="img" aria-label="Necklace lengths shown on a neckline">
    <path d="M122 0C120 30 128 46 136 52L134 84Q112 98 62 106Q38 110 32 136V236M178 0C180 30 172 46 164 52L166 84Q188 98 238 106Q262 110 268 136V236" class="g-ln"/>
    ${[98,114,134,164,216].map(L=>{const c=84+(L-84)/.75,w=10+(L-84)*.5;return ln(`M134 84C${(150-w).toFixed(0)} ${c.toFixed(0)} ${(150+w).toFixed(0)} ${c.toFixed(0)} 166 84`,'g-ld')}).join('')}
    ${[98,114,134,164,216].map((L,j)=>ci(150,L,7,'g-mk')+`<text x="150" y="${L+3.8}" text-anchor="middle" class="g-mt">${j+1}</text>`).join('')}</svg>`,
   terms([['1 · Collar, 14 in','Sits high around the neck.'],['2 · Choker, 16 in','Rests at the base of the neck.'],['3 · Princess, 18 in','On the collarbone. The most common length and the best for a pendant.'],['4 · Matinee, 20 to 24 in','Between the collarbone and the bust.'],['5 · Opera, 28 to 36 in','Long, at or below the bust. Can be doubled.']])+
   `<div class="help">Not sure of the length? Measure a necklace they already wear, laid flat from end to end. An adjustable chain covers two lengths.</div>`],
  ['Chain styles','The pattern of the links. It changes the look, the strength and how easily it tangles.',chains,
   `<div class="help">For a pendant, choose cable, box or wheat. Chains thinner than about 1 mm are delicate and can snap under a heavy pendant.</div>`],
  ['Necklace types','The most common builds and the words a jeweler will use.',
   terms([['Pendant','A charm or stone that hangs from the chain.'],['Solitaire pendant','One stone on a fine chain. The necklace version of a solitaire ring.'],['Station','Stones or beads spaced evenly along the chain.'],['Tennis or rivière','A full line of matched stones all the way around.'],['Lariat or Y necklace','A long drop at the front, with no pendant.'],['Locket','Opens to hold a photo or a note.'],['Bail','The small loop that connects a pendant to the chain.']])],
  ['Clasps','How it fastens. Worth choosing with care on anything valuable.',
   terms([['Lobster','A spring-loaded hook. The most secure everyday clasp.'],['Spring ring','A small round ring with a spring. Common on fine chains, a little fiddly.'],['Box clasp','A tab that clicks into a box. Used on tennis necklaces and bracelets, often with a safety catch.'],['Toggle','A bar through a ring. Easy to put on and part of the design.'],['Magnetic','The easiest to fasten, but the least secure.']])],
 ];
 const bracelet=[
  ['Bracelet types','The main styles, and how each one goes on.',
   tiles([['Tennis',el(30,30,24,14)+eDots(18,24,14,2.3),'A flexible line of matched stones.'],['Bangle',el(30,30,25,15)+el(30,30,21,11.5),'A rigid circle that slides over the hand.'],['Cuff',ln('M22 43C-2 40 0 18 30 17C60 18 62 40 38 43')+ln('M24 39.5C8 37 8 22 30 21C52 22 52 37 36 39.5'),'Rigid with an opening. Slips on from the side.'],['Chain',seq(14,j=>{const a=j/14*Math.PI*2;return `<ellipse cx="${(30+24*Math.cos(a)).toFixed(1)}" cy="${(30+14*Math.sin(a)).toFixed(1)}" rx="4.6" ry="2.4" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${(30+24*Math.cos(a)).toFixed(1)} ${(30+14*Math.sin(a)).toFixed(1)})" class="g-ln"/>`}),'Links, from dainty to chunky.'],['Charm',el(30,26,24,13)+ln('M14 36V42M30 39V46M46 36V42')+ci(14,44.5,2.5,'g-dt')+ci(30,48.5,2.5,'g-dt')+ci(46,44.5,2.5,'g-dt'),'A chain that carries charms you add over time.'],['Bolo',el(30,26,23,13)+ci(30,39,3.2,'g-st')+ln('M28 42L24 54M32 42L36 54')+ci(24,55,1.6,'g-dt')+ci(36,55,1.6,'g-dt'),'A sliding bead adjusts it to any wrist.'],['Beaded',eDots(14,23,13.5,4,'g-st'),'Beads or pearls on a strand.'],['Link',seq(8,j=>{const a=j/8*Math.PI*2;const x=(30+23*Math.cos(a)).toFixed(1),y=(30+14*Math.sin(a)).toFixed(1);return `<rect x="${(x-6).toFixed(1)}" y="${(y-3.5).toFixed(1)}" width="12" height="7" rx="3.5" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${x} ${y})" class="g-ln"/>`}),'Larger, heavier links. A bold look.']])],
  ['Finding the size','Measure the wrist, then add room for how it should sit.',
   terms([['1. Measure the wrist','Wrap a soft tape, or a strip of paper, just above the wrist bone. Note the number.'],['2. Add room','Add a quarter to half an inch for a snug fit, three quarters for comfortable, and about one inch for loose.'],['Typical sizes','Most women wear about 7 inches and most men about 8.'],['Bangles are different','A bangle has to pass over the hand. Tuck the thumb in and measure around the widest part of the hand.']])+
   `<div class="help">Enter the wrist measurement in the design and choose the fit. The jeweler adds the extra length.</div>`],
  ['Clasps and safety','A bracelet takes more knocks than any other piece.',
   terms([['Box clasp','Standard on tennis bracelets. Look for one with a safety catch.'],['Figure-eight safety catch','A small wire loop that snaps over the clasp as a backup.'],['Safety chain','A short chain that keeps the bracelet on the wrist if the clasp opens.'],['Lobster','The usual choice for chain and charm bracelets.']])],
 ];
 const drop=(x,y1,y2)=>ln(`M${x} ${y1}V${y2}`);
 const earrings=[
  ['Earring types','The main styles, from closest to the ear to the longest.',
   tiles([['Studs',gem(30,30,10),'One stone or shape that sits on the lobe.'],['Hoops',ci(30,33,19)+ln('M30 14V9'),'A full circle through the ear, small to large.'],['Huggies',ci(30,30,11)+ci(30,30,7),'Small, thick hoops that hug the lobe.'],['Drops',ci(30,10,3,'g-dt')+drop(30,13,24)+`<path d="M30 24C36 34 39 39 39 43A9 9 0 0 1 21 43C21 39 24 34 30 24Z" class="g-st"/>`,'A piece that hangs just below the lobe and stays still.'],['Dangles',ci(30,8,3,'g-dt')+drop(30,11,19)+ci(30,23,4,'g-st')+drop(30,27,36)+ci(30,43,7,'g-st'),'Longer, and they swing as you move.'],['Chandeliers',ci(30,8,3,'g-dt')+ln('M30 11V16M12 34Q30 4 48 34')+ln('M12 34V42M21 28V46M30 24V52M39 28V46M48 34V42')+ci(12,44,2,'g-dt')+ci(21,48,2,'g-dt')+ci(30,54,2,'g-dt')+ci(39,48,2,'g-dt')+ci(48,44,2,'g-dt'),'Tiered and dramatic. For evenings.'],['Climbers',ln('M18 50Q22 26 44 10','g-fc')+ci(18,50,5.5,'g-st')+ci(22,38,4.5,'g-st')+ci(29,26,3.6,'g-st')+ci(37,16,2.8,'g-st')+ci(44,10,2,'g-st'),'A row that follows the edge of the ear upward.'],['Jackets',gem(30,20,8)+ln('M14 30Q30 52 46 30','g-fc')+ci(14,32,3,'g-dt')+ci(20,40,3,'g-dt')+ci(30,44,3,'g-dt')+ci(40,40,3,'g-dt')+ci(46,32,3,'g-dt'),'A frame that sits behind a stud and peeks out below.'],['Threaders',ln('M24 8V44Q30 52 36 44V22')+ln('M21 8H27'),'A fine chain that threads through the ear.']])],
  ['Earring backs','What holds the earring in. The right back is what stops you losing one.',
   terms([['Push back','A small clutch that slides on. The standard, and the easiest to lose.'],['Screw back','The back twists onto a threaded post. Secure, and the usual choice for diamond studs.'],['Locking back','Clicks onto a notched post and releases with a squeeze. The most secure for valuable studs.'],['Lever back','A hinged wire that closes behind the lobe. Common on drops.'],['French hook','An open curved wire. Simple and light, but it can slip out.'],['Flat back','A flat disc behind the ear with the front pushed in. Comfortable to sleep in.']])],
  ['Size and weight','The numbers that matter when comparing pairs.',
   terms([['Total weight','Studs are usually sold by total carat weight for the pair. A 1 carat total pair is two half carat stones.'],['Hoop size','Measured across the outside. 10 to 15 mm hugs the lobe, 20 to 30 mm is a classic hoop, and 40 mm and over is a statement.'],['Weight','Heavy earrings pull on the lobe and can stretch it over time. Hollow hoops are lighter than solid ones.']])+
   `<div class="help"><b>Sensitive ears?</b> Nickel causes most reactions. Choose solid 14k gold or higher, platinum, titanium or niobium, and avoid plated posts.</div>`],
 ];
 const post=(d)=>gem(30,14,7)+ln(d);
 const nose=[
  ['Nose ring types','The shape of the part that goes through the piercing decides how it stays in.',
   tiles([['Nose bone',post('M30 21V44')+ci(30,46.5,2.6),'A straight post with a tiny ball on the end.'],['L-shape',post('M30 21V40H46'),'A post with a right-angle bend. Easy to put in.'],['Nose screw',post('M30 21V36C30 48 46 48 44 38'),'A curled post that twists in and stays put.'],['Flat back',post('M30 21V44')+ln('M22 45H38','g-ln g-pr'),'A flat disc inside the nose. The most comfortable.'],['Seamless hoop',ln('M33.5 12.3A18 18 0 1 0 38 14'),'A plain ring with a tiny gap that bends closed.'],['Clicker',ci(30,30,18)+ln('M16 18.5A18 18 0 0 1 44 18.5','g-ln g-pr'),'A hinged ring that clicks shut. Easy to change.'],['Captive bead',ln('M35 12.7A18 18 0 1 1 25 12.7')+ci(30,12,4.5,'g-st'),'A ring held closed by a small bead.'],['Septum horseshoe',ln('M17 14A18 18 0 1 0 43 14')+ci(17,14,3.4,'g-st')+ci(43,14,3.4,'g-st'),'An open curve with a ball on each end.']])],
  ['Gauge and size','Three numbers make a nose ring fit. A piercer can confirm all three.',
   terms([['Gauge','How thick the post is. A higher number is thinner. Nostril piercings are usually 20 or 18 gauge, and a septum is usually 16.'],['Hoop diameter','Measured across the inside. 8 mm is the most common for a nostril. Smaller sits snug and larger hangs lower.'],['Post length','About 6 to 7 mm suits most nostrils.'],['Stone size','1.5 to 2 mm is subtle. 3 mm and up is easy to notice.']])+
   `<div class="help">If you can, read the size from a ring they already wear, or ask the piercer who did it.</div>`],
  ['Safe metals','A piercing is in contact with skin all day, so the metal matters more here than anywhere else.',
   rows([['Solid 14k or 18k gold',4,'Safe when it is solid and nickel free. Not plated.'],['Platinum',5,'Very safe and very durable.'],['Implant grade titanium',2,'What piercers use for new piercings. Light and nickel free.'],['Niobium',2,'Similar to titanium and safe for sensitive skin.'],['Surgical steel',1,'Common and cheap, but it contains some nickel.'],['Sterling silver',1,'Not recommended in the nose. It tarnishes and can mark the skin.']])+
   `<div class="help">Wait until a piercing has fully healed before changing the jewelry. A nostril usually takes four to six months and a septum two to three.</div>`],
 ];
 const anklet=[
  ['Anklet basics','An anklet is built like a bracelet but takes harder wear.',
   terms([['Size','Measure the ankle just above the bone and add half an inch to an inch. Most are 9 to 10 inches.'],['Fit','It should move freely but not slip over the heel.'],['Chain','Choose a sturdier chain than you would for a necklace. Cable, rope and figaro hold up well.'],['Clasp','A lobster clasp with a short extender chain is the most practical.'],['Charms and stones','Keep them small and low so they do not catch on shoes or hems.']])],
  ['Chain styles','The pattern of the links.',chains],
 ];
 const BOOKS={'Rings':ring,'Necklaces':[...necklace,ring[4],plated,ring[5],ask('Chains can be shortened or lengthened, and most clasps can be replaced.')],'Bracelets':[...bracelet,ring[4],plated,ring[5],ask('Chain and tennis bracelets can have links added or removed. Bangles and cuffs usually cannot be resized.')],'Earrings':[...earrings,ring[4],plated,ring[2],ring[5],ask('Backs can be swapped for a more secure type, and posts can be changed.')],'Nose rings':[...nose,ask('A nose ring cannot be resized, so check gauge, diameter and post length before ordering.')],'Anklets':[...anklet,ring[4],plated,ask('Chains can be shortened, or lengthened with an extender.')]};
 const BOOK_FOR={'Necklace':'Necklaces','Bracelet':'Bracelets','Earrings':'Earrings','Nose ring':'Nose rings','Anklet':'Anklets'};
 let book=BOOK_FOR[piece]||'Rings';let pages=BOOKS[book];
 const close=()=>{guideDone();L.innerHTML='';if(after)after();else if(toNew)newModal()};
 const draw=()=>{const [t,s,...body]=pages[step];const last=step===pages.length-1;
  L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal guide" role="dialog" aria-label="Jewelry guide"><div><div class="row" style="justify-content:space-between;flex-wrap:nowrap;min-height:30px"><div class="eyebrow" style="white-space:nowrap">${book} · ${step+1} of ${pages.length}</div><button type="button" class="btn sm" id="g-skip">${toNew&&!after?'Skip guide':'Close'}</button></div><h2 style="font-size:30px;margin-top:6px">${t}</h2><p class="sub" style="margin-top:6px">${s}</p></div>
   ${body.join('')}
   ${false?'':`<div class="form2 g-pick"><div class="f"><label for="g-book">Guide for</label><select id="g-book" class="filled">${Object.keys(BOOKS).map(b=>`<option ${b===book?'selected':''}>${b}</option>`).join('')}</select></div><div class="f"><label for="g-jump">Jump to</label><select id="g-jump" class="filled">${pages.map((p,j)=>`<option value="${j}" ${j===step?'selected':''}>${j+1}. ${p[0]}</option>`).join('')}</select></div></div>`}
   <div class="row g-nav"><span style="flex:1"></span>${step?'<button type="button" class="btn" id="g-back">Back</button>':''}<button type="button" class="btn gold" id="g-next">${last?(toNew&&!after?'Start designing':'Done'):'Next'}</button></div></div></div>`;
  const sk=$('#g-skip');if(sk)sk.onclick=close;const bk=$('#g-back');if(bk)bk.onclick=()=>{step--;draw()};
  const jp=$('#g-jump');if(jp)jp.onchange=()=>{step=+jp.value;draw()};const bk2=$('#g-book');if(bk2)bk2.onchange=()=>{book=bk2.value;pages=BOOKS[book];step=0;draw()};
  $('#g-next').onclick=()=>{if(last)close();else{step++;draw()}};
  $('#scrim').onclick=e=>{if(e.target.id==='scrim'){guideDone();L.innerHTML='';if(after)after()}};
  L.querySelector('.modal').scrollTop=0};
 draw()}
const BAND_TYPES=['Men\'s wedding band','Wedding band','Anniversary band','Eternity band'];const BAND_TPL=['Blank','Simple band'];const MALE_RINGS=[...BAND_TYPES,'Signet ring','Stacking ring','Birthstone ring'];
const sexOf=id=>(person(id)||{}).sex||'';const isMale=id=>sexOf(id)==='Him';const FORWHO={Myself:'for myself',Her:'for her',Him:'for him'};
function newModal(pre){if(!S.people.length){toast('Add who it is for under People first.');location.hash='#people';return}if(!guideSeen()){guideModal(true);return}pre=pre||{};let piece=PIECES.includes(pre.piece)?pre.piece:'Engagement ring';const L=$('#layer');
 L.innerHTML=`<div class="scrim" id="scrim"><form class="panel modal" id="nf"><div><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div class="eyebrow">New design</div><button type="button" class="btn ghost sm" id="n-guide" style="padding:0">Guide</button></div><h2 style="font-size:30px">What are you designing?</h2></div>
 <div class="pieces" role="radiogroup" aria-label="Jewelry type">${PIECES.map(p=>`<button type="button" role="radio" data-p="${p}" aria-checked="false">${picon(p,26)}<b>${p}</b></button>`).join('')}</div>
 <div class="f"><label for="n-person">Who is it for</label><select id="n-person">${S.people.map(p=>`<option value="${p.id}" ${p.id===pre.person?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div>
 <div class="f"><label for="n-who"><span>Designing</span><span class="hint">sets which choices are offered</span></label><select id="n-who" class="filled"><option value="Myself">For myself</option><option value="Her">For her</option><option value="Him">For him</option></select></div>
 <div class="f" id="n-setw" hidden><label for="n-set">Set includes</label><select id="n-set">${Object.keys(SETS).map(s=>`<option>${s}</option>`).join('')}</select></div>
 <div class="f" id="n-typew" hidden><label for="n-type">Ring type</label><select id="n-type"></select></div>
 <div class="f" id="n-tplw"><label for="n-tpl">Start from</label><select id="n-tpl"></select></div>
 <p class="err" id="n-err" hidden></p>
 <div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" id="n-cancel">Cancel</button><button class="btn gold">Create design</button></div></form></div>`;
 const set=(el,list)=>{el.innerHTML=list.map(x=>`<option>${esc(x)}</option>`).join('');el.dispatchEvent(new Event('dd-sync'))};
 const him=()=>{const v=$('#n-who').value;return v==='Him'||(v==='Myself'&&isMale($('#n-person').value))};
 const fit=()=>{const m=him();const hide=m?['Engagement ring','Ring set']:[];if(hide.includes(piece))piece='Wedding band';
  L.querySelectorAll('[data-p]').forEach(b=>{b.hidden=hide.includes(b.dataset.p);const on=b.dataset.p===piece;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
  $('#n-setw').hidden=piece!=='Ring set';const tw=piece==='Wedding band'||piece==='Other ring';$('#n-typew').hidden=!tw;
  if(tw)set($('#n-type'),piece==='Wedding band'?(m?BAND_TYPES:['Wedding band','Eternity band','Anniversary band']):(m?MALE_RINGS.filter(x=>!BAND_TYPES.includes(x)):OTHER_RINGS));
  const tp=piece==='Engagement ring'||piece==='Ring set'?Object.keys(TEMPLATES).filter(k=>k!=='Simple band'):RING_PIECES.includes(piece)?BAND_TPL:Object.keys(PIECE_TPL[piece]);
  set($('#n-tpl'),tp);$('#n-tplw').hidden=tp.length<2;$('#n-err').hidden=true};
 L.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{piece=b.dataset.p;fit()});
 const who=()=>{const sx=sexOf($('#n-person').value);$('#n-who').value=pre.forWho||(sx==='Him'?'Him':'Her');$('#n-who').dispatchEvent(new Event('dd-sync'));fit()};
 $('#n-person').onchange=()=>{pre.forWho='';who()};$('#n-who').onchange=fit;who();
 $('#n-cancel').onclick=()=>L.innerHTML='';$('#n-guide').onclick=()=>{const st={piece,person:$('#n-person').value,forWho:$('#n-who').value};guideModal(false,piece,()=>newModal(st))};$('#scrim').onclick=e=>{if(e.target.id==='scrim')L.innerHTML=''};
 $('#nf').onsubmit=e=>{e.preventDefault();const pid=$('#n-person').value;const p=person(pid);const ring=RING_PIECES.includes(piece);const m=him();
  if(ring&&!p.size){const er=$('#n-err');er.textContent=`Add a ring size for ${p.name} under People first. A ring needs it.`;er.hidden=false;return}
  const kind=piece==='Ring set'?'set':'single';const blankCost=()=>({center:'',setting:'',accents:'',band:'',engraving:'',other:''});let rings;
  if(ring){const tpl=TEMPLATES[$('#n-tpl').value]||{};const roles=kind==='set'?SETS[$('#n-set').value]:[piece==='Engagement ring'?'Engagement ring':$('#n-type').value];
   const me=S.people.find(x=>x.id!==pid&&x.size);
   rings=roles.map((role,i)=>{const his=role==='Partner band'&&!!me;const f=i===0?{...tpl}:(tpl.metal?{metal:tpl.metal,karat:tpl.karat}:{});
    f.ringType=role==='Partner band'?'Wedding band':role;
    if(role!=='Engagement ring'&&!/Signet|Cocktail|Birthstone|Promise/.test(role)){f.stoneType=f.stoneType||'None (plain band)';f.bandWidth=f.bandWidth&&i===0&&!m?f.bandWidth:(his||(kind==='single'&&m)?'6.0 mm':'2.0 mm')}
    f.size=his?me.size:p.size;return {role,recipient:his?me.id:undefined,f,eng:[],cost:blankCost()}})}
  else{const f={...(PIECE_TPL[piece][$('#n-tpl').value]||{})};const sk=SIZEKEY[piece];if(sk&&p[sk])f[sk]=p[sk];rings=[{role:piece,f,eng:[],cost:blankCost()}]}
  const d={id:'d'+uid(),piece,forWho:$('#n-who').value,name:kind==='set'?'New set for '+p.name:'New '+rings[0].role.toLowerCase().replace("men's ",''),kind,recipient:pid,status:'Idea',rating:0,notes:'',sharedKeys:kind==='set'?['metal','karat','finish','size']:[],shared:{},rings};
  if(kind==='set'){const tpl=TEMPLATES[$('#n-tpl').value]||{};d.sharedKeys.forEach(k=>{d.shared[k]=k==='size'?p.size:(tpl[k]||'')})}
  S.designs.push(d);S.ui.ring=0;save();L.innerHTML='';location.hash='#design-'+d.id;if(ring)toast(`Size ${p.size} filled in from ${p.name}'s profile`)};}

/* ================= Designer ================= */
/* The usual pick for each dropdown, from general jewelry-trade norms. A guide for anyone who wants the standard choice. */
const COMMON={fit:['Comfort fit'],profile:['Half-round'],style:['Solitaire'],pairing:['Flush fit with partner ring'],metal:['Yellow gold','White gold'],karat:['14k'],finish:['High polish'],accentMetal:['Same as band'],edge:['Plain'],stoneType:['Natural diamond','Lab diamond'],stoneColor:['Colorless'],shape:['Round','Oval'],carat:['1.00 ct','1.50 ct'],colorGrade:['G','H'],clarity:['VS1','VS2'],cut:['Excellent'],cert:['GIA','IGI'],fluorescence:['None'],orientation:['North-south'],settingType:['Prong'],prongCount:['4 prongs','6 prongs'],prongStyle:['Claw'],headHeight:['Medium'],halo:['None'],sideStones:['None'],accentSetting:['Pavé'],accentCoverage:['Half way'],insideStones:['None'],chainLength:['18 in (princess)'],chainStyle:['Cable'],clasp:['Lobster'],gauge:['20g (0.8 mm)','18g (1.0 mm)']};
function commonFor(d,i,k){const f=resolve(d,i);if(k==='bandWidth')return /Men/.test(f.ringType||'')||designMale(d,i)?['6.0 mm']:/Engagement|Promise/.test(f.ringType||'')?['1.8 mm','2.0 mm']:['2.0 mm'];
 if(k==='metal'&&pieceOf(d)==='Nose ring')return ['Titanium (implant grade)'];if(k==='fit'&&/Engagement|Promise/.test(f.ringType||''))return ['Standard fit','Comfort fit'];return COMMON[k]||[]}
const STAR=' ★';
/* A design can carry its own budget; without one it uses the wearer's. */
const budgetOf=d=>(O.budget.includes(d.budget)?d.budget:'')||(person(d.recipient)||{}).budget||'';
function costBar(d){const isSet=d.kind==='set';const own=O.budget.includes(d.budget);const bud=budgetOf(d);const b=BUDGET_MAX[bud];const t=designCost(d);const p=person(d.recipient);
 const qs=(d.quotes||[]).map(q=>+q.price).filter(x=>x>0);const lo=Math.min(...qs),hi=Math.max(...qs);
 return `<div class="wide" id="c-bud"><div class="f" style="margin-bottom:12px"><label for="d-budget"><span>Budget for this ${isSet?'set':noun(d)}</span>${!own&&bud&&p?`<span class="hint">using ${esc(p.name)}'s budget</span>`:''}</label><select id="d-budget" class="${own?'filled':''}"><option value="">${p&&p.budget?'Same as '+esc(p.name)+' ('+esc(p.budget)+')':'No budget set'}</option>${O.budget.map(o=>`<option ${own&&o===d.budget?'selected':''}>${o}</option>`).join('')}</select></div>
  ${b?`<div class="row" style="justify-content:space-between;margin-bottom:6px;font-size:12px"><span class="muted">${isSet?'Whole set':'Estimate'} vs budget</span><span class="mono">${money(t)} of ${money(b)}${t>b?' · '+money(t-b)+' over':t?' · '+money(b-t)+' left':''}</span></div><div class="bar ${t>b?'over':''}"><i style="width:${Math.min(100,t/b*100)}%"></i></div>`:''}
  ${qs.length?`<p class="fnote" style="margin-top:10px">Jeweler quotes so far: ${qs.length>1&&lo!==hi?money(lo)+' to '+money(hi):money(lo)}.</p>`:''}</div>`}
function costLive(d,r){const t=document.querySelector('.cost .tot');if(t)t.textContent=money(ringCost(r));const n=document.querySelector('details[data-g=cost] summary .n');if(n)n.textContent=money(ringCost(r));
 const sel=document.querySelector('#d-budget');const b=BUDGET_MAX[budgetOf(d)];const box=document.querySelector('#c-bud');if(!box||!b)return;const tt=designCost(d);const m=box.querySelector('.row .mono');const bar=box.querySelector('.bar');
 if(m)m.textContent=`${money(tt)} of ${money(b)}${tt>b?' · '+money(tt-b)+' over':tt?' · '+money(b-tt)+' left':''}`;if(bar){bar.classList.toggle('over',tt>b);bar.firstElementChild.style.width=Math.min(100,tt/b*100)+'%'}}
function field(d,i,k,label){const pop=commonFor(d,i,k);const v=getV(d,i,k);let opts=optsFor(d,k);if(k==='ringType'&&designMale(d,i))opts=[...new Set([...MALE_RINGS,...(v?[v]:[])])];if(v!==''&&v!=null&&!opts.some(o=>String(o)===String(v)))opts=[v,...opts];const isSet=d.kind==='set';const shared=isSet&&d.sharedKeys.includes(k);
 const p=person(d.rings[i].recipient||d.recipient);const pre=k==='size'&&p&&+v===+p.size;
 const lab=k==='size'?sizeLabel:x=>x;
 return `<div class="f ${shared?'shared':''}"><label for="f-${k}"><span class="lb">${label}${HELP[k]?`<button type="button" class="info ${HELPK===k?'on':''}" data-help="${k}" aria-label="About ${esc(label.toLowerCase())}" aria-expanded="${HELPK===k}">i</button>`:''}</span>${pre?`<span class="prefill">from ${esc(p.name)}</span>`:''}${isSet?`<button type="button" class="link ${shared?'on':''}" data-share="${k}" title="${shared?'Shared by every ring in the set':'Only this ring'}">${shared?'⛓ All rings':'This ring'}</button>`:''}</label>
 <select id="f-${k}" data-k="${k}" class="${v!==''&&v!=null?'filled':''}"><option value="">Choose…</option>${opts.map(o=>`<option value="${esc(o)}" ${String(o)===String(v)?'selected':''}>${esc(lab(o))}${pop.includes(o)?STAR:''}</option>`).join('')}</select>${HELPK===k&&HELP[k]?helpTile(k):''}</div>`}
function visible(g,f){const on=k=>f[k]&&f[k]!=='None';
 if(g.p){const a=g.f.filter(([k])=>!WHEN[k]||WHEN[k](f));return g.id==='center'&&!hasStone(f)?a.slice(0,1):g.id==='accents'&&!on('halo')&&!f.accentStone?a.slice(0,2):a}
 if(g.id==='center')return hasStone(f)?g.f.filter(([k])=>k==='ratio'?!!f.shape&&!['Round','Asscher','Heart'].includes(f.shape):k==='fluorescence'?/diamond/i.test(f.stoneType):true):g.f.slice(0,1);
 if(g.id==='setting')return hasStone(f)?g.f.filter(([k])=>k==='gallery2'?on('gallery')&&f.gallery!=='Plain':k==='gallery3'?on('gallery')&&f.gallery!=='Plain'&&on('gallery2'):true):[];
 /* Halo and side stones need a center stone. A ring for him starts with no stone sections at all; choosing a stone brings them back. */
 if(g.id==='accents'){const any=on('halo')||on('sideStones')||on('accentCoverage');if(f._m&&!hasStone(f)&&!any)return [];const a=any?g.f:g.f.slice(0,3);return hasStone(f)?a:a.filter(([k])=>(k!=='halo'&&k!=='sideStones')||on(k))}
 if(g.id==='metal')return g.f.filter(([k])=>k!=='accentMetal'||hasStone(f)||(on('accentMetal')&&f.accentMetal!=='Same as band'));
 if(g.id==='hidden')return on('insideStones')?g.f:g.f.filter(([k])=>k==='insideStones'||k==='surprise');
 return g.f}
const wearer=(d,i)=>d.rings[i].recipient||d.recipient;
function forNames(d){const ids=[...new Set(d.rings.map((r,i)=>wearer(d,i)))];return ids.map(x=>person(x)?.name).filter(Boolean).join(' and ')||'—'}
function worn(d,i){const v=wearer(d,i);return `<div class="f"><label for="f-worn"><span>Worn by</span>${isRing(d)?'<span class="hint">sets the size</span>':''}</label><select id="f-worn" class="filled">${S.people.map(x=>`<option value="${x.id}" ${x.id===v?'selected':''}>${esc(x.name)}${isRing(d)?' · size '+(x.size||'—'):''}</option>`).join('')}</select></div>`}
function setWearer(d,i,pid){const pp=person(pid);const r=d.rings[i];
 if(!isRing(d)){d.recipient=pid;const sk=SIZEKEY[pieceOf(d)];if(sk&&pp[sk])r.f[sk]=pp[sk];save();return}
 if(d.kind==='single'||i===0){d.recipient=pid;delete r.recipient;d.rings.forEach(x=>{if(x.recipient===pid)delete x.recipient});
  if(d.kind==='set'&&d.sharedKeys.includes('size'))d.shared.size=pp.size;else r.f.size=pp.size}
 else{if(pid===d.recipient){delete r.recipient;if(!d.sharedKeys.includes('size'))r.f.size=pp.size}else{r.recipient=pid;r.f.size=pp.size}}
 save()}
function vDesigner(el){const id=location.hash.slice(8);const d=design(id);if(!d){location.hash='#designs';return}
 S.ui.design=d.id;if(S.ui.ring>=d.rings.length)S.ui.ring=0;const i=S.ui.ring;const r=d.rings[i];const f=resolve(d,i);const p=person(d.recipient);
 const isSet=d.kind==='set';
 el.innerHTML=`<div><a href="#designs" class="btn ghost sm" style="padding-left:0">← All designs</a></div>
 <div class="dhead"><div style="flex:1;min-width:240px"><div class="eyebrow">${esc(isSet?'Ring set':kindLabel(d))} · ${FORWHO[d.forWho]?FORWHO[d.forWho]+' · ':'for '}${esc(forNames(d))}</div><input class="title-input" id="d-name" value="${esc(d.name)}" aria-label="Design name"></div>
  <div class="row">${isRing(d)?`<select id="d-who" class="filled" style="width:auto" aria-label="Designed for">${d.forWho?'':'<option value="">Designed for…</option>'}${O.forWho.map(w=>`<option value="${w}" ${w===d.forWho?'selected':''}>For ${w==='Myself'?'myself':w.toLowerCase()}</option>`).join('')}</select>`:''}<select id="d-status" class="filled" style="width:auto">${O.status.map(s=>`<option ${s===d.status?'selected':''}>${s}</option>`).join('')}</select>
  <span class="stars" id="d-stars" aria-label="Rating">${[1,2,3,4,5].map(n=>`<button data-r="${n}" class="${n<=d.rating?'on':''}" aria-label="${n} stars">★</button>`).join('')}</span>
  <button class="btn sm gold" id="d-search">Search design</button><button class="btn sm" id="d-brief">Share</button><select id="d-more" style="width:auto" aria-label="More"><option value="">More</option><option value="guide">Guide</option><option value="dup">Duplicate design</option><option value="del">Delete design</option></select></div></div>
 ${isSet?`<div class="tabs" role="tablist">${d.rings.map((rr,j)=>{return `<button class="tab ${j===i?'on':''}" data-ring="${j}" role="tab">${esc(rr.role)}${rr.recipient&&rr.recipient!==d.recipient?` <span class="muted" style="font-weight:500">· ${esc(person(rr.recipient)?.name)}</span>`:''}</button>`}).join('')}</div>
 <div class="setnote"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b4f86" stroke-width="1.8" style="flex:none;margin-top:1px"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><div><b>Shared across the set:</b> ${d.sharedKeys.map(k=>LABEL[k]).join(', ')||'nothing yet'}. Tap <b>This ring</b> or <b>⛓ All rings</b> on any field to change what's shared. Size stays separate for a band sized to someone else.</div></div>`:''}
 <div class="designer">
  <div class="stage">
   <div class="panel preview">${coverOf(d)?ph(coverOf(d),'hero'):''}<h3>${esc(r.role)} at a glance</h3>
    <div class="glance">${(()=>{const h=headline(f);return `<div class="carat">${esc(h.big)}</div><div class="cut">${esc(h.small)}</div>${stoneMM(f)?`<div class="mm">${stoneMM(f)}</div>`:''}<div class="metal">${swatch(f.metal)}${esc(metalLabel(f))}</div>`})()}</div>
    ${sketch(f)}<p style="margin:0;font-size:13.5px;color:var(--muted)">${esc(describe(f))}</p>${dueInfo(d)?`<p class="duenote ${dueInfo(d).late?'late':''}" style="margin:0">${esc(dueInfo(d).text)}</p>`:''}
    ${isSet?`<div class="setlist">${d.rings.map((x,j)=>`<div><b>${esc(x.role)}</b><span class="muted" style="text-align:right">${esc(summary(resolve(d,j)))}</span></div>`).join('')}</div>`:''}
    ${isRing(d)?`<div><h3 style="margin-bottom:8px">Engraving · ${esc(r.role)}</h3><div class="strip">${strip(f,r.eng)}</div></div>`:''}
    <dl class="kv">${isRing(d)?`<dt>Size</dt><dd>${f.size?sizeLabel(f.size):'—'}</dd><dt>Center</dt><dd>${hasStone(f)?esc([f.carat,f.shape].filter(Boolean).join(' ')):'None'}</dd>`:`<dt>Type</dt><dd>${esc(short(sty(f))||'—')}</dd>${SIZEKEY[f._p]?`<dt>Size</dt><dd>${esc(short(f[SIZEKEY[f._p]])||'—')}</dd>`:''}<dt>Stone</dt><dd>${hasStone(f)?esc([stoneAmt(f),f.shape].filter(Boolean).join(' ')||f.stoneType):'None'}</dd>`}<dt>Metal</dt><dd>${esc(f.metal||f.karat?metalLabel(f):'—')}</dd><dt>${isRing(d)?'This ring':'Total'}</dt><dd>${money(ringCost(r))}</dd>${isSet?`<dt>Whole set</dt><dd style="font-weight:500">${money(designCost(d))}</dd>`:''}</dl>
   </div>
   <div class="panel preview"><h3>What you each think</h3><div class="takes">${S.people.map(x=>{const v=(d.takes||{})[x.id]||'';return `<div class="f"><label for="tk-${x.id}">${esc(x.name)}</label><select id="tk-${x.id}" data-take="${x.id}" class="${v?'filled':''}"><option value="">Choose…</option>${O.take.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select></div>`}).join('')}</div></div>
   <div class="panel preview"><div class="row" style="justify-content:space-between"><h3>What it means</h3><a href="#meanings" style="font-size:12px">All meanings</a></div><div class="meaning">${meaningsFor(f,r.eng).map(([k,v])=>`<div><b>${esc(k)}.</b> ${esc(v)}</div>`).join('')||'<div class="muted">Pick a metal, stone and shape to see what they symbolize.</div>'}</div></div>
  </div>
  <div style="display:flex;flex-direction:column;gap:12px;min-width:0">
   ${photoSec(d)}
   ${groupsOf(d).map(g0=>{const g={...g0,f:visible(g0,f)};if(!g.f.length)return '';const set=g.f.filter(([k])=>getV(d,i,k)!=='').length;return `<details class="panel sec" data-g="${g.id}" ${S.ui.open[g.id]?'open':''}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">${g.t}</span><span class="n">${set} of ${g.f.length} chosen</span></summary><div class="inner">${g.id==='band'?worn(d,i):''}${g.f.map(([k,l])=>field(d,i,k,l)).join('')}${(g.id==='center'?!hasStone(f):g.id==='setting'||g0.p?false:g.f.length<g0.f.length)?`<p class="fnote">${g.id==='center'?'Choose a stone to see shape, size and grading.':g.id==='accents'?'Choose a halo, side stones or stones along the band to see more options.':'Choose hidden stones to pick their type and placement.'}</p>`:''}</div></details>`}).join('')}
   ${engLocs(d).length?'':'<!--'}<details class="panel sec" data-g="engrave" ${S.ui.open.engrave?'open':''}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">Engravings</span><span class="n">${r.eng.length} added</span></summary>
    <div class="inner" style="grid-template-columns:1fr">${r.eng.map((e,j)=>`<div class="eng" data-e="${j}">
     <div class="f"><label for="e-loc-${j}">Where</label><select id="e-loc-${j}" data-ek="loc" class="filled">${[...new Set([...engLocs(d),e.loc])].map(o=>`<option ${o===e.loc?'selected':''}>${o}</option>`).join('')}</select></div>
     <div class="f"><label for="e-kind-${j}">What</label><select id="e-kind-${j}" data-ek="kind" class="filled">${O.engKind.map(o=>`<option ${o===e.kind?'selected':''}>${o}</option>`).join('')}</select></div>
     ${e.kind==='Icon'?`<div class="f"><label for="e-icon-${j}">Symbol</label><select id="e-icon-${j}" data-ek="icon" class="filled">${Object.keys(ICONS).filter(n=>n!=='Fingerprint').map(n=>`<option ${e.icon===n?'selected':''}>${n}</option>`).join('')}</select></div><div class="f"><label>Preview</label><div style="height:42px;display:flex;align-items:center;color:var(--sapphire)">${iconSVG(e.icon||'Heart',26)}</div></div>`
      :['Fingerprint','Handwriting'].includes(e.kind)?`<div class="f wide"><label for="e-src-${j}">Source</label><select id="e-src-${j}" data-ek="text" class="filled"><option>Upload a scan later</option><option>Jeweler will take a print</option><option>From a handwritten note</option></select></div>`
      :`<div class="f"><label for="e-text-${j}">Text <span class="hint">${e.kind==='Date'?'e.g. 06 · 14 · 2014':'about '+Math.round((parseFloat(f.bandWidth)||2)*9)+' characters fit'}</span></label><input type="text" id="e-text-${j}" data-ek="text" value="${esc(e.text)}" maxlength="40"></div>
       <div class="f"><label for="e-font-${j}">Lettering</label><select id="e-font-${j}" data-ek="font" class="filled">${O.engFont.map(o=>`<option ${o===e.font?'selected':''}>${o}</option>`).join('')}</select></div>`}
     <button class="btn sm ghost" data-del="${j}" aria-label="Remove engraving">Remove</button></div>`).join('')}
     <div><button class="btn sm" id="add-eng">+ Add engraving</button></div></div></details>${engLocs(d).length?'':'-->'}
   <details class="panel sec" data-g="cost" ${S.ui.open.cost?'open':''}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">Cost & sourcing</span><span class="n mono">${money(ringCost(r))}</span></summary>
    <div class="inner">
     <div class="wide cost">${costsOf(d).map(([k,l])=>`<label for="c-${k}" class="muted">${l}</label><input type="number" id="c-${k}" data-c="${k}" value="${r.cost[k]}" placeholder="$0" min="0" step="50" class="mono">`).join('')}
      <span>${isSet?'This ring':'Total'}</span><span class="tot mono" style="text-align:right">${money(ringCost(r))}</span></div>
     ${costBar(d)}
     ${[['source','Price from'],['jeweler','Where to buy'],['leadTime','Lead time'],['returns','Returns'],['resizing','Resizing'],['warranty','Warranty'],['appraisal','Appraisal'],['insurance','Insurance']].map(([k,l])=>field({...d,kind:'single'},i,k,l)).join('')}
    </div></details>
   <details class="panel sec" data-g="notes" ${S.ui.open.notes?'open':''}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">Saved finds</span><span class="n">${dFinds(d).length} linked</span></summary>
    <div class="inner" style="grid-template-columns:minmax(0,1fr)">
     <div class="f"><label>Pieces you found for this design <span class="hint">links to real listings</span></label>
     <div class="links">${dFinds(d).map(x=>`<div class="lrow">${findPhoto(x)?ph(findPhoto(x),'thumb'):''}<a href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.store)} ↗</b> <span class="muted">${esc(x.desc)}</span></a><button class="btn sm ghost" data-fdel="${x.id}">Unlink</button></div>`).join('')}
     <div class="row" style="flex-wrap:nowrap;margin-top:6px"><input type="text" id="l-url" placeholder="Paste a link to a piece you found" style="flex:2" aria-label="Link"><select id="l-store" style="flex:1" aria-label="Store"><option value="">Store…</option>${S.stores.map(x=>`<option>${esc(x.name)}</option>`).join('')}<option>Other</option></select><button class="btn sm" id="l-add">Link</button></div></div></div></div></details>
   ${quotesSec(d)}
   <details class="panel sec" data-g="dnotes" ${S.ui.open.dnotes===false?'':'open'}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">Notes</span><span class="n">${d.notes?'added':'empty'}</span></summary>
    <div class="inner" style="grid-template-columns:minmax(0,1fr)">
     <div class="f"><label for="d-notes">Notes for the jeweler <span class="hint">prints at the top of the brief</span></label><textarea id="d-notes" rows="4" placeholder="Anything a dropdown can not say: a detail to match, a deadline, a question to ask.">${esc(d.notes)}</textarea></div></div></details>
  </div></div>
 <div class="savebar"><span class="muted">Changes save as you go.</span><button class="btn gold" id="d-save">Save design</button></div>`;
 // events
 $('#d-save').onclick=()=>{save();location.hash='#designs';toast(`“${d.name}” saved`)};
 $('#d-name').oninput=e=>{d.name=e.target.value;save()};
 $('#d-status').onchange=e=>{d.status=e.target.value;save()};{const w=$('#d-who');if(w)w.onchange=()=>{d.forWho=w.value;save();render()}}
 $('#d-stars').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;d.rating=+b.dataset.r===d.rating?0:+b.dataset.r;save();render()};
 $('#d-brief').onclick=()=>shareSheet(d);
 $('#d-search').onclick=()=>{location.hash='#similar'};
 el.querySelectorAll('[data-take]').forEach(x=>x.onchange=()=>{d.takes=d.takes||{};if(x.value)d.takes[x.dataset.take]=x.value;else delete d.takes[x.dataset.take];save();keepScroll()});
 $('#ph-up').onclick=()=>$('#ph-file').click();
 $('#ph-file').onchange=async e=>{const files=[...e.target.files];if(!files.length)return;toast('Adding photos…');const n=await addUploads(d.id,files);save();keepScroll();toast(n?`${n} photo${n>1?'s':''} added`+(idb.db||cloud.ready?'':'. This browser cannot keep them after you close the page.'):'Those files are not photos.')};
 $('#ph-add').onclick=async()=>{let u=$('#ph-url').value.trim(),page='';if(!/^https:\/\/\S+$/i.test(u)){toast('Paste a link that starts with https://');return}
  if(cloud.ready&&!/\.(jpe?g|png|webp|gif|avif)([?#]|$)/i.test(u)){toast('Looking for the photo on that page…');try{const {data}=await cloud.sb.functions.invoke('ring-search',{body:{preview:u}});if(data&&data.image){page=u;u=data.image}}catch(e){}}
  const p=addWebPhoto(d.id,u,page);if(!p){toast('Paste a link that starts with https://');return}save();keepScroll();toast('Photo added')};
 $('#ph-url').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#ph-add').click()}};
 el.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>photoModal(S.photos.find(p=>p.id===b.dataset.photo),d));
 {const w=$('#f-worn');if(w)w.onchange=()=>{setWearer(d,i,w.value);keepScroll();toast(`Size ${person(w.value).size} filled in from ${person(w.value).name}`)}}
 $('#d-more').onchange=e=>{const v=e.target.value;e.target.value='';e.target.dispatchEvent(new Event('dd-sync'));
  if(v==='guide')guideModal(false,pieceOf(d));
  if(v==='share')shareModal(d);
  if(v==='dup'){const c=JSON.parse(JSON.stringify(d));c.id='d'+uid();delete c.cover;c.name=d.name+' (variation)';c.status='Idea';c.rating=0;S.designs.push(c);save();location.hash='#design-'+c.id;toast('Duplicated. Change anything to explore a variation.')}
  if(v==='del')confirmBox('Delete this design?',`“${d.name}” will be removed for good. Saved finds pinned to it are kept.`,'Delete design',()=>{dropPhotos(x=>x.owner===d.id);S.designs=S.designs.filter(x=>x!==d);S.finds.forEach(x=>{if(x.design===d.id)x.design=''});S.ui.compare=S.ui.compare.filter(x=>x!==d.id);S.ui.design=S.designs[0]?.id||'';save();location.hash='#designs';toast('Design deleted')})};
 el.querySelectorAll('[data-ring]').forEach(b=>b.onclick=()=>{S.ui.ring=+b.dataset.ring;save();render()});
 el.querySelectorAll('details[data-g]').forEach(x=>x.ontoggle=()=>{S.ui.open[x.dataset.g]=x.open;save()});
 el.querySelectorAll('select[data-k]').forEach(s=>s.onchange=()=>{let v=s.value;if(s.dataset.k==='size'&&v!=='')v=+v;
   if(['source','jeweler','leadTime','warranty','insurance','returns','resizing','appraisal'].includes(s.dataset.k))r.f[s.dataset.k]=v;else setV(d,i,s.dataset.k,v);
   if(s.dataset.k==='gallery'&&(!v||v==='Plain')){setV(d,i,'gallery2','');setV(d,i,'gallery3','')}if(s.dataset.k==='gallery2'&&!v)setV(d,i,'gallery3','');
   if(s.dataset.k==='stoneType'&&STONE_DEFAULT[v]&&!getV(d,i,'stoneColor'))setV(d,i,'stoneColor',STONE_DEFAULT[v]);save();keepScroll()});
 el.querySelectorAll('[data-share]').forEach(b=>b.onclick=e=>{e.preventDefault();const k=b.dataset.share;
   if(d.sharedKeys.includes(k)){const v=d.shared[k];d.sharedKeys=d.sharedKeys.filter(x=>x!==k);d.rings.forEach(rr=>{if(!(k==='size'&&rr.recipient&&rr.recipient!==d.recipient))rr.f[k]=v});delete d.shared[k];toast(`${LABEL[k]} is now set per ring`)}
   else{d.sharedKeys.push(k);d.shared[k]=r.f[k]??'';toast(`${LABEL[k]} now applies to every ring in the set`)}save();keepScroll()});
 el.querySelectorAll('.eng').forEach(row=>{const j=+row.dataset.e;const e=r.eng[j];
  row.querySelectorAll('[data-ek]').forEach(inp=>{const ev=inp.tagName==='INPUT'?'oninput':'onchange';inp[ev]=()=>{e[inp.dataset.ek]=inp.value;if(inp.dataset.ek==='kind'&&inp.value==='Icon'&&!e.icon)e.icon='Heart';save();if(inp.tagName==='INPUT'){const sp=$('.strip');if(sp)sp.innerHTML=strip(resolve(d,i),r.eng)}else keepScroll()}});
  row.querySelectorAll('[data-icon]').forEach(b=>b.onclick=()=>{e.icon=b.dataset.icon;save();keepScroll()});
  row.querySelector('[data-del]').onclick=()=>{r.eng.splice(j,1);save();keepScroll()}});
 {const ae=$('#add-eng');if(ae)ae.onclick=()=>{r.eng.push({loc:engLocs(d)[0]||'Inside band',kind:'Words',text:'',font:'Script',icon:''});save();keepScroll()}}
 el.querySelectorAll('[data-c]').forEach(inp=>inp.oninput=()=>{r.cost[inp.dataset.c]=inp.value===''?'':+inp.value;save();costLive(d,r)});
 {const bs=$('#d-budget');if(bs)bs.onchange=()=>{d.budget=bs.value;save();keepScroll()}}
 el.querySelectorAll('[data-c]').forEach(inp=>inp.onchange=()=>keepScroll());
 $('#d-notes').oninput=e=>{d.notes=e.target.value;save()};quotesWire(d);
 $('#l-add').onclick=()=>{let u=$('#l-url').value.trim();if(!u){toast('Paste a link first');return}if(!/^https?:\/\//.test(u))u='https://'+u;let st=$('#l-store').value;if(!st){const m=S.stores.find(x=>u.includes(x.domain));st=m?m.name:'Other'}const nf={id:'f'+uid(),url:u,store:st,desc:summary(resolve(d,0)),tag:'Overall look',liked:true,design:d.id};S.finds.unshift(nf);save();keepScroll();autoPhoto(nf);toast('Listing linked to this design')};
 el.querySelectorAll('[data-fdel]').forEach(b=>b.onclick=()=>{const x=S.finds.find(y=>y.id===b.dataset.fdel);if(x)x.design='';save();keepScroll()});
}
function keepScroll(){closeDD();const y=window.scrollY;const el=document.activeElement;const a=el&&el.tagName!=='SELECT'?el.id:'';render();window.scrollTo(0,y);if(a){const x=document.getElementById(a);x&&x.focus({preventScroll:true})}}
/* Phones use the system picker for dropdowns. Let go of the field the moment a choice is made, before the screen
   redraws: putting focus back on a dropdown makes the picker open again, so a choice took two taps. */
document.addEventListener('change',e=>{if(e.target&&e.target.tagName==='SELECT'&&!e.target.dataset.dd)e.target.blur()},true);

/* ================= People ================= */
function vPeople(el){let p=person(S.ui.person)||S.people[0];
 if(!p){S.ui.person='';el.innerHTML=`<div class="narrow"><div class="head"><div><div class="eyebrow">People</div><h1>Who it's for</h1><p class="sub">Add each person you design for. Their sizes fill in on every piece they wear, and their budget is checked against each design.</p></div></div>
  <div class="panel" style="padding:48px 24px;text-align:center"><h2>No one here yet</h2><p class="sub" style="margin:8px auto 18px">Add the first person by name, then fill in their size and taste.</p><button class="btn gold" id="p-add">+ New person</button></div></div>`;$('#p-add').onclick=personModal;return}
 S.ui.person=p.id;
 const sel=(k,l,lab=x=>x)=>`<div class="f"><label for="p-${k}">${l}</label><select id="p-${k}" data-pk="${k}" class="${p[k]!==''&&p[k]!=null?'filled':''}"><option value="">Choose…</option>${O[k].map(o=>`<option value="${esc(o)}" ${String(o)===String(p[k])?'selected':''}>${esc(lab(o))}</option>`).join('')}</select></div>`;
 const pick=(k,i,l)=>{const v=(p[k]||[])[i]||'';return `<div class="f"><label for="p-${k}-${i}">${l}</label><select id="p-${k}-${i}" data-ak="${k}" data-ai="${i}" class="${v?'filled':''}"><option value="">Choose…</option>${O[k].map(o=>`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`};
 const mine=S.designs.filter(d=>d.recipient===p.id||d.rings.some(r=>r.recipient===p.id));
 el.innerHTML=`<div class="narrow"><div class="head"><div><div class="eyebrow">People</div><h1>Who it's for</h1><p class="sub">Add each person you design for. Their sizes fill in on every piece they wear, and their budget is checked against each design.</p></div>
  <div class="row hd-actions"><select id="p-who" class="filled" style="width:auto" aria-label="Person">${S.people.map(x=>`<option value="${x.id}" ${x.id===p.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>${cloud.ready?'<button class="btn" id="p-ask">Send questionnaire</button>':''}<button class="btn" id="p-add">+ New person</button></div></div>
 ${askBanner()}<section class="panel block"><header><h2>Ring size</h2><span class="muted mono" style="font-size:13px">${p.size?`Inside diameter ${sizeMM(p.size).toFixed(2)} mm · circumference ${(sizeMM(p.size)*Math.PI).toFixed(1)} mm`:''}</span></header>
  <div class="form2">${sel('size','US size',sizeLabel)}${sel('finger','Worn on')}${sel('sizeSource','How we know')}${sel('knuckle','Knuckle and fit')}</div></section>
 <section class="panel block"><header><h2>Other sizes</h2><span class="muted" style="font-size:13px">for necklaces, bracelets and anklets</span></header>
  <div class="form2">${sel('chainLength','Favorite necklace length')}${sel('wristSize','Wrist size')}${sel('ankleSize','Ankle size')}</div></section>
 <section class="panel block"><header><h2>About</h2></header>
  <div class="form2"><div class="f"><label for="p-name">Name</label><input type="text" id="p-name" value="${esc(p.name)}"></div>${sel('sex','Him or her')}${sel('birthMonth','Birthstone')}${sel('budget','Budget')}</div></section>
 <section class="panel block"><header><h2>Taste</h2></header>
  <div class="form2">${pick('metals',0,'Favorite metal')}${pick('metals',1,'Second choice metal')}${pick('stonePref',0,'Favorite stone')}${pick('stonePref',1,'Second choice stone')}${pick('stylePref',0,'Style')}${pick('stylePref',1,'Second style')}
  <div class="f wide"><label for="p-notes">Notes about their taste</label><textarea id="p-notes" rows="3">${esc(p.notes)}</textarea></div></div></section>
 <section class="panel block"><header><h2>Practical</h2></header>
  <div class="form2">${sel('undertone','Skin undertone')}${sel('lifestyle','Hands and lifestyle')}${sel('allergy','Metal sensitivities')}</div></section>
 <section class="panel block"><header><h2>Designs for ${esc(p.name)}</h2></header>
  <div class="list">${mine.map(d=>`<a class="li" href="#design-${d.id}" style="text-decoration:none"><div><div class="tt">${esc(d.name)}</div><div class="dd">${esc(summary(resolve(d,0)))}</div></div><span class="price mono">${money(designCost(d))}</span></a>`).join('')||'<div class="li muted">None yet</div>'}</div></section>
 <div class="savebar"><span class="muted">Changes save as you go.</span><button class="btn gold" id="p-save">Save ${esc(p.name)}</button></div>
 <section class="panel block"><header><h2>Remove ${esc(p.name)}</h2></header><div style="padding:20px 24px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap"><p class="sub" style="margin:0">Takes ${esc(p.name)} and their size, taste and notes out of People.</p><button class="btn" id="p-del">Remove person</button></div></section></div>`;
 $('#p-save').onclick=()=>{save();toast(`${p.name} saved`)};{const qa=$('#p-ask');if(qa)qa.onclick=askModal}
 $('#p-who').onchange=e=>{S.ui.person=e.target.value;save();render();window.scrollTo(0,0)};
 el.querySelectorAll('[data-pk]').forEach(x=>x.onchange=()=>{const k=x.dataset.pk;const old=p[k];p[k]=k==='size'&&x.value?+x.value:x.value;let n=0;
  if(k==='size'&&p.size)S.designs.forEach(d=>d.rings.forEach((r,i)=>{if(wearer(d,i)!==p.id)return;const sh=d.kind==='set'&&d.sharedKeys.includes('size')&&!(r.recipient&&r.recipient!==d.recipient);const cur=sh?d.shared.size:r.f.size;if(+cur===+p.size)return;if(cur===''||cur==null||+cur===+old){if(sh)d.shared.size=p.size;else r.f.size=p.size;n++}}));
  save();keepScroll();if(n)toast(`Size ${p.size} updated on ${n} ring${n>1?'s':''} for ${p.name}`)});
 el.querySelectorAll('[data-ak]').forEach(x=>x.onchange=()=>{const k=x.dataset.ak;const a=[(p[k]||[])[0]||'',(p[k]||[])[1]||''];a[+x.dataset.ai]=x.value;p[k]=a.filter(Boolean);save();keepScroll()});
 $('#p-name').oninput=e=>{const v=e.target.value.trim();if(v){p.name=v;save()}};$('#p-name').onchange=e=>{if(!e.target.value.trim())toast('A person needs a name.');keepScroll()};
 $('#p-notes').oninput=e=>{p.notes=e.target.value;save()};
 {const del=$('#p-del');if(del)del.onclick=()=>{if(mine.length){toast(`${p.name} is used in ${mine.length} design${mine.length>1?'s':''}. Change who wears those pieces first.`);return}confirmBox(`Remove ${p.name}?`,`${p.name} and their size, taste and notes will be removed from People. This cannot be undone.`,'Remove',()=>{S.people=S.people.filter(x=>x!==p);S.designs.forEach(d=>{if(d.takes)delete d.takes[p.id]});S.ui.person=S.people[0]?.id||'';save();render();window.scrollTo(0,0);toast(p.name+' removed')})}}
 $('#p-add').onclick=personModal;
}

function personModal(){const L=$('#layer');
 L.innerHTML=`<div class="scrim" id="scrim"><form class="panel modal" id="pf" style="width:min(460px,100%)"><div><div class="eyebrow">New person</div><h2 style="font-size:30px;margin-top:6px">Who is it for?</h2><p class="sub" style="margin-top:6px">Start with their name. You can fill in the rest of their details on their page.</p></div>
  <div class="f"><label for="np-name"><span>Name</span><span class="hint">required</span></label><input type="text" id="np-name" maxlength="60" autocomplete="off" required></div>
  <div class="f"><label for="np-sex"><span>Him or her</span><span class="hint">sets which pieces are offered</span></label><select id="np-sex"><option value="">Choose…</option>${O.sex.map(o=>`<option>${o}</option>`).join('')}</select></div>
  <div class="f"><label for="np-size"><span>Ring size</span><span class="hint">add later if you don't know it</span></label><select id="np-size"><option value="">Not sure yet</option>${O.size.map(o=>`<option value="${o}">${esc(sizeLabel(o))}</option>`).join('')}</select></div>
  <p class="err" id="np-err" hidden></p>
  <div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" id="np-cancel">Cancel</button><button class="btn gold">Add person</button></div></form></div>`;
 $('#np-cancel').onclick=()=>L.innerHTML='';$('#scrim').onclick=e=>{if(e.target.id==='scrim')L.innerHTML=''};
 $('#pf').onsubmit=e=>{e.preventDefault();const name=$('#np-name').value.trim();const er=$('#np-err');
  if(!name){er.textContent='Enter a name to add this person.';er.hidden=false;$('#np-name').focus();return}
  if(S.people.some(x=>x.name.trim().toLowerCase()===name.toLowerCase())){er.textContent=name+' is already in People.';er.hidden=false;return}
  const n={id:'p'+uid(),name,sex:$('#np-sex').value,size:$('#np-size').value?+$('#np-size').value:'',metals:[],stonePref:[],stylePref:[],notes:''};
  S.people.push(n);S.ui.person=n.id;save();L.innerHTML='';render();window.scrollTo(0,0);toast(name+' added')};
 $('#np-name').focus()}

/* ================= Compare ================= */
const cmpRows=ds=>{const gs=[];ds.forEach(d=>groupsOf(d).forEach(g=>{let x=gs.find(y=>y[0]===g.t);if(!x){x=[g.t,[]];gs.push(x)}g.f.forEach(([k,l])=>{if(!x[1].some(y=>y[0]===k))x[1].push([k,l])})}));return [['Overview',[['_kind','Type'],['_status','Status'],['_rating','Rating'],['_takes','What you each think'],['_cost','Total cost'],['_budget','Against budget']]],...gs,['Engravings',[['_eng','Engravings']]],['Sourcing',[['jeweler','Where to buy'],['leadTime','Lead time'],['returns','Returns'],['resizing','Resizing'],['warranty','Warranty']]]]};
function vCompare(el){const ids=[...new Set(S.ui.compare.filter(x=>x&&design(x)))];const ds=ids.map(design);
 const cell=(d,k)=>{const f=resolve(d,0);const p=person(d.recipient);switch(k){case'_kind':return d.kind==='set'?'Set: '+d.rings.map(r=>r.role).join(' + '):kindLabel(d);case'_status':return d.status;case'_rating':return '★'.repeat(d.rating)||'—';case'_takes':return takesText(d)||'—';case'_cost':return money(designCost(d));case'_budget':{const b=BUDGET_MAX[p?.budget];if(!b)return'—';const t=designCost(d);return t<=b?`${money(b-t)} under`:`${money(t-b)} over`}
  case'_eng':return d.rings[0].eng.map(e=>e.kind==='Icon'?e.icon+' symbol':e.kind==='Words'||e.kind==='Date'||e.kind==='Initials'||e.kind==='Bible verse reference'?`“${e.text}”`:e.kind).join(', ')||'—';
  case'size':return f.size?sizeLabel(f.size):'—';default:return f[k]||'—'}};
 const rowsHTML=cmpRows(ds).map(([g,rows])=>{const body=rows.map(([k,l])=>{const vals=ds.map(d=>cell(d,k));const diff=new Set(vals).size>1;if(S.ui.diffOnly&&!diff)return'';
   let best=-1;if(k==='_cost'){const n=ds.map(designCost);best=n.indexOf(Math.min(...n))}if(k==='_rating'){const n=ds.map(d=>d.rating);best=n.indexOf(Math.max(...n))}
   return `<tr class="${diff?'diff':''}"><th class="rowh" scope="row">${esc(l)}</th>${vals.map((v,j)=>`<td class="v ${k==='_cost'?'mono':''}">${esc(v)}${j===best&&ds.length>1?`<span class="best">${k==='_cost'?'lowest':'top rated'}</span>`:''}</td>`).join('')}</tr>`}).join('');return body?`<tr class="grp"><td colspan="${ds.length+1}">${g}</td></tr>${body}`:''}).join('');
 el.innerHTML=`<div class="head"><div><div class="eyebrow">Compare</div><h1>Line them up</h1><p class="sub">Up to three designs side by side. Gold marks show the rows where they differ. For a ring set, the engagement ring (or first ring) is compared, and cost covers the whole set.</p></div>
  <div class="row"><label class="row" style="gap:8px;cursor:pointer"><input type="checkbox" id="c-diff" ${S.ui.diffOnly?'checked':''}> Only show differences</label></div></div>
  <div class="panel form3" style="padding:22px">${[0,1,2].map(n=>`<div class="f"><label for="c-s${n}">Design ${n+1}</label><select id="c-s${n}" data-slot="${n}" class="${S.ui.compare[n]&&design(S.ui.compare[n])?'filled':''}"><option value="">None</option>${S.designs.map(d=>`<option value="${d.id}" ${S.ui.compare[n]===d.id?'selected':''}>${esc(d.name)}</option>`).join('')}</select></div>`).join('')}</div>
  ${ds.length?`<div class="panel cmpwrap"><table class="cmp"><thead><tr><th class="rowh"></th>${ds.map(d=>`<th><div class="cmpcol">${coverOf(d)?ph(coverOf(d),'hero'):''}<span class="eyebrow">${esc(kindLabel(d))}</span><a href="#design-${d.id}">${esc(d.name)}</a><span class="muted" style="font-size:12.5px">${esc(summary(resolve(d,0)))}</span></div></th>`).join('')}</tr></thead><tbody>${rowsHTML}</tbody></table></div>`:'<div class="panel muted" style="padding:40px;text-align:center">Choose at least one design above.</div>'}`;
 $('#c-diff').onchange=e=>{S.ui.diffOnly=e.target.checked;save();render()};
 el.querySelectorAll('[data-slot]').forEach(x=>x.onchange=()=>{const a=[0,1,2].map(n=>S.ui.compare[n]||'');a[+x.dataset.slot]=x.value;S.ui.compare=a;save();render()});
}

/* ================= Inspiration ================= */
const TAGS=['Overall look','Center stone shape','Setting','Band style','Color','Engraving idea','Hidden detail'];
function vShop(el){const tab=S.ui.shop==='finds'?'finds':'stores';
 const head=`<div class="head"><div><div class="eyebrow">Shop</div><h1>${tab==='stores'?'Where to look':'Pieces you saved'}</h1><p class="sub">${tab==='stores'?'Well-known places to buy or build fine jewelry. What each one offers is a starting point, so confirm on their site.':'Keep a link to anything you like with a line about why. Pin it to a design and it goes into that design\'s brief.'}</p></div></div>
 <div class="tabs" role="tablist"><button class="tab ${tab==='stores'?'on':''}" data-tab="stores" role="tab">Stores</button><button class="tab ${tab==='finds'?'on':''}" data-tab="finds" role="tab">Saved finds</button></div>`;
 if(tab==='stores'){const tf=S.ui.storeTag||'';const list=S.stores.filter(x=>!tf||x.tags.includes(tf));
  el.innerHTML=`<div class="narrow">${head}
  <section class="panel block"><header class="hd-actions"><select id="st-f" class="filled" style="width:auto" aria-label="Offering"><option value="">Any offering</option>${STORE_TAGS.map(t=>`<option ${t===tf?'selected':''}>${t}</option>`).join('')}</select><button class="btn" id="st-add">+ Add store</button></header>
  <div id="st-form"></div>
  <div class="list">${list.map(x=>`<div class="li"><div><div class="tt">${esc(x.name)}</div><div class="dd">${esc(x.tags.join(' · ')||x.domain)}</div></div><a class="btn sm" href="https://${esc(x.domain)}" target="_blank" rel="noopener">Visit ↗</a></div>`).join('')||'<div class="li muted">No stores with that offering yet.</div>'}</div></section></div>`;
  $('#st-f').onchange=e=>{S.ui.storeTag=e.target.value;save();render()};
  $('#st-add').onclick=()=>{$('#st-form').innerHTML=`<form class="form2" id="st-new" style="border-bottom:1px solid var(--line)"><div class="f"><label for="st-name">Store name</label><input type="text" id="st-name" placeholder="e.g. Main Street Jewelers"></div><div class="f"><label for="st-dom">Website</label><input type="text" id="st-dom" placeholder="example.com"></div><div class="f"><label for="st-tag">Main offering</label><select id="st-tag" class="filled">${STORE_TAGS.map(t=>`<option>${t}</option>`).join('')}</select></div><div class="f" style="justify-content:flex-end"><button class="btn gold">Save store</button></div></form>`;
   $('#st-new').onsubmit=e=>{e.preventDefault();const n=$('#st-name').value.trim();const dm=$('#st-dom').value.trim().replace(/^https?:\/\//,'').replace(/\/.*$/,'');if(!n||!dm){toast('Add a name and a website');return}S.stores.unshift({id:'s'+uid(),name:n,domain:dm,tags:[$('#st-tag').value]});S.ui.storeTag='';save();render();toast('Store added')};
   $('#st-name').focus()};
 }else{
  el.innerHTML=`<div class="narrow">${head}
  <section class="panel block"><header><h2>Save a find</h2></header><form class="form2" id="ff">
   <div class="f"><label for="ff-url">Link</label><input type="text" id="ff-url" placeholder="https://"></div>
   <div class="f"><label for="ff-store">Store</label><select id="ff-store"><option value="">Choose…</option>${S.stores.map(x=>`<option>${esc(x.name)}</option>`).join('')}<option>Other</option></select></div>
   <div class="f"><label for="ff-tag">What you like</label><select id="ff-tag" class="filled">${TAGS.map(t=>`<option>${t}</option>`).join('')}</select></div>
   <div class="f"><label for="ff-design">Pin to</label><select id="ff-design" class="filled"><option value="">No design yet</option>${S.designs.map(d=>`<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select></div>
   <div class="f"><label for="ff-desc">In a few words</label><input type="text" id="ff-desc" placeholder="e.g. thin band, oval sits low"></div>
   <div class="f"><label for="ff-photo">Photo link <span class="hint">optional</span></label><input type="text" id="ff-photo" placeholder="Paste an image link"></div>
   <div class="f"><button class="btn gold" style="align-self:flex-start">Save find</button></div></form></section>
  <section class="panel block"><header><h2>Saved</h2>${S.sample?'<span class="example">Sample entries</span>':''}</header>
  <div class="list">${S.finds.map(x=>{const d=design(x.design);return `<div class="li" data-fid="${x.id}"><div class="withph">${findPhoto(x)?`<button type="button" class="pbtn" data-fphoto aria-label="Open photo" style="width:60px;flex:none">${ph(findPhoto(x))}</button>`:''}<div><div class="tt">${esc(x.desc||'No description yet')}</div><div class="dd">${esc([x.store,x.price,x.tag,d?'Pinned to '+d.name:'Not pinned'].filter(Boolean).join(' · '))}</div></div></div><div class="row" style="flex-wrap:nowrap">${findPhoto(x)?'':'<button class="btn sm ghost" data-addph>Add photo</button>'}<a class="btn sm" href="${esc(x.url)}" target="_blank" rel="noopener">Open ↗</a><button class="btn sm ghost" data-del>Remove</button></div></div>`}).join('')||'<div class="li muted">Nothing saved yet. Add your first find above.</div>'}</div></section></div>`;
  $('#ff').onsubmit=e=>{e.preventDefault();let u=$('#ff-url').value.trim();if(!u){toast('Paste a link first');return}if(!/^https?:\/\//.test(u))u='https://'+u;let st=$('#ff-store').value;if(!st){const m=S.stores.find(x=>u.includes(x.domain));st=m?m.name:'Other'}
   const nf={id:'f'+uid(),url:u,store:st,desc:$('#ff-desc').value.trim(),tag:$('#ff-tag').value,liked:true,design:$('#ff-design').value};const pu=$('#ff-photo').value.trim();
   if(pu){const np=addWebPhoto(nf.id,pu,u);if(!np){toast('The photo link must start with https://');return}nf.photo=np.id}
   S.finds.unshift(nf);save();render();toast('Find saved');if(!pu)autoPhoto(nf)};
  el.querySelectorAll('[data-fid]').forEach(t=>{const fx=S.finds.find(y=>y.id===t.dataset.fid);
   t.querySelector('[data-del]').onclick=()=>{dropPhotos(y=>y.owner===t.dataset.fid);S.finds=S.finds.filter(y=>y.id!==t.dataset.fid);save();render()};
   const fp=t.querySelector('[data-fphoto]');if(fp)fp.onclick=()=>photoModal(findPhoto(fx),null);
   const ap=t.querySelector('[data-addph]');if(ap)ap.onclick=()=>{const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.onchange=async()=>{const before=S.photos.length;if(await addUploads(fx.id,[...inp.files].slice(0,1))){fx.photo=S.photos[before].id;save();render();toast('Photo added')}};inp.click()}});
 }
 el.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{S.ui.shop=b.dataset.tab;save();render()});
}

/* ================= Meanings ================= */
function vMeanings(el){const CATS={stone:'Stones',metal:'Metals',color:'Colors',shape:'Shapes',count:'Number of stones',icon:'Engraved symbols',extra:'Details'};const cat=CATS[S.ui.mcat]?S.ui.mcat:'stone';
 el.innerHTML=`<div class="narrow"><a href="#${design(S.ui.design)?'design-'+esc(S.ui.design):'designs'}" class="btn ghost sm back">← Back</a>
 <div class="head"><div><div class="eyebrow">Meanings</div><h1>What each choice says</h1><p class="sub">The symbolism behind metals, stones, colors, shapes and engraved symbols.</p></div>
 <select id="m-cat" class="filled" style="width:auto" aria-label="Category">${Object.entries(CATS).map(([k,l])=>`<option value="${k}" ${k===cat?'selected':''}>${l}</option>`).join('')}</select></div>
 <section class="panel block"><div class="list">${Object.entries(M[cat]).map(([k,v])=>`<div class="li"><div><div class="tt">${esc(cat==='count'&&k!=='eternity'?k+' stone'+(k==='1'?'':'s'):k==='eternity'?'Full eternity':k)}</div><div class="dd">${esc(v)}</div></div></div>`).join('')}</div></section></div>`;
 $('#m-cat').onchange=e=>{S.ui.mcat=e.target.value;save();render()};
}

/* ================= Ring brief ================= */
function aiPrompt(d){const p=person(d.recipient);if(!isRing(d)){const f=resolve(d,0);return `Photorealistic studio jewelry photograph of ${/s$/.test(noun(d))?'a pair of':/^a/.test(noun(d))?'an':'a'} ${noun(d)}${designMale(d,0)?' for a man':''}.\n\n${describe(f)}\n\nStyle: ${(p?.stylePref||[]).join(', ').toLowerCase()||'classic'}. Shot on a dark brown leather surface with soft warm key light, shallow depth of field, crisp detail and true metal color. No people, no text, no watermark.`}const parts=d.rings.map((r,i)=>{const f=resolve(d,i);const a=[];
  a.push(`${r.role}: ${f.metal||f.karat?metalLabel(f):'gold'}${f.finish?' with a '+f.finish.toLowerCase()+' finish':''}`);
  if(f.bandWidth)a.push(`${f.bandWidth} ${f.profile?f.profile.toLowerCase()+' ':''}band`);
  if(hasStone(f))a.push(`${f.carat||''} ${f.stoneColor&&f.stoneColor!=='Colorless'?f.stoneColor.toLowerCase()+' ':''}${(f.shape||'').toLowerCase()} ${f.stoneType.toLowerCase()} center stone, ${f.orientation?f.orientation.toLowerCase()+', ':''}${f.settingType?f.settingType.toLowerCase()+' setting':''}${f.prongCount&&!/Not/.test(f.prongCount)?' with '+f.prongCount+(f.prongStyle?' ('+f.prongStyle.toLowerCase()+')':''):''}${f.headHeight?', '+f.headHeight.toLowerCase()+' head':''}`.replace(/\s+/g,' ').trim());
  if(f.halo&&f.halo!=='None')a.push(f.halo.toLowerCase());
  if(f.sideStones&&f.sideStones!=='None')a.push(f.sideStones.toLowerCase()+' as side stones');
  if(f.accentCoverage&&f.accentCoverage!=='None')a.push(`${(f.accentSetting||'pavé').toLowerCase()} ${(f.accentStone||'diamonds').toLowerCase()} ${f.accentCoverage.toLowerCase()} around the band`);
  if(f.gallery&&f.gallery!=='Plain')a.push([f.gallery,f.gallery2,f.gallery3].filter(Boolean).join(' and ').toLowerCase()+' visible from the side');
  if(f.edge&&f.edge!=='Plain')a.push(f.edge.toLowerCase()+' edges');
  if(f.pairing&&r.role!=='Partner band')a.push(f.pairing.toLowerCase());
  return a.join(', ')+'.'});
 return `Photorealistic studio jewelry photograph of a ${d.kind==='set'?'matching ring set ('+d.rings.map(r=>r.role.toLowerCase()).join(', ')+') shown stacked together and also side by side':'single '+(d.rings[0].role||'ring').toLowerCase()}.\n\n${parts.join('\n\n')}\n\nStyle: ${(p?.stylePref||[]).join(', ').toLowerCase()||'classic'}. Shot on a dark brown leather surface with soft warm key light, shallow depth of field, crisp facets and true metal color, three-quarter angle plus a side profile view. No hands, no text, no watermark.`}
/* ================= sketch ================= */
/* A to-scale line drawing built from the chosen options. Units are millimetres. No images, no AI. */
const STONE_TINT={Colorless:'#f3f8fd','Near colorless':'#f7f6ee',Champagne:'#ecdcc0',Yellow:'#f6e9a6',Pink:'#f7d3dc',Peach:'#f8d9c4',Blue:'#bcd0f0',Teal:'#b5e0dc',Green:'#bfe3c4',Red:'#eeb4b4',Purple:'#d9c8ee',Grey:'#d9dce0',Black:'#5a5f68'};
function gemOutline(shape,a,b,attr){const n=x=>Math.round(x*100)/100;const poly=p=>`<polygon points="${p.map(q=>n(q[0])+','+n(q[1])).join(' ')}" ${attr}/>`;
 const oct=c=>poly([[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]]);
 switch(shape){
  case 'Emerald':case 'Asscher':return oct(a*.36);case 'Radiant':return oct(a*.24);
  case 'Princess':return `<rect x="${n(-a)}" y="${n(-b)}" width="${n(2*a)}" height="${n(2*b)}" ${attr}/>`;
  case 'Cushion':case 'Elongated cushion':case 'Old mine':return `<rect x="${n(-a)}" y="${n(-b)}" width="${n(2*a)}" height="${n(2*b)}" rx="${n(a*.42)}" ${attr}/>`;
  case 'Pear':return `<path d="M0,${n(-b)} C${n(a*.85)},${n(-b*.3)} ${n(a)},${n(b*.2)} ${n(a)},${n(b*.42)} A${n(a)},${n(b*.58)} 0 0 1 ${n(-a)},${n(b*.42)} C${n(-a)},${n(b*.2)} ${n(-a*.85)},${n(-b*.3)} 0,${n(-b)}Z" ${attr}/>`;
  case 'Marquise':return `<path d="M0,${n(-b)} Q${n(a*2)},0 0,${n(b)} Q${n(-a*2)},0 0,${n(-b)}Z" ${attr}/>`;
  case 'Heart':return `<path d="M0,${n(b)} C${n(-a*1.7)},${n(-b*.05)} ${n(-a*.95)},${n(-b*1.35)} 0,${n(-b*.5)} C${n(a*.95)},${n(-b*1.35)} ${n(a*1.7)},${n(-b*.05)} 0,${n(b)}Z" ${attr}/>`;
  case 'Kite':return poly([[0,-b],[a,-b*.3],[0,b],[-a,-b*.3]]);
  case 'Hexagon':return poly([[0,-b],[a,-b/2],[a,b/2],[0,b],[-a,b/2],[-a,-b/2]]);
  default:return `<ellipse rx="${n(a)}" ry="${n(b)}" ${attr}/>`}}
function sketch(f){if(nonRing(f))return '';const n=x=>Math.round(x*100)/100;const M=METAL[f.metal]||['#f4f4f4','#d9dbde','#8d9196'];const ink='#2d3d6a';
 const bw=parseFloat(f.bandWidth)||2;const stone=hasStone(f);const base=MM1[f.shape]||[6.5];const k=Math.cbrt(parseFloat(f.carat)||1);
 let L=base[0]*k,W=(base[1]||base[0])*k;const cap=11/Math.max(L,W);if(cap<1){L*=cap;W*=cap}
 const ew=f.orientation==='East-west';const a=(ew?L:W)/2,b=(ew?W:L)/2;const boxy=/Emerald|Asscher|Radiant|Princess|Cushion|Old mine/.test(f.shape||'');
 const tint=STONE_TINT[f.stoneColor]||'#f3f8fd';const line=`fill="none" stroke="${ink}" stroke-width=".16"`;
 const bezel=/bezel/i.test(f.settingType||'');const halo=/Single|Double|Colored/.test(f.halo||'')?(/Double/.test(f.halo)?2:1):0;const hidden=/Hidden/.test(f.halo||'')||/Hidden halo/.test([f.gallery,f.gallery2,f.gallery3].join(' '));
 const pave=f.accentCoverage&&f.accentCoverage!=='None';const side=f.sideStones&&f.sideStones!=='None'?f.sideStones:'';
 const edge=stone?a+(halo?halo*.95+.2:bezel?.5:0):0;
 /* top view */
 const taper=/Tapered|Knife/.test(f.profile||'')&&stone;const hw=bw/2,cw=taper?hw*.62:hw;
 let top=`<polygon points="-13,${n(-hw)} ${n(-edge)},${n(-cw)} ${n(edge)},${n(-cw)} 13,${n(-hw)} 13,${n(hw)} ${n(edge)},${n(cw)} ${n(-edge)},${n(cw)} -13,${n(hw)}" fill="${M[1]}" fill-opacity=".55" stroke="${M[2]}" stroke-width=".16"/>`;
 if(/Split/.test(f.profile||'')&&stone)top+=`<path d="M-13,0 L${n(-edge-.4)},0 M13,0 L${n(edge+.4)},0" stroke="#fff" stroke-width="${n(bw*.3)}"/>`;
 const sx=stone?edge+(side?2.1:0):0;
 if(pave){const r=Math.min(cw*.62,(parseFloat(f.accentSize)||1.2)/2);const end={'Quarter way':7,'Half way':10,'Three-quarter':12,'Full eternity':13}[f.accentCoverage]||10;
  top+=`<path d="M${n(-end)},0 L${n(-sx-.5)},0 M${n(sx+.5)},0 L${n(end)},0" stroke="${ink}" stroke-width="${n(r*1.5)}" stroke-linecap="round" stroke-dasharray="0 ${n(r*2.3)}" opacity=".55"/>`}
 if(side&&stone){const s=1.6;[-1,1].forEach(d=>{const x=d*(edge+s+.25);
  top+=/baguette/i.test(side)?`<polygon points="${n(x-d*s)},${n(-s*.75)} ${n(x+d*s)},${n(-s*.45)} ${n(x+d*s)},${n(s*.45)} ${n(x-d*s)},${n(s*.75)}" fill="${tint}" ${line.replace('fill="none"','')}/>`
   :/trillion/i.test(side)?`<polygon points="${n(x-d*s)},${n(-s)} ${n(x+d*s)},0 ${n(x-d*s)},${n(s)}" fill="${tint}" ${line.replace('fill="none"','')}/>`
   :/pear|marquise/i.test(side)?`<ellipse cx="${n(x)}" cy="0" rx="${n(s)}" ry="${n(s*.62)}" fill="${tint}" ${line.replace('fill="none"','')}/>`
   :`<circle cx="${n(x)}" cy="0" r="${n(s*.9)}" fill="${tint}" ${line.replace('fill="none"','')}/>`})}
 if(stone){
  for(let h=halo;h>0;h--)top+=gemOutline(f.shape,a+h*.95-.3,b+h*.95-.3,`fill="${M[0]}" stroke="${ink}" stroke-width=".55" stroke-linecap="round" stroke-dasharray="0 .86" opacity=".7"`);
  if(bezel)top+=gemOutline(f.shape,a+.5,b+.5,`fill="${M[1]}" stroke="${M[2]}" stroke-width=".16"`);
  top+=gemOutline(f.shape,a,b,`fill="${tint}" stroke="${ink}" stroke-width=".2"`);
  const step=/Emerald|Asscher/.test(f.shape||'');
  top+=gemOutline(f.shape,a*.56,b*.56,line+' opacity=".6"');if(step)top+=gemOutline(f.shape,a*.78,b*.78,line+' opacity=".4"');
  else top+=`<path d="M${n(-a*.56)},0 L${n(-a*.93)},0 M${n(a*.56)},0 L${n(a*.93)},0 M0,${n(-b*.56)} L0,${n(-b*.93)} M0,${n(b*.56)} L0,${n(b*.93)}" ${line} opacity=".4"/>`;
  if(!bezel&&!/Tension|Flush|Channel/.test(f.settingType||'')){const pc=/3/.test(f.prongCount||'')?3:/6/.test(f.prongCount||'')?6:/8/.test(f.prongCount||'')?8:4;const dbl=/double/.test(f.prongCount||'');const off=pc===4?45:pc===3?-90:pc===8?22.5:0;
   for(let i=0;i<pc;i++){const t=(off+i*360/pc)*Math.PI/180;const kx=boxy&&pc===4?1.32:1;const px=Math.max(-a,Math.min(a,a*Math.cos(t)*kx)),py=Math.max(-b,Math.min(b,b*Math.sin(t)*kx));
    (dbl?[-.28,.28]:[0]).forEach(o=>{top+=`<circle cx="${n(px+o*Math.sin(t))}" cy="${n(py-o*Math.cos(t))}" r="${dbl?.3:.42}" fill="${M[1]}" stroke="${M[2]}" stroke-width=".12"/>`})}}}
 /* profile, looking through the ring */
 const D=11.63+.8128*(+f.size||6.5),R=D/2,t=Math.max(1.4,Math.min(2.4,bw*.55+.6));const w=stone?2*a:0;const gap={'Low profile':.5,'Medium':1.3,'High set':2.2}[f.headHeight]||1;
 const crown=w*.14,pav=Math.min(w*.43,4.2);const yTop=-(R+t);const yG=stone?yTop-gap-pav:yTop;const yT=yG-crown;
 let pr=`<circle r="${n(R+t)}" fill="${M[1]}" fill-opacity=".55" stroke="${M[2]}" stroke-width=".16"/><circle r="${n(R)}" fill="#fff" stroke="${M[2]}" stroke-width=".16"/>`;
 if(stone){const g=w/2;
  if(/Cathedral/.test((f.profile||'')+(f.settingType||'')))pr+=`<path d="M${n(-(R+t)*.86)},${n(-(R+t)*.5)} Q${n(-g*1.6)},${n(yG+pav*.4)} ${n(-g*.9)},${n(yG+.3)} M${n((R+t)*.86)},${n(-(R+t)*.5)} Q${n(g*1.6)},${n(yG+pav*.4)} ${n(g*.9)},${n(yG+.3)}" fill="none" stroke="${M[2]}" stroke-width=".5"/>`;
  if(bezel)pr+=`<path d="M${n(-g-.45)},${n(yG-.5)} L${n(-g*.55)},${n(yTop+.15)} L${n(g*.55)},${n(yTop+.15)} L${n(g+.45)},${n(yG-.5)}Z" fill="${M[1]}" stroke="${M[2]}" stroke-width=".16"/>`;
  else pr+=`<path d="M${n(-g*.42)},${n(yTop+.2)} L${n(-g-.12)},${n(yG-.55)} M${n(g*.42)},${n(yTop+.2)} L${n(g+.12)},${n(yG-.55)} M${n(-g*.42)},${n(yTop+.1)} L${n(g*.42)},${n(yTop+.1)}" fill="none" stroke="${M[2]}" stroke-width=".42" stroke-linecap="round"/>`;
  if(hidden)pr+=`<path d="M${n(-g*.72)},${n(yG+pav*.45)} L${n(g*.72)},${n(yG+pav*.45)}" stroke="${ink}" stroke-width=".5" stroke-linecap="round" stroke-dasharray="0 .8"/>`;
  if(halo)pr+=`<path d="M${n(-g-halo*.95)},${n(yG)} L${n(-g-.3)},${n(yG)} M${n(g+.3)},${n(yG)} L${n(g+halo*.95)},${n(yG)}" stroke="${ink}" stroke-width=".6" stroke-linecap="round" stroke-dasharray="0 .86" opacity=".7"/>`;
  if(side)[-1,1].forEach(d=>{const x=d*(g+halo*.95+1.5);pr+=`<polygon points="${n(x-1.2)},${n(yG+.9)} ${n(x-.7)},${n(yG+.4)} ${n(x+.7)},${n(yG+.4)} ${n(x+1.2)},${n(yG+.9)} ${n(x)},${n(yG+2.2)}" fill="${tint}" stroke="${ink}" stroke-width=".16"/>`});
  if(!bezel)pr+=`<polygon points="${n(-g*.56)},${n(yT)} ${n(g*.56)},${n(yT)} ${n(g)},${n(yG)} 0,${n(yG+pav)} ${n(-g)},${n(yG)}" fill="${tint}" stroke="${ink}" stroke-width=".2"/><path d="M${n(-g)},${n(yG)} L${n(g)},${n(yG)}" ${line} opacity=".5"/>`;
  else pr+=`<polygon points="${n(-g*.56)},${n(yT)} ${n(g*.56)},${n(yT)} ${n(g)},${n(yG)} ${n(-g)},${n(yG)}" fill="${tint}" stroke="${ink}" stroke-width=".2"/>`}
 if(pave)pr+=`<path d="M${n(-(R+t/2)*Math.sin(1.1))},${n(-(R+t/2)*Math.cos(1.1))} A${n(R+t/2)},${n(R+t/2)} 0 0 1 ${n((R+t/2)*Math.sin(1.1))},${n(-(R+t/2)*Math.cos(1.1))}" fill="none" stroke="${ink}" stroke-width=".5" stroke-linecap="round" stroke-dasharray="0 .9" opacity=".5"/>`;
 const ph=R+t+(stone?gap+pav+crown:0)+1;const vw=Math.max(26,2*(R+t)+2);
 const cap2=(l,s)=>`<figure><svg viewBox="${s}" role="img" aria-label="${l}">`;
 return `<div class="sketch">${cap2('Top view','-13.5 -8 27 16')}${top}</svg><figcaption>Top view</figcaption></figure>${cap2('Profile',`${n(-vw/2)} ${n(-ph)} ${n(vw)} ${n(ph+R+t+1)}`)}${pr}</svg><figcaption>Profile${f.size?' · US '+f.size:''}</figcaption></figure></div>`}

/* ================= quotes and timing ================= */
const LEADW={'In stock':0,'1–2 weeks':2,'3–4 weeks':4,'5–8 weeks':8,'2–3 months':13,'3+ months':16};
const longDate=x=>x.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
function dueInfo(d){if(!d.due)return null;const due=new Date(d.due+'T12:00:00');if(isNaN(due))return null;
 const leads=d.rings.map((r,i)=>resolve(d,i).leadTime).filter(x=>x in LEADW);const lead=leads.sort((a,b)=>LEADW[b]-LEADW[a])[0]||'';
 const now=new Date();now.setHours(12,0,0,0);const days=x=>Math.round((x-now)/864e5);
 if(!lead)return {due,lead:'',text:`Needed by ${longDate(due)}, ${days(due)>=0?days(due)+' days from now':Math.abs(days(due))+' days ago'}. Choose a lead time under Cost & sourcing to see when to order.`,late:false};
 const by=new Date(due.getTime()-LEADW[lead]*7*864e5);const n=days(by);
 return {due,lead,by,late:n<0,text:`Needed by ${longDate(due)}. With a lead time of ${lead.toLowerCase()}, order by ${longDate(by)}: ${n>0?n+' day'+(n>1?'s':'')+' left.':n===0?'that is today.':'that was '+Math.abs(n)+' day'+(n<-1?'s':'')+' ago, so order now or ask about a rush.'}`}}
function quotesSec(d){const qs=d.quotes||[];const priced=qs.filter(q=>+q.price>0);const min=priced.length?Math.min(...priced.map(q=>+q.price)):0;const di=dueInfo(d);
 return `<details class="panel sec" data-g="quotes" ${S.ui.open.quotes?'open':''}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">Quotes & timing</span><span class="n">${qs.length?qs.length+' quote'+(qs.length>1?'s':'')+(min?' · from '+money(min):''):d.due?'date set':'none yet'}</span></summary>
  <div class="inner" style="grid-template-columns:minmax(0,1fr)">
   <div class="f"><label for="d-due"><span>Needed by</span><span class="hint">a proposal, anniversary or birthday</span></label><input type="date" id="d-due" value="${esc(d.due||'')}"></div>
   ${di?`<p class="fnote duenote ${di.late?'late':''}">${esc(di.text)}</p>`:''}
   <div class="f"><label><span>Jeweler quotes</span><span class="hint">private, never printed or shared</span></label>
    <div class="quotes">${qs.map((q,j)=>`<div class="qrow ${min&&+q.price===min&&priced.length>1?'best':''}" data-q="${j}"><input type="text" data-qk="who" placeholder="Jeweler" value="${esc(q.who||'')}" maxlength="60" aria-label="Jeweler"><input type="number" data-qk="price" placeholder="Price" inputmode="numeric" min="0" value="${q.price===''||q.price==null?'':+q.price}" aria-label="Price"><select data-qk="lead" class="${q.lead?'filled':''}" aria-label="Lead time"><option value="">Lead time</option>${O.leadTime.map(o=>`<option ${o===q.lead?'selected':''}>${o}</option>`).join('')}</select><button type="button" class="btn sm ghost" data-qdel="${j}">Remove</button></div>`).join('')}
    <div><button type="button" class="btn sm" id="q-add">Add a quote</button>${priced.length>1?`<span class="muted" style="font-size:12.5px;margin-left:10px">Lowest is outlined.</span>`:''}</div></div></div></div></details>`}
function quotesWire(d){const due=$('#d-due');if(!due)return;due.onchange=()=>{d.due=due.value;save();keepScroll()};
 $('#q-add').onclick=()=>{(d.quotes=d.quotes||[]).push({id:'q'+uid(),who:'',price:'',lead:''});S.ui.open.quotes=true;save();keepScroll()};
 document.querySelectorAll('.qrow').forEach(row=>{const q=d.quotes[+row.dataset.q];row.querySelectorAll('[data-qk]').forEach(x=>{x.onchange=()=>{const k=x.dataset.qk;q[k]=k==='price'?(x.value===''?'':Math.max(0,+x.value||0)):x.value.slice(0,60);save();if(k!=='who')keepScroll()}});
  row.querySelector('[data-qdel]').onclick=()=>{d.quotes.splice(+row.dataset.q,1);save();keepScroll()}})}

function vBrief(el,viewOnly){const d=design(S.ui.design)||S.designs[0];if(!d){location.hash='#designs';return}const p=person(d.recipient);const today=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
 const set=d.kind==='set';
 const tile=(t,rows,cls='',extra='')=>rows.length||extra?`<section class="tile ${cls}"><h3>${t}</h3>${rows.length?`<dl>${rows.map(([a,b,tag])=>`<div><dt>${a}</dt><dd>${b}${tag?'<span class="tag sh">set</span>':''}</dd></div>`).join('')}</dl>`:''}${extra}</section>`:'';
 /* On paper a ring is described part by part, in build order, so no heading covers two parts of the ring. */
 const PARTS=[['Overview',['ringType','style','size','fit','pairing']],['Center stone',['stoneType','stoneColor','shape','carat','colorGrade','clarity','cut','ratio','fluorescence','origin','cert','orientation']],
  ['Head · holds the center stone',['settingType','prongCount','prongStyle','accentMetal','headHeight','gallery','gallery2','gallery3']],['Around the center stone',['halo','sideStones']],
  ['Band',['bandWidth','profile','edge']],['Stones on the band',['accentCoverage','accentLayout']],['Metal · whole ring',['metal','karat','finish']],['Hidden details',['insideStones','insideStoneType','insideStonePos','surprise']]];
 const SMALL=['accentStone','accentSetting','accentCount','accentSize'];const RELABEL={accentCoverage:'Coverage',accentLayout:'Layout',accentStone:'Small stone',accentSetting:'Small stone setting',accentCount:'Number of small stones',accentSize:'Small stone size',gallery:'Gallery detail',style:'Overall style'};
 const specTiles=(d,i)=>{const f=resolve(d,i);const vis=new Set(groupsOf(d).flatMap(g=>visible(g,f).map(x=>x[0])));const has=k=>vis.has(k)&&f[k]!==''&&f[k]!=null;const on=k=>has(k)&&!/^None\b/.test(String(f[k]));
  let parts=isRing(d)?PARTS.map(([t,ks])=>[t,ks.slice()]):groupsOf(d).map(g=>[g.t,g.f.map(x=>x[0])]);
  if(isRing(d)){const small=SMALL.filter(has);const haloOn=on('halo')||on('sideStones'),bandOn=on('accentCoverage');
   if(small.length){if(haloOn&&bandOn)parts.splice(6,0,['Small stones · halo and band alike',SMALL]);else parts[bandOn||!haloOn?5:3][1].push(...SMALL)}}
  const none=[];let n=0;const row=k=>[RELABEL[k]||LABEL[k],esc(k==='size'?sizeLabel(f[k]):f[k]),set&&d.sharedKeys.includes(k)];
  const out=parts.map(([t,ks])=>{const rows=ks.filter(has);if(!rows.length)return '';
   if(rows.every(k=>/^None\b/.test(String(f[k]))&&k!=='stoneType')){rows.forEach(k=>none.push(LABEL[k]));return ''}
   return tile(`<b class="pn">${++n}</b>${t}`,rows.map(row))}).join('');
  return out+(none.length?tile('Not included',[],'',`<p>${esc(none.join(', '))}</p>`):'')};
 const engTxt=e=>esc(e.kind==='Icon'?e.icon+' symbol':e.kind==='Fingerprint'||e.kind==='Handwriting'?e.kind+(e.text?' ('+e.text+')':''):'“'+e.text+'”'+(e.font?' in '+e.font.toLowerCase():''));
 const prompt=aiPrompt(d);const f0=resolve(d,0);const h=headline(f0);
 const wearers=[...new Set(d.rings.map((r,i)=>wearer(d,i)))].map(person).filter(Boolean);
 const stats=[['Center',esc(h.big),esc(h.small)],['Metal',`${swatch(f0.metal)} ${esc(metalLabel(f0))}`,''],
  isRing(d)?['Ring size',esc(wearers.map(w=>w.size?sizeLabel(w.size).split(' · ')[0]:'').filter(Boolean).join(' / ')||'Not set'),wearers.length>1?esc(wearers.map(w=>w.name).join(' / ')):esc(wearers[0]?.finger||'')]:['For',esc(forNames(d)),''],
  ['Estimate',money(designCost(d)),budgetOf(d)?'Budget '+esc(budgetOf(d)):'']];
 const who=w=>tile(wearers.length>1?esc(w.name):'Wearer',(isRing(d)?[['Name',w.name],['Worn on',w.finger],['Size found by',w.sizeSource],['Knuckle / fit',w.knuckle]]:[['Name',w.name],['Necklace length',pieceOf(d)==='Necklace'?w.chainLength:''],['Wrist size',pieceOf(d)==='Bracelet'?w.wristSize:''],['Ankle size',pieceOf(d)==='Anklet'?w.ankleSize:'']]).filter(x=>x[1]).map(([a,b])=>[a,esc(b)]))
  +tile(wearers.length>1?esc(w.name)+': taste':'Taste',[['Metals',(w.metals||[]).join(', ')],['Stones',(w.stonePref||[]).join(', ')],['Style',(w.stylePref||[]).join(', ')],['Undertone',w.undertone],['Lifestyle',w.lifestyle],['Sensitivities',w.allergy],['Birthstone',w.birthMonth]].filter(x=>x[1]).map(([a,b])=>[a,esc(b)]),'',w.notes?`<p class="q">“${esc(w.notes)}”</p>`:'');
 const findTiles=dFinds(d).map(l=>`<section class="tile find">${findPhoto(l)?`<div class="lthumb">${ph(findPhoto(l))}</div>`:''}<div><h3>Listing we liked · ${esc(l.store)}</h3><p>${esc(l.desc)}</p><p class="u">${esc(l.url)}</p></div></section>`).join('');
 const means=d.rings.map((r,i)=>meaningsFor(resolve(d,i),r.eng)).flat().filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i).map(([k,v])=>`<div class="mrow"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('');
 const whoTiles=wearers.map(who).join('')+(takesText(d)?tile('What we think',[],'',`<p class="q">${esc(takesText(d))}</p>`):'');
 el.innerHTML=(viewOnly?`<div class="head"><div><div class="eyebrow">${APP} · shared brief</div><h1>${esc(pieceOf(d))} brief</h1><p class="sub">A read-only design brief. Nothing here can be changed.</p></div><div class="brief-tools"><button class="btn gold" id="b-pdf">Save as PDF</button></div></div>`
  :`<div><a href="#design-${d.id}" class="btn ghost sm back">← Back to design</a></div><div class="head"><div><div class="eyebrow">${esc(pieceOf(d))} brief</div><h1>Hand it to a jeweler</h1><p class="sub">One organized sheet with every spec, size, engraving and note. Save it as a PDF, or copy a read-only link to text a jeweler.</p></div>
  <div class="brief-tools"><select id="b-d" class="filled" style="width:auto" aria-label="Design">${S.designs.map(x=>`<option value="${x.id}" ${x.id===d.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select><button class="btn" id="b-copy">Copy image prompt</button><button class="btn" id="b-link">Copy link</button><button class="btn gold" id="b-pdf">Save as PDF</button></div></div>`)+`
 <article class="paper" id="paper">
  <header class="bh"><img class="bi" src="assets/icon-192.png" alt="" onerror="this.remove()"><div class="bn"><div class="wm">${APP}</div><small>${esc(pieceOf(d))} brief</small></div><div class="bd"><b>${today}</b><span>${dueInfo(d)?'Needed by '+longDate(dueInfo(d).due):'Status: '+esc(d.status)}</span></div></header>
  <div class="bt"><div class="eyebrow">${esc([pieceOf(d)==='Other ring'?kindLabel(d):pieceOf(d),FORWHO[d.forWho]||'',forNames(d)].filter(Boolean).join(' · '))}</div><h1>${esc(d.name)}</h1>
   ${set?`<p class="lede">A matched set of ${d.rings.length}: ${esc(d.rings.map(r=>r.role.toLowerCase()).join(', '))}.${d.sharedKeys.length?` Matched across the set: ${esc(d.sharedKeys.map(k=>LABEL[k]).join(', ').toLowerCase())}.`:''}</p>`:''}</div>
  <div class="bstats">${stats.map(([a,b,c])=>`<div class="stat"><span>${a}</span><b>${b}</b>${c?`<small>${c}</small>`:''}</div>`).join('')}</div>
  ${d.notes?`<section class="tile note"><h3>Notes for the jeweler</h3><p>${esc(d.notes)}</p></section>`:''}

  ${d.rings.map((r,i)=>{const f=resolve(d,i);return `<div class="rsec"><h2>${set?`<span class="no">${i+1}</span>`:''}${esc(set?r.role:'Specifications')}</h2>
   <div class="tiles">${sketch(f)?`<section class="tile sk"><h3>Sketch · to scale</h3>${sketch(f)}</section>`:''}${specTiles(d,i)}${isRing(d)||r.eng.length?tile('Engravings',r.eng.map(e=>[esc(e.loc),engTxt(e)]),'',r.eng.length?`<div class="estrip">${strip(f,r.eng)}</div>`:'<p class="q">None</p>'):''}
   ${tile('Cost',[...costsOf(d).filter(([k])=>r.cost[k]!==''&&r.cost[k]!=null).map(([k,l])=>[l,`<span class="mono">${money(r.cost[k])}</span>`]),[`<b>${set?'Ring total':'Total'}</b>`,`<b class="mono">${money(ringCost(r))}</b>`]])}${set?'':whoTiles+findTiles+`<section class="tile mean noprint"><h3>What it means</h3>${means}</section>`}</div></div>`}).join('')}
  ${set?`<h2>Who it is for</h2><div class="tiles">${whoTiles}</div>`:''}

  ${photosOf(d.id).length?`<h2>Reference photos</h2><div class="pgrid">${photosOf(d.id).slice(0,8).map(x=>`<figure>${ph(x)}<figcaption>${esc([x.note,x.text,x.src==='web'?host(x.page||x.url):''].filter(Boolean).join(' · '))}</figcaption></figure>`).join('')}</div>`:''}
  ${set&&dFinds(d).length?`<h2>Listings we liked</h2><div class="tiles">${findTiles}</div>`:''}
  ${set?`<div class="noprint"><h2>What it means</h2><div class="means">${means}</div></div>`:''}
  <div class="noprint"><h2>AI image prompt</h2><p class="lede">Paste this into an image tool to picture the ${noun(d)}. It is left off the printed sheet.</p>
  <div class="prompt" id="b-prompt">${esc(prompt)}</div></div>
  <div class="foot"><span>Prepared with ${APP}</span><span>${isRing(d)?'All sizes are US ring sizes.':esc(pieceOf(d))}</span><span>${today}</span></div>
 </article>`;
 $('#b-pdf').onclick=()=>{if(FRAMED){toast('In the installed app this opens Print, where you choose Save as PDF. This preview has printing turned off.');return}window.print()};
 if(viewOnly)return;
 $('#b-link').onclick=async()=>{if(FRAMED){toast('Links work in the installed app. This preview cannot be linked to.');return}copyText(await briefLink(d),'Jeweler link copied. Paste it into a text or email.')};
 $('#b-d').onchange=e=>{S.ui.design=e.target.value;save();render()};
 $('#b-copy').onclick=()=>{navigator.clipboard?.writeText(prompt).then(()=>toast('Image prompt copied'),()=>{const r=document.createRange();r.selectNodeContents($('#b-prompt'));const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Prompt selected. Press Copy.')})};
}
async function briefLink(d){const ids=[...new Set(d.rings.map((r,i)=>wearer(d,i)))];const {quotes,takes,...dd}=d;
 return location.href.split('#')[0]+'#b='+await packLink({v:1,design:dd,people:S.people.filter(p=>ids.includes(p.id)),photos:photosOf(d.id).filter(p=>p.url).map(p=>({id:p.id,url:p.url,page:p.page,note:p.note,text:p.text})),finds:dFinds(d).map(x=>({store:x.store,url:x.url,desc:x.desc}))})}
function copyText(t,msg){const ok=()=>toast(msg);const no=()=>prompt('Copy this link',t);navigator.clipboard?navigator.clipboard.writeText(t).then(ok,no):no()}
/* One place to send a design out: a read-only link, a PDF, or an editable copy. */
function shareSheet(d){const L=$('#layer');const row=(k,t,s)=>`<button type="button" class="shrow" data-sh="${k}"><b>${t}</b><span>${s}</span></button>`;
 L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal" role="dialog" aria-label="Share" style="width:min(460px,100%)"><div><div class="eyebrow">Share</div><h2 style="font-size:30px;margin-top:6px">${esc(d.name)}</h2></div>
  <div class="shlist">${row('text','Text or email a link','A read-only brief for a jeweler. They can view and print it, not change it.')}${row('pdf','Save as PDF','Opens the brief ready to print or save.')}${row('view','View the brief','See the sheet before you send it.')}${row('copy','Send an editable copy','For your partner: they get their own copy of this design to change.')}</div>
  <div class="row" style="justify-content:flex-end"><button class="btn ghost" id="sh-x">Close</button></div></div></div>`;
 const close=()=>L.innerHTML='';$('#sh-x').onclick=close;$('#scrim').onclick=e=>{if(e.target.id==='scrim')close()};
 L.querySelectorAll('[data-sh]').forEach(b=>b.onclick=async()=>{const k=b.dataset.sh;
  if(k==='copy'){shareModal(d);return}
  if(k==='text'){if(FRAMED){toast('Links work in the installed app. This preview cannot be linked to.');return}const link=await briefLink(d);close();
   if(navigator.share){try{await navigator.share({title:APP+': '+d.name,text:d.name+' · '+pieceOf(d).toLowerCase()+' brief',url:link});return}catch(e){if(e&&e.name==='AbortError')return}}
   copyText(link,'Link copied. Paste it into a text or email.');return}
  S.ui.design=d.id;close();location.hash='#brief';if(k==='pdf')setTimeout(()=>{if(FRAMED)toast('In the installed app this opens Print, where you choose Save as PDF.');else window.print()},450)})}
/* A brief opened from a link: read-only, and nothing on this device is touched. */
let VIEW_ONLY=false;
async function briefPage(){let j=null;try{j=tidy(await unpackLink(location.hash.slice(3)))}catch(e){}
 let g=$('#gate');if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}
 if(!j||!j.design||!Array.isArray(j.design.rings)||!j.design.rings.length){g.innerHTML=`<div class="panel gate-card"><div class="wm" style="justify-content:center">${APP}</div><div class="gate-head"><h2>This link could not be read</h2><p class="sub">Ask for a new link and try again.</p></div></div>`;return}
 VIEW_ONLY=true;S=blank();const d=importShared(j);if(typeof j.design.due==='string'&&/^\d{4}-\d\d-\d\d$/.test(j.design.due))d.due=j.design.due;
 (Array.isArray(j.finds)?j.finds:[]).slice(0,12).forEach(x=>{if(x&&typeof x.url==='string'&&/^https?:\/\//.test(x.url))S.finds.push({id:'f'+uid(),design:d.id,store:String(x.store||'Listing').slice(0,60),url:x.url.slice(0,500),desc:String(x.desc||'').slice(0,200)})});
 S.ui.design=d.id;g.classList.add('bview');g.innerHTML='<div class="wrap" id="bv"></div>';vBrief($('#bv'),true)}

/* ================= Search design ================= */
function searchTerms(d){const f=resolve(d,0);const t=[];const on=k=>f[k]&&!/^(None|Not applicable|Same as band|Not sure)/.test(f[k]);const lc=x=>String(x).toLowerCase();
 if(!isRing(d)){const P=pieceOf(d);if(designMale(d,0))t.push('mens');
  if(hasStone(f)){const a=f.carat||f.caratTotal;if(a)t.push(a.replace(/ ct.*/,'').replace(/\.00$/,'')+' carat'+(f.caratTotal?' total':''));if(on('gemSize'))t.push(f.gemSize.replace(' mm','mm'));if(on('stoneColor')&&!/Colorless|Near/.test(f.stoneColor))t.push(lc(f.stoneColor));if(f.shape)t.push(lc(f.shape));t.push(lc(f.stoneType.replace('Natural ','')));if(on('halo'))t.push('halo');if(on('pSetting')&&!/^Prong$/.test(f.pSetting))t.push(lc(short(f.pSetting)))}
  const st=lc(short(sty(f)).split(' /')[0]);if(st&&!/^(chain|pendant)$/.test(st))t.push(st);
  if(on('chainStyle')&&(!WHEN.chainStyle||WHEN.chainStyle(f)))t.push(lc(f.chainStyle.split(' /')[0])+' chain');
  if(on('chainWidth')&&parseFloat(f.chainWidth)>=2)t.push(f.chainWidth.replace(' mm','mm'));
  if(on('chainLength'))t.push(f.chainLength.replace(/Adjustable /,'').replace(/ in.*/,' inch'));
  if(on('hoopSize')&&WHEN.hoopSize(f))t.push(f.hoopSize.replace(' mm','mm'));
  if(on('gauge'))t.push(f.gauge.split(' ')[0].replace('g',' gauge'));
  if(on('earBack')&&WHEN.earBack(f)&&/Screw|Lever|Flat/.test(f.earBack))t.push(lc(short(f.earBack)));
  if(P==='Nose ring'&&on('piercingSpot')&&/Septum/.test(f.piercingSpot))t.push('septum');
  if(f.karat&&/k$/.test(f.karat))t.push(f.karat);if(f.metal)t.push(lc(short(f.metal)));
  const nn=lc(P==='Nose ring'&&/Septum/.test(f.piercingSpot||'')?'ring':P);if(!t.join(' ').includes(nn.replace(/s$/,'')))t.push(nn);
  return [...new Set(t.join(' ').split(' '))].join(' ')}
 const band=!hasStone(f);
 if(!band){
  if(f.carat)t.push(f.carat.replace(' ct','').replace(/\.00$/,'')+' carat');
  if(on('stoneColor')&&!/Colorless|Near/.test(f.stoneColor))t.push(lc(f.stoneColor));
  if(f.shape)t.push(lc(f.shape));
  t.push(lc(f.stoneType.replace('Natural ','')));
  if(on('halo'))t.push(lc(f.halo));
  if(on('sideStones'))t.push('three stone');
  else if(f.style&&!/Plain|Minimal|Halo|Pavé/.test(f.style))t.push(lc(f.style.split(' (')[0].split(' /')[0]));
  if(on('settingType')&&!/^Prong$/.test(f.settingType))t.push(lc(f.settingType.split(' /')[0]));
  if(/^[3468] prongs/.test(f.prongCount||''))t.push(f.prongCount.replace(' prongs',' prong'));
  if(on('orientation')&&f.orientation!=='North-south')t.push(lc(f.orientation));
 }
 if(on('accentLayout')&&!/Straight/.test(f.accentLayout))t.push(lc(f.accentLayout.split(' /')[0].split(' (')[0]));
 if(on('accentCoverage'))t.push(f.accentCoverage==='Full eternity'?'eternity':lc(f.accentSetting&&on('accentSetting')?f.accentSetting.replace('Micro-pavé','pavé'):'pavé'));
 if(on('profile')&&!/^(Flat|Half-round)$/.test(f.profile))t.push(lc(f.profile.replace('Cathedral shoulders','cathedral')));
 if(band){if(f.bandWidth)t.push(f.bandWidth.replace(' mm','mm'));if(on('fit')&&/Comfort/.test(f.fit))t.push('comfort fit');if(on('finish')&&f.finish!=='High polish')t.push(lc(f.finish.split(' /')[0].replace('Satin','brushed')))}
 if(on('edge')&&f.edge!=='Plain')t.push(lc(f.edge));
 t.push(lc(f.ringType||'engagement ring').replace("men's ",'mens ').replace(' / ring guard',''));
 if(f.karat&&/k$/.test(f.karat))t.push(f.karat);
 if(f.metal)t.push(lc(f.metal.replace(/Two-tone.*/,'two tone')));
 if(d.kind==='set')t.push('bridal set');
 return [...new Set(t.join(' ').split(' '))].join(' ')}
const PRICE={'Under $1,500':[0,1500],'$1,500–3,000':[1500,3000],'$3,000–5,000':[3000,5000],'$5,000–8,000':[5000,8000],'$8,000–12,000':[8000,12000],'$12,000–20,000':[12000,20000],'$20,000+':[20000,0]};
function simPrice(d){const p=S.ui.simP&&S.ui.simP[d.id];if(p!==undefined)return p;return PRICE[budgetOf(d)]?budgetOf(d):''}
const priceNum=s=>{const m=String(s||'').replace(/,/g,'').match(/\d+(\.\d+)?/);return m?+m[0]:NaN};
function searchURL(q,where,pr){const r=PRICE[pr];const tb=r?'&tbs='+encodeURIComponent('mr:1,price:1'+(r[0]?',ppr_min:'+r[0]:'')+(r[1]?',ppr_max:'+r[1]:'')):'';const g=(x,m)=>'https://www.google.com/search?q='+encodeURIComponent(x)+(m?'&tbm='+m:'')+(m==='shop'?tb:'');
 if(where==='shopping')return g(q,'shop');if(where==='images')return g(q,'isch');if(where==='pinterest')return 'https://www.pinterest.com/search/pins/?q='+encodeURIComponent(q);
 const st=S.stores.find(x=>x.id===where);return st?g('site:'+st.domain+' '+q):g(q,'shop')}
/* ================= Similar rings ================= */
/* "Search design" lands here. The search words are built from the design, so nothing is retyped.
   Signed in, results load in the page with photo, price and link (through the ring-search function).
   Otherwise the same search opens on each store's own site with one tap. */
const SIM={};
function vSimilar(el){const d=design(S.ui.design)||S.designs[0];if(!d){location.hash='#designs';return}S.ui.design=d.id;
 S.ui.simQ=S.ui.simQ||{};const q=(S.ui.simQ[d.id]||searchTerms(d)).trim();const st=S.stores.find(x=>x.id===S.ui.simWhere);const where=st?st.id:'all';const pr=simPrice(d);
 const key=d.id+'|'+q+'|'+where+'|'+pr;const hit=SIM[key];
 const places=[['shopping','Google Shopping'],['images','Google Images'],['pinterest','Pinterest'],...S.stores.map(x=>[x.id,x.name])];
 const saved=r=>S.finds.some(x=>x.url===r.link);
 const results=!cloud.ready?(CLOUD_ON?`<div class="panel" style="padding:32px 24px;text-align:center"><h2>See photos and prices here</h2><p class="sub" style="margin:8px auto 16px">Sign in and matching pieces load on this page, ready to scroll and save.</p><button class="btn gold" id="sm-in">Sign in</button></div>`:'')
  :!hit||hit.busy?'<div class="panel muted" style="padding:40px;text-align:center" id="sm-wait">Finding pieces like yours…</div>'
  :hit.err?'<div class="panel" style="padding:32px 24px;text-align:center"><p class="err">Results could not be loaded just now. Try Search again, or open the search on a store below.</p></div>'
  :hit.rows.length?`<div class="rgrid">${hit.rows.map((r,n)=>`<article class="panel rcard"><a href="${esc(r.link)}" target="_blank" rel="noopener" aria-label="${esc(r.title)}">${ph({url:r.image,note:r.title})}</a><div class="body"><div class="tt">${esc(r.title)}</div><div class="dd">${esc(r.store)}</div><div class="foot"><span class="price mono">${esc(r.price||'See site')}</span><div class="row" style="flex-wrap:nowrap;gap:4px"><button class="btn sm" data-keep="${n}" ${saved(r)?'disabled':''}>${saved(r)?'Saved':'Save'}</button><a class="btn sm ghost" href="${esc(r.link)}" target="_blank" rel="noopener">Open ↗</a></div></div></div></article>`).join('')}</div>`
  :'<div class="panel muted" style="padding:40px;text-align:center">Nothing matched. Try fewer search words.</div>';
 el.innerHTML=`<div><a href="#design-${d.id}" class="btn ghost sm back" style="padding-left:0">← Back to design</a></div>
 <div class="head"><div><div class="eyebrow">Search · ${esc(pieceOf(d))}</div><h1>Pieces like yours</h1><p class="sub">Searched from the choices you made for “${esc(d.name)}”, so there is nothing to retype. Save one you like and it joins this design's finds and its brief.</p></div>
  <div class="row"><select id="sm-d" class="filled" style="width:auto" aria-label="Design">${S.designs.map(x=>`<option value="${x.id}" ${x.id===d.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div></div>
 <form class="panel form2" id="sm-f">
  <div class="f wide"><label for="sm-q"><span>Search words</span><span class="hint">filled in from the design</span></label><textarea id="sm-q" rows="3">${esc(q)}</textarea></div>
  <div class="f"><label for="sm-price"><span>Price range</span>${person(d.recipient)&&person(d.recipient).budget?`<span class="hint">from ${esc(person(d.recipient).name)}'s budget</span>`:''}</label><select id="sm-price" class="filled"><option value="">Any price</option>${O.budget.map(o=>`<option ${o===pr?'selected':''}>${esc(o)}</option>`).join('')}</select></div>
  ${cloud.ready?`<div class="f"><label for="sm-where">Where to look</label><select id="sm-where" class="filled"><option value="all">All stores</option>${S.stores.map(x=>`<option value="${x.id}" ${x.id===where?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
  <div class="f" style="justify-content:flex-end"><div class="row"><button class="btn gold" id="sm-go">Search again</button><button type="button" class="btn ghost" id="sm-reset">Reset words</button></div></div>`:`<div class="f wide"><div class="row"><button class="btn" id="sm-go">Update links</button><button type="button" class="btn ghost" id="sm-reset">Reset words</button></div></div>`}
 </form>
 ${results}
 <section class="panel block"><header><h2>${cloud.ready?'Open the same search elsewhere':'Open this search'}</h2></header>
  <div class="list">${places.map(([id,name])=>`<div class="li"><div><div class="tt">${esc(name)}</div></div><a class="btn sm" href="${esc(searchURL(q,id,pr))}" target="_blank" rel="noopener">Open ↗</a></div>`).join('')}</div></section>`;
 $('#sm-d').onchange=e=>{S.ui.design=e.target.value;save();render();window.scrollTo(0,0)};
 $('#sm-q').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#sm-go').click()}};
 $('#sm-price').onchange=e=>{S.ui.simP=S.ui.simP||{};S.ui.simP[d.id]=e.target.value;save();render()};
 $('#sm-f').onsubmit=e=>{e.preventDefault();const v=$('#sm-q').value.replace(/\s+/g,' ').trim();if(v&&v!==searchTerms(d))S.ui.simQ[d.id]=v;else delete S.ui.simQ[d.id];const w=$('#sm-where');if(w)S.ui.simWhere=w.value;delete SIM[d.id+'|'+(v||searchTerms(d))+'|'+(w&&S.stores.find(x=>x.id===w.value)?w.value:'all')+'|'+pr];save();render()};
 $('#sm-reset').onclick=()=>{delete S.ui.simQ[d.id];save();render()};
 {const w=$('#sm-where');if(w)w.onchange=()=>{S.ui.simWhere=w.value;save();render()}}
 {const b=$('#sm-in');if(b)b.onclick=()=>authModal('in')}
 el.querySelectorAll('[data-keep]').forEach(b=>b.onclick=()=>{const r=hit.rows[+b.dataset.keep];const m=S.stores.find(x=>r.link.includes(x.domain));
  const nf={id:'f'+uid(),url:r.link,store:m?m.name:(r.store||'Other'),desc:r.title.slice(0,90),tag:'Overall look',liked:true,design:d.id};if(r.price)nf.price=r.price;
  if(r.image){const np=addWebPhoto(nf.id,r.image,r.link);if(np)nf.photo=np.id}
  S.finds.unshift(nf);save();b.textContent='Saved';b.disabled=true;toast('Saved to this design\'s finds')});
 if(cloud.ready&&!hit&&q)simRun(key,q,st,pr)}
async function simRun(key,q,st,pr){SIM[key]={busy:true};let out;const r=PRICE[pr];
 try{const {data,error}=await cloud.sb.functions.invoke('ring-search',{body:{q,store:st?st.name:'',min:r?r[0]:0,max:r?r[1]:0}});if(error)throw error;
  out={rows:(Array.isArray(data&&data.results)?data.results:[]).filter(r=>r&&/^https:\/\//i.test(r.link||'')).filter(x=>{if(!r)return true;const n=priceNum(x.price);return isNaN(n)||(n>=r[0]*0.9&&(!r[1]||n<=r[1]*1.1))}).slice(0,40).map(r=>({title:String(r.title||'').slice(0,140),price:String(r.price||'').slice(0,24),store:String(r.store||'').slice(0,60),link:r.link,image:/^https:\/\//i.test(r.image||'')?r.image:''}))}}
 catch(e){out={err:true,rows:[]}}
 SIM[key]=out;if(view()==='similar'&&$('#sm-wait'))keepScroll()}

/* ================= photos ================= */
/* Real photos only: your own uploads, or a photo that already exists on a store's site. Nothing is drawn or generated. */
const photosOf=o=>S.photos.filter(p=>p.owner===o);
const photoSrc=p=>p?(p.url||IMG[p.id]||''):'';
const coverOf=d=>S.photos.find(p=>p.id===d.cover&&p.owner===d.id)||photosOf(d.id)[0];
const findPhoto=x=>x?(S.photos.find(p=>p.id===x.photo&&p.owner===x.id)||photosOf(x.id)[0]):undefined;
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};
const takesText=d=>S.people.filter(p=>d.takes&&d.takes[p.id]).map(p=>p.name+': '+d.takes[p.id]).join(' · ');
function ph(p,cls=''){const u=photoSrc(p);return `<span class="ph ${cls} ${u?'':'bad'}">${u?`<img src="${esc(u)}" alt="${esc(p.note||'Photo')}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('bad');this.remove()">`:''}</span>`}
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const im=new Image();
 im.onload=()=>{const k=Math.min(1,1400/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};
 im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('not an image'))};im.src=u})}
async function addUploads(owner,files){let n=0;for(const f of files){if(!/^image\//.test(f.type))continue;try{const data=await shrink(f);const p={id:'ph'+uid(),owner,src:'upload'};
   const url=cloud.ready?await cloudUpload(p.id,data):'';if(url)p.url=url;else{IMG[p.id]=data;await idb.put(p.id,data)}S.photos.push(p);n++}catch(e){}}
 return n}
function addWebPhoto(owner,url,page){url=String(url||'').trim();if(!/^https:\/\/\S+$/i.test(url))return null;const p={id:'ph'+uid(),owner,src:'web',url};if(page&&/^https?:\/\//i.test(page))p.page=page;S.photos.push(p);return p}
function dropPhotos(test){S.photos.filter(test).forEach(p=>{delete IMG[p.id];idb.del(p.id);cloudRemove(p)});S.photos=S.photos.filter(p=>!test(p))}
function wipePhotos(){S.photos.forEach(cloudRemove);Object.keys(IMG).forEach(k=>delete IMG[k]);idb.clear()}
/* With sign-in on, a saved store link can fetch that page's own product photo. */
async function autoPhoto(find){if(!cloud.ready||findPhoto(find))return;try{const {data,error}=await cloud.sb.functions.invoke('ring-search',{body:{preview:find.url}});if(error||!data||!data.image)return;
  if(!S.finds.includes(find)||findPhoto(find))return;const np=addWebPhoto(find.id,data.image,find.url);if(!np)return;find.photo=np.id;if(!find.desc&&data.title)find.desc=String(data.title).slice(0,90);save();if(!$('#layer').innerHTML)keepScroll()}catch(e){}}
function photoSec(d){const ps=photosOf(d.id);const cv=coverOf(d);
 return `<details class="panel sec" data-g="photos" ${S.ui.open.photos!==false?'open':''}><summary><svg class="car" width="12" height="12" viewBox="0 0 12 12"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><span class="t">Photos</span><span class="n">${ps.length} added</span></summary>
    <div class="inner" style="grid-template-columns:minmax(0,1fr)">
     ${ps.length?`<div class="pgrid">${ps.map(p=>`<button type="button" class="pbtn" data-photo="${p.id}" aria-label="Open photo">${ph(p)}${cv&&cv.id===p.id?'<span class="pill cov">Cover</span>':''}</button>`).join('')}</div>`:'<p class="fnote">Real photos only. Add your own pictures, or a photo from a store\'s website.</p>'}
     <div class="f"><label for="ph-url">From a website</label>
      <div class="row" style="flex-wrap:nowrap"><input type="text" id="ph-url" placeholder="Paste an image link" style="flex:1;min-width:0"><button type="button" class="btn sm" id="ph-add">Add</button></div><p class="fnote" style="margin-top:2px">${cloud.ready?'Paste the link to the piece\'s page, or to its photo.':'On the store\'s site, press and hold the photo (or right-click it), choose Copy image address, then paste it here.'}</p></div>
     <div><button type="button" class="btn sm" id="ph-up">+ Upload photos</button><input type="file" id="ph-file" accept="image/*" multiple hidden></div>
    </div></details>`}
function photoModal(p,d){if(!p)return;const L=$('#layer');const isCover=d&&coverOf(d)&&coverOf(d).id===p.id;
 L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal" role="dialog" aria-label="Photo">${ph(p,'big')}
  <div class="f"><label for="pm-note">What it shows</label><select id="pm-note" class="${p.note?'filled':''}"><option value="">Choose…</option>${O.photoTag.map(o=>`<option ${o===p.note?'selected':''}>${o}</option>`).join('')}</select></div>
  <div class="f"><label for="pm-text">Notes</label><textarea id="pm-text" rows="3" maxlength="500" placeholder="What you like or don't like about this one">${esc(p.text||'')}</textarea></div>
  ${p.src==='web'?`<p class="sub" style="margin:0">From <a href="${esc(p.page||p.url)}" target="_blank" rel="noopener">${esc(host(p.page||p.url))} ↗</a></p>`:''}
  <div class="row" style="justify-content:space-between"><button class="btn sm ghost" id="pm-del">Remove photo</button><div class="row">${d&&!isCover?'<button class="btn sm" id="pm-cover">Make cover</button>':''}<button class="btn sm gold" id="pm-close">Done</button></div></div></div></div>`;
 const close=()=>{L.innerHTML='';keepScroll()};
 $('#pm-note').onchange=e=>{p.note=e.target.value;save()};
 $('#pm-text').oninput=e=>{p.text=e.target.value;save()};
 $('#pm-close').onclick=close;$('#scrim').onclick=e=>{if(e.target.id==='scrim')close()};
 $('#pm-del').onclick=()=>{dropPhotos(x=>x===p);if(d&&d.cover===p.id)delete d.cover;S.finds.forEach(x=>{if(x.photo===p.id)delete x.photo});save();close();toast('Photo removed')};
 const cv=$('#pm-cover');if(cv)cv.onclick=()=>{d.cover=p.id;save();close();toast('Cover photo set')}}

/* ================= share link ================= */
/* One design, packed into the link itself. Nothing is uploaded anywhere. */
async function packLink(obj){const raw=new TextEncoder().encode(JSON.stringify(obj));let bytes=raw,tag='j';
 try{if(window.CompressionStream){bytes=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());tag='z'}}catch(e){bytes=raw;tag='j'}
 let b='';for(let i=0;i<bytes.length;i++)b+=String.fromCharCode(bytes[i]);return tag+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function unpackLink(str){const bin=atob(str.slice(1).replace(/-/g,'+').replace(/_/g,'/'));let bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
 if(str[0]==='z')bytes=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
 return JSON.parse(new TextDecoder().decode(bytes))}
async function shareModal(d){if(FRAMED){toast('Share links work in the installed app. This preview cannot be linked to.');return}
 const ids=[...new Set([...d.rings.map((r,i)=>wearer(d,i)),...Object.keys(d.takes||{})])];const photos=photosOf(d.id).filter(p=>p.url).map(p=>({id:p.id,url:p.url,page:p.page,note:p.note,text:p.text}));
 const link=location.href.split('#')[0]+'#s='+await packLink({v:1,design:d,people:S.people.filter(p=>ids.includes(p.id)),photos});
 const local=photosOf(d.id).length-photos.length;const L=$('#layer');
 L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal" role="dialog" aria-label="Share link"><div><div class="eyebrow">Share</div><h2 style="font-size:30px;margin-top:6px">Send this design</h2><p class="sub" style="margin-top:6px">Anyone who opens this link gets their own copy of “${esc(d.name)}” to look at and change. It does not stay in step with yours afterwards.${local?` ${local} uploaded photo${local>1?'s stay':' stays'} on this device; photos from websites travel with the link.`:''}</p></div>
  <div class="f"><label for="sh-link">Link</label><input type="text" id="sh-link" readonly value="${esc(link)}"></div>
  <div class="row" style="justify-content:flex-end"><button class="btn ghost" id="sh-close">Close</button>${navigator.share?'<button class="btn" id="sh-send">Send…</button>':''}<button class="btn gold" id="sh-copy">Copy link</button></div></div></div>`;
 $('#sh-close').onclick=()=>L.innerHTML='';$('#scrim').onclick=e=>{if(e.target.id==='scrim')L.innerHTML=''};
 $('#sh-link').onfocus=e=>e.target.select();
 $('#sh-copy').onclick=()=>{const done=()=>toast('Link copied');const sel=()=>{$('#sh-link').focus();$('#sh-link').select();toast('Link selected. Press Copy.')};navigator.clipboard?navigator.clipboard.writeText(link).then(done,sel):sel()};
 const sn=$('#sh-send');if(sn)sn.onclick=()=>navigator.share({title:APP+': '+d.name,url:link}).catch(()=>{})}
/* Shared links come from outside, so everything is rebuilt field by field before it is kept. */
const tidy=v=>typeof v==='string'?v.replace(/</g,'‹').replace(/>/g,'›').replace(/"/g,'”').slice(0,600):typeof v==='number'&&isFinite(v)?v:Array.isArray(v)?v.slice(0,40).map(tidy):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).slice(0,80).map(([k,x])=>[tidy(k),tidy(x)])):typeof v==='boolean'?v:'';
const flat=o=>{const r={};Object.entries(o||{}).forEach(([k,v])=>{if(typeof v==='string'||typeof v==='number')r[k]=k==='size'?(+v||''):v});return r};
function importShared(j){const map={};

 (Array.isArray(j.people)?j.people:[]).slice(0,6).forEach(p=>{if(!p||!p.name||typeof p.name!=='string')return;const ex=S.people.find(x=>x.name.trim().toLowerCase()===p.name.trim().toLowerCase());
  if(ex){map[p.id]=ex.id;if(!ex.size&&+p.size)ex.size=+p.size;return}
  const n={notes:'',...flat(p),id:'p'+uid(),size:+p.size||''};['metals','stonePref','stylePref'].forEach(k=>{n[k]=Array.isArray(p[k])?p[k].filter(x=>typeof x==='string').slice(0,2):[]});map[p.id]=n.id;S.people.push(n)});
 if(!S.people.length)S.people=[{id:'p'+uid(),name:'Partner',size:'',metals:[],stonePref:[],stylePref:[],notes:''}];if(!person(S.ui.person))S.ui.person=S.people[0].id;
 const src=j.design;const main=map[src.recipient]||S.people[0].id;
 const d={id:'d'+uid(),piece:PIECES.includes(src.piece)?src.piece:undefined,forWho:O.forWho.includes(src.forWho)?src.forWho:'',name:String(src.name||'Shared design').slice(0,80),kind:src.kind==='set'?'set':'single',recipient:main,status:O.status.includes(src.status)?src.status:'Idea',rating:Math.max(0,Math.min(5,Math.round(+src.rating)||0)),notes:String(src.notes||''),
  sharedKeys:(Array.isArray(src.sharedKeys)?src.sharedKeys:[]).filter(k=>LABEL[k]),shared:flat(src.shared),takes:{},
  rings:src.rings.slice(0,4).map(r=>{r=r||{};const o={role:String(r.role||'Ring').slice(0,40),f:flat(r.f),eng:(Array.isArray(r.eng)?r.eng:[]).slice(0,8).map(e=>({loc:String(e&&e.loc||'Inside band'),kind:String(e&&e.kind||'Words'),text:String(e&&e.text||'').slice(0,40),font:String(e&&e.font||'Script'),icon:String(e&&e.icon||'')})),cost:{}};
   COSTS.forEach(([k])=>{const v=r.cost&&r.cost[k];o.cost[k]=v===''||v==null||isNaN(+v)?'':+v});if(r.recipient&&map[r.recipient]&&map[r.recipient]!==main)o.recipient=map[r.recipient];return o})};
 if(d.kind==='single'){d.sharedKeys=[];d.shared={}}
 Object.entries(src.takes||{}).forEach(([k,v])=>{if(map[k]&&O.take.includes(v))d.takes[map[k]]=v});
 (Array.isArray(j.photos)?j.photos:[]).slice(0,24).forEach(p=>{if(!p)return;const n=addWebPhoto(d.id,p.url,p.page);if(n){if(O.photoTag.includes(p.note))n.note=p.note;if(typeof p.text==='string'&&p.text)n.text=p.text.slice(0,500);if(p.id===src.cover)d.cover=n.id}});
 S.designs.push(d);S.ui.ring=0;save();return d}
async function checkShare(){if(!location.hash.startsWith('#s='))return;let j=null;try{j=tidy(await unpackLink(location.hash.slice(3)))}catch(e){}
 const home=()=>{history.replaceState(null,'','#designs');$('#layer').innerHTML='';render()};
 if(!j||!j.design||!Array.isArray(j.design.rings)||!j.design.rings.length){home();toast('That share link could not be read.');return}
 render();const L=$('#layer');
 L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal" role="alertdialog" aria-label="Shared design" style="width:min(460px,100%)"><div><div class="eyebrow">Shared with you</div><h2 style="margin-top:6px">Add “${esc(String(j.design.name||'Shared design').slice(0,80))}”?</h2><p class="sub" style="margin-top:6px">This adds the design to your own list on this device. Nothing you already have is changed.</p></div><div class="row" style="justify-content:flex-end"><button class="btn ghost" id="si-no">Not now</button><button class="btn gold" id="si-yes">Add design</button></div></div></div>`;
 $('#si-no').onclick=home;
 $('#si-yes').onclick=()=>{const d=importShared(j);L.innerHTML='';history.replaceState(null,'','#design-'+d.id);render();window.scrollTo(0,0);toast('Design added')}}

/* ================= account & sync (optional) ================= */
/* Off unless js/config.js is filled in. Signed out, the app is exactly the local, no-account app.
   Signed in, everything is kept in one shared row per couple (table "spaces"), so two people see the same designs. */
const canon=v=>Array.isArray(v)?'['+v.map(canon).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canon(v[k])).join(',')+'}':JSON.stringify(v===undefined?null:v);
const pack=()=>({people:S.people,designs:S.designs,finds:S.finds,stores:S.stores,photos:S.photos,sample:!!S.sample});
function setSync(t){const el=$('#sync');if(!el)return;el.hidden=!t;el.textContent=t||''}
const THEMES=[['blush','Blush & navy']];
function applyTheme(){const t=THEMES.some(x=>x[0]===S.ui.theme)?S.ui.theme:'blush';if(t==='blush')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=getComputedStyle(document.documentElement).getPropertyValue('--top-solid').trim()||'#ffffff';return t}
function dataMenu(){applyTheme();const g=$('#gear');if(g)g.classList.toggle('on',view()==='settings');if(view()==='settings')render()}
function loadSB(){return new Promise((res,rej)=>{if(window.supabase)return res();const el=document.createElement('script');el.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';el.onload=()=>res();el.onerror=()=>rej(new Error('offline'));document.head.appendChild(el)})}
function eye(p){const b=$('#'+p+'-eye'),i=$('#'+p+'-pass');if(!b||!i)return;b.onclick=()=>{const on=i.type==='password';i.type=on?'text':'password';b.textContent=on?'Hide':'Show';b.setAttribute('aria-pressed',on);b.classList.toggle('on',on);i.focus()}}
function gateOff(){const g=$('#gate');if(g)g.remove()}
function gate(mode){if(!CLOUD_ON)return;let g=$('#gate');if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}
 const wm=document.querySelector('.top .wm');const brand=`<div class="wm" style="justify-content:center">${APP}</div><p class="gate-tag">Every heirloom begins with an idea.</p>`;const up=mode==='up';
 const skip='<button type="button" class="btn ghost sm" id="gt-skip">Continue without an account</button>';
 if(mode==='wait'){g.innerHTML=`<div class="gate-card">${brand}<p class="sub" style="margin:0;text-align:center">Opening your designs…</p></div>`;return}
 if(mode==='off'){g.innerHTML=`<div class="panel gate-card">${brand}<p class="sub" style="margin:0;text-align:center">Sign-in could not be reached. Check your connection and try again.</p><button type="button" class="btn gold" id="gt-retry">Try again</button>${skip}</div>`;
  $('#gt-retry').onclick=()=>cloudInit();$('#gt-skip').onclick=gateOff;return}
 if(mode==='new'){g.innerHTML=`<form class="panel gate-card" id="gn">${brand}<div class="gate-head"><h2>Choose a new password</h2></div>
  <div class="f"><label for="gt-pass">New password</label><div class="pw"><input type="password" id="gt-pass" placeholder="At least 6 characters" autocomplete="new-password" minlength="6" required><button type="button" class="pw-eye" id="gt-eye" aria-pressed="false">Show</button></div></div>
  <p class="err" id="gt-err" hidden></p><button class="btn gold" id="gt-go">Save password</button></form>`;eye('gt');
  $('#gn').onsubmit=async e=>{e.preventDefault();$('#gt-go').disabled=true;try{const {data,error}=await cloud.sb.auth.updateUser({password:$('#gt-pass').value});if(error)throw error;
    gateOff();await cloudStart(data&&data.user||cloud.recUser);dataMenu();toast('Password saved. You are signed in.')}catch(x){const er=$('#gt-err');er.textContent=x&&x.message||'Could not save the password. Try again.';er.hidden=false;$('#gt-go').disabled=false}};return}
 g.innerHTML=`<form class="panel gate-card" id="gt">${brand}<div class="gate-head"><h2>${up?'Create your account':'Sign in'}</h2>${up?'<p class="sub">One account keeps your designs on every device.</p>':''}</div>
  ${up?'<div class="f"><label for="gt-name">Name</label><input type="text" id="gt-name" autocomplete="name" required></div>':''}
  <div class="f"><label for="gt-email">Email</label><input type="email" id="gt-email" autocomplete="email" required></div>
  <div class="f"><label for="gt-pass">Password</label><div class="pw"><input type="password" id="gt-pass" placeholder="${up?'At least 6 characters':''}" autocomplete="${up?'new-password':'current-password'}" minlength="6" required><button type="button" class="pw-eye" id="gt-eye" aria-pressed="false">Show</button></div></div>
  ${up?'':'<div style="text-align:right;margin-top:-8px"><button type="button" class="link" id="gt-forgot">Forgot password?</button></div>'}<p class="err" id="gt-err" hidden></p>
  <button class="btn gold" id="gt-go">${up?'Create account':'Sign in'}</button>
  <button type="button" class="btn" id="gt-swap">${up?'I already have an account':'Create an account'}</button>${skip}</form>`;
 eye('gt');$('#gt-swap').onclick=()=>gate(up?'in':'up');$('#gt-skip').onclick=gateOff;
 const fail=t=>{const e=$('#gt-err');if(e){e.textContent=t;e.hidden=false;e.classList.remove('ok')}const b=$('#gt-go');if(b)b.disabled=false};
 if(mode==='expired')fail('That reset link has expired or was already used. Tap Forgot password to get a new one.');
 const fg=$('#gt-forgot');if(fg)fg.onclick=async()=>{const email=$('#gt-email').value.trim();if(!email){fail('Type your email above first, then tap Forgot password.');return}fg.disabled=true;
  try{const {error}=await cloud.sb.auth.resetPasswordForEmail(email,{redirectTo:location.href.split('#')[0]});if(error)throw error;const e=$('#gt-err');e.textContent='If that email has an account, a reset link is on its way. Open it on this device.';e.classList.add('ok');e.hidden=false}
  catch(x){fail(/rate|limit|seconds/i.test(x&&x.message||'')?'Too many reset emails just now. Wait a few minutes and try again.':'Could not send the reset email. Check your connection and try again.')}fg.disabled=false};
 $('#gt').onsubmit=async e=>{e.preventDefault();$('#gt-go').disabled=true;const email=$('#gt-email').value.trim();const password=$('#gt-pass').value;
  try{const {data,error}=up?await cloud.sb.auth.signUp({email,password,options:{data:{name:$('#gt-name').value.trim()}}}):await cloud.sb.auth.signInWithPassword({email,password});
   if(error)return fail(/invalid login/i.test(error.message||'')?'That email and password do not match. Try again, or create an account.':(error.message||'That did not work. Check the email and password.'));
   if(!data||!data.session)return fail('Account created, but it is waiting on an email confirmation. Turn off “Confirm email” in Supabase, then sign in.');
   gateOff();await cloudStart(data.session.user);dataMenu();if(cloud.ready)toast('Signed in. Your designs now stay in step.')}
  catch(x){fail('Could not reach the server. Check your connection.')}}}
function dropSample(){if(!S.sample)return;const th=S.ui.theme;S=blank();S.ui.theme=th;localSave();render()}
async function cloudInit(){if(!CLOUD_ON)return;if(!S.ui.space)dropSample();gate('wait');let ses=null;try{await loadSB();cloud.sb=window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey);
  const {data}=await cloud.sb.auth.getSession();ses=data&&data.session}catch(e){setSync('Offline')}
 if(RECOVER||AUTH_ERR)history.replaceState(null,'','#designs');
 if(ses&&RECOVER&&!cloud.recUser){cloud.recUser=ses.user;gate('new');return}
 if(ses){gateOff();try{await cloudStart(ses.user)}catch(e){setSync('Offline')}}else gate(cloud.sb?(AUTH_ERR&&!cloud.errShown?(cloud.errShown=true,'expired'):'in'):'off');
 dataMenu()}
function applyRemote(data){const ui=S.ui;S={...blank(),...data,ui};if(!Array.isArray(S.photos))S.photos=[];ui.space=cloud.space;ui.dirty=false;cloud.last=canon(pack());localSave()}
async function cloudStart(user){cloud.user=user;const {data:sid,error}=await cloud.sb.rpc('my_space');
 if(error||!sid){setSync('Not synced');toast('Signed in, but the shared designs could not be opened.');return}
 cloud.space=sid;const {data:row}=await cloud.sb.from('spaces').select('data').eq('id',sid).single();
 const remote=row&&row.data&&Array.isArray(row.data.designs)?row.data:null;
 const go=async up=>{cloud.ready=true;if(up){S.ui.space=sid;await cloudPushNow(true)}setSync('Synced');cloudWatch();dataMenu();render();migratePhotos();askCheck()};
 if(!remote){dropSample();return go(true)}
 const known=S.ui.space===sid;const real=!S.sample&&(S.designs.length||S.finds.length);
 if(known&&S.ui.dirty)return go(true);
 if(known||!real||canon(pack())===canon(remote)){applyRemote(remote);return go(false)}
 return new Promise(res=>{const L=$('#layer');
  L.innerHTML=`<div class="scrim"><div class="panel modal" role="alertdialog" aria-label="Choose a copy" style="width:min(480px,100%)"><div><h2>Which designs should we keep?</h2><p class="sub" style="margin-top:6px">Your account already has saved designs, and this device has its own. Keep the ones in your account, or replace them with what is on this device.</p></div><div class="row" style="justify-content:flex-end"><button class="btn" id="cs-up">Use this device's</button><button class="btn gold" id="cs-down">Use my account's</button></div></div></div>`;
  $('#cs-down').onclick=()=>{L.innerHTML='';applyRemote(remote);res(go(false))};
  $('#cs-up').onclick=()=>{L.innerHTML='';res(go(true))}})}
function cloudPush(){if(!cloud.ready)return;if(canon(pack())===cloud.last)return;S.ui.dirty=true;clearTimeout(cloud.t);setSync('Saving…');cloud.t=setTimeout(cloudPushNow,1200)}
async function cloudPushNow(force){if(!cloud.ready)return;const data=JSON.parse(JSON.stringify(pack()));const body=canon(data);if(!force&&body===cloud.last){setSync('Synced');return}
 try{const {error}=await cloud.sb.from('spaces').update({data,updated_at:new Date().toISOString(),updated_by:cloud.user.id}).eq('id',cloud.space);if(error)throw error;
  cloud.last=body;if(canon(pack())===body){S.ui.dirty=false;localSave();setSync('Synced')}}
 catch(e){setSync('Not synced');clearTimeout(cloud.t);cloud.t=setTimeout(cloudPushNow,15000)}}
function takeRemote(data){if(!cloud.ready||S.ui.dirty||!data||!Array.isArray(data.designs))return;if(canon(data)===canon(pack()))return;
 applyRemote(data);const a=document.activeElement;
 if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&!/checkbox|file/.test(a.type))a.addEventListener('blur',()=>keepScroll(),{once:true});
 else if(!$('#layer').innerHTML)keepScroll()}
async function cloudPull(){if(!cloud.ready||S.ui.dirty)return;try{const {data:row}=await cloud.sb.from('spaces').select('data').eq('id',cloud.space).single();if(row)takeRemote(row.data)}catch(e){}}
function cloudWatch(){if(cloud.watching)return;cloud.watching=true;
 try{cloud.sb.channel('space-'+cloud.space).on('postgres_changes',{event:'UPDATE',schema:'public',table:'spaces',filter:'id=eq.'+cloud.space},m=>{if(m.new&&m.new.updated_by!==cloud.user.id)takeRemote(m.new.data)}).subscribe()}catch(e){}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)cloudPull()});window.addEventListener('online',()=>cloudPushNow())}
async function cloudUpload(id,dataURL){try{const blob=await (await fetch(dataURL)).blob();const path=cloud.space+'/'+id+'.jpg';const {error}=await cloud.sb.storage.from('photos').upload(path,blob,{contentType:'image/jpeg',upsert:true});if(error)return '';
  return cloud.sb.storage.from('photos').getPublicUrl(path).data.publicUrl||''}catch(e){return ''}}
function cloudRemove(p){if(!cloud.ready||p.src!=='upload'||!p.url)return;try{Promise.resolve(cloud.sb.storage.from('photos').remove([cloud.space+'/'+p.id+'.jpg'])).catch(()=>{})}catch(e){}}
/* Photos uploaded before signing in move to shared storage so the other person can see them. */
async function migratePhotos(){let n=0;for(const p of S.photos.slice()){if(p.src==='upload'&&!p.url&&IMG[p.id]){const u=await cloudUpload(p.id,IMG[p.id]);if(u){p.url=u;n++}}}if(n){save();if(!$('#layer').innerHTML)keepScroll()}}
async function cloudSignOut(){clearTimeout(cloud.t);await cloudPushNow();try{await cloud.sb.auth.signOut()}catch(e){}cloud.ready=false;cloud.user=null;cloud.space=null;cloud.last='';setSync('');dataMenu();render();gate('in')}
function authModal(mode){if(!cloud.sb){toast('Sign-in needs an internet connection. Reload and try again.');return}const up=mode==='up';const L=$('#layer');
 L.innerHTML=`<div class="scrim" id="scrim"><form class="panel modal" id="au" style="width:min(440px,100%)"><div><div class="eyebrow">Account</div><h2 style="font-size:30px;margin-top:6px">${up?'Create your account':'Sign in'}</h2><p class="sub" style="margin-top:6px">${up?'An account keeps your designs in step across devices and lets you share them with your partner.':'Pick up your designs on this device.'}</p></div>
  ${up?'<div class="f"><label for="au-name">Name</label><input type="text" id="au-name" autocomplete="name" required></div>':''}
  <div class="f"><label for="au-email">Email</label><input type="email" id="au-email" autocomplete="email" required></div>
  <div class="f"><label for="au-pass">Password</label><div class="pw"><input type="password" id="au-pass" placeholder="${up?'At least 6 characters':''}" autocomplete="${up?'new-password':'current-password'}" minlength="6" required><button type="button" class="pw-eye" id="au-eye" aria-pressed="false">Show</button></div></div>
  <p class="err" id="au-err" hidden></p>
  <div class="row" style="justify-content:space-between"><button type="button" class="btn ghost" id="au-swap" style="padding-left:0">${up?'I have an account':'Create account'}</button><div class="row"><button type="button" class="btn ghost" id="au-cancel">Cancel</button><button class="btn gold" id="au-go">${up?'Create account':'Sign in'}</button></div></div></form></div>`;
 eye('au');$('#au-cancel').onclick=()=>L.innerHTML='';$('#au-swap').onclick=()=>authModal(up?'in':'up');
 const fail=t=>{const e=$('#au-err');if(e){e.textContent=t;e.hidden=false}const g=$('#au-go');if(g)g.disabled=false};
 $('#au').onsubmit=async e=>{e.preventDefault();$('#au-go').disabled=true;const email=$('#au-email').value.trim();const password=$('#au-pass').value;
  try{const {data,error}=up?await cloud.sb.auth.signUp({email,password,options:{data:{name:$('#au-name').value.trim()}}}):await cloud.sb.auth.signInWithPassword({email,password});
   if(error)return fail(error.message||'That did not work. Check the email and password.');
   if(!data||!data.session)return fail('Account created, but it is waiting on an email confirmation. Turn off “Confirm email” in Supabase, then sign in.');
   L.innerHTML='';await cloudStart(data.session.user);dataMenu();if(cloud.ready)toast('Signed in. Your designs now stay in step.')}
  catch(x){fail('Could not reach the server. Check your connection.')}};
 $(up?'#au-name':'#au-email').focus()}
/* ================= partner questionnaire ================= */
/* A short form someone else fills in from a link, with no account. Their answers come back here to review,
   then are either ignored or turned into a new design. Needs sign-in (table "asks", see supabase/schema.sql). */
O.bold=['Dainty and delicate','Balanced','Bold statement'];
const QCOMMON=[['metal','Favorite metal color',()=>O.metals],['stonePref','Favorite kind of stone',()=>O.stonePref],['stylePref','Overall style',()=>O.stylePref],['bold','How bold should it be',()=>O.bold],['allergy','Metal sensitivities',()=>O.allergy]];
const QSHAPE=['shape','Favorite stone shape',()=>['Round','Oval','Cushion','Princess','Emerald','Pear','Marquise','Radiant','Asscher','Heart']];
const QRING=[['size','Ring size',()=>O.size],['sizeSource','How do you know your size',()=>O.sizeSource]];
const QF={
 'Engagement ring':[...QRING,QSHAPE,...QCOMMON],'Ring set':[...QRING,QSHAPE,...QCOMMON],'Other ring':[...QRING,QSHAPE,...QCOMMON],'Wedding band':[...QRING,['bandWidth','Band width',()=>O.bandWidth],['finish','Finish',()=>O.finish],...QCOMMON.filter(x=>x[0]!=='bold')],
 'Necklace':[['necklaceType','Kind of necklace',()=>O.necklaceType],['chainLength','Favorite length',()=>O.chainLength],QSHAPE,...QCOMMON],
 'Bracelet':[['braceletType','Kind of bracelet',()=>O.braceletType],['wristSize','Wrist size, if you know it',()=>O.wristSize],...QCOMMON],
 'Earrings':[['earringType','Kind of earrings',()=>O.earringType],['piercing','Worn in',()=>O.piercing],QSHAPE,...QCOMMON],
 'Nose ring':[['noseType','Kind of nose ring',()=>O.noseType],['piercingSpot','Piercing',()=>O.piercingSpot],['noseSide','Side',()=>O.noseSide],['gauge','Gauge, if you know it',()=>O.gauge],['metal','Metal',()=>POPT['Nose ring'].metal],['bold','How bold should it be',()=>O.bold]],
 'Anklet':[['ankletType','Kind of anklet',()=>O.ankletType],['ankleSize','Ankle size, if you know it',()=>O.ankleSize],...QCOMMON.filter(x=>x[0]!=='stonePref')],
};
const qFields=p=>QF[p]||QF['Engagement ring'];
const qClean=(piece,a)=>{const o={};a=a&&typeof a==='object'?a:{};qFields(piece).forEach(([k,,opts])=>{const v=opts().find(x=>String(x)===String(a[k]));if(v!==undefined)o[k]=v});if(typeof a.notes==='string'&&a.notes.trim())o.notes=tidy(a.notes.trim()).slice(0,600);return o};
const askLink=id=>location.href.split('#')[0]+'#q='+id;
const isAskId=x=>/^[0-9a-f-]{8,40}$/i.test(x||'');
async function askPage(){const id=location.hash.slice(3);let g=$('#gate');if(!g){g=document.createElement('div');g.id='gate';document.body.appendChild(g)}
 const brand=`<div class="wm" style="justify-content:center">${APP}</div><p class="gate-tag">Every heirloom begins with an idea.</p>`;
 const say=(h,t)=>{g.innerHTML=`<div class="panel gate-card">${brand}<div style="text-align:center"><h2 style="font-size:28px">${h}</h2><p class="sub" style="margin:8px auto 0">${t}</p></div></div>`};
 if(!CLOUD_ON||!isAskId(id)){say('This link is not valid','Ask for a new link and try again.');return}
 g.innerHTML=`<div class="gate-card">${brand}<p class="sub" style="margin:0;text-align:center">Opening…</p></div>`;
 let q=null;try{await loadSB();cloud.sb=cloud.sb||window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey);const {data,error}=await cloud.sb.rpc('ask_get',{p_id:id});if(error)throw error;q=data}catch(e){say('Could not open this','Check your connection and open the link again.');return}
 if(!q||!PIECES.includes(q.piece)){say('This link is not valid','It may have been removed. Ask for a new link.');return}
 if(q.answered){say('Already answered','Thank you. Your answers were sent.');return}
 const fs=qFields(q.piece);const who=tidy(String(q.from||'')).slice(0,60);
 g.innerHTML=`<form class="panel gate-card" id="qf">${brand}<div style="text-align:center"><div class="eyebrow">${esc(q.piece)}</div><h2 style="font-size:28px;margin-top:6px">A few quick questions</h2><p class="sub" style="margin:6px auto 0">${who?esc(who)+' would like to know what you like.':'Someone would like to know what you like.'} Pick what fits and skip anything you are not sure about.</p></div>
  ${fs.map(([k,l,opts])=>`<div class="f"><label for="q-${k}">${l}</label><select id="q-${k}" data-q="${k}"><option value="">Not sure</option>${opts().map(o=>`<option value="${esc(o)}">${esc(k==='size'?sizeLabel(o):o)}</option>`).join('')}</select></div>`).join('')}
  <div class="f"><label for="q-notes"><span>Anything else</span><span class="hint">optional</span></label><textarea id="q-notes" rows="3" maxlength="600" placeholder="Things you love, things you would never wear"></textarea></div>
  <p class="err" id="q-err" hidden></p><button class="btn gold" id="q-go">Send my answers</button></form>`;
 g.querySelectorAll('select').forEach(s=>s.onchange=()=>s.classList.toggle('filled',!!s.value));
 $('#qf').onsubmit=async e=>{e.preventDefault();const a={};g.querySelectorAll('[data-q]').forEach(s=>{if(s.value)a[s.dataset.q]=s.value});const n=$('#q-notes').value.trim();if(n)a.notes=n.slice(0,600);
  $('#q-go').disabled=true;try{const {data,error}=await cloud.sb.rpc('ask_answer',{p_id:id,p_answers:a});if(error)throw error;if(data===false){say('Already answered','Thank you. Your answers were sent.');return}say('Thank you','Your answers are on their way. You can close this page.')}
  catch(x){$('#q-go').disabled=false;const er=$('#q-err');er.textContent='Could not send. Check your connection and try again.';er.hidden=false}}}
async function askRows(){const {data,error}=await cloud.sb.from('asks').select('*').eq('space_id',cloud.space);if(error)throw error;return (data||[]).sort((a,b)=>String(b.created_at).localeCompare(String(a.created_at)))}
async function askCheck(){if(!cloud.ready)return;try{const rows=await askRows();cloud.asks=rows.filter(r=>r.answers);if(view()==='designs'||view()==='people')render()}catch(e){cloud.asks=[]}}
const askBanner=()=>(cloud.asks||[]).length?`<div class="panel setnote" style="align-items:center;justify-content:space-between;flex-wrap:wrap"><div><b>${esc(cloud.asks.map(r=>r.about).join(' and '))}</b> answered your questionnaire.</div><button class="btn sm gold" data-ask-open>Review</button></div>`:'';
async function askModal(){const L=$('#layer');if(!cloud.ready){toast(CLOUD_ON?'Sign in to send a questionnaire.':'Questionnaires need an account. This preview has none.');return}
 let rows=[],setup=false;try{rows=await askRows()}catch(e){setup=true}cloud.asks=rows.filter(r=>r.answers);
 const me=cloud.user&&cloud.user.user_metadata&&cloud.user.user_metadata.name||'';
 L.innerHTML=`<div class="scrim" id="scrim"><form class="panel modal" id="ak" style="width:min(480px,100%)"><div><div class="eyebrow">Questionnaire</div><h2 style="font-size:30px;margin-top:6px">Ask what they like</h2><p class="sub" style="margin-top:6px">Send a link to a short form: size, favorite color, shape and style. They need no account. Their answers come back here for you to review.</p></div>
  ${setup?`<p class="err">Questionnaires need one more setup step in Supabase. Run the questionnaire SQL from the setup notes, then open this again.</p>`:`
  <div class="f"><label for="ak-who">Who is it for</label><select id="ak-who" class="filled">${S.people.map(p=>`<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('')}<option value="">Someone not listed</option></select></div>
  <div class="f" id="ak-namew" ${S.people.length?'hidden':''}><label for="ak-name">Their name</label><input type="text" id="ak-name" maxlength="60" autocomplete="off"></div>
  <div class="f"><label for="ak-piece">Jewelry type</label><select id="ak-piece" class="filled">${PIECES.map(p=>`<option>${p}</option>`).join('')}</select></div>
  <p class="err" id="ak-err" hidden></p>
  <div class="row" style="justify-content:flex-end"><button class="btn gold">Create link</button></div>
  ${rows.length?`<div class="list" style="border-top:1px solid var(--line)">${rows.map(r=>`<div class="li"><div style="min-width:0"><div class="tt">${esc(r.about)} · ${esc(r.piece)}</div><div class="dd">${r.answers?'Answered':'Waiting for an answer'}</div></div><div class="row" style="flex-wrap:nowrap;gap:4px">${r.answers?`<button type="button" class="btn sm gold" data-rev="${r.id}">Review</button>`:`<button type="button" class="btn sm" data-copy="${r.id}">Copy link</button>`}<button type="button" class="btn sm ghost" data-rm="${r.id}">Remove</button></div></div>`).join('')}</div>`:''}`}
  <div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" id="ak-close">Close</button></div></form></div>`;
 $('#ak-close').onclick=()=>L.innerHTML='';$('#scrim').onclick=e=>{if(e.target.id==='scrim')L.innerHTML=''};$('#ak').onsubmit=e=>e.preventDefault();if(setup)return;
 const copy=id=>{const link=askLink(id);const done=()=>toast('Link copied. Send it to them.');if(navigator.share&&!FINE){navigator.share({title:APP,text:'A few quick questions about what you like',url:link}).catch(()=>{});return}navigator.clipboard?navigator.clipboard.writeText(link).then(done,()=>prompt2(link)):prompt2(link)};
 const prompt2=link=>{const er=$('#ak-err');if(er){er.textContent=link;er.hidden=false;er.style.userSelect='all';er.style.wordBreak='break-all'}};
 $('#ak-who').onchange=e=>{$('#ak-namew').hidden=!!e.target.value};
 $('#ak').onsubmit=async e=>{e.preventDefault();const name=($('#ak-who').value||$('#ak-name').value).trim().slice(0,60);const er=$('#ak-err');er.style.userSelect='';if(!name){er.textContent='Enter their name.';er.hidden=false;return}
  try{const {data,error}=await cloud.sb.from('asks').insert({space_id:cloud.space,created_by:cloud.user.id,about:name,piece:$('#ak-piece').value,from_name:me}).select('id').single();if(error||!data)throw error||0;await askModal();copy(data.id)}
  catch(x){er.textContent='Could not create the link. Try again.';er.hidden=false}};
 L.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));
 L.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{try{await cloud.sb.from('asks').delete().eq('id',b.dataset.rm)}catch(e){}await askCheck();askModal()});
 L.querySelectorAll('[data-rev]').forEach(b=>b.onclick=()=>askReview(rows.find(r=>r.id===b.dataset.rev)))}
function askReview(r){if(!r)return;const L=$('#layer');const a=qClean(r.piece,r.answers);const fs=qFields(r.piece).filter(([k])=>a[k]!==undefined);
 L.innerHTML=`<div class="scrim" id="scrim"><div class="panel modal" role="dialog" aria-label="Questionnaire answers" style="width:min(480px,100%)"><div><div class="eyebrow">${esc(r.piece)} · answers</div><h2 style="font-size:30px;margin-top:6px">${esc(r.about)}</h2><p class="sub" style="margin-top:6px">Review what they chose. Use it to start a new design, or ignore it and nothing changes.</p></div>
  <dl class="kv">${fs.map(([k,l])=>`<dt>${l.replace(/, if you know it/,'')}</dt><dd>${esc(k==='size'?sizeLabel(a[k]):a[k])}</dd>`).join('')||'<dt>Answers</dt><dd>Nothing chosen</dd>'}</dl>
  ${a.notes?`<p class="sub" style="margin:0">“${esc(a.notes)}”</p>`:''}
  <div class="row" style="justify-content:flex-end"><button class="btn ghost" id="ar-later">Later</button><button class="btn" id="ar-no">Ignore</button><button class="btn gold" id="ar-yes">Create design</button></div></div></div>`;
 const drop=async()=>{try{await cloud.sb.from('asks').delete().eq('id',r.id)}catch(e){}cloud.asks=(cloud.asks||[]).filter(x=>x.id!==r.id)};
 $('#ar-later').onclick=()=>L.innerHTML='';$('#scrim').onclick=e=>{if(e.target.id==='scrim')L.innerHTML=''};
 $('#ar-no').onclick=async()=>{await drop();L.innerHTML='';render();toast('Answers ignored')};
 $('#ar-yes').onclick=async()=>{const d=askApply(r,a);await drop();L.innerHTML='';location.hash='#design-'+d.id;render();window.scrollTo(0,0);toast('Design created from '+r.about+'\'s answers')}}
function askApply(r,a){let p=S.people.find(x=>x.name.trim().toLowerCase()===String(r.about).trim().toLowerCase());
 if(!p){p={id:'p'+uid(),name:tidy(String(r.about)).slice(0,60)||'Partner',sex:'',size:'',metals:[],stonePref:[],stylePref:[],notes:''};S.people.push(p)}
 if(a.size)p.size=+a.size;['sizeSource','allergy','chainLength','wristSize','ankleSize'].forEach(k=>{if(a[k])p[k]=a[k]});
 [['metal','metals'],['stonePref','stonePref'],['stylePref','stylePref']].forEach(([k,pk])=>{if(a[k]&&O[pk].includes(a[k]))p[pk]=[a[k],...(p[pk]||[]).filter(x=>x!==a[k])].slice(0,2)});
 const piece=r.piece;const ring=RING_PIECES.includes(piece);const f={};
 if(a.metal&&O.metal.includes(a.metal)||(!ring&&a.metal&&optsFor({piece,rings:[{}]},'metal').includes(a.metal)))f.metal=a.metal;
 const st={'Diamond':'Natural diamond','Lab diamond':'Lab diamond','Moissanite':'Moissanite','Pearl':'Pearl','No stone':ring?'None (plain band)':'None'}[a.stonePref];if(st)f.stoneType=st;
 if(a.shape&&f.stoneType!=='None'&&f.stoneType!=='None (plain band)')f.shape=a.shape;
 ['bandWidth','finish','necklaceType','chainLength','braceletType','wristSize','earringType','piercing','noseType','piercingSpot','noseSide','gauge','ankletType','ankleSize'].forEach(k=>{if(a[k])f[k]=a[k]});
 let role=piece,kind='single';const rings=[];const blankCost=()=>({center:'',setting:'',accents:'',band:'',engraving:'',other:''});
 if(ring){f.size=p.size||'';if(piece==='Ring set'){kind='set';rings.push({role:'Engagement ring',f:{...f,ringType:'Engagement ring'},eng:[],cost:blankCost()},{role:'Wedding band',f:{ringType:'Wedding band',stoneType:'None (plain band)',bandWidth:'2.0 mm'},eng:[],cost:blankCost()})}
  else{role=piece==='Other ring'?'Stacking ring':piece;f.ringType=role;if(piece==='Wedding band'&&!f.stoneType)f.stoneType='None (plain band)';rings.push({role,f,eng:[],cost:blankCost()})}}
 else rings.push({role,f,eng:[],cost:blankCost()});
 const said=[a.bold?'Wants it '+a.bold.toLowerCase()+'.':'',a.stonePref==='Colored gemstone'?'Likes colored gemstones.':'',a.notes?'In their words: “'+a.notes+'”':''].filter(Boolean).join(' ');
 const d={id:'d'+uid(),piece,forWho:sexOf(p.id)==='Him'?'Him':sexOf(p.id)==='Her'?'Her':'',name:`${p.name}'s ${kind==='set'?'ring set':piece.toLowerCase()}`,kind,recipient:p.id,status:'Idea',rating:0,notes:('From '+p.name+'\'s questionnaire. '+said).trim(),sharedKeys:[],shared:{},rings};
 if(kind==='set'){d.sharedKeys=['metal','karat','finish','size'];d.shared={metal:f.metal||'',karat:'',finish:'',size:p.size||''};rings.forEach(x=>{delete x.f.metal;delete x.f.size})}
 S.designs.push(d);S.ui.ring=0;S.ui.person=p.id;save();return d}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-ask-open]')){const r=(cloud.asks||[])[0];if((cloud.asks||[]).length===1)askReview(r);else askModal()}});

async function partnerModal(){if(!cloud.ready)return;const L=$('#layer');let inv=[];try{const {data}=await cloud.sb.from('space_invites').select('email').eq('space_id',cloud.space);inv=data||[]}catch(e){}
 L.innerHTML=`<div class="scrim" id="scrim"><form class="panel modal" id="pt" style="width:min(460px,100%)"><div><div class="eyebrow">Share</div><h2 style="font-size:30px;margin-top:6px">Design together</h2><p class="sub" style="margin-top:6px">Enter your partner's email. When they create an account with it, they open the same designs you see, and changes from either of you show up for both.</p></div>
  <div class="f"><label for="pt-email">Partner's email</label><input type="email" id="pt-email" required></div>
  ${inv.length?`<p class="sub" style="margin:0">Waiting to join: ${inv.map(x=>esc(x.email)).join(', ')}</p>`:''}
  <p class="err" id="pt-err" hidden></p>
  <div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" id="pt-cancel">Close</button><button class="btn gold">Invite</button></div></form></div>`;
 $('#pt-cancel').onclick=()=>L.innerHTML='';
 $('#pt').onsubmit=async e=>{e.preventDefault();const email=$('#pt-email').value.trim().toLowerCase();
  try{const {error}=await cloud.sb.from('space_invites').upsert({space_id:cloud.space,email,invited_by:cloud.user.id});if(error)throw error;L.innerHTML='';toast('Invited. They join when they create an account with that email.')}
  catch(x){const el=$('#pt-err');el.textContent='Could not save the invite. Try again.';el.hidden=false}};
 $('#pt-email').focus()}


document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDD();$('#layer').innerHTML=''}});
enhance();
dataMenu();
render();
idb.load().then(()=>{if(VIEW_ONLY)return;if(Object.keys(IMG).length)render();checkShare()});
/* No pinch or double-tap zoom: the page only scrolls up and down. */
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault());
if(location.hash.startsWith('#q='))askPage();else if(location.hash.startsWith('#b='))briefPage();else cloudInit();
