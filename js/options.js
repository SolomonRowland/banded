/* Banded — reference data.
   Every dropdown in the app reads from this file: O holds the option lists, GROUPS the designer sections,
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
 accentSetting:['Micro-pavé','Pavé','French pavé','Channel','Shared prong','Bar','Bezel dots','Scalloped'],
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
 photoTag:['Overall look','Center stone','Setting','Band','Side view','On the hand','Color','Engraving idea','Stack / pairing'],
 /* people */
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
 {id:'accents',t:'Accent stones',f:[['halo','Halo'],['sideStones','Side stones'],['accentCoverage','Stones along the band'],['accentStone','Accent stone'],['accentSetting','Accent setting'],['accentCount','Number of stones'],['accentSize','Accent stone size']]},
 {id:'hidden',t:'Hidden details',f:[['insideStones','Stones inside the band'],['insideStoneType','Hidden stone type'],['insideStonePos','Hidden stone placement'],['surprise','Hidden surprise']]},
];
const LABEL={};GROUPS.forEach(g=>g.f.forEach(([k,l])=>LABEL[k]=l));
const COSTS=[['center','Center stone'],['setting','Setting / mounting'],['accents','Accent stones'],['band','Band'],['engraving','Engraving'],['other','Sizing, tax, other']];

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
