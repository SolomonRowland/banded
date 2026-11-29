/* Genorae — reference data.
   Every dropdown in the app reads from this file: O holds the option lists, GROUPS the ring sections, PGROUPS the sections for every other jewelry type,
   M the meanings, STORES0 is defined in app.js. Edit a list here and the dropdown updates everywhere. */
/* ================= reference data ================= */
const SIZES=[];for(let s=3;s<=13.001;s+=.25)SIZES.push(+s.toFixed(2));
const sizeMM=s=>(11.63+0.8128*s);
const sizeLabel=s=>s===''||s==null?'':`US ${s} · ${sizeMM(+s).toFixed(1)} mm`;
const STONES=['Natural diamond','Lab diamond','Moissanite','Sapphire','Ruby','Emerald','Morganite','Aquamarine','Alexandrite','Spinel','Tourmaline','Opal','Pearl','Salt & pepper diamond','Garnet','Amethyst','Black diamond'];
const BIRTH=['January · Garnet','February · Amethyst','March · Aquamarine','April · Diamond','May · Emerald','June · Pearl / Alexandrite','July · Ruby','August · Peridot','September · Sapphire','October · Opal / Tourmaline','November · Topaz / Citrine','December · Tanzanite / Turquoise'];
const ICONS={
 'Heart':{d:'M12 20.5s-7.5-4.6-9.6-9.3C.9 7.6 3.3 4 6.8 4c2.1 0 3.6 1.2 5.2 3 1.6-1.8 3.1-3 5.2-3 3.5 0 5.9 3.6 4.4 7.2-2.1 4.7-9.6 9.3-9.6 9.3z'},
 'Infinity':{d:'M7 8.5a3.5 3.5 0 1 0 0 7c3.5 0 6.5-7 10-7a3.5 3.5 0 1 1 0 7c-3.5 0-6.5-7-10-7z',s:1},
 'Cross':{d:'M10.3 2.5h3.4v6h5.8v3.4h-5.8v9.6h-3.4v-9.6H4.5V8.5h5.8z'},
 'Star':{d:'M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z'},
 'Moon':{d:'M15.5 3a9 9 0 1 0 5.6 15.4A7.5 7.5 0 0 1 15.5 3z'},
 'Wave':{d:'M2 13.5c2.5-3.5 5-3.5 7.5 0s5 3.5 7.5 0 3.5-3 5-2',s:1},
 'Mountain':{d:'M2 20l7-12 4 6.2 3-4.2 6 10z'},
 'Anchor':{d:'M12 7.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM12 7.5V21M7.5 11h9M4 14c0 4 3.6 7 8 7s8-3 8-7',s:1},
 'Leaf':{d:'M4.5 19.5C4.5 10 10.5 4 20 4c0 9.5-6 15.5-15.5 15.5zM4.5 19.5L14 10',s:1},
 'Music':{d:'M9 18a3 3 0 1 1-2-2.8V5.3l12-2.3v11a3 3 0 1 1-2-2.8V6.4l-8 1.6z'},
 'Dove':{d:'M3 13c3 0 5-1 7-4l3-5c1 2 1 4 0 6l7-2c-1 5-5 9-11 9l-3 3v-3c-2-1-3-2-3-4z'},
 'Sun':{d:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1',s:1},
 'Fingerprint':{d:'M6 18c1.5-2 2-4 2-6a4 4 0 0 1 8 0c0 3-1 6-2.5 8M9.5 20.5c1.6-2.4 2.5-5.3 2.5-8.5M3.5 15c.3-1 .5-2 .5-3a8 8 0 0 1 16 0c0 1.2-.1 2.4-.4 3.5',s:1},
 'Compass':{d:'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM15.5 8.5l-2 5-5 2 2-5z',s:1},
};
const O={
 ringType:['Engagement ring','Wedding band','Eternity band','Anniversary band','Promise ring','Enhancer / ring guard','Men\'s wedding band'],
 size:SIZES,
 fit:['Standard fit','Comfort fit','Euro shank (squared base)','Low dome','Sizing beads','Adjustable shank'],
 bandWidth:['1.3 mm','1.5 mm','1.8 mm','2.0 mm','2.3 mm','2.5 mm','3.0 mm','4.0 mm','5.0 mm','6.0 mm','7.0 mm','8.0 mm'],
 profile:['Flat','Half-round','Domed','Knife-edge','Square','Tapered','Cathedral shoulders','Split shank','Twisted','Bypass'],
 style:['Solitaire','Halo','Hidden halo','Three-stone','Toi et moi (two stones)','Vintage / estate','Art Deco','Pavé','Bezel','Cluster','Nature-inspired','Minimal','Stacked band','Plain band'],
 pairing:['Flush fit with partner ring','Curved / contour band','Notched band','Small gap is fine','Worn alone'],
 metal:['Yellow gold','White gold','Rose gold','Platinum','Palladium','Two-tone (yellow + white)','Two-tone (rose + white)','Tri-color gold','Titanium','Tungsten','Sterling silver'],
 karat:['10k','14k','18k','22k','Platinum 950','Platinum 900','Palladium 950','Not applicable'],
 finish:['High polish','Satin / brushed','Hammered','Matte','Sandblasted','Florentine','Polished + brushed mix'],
 accentMetal:['Same as band','Yellow gold prongs','White gold prongs','Rose gold prongs','Platinum prongs'],
 edge:['Plain','Milgrain','Beveled','Rope / braided','Knife edge'],
 stoneType:['None (plain band)',...STONES],
 stoneColor:['Colorless','Near colorless','Champagne','Yellow','Pink','Peach','Blue','Teal','Green','Red','Purple','Grey','Black'],
 shape:['Round','Oval','Emerald','Princess','Cushion','Elongated cushion','Pear','Marquise','Radiant','Asscher','Heart','Old mine','Rose cut','Kite','Hexagon'],
 carat:['0.25 ct','0.50 ct','0.75 ct','1.00 ct','1.25 ct','1.50 ct','1.75 ct','2.00 ct','2.50 ct','3.00 ct','3.50 ct','4.00 ct','5.00 ct'],
 colorGrade:['D','E','F','G','H','I','J','K','Fancy color','Not graded'],
 clarity:['FL','IF','VVS1','VVS2','VS1','VS2','SI1','SI2','I1','Eye clean (not graded)'],
 cut:['Ideal','Excellent','Very good','Good','Not graded (fancy shape)'],
 origin:['Natural, mined','Lab-grown','Recycled / vintage','Family heirloom','Ethically traced'],
 cert:['GIA','IGI','AGS','GCAL','HRD','None'],
 fluorescence:['None','Faint','Medium','Strong','Very strong'],
 ratio:['1.00 (square or round)','1.10','1.20','1.30','1.40','1.50','1.60','1.75','2.00'],
 orientation:['North-south','East-west','Diagonal'],
 settingType:['Prong','Bezel','Half-bezel','Tension','Cathedral','Basket','Trellis','Flush / gypsy','Channel'],
 prongCount:['3 prongs','4 prongs','6 prongs','8 prongs','4 double-claw','Not applicable'],
 prongStyle:['Round','Claw','Tab','Petal','V-tip','Eagle claw','Compass (rotated)'],
 headHeight:['Low profile','Medium','High set'],
 gallery:['Plain','Hidden halo','Peekaboo side stones','Filigree','Bridge detail','Floral basket','Open cathedral arches'],
 gallery2:['Hidden halo','Peekaboo side stones','Filigree','Bridge detail','Floral basket','Open cathedral arches'],
 gallery3:['Hidden halo','Peekaboo side stones','Filigree','Bridge detail','Floral basket','Open cathedral arches'],
 halo:['None','Single halo','Double halo','Hidden halo','Colored halo'],
 sideStones:['None','Two rounds','Two pears','Two trillions','Two tapered baguettes','Two half-moons','Two marquise'],
 accentStone:STONES,
 accentLayout:['Straight row','Twisted / rope','Double row','Triple row','Split band','Crossover / bypass','Graduated (stones get smaller)','Scattered','Curved / contour'],
 accentSetting:['Micro-pavé','Pavé','Partial pavé','French pavé','Channel','Shared prong','Bar','Bezel dots','Scalloped'],
 accentCoverage:['None','Quarter way','Half way','Three-quarter','Full eternity'],
 accentCount:['0','6','10','14','18','24','30','36','44','60','80'],
 accentSize:['0.8 mm','1.0 mm','1.2 mm','1.5 mm','1.8 mm','2.0 mm','2.5 mm','3.0 mm'],
 insideStones:['None','1 hidden stone','2 hidden stones','3 hidden stones (past, present, future)','Birthstone for each child'],
 insideStoneType:[...STONES,'Peridot','Topaz','Citrine','Tanzanite','Turquoise'],
 insideStonePos:['Inside of band, palm side','Inside of band, top','Under the center stone','In the gallery (side view)','Bezel-set flush inside'],
 surprise:['None','Hidden heart in gallery','Initials cut into gallery','Cross in the profile','Birthstone peek','Engraved scroll on shank sides'],
 engLoc:['Inside band','Outside band','Back of head / gallery','Side of shank','Under the stone'],
 engKind:['Words','Date','Initials','Coordinates','Icon','Fingerprint','Handwriting','Bible verse reference'],
 engFont:['Script','Roman serif','Block sans','Typewriter','Handwritten'],
 source:['In-store quote','Online listing','Custom designer quote','My estimate','Appraisal'],
 jeweler:['Local jeweler','Online retailer','Custom designer','Estate / vintage dealer','Family heirloom remount'],
 leadTime:['In stock','1–2 weeks','3–4 weeks','5–8 weeks','2–3 months','3+ months'],
 warranty:['None','1 year','Lifetime','Lifetime + free resizing'],
 returns:['Not asked yet','No returns','Exchange only','14 days','30 days','60 days or more'],
 resizing:['Not asked yet','First resize free','Free for life','Paid','Cannot be resized'],
 appraisal:['Not asked yet','Included','Extra cost','Not offered'],
 insurance:['Not yet','Quote requested','Insured'],
 status:['Idea','Considering','Shortlist','Finalist','Ordered','Archived'],
 take:['Love it','Like it','Not sure','Not for me'],
 photoTag:['Overall look','Center stone','Setting','Band','Side view','On the hand','Being worn','Chain or clasp','Color','Engraving idea','Stack / pairing'],
 /* people */
 sex:['Female','Male'],
 relation:['Wife','Husband','Bride','Groom','Fiancée','Fiancé','Partner','Myself','Other'],
 finger:['Left ring finger','Right ring finger','Left middle finger','Right hand, any','Thumb ring'],
 metals:['Yellow gold','White gold','Rose gold','Platinum','Mixed metals'],
 stonePref:['Diamond','Lab diamond','Moissanite','Colored gemstone','Pearl','No stone'],
 stylePref:['Classic','Modern','Vintage','Minimal','Bold','Nature','Art Deco','Boho','Glamorous'],
 undertone:['Warm (gold flatters)','Cool (silver flatters)','Neutral (both work)','Not sure'],
 lifestyle:['Very hands-on (sports, gardening)','Moderately active','Office / light use','Wears jewelry daily','Takes rings off often'],
 budget:['Under $1,500','$1,500–3,000','$3,000–5,000','$5,000–8,000','$8,000–12,000','$12,000–20,000','$20,000+'],
 allergy:['None known','Nickel sensitive','Sensitive to white gold','Needs platinum or titanium'],
 knuckle:['Normal','Larger knuckle (size up slightly)','Fingers swell in heat'],
 sizeSource:['Professionally sized','Borrowed one of their rings','Ring sizer tool','Educated guess'],
 birthMonth:BIRTH,
};
const BUDGET_MAX={'Under $1,500':1500,'$1,500–3,000':3000,'$3,000–5,000':5000,'$5,000–8,000':8000,'$8,000–12,000':12000,'$12,000–20,000':20000,'$20,000+':30000};

const GROUPS=[
 {id:'band',t:'Fit & band',f:[['ringType','Ring type'],['size','Ring size'],['fit','Fit'],['bandWidth','Band width'],['profile','Band profile'],['style','Overall style'],['pairing','Fit with partner ring']]},
 {id:'metal',t:'Metal',f:[['metal','Metal'],['karat','Purity'],['finish','Finish'],['accentMetal','Prong metal'],['edge','Edge detail']]},
 {id:'center',t:'Center stone',f:[['stoneType','Stone'],['stoneColor','Stone color'],['shape','Shape'],['carat','Carat weight'],['colorGrade','Color grade'],['clarity','Clarity'],['cut','Cut grade'],['ratio','Length to width'],['fluorescence','Fluorescence'],['origin','Origin'],['cert','Certificate'],['orientation','Orientation']]},
 {id:'setting',t:'Setting & head',f:[['settingType','Setting'],['prongCount','Prongs'],['prongStyle','Prong style'],['headHeight','Head height'],['gallery','Gallery (side view)'],['gallery2','Second gallery detail'],['gallery3','Third gallery detail']]},
 {id:'accents',t:'Accent stones',f:[['halo','Halo'],['sideStones','Side stones'],['accentCoverage','Stones along the band'],['accentStone','Accent stone'],['accentSetting','Accent setting'],['accentLayout','Band stone layout'],['accentCount','Number of stones'],['accentSize','Accent stone size']]},
 {id:'hidden',t:'Hidden details',f:[['insideStones','Stones inside the band'],['insideStoneType','Hidden stone type'],['insideStonePos','Hidden stone placement'],['surprise','Hidden surprise']]},
];
const LABEL={};GROUPS.forEach(g=>g.f.forEach(([k,l])=>LABEL[k]=l));
const COSTS=[['center','Center stone'],['setting','Setting / mounting'],['accents','Accent stones'],['band','Band'],['engraving','Engraving'],['other','Sizing, tax, other']];

/* ================= jewelry types ================= */
/* Every design has a piece (jewelry type). The piece decides which sections and fields are shown. */
const RING_PIECES=['Engagement ring','Wedding band','Ring set','Other ring'];
const PIECES=[...RING_PIECES,'Necklace','Bracelet','Earrings','Nose ring','Anklet'];
const PIECE_NOTE={'Engagement ring':'Stone, setting and band.','Wedding band':'A band on its own.','Ring set':'Rings designed to match.','Other ring':'Signet, promise, stacking and more.','Necklace':'Pendants and chains.','Bracelet':'Tennis, bangle, chain.','Earrings':'Studs, hoops, drops.','Nose ring':'Studs and hoops.','Anklet':'Chains and charms.'};
const PICON={'Engagement ring':'<circle cx="12" cy="15" r="6.5"/><path d="M9.5 3.5h5l1.6 2.1-4.1 3.6-4.1-3.6z"/>','Wedding band':'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="6"/>','Ring set':'<circle cx="8.5" cy="12" r="6"/><circle cx="15.5" cy="12" r="6"/>','Other ring':'<circle cx="12" cy="15" r="6.5"/><rect x="8.2" y="3.6" width="7.6" height="5.4" rx="1.4"/>','Necklace':'<path d="M4.5 3.5c0 8 3 12 7.5 12s7.5-4 7.5-12"/><path d="M12 15.5l2.2 2.6-2.2 2.6-2.2-2.6z"/>','Bracelet':'<ellipse cx="12" cy="12" rx="9.5" ry="5.6"/><ellipse cx="12" cy="12" rx="6.8" ry="3.3"/>','Earrings':'<circle cx="7" cy="5.5" r="1.7"/><path d="M7 7.2v3.3"/><circle cx="7" cy="14.3" r="3.8"/><circle cx="17" cy="5.5" r="1.7"/><path d="M17 7.2v3.3"/><circle cx="17" cy="14.3" r="3.8"/>','Nose ring':'<path d="M17.2 7.2a7.2 7.2 0 1 0 1.6 6.6"/><circle cx="18.6" cy="11" r="1.7"/>','Anklet':'<path d="M3 8c3 8 15 8 18 0"/><circle cx="7.6" cy="15.6" r="1.3"/><circle cx="12" cy="16.9" r="1.3"/><circle cx="16.4" cy="15.6" r="1.3"/>'};
const picon=(p,sz=24,col='currentColor',w=1.5)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PICON[p]||PICON['Other ring']}</svg>`;
const inches=(a,b,st=.5)=>{const o=[];for(let x=a;x<=b+.001;x+=st)o.push((+x.toFixed(2))+' in');return o};
Object.assign(O,{
 forWho:['Her','Him'],
 necklaceType:['Pendant','Solitaire pendant','Station necklace','Tennis / rivière','Choker','Lariat / Y necklace','Locket','Name or initial','Bar necklace','Cross','Plain chain','Pearl strand'],
 chainLength:['14 in (collar)','16 in (choker)','18 in (princess)','20 in (matinee)','22 in','24 in','30 in (opera)','Adjustable 16–18 in','Adjustable 18–20 in'],
 chainStyle:['Cable','Rolo','Box','Curb','Figaro','Rope','Wheat','Snake','Paperclip','Herringbone','Singapore','Bead / ball','Mariner / anchor'],
 chainWidth:['0.8 mm','1.0 mm','1.3 mm','1.5 mm','2.0 mm','2.5 mm','3.0 mm','4.0 mm','5.0 mm','6.0 mm','8.0 mm'],
 clasp:['Lobster','Spring ring','Toggle','Box clasp','Magnetic','Slide / bolo','Hidden clasp','Hook and eye'],
 pendantSize:['Dainty (under 8 mm)','Small (8–12 mm)','Medium (12–20 mm)','Large (over 20 mm)'],
 bail:['Standard bail (slides on the chain)','Hidden bail','Fixed to the chain','Chain joins each side','Removable / enhancer bail'],
 pSetting:['Prong','Bezel','Half-bezel','Halo','Basket','Flush','Channel','Bar','Illusion','Cluster'],
 braceletType:['Tennis','Bangle','Cuff','Chain','Charm','Bolo / adjustable','Beaded','Station','Link','ID / bar'],
 wristSize:inches(5.5,9,.25),
 braceletFit:['Snug','Comfortable','Loose'],
 safety:['None','Safety chain','Figure-eight safety catch','Double safety latch'],
 charms:['None','1 charm','2–3 charms','4–6 charms','Full charm bracelet'],
 caratTotal:['0.25 ct total','0.50 ct total','1.00 ct total','2.00 ct total','3.00 ct total','4.00 ct total','5.00 ct total','7.00 ct total','10.00 ct total'],
 earringType:['Studs','Hoops','Huggies','Drops','Dangles','Chandeliers','Climbers / crawlers','Ear jackets','Threaders','Ear cuffs (no piercing)','Clip-ons'],
 earPair:['Matched pair','Single earring','Mismatched pair'],
 piercing:['Lobe','Second lobe','Third lobe','Helix','Tragus','Conch','Not pierced'],
 earBack:['Push back','Screw back','Locking back','Lever back','French hook','Flat back (threadless)','Latch back'],
 hoopSize:['8 mm','10 mm','12 mm','15 mm','20 mm','25 mm','30 mm','40 mm','50 mm','60 mm'],
 dropLength:['Under 1 in','1 in','1.5 in','2 in','2.5 in','3 in or more'],
 noseType:['Stud (nose bone)','L-shape stud','Nose screw (twist)','Flat back (threadless)','Hoop','Seamless ring','Clicker (hinged)','Captive bead ring','Septum clicker','Septum horseshoe'],
 piercingSpot:['Nostril','High nostril','Septum','Bridge'],
 noseSide:['Left','Right','Both'],
 gauge:['22g (0.6 mm)','20g (0.8 mm)','18g (1.0 mm)','16g (1.2 mm)','14g (1.6 mm)'],
 noseDiameter:['6 mm','7 mm','8 mm','9 mm','10 mm','11 mm','12 mm'],
 postLength:['5 mm','6 mm','7 mm','8 mm'],
 gemSize:['1.5 mm','2.0 mm','2.5 mm','3.0 mm','3.5 mm','4.0 mm'],
 ankletType:['Chain','Charm','Beaded','Tennis','Station','Layered (two strands)'],
 ankleSize:inches(8,11.5,.5),
});
O.ringType.push('Signet ring','Cocktail / statement ring','Stacking ring','Birthstone ring');
const NOSTONE=['None',...STONES];
const POPT={
 'Nose ring':{metal:['Titanium (implant grade)','Yellow gold','White gold','Rose gold','Platinum','Niobium','Surgical steel','Sterling silver'],karat:['14k','18k','Not applicable'],shape:['Round','Princess','Pear','Marquise','Heart','Rose cut'],pSetting:['Prong','Bezel','Flat disc (no stone)','Ball end','Cluster'],finish:['High polish','Satin / brushed','Matte']},
};
const G_METAL={id:'metal',t:'Metal',p:1,f:[['metal','Metal'],['karat','Purity'],['finish','Finish']]};
const G_ACC={id:'accents',t:'Accent stones',p:1,f:[['halo','Halo'],['accentStone','Accent stone'],['accentSetting','Accent setting'],['accentCount','Number of stones'],['accentSize','Accent stone size']]};
const PGROUPS={
 'Necklace':[{id:'band',t:'Style & chain',p:1,f:[['necklaceType','Necklace type'],['chainLength','Length'],['chainStyle','Chain style'],['chainWidth','Chain thickness'],['clasp','Clasp'],['pendantSize','Pendant size'],['bail','How the pendant hangs']]},G_METAL,
  {id:'center',t:'Main stone',p:1,f:[['stoneType','Stone'],['stoneColor','Stone color'],['shape','Shape'],['carat','Carat weight'],['colorGrade','Color grade'],['clarity','Clarity'],['cut','Cut grade'],['origin','Origin'],['cert','Certificate'],['pSetting','Setting']]},G_ACC],
 'Bracelet':[{id:'band',t:'Style & fit',p:1,f:[['braceletType','Bracelet type'],['wristSize','Wrist size'],['braceletFit','Fit'],['chainStyle','Link style'],['chainWidth','Width'],['clasp','Clasp'],['safety','Safety catch'],['charms','Charms']]},G_METAL,
  {id:'center',t:'Stones',p:1,f:[['stoneType','Stone'],['stoneColor','Stone color'],['shape','Shape'],['caratTotal','Total carat weight'],['origin','Origin'],['cert','Certificate'],['pSetting','Setting']]}],
 'Earrings':[{id:'band',t:'Style & fit',p:1,f:[['earringType','Earring type'],['earPair','Pair or single'],['piercing','Worn in'],['earBack','Backing'],['hoopSize','Hoop size'],['dropLength','Drop length']]},G_METAL,
  {id:'center',t:'Stones',p:1,f:[['stoneType','Stone'],['stoneColor','Stone color'],['shape','Shape'],['carat','Carat weight (each)'],['colorGrade','Color grade'],['clarity','Clarity'],['origin','Origin'],['cert','Certificate'],['pSetting','Setting']]},G_ACC],
 'Nose ring':[{id:'band',t:'Style & fit',p:1,f:[['noseType','Nose ring type'],['piercingSpot','Piercing'],['noseSide','Side'],['gauge','Gauge (thickness)'],['noseDiameter','Hoop diameter'],['postLength','Post length']]},G_METAL,
  {id:'center',t:'Stone',p:1,f:[['stoneType','Stone'],['stoneColor','Stone color'],['shape','Shape'],['gemSize','Stone size'],['pSetting','Setting']]}],
 'Anklet':[{id:'band',t:'Style & fit',p:1,f:[['ankletType','Anklet type'],['ankleSize','Ankle size'],['braceletFit','Fit'],['chainStyle','Chain style'],['chainWidth','Chain thickness'],['clasp','Clasp'],['charms','Charms']]},G_METAL,
  {id:'center',t:'Stones',p:1,f:[['stoneType','Stone'],['stoneColor','Stone color'],['shape','Shape'],['caratTotal','Total carat weight'],['origin','Origin'],['pSetting','Setting']]}],
};
const SUBKEY={'Necklace':'necklaceType','Bracelet':'braceletType','Earrings':'earringType','Nose ring':'noseType','Anklet':'ankletType'};
const SIZEKEY={'Necklace':'chainLength','Bracelet':'wristSize','Anklet':'ankleSize'};
const sty=f=>f.necklaceType||f.braceletType||f.earringType||f.noseType||f.ankletType||'';
const WHEN={
 chainStyle:f=>!/Bangle|Cuff|Tennis|Beaded|Pearl strand|rivière/.test(sty(f)),
 chainWidth:f=>!/Beaded|Pearl strand/.test(sty(f)),
 clasp:f=>!/Bangle|Cuff|Bolo/.test(sty(f)),
 safety:f=>!/Cuff|Bolo|Beaded/.test(sty(f)),
 charms:f=>/Charm|Chain|Link|^$/.test(sty(f)),
 pendantSize:f=>!/Plain chain|Tennis|Pearl strand|Choker/.test(sty(f)),
 bail:f=>!/Plain chain|Tennis|Pearl strand|Choker|Station|Bar|Lariat/.test(sty(f)),
 hoopSize:f=>/Hoop|Hugg/.test(sty(f)),
 dropLength:f=>/Drop|Dangle|Chandelier|Threader/.test(sty(f)),
 earBack:f=>!/Hoop|Hugg|cuff|Clip|Threader/.test(sty(f)),
 piercing:f=>!/cuff|Clip/.test(sty(f)),
 noseDiameter:f=>/Hoop|ring|Clicker|horseshoe/i.test(sty(f)),
 postLength:f=>/Stud|screw|Flat back/i.test(sty(f)),
 noseSide:f=>!/Septum|Bridge/.test(f.piercingSpot||''),
};
const pieceOf=d=>{if(PIECES.includes(d.piece))return d.piece;if(d.kind==='set')return 'Ring set';const r=d.rings[0]||{};const t=(r.f&&r.f.ringType)||r.role||'';return /^Engagement/.test(t)?'Engagement ring':/wedding band/i.test(t)?'Wedding band':'Other ring'};
const isRing=d=>RING_PIECES.includes(pieceOf(d));
const groupsOf=d=>PGROUPS[pieceOf(d)]||GROUPS;
const optsFor=(d,k)=>{const p=pieceOf(d);if(POPT[p]&&POPT[p][k])return POPT[p][k];if(k==='stoneType'&&!RING_PIECES.includes(p))return NOSTONE;return O[k]||[]};
const kindLabel=d=>d.kind==='set'?'Set of '+d.rings.length:pieceOf(d)==='Other ring'?((d.rings[0].f||{}).ringType||'Ring').split(' /')[0]:pieceOf(d);
const noun=d=>{const p=pieceOf(d);return p==='Ring set'?'set':RING_PIECES.includes(p)?'ring':p.toLowerCase()};
const PCOSTS=[['center','Main stone'],['setting','Setting / making'],['accents','Other stones'],['band','Metal / chain'],['engraving','Engraving'],['other','Tax, other']];
const costsOf=d=>isRing(d)?COSTS:PCOSTS;
const ENGLOC={'Necklace':['Back of pendant','Front of pendant','Inside locket','Clasp tag'],'Bracelet':['Inside','Outside','Clasp tag','On a charm'],'Earrings':['Back of earring'],'Nose ring':[],'Anklet':['Clasp tag','On a charm']};
const engLocs=d=>ENGLOC[pieceOf(d)]||O.engLoc;
const designMale=(d,i)=>{const w=d.rings[i||0]&&d.rings[i||0].recipient;if(w&&w!==d.recipient)return isMale(w);return d.forWho?d.forWho==='Him':isMale(d.recipient)};
const PIECE_TPL={
 'Necklace':{'Blank':{},'Solitaire pendant':{necklaceType:'Solitaire pendant',chainLength:'18 in (princess)',chainStyle:'Cable',chainWidth:'1.0 mm',clasp:'Lobster',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Round',carat:'0.50 ct',pSetting:'Prong',metal:'White gold',karat:'14k'},'Tennis necklace':{necklaceType:'Tennis / rivière',chainLength:'16 in (choker)',clasp:'Box clasp',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Round',pSetting:'Prong',metal:'White gold',karat:'14k'},'Plain chain':{necklaceType:'Plain chain',chainLength:'20 in (matinee)',chainStyle:'Curb',chainWidth:'3.0 mm',clasp:'Lobster',stoneType:'None',metal:'Yellow gold',karat:'14k'}},
 'Bracelet':{'Blank':{},'Tennis bracelet':{braceletType:'Tennis',braceletFit:'Comfortable',clasp:'Box clasp',safety:'Figure-eight safety catch',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Round',caratTotal:'3.00 ct total',pSetting:'Prong',metal:'White gold',karat:'14k'},'Plain bangle':{braceletType:'Bangle',stoneType:'None',metal:'Yellow gold',karat:'14k',finish:'High polish'},'Chain bracelet':{braceletType:'Chain',chainStyle:'Paperclip',chainWidth:'3.0 mm',clasp:'Lobster',stoneType:'None',metal:'Yellow gold',karat:'14k'}},
 'Earrings':{'Blank':{},'Diamond studs':{earringType:'Studs',earPair:'Matched pair',piercing:'Lobe',earBack:'Screw back',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Round',carat:'0.50 ct',pSetting:'Prong',metal:'White gold',karat:'14k'},'Gold hoops':{earringType:'Hoops',earPair:'Matched pair',piercing:'Lobe',hoopSize:'20 mm',stoneType:'None',metal:'Yellow gold',karat:'14k',finish:'High polish'}},
 'Nose ring':{'Blank':{},'Small stud':{noseType:'L-shape stud',piercingSpot:'Nostril',gauge:'20g (0.8 mm)',postLength:'6 mm',stoneType:'Lab diamond',stoneColor:'Colorless',shape:'Round',gemSize:'2.0 mm',pSetting:'Prong',metal:'Yellow gold',karat:'14k'},'Plain hoop':{noseType:'Seamless ring',piercingSpot:'Nostril',gauge:'20g (0.8 mm)',noseDiameter:'8 mm',stoneType:'None',metal:'Yellow gold',karat:'14k'}},
 'Anklet':{'Blank':{},'Dainty chain':{ankletType:'Chain',chainStyle:'Cable',chainWidth:'1.3 mm',clasp:'Lobster',braceletFit:'Comfortable',stoneType:'None',metal:'Yellow gold',karat:'14k'}},
};
const OTHER_RINGS=O.ringType.filter(x=>!['Engagement ring','Wedding band',"Men's wedding band"].includes(x));
PIECES.forEach(p=>(PGROUPS[p]||[]).forEach(g=>g.f.forEach(([k,l])=>{if(!LABEL[k])LABEL[k]=l})));

/* ================= meanings ================= */
const M={
 metal:{'Yellow gold':'Warmth, tradition and lasting commitment. The classic heirloom metal.','White gold':'Modern elegance and clarity. Bright, cool and understated.','Rose gold':'Romance and tenderness. Its copper blush reads warm and personal.','Platinum':'Rarity, purity and endurance. Dense, naturally white and it never fades.','Palladium':'Light, quiet strength. A platinum-family metal that stays white.','Two-tone (yellow + white)':'Two lives joined into one, each keeping its own character.','Two-tone (rose + white)':'Two lives joined, with a softer, romantic warmth.','Tri-color gold':'Faith, hope and love, or past, present and future, woven together.','Titanium':'Strength and resilience at a feather weight.','Tungsten':'Toughness and permanence. Extremely scratch resistant.','Sterling silver':'Clarity and simplicity. Often a promise before the forever ring.'},
 stone:{'Natural diamond':'Unbreakable love. "Adamas" means invincible.','Lab diamond':'The same brilliance and hardness as a mined diamond, made with care for the earth.','Moissanite':'Born from a meteorite. Fiery sparkle that outshines most stones.','Sapphire':'Loyalty, faithfulness and wisdom. A royal engagement stone.','Ruby':'Passion, devotion and courage. The stone of a fierce love.','Emerald':'Rebirth, hope and growing love.','Morganite':'Compassion and divine love, in a soft peach-pink.','Aquamarine':'Calm, clarity and courage. A sea-blue stone for a steady marriage.','Alexandrite':'Balance and joy. It changes color in different light.','Spinel':'Renewal and energy. Long mistaken for ruby.','Tourmaline':'Creativity and emotional balance.','Opal':'Creativity, hope and a love full of color.','Pearl':'Purity, wisdom and integrity, formed slowly over years.','Salt & pepper diamond':'Individuality. Beauty that embraces every imperfection.','Garnet':'Commitment and constancy. January birthstone.','Amethyst':'Peace, clarity and sincerity.','Black diamond':'Strength and mystery. A bold, unconventional love.','Peridot':'Light and good fortune.','Topaz':'Love and affection.','Citrine':'Happiness and warmth.','Tanzanite':'Transformation and new beginnings.','Turquoise':'Protection and friendship.'},
 color:{'Colorless':'Purity and new beginnings.','Near colorless':'Warm brilliance with a gentle glow.','Champagne':'Celebration and warmth.','Yellow':'Joy, optimism and friendship.','Pink':'Tenderness, romance and gratitude.','Peach':'Sweetness and sincerity.','Blue':'Trust, faithfulness and peace.','Teal':'Calm confidence and balance.','Green':'Growth, renewal and fertility.','Red':'Passion and deep devotion.','Purple':'Spirituality and devotion.','Grey':'Quiet strength and wisdom.','Black':'Protection and strength.'},
 shape:{'Round':'A circle without end: eternal love. The most brilliant cut.','Oval':'Individuality and unity. It elongates the finger.','Emerald':'Clarity, honesty and refined elegance. A hall-of-mirrors look.','Princess':'Strength and modern grace.','Cushion':'Romance and softness. A pillow-like shape with vintage roots.','Elongated cushion':'Soft romance with a slimmer, modern line.','Pear':'A tear of joy. Unique and graceful.','Marquise':'Royal history. Shaped after a smile, it maximizes size.','Radiant':'Vivid, fiery brilliance in a structured outline.','Asscher':'Art Deco confidence and timeless symmetry.','Heart':'Love in its most literal form.','Old mine':'Candlelight sparkle and antique soul.','Rose cut':'Soft, glowing understated beauty.','Kite':'Freedom and individuality.','Hexagon':'Harmony and balance.'},
 count:{'1':'One love, one life together.','2':'Toi et moi: two souls joined as one.','3':'Past, present and future. Also faith, hope and love.','5':'Love, fidelity, friendship, devotion and romance.','eternity':'A full circle of stones: love without end.'},
 extra:{'Halo':'A circle of protection around what you treasure.','Hidden halo':'A secret sparkle that only those close to you will see.','Milgrain':'Heritage craftsmanship, beaded by hand.','Bezel':'Security and protection. The metal fully embraces the stone.','Hidden stone':'A private message only the two of you know about.'},
 icon:{'Heart':'Love and affection.','Infinity':'Forever, without end.','Cross':'Faith at the center of the marriage.','Star':'Guidance and destiny.','Moon':'"I love you to the moon and back."','Wave':'Where you met, or a love of the sea.','Mountain':'Strength and adventure together.','Anchor':'Hope and steadfastness.','Leaf':'Growth and a new season.','Music':'Your song.','Dove':'Peace and the Holy Spirit.','Sun':'Warmth and new days.','Fingerprint':'Your touch, always with her.','Compass':'Finding your way home to each other.'},
};
