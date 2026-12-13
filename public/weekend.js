const line = (ar,reading,en,ru,tk) => ({ar,reading,meaning:{en,ru,tk}});
const choice = (line,next,cost,minutes,result,effect={}) => ({line,next,cost,minutes,result,effect});
const scene = (title,place,art,body,prompt,choices) => ({title,place,art,body,prompt,choices});
const airport = ['airport','Illustration of the Riyadh airport arrivals curb'];
const taxi = ['taxi','Illustration of Riyadh through the windshield of a taxi'];
const dining = ['dining','Illustrated Saudi dishes including a shared lamb and rice platter, jareesh, and matazeez'];
const market = ['market','Illustration inspired by Souq Al Zal in old Riyadh'];
const diriyah = ['diriyah','Illustration inspired by the mudbrick buildings of At-Turaif in Diriyah'];
const cafe = ['cafe','Illustration of an evening café in Riyadh'];
const desert = ['desert','Illustration of a camel and suitcase in the desert outside Riyadh'];
const suite = ['suite','Fictional illustration of a luxury suite overlooking Riyadh'];
const home = ['home','Illustration of a Riyadh guest room'];

export const weekend = {
  arrivals:scene('Which ride are you taking?','King Khalid International Airport',airport,
    'You have your suitcase, a hotel district in mind, and a phone at 24%. The attendant asks how you want to get into the city.',
    line('تِبْغِين تَاكْسِي وَلَّا الْمِتْرُو؟','tibghīn tāksī walla al-mitrū?','Do you want a taxi or the metro?','Вы хотите такси или метро?','Taksi isleýärsiňizmi ýa metro?'),
    [
      choice(line('أَبْغَى تَاكْسِي','abghā tāksī','I’d like a taxi.','Мне такси.','Taksi isleýärin.'),'taxi',110,35,'You take a taxi and have time to spare.',{battery:-3}),
      choice(line('وَيْن الْمِتْرُو؟','wayn al-mitrū?','Where’s the metro?','Где метро?','Metro nirede?'),'connection',12,45,'You take the Yellow Line toward KAFD before making an onward connection.',{battery:-7})
    ]),
  taxi:scene('Two entrances, one hotel','On the way into Riyadh',taxi,
    'The driver reaches a busy block and asks which entrance you want. You can go straight to reception or detour for a welcome coffee.',
    line('الْمَدْخَل الرَّئِيسِي؟','al-madkhal ar-raʾīsī?','The main entrance?','Главный вход?','Esasy girelgemi?'),
    [
      choice(line('إِي، الْمَدْخَل الرَّئِيسِي','ī, al-madkhal ar-raʾīsī','Yes, the main entrance.','Да, главный вход.','Hawa, esasy girelge.'),'stay',0,5,'The driver drops you at reception.'),
      choice(line('وَقِّف عِنْد الْمَقْهَى لَوْ سَمَحْت','waggif ʿind al-maqhā law samaḥt','Stop at the café, please.','Остановитесь у кафе, пожалуйста.','Kafeniň ýanynda duruň, haýyş.'),'stay',22,25,'You stop for coffee and use the café outlet.',{battery:30})
    ]),
  connection:scene('The last stretch','Central Riyadh',taxi,
    'You’ve transferred onward from the airport line. From here, take a city bus or walk the short final stretch toward the guesthouse district.',
    line('تِبْغِين الْبَاص وَلَّا تِمْشِين؟','tibghīn al-bāṣ walla timshīn?','Bus or on foot?','На автобусе или пешком?','Awtobus bilenmi ýa pyýadamy?'),
    [
      choice(line('بِالْبَاص، لَوْ سَمَحْت','bil-bāṣ, law samaḥt','By bus, please.','На автобусе, пожалуйста.','Awtobus bilen, haýyş.'),'stay',8,20,'A rider tells you about a baker who works after dark in Al Dirah.',{contact:'baker',battery:-4}),
      choice(line('بَمْشِي','bamshī','I’ll walk.','Я пойду пешком.','Pyýada giderin.'),'stay',0,35,'You save the fare and spot a courtyard on the way. Your phone is almost flat.',{battery:-13})
    ]),
  stay:scene('Find somewhere to sleep','A fictional lodging desk',home,
    'Choose where you’ll sleep. A hostel charges for the bed, a host may have a spare couch, and the card opens Riyadh’s specialty suites.',
    line('وَيْن تِبْغِين تِسْكُنِين؟','wayn tibghīn tiskunīn?','Where would you like to stay?','Где вы хотите остановиться?','Nirede galmak isleýärsiňiz?'),
    [
      choice(line('أَبْغَى غُرْفَة بَسِيطَة','abghā ghurfa basīṭa','I’d like a basic room.','Мне простой номер.','Ýönekeý otag isleýärin.'),'dinner',125,20,'The guesthouse host circles the old market on a paper map.',{battery:12}),
      choice(line('أَبْغَى غُرْفَة مَع فُطُور','abghā ghurfa maʿ fuṭūr','I’d like a room with breakfast.','Мне номер с завтраком.','Ertirlikli otag isleýärin.'),'dinner',205,15,'Breakfast is included, and there’s a charger at reception.',{battery:50}),
      choice(line('أَبْغَى جَنَاح','abghā janāḥ','I’d like a suite.','Мне люкс.','Lýuks otag isleýärin.'),'dinner',720,10,'The concierge recommends a fictional desert outing and charges your phone.',{contact:'guide',battery:76,legacy:true}),
      choice(line('فِيه سَرِير فِي النُّزُل؟','fīh sarīr fī an-nuzul?','Is there a bed at the hostel?','Есть место в хостеле?','Hostelde boş ýer barmy?'),'hostel',85,25,'You pay for a hostel bed. The clerk hands you a key and points to the storage lockers.',{side:'heads',label:'Hostel bed',description:'Shared room. Choose storage or charge your phone after check-in.'}),
      choice(line('مُمْكِن أَنَام عَلَى الْكَنَبَة؟','mumkin anām ʿala al-kanaba?','Could I sleep on the couch?','Можно переночевать на диване?','Diwanda ýatyp bilerinmi?'),'host',0,15,'Your friend may have space. You still need to confirm before you head over.',{side:'heads',label:'Ask a friend about a couch',description:'The stay is free if it works out. Battery and arrival time can affect the plan.'}),
      choice(line('أَبْغَى جَنَاح الْمَمْلَكَة','abghā janāḥ al-mamlaka','I’d like the Kingdom Suite.','Мне нужен люкс Kingdom.','Kingdom lýuks otagyny isleýärin.'),'suite',18500,10,'Upstairs, the skyline fills the windows. In this story, the concierge has a desert guide’s number.',{side:'tails',label:'Four Seasons · Kingdom Suite',description:'Two-storey specialty suite with sweeping city views.',source:'https://www.fourseasons.com/riyadh/accommodations/specialty-suites/kingdom-suite/',contact:'guide',battery:76}),
      choice(line('أَبْغَى الْجَنَاح الْمَلَكِي','abghā al-janāḥ al-malakī','I’d like the Royal Suite.','Мне нужен королевский люкс.','Royal lýuks otagyny isleýärin.'),'suite',12800,12,'The suite attendant gives you a tour. The front desk can arrange a fictional desert outing.',{side:'tails',label:'The Ritz-Carlton · Royal Suite',description:'Palace-style setting and formal interiors.',source:'https://www.ritzcarlton.com/en/hotels/ruhrz-the-ritz-carlton-riyadh/rooms/',contact:'guide',battery:70}),
      choice(line('أَبْغَى الْجَنَاح الْمَلَكِي بِالْفَيْصَلِيَّة','abghā al-janāḥ al-malakī bil-fayṣaliyya','I’d like the Royal Suite at Al Faisaliah.','Мне нужен королевский люкс в Al Faisaliah.','Al Faisaliah-daky Royal lýuks otagyny isleýärin.'),'suite',9600,12,'You step out onto the balcony. Your fictional host suggests a table in the dining room or a walk through Al Dirah.',{side:'tails',label:'Mandarin Oriental Al Faisaliah · Royal Suite',description:'Multiple balconies, a private dining room, and a massage room.',source:'https://www.mandarinoriental.com/en/riyadh/olaya/stay/royal-suite',battery:76})
    ]),
  host:scene('The couch text','A friend’s apartment · fictional',home,
    'Your friend Noor can check whether the couch is free. Her guest has the spare key. If your phone is low, ask to charge it at the desk or take the hostel bed while it’s still available.',
    line('مَعَك شَحْن تِكَلِّمِين نُور؟','maʿak shaḥn tikallimīn Nūr?','Do you have enough charge to call Noor?','Хватит заряда, чтобы позвонить Нур?','Nura jaň etmek üçin telefonyňyzyň zarýady ýeterlikmi?'),
    [
      choice(line('إِي، بَكَلِّمْهَا الْحِين','ī, bakallimhā al-ḥīn','Yes, I’ll call her now.','Да, звоню ей сейчас.','Hawa, häzir oňa jaň ederin.'),'couch',0,12,'Noor confirms the couch. She texts a door code and asks you to knock quietly.',{minimumBattery:18,before:108,battery:-8}),
      choice(line('مُمْكِن أَشْحَن جَوَّالِي؟','mumkin ashḥan jawwālī?','Can I charge my phone?','Можно зарядить телефон?','Telefonymy zarýadlap bilerinmi?'),'host-late',0,25,'The desk lets you charge your phone. Noor’s guest has already turned in.',{battery:42}),
      choice(line('أَبْغَى سَرِير فِي النُّزُل','abghā sarīr fī an-nuzul','I’d like a hostel bed.','Мне место в хостеле.','Hostelde ýer isleýärin.'),'hostel',85,20,'You book the hostel instead. The bed is charged once.',{label:'Hostel bed'})
    ]),
  'host-late':scene('The key is inside','Outside Noor’s building · fictional',home,
    'Noor is on her way back. A café is still open while you wait, or you can take the hostel bed now.',
    line('تِقْدَرِين تِنْتَظِرِين شْوَيّ؟','tigdarīn tintathirīn shwayy?','Can you wait a little?','Можете немного подождать?','Biraz garaşyp bilersiňizmi?'),
    [
      choice(line('إِي، بِنْتَظِر فِي الْمَقْهَى','ī, bintathir fī al-maqhā','Yes, I’ll wait at the café.','Да, подожду в кафе.','Hawa, kafede garaşaryn.'),'couch',18,25,'You wait over tea. Noor arrives with the spare key.',{label:'Tea while waiting'}),
      choice(line('بَارُوح لِلنُّزُل','bārūḥ lin-nuzul','I’ll go to the hostel.','Я пойду в хостел.','Hostele giderin.'),'hostel',85,20,'You pay for a hostel bed and let Noor know she can head straight home.',{label:'Hostel bed'})
    ]),
  couch:scene('A couch and a welcome','Noor’s living room · fictional',home,
    'Noor has put out a blanket. You can arrive with dates from the corner shop or spend a little time helping her set up breakfast. The fictional host knows someone from the old market.',
    line('تِحِبِّين شَاي؟','tiḥibbīn shāy?','Would you like tea?','Хотите чаю?','Çaý isleýärsiňizmi?'),
    [
      choice(line('إِي، وَجِبْت لَك تَمْر','ī, w-jibt lak tamr','Yes, and I brought you dates.','Да, и я принесла финики.','Hawa, size hurma getirdim.'),'dinner',16,15,'The dates cost 16 SAR. Noor sends you to a baker who just put a fresh batch in.',{label:'Dates for Noor',contact:'baker'}),
      choice(line('إِي، خَلِّينِي أَسَاعْدِك','ī, khallīnī asāʿdik','Yes, let me help you.','Да, дай я помогу.','Hawa, size kömek edeýin.'),'dinner',0,30,'You help set the table while your phone charges. Noor writes down a route through Al Dirah.',{battery:48})
    ]),
  hostel:scene('A bunk, a locker, and a clue','Fictional Riyadh hostel',home,
    'The bed is already paid for. A locker costs extra. A traveler in the common room knows where to find late-night bread, if you have time to ask.',
    line('تِبْغِين خِزَانَة لِلشَّنْطَة؟','tibghīn khizāna lish-shanṭa?','Do you want a locker for the bag?','Нужен шкафчик для сумки?','Sumka üçin gulply şkaf gerekmi?'),
    [
      choice(line('إِي، أَبْغَى خِزَانَة','ī, abghā khizāna','Yes, I’d like a locker.','Да, мне нужен шкафчик.','Hawa, gulply şkaf isleýärin.'),'dinner',15,8,'Your suitcase is locked away. The locker is a separate charge.',{label:'Hostel locker'}),
      choice(line('لَا، بَجْلِس هِنَا شْوَيّ','lā, bajlis hinā shwayy','No, I’ll sit here for a bit.','Нет, я немного посижу здесь.','Ýok, biraz şu ýerde oturaýyn.'),'dinner',0,25,'You charge your phone and meet a traveler who knows the baker.',{contact:'baker',battery:35})
    ]),
  suite:scene('The suite is yours','Imagined Riyadh luxury suite',suite,
    'The room charge is on the card. Head out now, or order coffee upstairs and watch the lights come on over Riyadh.',
    line('تِبْغِين قَهْوَة فِي الْجَنَاح؟','tibghīn gahwa fī al-janāḥ?','Would you like coffee in the suite?','Хотите кофе в люкс?','Lýuks otaga kofe isleýärsiňizmi?'),
    [
      choice(line('إِي، لَوْ سَمَحْت','ī, law samaḥt','Yes, please.','Да, пожалуйста.','Hawa, haýyş.'),'dinner',145,25,'Room service brings coffee. The card tabs it separately from the suite.',{label:'Suite room service'}),
      choice(line('لَا، بِنْزِل الْحِين','lā, binzil al-ḥīn','No, I’ll go down now.','Нет, я сейчас спущусь.','Ýok, häzir aşak düşerin.'),'dinner',0,5,'You skip the coffee and have more time for the city.')
    ]),
  dinner:scene('What’s for dinner?','Dining choices around Riyadh',dining,
    'Pick a Saudi dish from a real Riyadh menu or follow the baker’s tip if you heard it. The group feast is a whole-table order: in this story, friends join you and your card covers it.',
    line('وِش تِبْغِين تَاكْلِين؟','wish tibghīn tāklīn?','What would you like to eat?','Что вы хотите поесть?','Näme iýmek isleýärsiňiz?'),
    [
      choice(line('أَبْغَى خُبْز حَارّ','abghā khubz ḥārr','I’d like warm bread.','Мне горячего хлеба.','Gyzgyn çörek isleýärin.'),'morning',22,30,'The baker pulls a fresh loaf from the oven and tells you about the old district.',{requires:'baker'}),
      choice(line('أَبْغَى أَكْل خَفِيف','abghā akl khafīf','I’d like a light meal.','Мне что-нибудь лёгкое.','Ýeňil nahar isleýärin.'),'morning',24,30,'You eat by the old market and make plans for tomorrow.',{legacy:true}),
      choice(line('عِنْدَكُم طَاوِلَة؟','ʿindakum ṭāwila?','Do you have a table?','У вас есть столик?','Stoluňyz barmy?'),'morning',145,75,'A seat opens up at a fictional café. Dinner runs long, and you recharge while you wait.',{battery:35,legacy:true}),
      choice(line('بَاكُل فِي السَّكَن','bākul fī as-sakan','I’ll eat at my lodging.','Я поем у себя.','Galýan ýerimde iýerin.'),'morning',0,20,'You eat the food you packed and turn in early.'),
      choice(line('أَبْغَى جَرِيش، لَوْ سَمَحْت','abghā jarīsh, law samaḥt','I’d like jareesh, please.','Мне джариш, пожалуйста.','Maňa jariş beriň, haýyş.'),'morning',35,40,'The jareesh arrives with onion and lime. You ask about the recipe before heading out.',{
        label:'Najd Village · Jareesh',description:'Crushed wheat cooked in milk, with onion and lime.',source:'https://najdvillage.com/menu/jareesh/?lang=en',priceKind:'published menu price'}),
      choice(line('أَبْغَى مَطَازِيز، لَوْ سَمَحْت','abghā maṭāzīz, law samaḥt','I’d like matazeez, please.','Мне матазиз, пожалуйста.','Maňa mataziz beriň, haýyş.'),'morning',37,45,'The server brings matazeez and shows you how the dough is shaped.',{
        label:'Najd Village · Matazeez',description:'Wheat dough rounds and lamb in tomato sauce with vegetables.',source:'https://najdvillage.com/menu/matazeez/?lang=en',priceKind:'published menu price'}),
      choice(line('أَبْغَى مَنْدِي دَجَاج','abghā mandī dajāj','I’d like chicken mandi.','Мне манди с курицей.','Maňa towukly mandi beriň.'),'morning',24,30,'You collect your chicken mandi and keep enough money for a day trip.',{
        label:'Al Romansiah · Chicken mandi',description:'Chicken and rice. The price is from a listed Riyadh branch and can vary by branch.',source:'https://drivethruindex.com/restaurants/sa/01/unknown/al-romansiah-20?lang=en',priceKind:'published branch listing'}),
      choice(line('أَبْغَى سْتِيك حَاشِي','abghā stīk ḥāshī','I’d like the camel tenderloin.','Мне стейк из верблюжьей вырезки.','Maňa düýe etinden steýk beriň.'),'morning',265,70,'The chef serves the camel tenderloin. If you meet a camel tomorrow, you decide to keep dinner to yourself.',{
        label:'Suhail · Hashi steak',description:'Camel tenderloin with saffron potatoes and desert truffle sauce.',source:'https://suhailrestaurant.com/main-menu',priceKind:'published menu price',side:'tails'}),
      choice(line('أَبْغَى الْمُفَطَّح لِلطَّاوِلَة','abghā al-mufaṭṭaḥ liṭ-ṭāwila','I’d like the mufattah for the table.','Мне муфаттах на весь стол.','Tutuş saçak üçin mufattah isleýärin.'),'morning',1700,105,'Your friends arrive just in time to see the platter. Dinner runs long, and your card covers the entire table.',{
        label:'Najd Village · Mufattah feast',description:'A large sharing order with lamb, rice, traditional sides, and drinks. The charge covers the table.',source:'https://najdvillage.com/menu-type/lamb/',priceKind:'published whole-order price',side:'tails'})
    ]),
  morning:scene('Your second day in Riyadh','Choose a day trip',diriyah,
    'Will you explore the old district, visit At-Turaif in Diriyah, or take a desert side trip? The rides and entry costs here are game values.',
    line('وَيْن تِبْغِين تِرُوحِين الْيَوْم؟','wayn tibghīn tirūḥīn al-yawm?','Where would you like to go today?','Куда вы хотите поехать сегодня?','Şu gün nirä gitmek isleýärsiňiz?'),
    [
      choice(line('أَبْغَى أَتْمَشَّى فِي الدِّيرَة','abghā atmashshā fī ad-dīra','I’d like to walk around Al Dirah.','Хочу прогуляться по Аль-Дире.','Al-Dirada gezelenç etmek isleýärin.'),'end-market',0,80,'You spend the morning walking past Al Masmak and exploring the market.'),
      choice(line('أَبْغَى أَزُور حَيّ الطُّرَيْف','abghā azūr ḥayy aṭ-ṭurayf','I’d like to visit At-Turaif.','Хочу посетить Ат-Турайф.','At-Turaýfa baryp görmek isleýärin.'),'end-diriyah',80,150,'You use the map on your phone to get to At-Turaif.',{minimumBattery:20}),
      choice(line('مُمْكِن تَدُلُّنِي عَلَى الطُّرَيْف؟','mumkin tidullinī ʿala aṭ-ṭurayf?','Can you tell me how to get to At-Turaif?','Как добраться до Ат-Турайфа?','At-Turaýfa nädip barmalydygyny aýdyp bilersiňizmi?'),'end-diriyah',80,170,'You ask for directions and reach At-Turaif using a hand-drawn route.'),
      choice(line('أَبْغَى أَرْكَب جَمَل','abghā arkab jamal','I’d like to ride a camel.','Хочу покататься на верблюде.','Däýä münmek isleýärin.'),'end-desert',350,240,'The guide introduces you to a camel outside the city. The camel takes one look at your bag and refuses to carry it.',{requires:'guide',before:135})
    ]),
  'end-market':scene('A morning in old Riyadh','Al Dirah',market,'You finish the weekend in the heart of the old city.',null,[]),
  'end-diriyah':scene('Golden hour in Diriyah','At-Turaif · Diriyah',diriyah,'You finish the weekend among At-Turaif’s mudbrick walls.',null,[]),
  'end-desert':scene('The camel had terms','Fictional excursion outside Riyadh',desert,'You made it out of the city. The camel carries you. You carry the bag.',null,[])
};

export function startWeekend(side) {
  return {side,node:'arrivals',cash:side==='heads'?375:null,time:0,battery:24,contacts:[],result:'',path:[],receipts:[]};
}

export function visibleChoice(state,option) {
  return !option.effect.legacy && (!option.effect.side || option.effect.side===state.side);
}

export function canChoose(state, option) {
  if (option.effect.side && option.effect.side!==state.side) return 'Available on the other side of the coin.';
  if (option.effect.requires && !state.contacts.includes(option.effect.requires)) return 'Ask someone who can tell you about this first.';
  if (option.effect.minimumBattery && state.battery < option.effect.minimumBattery) return 'Phone battery too low for this option.';
  if (option.effect.before && state.time > option.effect.before) return 'This story’s arrival window has closed.';
  if (state.cash !== null && option.cost > state.cash) return 'Over your remaining game budget.';
  return '';
}

export function takeChoice(state,index) {
  const option = weekend[state.node]?.choices[index];
  if (!option || canChoose(state,option)) return state;
  const effect = option.effect;
  return {
    ...state,node:option.next,cash:state.cash===null?null:state.cash-option.cost,
    time:state.time+option.minutes,battery:Math.min(100,Math.max(0,state.battery+(effect.battery||0))),
    contacts:effect.contact?[...new Set([...state.contacts,effect.contact])]:state.contacts,
    result:option.result,path:[...state.path,index],
    receipts:option.cost ? [...state.receipts,{
      label:effect.label || weekend[state.node].title,
      cost:option.cost,
      balance:state.cash===null ? null : state.cash-option.cost
    }] : state.receipts
  };
}

export function restoreWeekend(saved) {
  if (!['heads','tails'].includes(saved?.side)) return null;
  let state = startWeekend(saved.side);
  for (const index of Array.isArray(saved.path) ? saved.path.slice(0,12) : []) {
    const next = takeChoice(state,index);
    if (next===state) break;
    state=next;
  }
  return state;
}
